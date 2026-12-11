// Pantalla «Hábitos» (#/habitos), desde la 0.92.0.
// Arriba, una tarjeta con el siguiente hábito del día y tres botones: Sí, No y Luego. Nada más.
// Debajo, el cuadrante del mes (un hábito por fila, un día por columna) con el porcentaje global delante.
// Al final, la lista de hábitos para editarla o pegar una entera.
import * as estado from '../estado.js';
import {
  BLOQUES, DIAS_SEMANA, ENLACES, apuntarHora, horaDe, ordenDelDia, quitarHora, SUBIR_RACHA, SUBIR_TOTAL, TODOS_LOS_DIAS, aplazar, cuenta, cuentas, delDia,
  diaDeHabitos, diaSemana, esEstrellas, estadoDe, faseActual, habitosActivos, leerLista, listoParaSubir, mediaEstrellas,
  minimoDe, pendientes, ponerEscalera, ponerFase, porcentaje, progresoFase, responder, siguienteTarjeta, sumarDias,
  apuntarLuego, diasSeguidosLuego, pasarMasTarde, sugerirMasTarde, pausadoHoy, pausar, reanudar,
  MOTIVOS, apuntarMotivo, elegirFrase, FRASES_NO, listoParaBajar, motivosEntre, resumenPeriodos, BAJAR_DIAS, BAJAR_POR_DEBAJO,
  textoDias, tieneFases, toca, valorDe,
} from '../habitos.js';
import { aviso, confirmar, fechaLarga, h, nuevoId } from '../ui.js';

// Lo aparcado con «Luego» y «deshacer» viven en el dispositivo: si cierras la app, lo aparcado vuelve a su sitio.
// Desde la 0.95.2 cada «Luego» deja además su marca en los datos (`apuntarLuego`), para avisar si se repite.
const CLAVE_LUEGO = 'entreno-habitos-luego';
function leerLuego(fecha) {
  try {
    const x = JSON.parse(localStorage.getItem(CLAVE_LUEGO) || 'null');
    return x?.fecha === fecha ? x.lista : [];
  } catch { return []; }
}
function guardarLuego(fecha, lista) {
  try { localStorage.setItem(CLAVE_LUEGO, JSON.stringify({ fecha, lista })); } catch { /* nada */ }
}
let deshacer = [];      // [{ fecha, id }] de lo contestado con las tarjetas, lo último al final
let motivoPendiente = null; // { fecha, id, frase } tras un «No»: la tarjeta pregunta qué ha pasado
const CLAVE_FRASES = 'entreno-habitos-frases';
function fraseNueva() {
  let recientes = [];
  try { recientes = JSON.parse(localStorage.getItem(CLAVE_FRASES) || '[]'); } catch { /* nada */ }
  const i = elegirFrase(recientes);
  try { localStorage.setItem(CLAVE_FRASES, JSON.stringify([i, ...recientes].slice(0, 6))); } catch { /* nada */ }
  return FRASES_NO[i];
}
let mesElegido = null;  // 'AAAA-MM' del cuadrante

const MESES = ['enero', 'febrero', 'marzo', 'abril', 'mayo', 'junio', 'julio', 'agosto', 'septiembre', 'octubre',
  'noviembre', 'diciembre'];

export function vistaHabitos(contenedor) {
  const d = estado.datos();
  const hoy = diaDeHabitos();
  const paraSubir = habitosActivos(d).find((x) => listoParaSubir(d, x, hoy));
  const paraMasTarde = habitosActivos(d).find((x) => sugerirMasTarde(d, x, hoy));
  const paraBajar = habitosActivos(d).find((x) => listoParaBajar(d, x, hoy));
  const pendienteMotivo = motivoPendiente && estadoDe(d, d.habitos.find((x) => x.id === motivoPendiente.id) ?? {}, motivoPendiente.fecha) === 'no'
    ? motivoPendiente : null;
  let aviso1 = '';
  if (paraSubir) aviso1 = tarjetaSubir(d, paraSubir, hoy);
  else if (paraBajar) aviso1 = tarjetaBajar(d, paraBajar, hoy);
  else if (paraMasTarde) aviso1 = tarjetaMasTarde(d, paraMasTarde, hoy);
  contenedor.append(
    pendienteMotivo ? '' : aviso1,
    pendienteMotivo ? tarjetaMotivo(d, pendienteMotivo) : habitosActivos(d).length ? tarjetaDelDia(d, hoy) : tarjetaPrimeraVez(),
    habitosActivos(d).length ? resumen(d, hoy) : '',
    habitosActivos(d).length ? cuadrante(d, hoy) : '',
    editor(d, hoy));
}

