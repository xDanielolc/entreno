// La tarjeta «Tu plan del sueño» (desde la 0.96.0): en qué fase estás, qué haces esta semana, qué señal te pasa a la
// siguiente y cuándo es previsible. Sale arriba en Sueño → Noche y en Hoy, siempre en el mismo sitio, y se recalcula
// cada vez que se pinta (la lógica está en `plan-sueno.js`).
//
// Empezar una prueba de la fase 2 la apunta en `perfil.pruebasInercia` y, si su acción es diaria, la mete en Hábitos
// (una sola vez, en construcción), para que todo lo que el plan pide hacer a diario esté en Hábitos.
import * as estado from '../estado.js';
import { estadoPlan } from '../plan-sueno.js';
import { habitosActivos } from '../habitos.js';
import { aviso, ayuda, confirmar, h, hoyISO, nuevoId } from '../ui.js';

const fechaCorta = (f) => (f ? `${Number(f.slice(8))}-${f.slice(5, 7)}` : '');
const estrellas = (x) => (x?.media != null ? `${String(Math.round(x.media * 10) / 10).replace('.', ',')} (${x.n} mañanas)` : 'sin datos');

const AYUDA = [
  'Las fases salen del plan de tu investigación del sueño, con la prioridad que pusiste el 27-11-2026: despertarte con más energía antes que dormir menos. El recorte de horas está aparcado y el objetivo del plan no cambia.',
  'Fase 1, anclar la mañana: en un cronotipo tardío, la torpeza de la mañana viene sobre todo de despertarse pronto para su reloj interno, y ningún truco borra la de los primeros 15 minutos. En un ensayo con 40 jóvenes con fase retrasada, adelantar poco a poco la hora de levantarse adelantó su reloj unas 2 h en dos semanas en todos los grupos, también en el que tomaba placebo (Saxvig 2014). La de acostarte sigue al sueño (Spielman 1987). Se pasa con 12 de las últimas 14 mañanas a tu hora ± 30 min: el margen de 30 min es el del plan para el fin de semana y el 12 de 14 es una decisión práctica, no un dato de ningún estudio.',
  'Fase 2, despertar con energía: probar de una en una, dos o tres semanas cada una, lo que reduce la torpeza al levantarse (por este orden: luz exterior, café o té al levantarte, 5 min de movimiento y una alarma con melodía, según el informe 13 de la investigación), y mirar las estrellas de «Cómo me he levantado» frente a las dos semanas anteriores, más el test del domingo. Una cosa cada vez: si cambias dos a la vez, no sabrás cuál ha funcionado.',
  'Se recalcula sola con lo que hay en el diario. Si faltan mañanas sin apuntar, la señal no avanza: pásale a Claude las capturas del reloj.',
];

function empezarPrueba(ex) {
  const hoy = hoyISO();
  estado.cambiar((x) => {
    x.perfil.pruebasInercia = [...(x.perfil.pruebasInercia ?? []), { clave: ex.clave, desde: hoy }];
    if (ex.habito && !habitosActivos(x).some((z) => z.nombre.toLowerCase() === ex.habito.nombre.toLowerCase())) {
      x.habitos ??= [];
      const lista = habitosActivos(x);
      // Justo detrás de «Levantarme…» si existe; si no, al principio.
      const i = lista.findIndex((z) => /^levantarme/i.test(z.nombre));
      const nuevo = { id: nuevoId('hab'), nombre: ex.habito.nombre, minimo: ex.habito.minimo ?? '', dias: [0, 1, 2, 3, 4, 5, 6],
        bloque: 'construccion', orden: 0, desde: hoy };
      lista.splice(i + 1, 0, nuevo);
      x.habitos.push(nuevo);
      lista.forEach((z, k) => { z.orden = k; });
    }
  });
  aviso(ex.habito ? `Empezada. «${ex.habito.nombre}» ya está en Hábitos.` : 'Empezada.');
}

