// Forma de los datos y migraciones entre versiones.
// La referencia completa está en docs/esquema-datos.md.
//
// Regla de oro: cuando cambie la forma de los datos, se sube VERSION_ACTUAL
// y se añade una función a MIGRACIONES que convierta de la versión anterior
// a la nueva. Nunca se modifica una migración ya publicada.

export const VERSION_ACTUAL = 47;

export const TIPOS_CARGA = {
  peso:         { etiqueta: 'Peso',            unidad: 'kg', descripcion: 'Kilos de barra, mancuernas o máquina' },
  asistida:     { etiqueta: 'Máquina asistida', unidad: 'kg', descripcion: 'La máquina te ayuda: se resta de tu peso corporal (dominadas o fondos asistidos)' },
  pesoCorporal: { etiqueta: 'Peso corporal',   unidad: 'kg', descripcion: 'Tu propio peso, con lastre opcional' },
  altura:       { etiqueta: 'Distancia/Altura', unidad: 'cm', descripcion: 'Una medida de dificultad, como la altura del ladrillo' },
  ninguna:      { etiqueta: 'Sin carga',       unidad: '',   descripcion: 'Estiramientos, cardio, abdominales sin peso' },
};

// Unidades que se pueden elegir en cada ejercicio: km para correr, m para
// saltos, cm para el yoga. Por defecto, la de la tabla.
export const UNIDADES = {
  distancia: ['km', 'm', 'cm'],
  altura: ['cm', 'm'],
};

export function unidadMedida(ej, tipo) {
  return ej?.unidades?.[tipo] ?? TIPOS_ESFUERZO[tipo]?.unidad ?? TIPOS_CARGA[tipo]?.unidad ?? '';
}

export const TIPOS_ESFUERZO = {
  repeticiones: { etiqueta: 'Repeticiones', unidad: 'reps' },
  tiempo:       { etiqueta: 'Tiempo',       unidad: 's' },
  distancia:    { etiqueta: 'Distancia',    unidad: 'km' },
};

// Lo que se apunta en cada serie, en orden: la primera es la principal (la
// que llevan las reglas) y las demás se apuntan al lado. Los ejercicios
// antiguos tenían una principal y, como mucho, una extra.
export function medidasDe(ejercicio) {
  if (ejercicio?.medidas?.length) return ejercicio.medidas;
  const lista = [ejercicio?.esfuerzo?.tipo ?? 'repeticiones'];
  if (ejercicio?.esfuerzoExtra?.tipo) lista.push(ejercicio.esfuerzoExtra.tipo);
  return lista;
}

// Lo apuntado en una medida que no es la principal. El formato antiguo solo
// tenía una medida extra y siempre era la distancia: por eso el respaldo vale
// únicamente para ella.
export function extraDeSerie(serie, tipo) {
  if (serie?.extras && tipo in serie.extras) return serie.extras[tipo];
  if (tipo === 'distancia') return serie?.esfuerzoExtra ?? null;
  return null;
}

export const TIPOS_PROGRESION = {
  bilbo:    { etiqueta: 'Ciclo (Bilbo y otros)', descripcion: 'Una escalera: cada sesión tiene su valor fijado y sube poco a poco. Tú eliges cuánto sube, cuándo se corta y cómo empieza el siguiente; hay prehechos.' },
  carga:    { etiqueta: 'Doble progresión', descripcion: 'Trabajas en un rango de repeticiones, por ejemplo de 8 a 12. Primero subes repeticiones con el mismo peso; al llegar a 12, subes peso y vuelves a empezar por 8.' },
  esfuerzo: { etiqueta: 'A más cada vez',   descripcion: 'Cada vez un poco más que la última: más repeticiones con el mismo peso, o más peso con las mismas repeticiones (se elige debajo).' },
  programa: { etiqueta: 'Programa (5×5, 5/3/1, HST)', descripcion: 'Un programa clásico con sus series y pesos fijados de antemano sesión a sesión. Cada sesión sabe qué toca.' },
  'maximo-trabajo': { etiqueta: 'Máximo trabajo', descripcion: 'Experimental: busca en tu historial el peso con el que más trabajo (peso × repeticiones) haces, y te mantiene ahí.' },
  libre:    { etiqueta: 'Libre',            descripcion: 'La app solo registra y te recuerda lo último que hiciste.' },
};

export const TIPOS_SERIE = {
  bilbo:         'Ciclo',
  intensidad:    'Intensidad',
  calentamiento: 'Calentamiento',
  libre:         'Libre',
};

// Técnicas de intensidad. Se pueden combinar varias en la misma serie
// (por ejemplo unilateral + rest-pause + isométrico final), y cada una dice
// qué se apunta:
//   tramos  la serie se parte en bajadas o miniseries, cada una con su peso
//   campos  casillas propias de esa técnica (segundos, repeticiones lentas…)
//   recamara  fija las repeticiones que dejas sin hacer (0 = hasta el fallo)
export const TECNICAS = {
  'drop-set':           { etiqueta: 'Serie descendente',           tramos: { nombre: 'Bajada', salto: 10 } },
  'rest-pause':         { etiqueta: 'Rest-pause',         tramos: { nombre: 'Miniserie', salto: 0 }, recamara: 0 },
  'miorepeticiones':    { etiqueta: 'Miorrepeticiones',   tramos: { nombre: 'Miniserie', salto: 0 } },
  'isometrico-final':   { etiqueta: 'Isométrico final',   campos: [{ clave: 'segundos', etiqueta: 'Isométrico', unidad: 's' }] },
  'excentricas-lentas': { etiqueta: 'Excéntricas lentas', campos: [
    { clave: 'reps', etiqueta: 'Excéntricas', unidad: 'reps' },
    { clave: 'segundos', etiqueta: 'Bajada', unidad: 's' }] },
  'unilateral':         { etiqueta: 'Unilateral',         porLado: true },
};

// El tipo de fallo no es una técnica: se deduce de las repeticiones que dejas
// en recámara. Con 0 has llegado al fallo; con 1 o más lo has dejado antes.
export function tipoDeFallo(recamara) {
  if (recamara == null) return null;
  if (recamara <= 0) return 'Al fallo';
  if (recamara <= 1) return 'Casi al fallo';
  if (recamara <= 3) return 'Cerca del fallo';
  return 'Lejos del fallo';
}

// Devuelve la configuración de tramos si alguna de las técnicas la pide.
export function tramosDe(tecnicas = []) {
  for (const t of tecnicas) if (TECNICAS[t]?.tramos) return { ...TECNICAS[t].tramos, tecnica: t };
  return null;
}

export function camposDe(tecnicas = []) {
  return (tecnicas || []).flatMap((t) => (TECNICAS[t]?.campos || []).map((c) => ({ ...c, tecnica: t })));
}

// Repeticiones que se dejan en recámara: las que pide la técnica más dura, o
// las que tengas puestas por defecto en Ajustes.
export function recamaraDe(tecnicas = [], porDefecto = 1) {
  const fijadas = (tecnicas || []).map((t) => TECNICAS[t]?.recamara).filter((x) => x != null);
  return fijadas.length ? Math.min(...fijadas) : porDefecto;
}

