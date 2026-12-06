// En qué fase del plan del sueño estás y qué toca esta semana (desde la 0.96.0). Se calcula solo con lo que ya hay en
// el diario y en el perfil: no se guarda ninguna fase a mano, así que se actualiza en cuanto entran datos nuevos.
//
// Las fases salen del plan de la investigación del sueño, con la prioridad que se fijó el 27-11-2026: más que dormir
// menos, despertarse con más energía. El recorte de horas está aparcado y no se propone aquí.
//   1. Anclar la mañana: levantarse a la misma hora todos los días. La hora de levantarse es el ancla del reloj; la de
//      acostarse sigue al sueño (Spielman 1987; regularidad: Windred 2024).
//   2. Despertar con energía: probar, de una en una y dos o tres semanas cada una, lo que reduce la inercia del sueño
//      (`PRUEBAS_INERCIA`), mirando las estrellas de «Cómo me he levantado» y el test del domingo.
// Señal para pasar de la 1 a la 2: 12 de las últimas 14 mañanas levantado a tu hora ± 30 min. El margen de 30 min es
// el del plan para el fin de semana; el 12 de 14 es una decisión práctica (deja dos días de margen), no un dato de
// ningún estudio.

import { calcularSueno, entradaDe, frecuenciaPVT, NECESIDAD_SUENO_POR_DEFECTO, textoHora } from './diario.js';

export const MARGEN_LEVANTARSE_MIN = 30;
export const VENTANA_DIAS = 14;
export const MANANAS_PARA_ANCLAR = 12;
export const DIAS_POR_PRUEBA = 14;

// Lo que se prueba en la fase 2, en este orden. Cada una dice qué hacer, a qué hora (respecto a la de levantarse) y
// por qué va en ese puesto. El orden y las cifras salen del informe 13 de la investigación (inercia del sueño).
// Lo más importante va antes de la lista: en un cronotipo tardío la torpeza de la mañana es sobre todo despertarse
// pronto para su reloj interno, y ningún truco borra la de los primeros 15 minutos. Por eso la base es la fase 1.
const h = (min) => textoHora(min);
export const PRUEBAS_INERCIA = [
  {
    clave: 'luz', nombre: 'Luz exterior al levantarte', dias: 21,
    cuando: (o) => `${h(o)}-${h(o + 60)}`,
    texto: '20-30 min al aire libre en la primera hora (desayuno en la terraza, un paseo). Con la persiana subida no basta: dentro de casa llega mucha menos luz.',
    porque: 'Ataca la causa: adelanta el reloj, y con el reloj adelantado despertar a tu hora cuesta menos. Una hora de luz brillante por la mañana mueve el reloj hasta 2,2 h (St Hilaire 2012) y en «búhos» un paquete con luz matinal lo adelantó unas 2 h sin quitarles sueño (Facer-Childs 2019). Además frena que el horario se retrase al dejar la melatonina. La luz te hará sentir más despierto, pero no esperes un test mejor: en casa no lo mejoró (Hilditch 2024). Los 20-30 min son una decisión práctica, no la dosis de un ensayo.',
    habito: { nombre: 'Luz exterior al levantarme', minimo: '10 min fuera en la primera hora (lo bueno, 20-30)' },
  },
  {
    clave: 'cafe', nombre: 'Café o té nada más levantarte', dias: 14,
    cuando: (o) => `${h(o)}-${h(o + 30)}`,
    texto: 'Una taza de café o té en los primeros 30 min. El té de después de comer se queda como está.',
    porque: 'Es lo único con efecto objetivo repetido sobre la inercia, aunque tarda: tomada al despertar empieza a notarse a los 12-18 min (Newman 2013) y, si ya está en sangre al despertar, borra la caída del test (Van Dongen 2001). Lo de esperar 90 min antes del café no tiene ningún ensayo detrás.',
    habito: { nombre: 'Café o té al levantarme', minimo: 'En los primeros 30 min' },
  },
  {
    clave: 'movimiento', nombre: '5 min de movimiento al levantarte', dias: 14,
    cuando: (o) => h(o),
    texto: '5 min de respiraciones profundas y ejercicios musculares suaves nada más salir de la cama.',
    porque: 'En un ensayo con 42 personas, 5 min de respiración y ejercicios musculares al despertar bajaron 49 ms el tiempo de reacción y 2,3 los fallos de atención en los primeros 20 min (Beauchamps 2026). Un solo ensayo, por eso va tercero.',
    habito: { nombre: '5 min de movimiento al levantarme', minimo: 'Respiraciones y unos estiramientos' },
  },
  {
    clave: 'alarma', nombre: 'Una sola alarma, con melodía', dias: 14,
    cuando: (o) => h(o),
    texto: 'Cambia el tono del despertador por una melodía y deja una sola alarma, sin posponer.',
    porque: 'Es la evidencia más floja: un estudio pequeño vio menos fallos con alarma melódica y la revisión sistemática la considera insuficiente (McFarlane 2020). Va la última porque no cuesta nada, no porque se sepa que funciona.',
    habito: null,
  },
];