// ---------------------------------------------------------------- subir de fase
// Sale encima de la tarjeta del día cuando un hábito ha cumplido lo de su fase. No sube solo (lo pidió Dan).
function tarjetaSubir(d, x, hoy) {
  const n = faseActual(x);
  const p = progresoFase(d, x, hoy);
  const motivo = p.racha >= p.faltaRacha ? `${p.racha} días seguidos` : `${p.total} días hechos`;
  return h('section', { class: 'tarjeta habitos-tarjeta habitos-subir centrado' },
    h('p', { class: 'habitos-progreso' }, `${x.nombre} · ${motivo} en la fase ${n + 1}`),
    h('h2', {}, `¿Subes a la fase ${n + 2}?`),
    h('p', { class: 'habitos-minimo' }, x.fases[n + 1].minimo),
    h('div', { class: 'habitos-botones' },
      h('button', { type: 'button', class: 'boton grande habitos-si', onclick: () => estado.cambiar((y) => {
        const z = y.habitos.find((w) => w.id === x.id); if (z) ponerFase(z, n + 1, hoy);
      }) }, 'Subir'),
      h('button', { type: 'button', class: 'boton grande secundario', onclick: () => estado.cambiar((y) => {
        const z = y.habitos.find((w) => w.id === x.id); if (z) z.faseNoHasta = hoy;
      }) }, 'Todavía no')));
}

// Dos semanas por debajo del 30 %: ¿bajamos un escalón? En el más bajo, ¿lo pausamos? No lo hace solo.
function tarjetaBajar(d, x, hoy) {
  const n = faseActual(x);
  const puedeBajar = tieneFases(x) && n > 0;
  const noTodavia = () => estado.cambiar((y) => {
    const z = y.habitos.find((w) => w.id === x.id); if (z) z.bajarNoHasta = sumarDias(hoy, 7);
  });
  return h('section', { class: 'tarjeta habitos-tarjeta habitos-subir centrado' },
    h('p', { class: 'habitos-progreso' }, `${x.nombre} · menos del ${BAJAR_POR_DEBAJO} % en ${BAJAR_DIAS} días`),
    h('h2', {}, puedeBajar ? `¿Bajas a la fase ${n}?` : '¿Lo pausamos un tiempo?'),
    h('p', { class: 'habitos-minimo' }, puedeBajar ? x.fases[n - 1].minimo
      : 'Ya está en lo más pequeño. Otra salida: hacer el mínimo aún más pequeño en «Mis hábitos».'),
    h('div', { class: 'habitos-botones' },
      h('button', { type: 'button', class: 'boton grande habitos-si', onclick: () => estado.cambiar((y) => {
        const z = y.habitos.find((w) => w.id === x.id); if (!z) return;
        if (puedeBajar) ponerFase(z, n - 1, hoy); else pausar(z, hoy);
      }) }, puedeBajar ? 'Bajar' : 'Pausar'),
      h('button', { type: 'button', class: 'boton grande secundario', onclick: noTodavia }, 'Todavía no')));
}

// Tras un «No»: una frase amable y qué ha pasado. Se puede saltar.
function tarjetaMotivo(d, p) {
  const x = d.habitos.find((y) => y.id === p.id);
  const elegir = (m) => {
    motivoPendiente = null;
    if (m) estado.cambiar((y) => apuntarMotivo(y, p.fecha, p.id, m));
    else estado.emitir('vista');
  };
  return h('section', { class: 'tarjeta habitos-tarjeta centrado' },
    h('p', { class: 'habitos-progreso' }, `${x?.nombre ?? ''} · no`),
    h('p', { class: 'habitos-frase' }, p.frase),
    h('h2', {}, '¿Qué ha pasado?'),
    h('div', { class: 'habitos-motivos' }, Object.entries(MOTIVOS).map(([k, m]) =>
      h('button', { type: 'button', class: 'boton secundario', onclick: () => elegir(k) }, m.texto))),
    h('button', { type: 'button', class: 'boton enlace', onclick: () => elegir(null) }, 'Prefiero no decirlo'));
}

