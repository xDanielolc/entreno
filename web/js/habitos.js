// Hábitos (esquema v41): la lista de hábitos (`habitos[]`) y lo que contestaste cada día (`registroHabitos[]`).
// Aquí solo hay cuentas y datos; la pantalla está en `vistas/habitos.js`.
//
// - Un hábito: { id, nombre, minimo, dias: [0-6] (0 = lunes), bloque: 'construccion' | 'mantenimiento', orden,
//   desde: 'AAAA-MM-DD' (antes de ese día no cuenta), borrado?: true }. Borrar es blando, para no perder el historial.
// - Un día: { id: 'rh_AAAA-MM-DD', fecha, r: { [idHabito]: 'si' | 'no' }, q?: { [idHabito]: true } (no me acuerdo),
//   t?, luego?, m? }. El id sale de la fecha, así que el móvil
//   y el ordenador escriben en el mismo registro y la fusión junta las respuestas hábito a hábito.
// - Un hábito puede ir enlazado al diario del sueño (`enlace: 'alcohol' | 'sensacion'`, desde el 20-11-2026): su
//   respuesta no va a `registroHabitos`, sino al campo del diario de ese mismo día (el día en que te levantas, igual que
//   «Noche»). Así el resumen y las gráficas del sueño siguen leyendo lo de siempre, y en Sueño solo quedan los datos
//   del reloj. El alcohol cuenta como hecho si fue «nada»; las estrellas no son un hábito y no entran en el porcentaje.

import { ALCOHOL, SENSACIONES, apuntarEnDiario, entradaDe } from './diario.js';
import { MARGEN_LEVANTARSE_MIN } from './plan-sueno.js';

export const DIAS_SEMANA = ['L', 'M', 'X', 'J', 'V', 'S', 'D'];
export const TODOS_LOS_DIAS = [0, 1, 2, 3, 4, 5, 6];
export const BLOQUES = { construccion: 'En construcción', mantenimiento: 'Ya va solo' };

// El día de los hábitos cambia a las 5 de la mañana: lo que contestas a la 1 de la madrugada (el pijama, la nidra)
// es de la noche anterior, no del día que acaba de empezar.
export const HORA_CAMBIO_DIA = 5;

const iso = (d) => new Date(d.getTime() - d.getTimezoneOffset() * 60000).toISOString().slice(0, 10);

export function diaDeHabitos(ahora = new Date()) {
  return iso(new Date(ahora.getTime() - HORA_CAMBIO_DIA * 3600000));
}

export function diaSemana(fecha) {
  const [a, m, d] = fecha.split('-').map(Number);
  return (new Date(a, m - 1, d).getDay() + 6) % 7;
}

export function sumarDias(fecha, n) {
  const [a, m, d] = fecha.split('-').map(Number);
  return iso(new Date(a, m - 1, d + n, 12));
}

export function habitosActivos(datos) {
  return (datos.habitos ?? []).filter((x) => !x.borrado).sort((a, b) => (a.orden ?? 0) - (b.orden ?? 0));
}

export function toca(habito, fecha) {
  if (habito.desde && fecha < habito.desde) return false;
  if (enPausa(habito, fecha)) return false;
  return (habito.dias?.length ? habito.dias : TODOS_LOS_DIAS).includes(diaSemana(fecha));
}

// melatonina (0.95.1, 28-11-2026): experimento de dejarla. Va al diario (`diario.melatonina`: 'si' la tomó, 'no' no
// la tomó) para que la conversación del sueño compare las noches con y sin ella. Cuenta como hecho no tomarla.
export const ENLACES = {
  alcohol: { campo: 'alcohol', opciones: [['no', 'Nada'], ['poco', ALCOHOL.poco], ['mucho', ALCOHOL.mucho]] },
  melatonina: { campo: 'melatonina', opciones: [['no', 'No la tomé'], ['si', 'La tomé']] },
  sensacion: { campo: 'sensacion', estrellas: true, nombres: SENSACIONES },
};
const enlaceDe = (habito) => ENLACES[habito?.enlace] ?? null;
export const esEstrellas = (habito) => Boolean(enlaceDe(habito)?.estrellas);
// ¿Entra en el porcentaje? Todo menos las estrellas.
export const cuenta = (habito) => !esEstrellas(habito);

// Lo guardado tal cual: 'si' / 'no' en los normales; el valor del diario en los enlazados.
export function valorDe(datos, habito, fecha) {
  const enlace = enlaceDe(habito);
  if (enlace) return entradaDe(datos, fecha)?.[enlace.campo] ?? null;
  return respuestasDe(datos, fecha)[habito.id] ?? null;
}

