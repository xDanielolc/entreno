// Pantalla «Hábitos» (#/habitos), desde la 0.92.0.
// Arriba, una tarjeta con el siguiente hábito del día y tres botones: Sí, No y Luego. Nada más.
// Debajo, «Cómo vas» (barras con semáforo) y el cuadrante (hoy, la semana o el mes; un hábito por fila, un día por columna).
// Al final, la lista de hábitos para editarla, añadir uno de la app o pegar una entera.
import * as estado from '../estado.js';
import {
  BLOQUES, DIAS_SEMANA, ENLACES, apuntarHora, horaDe, ordenDelDia, quitarHora, SUBIR_RACHA, SUBIR_TOTAL, TODOS_LOS_DIAS, aplazar, cuenta, cuentas, delDia,
  diaDeHabitos, diaSemana, esEstrellas, estadoDe, faseActual, habitosActivos, leerLista, listoParaSubir, mediaEstrellas,
  minimoDe, pendientes, ponerEscalera, ponerFase, porcentaje, progresoFase, responder, siguienteTarjeta, sumarDias,
  apuntarLuego, apuntarOrden, cambioDeOrden, textoOrden, trasDe, diasSeguidosLuego, pasarMasTarde, sugerirMasTarde, pausadoHoy, pausar, reanudar,
  MOTIVOS, apuntarMotivo, elegirFrase, FRASES_NO, listoParaBajar, motivosEntre, BAJAR_DIAS, BAJAR_POR_DEBAJO,
  textoDias, tieneFases, toca, valorDe,
  AUTOS, autoDe, noSeDe, diasSinRellenar, tendencia, resumenDias, PREDEFINIDOS, yaTienePredefinido, UMBRAL_TENDENCIA,
} from '../habitos.js';
import { entradaDe } from '../diario.js';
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
// El cuadrante se abre solo con hoy (0.99.0, Dan): la semana y el mes, con un botón. Se recuerda mientras la app esté abierta.
let modoCuadrante = 'hoy';
let semanaElegida = null; // el lunes de la semana a la vista
const MODOS_CUADRANTE = { hoy: 'Hoy', semana: 'Semana', mes: 'Mes' };
// «Cómo vas»: 30 días por defecto y botones rápidos, como en Equilibrio.
const PERIODOS_RESUMEN = { 7: '7 días', 15: '15 días', 30: '30 días', propio: 'Otro' };
let periodoResumen = '30';
let diasResumen = 30;

const MESES = ['enero', 'febrero', 'marzo', 'abril', 'mayo', 'junio', 'julio', 'agosto', 'septiembre', 'octubre',
  'noviembre', 'diciembre'];
const NOMBRES_DIA = ['lunes', 'martes', 'miércoles', 'jueves', 'viernes', 'sábado', 'domingo'];

// Para el aviso de Inicio: abre Hábitos con la semana a la vista.
export function abrirSemanaHabitos() {
  modoCuadrante = 'semana';
  semanaElegida = null;
}

// Aviso de días de esta semana sin rellenar (0.99.0), en Inicio y en Hábitos.
export function tarjetaSinRellenar(d, { enInicio = false } = {}) {
  const hoy = diaDeHabitos();
  const faltan = diasSinRellenar(d, hoy);
  if (!faltan.length) return null;
  const nombres = faltan.map(({ fecha }) => `${NOMBRES_DIA[diaSemana(fecha)]} ${Number(fecha.slice(8))}`);
  const lista = nombres.length > 1 ? `${nombres.slice(0, -1).join(', ')} y ${nombres.at(-1)}` : nombres[0];
  return h('div', { class: 'tarjeta aviso-tarjeta fila-aviso habitos-sin-rellenar' },
    h('span', {}, `Hábitos sin rellenar esta semana: ${lista}.`),
    enInicio
      ? h('a', { class: 'boton', href: '#/habitos', onclick: abrirSemanaHabitos }, 'Rellenar')
      : modoCuadrante === 'semana' && !semanaElegida ? ''
        : h('button', { type: 'button', class: 'boton', onclick: () => { abrirSemanaHabitos(); estado.emitir('vista'); } }, 'Ver la semana'));
}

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
    tarjetaSinRellenar(d) ?? '',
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