// ---------------------------------------------------------------- cómo vas (7, 15 y 30 días)
function resumen(d, hoy) {
  const periodos = resumenPeriodos(d, hoy);
  const cifra = (c) => (c?.posibles ? `${porcentaje(c)} %` : '—');
  const lista = habitosActivos(d).filter(cuenta).filter((x) => periodos.at(-1).porHabito.get(x.id)?.posibles);
  const orden = [...lista.filter((x) => x.bloque === 'construccion' && !pausadoHoy(x, hoy)),
    ...lista.filter((x) => x.bloque !== 'construccion' && !pausadoHoy(x, hoy))];
  const suma = (filtro) => periodos.map((p) => {
    const t = { posibles: 0, si: 0 };
    for (const x of orden.filter(filtro)) { const c = p.porHabito.get(x.id); t.posibles += c.posibles; t.si += c.si; }
    return t;
  });
  const construccion = suma((x) => x.bloque === 'construccion');
  const filas = orden.map((x) => h('tr', {}, h('td', {}, x.nombre),
    ...periodos.map((p) => h('td', { class: 'num' }, cifra(p.porHabito.get(x.id))))));
  const desde30 = periodos.at(-1).desde;
  const motivos = orden.map((x) => {
    const m = motivosEntre(d, x, desde30, sumarDias(hoy, -1));
    const claves = Object.keys(m).sort((a, b) => m[b] - m[a]);
    if (!claves.length) return '';
    return h('li', {}, h('strong', {}, x.nombre), ': ', claves.map((k) => `${MOTIVOS[k].texto.toLowerCase()} ${m[k]}`).join(', '),
      h('span', { class: 'suave' }, ` → ${MOTIVOS[claves[0]].arreglo}`));
  }).filter(Boolean);
  return h('section', { class: 'tarjeta' },
    h('h2', {}, 'Cómo vas'),
    h('table', { class: 'tabla-musculos' },
      h('thead', {}, h('tr', {}, h('th', {}, ''), ...periodos.map((p) => h('th', { class: 'num' }, `${p.dias} días`)))),
      h('tbody', {}, ...filas,
        h('tr', { class: 'habitos-total' }, h('td', {}, h('strong', {}, 'En construcción')),
          ...construccion.map((c) => h('td', { class: 'num' }, h('strong', {}, cifra(c))))),
        h('tr', { class: 'habitos-total' }, h('td', {}, 'Todos'), ...periodos.map((p) => h('td', { class: 'num' }, cifra(p.total)))))),
    h('p', { class: 'suave' }, 'Sin contar hoy. Lo que no apuntaste cuenta como no hecho.'),
    motivos.length ? h('div', {}, h('h3', {}, 'Por qué no, en 30 días'), h('ul', { class: 'habitos-motivos-lista' }, ...motivos)) : '');
}

// Varios días seguidos dejándolo para luego: ¿lo pasamos más tarde en el día? No lo mueve solo.
function tarjetaMasTarde(d, x, hoy) {
  const n = diasSeguidosLuego(d, x, hoy);
  return h('section', { class: 'tarjeta habitos-tarjeta habitos-subir centrado' },
    h('p', { class: 'habitos-progreso' }, `${x.nombre} · ${n} días seguidos para luego`),
    h('h2', {}, '¿Lo pasamos más tarde?'),
    h('p', { class: 'habitos-minimo' }, 'Saldría el último de los hábitos del día.'),
    h('div', { class: 'habitos-botones' },
      h('button', { type: 'button', class: 'boton grande habitos-si', onclick: () => {
        estado.cambiar((y) => pasarMasTarde(y, x.id, hoy));
        aviso(`«${x.nombre}» sale ahora el último.`);
      } }, 'Sí, más tarde'),
      h('button', { type: 'button', class: 'boton grande secundario', onclick: () => estado.cambiar((y) => {
        const z = y.habitos.find((w) => w.id === x.id); if (z) z.masTardeAvisado = hoy;
      }) }, 'Déjalo así')));
}

function textoFase(d, x, hoy) {
  if (!tieneFases(x)) return '';
  const p = progresoFase(d, x, hoy);
  return ` · Fase ${faseActual(x) + 1} de ${x.fases.length} (${p.racha}/${p.faltaRacha} seguidos, ${p.total}/${p.faltaTotal})`;
}