// Estiramientos, movilidad y yoga: cómo se hacen y con qué ayuda. Se eligen
// en la ficha (lo habitual) y se pueden cambiar en cada serie.
export const TECNICAS_ESTIRAMIENTO = {
  'estatico-pasivo': { etiqueta: 'Estático pasivo', descripcion: 'Llegas a la postura y la mantienes relajado, sin hacer fuerza.' },
  'estatico-activo': { etiqueta: 'Estático activo', descripcion: 'Mantienes la postura con tu propia fuerza, sin ayuda externa.' },
  dinamico: { etiqueta: 'Dinámico', descripcion: 'Movimientos controlados hasta el final del recorrido, sin rebotes.' },
  'fnp-cr': { etiqueta: 'FNP: contracción-relajación', descripcion: 'Empujas contra la resistencia 5-10 s, sueltas y ganas recorrido.' },
  'fnp-crac': { etiqueta: 'FNP: CRAC', descripcion: 'Como contracción-relajación, y al soltar contraes el músculo contrario para llegar más lejos.' },
  pir: { etiqueta: 'Relajación postisométrica (PIR)', descripcion: 'Contracción muy suave (10-20 %) unos segundos; al soltar y espirar, avanzas.' },
  'inhibicion-reciproca': { etiqueta: 'Inhibición recíproca', descripcion: 'Contraes el músculo contrario para que el estirado se relaje.' },
  cars: { etiqueta: 'CARs', descripcion: 'Rotaciones articulares controladas: el círculo más grande posible, despacio y sin compensar.' },
  neurodinamica: { etiqueta: 'Neurodinámica', descripcion: 'Deslizamientos o tensores del nervio: movimientos suaves que no deben doler.' },
  miofascial: { etiqueta: 'Liberación miofascial', descripcion: 'Presión con rodillo o pelota sobre el músculo.' },
};

export const ASISTENCIAS = {
  ninguna: 'Sin ayuda',
  pared: 'Pared',
  ladrillo: 'Ladrillo o bloque',
  mano: 'Apoyo con la mano (escala)',
  cinta: 'Cinta',
  goma: 'Goma elástica',
  peso: 'Peso',
  silla: 'Silla o banco',
  companero: 'Compañero',
  maquina: 'Máquina',
};

// Escala de apoyo con la mano, de más ayuda a ninguna.
// De más alto a más bajo: la mano se apoya en el suelo y marca hasta dónde
// llegas. Surf (meñique y pulgar) es lo más alto; luego el pulgar en alto,
// el puño, la mano plana, tres, dos y un dedo, y al final sin mano.
export const ESCALA_MANO = {
  surf: '1 · 🤙 Surf',
  pulgar: '2 · 👍 Pulgar',
  puno: '3 · ✊ Puño',
  'mano-abierta': '4 · ✋ Mano abierta',
  'tres-dedos': '5 · 🤟 Tres dedos',
  'dos-dedos': '6 · ✌️ Dos dedos',
  'un-dedo': '7 · ☝️ Un dedo',
  'sin-mano': '8 · 🚫 Sin mano',
};

export const DIAS_CICLO_POR_DEFECTO = 20;

// ¿La progresión actúa sobre la carga o sobre lo que se mide?
// En cardio o estiramientos no hay carga que subir: se progresa en minutos,
// segundos o repeticiones.
export function sobrePorDefecto(ejercicio) {
  return ejercicio?.carga?.tipo === 'ninguna' ? 'esfuerzo' : 'carga';
}

export function progresionPorDefecto(tipo, ejercicio) {
  const sobre = sobrePorDefecto(ejercicio);
  switch (tipo) {
    case 'bilbo':
      return { tipo, sobre, diasPorCiclo: DIAS_CICLO_POR_DEFECTO, cicloActual: 1, ciclos: [] };
    case 'carga':
      return { tipo, sobre, objetivoEsfuerzo: [6, 10], incremento: sobre === 'carga' ? 2.5 : 1 };
    case 'esfuerzo':
      return { tipo, sobre: 'esfuerzo', incremento: 1 };
    case 'programa':
      return { tipo, sobre: 'carga', programa: '5x5', inicial: null, incremento: 2.5, desde: null };
    case 'maximo-trabajo':
      return { tipo, sobre: 'carga', topeEsfuerzo: 50 };
    default:
      return { tipo: 'libre', sobre };
  }
}

export function serieNuevaPlantilla(ejercicio, { tipo = 'libre', tecnicas = [], progresion = 'libre' } = {}) {
  return {
    id: `pl_${Math.random().toString(36).slice(2, 9)}`,
    tipo,
    tecnicas,
    objetivoEsfuerzo: null,
    tramosPrevistos: null,
    tramoSalto: null,
    progresion: progresionPorDefecto(progresion, ejercicio),
  };
}

export function archivoNuevo({ nombre = '', correo = null } = {}) {
  const ahora = new Date().toISOString();
  return {
    version: VERSION_ACTUAL,
    creado: ahora,
    actualizado: ahora,
    revision: 0,
    origen: null,
    perfil: {
      nombre,
      correo,
      pesoCorporalKg: null,
      unidadPeso: 'kg',
      sedePorDefecto: null,
      tema: 'sistema',
      descansoSegundos: 120,
      recamaraPorDefecto: 1,
      dropSet: { bajadas: 4, salto: 10, inicioPorcentaje: 80, autoRellenar: true, modoCarga: 'rm' },
      descansoTramos: { 'drop-set': 30, 'rest-pause': 20, miorepeticiones: 20 },
      tramosPorDefecto: { 'rest-pause': { tramos: 3, reps: null }, miorepeticiones: { tramos: 5, reps: 5 } },
      respiracion: { veces: 3, inspirar: 4, espirar: 4 },
      recuperacion: { factores: {}, desde: {} },
      tutoriales: { nivel: null, vistos: {} },
      // Quien empieza de cero ve la serie que toca y nada más, y cuatro pestañas (Entrenar, Cuerpo, Ejercicios y
      // Ajustes); las demás se ponen en Ajustes → Personalización (Dan, 11-11-2026). A quien ya usaba la app no le
      // cambia nada: las migraciones no tocan ni la vista ni las pestañas.
      modoEntreno: 'serie',
      pestanasOcultas: ['diario', 'habitos', 'historial', 'aprender'],
      redondeoKg: 2.5,
      prehechos: [],
      necesidadSuenoH: 8.5,
      levantarseObjetivo: null,
      inicioPlanSueno: null,
      avisarPvt: null,
      avisarPvtHora: null,
      avisarPvtTarde: null,
      avisarPvtTardeHora: null,
    },
    sedes: sedesBasicas([]),
    ejercicios: [],
    rutinas: [],
    sesiones: [],
    diario: [],
    medidas: [],
    fotos: [],
    habitos: [],
    registroHabitos: [],
    cribadoSueno: null,
  };
}

