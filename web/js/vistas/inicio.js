import * as estado from '../estado.js';
import { sedeInicial } from '../sedes.js';
import { barraModoPrueba } from '../modo-prueba.js';
import { planesDeItem, resumenPlanes, seriesDesdePlan } from '../series.js';
import { anadir, aviso, h, hoyISO, modal, nuevoId, relojDesde } from '../ui.js';
import { tarjetaRecuperacion, tarjetaSugerenciasAjuste } from './cuerpo.js';
import { tarjetaInstalar } from './instalar.js';
import { pista } from './tutorial.js';
import { cuestionarioCerrado, cuestionarioHecho, hacerCuestionario, rutinaRecomendada } from './cuestionario.js';
import { PLANTILLAS, anadirPlantilla } from '../plantillas.js';
import { cuentaParaFatiga } from '../catalogo.js';
import { nombreMusculo } from '../musculos.js';
import { recuperacionPorMusculo } from '../recuperacion.js';
import { recomendacionesGenerales } from '../recomendaciones.js';
import { renovarAlTocar } from '../sincronizacion.js';
import { voyHoy } from './voy-hoy.js';
import { preguntaAvisos } from './descanso.js';
import { pedirPesoCorporal } from '../peso.js';
import { tarjetaPvtPendiente } from './diario.js';
import { tarjetaPlanSueno } from './plan-sueno.js';
import { tarjetaBajon } from './bajon.js';
import { tarjetaRecordsHoy } from './records.js';
import { tarjetaRetos } from './cifras.js';
import { tarjetaSinRellenar } from './habitos.js';

// Lo que ya enseña el muñeco de Cuerpo (series por músculo) no se repite aquí.
const YA_SE_VE = new Set(['volumen-bajo', 'volumen-bien']);

function avisosDeHoy(d, { sinPeso = false } = {}) {
  const semana = (() => {
    const f = new Date(); f.setHours(0, 0, 0, 0); f.setDate(f.getDate() + 3 - ((f.getDay() + 6) % 7));
    const enero = new Date(f.getFullYear(), 0, 4);
    return `${f.getFullYear()}-${1 + Math.round(((f - enero) / 86_400_000 - 3 + ((enero.getDay() + 6) % 7)) / 7)}`;
  })();
  return recomendacionesGenerales(d)
    // Si ya sale la tarjeta «Poner mi peso», el consejo del peso sobra.
    .filter((r) => (r.nivel !== 'bien' || r.clave === 'vas-bien') && !YA_SE_VE.has(r.clave) && !(sinPeso && r.clave === 'peso'))
    .map((r) => pista(`aviso-${r.clave}-${r.texto.split(/[:.]/)[0]}-${semana}`, r.texto,
      { siempre: true, icono: r.nivel === 'aviso' ? 'aviso' : '→', clase: 'pista-aviso' }))
    .filter(Boolean)
    .slice(0, 2);
}

let preguntandoTutorial = false;
import { avisoPlantillaNueva, empezarDia, enPuntos, queToca, rutinasActivas, semanasDeRutina } from './rutinas.js';