// ---------------------------------------------------------------- la tarjeta
function tarjetaDelDia(d, hoy) {
  const lista = pendientes(d, hoy);
  const total = delDia(d, hoy).length;
  const hechas = total - lista.length;
  const aplazados = leerLuego(hoy);
  const actual = siguienteTarjeta(lista, aplazados, hechas);

  if (!actual) {
    const contables = delDia(d, hoy).filter(cuenta);
    const si = contables.filter((x) => estadoDe(d, x, hoy) === 'si').length;
    return h('section', { class: 'tarjeta habitos-tarjeta centrado' },
      h('p', { class: 'habitos-progreso' }, fechaLarga(hoy)),
      h('h2', {}, total ? 'Día completo' : 'Hoy no toca ningún hábito'),
      contables.length ? h('p', { class: 'habitos-resumen-dia' }, `${si} de ${contables.length} hechos`) : '',
      ordenDelDia(d, hoy).length ? h('p', { class: 'suave habitos-orden' }, 'Orden de hoy: ' + ordenDelDia(d, hoy)
        .map(({ id, hora }) => `${d.habitos.find((y) => y.id === id)?.nombre ?? '?'} ${hora.slice(11, 16)}`).join(' · ')) : '',
      botonDeshacer());
  }

  // Antes de `estado.cambiar`, que repinta al momento: si no, el repintado no vería ni el «deshacer» ni lo aparcado.
  const contestar = (valor) => {
    guardarLuego(hoy, leerLuego(hoy).filter((a) => a.id !== actual.id));
    deshacer.push({ fecha: hoy, id: actual.id });
    motivoPendiente = valor === 'no' && !actual.enlace ? { fecha: hoy, id: actual.id, frase: fraseNueva() } : null;
    estado.cambiar((x) => { responder(x, hoy, actual.id, valor); apuntarHora(x, hoy, actual.id); });
  };
  const luego = () => {
    guardarLuego(hoy, aplazar(leerLuego(hoy), actual.id, hechas));
    estado.cambiar((x) => apuntarLuego(x, hoy, actual.id));
  };
  const enlace = ENLACES[actual.enlace];
  const botonLuego = h('button', { type: 'button', class: 'boton secundario habitos-luego', onclick: luego }, 'Luego');
  // Las enlazadas al diario llevan sus propios botones: el alcohol, sus tres respuestas de siempre (la primera es la
  // que cuenta como hecho); cómo te levantaste, sus cinco estrellas.
  let botones;
  if (enlace?.estrellas) {
    botones = [h('div', { class: 'estrellas', role: 'radiogroup', 'aria-label': `${actual.nombre}, de 1 a 5` },
      [1, 2, 3, 4, 5].map((n) => h('button', { type: 'button', role: 'radio', 'aria-checked': 'false', class: 'estrella',
        'aria-label': `${n}: ${enlace.nombres[n]}`, title: enlace.nombres[n], onclick: () => contestar(n) }, '★'))), botonLuego];
  } else if (enlace) {
    botones = [...enlace.opciones.map(([k, t], i) => h('button', { type: 'button',
      class: `boton grande ${i ? 'habitos-no' : 'habitos-si'}`, onclick: () => contestar(k) }, t)), botonLuego];
  } else {
    botones = [h('button', { type: 'button', class: 'boton grande habitos-si', onclick: () => contestar('si') }, 'Sí'),
      h('button', { type: 'button', class: 'boton grande habitos-no', onclick: () => contestar('no') }, 'No'), botonLuego];
  }
  return h('section', { class: 'tarjeta habitos-tarjeta centrado' },
    h('p', { class: 'habitos-progreso' }, `${hechas + 1} de ${total}` + (esEstrellas(actual) ? '' : ` · ${BLOQUES[actual.bloque] ?? ''}`)
      + textoFase(d, actual, hoy)),
    h('h2', { class: 'habitos-nombre' }, actual.nombre),
    minimoDe(actual) ? h('p', { class: 'habitos-minimo' }, minimoDe(actual)) : '',
    actual.plan ? h('p', { class: 'habitos-plan' }, actual.plan) : '',
    actual.premio ? h('p', { class: 'habitos-premio' }, `Premio: ${actual.premio}`) : '',
    h('div', { class: `habitos-botones${enlace?.opciones?.length === 3 ? ' tres' : ''}` }, ...botones),
    botonDeshacer());
}