// Cada entrada convierte un archivo de la versión N a la N + 1.
const MIGRACIONES = {
  // v1 → v2: la progresión pasa del ejercicio a cada serie, porque un mismo
  // ejercicio puede llevar una serie Bilbo y otra Heavy Duty que progresan
  // de forma distinta. Además se guarda si la progresión actúa sobre la
  // carga o sobre lo que se mide.
  1: (datos) => {
    const planPorEjercicio = new Map();
    for (const ej of datos.ejercicios) {
      const progresion = ej.progresion || { tipo: 'libre' };
      progresion.sobre ??= ej.carga?.tipo === 'ninguna' ? 'esfuerzo' : 'carga';
      if (progresion.tipo === 'bilbo') progresion.ciclos ??= [];
      ej.series = [{
        id: `pl_${Math.random().toString(36).slice(2, 9)}`,
        tipo: progresion.tipo === 'bilbo' ? 'bilbo' : 'libre',
        tecnica: null,
        objetivoEsfuerzo: progresion.objetivoEsfuerzo ?? null,
        tramosPrevistos: null,
        progresion,
      }];
      delete ej.progresion;
      planPorEjercicio.set(ej.id, ej.series[0].id);
    }
    // Las series ya registradas se enlazan con esa plantilla, para que el
    // historial y los ciclos sigan contando.
    for (const sesion of datos.sesiones) {
      for (const entrada of sesion.ejercicios) {
        for (const serie of entrada.series) {
          serie.tramos ??= null;
          serie.planId ??= serie.tipo === 'bilbo' ? planPorEjercicio.get(entrada.ejercicioId) ?? null : null;
        }
      }
      sesion.borrada ??= null;
    }
    datos.perfil.descansoSegundos ??= 120;
    datos.version = 2;
    return datos;
  },

  // v2 → v3: una serie puede combinar varias técnicas, cada una con sus
  // casillas, y se apuntan las repeticiones que quedan en recámara.
  2: (datos) => {
    const aLista = (x) => {
      x.tecnicas = x.tecnica ? [x.tecnica] : [];
      delete x.tecnica;
    };
    for (const ej of datos.ejercicios) for (const plan of ej.series || []) aLista(plan);
    for (const sesion of datos.sesiones) {
      for (const entrada of sesion.ejercicios) {
        for (const serie of entrada.series) {
          aLista(serie);
          serie.recamara ??= null;
          serie.detalle ??= {};
        }
      }
    }
    datos.perfil.recamaraPorDefecto ??= 1;
    datos.version = 3;
    return datos;
  },

  // v4: el fallo deja de ser técnica y pasa a la recámara; las bajadas de un
  // serie descendente se guardan en kilos fijos (lo que se quita de la barra).
  3: (datos) => {
    const limpiar = (x) => {
      if (!x.tecnicas) return;
      const fallo = x.tecnicas.filter((t) => t === 'fallo-tecnico' || t === 'fallo-absoluto');
      if (fallo.length) {
        x.tecnicas = x.tecnicas.filter((t) => !fallo.includes(t));
        if (x.recamara == null || fallo.includes('fallo-absoluto')) x.recamara = 0;
      }
    };
    for (const ej of datos.ejercicios) {
      for (const plan of ej.series || []) {
        limpiar(plan);
        plan.tramoSalto ??= null;
      }
    }
    for (const sesion of datos.sesiones) {
      for (const entrada of sesion.ejercicios) for (const serie of entrada.series) limpiar(serie);
    }
    datos.version = 4;
    return datos;
  },

  // v5: ajustes generales de la serie descendente (cuántas bajadas, cuántos kilos por
  // bajada y con qué porcentaje del 1RM se arranca).
  4: (datos) => {
    datos.perfil.dropSet ??= { bajadas: 4, salto: 10, inicioPorcentaje: 80 };
    datos.version = 5;
    return datos;
  },

  // v6: cada ejercicio guarda qué músculos trabaja, para el mapa del cuerpo
  // y los avisos de volumen.
  5: (datos) => {
    for (const ej of datos.ejercicios) ej.musculos ??= { principales: [], secundarios: [] };
    datos.version = 6;
    return datos;
  },

  // v7: descansos propios dentro de una serie (entre bajadas de una serie descendente,
  // rest-pause y miorrepeticiones) y relleno automático de la serie descendente con el
  // 1RM de la serie de arriba. Además se limpian los pesos «NaN» que dejaba
  // el botón «+ Bajada» de la versión anterior.
  6: (datos) => {
    datos.perfil.descansoTramos ??= { 'drop-set': 30, 'rest-pause': 20, miorepeticiones: 20 };
    datos.perfil.dropSet = { autoRellenar: true, ...datos.perfil.dropSet };
    for (const sesion of datos.sesiones) {
      for (const entrada of sesion.ejercicios) {
        for (const serie of entrada.series) {
          for (const tramo of serie.tramos || []) if (!Number.isFinite(tramo.carga)) tramo.carga = null;
        }
      }
    }
    datos.version = 7;
    return datos;
  },

  // v8: recuperación personal por músculo (factor y sensaciones al empezar),
  // valores por defecto de rest-pause y miorrepeticiones, guía de respiración,
  // y en cada plantilla de serie de dónde salen los tramos (tramosModo) y los
  // pesos fijos de las máquinas de placas (tramosFijos).
  7: (datos) => {
    datos.perfil.tramosPorDefecto ??= { 'rest-pause': { tramos: 3, reps: null }, miorepeticiones: { tramos: 5, reps: 5 } };
    datos.perfil.respiracion ??= { veces: 3, inspirar: 4, espirar: 4 };
    datos.perfil.recuperacion ??= { factores: {}, desde: {} };
    for (const ej of datos.ejercicios) {
      for (const plan of ej.series || []) {
        plan.tramosModo ??= 'ultima';
        plan.tramosFijos ??= null;
      }
    }
    datos.version = 8;
    return datos;
  },

  // v9: la fórmula del 1RM pasa a ser la ajustada a cada persona (Epley sigue
  // disponible en cada ejercicio); cada ejercicio sabe si es máquina de
  // placas; los sitios tienen tipo (gimnasio, casa, calle…); los tramos de
  // las series pasan de «carga automática» a «elegir carga por kg o % 1RM».
  8: (datos) => {
    const placas = new Set(['máquina', 'polea']);
    for (const ej of datos.ejercicios) {
      if (!ej.formula1RM || ej.formula1RM === 'epley') ej.formula1RM = 'personal';
      if (ej.maquinaPlacas == null) {
        const nombre = (ej.nombre || '').toLowerCase();
        ej.maquinaPlacas = /máquina|maquina|polea|jalón|jalon|prensa|pec deck|aperturas de pecho/.test(nombre);
      }
    }
    for (const sede of datos.sedes) sede.tipo ??= 'gimnasio';
    for (const sesion of datos.sesiones) {
      for (const entrada of sesion.ejercicios) {
        for (const serie of entrada.series) {
          if (!serie.tramos?.length) continue;
          if (serie.cargaAutomatica === false) serie.modoCarga = 'kg';
          delete serie.cargaAutomatica;
          delete serie.rellenoDesde;
        }
      }
    }
    datos.version = 9;
    return datos;
  },

  // v10: tutoriales (nivel y avisos ya vistos), modo de entreno preferido,
  // serie descendente por kg o % en cuatro niveles (Ajustes, ejercicio, ejercicio de
  // una rutina y serie del día), fracción del peso corporal por ejercicio
  // (flexiones ≈ 64 %) y lastre en las series de peso corporal.
  9: (datos) => {
    datos.perfil.tutoriales ??= { nivel: null, vistos: {} };
    datos.perfil.modoEntreno ??= 'ejercicio';
    datos.perfil.dropSet = { modoCarga: datos.perfil.dropSet?.autoRellenar === false ? 'kg' : 'rm', ...datos.perfil.dropSet };
    for (const ej of datos.ejercicios) {
      if (ej.carga?.tipo === 'pesoCorporal') ej.fraccionCorporal ??= FRACCION_CORPORAL_POR_NOMBRE(ej.nombre);
      for (const plan of ej.series || []) plan.modoCarga ??= null;
    }
    for (const rutina of datos.rutinas) {
      for (const dia of rutina.dias) for (const item of dia.ejercicios) item.modoCarga ??= null;
    }
    // Las series de peso corporal ya apuntadas conservan su carga tal cual
    // (lastre = null significa «la carga se escribió a mano»).
    for (const sesion of datos.sesiones) {
      for (const entrada of sesion.ejercicios) for (const serie of entrada.series) serie.lastre ??= null;
    }
    datos.version = 10;
    return datos;
  },
  // v11: el antebrazo se parte en flexores (cara de la palma) y extensores
  // (cara de los nudillos). Cada ejercicio va a la suya según su nombre; lo
  // que dependía del músculo (objetivos, ritmo, sensaciones) se copia a los dos.
  10: (datos) => {
    const cara = (nombre = '') => (/invertido|inverso|extensi[oó]n de mu[ñn]eca|martillo|reverse/i.test(nombre) ? ['antebrazoExtensor']
      : /estiramiento de antebrazo|movilidad de mu[ñn]eca|neural/i.test(nombre) ? ['antebrazoFlexor', 'antebrazoExtensor']
        : ['antebrazoFlexor']);
    const cambiar = (lista, nombre) => (lista?.includes('antebrazo')
      ? [...new Set(lista.flatMap((m) => (m === 'antebrazo' ? cara(nombre) : [m])))] : lista);
    for (const ej of datos.ejercicios) {
      if (!ej.musculos) continue;
      ej.musculos.principales = cambiar(ej.musculos.principales, ej.nombre);
      ej.musculos.secundarios = cambiar(ej.musculos.secundarios, ej.nombre)
        ?.filter((m) => !ej.musculos.principales?.includes(m));
    }
    const duplicar = (obj) => {
      if (!obj || !('antebrazo' in obj)) return;
      obj.antebrazoFlexor ??= obj.antebrazo;
      obj.antebrazoExtensor ??= obj.antebrazo;
      delete obj.antebrazo;
    };
    duplicar(datos.perfil?.objetivoSeries);
    duplicar(datos.perfil?.recuperacion?.factores);
    for (const s of datos.sesiones) duplicar(s.sensaciones);
    datos.version = 11;
    return datos;
  },
  // v12: flexiones con las manos en alto o inclinadas, del 41 % al 55 % de tu
  // peso (Ebben 2011: 55 % con un cajón de 30 cm; el 41 % era el de 61 cm).
  // Solo si seguían en el valor que puso la app; las series pasadas no cambian.
  11: (datos) => {
    for (const ej of datos.ejercicios) {
      const n = (ej.nombre || '').toLowerCase();
      if (ej.carga?.tipo === 'pesoCorporal' && ej.fraccionCorporal === 0.41
        && /flexion/.test(n) && /inclinad|manos en alto/.test(n) && !/pared/.test(n)) ej.fraccionCorporal = 0.55;
    }
    datos.version = 12;
    return datos;
  },
  // v13: una serie puede ser solo de una rutina (`soloRutina` = su id): la
  // pones desde la rutina para un día concreto y no entra al entrenar sin
  // rutina ni en otras rutinas.
  12: (datos) => {
    for (const ej of datos.ejercicios) for (const plan of ej.series || []) plan.soloRutina ??= null;
    // Y una variante partida de otro ejercicio guarda de quién es la foto.
    for (const ej of datos.ejercicios) ej.fotoDe ??= null;
    datos.version = 13;
    return datos;
  },
  // v14: tu peso con fecha (`perfil.pesos`: [{ fecha, kg }]); el que ya
  // tenías entra con la fecha de hoy. Las series guardan a qué hora las
  // acabaste (`hechaA`) desde ahora, y un ejercicio de rutina puede ir en
  // superserie con el siguiente (`item.superserie`).
  13: (datos) => {
    const hoy = new Date();
    const fecha = `${hoy.getFullYear()}-${String(hoy.getMonth() + 1).padStart(2, '0')}-${String(hoy.getDate()).padStart(2, '0')}`;
    datos.perfil.pesos ??= datos.perfil.pesoCorporalKg > 0 ? [{ fecha, kg: datos.perfil.pesoCorporalKg }] : [];
    for (const rutina of datos.rutinas) for (const dia of rutina.dias) for (const item of dia.ejercicios) item.superserie ??= false;
    datos.version = 14;
    return datos;
  },
  // v14 → v15: a qué salto se redondean los pesos (`perfil.redondeoKg`, antes
  // siempre 2,5) y los prehechos que guarda el usuario (`perfil.prehechos`).
  14: (datos) => {
    datos.perfil.redondeoKg ??= 2.5;
    datos.perfil.prehechos ??= [];
    datos.version = 15;
    return datos;
  },
  // v15 → v16: los ejercicios con tu peso que no levantan el cuerpo entero
  // (elevaciones de piernas, curl nórdico) pasan de contar el 100 % a su
  // fracción; solo los que aún tenían el 100 %.
  15: (datos) => {
    for (const ej of datos.ejercicios) {
      if (ej.carga?.tipo !== 'pesoCorporal') continue;
      const f = FRACCION_CORPORAL_POR_NOMBRE(ej.nombre);
      if (f < 1 && (ej.fraccionCorporal == null || ej.fraccionCorporal === 1)) ej.fraccionCorporal = f;
    }
    datos.version = 16;
    return datos;
  },
  // v16 → v17: campos nuevos opcionales, sin nada que convertir:
  // `progresion.porRM` ({ fija: 'reps' | 'pct', valor, semanas }: peso según
  // tu 1RM reciente) y `rutina.versionPlantilla` (de qué versión de la
  // prehecha salió).
  16: (datos) => {
    datos.version = 17;
    return datos;
  },
  // v17 → v18: campos nuevos opcionales, sin nada que convertir:
  // `ejercicio.pesoMinimo` (la barra vacía), `ejercicio.rmManualEn`,
  // `serie.cargaAuto` / `serie.cargaAMano`, `serie.objetivoDe`,
  // `serie.rmObjetivo`, `serie.planIdAntes` / `serie.objetivoAntes`,
  // `sesion.vista.serie` y `progresion.porRM` también en calentamientos.
  17: (datos) => {
    datos.version = 18;
    return datos;
  },
  // v18 → v19: el diario (una entrada por día: sueño, sensación, alcohol,
  // cafeína, pulso nocturno y siesta) y lo que necesitas dormir.
  18: (datos) => {
    datos.diario ??= [];
    datos.perfil.necesidadSuenoH ??= 8.5;
    datos.version = 19;
    return datos;
  },
  // v19 → v20: todas las fórmulas del 1RM, a la que se ajusta a ti (lo pidió
  // Dan: la genérica no la quiere nadie que tenga series). Campo nuevo
  // opcional `ejercicio.pesoMinimoPct` (peso mínimo como % del 1RM).
  19: (datos) => {
    for (const ej of datos.ejercicios) ej.formula1RM = 'personal';
    datos.version = 20;
    return datos;
  },
  // v20 → v21: campo nuevo opcional en los ejercicios de un día de rutina,
  // `aviso` (una nota que se ve siempre en el entreno). No hay que tocar nada.
  20: (datos) => {
    datos.version = 21;
    return datos;
  },
  // v21 → v22: los estiramientos que son una postura de yoga llevan su nombre
  // en sánscrito en el título (Dan, 23-10-2026). Se renombran los tuyos que
  // aún se llamen como el catálogo de antes, salvo que ya tengas uno nuevo.
  21: (datos) => {
    const n = (s) => (s ?? '').normalize('NFD').replace(/[\u0300-\u036f]/g, '').toLowerCase().trim();
    const nombres = new Set(datos.ejercicios.map((ej) => n(ej.nombre)));
    const cambio = new Map(Object.entries(RENOMBRADOS_V22).map(([a, b]) => [n(a), b]));
    for (const ej of datos.ejercicios) {
      const nuevo = cambio.get(n(ej.nombre));
      if (nuevo && !nombres.has(n(nuevo))) ej.nombre = nuevo;
      if (cambio.has(n(ej.fotoDe))) ej.fotoDe = cambio.get(n(ej.fotoDe));
    }
    datos.version = 22;
    return datos;
  },
  // v22 → v23: los CARs de hombro y las dislocaciones con pica pasan a ser
  // «Rotaciones de hombro con palo» (Dan, 23-10-2026). Igual que la anterior.
  22: (datos) => {
    const n = (s) => (s ?? '').normalize('NFD').replace(/[\u0300-\u036f]/g, '').toLowerCase().trim();
    const nombres = new Set(datos.ejercicios.map((ej) => n(ej.nombre)));
    const cambio = new Map(Object.entries(RENOMBRADOS_V23).map(([a, b]) => [n(a), b]));
    for (const ej of datos.ejercicios) {
      const nuevo = cambio.get(n(ej.nombre));
      if (nuevo && !nombres.has(n(nuevo))) {
        ej.nombre = nuevo;
        nombres.add(n(nuevo));
      }
      if (cambio.has(n(ej.fotoDe))) ej.fotoDe = cambio.get(n(ej.fotoDe));
    }
    datos.version = 23;
    return datos;
  },
  // v23 → v24: campos nuevos, todos opcionales: `plan.descansoSegundos` (el
  // descanso guardado para ese tipo de serie), `perfil.bilboRepsMax`,
  // `perfil.bilboRecamara` y `perfil.redondeoMancuernasKg`. Nada que convertir.
  23: (datos) => {
    datos.version = 24;
    return datos;
  },
  // v24 → v25: el plan de sueño. Dos campos nuevos opcionales del perfil,
  // `levantarseObjetivo` («HH:MM», la hora a la que quieres levantarte) e
  // `inicioPlanSueno` («YYYY-MM-DD», cuándo empieza el plan). Se quedan vacíos
  // hasta que los pongas en Ajustes: sin ellos la tarjeta de Inicio dice qué
  // falta en vez de calcular nada.
  24: (datos) => {
    datos.perfil.levantarseObjetivo ??= null;
    datos.perfil.inicioPlanSueno ??= null;
    datos.version = 25;
    return datos;
  },
  // v25 → v26: el test de atención (PVT). En cada día del diario, `pvt[]`: una
  // lista, porque puede haber más de un test al día. Cada uno es
  // `{ hora, modo, velocidad, mediaMs, lapsos, falsos }`, con `modo` 'min3',
  // 'min5' o 'min10' (la duración) y la velocidad en respuestas por segundo,
  // que es el dato principal. Los números de las tres duraciones no se mezclan
  // nunca. En el perfil, `avisarPvt` (el recordatorio de la mañana) y
  // `avisarPvtHora` («HH:MM»; sin ella, media hora después de
  // `levantarseObjetivo`). Nada que convertir: los archivos de antes empiezan
  // sin tests y sin aviso.
  25: (datos) => {
    datos.perfil.avisarPvt ??= null;
    datos.perfil.avisarPvtHora ??= null;
    datos.version = 26;
    return datos;
  },
  // v26 → v27: lados y medidas de los estiramientos (Dan, 27-10-2026). Una
  // serie de un ejercicio de un solo lado puede llevar `plan.lado`
  // ('izquierda' | 'derecha'): la app lo dice y cada lado guarda lo suyo. Y
  // `ej.estiramiento.medida` ('ninguna' | 'mano' | 'cm') manda sobre cómo se
  // mide un estiramiento (si no, lo dice medidas-estiramiento.js). Nada que
  // convertir: lo de antes no tiene lado ni medida elegida.
  26: (datos) => {
    datos.version = 27;
    return datos;
  },
  // v27 → v28: medidas del cuerpo y fotos de progreso (ideas de Lyfta, Dan,
  // 27-10-2026). `medidas[]`: { id, fecha, clave, valor } (clave: 'grasa',
  // 'kcal', 'cuello', 'biceps-izq'… o la de una medida tuya); el peso sigue
  // en `perfil.pesos`. `fotos[]`: { id, fecha, nota, driveId, borrada } (la
  // imagen va aparte, en el móvil y en Drive). En el perfil, opcionales:
  // `medidasPropias` [{ clave, nombre, unidad }], `recordsHoy` [{ ejercicioId,
  // tipo }] (los récords que salen en Hoy; sin él, los básicos) y `retos`
  // (false los quita de Hoy). Nada que convertir.
  27: (datos) => {
    datos.medidas ??= [];
    datos.fotos ??= [];
    datos.version = 28;
    return datos;
  },
  // v28 → v29: cribado del sueño (investigación del 27-10-2026, conversación
  // del sueño). `cribadoSueno`: { fecha, version, respuestas } con una
  // respuesta de sí o no por pregunta, en claves «grupo.pregunta»
  // (`CRIBADO_SUENO` en `diario.js`). Se contesta una vez y se puede repetir;
  // solo se guarda entero. Nada que convertir: quien no lo haya hecho se queda
  // en null.
  28: (datos) => {
    datos.cribadoSueno ??= null;
    datos.version = 29;
    return datos;
  },
  // v29 → v30: tres sitios de serie, Gimnasio, Casa y Calle (Dan, 28-10-2026:
  // «tres escenarios prefijados y que cada uno quite o añada»). Solo se crea
  // el que falte (por su tipo); los que ya tengas se quedan como están.
  29: (datos) => {
    datos.sedes = sedesBasicas(datos.sedes ?? []);
    datos.version = 30;
    return datos;
  },
  // v30 → v31: `plan.sigueA` (opcional). Una serie de rutina que nunca se ha hecho sigue el historial de la del mismo
  // puesto la última vez que hiciste ese día (Dan, 03-11-2026: el remo pasó de 6-8 a 8-10 al actualizar la rutina y
  // la app, sin «última vez», le bajó de 67,5 a 60 kg).
  30: (datos) => {
    for (const rutina of datos.rutinas ?? []) enlazarPorPuesto(datos, rutina);
    datos.version = 31;
    return datos;
  },
  // v31 → v32: el hombro, en dos (Dan, 04-11-2026: la banca le pintaba el hombro lateral). `hombro` pasa a ser el
  // delantero y entra `hombroLateral`: las elevaciones laterales y los pájaros de pie van solo al lateral; el remo al
  // mentón, también al lateral; los press por encima de la cabeza llevan además el lateral de secundario. Objetivos,
  // ritmo de recuperación y sensaciones del hombro se copian al lateral.
  31: (datos) => {
    for (const ej of datos.ejercicios ?? []) {
      const m = ej.musculos;
      if (!m) continue;
      const n = (ej.nombre || '').toLowerCase();
      const p = m.principales ?? [], s = m.secundarios ?? [];
      const tiene = p.includes('hombro') || s.includes('hombro');
      if (/elevaci[oó]n(es)? lateral|laterales/.test(n) && tiene) {
        m.principales = p.map((x) => (x === 'hombro' ? 'hombroLateral' : x));
        m.secundarios = s.map((x) => (x === 'hombro' ? 'hombroLateral' : x));
      } else if (/rem(o|os) al ment[oó]n/.test(n)) {
        if (!p.includes('hombroLateral')) m.principales = [...p, 'hombroLateral'];
        m.secundarios = s.filter((x) => x !== 'hombroLateral');
      } else if (/press militar|press de hombro|press arnold|press tras nuca|flexiones en (pica|pino)/.test(n) && tiene
        && !p.includes('hombroLateral') && !s.includes('hombroLateral')) {
        m.secundarios = ['hombroLateral', ...s];
      }
    }
    const copiar = (obj) => { if (obj && 'hombro' in obj && !('hombroLateral' in obj)) obj.hombroLateral = obj.hombro; };
    copiar(datos.perfil?.objetivoSeries);
    copiar(datos.perfil?.recuperacion?.factores);
    for (const s of datos.sesiones ?? []) copiar(s.sensaciones);
    datos.version = 32;
    return datos;
  },
  // v32 → v33: el segundo test de atención del día y dos datos nuevos de la
  // noche. Sale de mirar los 12 primeros tests de Dan el 08-11-2026.
  //
  // En el perfil: `avisarPvtTarde` (el recordatorio de la tarde, igual que
  // `avisarPvt` pero para el segundo test) y `avisarPvtTardeHora` («HH:MM»;
  // sin ella, las 18:00). Mientras `avisarPvtTarde` esté vacío, la app se
  // comporta como hasta ahora: un test y un aviso.
  //
  // En cada test de `pvt[]`, dos campos opcionales: `momento` ('manana' o
  // 'tarde') y `cafeina` (true/false, si había tomado café o té antes). Los
  // tests de antes no los llevan y no hace falta convertirlos: el momento se
  // deduce de la hora (corte a las 14:00) y la cafeína se queda sin saber,
  // que es la verdad.
  //
  // En cada día del diario, dos campos opcionales más: `audio` (cuál de las
  // opciones de AUDIO_HIPNOSIS: 'no', 'entero', 'sugestion', 'antes') y
  // `pulsoMinimo` (el pulso más bajo de la noche, en lpm). Lo del pulso mínimo
  // es porque el pulso MEDIO de la noche depende de cuánto duerma esa noche
  // (en sus 19 noches, r = +0,45 entre horas de sueño y pulso medio), así que
  // como medida de carga autonómica va contaminado por la duración; el mínimo
  // no lo está.
  32: (datos) => {
    datos.perfil.avisarPvtTarde ??= null;
    datos.perfil.avisarPvtTardeHora ??= null;
    datos.version = 33;
    return datos;
  },
  // v34: en la entrada del día caben dos cosas nuevas, las dos opcionales y
  // ninguna con valor por defecto, así que no hay nada que rellenar:
  //   · `audioVersion` (1 o 2): cuál de los dos audios de hipnosis se escuchó
  //     esa noche. Las noches anteriores al 08-11-2026 son todas del audio 1,
  //     pero no se marcan aquí: inventar el dato sería peor que no tenerlo.
  //   · `ilusionNivel` (1 a 6) y `ilusionMotor`, `ilusionTacto`, `ilusionOido`
  //     y `ilusionVista` (0 a 3): la sesión de entrenamiento de ilusiones.
  33: (datos) => {
    datos.version = 34;
    return datos;
  },
  // v34 → v35: cada test de atención guarda `minTrasLevantarse` (minutos desde la hora de «levantado» de ese día; null
  // si no estaba apuntada). Opcional y sin valor para los tests de antes: solo sube el número.
  34: (datos) => {
    datos.version = 35;
    return datos;
  },
  // v36: en la entrada del día, `audioSonoHasta` (segundos). Lo apunta sola la
  // pantalla de audios cuando reproduce uno de dormir: es lo único que la app
  // SABE (qué versión sonó y hasta qué segundo llegó a sonar). Hasta dónde
  // llegó él despierto sigue siendo cosa suya, en el campo de siempre.
  // Opcional y sin valor por defecto, así que no hay nada que rellenar.
  35: (datos) => {
    datos.version = 36;
    return datos;
  },
  // v37: cada test de atención guarda además `dtMs` (la desviación típica de
  // sus tiempos, en ms) y `tiempos` (los tiempos uno a uno, en ms). Opcionales:
  // los tests anteriores no los tienen y NO se pueden reconstruir, porque solo
  // guardaban la media. Nada que rellenar.
  36: (datos) => {
    datos.version = 37;
    return datos;
  },
  // v38: `perfil.pestanasOcultas` (lista de pestañas quitadas de la barra de abajo: 'cuerpo', 'diario', 'historial',
  // 'aprender'). Opcional; sin ella se ven todas, como hasta ahora. Nada que rellenar.
  37: (datos) => {
    datos.version = 38;
    return datos;
  },
  // v38 → v39: «Remo en polea» pasa a llamarse «Remo en polea a la cintura» (Dan, 12-11-2026), para distinguirlo de
  // «Remo en polea al pecho» y «Remo abierto en polea». Cambia el nombre de tu ejercicio (su historial va por id, no
  // por nombre) y el `fotoDe` de las variantes partidas de él.
  38: (datos) => {
    const n = (s) => (s ?? '').normalize('NFD').replace(/[\u0300-\u036f]/g, '').toLowerCase().trim();
    const nombres = new Set(datos.ejercicios.map((ej) => n(ej.nombre)));
    const cambio = new Map(Object.entries(RENOMBRADOS_V39).map(([a, b]) => [n(a), b]));
    for (const ej of datos.ejercicios) {
      const nuevo = cambio.get(n(ej.nombre));
      if (nuevo && !nombres.has(n(nuevo))) {
        ej.nombre = nuevo;
        nombres.add(n(nuevo));
      }
      if (cambio.has(n(ej.fotoDe))) ej.fotoDe = cambio.get(n(ej.fotoDe));
    }
    datos.version = 39;
    return datos;
  },

  // v40: `perfil.objetivoDiasSemana` (opcional, entero de 1 a 7): los días de entreno que hacen que una semana cuente
  // en el calendario del historial. Sin él, 1. No hay nada que convertir.
  39: (datos) => {
    datos.version = 40;
    return datos;
  },
  // v41: hábitos. `habitos[]` (la lista) y `registroHabitos[]` (un registro por día con las respuestas). Ver
  // `habitos.js`. Las pestañas no se tocan: quien ya usaba la app ve la pestaña nueva y la puede quitar en Ajustes.
  40: (datos) => {
    datos.habitos ??= [];
    datos.registroHabitos ??= [];
    datos.version = 41;
    return datos;
  },
  // v42: `rutina.cuentaDesde` (opcional, 'AAAA-MM-DD'): desde qué día se cuentan las semanas de la rutina. Sin él,
  // desde el primer entreno terminado con ella. No hay nada que convertir.
  41: (datos) => {
    datos.version = 42;
    return datos;
  },
  // v43: `perfil.pantallaEncendida` (opcional, booleano): la pantalla no se apaga mientras entrenas con la app delante.
  // Sin él, sí (encendida). No hay nada que convertir.
  42: (datos) => {
    datos.version = 43;
    return datos;
  },
  // v44: `registroHabitos[].luego` (opcional, { [idHabito]: veces }): cuántas veces dejaste cada hábito para luego ese
  // día; y `habito.masTardeAvisado` (opcional, 'AAAA-MM-DD'): el último día que la app propuso pasarlo más tarde.
  // No hay nada que convertir.
  43: (datos) => {
    datos.version = 44;
    return datos;
  },
  // v45: en cada ejercicio de una sesión, `opcional` (opcional, booleano: venía marcado como opcional en el día de la
  // rutina) y `saltado` (opcional, booleano: lo saltaste con «Saltar»). No hay nada que convertir.
  44: (datos) => {
    datos.version = 45;
    return datos;
  },
  // v46: en las series de bajada de una sesión, `bajadaCorregida` (opcional: { desde, rm, pct, previa: { carga,
  // esfuerzo, recamara } }): la app bajó el peso porque la bajada anterior se quedó por debajo del rango. No hay nada
  // que convertir.
  45: (datos) => {
    datos.version = 46;
    return datos;
  },
  // v47: los ejercicios de fuerza ya no se apuntan por lados por defecto (Dan, 18-12-2026: «lo hago en los dos lados
  // igual alternamente y ya, igual que el bíceps»). En los de fuerza (repeticiones con peso, sin contar
  // estiramientos ni movilidad), las series del lado derecho que nunca se hicieron desaparecen (de la ficha, de las
  // rutinas y de los entrenos) y las demás pierden el lado.
  46: (datos) => {
    for (const ej of datos.ejercicios ?? []) {
      if (esDeFuerza(ej) && (ej.series ?? []).some((p) => p.lado)) juntarLados(datos, ej);
    }
    datos.version = 47;
    return datos;
  },
};