// ¿Toca de verdad entrenar hoy? Mira los músculos del día que toca y, si
// alguno sigue tocado, dice cuándo estará listo. Y si llevas más días parado
// de lo que sueles, lo dice también.
function avisoCuandoToca(d, rutina, dia) {
  const ahora = new Date();
  const rec = recuperacionPorMusculo(d, ahora);
  const musculos = new Set();
  for (const item of dia.ejercicios) {
    const ej = d.ejercicios.find((e) => e.id === item.ejercicioId);
    if (ej && !ej.archivado && cuentaParaFatiga(ej)) for (const m of ej.musculos?.principales ?? []) musculos.add(m);
  }
  const tocados = [...musculos].map((m) => rec[m]).filter((x) => x && x.porcentaje < 60 && x.horasRestantes > 0)
    .sort((a, b) => a.porcentaje - b.porcentaje);
  const lineas = [];
  if (tocados.length) {
    const peor = tocados[0];
    const listo = new Date(ahora.getTime() + peor.horasRestantes * 3_600_000);
    lineas.push(`${nombreMusculo(peor.musculo)} está al ${peor.porcentaje} %: le faltan unas ${peor.horasRestantes} h. `
      + `Mejor ${cuandoTexto(listo, ahora)}` + (tocados.length > 1 ? ` (también ${tocados.slice(1).map((x) => nombreMusculo(x.musculo, { corto: true })).join(', ')}).` : '.'));
  }
  // Días parado con esta rutina: a partir de 4, se avisa (las rutinas sin
  // días fijos se hacen cuando estás recuperado, y más de 3 o 4 días ya es
  // dejarla enfriar).
  const fechas = [...new Set(d.sesiones.filter((s) => !s.borrada && s.estado === 'terminada' && s.rutinaId === rutina.id).map((s) => s.fecha))].sort();
  if (fechas.length) {
    const desdeUltima = Math.round((new Date(hoyISO()) - new Date(fechas.at(-1))) / 86_400_000);
    if (desdeUltima >= 4) {
      // Lo del peso, solo en las rutinas con ejercicios que cansan (no en las de estirar).
      lineas.push(`Llevas ${desdeUltima} días sin esta rutina: toca ya.`
        + (desdeUltima >= 10 && musculos.size ? ' Si te cuesta, empieza con algo menos de peso.' : ''));
    }
  }
  if (!lineas.length) return null;
  return h('p', { class: 'aviso-texto' }, lineas.join(' '));
}

// Cumplidas las semanas de revisar una rutina con ejercicios de fuerza: compara y ajusta (su rutina se revisa a las
// 6-8 semanas: la serie máxima de cada básico y los perímetros, frente a los del principio).
function avisoRevisarRutina(d, rutina, semanas) {
  if (!semanas?.revisar) return null;
  const conFuerza = rutina.dias.some((dia) => dia.ejercicios.some((it) => {
    const ej = d.ejercicios.find((e) => e.id === it.ejercicioId);
    return ej && cuentaParaFatiga(ej);
  }));
  if (!conFuerza) return null;
  return h('div', { class: 'aviso-revisar' },
    h('p', { class: 'aviso-texto' }, `Vas por la semana ${semanas.semana} de esta rutina: toca revisarla. `
      + 'Compara tu serie máxima de cada básico y tus medidas con las del principio, y sube o baja series en lo que no avance.'),
    h('div', { class: 'fila-botones' },
      h('a', { class: 'boton secundario', href: '#/cuerpo/records' }, 'Ver mis récords'),
      h('button', { type: 'button', class: 'boton secundario', onclick: () => {
        const antes = rutina.cuentaDesde ?? null;
        estado.cambiar((datos) => { const r = datos.rutinas.find((x) => x.id === rutina.id); if (r) r.cuentaDesde = hoyISO(); });
        aviso('Revisada: las semanas vuelven a contar desde hoy.', { accion: { texto: 'Deshacer',
          fn: () => estado.cambiar((datos) => { const r = datos.rutinas.find((x) => x.id === rutina.id); if (r) r.cuentaDesde = antes; }) } });
      } }, 'Ya la he revisado')));
}

function cuandoTexto(fecha, ahora) {
  const mismoDia = fecha.toDateString() === ahora.toDateString();
  const manana = new Date(ahora); manana.setDate(manana.getDate() + 1);
  const hora = fecha.getHours();
  const tramo = hora < 12 ? 'por la mañana' : hora < 20 ? 'por la tarde' : 'por la noche';
  if (mismoDia) return `hoy ${tramo}`;
  if (fecha.toDateString() === manana.toDateString()) return `mañana ${tramo}`;
  return `el ${fecha.toLocaleDateString('es-ES', { weekday: 'long' })} ${tramo}`;
}

// Solo «Hola, Daniel.»: sin frases motivacionales (Dan, 03-11-2026: «me parece horroroso»).
function saludo(nombre) {
  return nombre ? `Hola, ${nombre}.` : 'Hola.';
}

// La fecha de hoy debajo del saludo: «Jueves, 22 de octubre».
function fechaDeHoy() {
  const texto = new Date().toLocaleDateString('es-ES', { weekday: 'long', day: 'numeric', month: 'long' });
  return texto.charAt(0).toUpperCase() + texto.slice(1);
}