// Enlazados a otros datos de la app (0.99.0, 12-12-2026, petición de Dan): `auto: 'levantarse' | 'entreno'`. La
// respuesta sale sola de lo que ya hay, y lo que contestes en la tarjeta se guarda como siempre en `registroHabitos`:
// - levantarse: sí si `diario.levantado` es como mucho 30 min después de `perfil.levantarseObjetivo` (el margen del
//   plan del sueño); antes de la hora también cuenta, porque para Dan la hora es un tope (12-12-2026). Mientras no llega la hora del reloj vale lo que contestaste; cuando llega, manda ella (lo eligió Dan).
// - entreno: sí si ese día terminaste un entrenamiento en la app; si no, vale lo que contestes (ir sin apuntarlo).
export const AUTOS = {
  levantarse: 'Se rellena solo con la hora a la que te levantas (Sueño): sí si fue antes de tu hora o como mucho 30 min después. Hasta que '
    + 'llega esa hora vale lo que contestes; cuando llega, manda ella.',
  entreno: 'Se marca solo en sí si ese día terminas un entrenamiento en la app. Si no, vale lo que contestes.',
};
const enMinutos = (hhmm) => {
  const m = /^(\d{1,2}):(\d{2})$/.exec(hhmm ?? '');
  return m ? Number(m[1]) * 60 + Number(m[2]) : null;
};
// La hora objetivo de cada día (0.107.0, 25-12-2026): al cambiar la hora (de 10:00 a 11:00 ese día), lo de antes tiene
// que seguir contando con la hora de entonces; si no, el porcentaje de los días pasados cambia solo. Cada hábito
// `auto: 'levantarse'` guarda `objetivosAntes: [{ hasta, hora }]` (`hasta` = primer día con la hora nueva).
export function objetivoLevantarse(datos, habito, fecha) {
  const vieja = (habito?.objetivosAntes ?? []).filter((o) => fecha < o.hasta).sort((a, b) => a.hasta.localeCompare(b.hasta))[0];
  return vieja?.hora ?? datos.perfil?.levantarseObjetivo;
}
export function cambiarObjetivoLevantarse(datos, nueva, hoy) {
  const vieja = datos.perfil?.levantarseObjetivo;
  if (vieja && vieja !== nueva) {
    for (const x of (datos.habitos ?? []).filter((z) => z.auto === 'levantarse')) {
      // Si la cambias dos veces el mismo día, lo de antes sigue con la de antes de empezar a cambiarla.
      if (!(x.objetivosAntes ?? []).some((o) => o.hasta === hoy)) x.objetivosAntes = [...(x.objetivosAntes ?? []), { hasta: hoy, hora: vieja }];
    }
  }
  datos.perfil.levantarseObjetivo = nueva;
}

// 'si', 'no' o null (sin dato) según los datos de la app.
export function autoDe(datos, habito, fecha) {
  if (habito?.auto === 'levantarse') {
    const lev = enMinutos(entradaDe(datos, fecha)?.levantado);
    const objetivo = enMinutos(objetivoLevantarse(datos, habito, fecha));
    if (lev == null || objetivo == null) return null;
    // Tu hora es un tope (Dan, 12-12-2026): levantarte antes también cuenta; después, hasta 30 min de margen.
    return lev <= objetivo + MARGEN_LEVANTARSE_MIN ? 'si' : 'no';
  }
  if (habito?.auto === 'entreno') {
    return (datos.sesiones ?? []).some((s) => !s.borrada && !s.tutorial && s.estado === 'terminada' && s.fecha === fecha)
      ? 'si' : null;
  }
  return null;
}

// «No me acuerdo» (0.99.0): `registroHabitos[].q = { [idHabito]: true }`, también en los enlazados al diario (así el
// diario no guarda valores raros). Solo se pone desde el cuadrante en días pasados. No cuenta en el porcentaje (ni
// hecho ni fallo) y no sale como día sin rellenar.
export const noSeDe = (datos, fecha, idHabito) =>
  Boolean((datos.registroHabitos ?? []).find((x) => x.fecha === fecha)?.q?.[idHabito]);

// ¿Ese día ya tiene algo? Contestado, «?» o rellenado solo.
export const contestado = (datos, habito, fecha) =>
  valorDe(datos, habito, fecha) != null || autoDe(datos, habito, fecha) != null || noSeDe(datos, fecha, habito.id);