// ¿Ejercicio de fuerza (repeticiones con peso), no estiramiento ni movilidad? Los estiramientos sí van por lado.
export function esDeFuerza(ej) {
  return Boolean(ej) && !ej.estiramiento && !['estiramiento', 'movilidad'].includes(ej.grupo)
    && ej.carga?.tipo !== 'ninguna' && medidasDe(ej)[0] === 'repeticiones';
}

// Deja de apuntar cada lado aparte: las series del lado derecho sin nada hecho se quitan (ficha, rutinas y
// entrenos, también el que esté en curso) y las que queden pierden el lado. Cambia `datos`.
export function juntarLados(datos, ej) {
  const derechas = new Set((ej.series ?? []).filter((p) => p.lado === 'derecha').map((p) => p.id));
  for (const s of datos.sesiones ?? []) {
    for (const x of s.ejercicios ?? []) {
      if (x.ejercicioId !== ej.id) continue;
      x.series = (x.series ?? []).filter((y) => !(derechas.has(y.planId) && !y.hecha));
    }
  }
  const usadas = new Set((datos.sesiones ?? []).flatMap((s) => (s.ejercicios ?? []).filter((x) => x.ejercicioId === ej.id)
    .flatMap((x) => (x.series ?? []).map((y) => y.planId))));
  const fuera = new Set([...derechas].filter((id) => !usadas.has(id)));
  ej.series = (ej.series ?? []).filter((p) => !fuera.has(p.id));
  for (const r of datos.rutinas ?? []) {
    for (const d of r.dias ?? []) {
      for (const it of d.ejercicios ?? []) {
        if (it.ejercicioId === ej.id && Array.isArray(it.series)) it.series = it.series.filter((id) => !fuera.has(id));
      }
    }
  }
  for (const p of ej.series) delete p.lado;
}