function botonDeshacer() {
  if (!deshacer.length) return '';
  return h('button', { type: 'button', class: 'boton enlace', onclick: () => {
    const { fecha, id } = deshacer.pop();
    if (motivoPendiente?.id === id) motivoPendiente = null;
    // Lo deshecho vuelve a salir el primero.
    guardarLuego(fecha, [{ id, marca: -1 }, ...leerLuego(fecha).filter((a) => a.id !== id)]);
    estado.cambiar((x) => { responder(x, fecha, id, null); quitarHora(x, fecha, id); apuntarMotivo(x, fecha, id, null); });
  } }, 'Deshacer la última');
}

function tarjetaPrimeraVez() {
  return h('section', { class: 'tarjeta centrado' },
    h('h2', {}, 'Tus hábitos'),
    h('p', {}, 'Cada día te sale una tarjeta por hábito: Sí, No o Luego. Abajo verás el cuadrante del mes.'),
    h('p', { class: 'suave' }, 'Empieza añadiendo tus hábitos uno a uno o pegando una lista, en «Mis hábitos».'));
}

// ---------------------------------------------------------------- el cuadrante
function cuadrante(d, hoy) {
  const mes = mesElegido ?? hoy.slice(0, 7);
  const [a, m] = mes.split('-').map(Number);
  const primero = `${mes}-01`;
  const nDias = new Date(a, m, 0).getDate();
  const ultimo = `${mes}-${String(nDias).padStart(2, '0')}`;
  const lista = habitosActivos(d);
  const { total, porHabito } = cuentas(d, primero, ultimo, hoy);
  const lunes = sumarDias(hoy, -diaSemana(hoy));
  const semana = cuentas(d, lunes, sumarDias(lunes, 6), hoy).total;

  const irMes = (n) => {
    const f = new Date(a, m - 1 + n, 1);
    mesElegido = `${f.getFullYear()}-${String(f.getMonth() + 1).padStart(2, '0')}`;
    estado.emitir('vista');
  };
  const cifra = (c) => (c.posibles ? `${porcentaje(c)} %` : '—');
  const detalle = (c) => (c.posibles ? `${c.si} de ${c.posibles}` + (c.vacio ? ` · ${c.vacio} sin apuntar` : '') : 'sin días');

  const dias = Array.from({ length: nDias }, (_, i) => `${mes}-${String(i + 1).padStart(2, '0')}`);
  const cabecera = h('tr', {}, h('th', { class: 'habitos-col-nombre' }, ''),
    ...dias.map((f) => h('th', { class: f === hoy ? 'hoy' : '' },
      h('span', {}, String(Number(f.slice(8)))), h('small', {}, DIAS_SEMANA[diaSemana(f)]))),
    h('th', {}, '%'));
  const filas = lista.map((x) => {
    const c = porHabito.get(x.id);
    // Las estrellas no tienen porcentaje: al final va su media del mes.
    let pie = c?.posibles ? String(porcentaje(c)) : '—';
    if (esEstrellas(x)) {
      const media = mediaEstrellas(d, x, primero, ultimo, hoy);
      pie = media ? `${String(Math.round(media * 10) / 10).replace('.', ',')}★` : '—';
    }
    return h('tr', { class: pausadoHoy(x, hoy) ? 'habitos-pausado' : '' }, h('th', { class: 'habitos-col-nombre' }, x.nombre,
      tieneFases(x) ? h('small', { class: 'habitos-fase' }, ` F${faseActual(x) + 1}`) : '',
      pausadoHoy(x, hoy) ? h('small', { class: 'habitos-fase' }, ' · en pausa') : ''),
      ...dias.map((f) => celda(d, x, f, hoy)),
      h('td', { class: 'habitos-pct' }, pie));
  });

  return h('section', { class: 'tarjeta centrado' },
    h('div', { class: 'fila-botones habitos-mes' },
      h('button', { type: 'button', class: 'boton secundario', 'aria-label': 'Mes anterior', onclick: () => irMes(-1) }, '‹'),
      h('h2', {}, `${MESES[m - 1].charAt(0).toUpperCase()}${MESES[m - 1].slice(1)} ${a}`),
      h('button', { type: 'button', class: 'boton secundario', 'aria-label': 'Mes siguiente', disabled: mes >= hoy.slice(0, 7),
        onclick: () => irMes(1) }, '›')),
    h('div', { class: 'habitos-global' },
      h('div', {}, h('strong', {}, cifra(total)), h('span', {}, 'este mes'), h('small', { class: 'suave' }, detalle(total))),
      mes === hoy.slice(0, 7)
        ? h('div', {}, h('strong', {}, cifra(semana)), h('span', {}, 'esta semana'), h('small', { class: 'suave' }, detalle(semana)))
        : ''),
    desplazadoAHoy(h('div', { class: 'habitos-cuadrante' }, h('table', {}, h('thead', {}, cabecera), h('tbody', {}, ...filas)))),
    h('p', { class: 'suave habitos-leyenda' },
      h('span', { class: 'habitos-muestra si' }), ' sí  ', h('span', { class: 'habitos-muestra no' }), ' no  ',
      h('span', { class: 'habitos-muestra vacio' }), ' sin apuntar  ', h('span', { class: 'habitos-muestra no-toca' }), ' no toca'),
    h('p', { class: 'suave' }, 'Toca una casilla para corregirla: sí, no, sin apuntar.'));
}

