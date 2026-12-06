// «Bajón de la tarde» (desde la 0.96.0): en vez de siesta, 15-20 min tumbado con NSDR o yoga nidra, con un aviso al
// acabar para no quedarse dormido. Es una opción para despejarse, no una forma de quitar horas de sueño.
//
// La evidencia, tal cual: el único experimento que lo compara con una siesta es pequeño. Diez estudiantes novatos
// hicieron 40 min de meditación, 40 min de siesta o 40 min de otra actividad: los diez mejoraron su tiempo de reacción
// en el PVT justo después de meditar y todos menos uno empeoraron justo después de la siesta (Kaul 2010, Behav Brain
// Funct, PMID 20670413). Ojo: una siesta de 40 min deja inercia del sueño, y la de 10 min no (Brooks y Lack 2006), así
// que frente a una siesta corta no está comparado. Que meditar reduzca la necesidad de sueño no está demostrado (el
// propio artículo lo deja «en estudio»).
//
// Se apunta en el diario del día (`bajon`: { tipo, min, hora }), para poder mirar después si esos días el test o el
// cansancio de la tarde cambian.
import * as estado from '../estado.js';
import { apuntarEnDiario, entradaDe } from '../diario.js';
import { programarPush } from '../avisos-push.js';
import { aviso, ayuda, h, hoyISO } from '../ui.js';

export const TIPOS_BAJON = { nsdr: 'NSDR', nidra: 'Yoga nidra', otra: 'Otra meditación' };
const DURACIONES = [15, 20];
const CLAVE = 'entreno-bajon';   // { fin, tipo, min } del que está en marcha, en este aparato

const leer = () => { try { return JSON.parse(localStorage.getItem(CLAVE) || 'null'); } catch { return null; } };
const guardar = (x) => { try { if (x) localStorage.setItem(CLAVE, JSON.stringify(x)); else localStorage.removeItem(CLAVE); } catch { /* nada */ } };
let temporizador = null;

const AYUDA = [
  'Para cuando te entra el bajón a media tarde: en lugar de siesta, 15 o 20 minutos tumbado con un NSDR o un yoga nidra que te despierte al final. La app te avisa al acabar, para que no se convierta en una siesta larga.',
  'Lo que hay detrás es poco y hay que decirlo: diez estudiantes que no habían meditado nunca mejoraron su tiempo de reacción justo después de 40 min de meditación, y empeoraron justo después de 40 min de siesta (Kaul 2010, PMID 20670413). Pero una siesta de 40 min deja torpeza al despertar y una de 10 min no (Brooks y Lack 2006), así que frente a una siesta corta no está comparado.',
  'No sirve para dormir menos: que meditar reduzca la necesidad de sueño no está demostrado.',
  'Los audios de dormir de la app no valen para esto: están hechos para que te duermas, sin despertar al final y con sugestiones de sueño profundo. Para el bajón, uno que termine despertándote.',
];

function alAcabar() {
  guardar(null);
  try { navigator.vibrate?.([500, 200, 500]); } catch { /* nada */ }
  aviso('Fin del bajón. Levántate despacio y bebe agua.');
  estado.emitir('vista');
}

function programarFin(fin) {
  clearTimeout(temporizador);
  const falta = fin - Date.now();
  if (falta <= 0) { alAcabar(); return; }
  temporizador = setTimeout(alAcabar, falta);
}

function empezar(tipo, min) {
  const hoy = hoyISO();
  const ahora = new Date();
  const fin = Date.now() + min * 60_000;
  guardar({ fin, tipo, min });
  estado.cambiar((x) => apuntarEnDiario(x, hoy, 'bajon',
    { tipo, min, hora: `${String(ahora.getHours()).padStart(2, '0')}:${String(ahora.getMinutes()).padStart(2, '0')}` }));
  // El aviso del final, también con el móvil bloqueado (lo manda el servidor de avisos).
  programarPush([{ tipo: 'bajon', cuando: fin }], 'bajon');
  programarFin(fin);
  aviso(`Te aviso en ${min} min.`);
}

function cancelar() {
  clearTimeout(temporizador);
  guardar(null);
  programarPush([], 'bajon');
  estado.emitir('vista');
}

// En Hoy solo sale de 13:00 a 19:30; en Sueño, siempre.
export function tarjetaBajon(d, { soloPorLaTarde = false } = {}) {
  const ahora = new Date();
  const minutosDia = ahora.getHours() * 60 + ahora.getMinutes();
  const enMarcha = leer();
  if (soloPorLaTarde && !enMarcha && (minutosDia < 13 * 60 || minutosDia > 19 * 60 + 30)) return null;
  const hecho = entradaDe(d, hoyISO())?.bajon;

  if (enMarcha && enMarcha.fin > Date.now()) {
    programarFin(enMarcha.fin);
    const fin = new Date(enMarcha.fin);
    return h('section', { class: 'tarjeta', style: 'text-align: center' },
      h('div', { class: 'antetitulo' }, 'Bajón de la tarde'),
      h('h2', { style: 'margin: 4px 0' }, `${TIPOS_BAJON[enMarcha.tipo] ?? ''}, ${enMarcha.min} min`),
      h('p', { class: 'nota' }, `Te aviso a las ${String(fin.getHours()).padStart(2, '0')}:${String(fin.getMinutes()).padStart(2, '0')}.`),
      h('button', { type: 'button', class: 'boton secundario', onclick: cancelar }, 'Ya he terminado'));
  }
  if (enMarcha) guardar(null);

  let tipo = 'nsdr';
  const marcas = h('div', { class: 'fila-marcas compacta' });
  const pintarMarcas = () => marcas.replaceChildren(...Object.entries(TIPOS_BAJON).map(([k, t]) => h('button', {
    type: 'button', class: `boton-marca${tipo === k ? ' activo' : ''}`, 'aria-pressed': String(tipo === k),
    onclick: () => { tipo = k; pintarMarcas(); } }, t)));
  pintarMarcas();

  return h('section', { class: 'tarjeta' },
    h('div', { class: 'titulo-con-ayuda', style: 'justify-content: center' }, h('h2', {}, 'Bajón de la tarde'), ayuda('Bajón de la tarde', AYUDA)),
    h('p', { class: 'nota', style: 'text-align: center' }, hecho
      ? `Hoy ya hiciste ${TIPOS_BAJON[hecho.tipo]?.toLowerCase() ?? 'uno'} de ${hecho.min} min a las ${hecho.hora}.`
      : 'En vez de siesta: tumbado, con un NSDR o un yoga nidra que te despierte al final. Para despejarte, no para dormir menos.'),
    marcas,
    h('div', { class: 'fila-botones', style: 'justify-content: center' },
      DURACIONES.map((min) => h('button', { type: 'button', class: 'boton', onclick: () => empezar(tipo, min) }, `Empezar ${min} min`))));
}