// Lo contrario: cada serie de este ejercicio pasa a ser dos, una por lado (izquierda y derecha, seguidas). También
// en las rutinas y en las series sin hacer del entreno en curso `sesionId`. Cambia `datos`.
export function separarLados(datos, ej, { sesionId = null } = {}) {
  const nuevas = new Map();
  const lista = [];
  for (const p of ej.series ?? []) {
    lista.push(p);
    if (p.lado || p.calentamiento || p.soloRutina === 'retirada') continue;
    p.lado = 'izquierda';
    const c = { ...structuredClone(p), id: `pl_${Math.random().toString(36).slice(2, 9)}`, lado: 'derecha' };
    nuevas.set(p.id, c.id);
    lista.push(c);
  }
  ej.series = lista;
  for (const r of datos.rutinas ?? []) {
    for (const d of r.dias ?? []) {
      for (const it of d.ejercicios ?? []) {
        if (it.ejercicioId === ej.id && Array.isArray(it.series)) it.series = it.series.flatMap((id) => (nuevas.has(id) ? [id, nuevas.get(id)] : [id]));
      }
    }
  }
  const s = sesionId ? (datos.sesiones ?? []).find((x) => x.id === sesionId) : null;
  for (const x of s?.ejercicios ?? []) {
    if (x.ejercicioId !== ej.id) continue;
    x.series = x.series.flatMap((y) => (nuevas.has(y.planId) && !y.hecha
      ? [y, { ...structuredClone(y), id: `s_${Math.random().toString(36).slice(2, 9)}`, planId: nuevas.get(y.planId), esfuerzo: null, recamara: null, hecha: false }]
      : [y]));
  }
  return nuevas.size;
}