// Los ejercicios del día en corto (estilo A): los tres primeros con sus series
// de trabajo («3 × 4», «Bilbo + 2 × 6-8») y «y N más».
function listaDelDia(d, dia) {
  const items = dia.ejercicios
    .map((item) => ({ item, ej: d.ejercicios.find((e) => e.id === item.ejercicioId) }))
    .filter((x) => x.ej && !x.ej.borrado);
  if (!items.length) return null;
  const deTrabajo = (x) => planesDeItem(x.ej, x.item).filter((p) => !(p.calentamiento || p.tipo === 'calentamiento'));
  // Primero los que llevan series de trabajo (el cardio y la movilidad del
  // calentamiento general no dicen nada de qué toca hoy).
  // Los opcionales no entran en la muestra: se cuentan aparte («y 2 más · 3 opcionales»).
  const obligatorios = items.filter((x) => !x.item.opcional);
  const opcionales = items.length - obligatorios.length;
  const fuertes = obligatorios.filter((x) => deTrabajo(x).length);
  const muestra = (fuertes.length ? fuertes : obligatorios.length ? obligatorios : items).slice(0, 3);
  const resto = items.length - muestra.length - (obligatorios.length ? opcionales : 0);
  const masTexto = [resto > 0 && `y ${resto} más`, obligatorios.length && opcionales > 0 && `${opcionales} ${opcionales === 1 ? 'opcional' : 'opcionales'}`]
    .filter(Boolean).join(' · ');
  return h('ul', { class: 'lista-hoy' },
    muestra.map((x) => h('li', {},
      h('span', { class: 'lista-hoy-nombre' }, x.ej.nombre),
      deTrabajo(x).length > 0 && h('span', { class: 'suave' },
        resumenPlanes(deTrabajo(x), x.ej).replace(/ \(\d+ en recámara\)/g, '')))),
    masTexto && h('li', { class: 'lista-hoy-mas suave' }, masTexto));
}

// Con el cuestionario hecho y sin rutinas: la prehecha que mejor encaja.
// Un toque la añade (con sus ejercicios) y la pantalla pasa a decir qué toca hoy.
function tarjetaRecomendacion(d) {
  const plantilla = PLANTILLAS.find((p) => p.id === rutinaRecomendada(d.perfil));
  if (!plantilla) return null;
  return h('section', { class: 'tarjeta tarjeta-hoy tarjeta-recomendada' },
    h('div', { class: 'antetitulo' }, 'Rutina recomendada'),
    h('h2', {}, plantilla.nombre),
    h('p', { class: 'suave' }, plantilla.resumen),
    h('button', { class: 'boton', onclick: () => {
      estado.cambiar((datos) => { anadirPlantilla(datos, plantilla); });
      aviso('Rutina añadida: ya tienes qué toca hoy.');
    } }, 'Usar esta rutina'),
    h('a', { class: 'boton secundario', href: '#/rutinas' }, 'Ver todas las rutinas'));
}