const minutos = (hhmm) => {
  const m = /^(\d{1,2}):(\d{2})$/.exec(hhmm ?? '');
  return m ? Number(m[1]) * 60 + Number(m[2]) : null;
};
const sumarDias = (fecha, n) => {
  const d = new Date(`${fecha}T12:00:00`);
  d.setDate(d.getDate() + n);
  return `${d.getFullYear()}-${String(d.getMonth() + 1).padStart(2, '0')}-${String(d.getDate()).padStart(2, '0')}`;
};
const media = (xs) => (xs.length ? xs.reduce((a, b) => a + b, 0) / xs.length : null);

// ¿Esa mañana te levantaste a tu hora? true, false o null (sin dato).
function aSuHora(datos, fecha, objetivo) {
  const lev = minutos(entradaDe(datos, fecha)?.levantado);
  if (lev == null) return null;
  let dif = Math.abs(lev - objetivo);
  dif = Math.min(dif, 1440 - dif);
  return dif <= MARGEN_LEVANTARSE_MIN;
}

// Las 14 mañanas que acaban en `hasta` (incluida).
function ventana(datos, hasta, objetivo) {
  const dias = [];
  for (let i = VENTANA_DIAS - 1; i >= 0; i--) {
    const f = sumarDias(hasta, -i);
    dias.push({ fecha: f, ok: aSuHora(datos, f, objetivo) });
  }
  return { dias, bien: dias.filter((x) => x.ok === true).length, sinDato: dias.filter((x) => x.ok === null).length };
}

// El primer día en que se cumplió la señal (12 de 14), mirando todo el diario. null si aún no.
function ancladoDesde(datos, objetivo, hoy) {
  const fechas = (datos.diario ?? []).map((e) => e.fecha).filter((f) => f <= hoy).sort();
  if (!fechas.length) return null;
  for (let f = fechas[0]; f <= hoy; f = sumarDias(f, 1)) {
    if (ventana(datos, f, objetivo).bien >= MANANAS_PARA_ANCLAR) return f;
  }
  return null;
}

// Cuándo se cumpliría la señal si a partir de mañana todas las mañanas salen a tu hora.
function previsible(datos, objetivo, hoy) {
  for (let n = 1; n <= VENTANA_DIAS + 1; n++) {
    const hasta = sumarDias(hoy, n);
    let bien = 0;
    for (let i = VENTANA_DIAS - 1; i >= 0; i--) {
      const f = sumarDias(hasta, -i);
      bien += f > hoy ? 1 : aSuHora(datos, f, objetivo) === true ? 1 : 0;
    }
    if (bien >= MANANAS_PARA_ANCLAR) return hasta;
  }
  return sumarDias(hoy, VENTANA_DIAS);
}