// Los ejercicios opcionales de una sesión: cuántos había y cuántos se hicieron (con alguna serie hecha). Para el
// historial («2 de 3 opcionales»). Sin opcionales, null.
export function cuentaOpcionales(sesion) {
  const opcionales = (sesion?.ejercicios ?? []).filter((x) => x.opcional);
  if (!opcionales.length) return null;
  return { total: opcionales.length, hechos: opcionales.filter((x) => (x.series ?? []).some((s) => s.hecha)).length };
}

export const textoOpcionales = (c) => c && `${c.hechos} de ${c.total} ${c.total === 1 ? 'opcional' : 'opcionales'}`;

// Las series de trabajo de cada día de `rutina` que aún no se han hecho nunca se enlazan (`sigueA`) con la serie del
// mismo puesto (1.ª, 2.ª… de trabajo de ese ejercicio) el último día terminado de ese día de la rutina, si llevaba la
// misma clase de progresión y otra regla. No cambiar: lo usa una migración publicada.
export function enlazarPorPuesto(datos, rutina) {
  const hechas = new Set((datos.sesiones ?? []).flatMap((s) => (s.ejercicios ?? []).flatMap((x) => (x.series ?? [])
    .filter((y) => y.hecha).map((y) => y.planId))));
  for (const dia of rutina.dias ?? []) {
    const sesiones = (datos.sesiones ?? []).filter((s) => s.diaRutinaId === dia.id && !s.borrada && s.estado !== 'en-curso')
      .sort((a, b) => (a.fecha + (a.inicio || '')).localeCompare(b.fecha + (b.inicio || '')));
    for (const item of dia.ejercicios ?? []) {
      const ej = (datos.ejercicios ?? []).find((e) => e.id === item.ejercicioId);
      if (!ej || !Array.isArray(item.series)) continue;
      const delItem = item.series.map((pid) => (ej.series ?? []).find((p) => p.id === pid))
        .filter((p) => p && !p.calentamiento && p.tipo !== 'calentamiento');
      const ultima = [...sesiones].reverse().find((s) => s.ejercicios.some((x) => x.ejercicioId === ej.id
        && x.series.some((y) => y.hecha && y.tipo !== 'calentamiento')));
      if (!ultima) continue;
      const antes = ultima.ejercicios.filter((x) => x.ejercicioId === ej.id)
        .flatMap((x) => x.series.filter((y) => y.hecha && y.tipo !== 'calentamiento'));
      delItem.forEach((plan, k) => {
        const vieja = antes[k];
        const planViejo = vieja && (ej.series ?? []).find((p) => p.id === vieja.planId);
        if (plan.sigueA || hechas.has(plan.id) || !planViejo || planViejo.id === plan.id) return;
        if ((planViejo.progresion?.tipo ?? 'libre') !== (plan.progresion?.tipo ?? 'libre')) return;
        plan.sigueA = planViejo.id;
      });
    }
  }
}

