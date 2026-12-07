// Estado de la app en memoria: los datos del usuario abierto.
//
// Toda modificación pasa por cambiar(). Así cada cambio sube la revisión,
// se guarda en el dispositivo y avisa a quien esté escuchando (la interfaz
// para redibujarse y la sincronización para subirlo a Drive).

import { fijarCalentamientoRedondo, fijarRedondeo, fijarRedondeoMancuernas } from './calculos.js';
import * as local from './almacen-local.js';
import { archivoNuevo, migrar, necesitaMigrar, validar } from './esquema.js';
import { completarDesdeCatalogo } from './catalogo.js';

export const USUARIO_SIN_CUENTA = 'sin-cuenta';

let registro = null;            // { usuario, datos, meta }
const oyentes = new Set();
let temporizadorGuardado = null;
let ultimoGuardado = null;      // la escritura en el dispositivo que va en curso
let dormidaYa = false;          // hay otra pestaña de la app activa (pestana-unica.js): esta ya no guarda nada

export const dormida = () => dormidaYa;
export const guardando = () => ultimoGuardado;

// Deja esta pestaña sin guardar ni cambiar nada. Con guardar, antes escribe lo que tuviera a medias (los 300 ms de
// espera tras un cambio); sin él (le han quitado la llave estando congelada) no escribe nada: lo suyo puede ser viejo.
export function dormir({ guardar = true } = {}) {
  if (guardar && temporizadorGuardado) guardarYa();
  clearTimeout(temporizadorGuardado);
  temporizadorGuardado = null;
  dormidaYa = true;
}

export const usuario = () => registro?.usuario ?? null;
export const datos = () => registro?.datos ?? null;
export const meta = () => registro?.meta ?? null;
export const esSinCuenta = () => registro?.usuario === USUARIO_SIN_CUENTA;

// motivo: 'usuario' | 'datos' | 'tecleo' | 'datos-remotos' | 'sincronizacion'
export function suscribir(fn) {
  oyentes.add(fn);
  return () => oyentes.delete(fn);
}

export function emitir(motivo) {
  if (registro?.datos) { fijarRedondeo(registro.datos.perfil?.redondeoKg); fijarRedondeoMancuernas(registro.datos.perfil?.redondeoMancuernasKg); fijarCalentamientoRedondo(registro.datos.perfil?.calentamientoRedondo); }
  for (const fn of oyentes) fn(motivo);
}

export async function abrirUsuario(id, { nombre = '', correo = null } = {}) {
  let r = await local.leerUsuario(id);
  if (!r) {
    r = { usuario: id, datos: archivoNuevo({ nombre, correo }),
      meta: { fileId: null, revisionRemota: null, pendiente: true } };
  } else {
    validar(r.datos);
    if (necesitaMigrar(r.datos)) {
      r.datos = migrar(r.datos);
      r.meta.pendiente = true;
    }
    if (completarDesdeCatalogo(r.datos) > 0) r.meta.pendiente = true;
  }
  if (correo && !r.datos.perfil.correo) r.datos.perfil.correo = correo;
  if (nombre && !r.datos.perfil.nombre) r.datos.perfil.nombre = nombre;
  registro = r;
  local.recordarUsuario(id);
  await local.guardarUsuario(registro);
  emitir('usuario');
}

export function cerrarUsuario() {
  guardarYa();
  registro = null;
  local.recordarUsuario(null);
  emitir('usuario');
}

// Aplica una modificación. Con { tecleo: true } no se redibuja la pantalla,
// para no quitar el foco del campo en el que se está escribiendo.
export function cambiar(fn, { tecleo = false } = {}) {
  if (!registro) throw new Error('No hay ningún usuario abierto');
  if (dormidaYa) return;
  fn(registro.datos);
  registro.datos.revision += 1;
  registro.datos.actualizado = new Date().toISOString();
  registro.datos.origen = dispositivo();
  registro.meta.pendiente = true;
  programarGuardado();
  emitir(tecleo ? 'tecleo' : 'datos');
}

// Sustituye los datos por los que vienen de Drive. Se emite un motivo propio
// para que la sincronización no lo tome como un cambio que hay que subir.
export function reemplazarDatos(nuevos, nuevaMeta) {
  registro.datos = nuevos;
  Object.assign(registro.meta, nuevaMeta);
  guardarYa();
  emitir('datos-remotos');
}

// Borra todos los datos del usuario abierto y deja un archivo nuevo (con su
// nombre y correo). El archivo de Drive se sobrescribe en la siguiente subida.
export function vaciarDatos() {
  if (!registro || dormidaYa) return;
  const { nombre, correo, tema } = registro.datos.perfil;
  const revision = registro.datos.revision;
  registro.datos = archivoNuevo({ nombre, correo });
  registro.datos.perfil.tema = tema ?? 'sistema';
  // La revisión sigue subiendo: así los demás dispositivos ven que Drive
  // tiene algo más nuevo (aunque esté vacío) y no vuelven a subir lo viejo.
  registro.datos.revision = revision + 1;
  registro.meta.pendiente = true;
  registro.meta.csvRevision = null;
  guardarYa();
  emitir('datos');
}

export function actualizarMeta(parcial) {
  Object.assign(registro.meta, parcial);
  guardarYa();
}

function programarGuardado() {
  clearTimeout(temporizadorGuardado);
  temporizadorGuardado = setTimeout(guardarYa, 300);
}

export function guardarYa() {
  clearTimeout(temporizadorGuardado);
  temporizadorGuardado = null;
  if (registro && !dormidaYa) {
    ultimoGuardado = local.guardarUsuario(registro).catch((e) => console.error('No se pudo guardar en el dispositivo', e));
  }
}

// Si la app se va al fondo (otra app, pantalla apagada) justo después de un
// cambio, se guarda al momento sin esperar a los 300 ms.
document.addEventListener('visibilitychange', () => { if (document.visibilityState === 'hidden') guardarYa(); });
document.addEventListener('pagehide', guardarYa);

function dispositivo() {
  const ua = navigator.userAgent;
  return /Android/i.test(ua) ? 'android' : /iPhone|iPad/i.test(ua) ? 'ios' : 'ordenador';
}