// En el móvil no cabe el mes entero: el cuadrante se abre con hoy a la vista, a la derecha.
function desplazadoAHoy(caja) {
  setTimeout(() => {
    const hoy = caja.isConnected && caja.querySelector('th.hoy');
    if (!hoy) return;
    const exceso = hoy.getBoundingClientRect().right - caja.getBoundingClientRect().right;
    if (exceso > 0) caja.scrollLeft += exceso + 40;
  }, 30);
  return caja;
}

function celda(d, x, f, hoy) {
  if (f > hoy) return h('td', { class: 'futuro' });
  if (!toca(x, f)) return h('td', { class: 'no-toca' });
  const valor = valorDe(d, x, f);
  // Al tocar, el valor siguiente de la vuelta: sí, no, sin apuntar; en el alcohol, sus tres respuestas; en las
  // estrellas, de 1 a 5 y vacío.
  const enlace = ENLACES[x.enlace];
  let vuelta = [null, 'si', 'no'];
  if (enlace?.estrellas) vuelta = [null, 1, 2, 3, 4, 5];
  else if (enlace) vuelta = [null, ...enlace.opciones.map(([k]) => k)];
  const siguiente = vuelta[(vuelta.indexOf(valor ?? null) + 1) % vuelta.length];
  const tocar = () => estado.cambiar((y) => responder(y, f, x.id, siguiente));
  if (enlace?.estrellas) {
    return h('td', { class: valor ? 'estrellas-celda' : 'vacio' },
      h('button', { type: 'button', 'aria-label': `${x.nombre}, ${f}: ${valor ? `${valor} de 5` : 'sin apuntar'}`, onclick: tocar },
        valor ? String(valor) : ''));
  }
  const v = estadoDe(d, x, f);
  let texto = v === 'si' ? 'sí' : v === 'no' ? 'no' : 'sin apuntar';
  const hora = horaDe(d, f, x.id);
  if (hora && v) texto += ` a las ${hora.slice(11, 16)}`;
  if (enlace && valor) texto = Object.fromEntries(enlace.opciones)[valor] ?? texto;
  return h('td', { class: v ?? 'vacio' },
    h('button', { type: 'button', 'aria-label': `${x.nombre}, ${f}: ${texto}`, onclick: tocar }));
}