// Los tres sitios de serie que falten (por tipo), detrás de los que haya. No
// cambiar: lo usa una migración publicada.
function sedesBasicas(sedes) {
  const salida = [...sedes];
  for (const [tipo, nombre] of [['gimnasio', 'Gimnasio'], ['casa', 'Casa'], ['calle', 'Calle o parque']]) {
    if (salida.some((s) => s.tipo === tipo && !s.archivado)) continue;
    salida.push({ id: `sede_${tipo}_${Math.random().toString(36).slice(2, 8)}`, nombre, tipo, archivado: false });
  }
  return salida;
}

// Nombres de antes → nombres de la v39 (no cambiar: lo usa una migración publicada).
const RENOMBRADOS_V39 = {
  'Remo en polea': 'Remo en polea a la cintura',
};

// Nombres de antes → nombres de la v23 (no cambiar: lo usa una migración publicada).
const RENOMBRADOS_V23 = {
  'CARs de hombro': 'Rotaciones de hombro con palo',
  'Dislocaciones con pica': 'Rotaciones de hombro con palo',
};

// Nombres de antes → nombres de la v22 (no cambiar: lo usa una migración publicada).
const RENOMBRADOS_V22 = {
  'Estiramiento de isquios': 'Estiramiento de isquios (Janu Sirsasana)',
  'Estiramiento de aductores en mariposa': 'Estiramiento de aductores en mariposa (Baddha Konasana)',
  'Postura del sastre (apertura lateral)': 'Postura del sastre, apertura lateral (Upavistha Konasana)',
  'Zancada hacia el split frontal': 'Zancada hacia el split frontal (Hanumanasana)',
  'Estiramiento de glúteo en paloma': 'Estiramiento de glúteo en paloma (Eka Pada Rajakapotasana)',
  'Estiramiento de psoas en zancada': 'Estiramiento de psoas en zancada (Anjaneyasana)',
  'Estiramiento de glúteo en figura de 4': 'Estiramiento de glúteo en figura de 4 (Supta Kapotasana)',
  'Estiramiento de lumbares con rodillas al pecho': 'Estiramiento de lumbares con rodillas al pecho (Apanasana)',
  'Gato-camello': 'Gato-camello (Marjaryasana-Bitilasana)',
  'Cobra en el suelo': 'Cobra en el suelo (Bhujangasana)',
  'Sentadilla profunda mantenida': 'Sentadilla profunda mantenida (Malasana)',
};