export function tarjetaPlanSueno(d, { compacta = false } = {}) {
  const hoy = hoyISO();
  const p = estadoPlan(d, hoy);
  // Quien no usa el diario del sueño no tiene plan que enseñar.
  if (!(d.diario ?? []).length) return null;
  if (p.falta === 'hora') {
    return h('section', { class: 'tarjeta aviso-tarjeta' },
      h('div', { class: 'antetitulo' }, 'Tu plan del sueño'),
      h('p', {}, 'Para decirte en qué fase estás falta la hora a la que quieres levantarte, en Ajustes → Perfil.'),
      h('a', { class: 'boton', href: '#/ajustes' }, 'Ir a Ajustes'));
  }

  const lista = h('ul', { class: 'plan-sueno-tareas' }, p.tareas.map((t) => h('li', { class: t.prueba ? 'prueba' : '' },
    h('strong', {}, t.hora), h('span', {}, t.texto))));

  let senal;
  if (p.fase === 1) {
    const s = p.senal;
    senal = h('div', { class: 'plan-sueno-senal' },
      h('div', {}, h('strong', {}, `${s.llevas} de ${s.necesitas}`), h('span', {}, ` · ${s.texto}`)),
      h('div', { class: 'barra-progreso', role: 'progressbar', 'aria-valuemin': '0', 'aria-valuemax': String(s.necesitas), 'aria-valuenow': String(s.llevas) },
        h('span', { style: `width: ${Math.min(100, Math.round((100 * s.llevas) / s.necesitas))}%` })),
      s.sinDato ? h('p', { class: 'nota' }, `${s.sinDato} de esas mañanas no tienen la hora de levantarte: pásale a Claude las capturas del reloj.`) : '',
      h('p', { class: 'nota' }, `Si a partir de mañana te levantas cada día a tu hora, pasas el ${fechaCorta(p.previsible)}.`));
  } else {
    const botonPrueba = !p.prueba && !p.melatonina && p.siguienteprueba
      ? h('button', { type: 'button', class: 'boton', onclick: async () => {
        const ex = p.siguienteprueba;
        if (await confirmar(`¿Empiezas hoy «${ex.nombre}»? Dura ${ex.dias} días.${ex.habito ? ' Se añade a Hábitos.' : ''}`, { si: 'Empezar' })) empezarPrueba(ex);
      } }, `Empezar: ${p.siguienteprueba.nombre}`)
      : '';
    senal = h('div', { class: 'plan-sueno-senal' },
      p.soltada ? h('p', { class: 'aviso-texto' }, `Ojo: en las últimas 14 mañanas solo ${p.ventana.bien} fueron a tu hora. Lo primero sigue siendo el despertador.`) : '',
      p.ex ? h('p', {}, h('strong', {}, `Prueba en marcha: ${p.ex.nombre}. `), p.ex.porque) : '',
      h('p', {}, p.senal.texto + '.'),
      botonPrueba,
      p.resultados.length ? h('details', { class: 'explicacion' }, h('summary', {}, 'Lo que ya has probado'),
        h('ul', {}, p.resultados.map((r) => h('li', {}, `${r.prueba?.nombre ?? r.clave} (${fechaCorta(r.desde)} al ${fechaCorta(r.fin)}): estrellas ${estrellas(r.durante)}, frente a ${estrellas(r.antes)} las dos semanas anteriores.`)))) : '');
  }

  return h('section', { class: 'tarjeta plan-sueno' },
    h('div', { class: 'titulo-con-ayuda', style: 'justify-content: center' },
      h('div', { class: 'antetitulo' }, 'Tu plan del sueño'), ayuda('Tu plan del sueño', AYUDA)),
    h('h2', { style: 'text-align: center; margin: 2px 0 4px' }, p.titulo),
    compacta ? '' : h('p', { class: 'nota', style: 'text-align: center' }, p.porque),
    h('div', { class: 'etiqueta-campo' }, 'Esta semana'),
    lista,
    h('div', { class: 'etiqueta-campo' }, p.fase === 1 ? 'Para pasar a la fase 2' : 'La prueba'),
    senal,
    compacta ? '' : h('p', { class: 'nota' }, `Después: ${p.siguiente}`));
}