// ---------------------------------------------------------------- las fases de un hábito
// Una fase por línea, de la más fácil a la más difícil; cuándo se sube; y en qué fase estás (para corregirla a mano).
// Si el hábito no tenía fases, su mínimo de siempre entra como fase 1 si no lo has escrito tú.
function editorFases(d, x, hoy, cambiar) {
  const escalera = h('textarea', { rows: String(Math.max(3, (x.fases?.length ?? 0) + 1)), 'aria-label': `Fases de ${x.nombre}`,
    placeholder: 'Una fase por línea, de la más fácil a la más difícil.\nEj.: 2 minutos\n10 minutos\n20 minutos',
    onchange: (e) => cambiar(x.id, (z) => {
      let texto = e.target.value;
      if (!tieneFases(z) && !texto.trim()) return;
      if (!tieneFases(z) && z.minimo && !texto.includes(z.minimo)) texto = `${z.minimo}\n${texto}`;
      ponerEscalera(z, texto, hoy);
    }) });
  escalera.value = (x.fases ?? []).map((f) => f.minimo).join('\n');
  const numero = (campo, etiqueta, defecto) => h('label', { class: 'campo' }, h('span', { class: 'etiqueta-campo' }, etiqueta),
    h('input', { type: 'text', inputmode: 'numeric', value: String(x[campo] ?? defecto),
      onchange: (e) => cambiar(x.id, (z) => { const n = parseInt(e.target.value, 10); if (n > 0 && n < 400) z[campo] = n; }) }));
  return h('details', { class: 'explicacion' },
    h('summary', {}, tieneFases(x) ? `Fases: estás en la ${faseActual(x) + 1} de ${x.fases.length}` : 'Fases (opcional)'),
    h('p', { class: 'suave' }, 'Sube cuando lleves los días seguidos O los días en total que digas aquí, contados desde que '
      + 'empezaste la fase. La app te pregunta antes de subir.'),
    escalera,
    h('div', { class: 'fila-campos' }, numero('subirRacha', 'Días seguidos', SUBIR_RACHA), numero('subirTotal', 'o días en total', SUBIR_TOTAL)),
    tieneFases(x) ? h('div', { class: 'fila-marcas compacta' }, x.fases.map((f, k) => h('button', { type: 'button',
      class: `boton-marca${faseActual(x) === k ? ' activo' : ''}`, title: f.minimo,
      onclick: () => cambiar(x.id, (z) => ponerFase(z, k, hoy)) }, `Fase ${k + 1}`))) : '');
}