// Programas clásicos. Cada uno dice qué series (peso y repeticiones) tocan en
// la sesión n desde que se empezó. Los pesos salen del «inicial» de la ficha
// (en 5/3/1, el máximo de entrenamiento: el 90 % de tu 1RM).
export const PROGRAMAS = {
  '5x5': {
    etiqueta: '5×5',
    descripcion: 'Cinco series de cinco con el mismo peso. Cada sesión que las completas, sube el incremento; si fallas tres '
      + 'sesiones seguidas, baja un 10 % y vuelve a subir. Es la regla de StrongLifts 5×5 (el 5×5 original de Bill Starr subía el '
      + 'peso de serie en serie).',
    inicial: 'Peso de la primera sesión',
  },
  '531': {
    etiqueta: '5/3/1 (Wendler)',
    descripcion: 'Ciclos de cuatro sesiones por ejercicio: semana de 5 (65-75-85 %), de 3 (70-80-90 %), de 5/3/1 (75-85-95 %) '
      + 'y descarga (40-50-60 %). Los porcentajes son de tu máximo de entrenamiento (el 90 % de tu 1RM), que sube el incremento '
      + 'cada ciclo (Wendler: 2,5 kg en torso, 5 kg en pierna). La última serie de cada sesión es «las que puedas» (mínimo las marcadas).',
    inicial: 'Máximo de entrenamiento (90 % de tu 1RM)',
  },
  hst: {
    etiqueta: 'HST',
    descripcion: 'Bloques de seis sesiones: primero a 15 repeticiones, luego a 10 y luego a 5. Dentro de cada bloque el peso sube '
      + 'cada sesión hasta llegar a tu máximo de esas repeticiones en la sexta. Dos series por sesión. Al acabar los tres bloques, '
      + 'se repite con los máximos subidos el incremento. El HST de Haycock tiene además un cuarto bloque y 7-10 días sin entrenar '
      + 'al acabar; eso lo decides tú.',
    inicial: 'Tu 15RM (peso con el que haces 15 justas)',
  },
};

// Qué parte del peso corporal se levanta en cada ejercicio, según su nombre.
// Flexiones (Ebben 2011, medido con plataformas de fuerza): normal 64 %; con
// rodillas, 49 %; pies en un cajón de 30 cm, 70 %, de 61 cm, 74 %; manos en
// un cajón de 30 cm, 55 %, de 61 cm, 41 %. La pared, la pica y el pino no se
// midieron: son aproximaciones (ver `fraccionSinDato`). Lo demás, el peso entero.
export function FRACCION_CORPORAL_POR_NOMBRE(nombre = '') {
  const n = nombre.toLowerCase().normalize('NFD').replace(/[\u0300-\u036f]/g, '');
  // Con tu peso pero sin levantarlo entero: las piernas son un 32 % del peso
  // (Winter 2009); el curl nórdico se cuenta como un 65 % (estimación).
  if (/elevaci[oó]n(es)? de (piernas|rodillas)/.test(n)) return 0.32;
  if (/curl nordico|nordic/.test(n)) return 0.65;
  if (!/flexion/.test(n)) return 1;
  if (/rodilla/.test(n)) return 0.49;
  if (/pica|pino/.test(n)) return 0.74;
  if (/declinad|pies en alto/.test(n)) return 0.74;
  if (/pared/.test(n)) return 0.41;
  if (/inclinad|manos en alto/.test(n)) return 0.55;
  return 0.64;
}

// Variantes de flexión que el estudio no midió: su porcentaje es una suposición.
export function fraccionSinDato(nombre = '') {
  const n = nombre.toLowerCase();
  return /flexion/.test(n) && /pica|pino|pared/.test(n);
}

export function necesitaMigrar(datos) {
  return datos.version < VERSION_ACTUAL;
}

export function migrar(original) {
  if (original.version > VERSION_ACTUAL) {
    throw new Error(
      `Estos datos son de una versión más nueva de la app (${original.version}). ` +
      'Recarga la página para actualizarla.');
  }
  let datos = structuredClone(original);
  while (datos.version < VERSION_ACTUAL) {
    const paso = MIGRACIONES[datos.version];
    if (!paso) throw new Error(`Falta la migración desde la versión ${datos.version}`);
    datos = paso(datos);
  }
  return datos;
}

// Comprobación mínima: evita abrir como datos algo que no lo es.
export function validar(datos) {
  const ok = datos && typeof datos === 'object'
    && Number.isInteger(datos.version)
    && ['ejercicios', 'rutinas', 'sesiones', 'sedes'].every((k) => Array.isArray(datos[k]))
    && datos.perfil && typeof datos.perfil === 'object';
  if (!ok) throw new Error('El archivo de datos no tiene un formato reconocible');
  return datos;
}

// Cuántos días por semana cuentan como «semana cumplida» en el calendario si no has puesto otro objetivo.
export const DIAS_SEMANA_OBJETIVO_POR_DEFECTO = 1;

// Las pestañas que se pueden quitar de la barra de abajo (`perfil.pestanasOcultas`, desde la v38).
export const PESTANAS_OPCIONALES = { cuerpo: 'Cuerpo', diario: 'Sueño', habitos: 'Hábitos', historial: 'Historial', aprender: 'Aprender' };