export function vistaInicio(contenedor) {
  const d = estado.datos();
  const enCurso = d.sesiones.find((s) => s.estado === 'en-curso' && !s.borrada);
  const activos = d.ejercicios.filter((e) => !e.archivado);
  const necesitaPeso = d.perfil.pesoCorporalKg == null
    && activos.some((e) => ['asistida', 'pesoCorporal'].includes(e.carga.tipo));
  const toca = queToca(d, recuperacionPorMusculo(d));
  const rutina = toca?.rutina ?? null;
  const dia = toca?.dia ?? null;
  const otras = (toca?.alternativas ?? []).filter((a) => a.rutina.id !== rutina?.id);
  const haEntrenado = d.sesiones.some((s) => !s.borrada && s.estado === 'terminada');

  // Primera vez: ¿cuánto tutorial quieres? (no encima de otro cartel)
  // Primera vez: el cuestionario de bienvenida (nivel, objetivo, dónde,
  // tema). Si hay otro cartel abierto (el de modo prueba), espera.
  if (!cuestionarioHecho(d) && !cuestionarioCerrado() && !preguntandoTutorial) {
    preguntandoTutorial = true;
    const intento = setInterval(() => {
      if (document.querySelector('.modal-fondo')) return;
      clearInterval(intento);
      if (cuestionarioHecho(estado.datos())) { preguntandoTutorial = false; return; }
      hacerCuestionario({ alTerminar: () => { preguntandoTutorial = false; } });
    }, 400);
  }

  function empezarSuelto() {
    renovarAlTocar();
    const id = nuevoId('ses');
    estado.cambiar((datos) => {
      datos.sesiones.push({
        id, fecha: hoyISO(), sedeId: sedeInicial(datos, null), rutinaId: null, diaRutinaId: null,
        estado: 'en-curso', inicio: new Date().toISOString(), fin: null, ejercicios: [], notas: '', borrada: null,
      });
    });
    location.hash = `#/sesion/${id}`;
  }

  function empezarConRutina(elegido, deRutina = rutina) {
    renovarAlTocar();
    const id = empezarDia(deRutina, elegido, (datos, ej, plan) => seriesDesdePlan(datos, ej, plan));
    location.hash = `#/sesion/${id}`;
  }

  // Cualquier día de cualquier rutina activa.
  function elegirDia() {
    const activas = rutinasActivas(d);
    const cerrar = modal('Elegir día', h('div', { class: 'lista-eleccion' },
      activas.map((r) => [
        activas.length > 1 && h('p', { class: 'nota' }, r.nombre),
        r.dias.map((x) => h('button', { class: 'tarjeta fila-enlace', onclick: () => { cerrar(); empezarConRutina(x, r); } },
          h('div', {},
            h('strong', {}, x.nombre),
            h('div', { class: 'suave' }, `${x.ejercicios.length} ejercicios`)),
          r.id === rutina.id && x.id === dia.id && h('span', { class: 'etiqueta' }, 'Toca hoy'))),
      ])));
  }

  anadir(contenedor,
    estado.esSinCuenta() && barraModoPrueba(),
    h('div', { class: 'saludo-hoy' },
      h('h1', {}, saludo(d.perfil.nombre)),
      h('p', { class: 'suave' }, fechaDeHoy())),
    // Días de esta semana con hábitos sin rellenar (0.99.0, Dan, 12-12-2026).
    tarjetaSinRellenar(d, { enInicio: true }),

    enCurso?.tutorial
      ? h('section', { class: 'tarjeta' },
        h('p', {}, 'Tienes a medias el entrenamiento de prueba del tutorial.'),
        h('div', { class: 'fila-botones' },
          h('a', { class: 'boton', href: `#/sesion/${enCurso.id}` }, 'Seguir con la prueba'),
          h('button', { class: 'boton secundario', onclick: () => estado.cambiar((x) => { x.sesiones = x.sesiones.filter((s) => s.id !== enCurso.id); }) }, 'Borrar la prueba')))
      : enCurso
      ? h('a', { class: 'boton grande', href: `#/sesion/${enCurso.id}` }, 'Continuar entrenamiento',
        enCurso.inicio && [' · ', relojDesde(enCurso.inicio)])
      : dia
        ? h('section', { class: 'tarjeta tarjeta-hoy' },
          h('div', { class: 'antetitulo' }, toca.descansoHoy ? 'Lo siguiente' : 'Hoy te toca'),
          // «Día 1: Torso · 65-70 min»: la duración pasa a la línea de debajo.
          h('h2', {}, dia.nombre.replace(/\s*·\s*[\d-]+\s*min$/, '')),
          h('p', { class: 'suave' }, [rutina.nombre, semanasDeRutina(d, rutina) && `semana ${semanasDeRutina(d, rutina).semana}`,
            dia.nombre.match(/([\d-]+)\s*min$/)?.[1] && `unos ${dia.nombre.match(/([\d-]+)\s*min$/)[1]} min`,
            toca.motivo].filter(Boolean).join(' · ')),
          avisoPlantillaNueva(rutina),
          dia.ejercicios.length ? listaDelDia(d, dia) : h('p', { class: 'suave' }, 'Este día no tiene ejercicios todavía'),
          avisoCuandoToca(d, rutina, dia),
          avisoRevisarRutina(d, rutina, semanasDeRutina(d, rutina)),
          h('button', { class: 'boton grande', onclick: () => empezarConRutina(dia) }, toca.descansoHoy ? 'Empezar igualmente' : 'Empezar'),
          h('button', { class: 'boton secundario', onclick: elegirDia }, 'Otro día de la rutina'),
          // Las explicaciones, en un cartel aparte.
          h('button', { class: 'boton-mas-info', onclick: () => modal('Más info', h('div', { class: 'mas-info' },
            h('h3', {}, '¿Por qué esta y no otra?'),
            h('ul', { class: 'nota' },
              h('li', {}, 'Si una rutina activa tiene hoy como día de la semana, esa.'),
              h('li', {}, 'Si no, la que tengas mejor recuperada de los músculos que toca.'),
              h('li', {}, 'Dentro de la rutina, el día siguiente al último que hiciste.')),
            rutina.descripcion && [
              h('h3', {}, 'Por qué esta rutina es así y cómo se hace'),
              rutina.descripcion.split('\n\n').map((p) => enPuntos(p))])) }, 'Más info'))
        : h('button', { class: 'boton grande', onclick: empezarSuelto }, 'Empezar entrenamiento'),
    // Debajo del recuadro, lo demás que se puede hacer hoy.
    !enCurso && dia && h('div', { class: 'acciones-hoy' },
      otras.map((a) => h('button', { class: 'boton secundario boton-otra-rutina', onclick: () => empezarConRutina(a.dia, a.rutina) },
        h('span', {}, a.dia.nombre), h('small', {}, a.rutina.nombre))),
      h('button', { class: 'boton secundario', onclick: empezarSuelto }, 'Entrenar sin rutina'),
      h('a', { class: 'boton secundario', href: '#/rutinas' }, 'Ver rutinas')),

    // Sin rutinas: la recomendada (un toque la añade) o, sin cuestionario, el camino a las prehechas.
    // Auditoría del 11-11-2026: antes eran dos tarjetas con párrafo y tres botones.
    !rutina && ((!d.rutinas.length && cuestionarioHecho(d) && tarjetaRecomendacion(d))
      || h('a', { class: 'boton secundario', href: '#/rutinas' }, d.rutinas.length ? 'Elegir una rutina' : 'Ver rutinas ya hechas')),

    // La recuperación, justo debajo de lo que toca, en cuanto hay algún entrenamiento del que recuperarse: es de lo
    // mejor de la app (Dan, 11-11-2026). Solo se esconde a quien aún no ha entrenado nunca.
    haEntrenado && tarjetaRecuperacion(d, { compacta: true,
      extra: h('button', { class: 'boton secundario', onclick: () => voyHoy(d, dia) }, '¿Voy hoy? ¿Cansancio o pereza?') }),

    // Tu peso, aquí mismo: sin mandarte a Ajustes.
    necesitaPeso && h('div', { class: 'tarjeta aviso-tarjeta fila-aviso' },
      h('span', {}, 'Tus ejercicios con tu peso o con máquina asistida necesitan saber cuánto pesas.'),
      h('button', { class: 'boton', onclick: () => pedirPesoCorporal() }, 'Poner mi peso')),
    // Instalar y los avisos del descanso, debajo de lo principal (antes iban delante de «Empezar»).
    tarjetaInstalar(),
    haEntrenado && preguntaAvisos(),

    tarjetaSugerenciasAjuste(d),
    avisosDeHoy(d, { sinPeso: necesitaPeso }),
    // Récords y retos a la vista: motivan (ideas de Lyfta, Dan, 27-10-2026).
    activos.length > 0 && tarjetaRecordsHoy(d),
    activos.length > 0 && tarjetaRetos(d),

    // Antes iba aquí «Hora de acostarse» (adelantar 15 min por semana, pantallas fuera 2 h antes y cenar antes de las
    // 21:00). Desde la 0.96.0 la sustituye el plan del sueño: la hora de acostarse sigue al sueño y la que se ancla es la
    // de levantarse, y Dan quitó la cena temprana y cambió las pantallas por leer en papel (revisión de hábitos, 26-11).
    tarjetaPlanSueno(d, { compacta: true }),
    tarjetaBajon(d, { soloPorLaTarde: true }),
    tarjetaPvtPendiente(d));
}