// ---------------------------------------------------------------- la lista
function editor(d, hoy) {
  const lista = habitosActivos(d);
  const mover = (id, paso) => estado.cambiar((y) => {
    const orden = habitosActivos(y);
    const i = orden.findIndex((z) => z.id === id);
    const j = i + paso;
    if (j < 0 || j >= orden.length) return;
    [orden[i], orden[j]] = [orden[j], orden[i]];
    orden.forEach((z, k) => { z.orden = k; });
  });
  const cambiar = (id, fn, opciones) => estado.cambiar((y) => { const z = (y.habitos ?? []).find((w) => w.id === id); if (z) fn(z); }, opciones);

  const fichas = lista.map((x, i) => h('details', { class: 'explicacion habitos-ficha' },
    h('summary', {}, x.nombre, h('small', { class: 'suave' }, ` · ${pausadoHoy(x, hoy) ? 'en pausa' : textoDias(x.dias)}`)),
    x.enlace ? h('p', { class: 'nota' }, 'Va con el diario del sueño: se guarda en el día en que te levantas.') : '',
    h('label', { class: 'campo' }, h('span', { class: 'etiqueta-campo' }, 'Nombre'),
      h('input', { type: 'text', value: x.nombre, oninput: (e) => cambiar(x.id, (z) => { z.nombre = e.target.value; }, { tecleo: true }),
        onchange: () => estado.emitir('vista') })),
    tieneFases(x) ? '' : h('label', { class: 'campo' }, h('span', { class: 'etiqueta-campo' }, 'Lo mínimo que cuenta'),
      h('input', { type: 'text', value: x.minimo ?? '', oninput: (e) => cambiar(x.id, (z) => { z.minimo = e.target.value; }, { tecleo: true }) })),
    x.enlace ? '' : h('label', { class: 'campo' }, h('span', { class: 'etiqueta-campo' }, 'Tu plan: «Después de…, hago…»'),
      h('input', { type: 'text', value: x.plan ?? '', placeholder: 'Después de levantarme, me siento en la cama y…',
        oninput: (e) => cambiar(x.id, (z) => { z.plan = e.target.value; }, { tecleo: true }) })),
    x.enlace ? '' : h('label', { class: 'campo' }, h('span', { class: 'etiqueta-campo' }, 'Premio (lo que solo te das con este hábito)'),
      h('input', { type: 'text', value: x.premio ?? '', placeholder: 'Ej.: el audiolibro, solo en el gym',
        oninput: (e) => cambiar(x.id, (z) => { z.premio = e.target.value; }, { tecleo: true }) })),
    editorFases(d, x, hoy, cambiar),
    h('div', { class: 'fila-marcas compacta' }, DIAS_SEMANA.map((letra, k) => {
      const dias = x.dias?.length ? x.dias : TODOS_LOS_DIAS;
      const activo = dias.includes(k);
      return h('button', { type: 'button', class: `boton-marca${activo ? ' activo' : ''}`, 'aria-pressed': String(activo),
        onclick: () => cambiar(x.id, (z) => {
          const actual = z.dias?.length ? z.dias : [...TODOS_LOS_DIAS];
          const nuevos = activo ? actual.filter((n) => n !== k) : [...actual, k].sort((p, q) => p - q);
          z.dias = nuevos.length ? nuevos : [...TODOS_LOS_DIAS];
        }) }, letra);
    })),
    h('div', { class: 'fila-marcas compacta' }, Object.entries(BLOQUES).map(([clave, texto]) => h('button', { type: 'button',
      class: `boton-marca${x.bloque === clave ? ' activo' : ''}`, onclick: () => cambiar(x.id, (z) => { z.bloque = clave; }) }, texto))),
    h('div', { class: 'fila-botones' },
      h('button', { type: 'button', class: 'boton secundario', disabled: i === 0, onclick: () => mover(x.id, -1) }, 'Subir'),
      h('button', { type: 'button', class: 'boton secundario', disabled: i === lista.length - 1, onclick: () => mover(x.id, 1) }, 'Bajar'),
      pausadoHoy(x, hoy)
        ? h('button', { type: 'button', class: 'boton secundario', onclick: () => cambiar(x.id, (z) => reanudar(z, hoy)) }, 'Reanudar')
        : h('button', { type: 'button', class: 'boton secundario', title: 'Deja de salir y de contar; lo apuntado se guarda',
          onclick: () => cambiar(x.id, (z) => pausar(z, hoy)) }, 'Pausar'),
      h('button', { type: 'button', class: 'boton peligro', onclick: async () => {
        if (await confirmar(`¿Quitar «${x.nombre}»? Lo que ya apuntaste se guarda.`, { si: 'Quitar', peligro: true })) {
          cambiar(x.id, (z) => { z.borrado = true; });
        }
      } }, 'Quitar'))));

  const anadir = (nuevos) => estado.cambiar((y) => {
    y.habitos ??= [];
    let orden = habitosActivos(y).length;
    for (const n of nuevos) {
      y.habitos.push({ id: nuevoId('hab'), nombre: n.nombre, minimo: n.minimo ?? '', dias: n.dias ?? [...TODOS_LOS_DIAS],
        bloque: n.bloque ?? 'mantenimiento', orden: orden++, desde: hoy,
        ...(n.fases ? { fases: n.fases, fase: 0, faseDesde: hoy } : {}) });
    }
  });
  const nombreNuevo = h('input', { type: 'text', placeholder: 'Nombre del hábito', 'aria-label': 'Nombre del hábito nuevo' });
  const pegado = h('textarea', { rows: '6', 'aria-label': 'Lista de hábitos',
    placeholder: 'Meditar | 2 min al despertar | todos | construcción\nGym | Ir, aunque sea corto | V-L | construcción\nPuntualidad | | todos | mantenimiento' });

  return h('details', { class: 'tarjeta formulario apartado' },
    h('summary', {}, `Mis hábitos (${lista.length})`),
    ...fichas,
    h('div', { class: 'fila-campos' }, nombreNuevo,
      h('button', { type: 'button', class: 'boton', onclick: () => {
        const nombre = nombreNuevo.value.trim();
        if (!nombre) return aviso('Escribe el nombre del hábito', { tipo: 'error' });
        anadir([{ nombre }]);
      } }, 'Añadir')),
    h('details', { class: 'explicacion' }, h('summary', {}, 'Pegar una lista entera'),
      h('p', { class: 'suave' }, 'Una línea por hábito: nombre | lo mínimo | días | bloque | fases. Días: «todos», letras sueltas '
        + '(L M X J V S D) o un tramo («L-V», «V-L»). Bloque: «construcción» o «mantenimiento». Fases, opcionales, separadas '
        + 'por « / ». Se añaden detrás de los que ya tienes.'),
      pegado,
      h('button', { type: 'button', class: 'boton', onclick: () => {
        const nuevos = leerLista(pegado.value);
        if (!nuevos.length) return aviso('No hay ninguna línea con nombre', { tipo: 'error' });
        anadir(nuevos);
        aviso(`Añadidos ${nuevos.length} hábitos`);
      } }, 'Añadir estos hábitos')));
}