// 'si', 'no', '?' o null, para el cuadrante y las cuentas. Las estrellas no son ni sí ni no (pero sí pueden ser «?»).
export function estadoDe(datos, habito, fecha) {
  const auto = autoDe(datos, habito, fecha);
  if (auto) return auto;
  const v = valorDe(datos, habito, fecha);
  if (v == null) return noSeDe(datos, fecha, habito.id) ? '?' : null;
  if (esEstrellas(habito)) return null;
  // En los enlazados con opciones (alcohol, melatonina), cuenta como hecho la primera.
  const opciones = enlaceDe(habito)?.opciones;
  if (opciones) return v === opciones[0][0] ? 'si' : 'no';
  return v === 'si' ? 'si' : v === 'no' ? 'no' : null;
}

export function respuestasDe(datos, fecha) {
  return (datos.registroHabitos ?? []).find((x) => x.fecha === fecha)?.r ?? {};
}

// valor: 'si', 'no', '?' (no me acuerdo) o null (quitar la respuesta).
// En los enlazados, el valor del campo del diario (o null para quitarlo).
export function responder(datos, fecha, idHabito, valor) {
  const noSe = valor === '?';
  if (noSe) valor = null;
  const enlace = enlaceDe((datos.habitos ?? []).find((x) => x.id === idHabito));
  const dia = diaDeRegistro(datos, fecha);
  if (noSe) { dia.q ??= {}; dia.q[idHabito] = true; } else if (dia.q) delete dia.q[idHabito];
  if (enlace) { apuntarEnDiario(datos, fecha, enlace.campo, valor ?? null); return; }
  if (valor) dia.r[idHabito] = valor;
  else delete dia.r[idHabito];
}

function diaDeRegistro(datos, fecha) {
  datos.registroHabitos ??= [];
  let dia = datos.registroHabitos.find((x) => x.fecha === fecha);
  if (!dia) {
    dia = { id: `rh_${fecha}`, fecha, r: {} };
    datos.registroHabitos.push(dia);
  }
  return dia;
}

// Hora a la que contestas cada tarjeta (0.96.1, petición de Dan): `registroHabitos[].t = { [idHabito]: 'AAAA-MM-DDTHH:MM:SS' }`,
// en hora local. Va con fecha porque el día de los hábitos acaba a las 5:00 y lo de la 1 de la madrugada es del día
// anterior. El orden en que los haces sale de ordenar estas horas. Solo lo apuntan las tarjetas, no las correcciones
// del cuadrante (esas no dicen cuándo lo hiciste). Los enlazados al diario también lo guardan aquí.
export function apuntarHora(datos, fecha, idHabito, cuando = new Date()) {
  const dia = diaDeRegistro(datos, fecha);
  dia.t ??= {};
  dia.t[idHabito] = new Date(cuando.getTime() - cuando.getTimezoneOffset() * 60000).toISOString().slice(0, 19);
}

export function quitarHora(datos, fecha, idHabito) {
  const dia = (datos.registroHabitos ?? []).find((x) => x.fecha === fecha);
  if (dia?.t) delete dia.t[idHabito];
}

export function horaDe(datos, fecha, idHabito) {
  return (datos.registroHabitos ?? []).find((x) => x.fecha === fecha)?.t?.[idHabito] ?? null;
}

// [{ id, hora }] de un día, en el orden en que los contestaste.
export function ordenDelDia(datos, fecha) {
  const t = (datos.registroHabitos ?? []).find((x) => x.fecha === fecha)?.t ?? {};
  return Object.entries(t).map(([id, hora]) => ({ id, hora })).sort((a, b) => a.hora.localeCompare(b.hora));
}

// En pausa (0.97.0, 11-12-2026): Dan deja como mucho 4 hábitos en construcción y aparca el resto sin borrarlo.
// `pausas: [{ desde, hasta? }]` (opcional, sin cambio de esquema): esos días no toca, así que ni sale la tarjeta ni
// cuenta en el porcentaje; lo de antes de la pausa sigue contando. `hasta` es el día en que vuelve (ya toca).
export function enPausa(habito, fecha) {
  return (habito.pausas ?? []).some((p) => fecha >= p.desde && (!p.hasta || fecha < p.hasta));
}
export const pausadoHoy = (habito, hoy) => (habito.pausas ?? []).some((p) => !p.hasta || hoy < p.hasta) && enPausa(habito, hoy);
export function pausar(habito, desde) {
  if (pausadoHoy(habito, desde)) return;
  habito.pausas = [...(habito.pausas ?? []), { desde }];
}
export function reanudar(habito, hoy) {
  const abierta = (habito.pausas ?? []).find((p) => !p.hasta || hoy < p.hasta);
  if (!abierta) return;
  if (abierta.desde >= hoy) habito.pausas = habito.pausas.filter((p) => p !== abierta);
  else abierta.hasta = hoy;
  if (tieneFases(habito)) habito.faseDesde = hoy;
}