// ---------------------------------------------------------------- cómo vas (barras con semáforo, 0.99.0)
// Una barra por hábito con su porcentaje de los últimos N días (30 por defecto), coloreada según cómo va frente a los
// N anteriores: verde mejora, ámbar igual (±10 puntos), rojo empeora; gris si antes no hay con qué comparar.
const CLASE_TENDENCIA = { mejora: 'listo', igual: 'medio', empeora: 'cansado' };
const FLECHA = { mejora: '▲', igual: '=', empeora: '▼' };

function resumen(d, hoy) {
  const caja = h('section', { class: 'tarjeta habitos-como-vas' });
  const pintar = () => {
    const r = resumenDias(d, hoy, diasResumen);
    const lista = habitosActivos(d).filter(cuenta).filter((x) => !pausadoHoy(x, hoy) && r.ahora.porHabito.get(x.id)?.posibles);
    const orden = [...lista.filter((x) => x.bloque === 'construccion'), ...lista.filter((x) => x.bloque !== 'construccion')];
    const suma = (cs, filtro) => {
      const t = { posibles: 0, si: 0 };
      for (const x of orden.filter(filtro)) { const c = cs.porHabito.get(x.id); t.posibles += c?.posibles ?? 0; t.si += c?.si ?? 0; }
      return t;
    };
    const barra = (nombre, ahora, antes, { fuerte = false } = {}) => {
      const pct = porcentaje(ahora) ?? 0;
      const t = tendencia(ahora, antes);
      const cambio = t ? ` ${FLECHA[t.clave]} ${t.dif > 0 ? '+' : ''}${t.dif}` : '';
      return h('div', { class: `barra-media habitos-barra ${t ? CLASE_TENDENCIA[t.clave] : 'sin-tendencia'}`, role: 'img',
        'aria-label': `${nombre}: ${pct} %${t ? `, ${t.clave} (${t.dif > 0 ? '+' : ''}${t.dif} puntos)` : ''}` },
      h('span', { class: 'texto' }, fuerte ? h('strong', {}, nombre) : h('span', {}, nombre),
        h('span', { class: 'habitos-barra-cifra' }, `${pct} %`, h('small', {}, cambio))),
      h('span', { class: 'carril' }, h('span', { class: 'relleno', style: `width: ${pct}%` })));
    };
    const motivos = orden.map((x) => {
      const m = motivosEntre(d, x, r.desde, r.hasta);
      const claves = Object.keys(m).sort((a, b) => m[b] - m[a]);
      if (!claves.length) return '';
      return h('li', {}, h('strong', {}, x.nombre), ': ', claves.map((k) => `${MOTIVOS[k].texto.toLowerCase()} ${m[k]}`).join(', '),
        h('span', { class: 'suave' }, ` → ${MOTIVOS[claves[0]].arreglo}`));
    }).filter(Boolean);
    const enConstruccion = (x) => x.bloque === 'construccion';
    caja.replaceChildren(...[
      h('h2', {}, 'Cómo vas'),
      h('div', { class: 'fila-marcas compacta centrada' }, Object.entries(PERIODOS_RESUMEN).map(([k, texto]) => h('button', {
        type: 'button', class: `boton-marca${k === periodoResumen ? ' activo' : ''}`, 'aria-pressed': String(k === periodoResumen),
        onclick: () => { periodoResumen = k; if (k !== 'propio') diasResumen = Number(k); pintar(); } }, texto))),
      periodoResumen === 'propio' && h('label', { class: 'periodo-propio' }, 'Últimos',
        h('input', { type: 'text', inputmode: 'numeric', value: String(diasResumen), 'aria-label': 'Días',
          onchange: (e) => { const n = Math.round(Number(e.target.value)); if (n >= 1 && n <= 365) diasResumen = n; pintar(); } }),
        'días'),
      orden.length
        ? h('div', { class: 'habitos-barras' },
          ...orden.map((x) => barra(x.nombre, r.ahora.porHabito.get(x.id), r.antes.porHabito.get(x.id))),
          orden.some(enConstruccion) && barra('En construcción', suma(r.ahora, enConstruccion), suma(r.antes, enConstruccion), { fuerte: true }),
          barra('Todos', suma(r.ahora, () => true), suma(r.antes, () => true), { fuerte: true }))
        : h('p', { class: 'suave' }, `Sin días con hábitos en los últimos ${diasResumen}.`),
      h('div', { class: 'leyenda' },
        [['listo', 'Mejora'], ['medio', `Igual (±${UMBRAL_TENDENCIA})`], ['cansado', 'Empeora']].map(([clase, texto]) =>
          h('span', { class: 'leyenda-item' }, h('span', { class: `leyenda-color ${clase}` }), texto))),
      h('p', { class: 'suave' }, `Frente a los ${diasResumen} días anteriores. Sin contar hoy; lo no apuntado cuenta como no hecho y «?», ni como hecho ni como fallo.`),
      motivos.length && h('div', {}, h('h3', {}, `Por qué no, en ${diasResumen} días`), h('ul', { class: 'habitos-motivos-lista' }, ...motivos)),
    ].filter(Boolean));
  };
  pintar();
  return caja;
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
    actual.auto === 'levantarse' ? h('p', { class: 'suave' }, 'Cuando pases la hora del reloj a Sueño, mandará ella.') : '',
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
  const lista = habitosActivos(d);
  const cifra = (c) => (c.posibles ? `${porcentaje(c)} %` : '—');
  const detalle = (c) => (c.posibles ? `${c.si} de ${c.posibles}` + (c.vacio ? ` · ${c.vacio} sin apuntar` : '') : 'sin días');
  const lunesHoy = sumarDias(hoy, -diaSemana(hoy));
  const cambiarModo = (k) => { modoCuadrante = k; semanaElegida = null; mesElegido = null; estado.emitir('vista'); };

  // Qué días se ven, el título y cómo se pasa de uno a otro.
  let dias;
  let titulo;
  let navegar = null; // { anterior, siguiente, haySiguiente, etiqueta }
  let global = '';
  if (modoCuadrante === 'mes') {
    const mes = mesElegido ?? hoy.slice(0, 7);
    const [a, m] = mes.split('-').map(Number);
    const nDias = new Date(a, m, 0).getDate();
    dias = Array.from({ length: nDias }, (_, i) => `${mes}-${String(i + 1).padStart(2, '0')}`);
    titulo = `${MESES[m - 1].charAt(0).toUpperCase()}${MESES[m - 1].slice(1)} ${a}`;
    const irMes = (n) => {
      const f = new Date(a, m - 1 + n, 1);
      mesElegido = `${f.getFullYear()}-${String(f.getMonth() + 1).padStart(2, '0')}`;
      estado.emitir('vista');
    };
    navegar = { anterior: () => irMes(-1), siguiente: () => irMes(1), haySiguiente: mes < hoy.slice(0, 7), etiqueta: 'Mes' };
    const total = cuentas(d, dias[0], dias.at(-1), hoy).total;
    const semana = cuentas(d, lunesHoy, sumarDias(lunesHoy, 6), hoy).total;
    global = h('div', { class: 'habitos-global' },
      h('div', {}, h('strong', {}, cifra(total)), h('span', {}, 'este mes'), h('small', { class: 'suave' }, detalle(total))),
      mes === hoy.slice(0, 7)
        ? h('div', {}, h('strong', {}, cifra(semana)), h('span', {}, 'esta semana'), h('small', { class: 'suave' }, detalle(semana)))
        : '');
  } else if (modoCuadrante === 'semana') {
    const lunes = semanaElegida ?? lunesHoy;
    dias = Array.from({ length: 7 }, (_, i) => sumarDias(lunes, i));
    const dom = dias[6];
    titulo = lunes === lunesHoy ? 'Esta semana' : `Del ${Number(lunes.slice(8))}-${lunes.slice(5, 7)} al ${Number(dom.slice(8))}-${dom.slice(5, 7)}`;
    const irSemana = (n) => { semanaElegida = sumarDias(lunes, 7 * n); estado.emitir('vista'); };
    navegar = { anterior: () => irSemana(-1), siguiente: () => irSemana(1), haySiguiente: lunes < lunesHoy, etiqueta: 'Semana' };
    const total = cuentas(d, lunes, dom, hoy).total;
    global = h('div', { class: 'habitos-global' },
      h('div', {}, h('strong', {}, cifra(total)), h('span', {}, lunes === lunesHoy ? 'esta semana' : 'esa semana'),
        h('small', { class: 'suave' }, detalle(total))));
  } else {
    dias = [hoy];
    titulo = 'Hoy';
  }
  const conPie = modoCuadrante !== 'hoy';
  const hayCortes = lista.some((x) => dias.some((f) => f <= hoy && cambioDeOrden(x, f)));
  const { porHabito } = cuentas(d, dias[0], dias.at(-1), hoy);

  const cabecera = h('tr', {}, h('th', { class: 'habitos-col-nombre' }, ''),
    ...dias.map((f) => h('th', { class: f === hoy ? 'hoy' : '' },
      h('span', {}, String(Number(f.slice(8)))), h('small', {}, DIAS_SEMANA[diaSemana(f)]))),
    conPie && h('th', {}, '%'));
  const filas = lista.map((x) => {
    const c = porHabito.get(x.id);
    // Las estrellas no tienen porcentaje: al final va su media.
    let pie = c?.posibles ? String(porcentaje(c)) : '—';
    if (esEstrellas(x)) {
      const media = mediaEstrellas(d, x, dias[0], dias.at(-1), hoy);
      pie = media ? `${String(Math.round(media * 10) / 10).replace('.', ',')}★` : '—';
    }
    return h('tr', { class: pausadoHoy(x, hoy) ? 'habitos-pausado' : '' }, h('th', { class: 'habitos-col-nombre' }, x.nombre,
      tieneFases(x) ? h('small', { class: 'habitos-fase' }, ` F${faseActual(x) + 1}`) : '',
      pausadoHoy(x, hoy) ? h('small', { class: 'habitos-fase' }, ' · en pausa') : ''),
      ...dias.map((f) => celda(d, x, f, hoy)),
      conPie && h('td', { class: 'habitos-pct' }, pie));
  });

  return h('section', { class: 'tarjeta centrado habitos-cuadrante-tarjeta' },
    h('div', { class: 'fila-marcas compacta centrada', role: 'group', 'aria-label': 'Qué días ver' },
      Object.entries(MODOS_CUADRANTE).map(([k, texto]) => h('button', { type: 'button',
        class: `boton-marca${k === modoCuadrante ? ' activo' : ''}`, 'aria-pressed': String(k === modoCuadrante),
        onclick: () => cambiarModo(k) }, texto))),
    h('div', { class: 'fila-botones habitos-mes' },
      navegar && h('button', { type: 'button', class: 'boton secundario', 'aria-label': `${navegar.etiqueta} anterior`, onclick: navegar.anterior }, '‹'),
      h('h2', {}, titulo),
      navegar && h('button', { type: 'button', class: 'boton secundario', 'aria-label': `${navegar.etiqueta} siguiente`,
        disabled: !navegar.haySiguiente, onclick: navegar.siguiente }, '›')),
    global,
    desplazadoAHoy(h('div', { class: `habitos-cuadrante${modoCuadrante === 'hoy' ? ' solo-hoy' : ''}` },
      h('table', {}, h('thead', {}, cabecera), h('tbody', {}, ...filas)))),
    h('p', { class: 'suave habitos-leyenda' },
      h('span', { class: 'habitos-muestra si' }), ' sí  ', h('span', { class: 'habitos-muestra no' }), ' no  ',
      h('span', { class: 'habitos-muestra nose' }, '?'), ' no me acuerdo  ',
      h('span', { class: 'habitos-muestra vacio' }), ' sin apuntar  ', h('span', { class: 'habitos-muestra no-toca' }), ' no toca',
      hayCortes ? ['  ', h('span', { class: 'habitos-muestra vacio cambio-orden' }), ' cambió de sitio'] : ''),
    h('p', { class: 'suave' }, 'Toca una casilla para cambiarla: sí, no, sin apuntar y, en días pasados, «?» si no te acuerdas. '
      + 'También en los días que no tocan.'));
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
  // Los días que no tocan (o en pausa) siguen rayados, pero se pueden marcar si lo hiciste igual (Dan, 12-12-2026).
  // Lo marcado esos días no entra en el porcentaje.
  const rayado = toca(x, f) ? '' : ' no-toca';
  // Raya a la izquierda el día en que cambiaste el hábito de sitio (0.105.0).
  const corte = cambioDeOrden(x, f);
  const conCorte = corte ? ' cambio-orden' : '';
  const dichoCorte = corte ? ` · desde este día va ${textoOrden(corte)}` : '';
  const valor = valorDe(d, x, f);
  const noSe = valor == null && noSeDe(d, f, x.id);
  // Al tocar, el valor siguiente de la vuelta: sí, no, sin apuntar; en el alcohol, sus tres respuestas; en las
  // estrellas, de 1 a 5. En días pasados, además «?» (no me acuerdo), que en las tarjetas no sale.
  const enlace = ENLACES[x.enlace];
  let vuelta = [null, 'si', 'no'];
  if (enlace?.estrellas) vuelta = [null, 1, 2, 3, 4, 5];
  else if (enlace) vuelta = [null, ...enlace.opciones.map(([k]) => k)];
  if (f < hoy) vuelta.push('?');
  const actual = noSe ? '?' : valor ?? null;
  const siguiente = vuelta[(vuelta.indexOf(actual) + 1) % vuelta.length];
  const auto = autoDe(d, x, f);
  const tocar = () => {
    // Lo que sale solo de otros datos no se cambia aquí: se cambia el dato.
    if (auto && x.auto === 'levantarse') {
      return aviso(`Sale de tu hora de levantarte (${entradaDe(d, f)?.levantado}). Si está mal, cámbiala en Sueño.`);
    }
    if (auto && x.auto === 'entreno') return aviso('Ese día terminaste un entrenamiento en la app: cuenta como sí.');
    return estado.cambiar((y) => responder(y, f, x.id, siguiente));
  };
  if (enlace?.estrellas) {
    const clase = valor ? 'estrellas-celda' : noSe ? 'nose' : rayado ? '' : 'vacio';
    return h('td', { class: `${clase}${rayado}${conCorte}` },
      h('button', { type: 'button', 'aria-label': `${x.nombre}, ${f}: ${valor ? `${valor} de 5` : noSe ? 'no me acuerdo' : 'sin apuntar'}${dichoCorte}`,
        onclick: tocar }, valor ? String(valor) : noSe ? '?' : ''));
  }
  const v = estadoDe(d, x, f);
  let texto = v === 'si' ? 'sí' : v === 'no' ? 'no' : v === '?' ? 'no me acuerdo' : 'sin apuntar';
  const hora = horaDe(d, f, x.id);
  if (hora && (v === 'si' || v === 'no')) texto += ` a las ${hora.slice(11, 16)}`;
  if (enlace && valor) texto = Object.fromEntries(enlace.opciones)[valor] ?? texto;
  if (auto) texto += ' (sale solo)';
  texto += dichoCorte;
  const clase = v === 'si' ? 'si' : v === 'no' ? 'no' : v === '?' ? 'nose' : rayado ? '' : 'vacio';
  return h('td', { class: `${clase}${rayado}${auto ? ' auto' : ''}${conCorte}`, title: corte ? `Desde aquí va ${textoOrden(corte)}` : null },
    h('button', { type: 'button', 'aria-label': `${x.nombre}, ${f}: ${texto}`, onclick: tocar }, v === '?' ? '?' : ''));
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
    const antes = trasDe(y, id);
    [orden[i], orden[j]] = [orden[j], orden[i]];
    orden.forEach((z, k) => { z.orden = k; });
    apuntarOrden(y, id, hoy, antes);
  });
  const cambiar = (id, fn, opciones) => estado.cambiar((y) => { const z = (y.habitos ?? []).find((w) => w.id === id); if (z) fn(z); }, opciones);

  const fichas = lista.map((x, i) => h('details', { class: 'explicacion habitos-ficha' },
    h('summary', {}, x.nombre, h('small', { class: 'suave' }, ` · ${pausadoHoy(x, hoy) ? 'en pausa' : textoDias(x.dias)}`)),
    x.enlace ? h('p', { class: 'nota' }, 'Va con el diario del sueño: se guarda en el día en que te levantas.') : '',
    AUTOS[x.auto] ? h('p', { class: 'nota' }, AUTOS[x.auto]) : '',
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
    x.historialOrden?.length ? h('p', { class: 'nota' }, 'Cambios de sitio: ' + x.historialOrden
      .map((c) => `desde el ${Number(c.desde.slice(8))}-${c.desde.slice(5, 7)}, ${textoOrden(c)}`).join('; ') + '.') : '',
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
        ...(n.fases ? { fases: n.fases, fase: 0, faseDesde: hoy } : {}),
        ...(n.predef ? { predef: n.predef } : {}), ...(n.auto ? { auto: n.auto } : {}), ...(n.enlace ? { enlace: n.enlace } : {}) });
    }
  });
  // Los de la app, como los ejercicios del catálogo (0.99.0): solo los que aún no tienes.
  const deLaApp = PREDEFINIDOS.filter((p) => !yaTienePredefinido(d, p));
  const nombreNuevo = h('input', { type: 'text', placeholder: 'Nombre del hábito', 'aria-label': 'Nombre del hábito nuevo' });
  const pegado = h('textarea', { rows: '6', 'aria-label': 'Lista de hábitos',
    placeholder: 'Meditar | 2 min al despertar | todos | construcción\nGym | Ir, aunque sea corto | V-L | construcción\nPuntualidad | | todos | mantenimiento' });

  return h('details', { class: 'tarjeta formulario apartado' },
    h('summary', {}, `Mis hábitos (${lista.length})`),
    ...fichas,
    deLaApp.length ? h('details', { class: 'explicacion' }, h('summary', {}, `Añadir uno de la app (${deLaApp.length})`),
      h('p', { class: 'suave' }, 'Los que dicen «se rellena solo» se marcan con lo que ya apuntas en la app (Sueño o los entrenamientos).'),
      ...deLaApp.map((p) => h('div', { class: 'habitos-predef' },
        h('span', {}, h('strong', {}, p.nombre), p.minimo ? h('small', { class: 'suave' }, ` · ${p.minimo}`) : '',
          p.auto || p.enlace ? h('small', { class: 'habitos-solo' }, ' · se rellena solo') : ''),
        h('button', { type: 'button', class: 'boton secundario', onclick: () => { anadir([p]); aviso(`Añadido «${p.nombre}»`); } }, 'Añadir')))) : '',
    h('p', { class: 'suave' }, 'O uno tuyo:'),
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