// La prueba sin melatonina, si está en marcha: la primera noche con «no» de las últimas dos semanas.
function pruebaMelatonina(datos, hoy) {
  const conDato = (datos.diario ?? []).filter((e) => e.melatonina && e.fecha <= hoy).sort((a, b) => a.fecha.localeCompare(b.fecha));
  let inicio = null;
  for (const e of conDato) {
    if (e.melatonina === 'no' && !inicio) inicio = e.fecha;
    if (e.melatonina === 'si') inicio = null;
  }
  if (!inicio) return null;
  const fin = sumarDias(inicio, DIAS_POR_PRUEBA - 1);
  if (hoy > sumarDias(fin, 2)) return null;
  return { inicio, fin, dia: Math.round((new Date(`${hoy}T12:00:00`) - new Date(`${inicio}T12:00:00`)) / 86_400_000) + 1 };
}

// Media de estrellas entre dos fechas (incluidas) y cuántas mañanas tienen dato.
export function estrellasEntre(datos, desde, hasta) {
  const xs = (datos.diario ?? []).filter((e) => e.fecha >= desde && e.fecha <= hasta && e.sensacion > 0).map((e) => e.sensacion);
  return { media: media(xs), n: xs.length };
}

// La prueba de inercia en marcha o la última: perfil.pruebasInercia = [{ clave, desde }].
function pruebaInercia(datos, hoy) {
  const hechas = (datos.perfil?.pruebasInercia ?? []).filter((p) => PRUEBAS_INERCIA.some((x) => x.clave === p.clave));
  const ultima = hechas.at(-1) ?? null;
  const diasDe = (p) => PRUEBAS_INERCIA.find((x) => x.clave === p.clave)?.dias ?? DIAS_POR_PRUEBA;
  const enMarcha = ultima && hoy <= sumarDias(ultima.desde, diasDe(ultima) - 1) ? ultima : null;
  const siguiente = PRUEBAS_INERCIA.find((x) => !hechas.some((p) => p.clave === x.clave)) ?? null;
  const resultados = hechas.filter((p) => p !== enMarcha).map((p) => {
    const fin = sumarDias(p.desde, diasDe(p) - 1);
    return {
      ...p, fin, prueba: PRUEBAS_INERCIA.find((x) => x.clave === p.clave),
      durante: estrellasEntre(datos, p.desde, fin),
      antes: estrellasEntre(datos, sumarDias(p.desde, -diasDe(p)), sumarDias(p.desde, -1)),
    };
  });
  return { enMarcha, siguiente, resultados };
}