export function delDia(datos, fecha) {
  return habitosActivos(datos).filter((x) => toca(x, fecha));
}

export function pendientes(datos, fecha) {
  return delDia(datos, fecha).filter((x) => !contestado(datos, x, fecha));
}

// Los días de esta semana (de lunes a ayer) con algún hábito que tocaba y quedó sin nada (0.99.0): para el aviso de
// Inicio y de Hábitos. [{ fecha, faltan: [hábitos] }].
export function diasSinRellenar(datos, hoy) {
  const salida = [];
  for (let f = sumarDias(hoy, -diaSemana(hoy)); f < hoy; f = sumarDias(f, 1)) {
    const faltan = delDia(datos, f).filter((x) => !contestado(datos, x, f));
    if (faltan.length) salida.push({ fecha: f, faltan });
  }
  return salida;
}

// La tarjeta que sale ahora. «Luego» aparca un hábito: vuelve a salir después del siguiente que contestes con Sí o
// No. `aplazados` es [{ id, marca }], con marca = cuántas respuestas llevabas al aparcarlo.
export function siguienteTarjeta(lista, aplazados, respondidas) {
  const ids = new Set(lista.map((x) => x.id));
  const vivos = aplazados.filter((a) => ids.has(a.id));
  const toca = vivos.find((a) => respondidas > a.marca);
  if (toca) return lista.find((x) => x.id === toca.id);
  const aparcados = new Set(vivos.map((a) => a.id));
  const nuevo = lista.find((x) => !aparcados.has(x.id));
  if (nuevo) return nuevo;
  // Solo quedan aparcados: van por turnos, empezando por el que lleva más tiempo esperando.
  return vivos.length ? lista.find((x) => x.id === vivos[0].id) : null;
}

// «Luego» deja marca en los datos (Dan, 05-12-2026): `registroHabitos[].luego[id]` = cuántas veces lo dejaste para
// luego ese día. No cambia el sí o el no del día ni el porcentaje: sirve para ver qué hábito se va retrasando.
export function apuntarLuego(datos, fecha, idHabito) {
  datos.registroHabitos ??= [];
  let dia = datos.registroHabitos.find((x) => x.fecha === fecha);
  if (!dia) {
    dia = { id: `rh_${fecha}`, fecha, r: {} };
    datos.registroHabitos.push(dia);
  }
  dia.luego ??= {};
  dia.luego[idHabito] = (dia.luego[idHabito] ?? 0) + 1;
}

export const vecesLuego = (datos, fecha, idHabito) =>
  (datos.registroHabitos ?? []).find((x) => x.fecha === fecha)?.luego?.[idHabito] ?? 0;

// Días seguidos (de los que tocaba) que lo has dejado para luego, hasta hoy. Hoy cuenta si ya lo has aplazado; si
// no, se cuenta hasta ayer. Solo cuentan los días después del último aviso (`masTardeAvisado`).
export const DIAS_LUEGO_AVISO = 3;
export function diasSeguidosLuego(datos, habito, hoy) {
  let n = 0;
  for (let k = 0; k < 60; k++) {
    const f = sumarDias(hoy, -k);
    if (habito.masTardeAvisado && f <= habito.masTardeAvisado) break;
    if (habito.desde && f < habito.desde) break;
    if (!toca(habito, f)) continue;
    if (vecesLuego(datos, f, habito.id) > 0) n += 1;
    else if (k === 0) continue;
    else break;
  }
  return n;
}

export const sugerirMasTarde = (datos, habito, hoy) => diasSeguidosLuego(datos, habito, hoy) >= DIAS_LUEGO_AVISO;

// Pasarlo más tarde: al final de los hábitos del día.
export function pasarMasTarde(datos, idHabito, hoy) {
  const lista = habitosActivos(datos);
  const x = lista.find((z) => z.id === idHabito);
  if (!x) return;
  const antes = trasDe(datos, idHabito);
  lista.filter((z) => z.id !== idHabito).forEach((z, k) => { z.orden = k; });
  x.orden = lista.length - 1;
  x.masTardeAvisado = hoy;
  apuntarOrden(datos, idHabito, hoy, antes);
}

// Cambios de orden (0.105.0, Dan, 22-12-2026): para saber con qué orden le va mejor a un hábito, cada vez que lo
// mueves se apunta desde qué día y detrás de cuál va: `historialOrden: [{ desde, tras }]` (`tras` = nombre del hábito
// de antes, o null si va el primero). Sin cambio de esquema. Varios movimientos el mismo día dejan solo el último, y
// si vuelve a donde estaba no queda nada. El cuadrante pinta una raya ese día. `antes` es `trasDe` antes de moverlo.
export function trasDe(datos, idHabito) {
  const lista = habitosActivos(datos);
  const i = lista.findIndex((z) => z.id === idHabito);
  return i > 0 ? lista[i - 1].nombre : null;
}
export function apuntarOrden(datos, idHabito, hoy, antes) {
  const x = habitosActivos(datos).find((z) => z.id === idHabito);
  if (!x) return;
  const tras = trasDe(datos, idHabito);
  const previos = (x.historialOrden ?? []).filter((c) => c.desde !== hoy);
  // Dónde estaba antes de hoy: lo último apuntado de otro día o, si no hay nada, donde estaba al empezar a moverlo.
  const hoyApuntado = (x.historialOrden ?? []).find((c) => c.desde === hoy);
  const base = previos.length ? previos.at(-1).tras : hoyApuntado ? hoyApuntado.base : antes;
  x.historialOrden = tras === base ? previos : [...previos, { desde: hoy, tras, ...(previos.length ? {} : { base }) }];
  if (!x.historialOrden.length) delete x.historialOrden;
}

export const cambioDeOrden = (habito, fecha) => (habito.historialOrden ?? []).find((c) => c.desde === fecha) ?? null;
export const textoOrden = (c) => (c.tras ? `después de «${c.tras}»` : 'el primero');

export function aplazar(aplazados, id, respondidas) {
  return [...aplazados.filter((a) => a.id !== id), { id, marca: respondidas }];
}

// Cuentas entre dos fechas (incluidas), sin pasar de `hoy`. «Posibles» son los días en que tocaba: lo que no
// apuntaste cuenta como no hecho en el porcentaje, y se dice aparte cuántos son. Lo marcado con «?» se queda fuera
// (`nose`): ni hecho ni fallo. Lo que hiciste un día que no tocaba tampoco cuenta.
export function cuentas(datos, desde, hasta, hoy) {
  const nueva = () => ({ posibles: 0, si: 0, no: 0, vacio: 0, nose: 0 });
  const total = nueva();
  const porHabito = new Map();
  const lista = habitosActivos(datos).filter(cuenta);
  for (const x of lista) porHabito.set(x.id, nueva());
  const fin = hasta < hoy ? hasta : hoy;
  for (let f = desde; f <= fin; f = sumarDias(f, 1)) {
    for (const x of lista) {
      if (!toca(x, f)) continue;
      const c = porHabito.get(x.id);
      const v = estadoDe(datos, x, f) ?? 'vacio';
      if (v === '?') { c.nose++; total.nose++; continue; }
      c.posibles++; c[v]++;
      total.posibles++; total[v]++;
    }
  }
  return { total, porHabito };
}

// Media de estrellas entre dos fechas (sin pasar de hoy), o null.
export function mediaEstrellas(datos, habito, desde, hasta, hoy) {
  const fin = hasta < hoy ? hasta : hoy;
  const vs = [];
  for (let f = desde; f <= fin; f = sumarDias(f, 1)) {
    const v = valorDe(datos, habito, f);
    if (toca(habito, f) && v > 0) vs.push(v);
  }
  return vs.length ? vs.reduce((a, b) => a + b, 0) / vs.length : null;
}

export const porcentaje = (c) => (c.posibles ? Math.round((100 * c.si) / c.posibles) : null);

// ---------------------------------------------------------------- fases (0.95.0, sin cambio de esquema: campos opcionales)
// Como en sus hojas de papel: cada hábito puede tener una escalera de fases, cada una con su mínimo. Se sube a la
// siguiente cuando llevas X días seguidos hechos O X días hechos en total desde que empezaste la fase (lo eligió Dan
// el 26-11-2026: 7 seguidos o 10 en total por defecto). La app no sube sola: pregunta en la tarjeta.
// Campos del hábito (todos opcionales):
//   fases: [{ minimo }]           la escalera; sin ella el hábito no tiene fases y vale `minimo`
//   fase: 0                       la fase actual (índice en `fases`)
//   faseDesde: 'AAAA-MM-DD'       desde qué día cuenta la fase actual
//   subirRacha: 7, subirTotal: 10 cuántos seguidos o cuántos en total hacen falta para subir
//   faseNoHasta: 'AAAA-MM-DD'     dijo «Todavía no» ese día: no se vuelve a preguntar hasta el siguiente
//   historialFases: [{ fase, desde }]
// `minimo` se mantiene igual al mínimo de la fase actual, para lo que lo lea sin saber de fases.
export const SUBIR_RACHA = 7;
export const SUBIR_TOTAL = 10;