export function estadoPlan(datos, hoy) {
  const p = datos.perfil ?? {};
  const objetivo = minutos(p.levantarseObjetivo);
  const necesidad = p.necesidadSuenoH ?? NECESIDAD_SUENO_POR_DEFECTO;
  if (objetivo == null) return { falta: 'hora' };

  const luz = textoHora(((objetivo - necesidad * 60) % 1440 + 1440) % 1440);
  const lev = textoHora(objetivo);
  const domingo = new Date(`${hoy}T12:00:00`).getDay() === 0;
  const tests = frecuenciaPVT(datos);
  const melatonina = pruebaMelatonina(datos, hoy);
  const v = ventana(datos, hoy, objetivo);
  const desde = ancladoDesde(datos, objetivo, hoy);
  const inercia = pruebaInercia(datos, hoy);

  // Lo de todos los días, en las dos fases.
  const tareas = [
    { hora: lev, texto: 'Despertador todos los días, también sábado y domingo. Al sonar, fuera de la cama: sin posponer.' },
    { hora: luz, texto: `Apagar la luz hacia esta hora si tienes sueño (tu hora de levantarte menos tus ${String(necesidad).replace('.', ',')} h). Sin sueño, no te acuestes: la que no se mueve es la de levantarte.` },
  ];
  if (melatonina) {
    tareas.push({ hora: 'Noche', texto: `Sin melatonina: día ${Math.min(melatonina.dia, DIAS_POR_PRUEBA)} de ${DIAS_POR_PRUEBA} de la prueba (hasta el ${melatonina.fin.slice(8)}-${melatonina.fin.slice(5, 7)}). Nada más cambia del sueño mientras dure.` });
  }
  if (tests === 'domingo') {
    tareas.push({ hora: domingo ? `${textoHora(objetivo + 45)}` : 'Domingo', texto: 'Test de atención de 5 min, 45 min después de levantarte (Sueño, Tests).' });
  }

  const comun = { lev, luz, ventana: v, melatonina, tests };
  if (!desde) {
    return {
      ...comun, fase: 1, titulo: 'Fase 1 · Anclar la mañana',
      porque: 'Levantarte siempre a la misma hora es lo que pone en hora tu reloj interno, y con el reloj en hora la mañana cuesta menos. Es la base de todo lo demás.',
      tareas,
      senal: { texto: `${MANANAS_PARA_ANCLAR} de las últimas ${VENTANA_DIAS} mañanas levantado entre las ${textoHora(objetivo - MARGEN_LEVANTARSE_MIN)} y las ${textoHora(objetivo + MARGEN_LEVANTARSE_MIN)}`, llevas: v.bien, necesitas: MANANAS_PARA_ANCLAR, sinDato: v.sinDato },
      previsible: previsible(datos, objetivo, hoy),
      siguiente: `Fase 2 · Despertar con energía: probar de una en una lo que reduce la torpeza al levantarte, empezando por ${PRUEBAS_INERCIA[0].nombre.toLowerCase()}.`,
    };
  }

  // Fase 2. Si la mañana se ha vuelto a soltar (menos de 12 de 14), se avisa, pero no se retrocede de fase: la prueba
  // en marcha sigue, que dos semanas no se tiran por un par de días.
  const ex = inercia.enMarcha ? PRUEBAS_INERCIA.find((x) => x.clave === inercia.enMarcha.clave) : null;
  const finPrueba = ex ? sumarDias(inercia.enMarcha.desde, ex.dias - 1) : null;
  if (ex) tareas.splice(1, 0, { hora: ex.cuando(objetivo), texto: ex.texto, prueba: true });
  return {
    ...comun, fase: 2, titulo: 'Fase 2 · Despertar con energía', anclado: desde,
    soltada: v.bien < MANANAS_PARA_ANCLAR,
    porque: 'Con la mañana anclada, toca probar lo que reduce la torpeza al levantarte, de una en una para saber qué funciona.',
    tareas, prueba: inercia.enMarcha, ex, siguienteprueba: inercia.siguiente, resultados: inercia.resultados,
    senal: inercia.enMarcha
      ? { texto: `La prueba dura ${ex.dias} días: termina el ${finPrueba.slice(8)}-${finPrueba.slice(5, 7)}. Funciona si las estrellas suben al menos media estrella frente a las ${ex.dias} mañanas anteriores (regla práctica, no de ningún estudio) y el test del domingo no baja más de un 11 %` }
      : { texto: melatonina ? 'La siguiente prueba, cuando acabe la de la melatonina: no dos a la vez' : inercia.siguiente ? 'Empieza la siguiente prueba cuando quieras (no a la vez que otra)' : 'Ya las has probado todas: quédate con las que te funcionaron' },
    previsible: inercia.enMarcha ? finPrueba : null,
    siguiente: 'Después, si quieres, adelantar la hora de levantarte 15 min por semana. El recorte de horas sigue aparcado.',
    durmiendo: media((datos.diario ?? []).filter((e) => e.fecha > sumarDias(hoy, -14) && calcularSueno(e)).map((e) => calcularSueno(e).real)),
  };
}

export { sumarDias as sumarDiasPlan };