export const tieneFases = (habito) => Array.isArray(habito?.fases) && habito.fases.length > 0;
export const faseActual = (habito) => (tieneFases(habito) ? Math.min(Math.max(habito.fase ?? 0, 0), habito.fases.length - 1) : 0);

export function minimoDe(habito) {
  return tieneFases(habito) ? habito.fases[faseActual(habito)]?.minimo ?? '' : habito?.minimo ?? '';
}

// Días seguidos y días en total hechos en la fase actual, hasta hoy. Un día que tocaba y se quedó en «no» o sin
// apuntar rompe la racha; hoy, mientras no esté contestado, no la rompe.
export function progresoFase(datos, habito, hoy) {
  const desde = habito.faseDesde ?? habito.desde ?? hoy;
  let racha = 0;
  let total = 0;
  for (let f = desde; f <= hoy; f = sumarDias(f, 1)) {
    if (!toca(habito, f)) continue;
    const v = estadoDe(datos, habito, f);
    if (v === '?') continue;
    if (v === 'si') { racha++; total++; } else if (v === 'no' || f < hoy) racha = 0;
  }
  return { racha, total, faltaRacha: habito.subirRacha ?? SUBIR_RACHA, faltaTotal: habito.subirTotal ?? SUBIR_TOTAL };
}

export function listoParaSubir(datos, habito, hoy) {
  if (!tieneFases(habito) || faseActual(habito) >= habito.fases.length - 1) return false;
  if (habito.faseNoHasta && habito.faseNoHasta >= hoy) return false;
  const p = progresoFase(datos, habito, hoy);
  return p.racha >= p.faltaRacha || p.total >= p.faltaTotal;
}

// Pone el hábito en la fase `n` desde `hoy` (subir, bajar o corregir a mano).
export function ponerFase(habito, n, hoy) {
  if (!tieneFases(habito)) return;
  const nueva = Math.min(Math.max(n, 0), habito.fases.length - 1);
  habito.fase = nueva;
  habito.faseDesde = hoy;
  delete habito.faseNoHasta;
  habito.minimo = habito.fases[nueva].minimo ?? '';
  habito.historialFases = [...(habito.historialFases ?? []), { fase: nueva, desde: hoy }];
}

// Escribe la escalera a partir de un texto (una fase por línea). Si el hábito no tenía fases, el mínimo que tuviera
// pasa a ser la primera si la lista empieza vacía.
export function ponerEscalera(habito, texto, hoy) {
  const lineas = String(texto).split(/\r?\n/).map((s) => s.trim()).filter(Boolean);
  if (!lineas.length) {
    delete habito.fases; delete habito.fase; delete habito.faseDesde; delete habito.faseNoHasta;
    return;
  }
  const antes = tieneFases(habito);
  habito.fases = lineas.map((minimo) => ({ minimo }));
  if (!antes) { habito.fase = 0; habito.faseDesde = hoy; }
  habito.fase = faseActual(habito);
  habito.minimo = habito.fases[habito.fase].minimo;
}

// Lista pegada: una línea por hábito, con los campos separados por «|»:
//   Nombre | lo mínimo | días | bloque | fases (opcional, separadas por « / »)
// Días: «todos», letras sueltas («L X V») o un tramo («L-V», «V-L»). Bloque: «construcción» o «mantenimiento».
// Con fases, la primera es el mínimo de partida.
export function leerLista(texto) {
  const salida = [];
  for (const linea of String(texto).split(/\r?\n/)) {
    const partes = linea.split('|').map((s) => s.trim());
    if (!partes[0]) continue;
    const fases = (partes[4] || '').split(' / ').map((s) => s.trim()).filter(Boolean);
    salida.push({
      nombre: partes[0],
      minimo: fases[0] || partes[1] || '',
      dias: leerDias(partes[2] || ''),
      bloque: /constru/i.test(partes[3] || '') ? 'construccion' : 'mantenimiento',
      ...(fases.length ? { fases: fases.map((minimo) => ({ minimo })) } : {}),
    });
  }
  return salida;
}

export function leerDias(texto) {
  const t = texto.trim().toUpperCase();
  if (!t || /TODOS/.test(t)) return [...TODOS_LOS_DIAS];
  const tramo = /^([LMXJVSD])\s*-\s*([LMXJVSD])$/.exec(t);
  if (tramo) {
    const a = DIAS_SEMANA.indexOf(tramo[1]);
    const b = DIAS_SEMANA.indexOf(tramo[2]);
    const dias = [];
    for (let i = a; ; i = (i + 1) % 7) { dias.push(i); if (i === b) break; }
    return dias.sort((x, y) => x - y);
  }
  const sueltos = [...new Set((t.match(/[LMXJVSD]/g) || []).map((l) => DIAS_SEMANA.indexOf(l)))];
  return sueltos.length ? sueltos.sort((x, y) => x - y) : [...TODOS_LOS_DIAS];
}

export function textoDias(dias) {
  if (!dias?.length || dias.length === 7) return 'Todos los días';
  return dias.map((d) => DIAS_SEMANA[d]).join(' ');
}

// ---------------------------------------------------------------- plan, premio, motivos y resumen (0.98.0, 11-12-2026)
// Lo pidió Dan tras la revisión del 11-12 (propuestas 5, 6, 7, 9, 10 y 15). Todo con campos opcionales, sin esquema.
// - Hábito: `plan` («Después de X, hago Y»: intención de implementación, d = 0,65 en Gollwitzer y Sheeran 2006) y
//   `premio` (lo que solo te das con ese hábito: emparejar tentaciones, Milkman 2014). Salen en la tarjeta.
// - Motivo de cada «No»: `registroHabitos[].m = { [idHabito]: clave de MOTIVOS }`. Cada motivo señala qué ley de
//   Hábitos Atómicos falla, para saber qué cambiar. Al marcar «No» sale además una frase compasiva (Breines y Chen
//   2012: la autocompasión tras un fallo aumenta las ganas de mejorar; Lally 2010: un fallo suelto no deshace el hábito).
// - Bajar: un hábito en construcción que lleva 14 días por debajo del 30 % propone bajar un escalón (o pausarlo si
//   ya está en el más bajo). Como al subir, no lo hace solo. `bajarNoHasta`: no vuelve a preguntar hasta ese día.
export const MOTIVOS = {
  olvido: { texto: 'Se me olvidó', arreglo: 'hacerlo obvio: una señal más clara' },
  tiempo: { texto: 'No me dio tiempo', arreglo: 'hacerlo fácil: un mínimo más pequeño u otro momento' },
  ganas: { texto: 'No me apetecía', arreglo: 'hacerlo atractivo: un premio que solo tengas con él' },
  imposible: { texto: 'No se podía', arreglo: 'nada que cambiar: fue el día' },
};

export function apuntarMotivo(datos, fecha, idHabito, motivo) {
  const dia = diaDeRegistro(datos, fecha);
  dia.m ??= {};
  if (motivo) dia.m[idHabito] = motivo;
  else delete dia.m[idHabito];
}

export const motivoDe = (datos, fecha, idHabito) =>
  (datos.registroHabitos ?? []).find((x) => x.fecha === fecha)?.m?.[idHabito] ?? null;

// { olvido: n, tiempo: n, ... } de los días entre dos fechas en que el hábito quedó en «no».
export function motivosEntre(datos, habito, desde, hasta) {
  const salida = {};
  for (let f = desde; f <= hasta; f = sumarDias(f, 1)) {
    if (estadoDe(datos, habito, f) !== 'no') continue;
    const m = motivoDe(datos, f, habito.id);
    if (m && MOTIVOS[m]) salida[m] = (salida[m] ?? 0) + 1;
  }
  return salida;
}

export const FRASES_NO = [
  'Un día suelto no deshace un hábito: Lally lo midió en 2010.',
  'Hoy no ha salido. Es un dato, no un juicio.',
  'Lo que cuenta es el mes, no el día.',
  'Un no no borra los síes de antes.',
  'Mañana, el mínimo. Nada más.',
  'Fallar y volver es exactamente como se forma un hábito.',
  'Háblate como le hablarías a quien se sienta en tu consulta.',
  'Nadie construye un hábito sin días así.',
  'Apuntarlo ya es seguir mirándolo. Eso también cuenta.',
  'Los hábitos tardan meses; un día es ruido.',
  '¿Qué lo haría un poco más fácil mañana? Con eso basta.',
  'No hace falta compensar nada. Mañana se sigue.',
  'Ser amable contigo después de fallar te hace volver antes, no aflojar.',
  'Tu yo de mañana empieza igual de limpio.',
];

// Una frase al azar que no esté entre las últimas que salieron (`recientes`: índices).
export function elegirFrase(recientes = [], azar = Math.random) {
  const libres = FRASES_NO.map((_, i) => i).filter((i) => !recientes.includes(i));
  const lista = libres.length ? libres : FRASES_NO.map((_, i) => i);
  return lista[Math.floor(azar() * lista.length) % lista.length];
}

// Porcentajes de los últimos N días, sin contar hoy (que aún está a medias).
export const PERIODOS_RESUMEN = [7, 15, 30];
export function resumenPeriodos(datos, hoy, periodos = PERIODOS_RESUMEN) {
  const ayer = sumarDias(hoy, -1);
  return periodos.map((n) => ({ dias: n, desde: sumarDias(hoy, -n), hasta: ayer, ...cuentas(datos, sumarDias(hoy, -n), ayer, hoy) }));
}

// «Cómo vas» con semáforo (0.99.0, Dan, 12-12-2026): el porcentaje de los últimos N días (sin hoy) frente a los N
// anteriores. Más de 10 puntos arriba, mejora (verde); más de 10 abajo, empeora (rojo); entre medias, igual (ámbar).
// Con menos de 3 días posibles antes, no hay con qué comparar.
export const UMBRAL_TENDENCIA = 10;
export const MIN_POSIBLES_TENDENCIA = 3;
export function tendencia(ahora, antes) {
  if (!ahora?.posibles || !antes || antes.posibles < MIN_POSIBLES_TENDENCIA) return null;
  const dif = porcentaje(ahora) - porcentaje(antes);
  return { dif, clave: dif > UMBRAL_TENDENCIA ? 'mejora' : dif < -UMBRAL_TENDENCIA ? 'empeora' : 'igual' };
}
export function resumenDias(datos, hoy, n) {
  const desde = sumarDias(hoy, -n);
  return {
    dias: n, desde, hasta: sumarDias(hoy, -1),
    ahora: cuentas(datos, desde, sumarDias(hoy, -1), hoy),
    antes: cuentas(datos, sumarDias(hoy, -2 * n), sumarDias(desde, -1), hoy),
  };
}

// Hábitos que trae la app (0.99.0), como los ejercicios del catálogo: los enlazados se rellenan solos. `predef` en el
// hábito dice de cuál viene; los tuyos no lo llevan.
export const PREDEFINIDOS = [
  { predef: 'levantarse', nombre: 'Levantarme a mi hora', minimo: 'Al sonar la alarma, fuera de la cama', auto: 'levantarse', bloque: 'construccion' },
  { predef: 'entreno', nombre: 'Gym', minimo: 'Ponerme la ropa y salir', auto: 'entreno', bloque: 'construccion' },
  { predef: 'sensacion', nombre: 'Cómo me he levantado', enlace: 'sensacion', bloque: 'mantenimiento' },
  { predef: 'alcohol', nombre: 'Alcohol', enlace: 'alcohol', bloque: 'mantenimiento' },
  { predef: 'melatonina', nombre: 'Sin melatonina', enlace: 'melatonina', bloque: 'mantenimiento' },
  { predef: 'leer', nombre: 'Leer', minimo: 'Una página en papel', bloque: 'construccion' },
  { predef: 'meditar', nombre: 'Meditar', minimo: '2 minutos', bloque: 'construccion' },
  { predef: 'luz', nombre: 'Luz exterior al levantarme', minimo: '10 min fuera en la primera hora', bloque: 'construccion' },
];
const mismoNombre = (a, b) => String(a ?? '').trim().toLowerCase() === String(b ?? '').trim().toLowerCase();
export const yaTienePredefinido = (datos, p) => habitosActivos(datos).some((x) => x.predef === p.predef
  || (p.auto && x.auto === p.auto) || (p.enlace && x.enlace === p.enlace) || mismoNombre(x.nombre, p.nombre));

export const BAJAR_DIAS = 14;
export const BAJAR_POR_DEBAJO = 30;
export const BAJAR_MIN_POSIBLES = 6;
export function listoParaBajar(datos, habito, hoy) {
  if (habito.bloque !== 'construccion' || !cuenta(habito) || habito.enlace || pausadoHoy(habito, hoy)) return false;
  if (habito.bajarNoHasta && habito.bajarNoHasta >= hoy) return false;
  const desde = sumarDias(hoy, -BAJAR_DIAS);
  const inicio = habito.faseDesde ?? habito.desde;
  if (!inicio || inicio > desde) return false;
  // Si volvió de una pausa hace menos de 14 días, tampoco: le falta rodaje.
  if ((habito.pausas ?? []).some((p) => p.hasta && p.hasta > desde)) return false;
  const c = cuentas(datos, desde, sumarDias(hoy, -1), hoy).porHabito.get(habito.id);
  return Boolean(c && c.posibles >= BAJAR_MIN_POSIBLES && porcentaje(c) < BAJAR_POR_DEBAJO);
}
