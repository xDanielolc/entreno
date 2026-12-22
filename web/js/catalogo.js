// Ejercicios predefinidos, para no tener que escribirlo todo a mano.
//
// Al elegir uno se rellenan nombre, grupo, qué mide y los músculos que
// trabaja; después puedes cambiar lo que quieras. Los músculos son los que
// alimentan el mapa del cuerpo y los avisos de volumen.
//
//   carga: peso | asistida | pesoCorporal | altura | ninguna
//   esfuerzo: repeticiones | tiempo | distancia
//
// En estiramientos, movilidad y yoga los músculos son los que se estiran o
// se trabajan, y sirven para buscar y filtrar; no cuentan para la fatiga.
//
// Las posturas de yoga siguen el índice de «Anatomía del yoga» (Kaminoff),
// con su nombre en español y en sánscrito.

const ej = (nombre, grupo, material, principales, secundarios = [], extra = {}) =>
  ({ nombre, grupo, material, musculos: { principales, secundarios }, ...extra });

const sinCarga = { carga: 'ninguna', esfuerzo: 'tiempo' };
const corporal = { carga: 'pesoCorporal' };
// Fracción del peso corporal que se levanta (Ebben 2011: flexiones ≈ 64 %).
const flexion = (f) => ({ carga: 'pesoCorporal', fraccion: f });

const estiramiento = (nombre, principales, secundarios = [], material = 'libre', extra = {}) =>
  ej(nombre, 'estiramiento', material, principales, secundarios, { ...sinCarga, ...extra });
// Estiramiento que se mide con la escala de la mano (del puño a sin mano).
const conMano = { asistencia: 'mano' };

const movilidad = (nombre, principales, secundarios = [], material = 'libre', extra = {}) =>
  ej(nombre, 'movilidad', material, principales, secundarios, { ...sinCarga, ...extra });

// Postura de yoga: nombre en español y en sánscrito.
const yoga = (espanol, sanscrito, familia, principales, secundarios = []) => ({
  nombre: `${espanol} (${sanscrito})`, sanscrito, familia, grupo: 'yoga', material: 'esterilla',
  musculos: { principales, secundarios }, ...sinCarga,
});

export const CATALOGO = [
  // --- Empuje -------------------------------------------------------------
  ej('Press de banca', 'empuje', 'barra', ['pecho'], ['triceps', 'hombro']),
  ej('Press de banca con mancuernas', 'empuje', 'mancuernas', ['pecho'], ['triceps', 'hombro']),
  ej('Press inclinado', 'empuje', 'barra', ['pecho'], ['hombro', 'triceps']),
  ej('Press inclinado con mancuernas', 'empuje', 'mancuernas', ['pecho'], ['hombro', 'triceps']),
  ej('Press declinado', 'empuje', 'barra', ['pecho'], ['triceps']),
  ej('Press de pecho en máquina', 'empuje', 'máquina', ['pecho'], ['triceps', 'hombro']),
  ej('Aperturas de pecho', 'empuje', 'máquina', ['pecho'], []),
  ej('Aperturas con mancuernas', 'empuje', 'mancuernas', ['pecho'], ['hombro']),
  ej('Cruces en polea', 'empuje', 'polea', ['pecho'], ['hombro']),
  ej('Fondos de tríceps', 'empuje', 'paralelas', ['triceps'], ['pecho', 'hombro'], corporal),
  ej('Fondos asistidos', 'empuje', 'máquina', ['triceps'], ['pecho', 'hombro'], { carga: 'asistida' }),
  ej('Fondos en banco', 'empuje', 'banco', ['triceps'], ['hombro'], corporal),
  // Variantes que se llevan aparte: cada una con su progreso.
  ej('Fondos en paralelas con lastre', 'empuje', 'paralelas', ['triceps'], ['pecho', 'hombro'], corporal),
  ej('Fondos en paralelas negativos', 'empuje', 'paralelas', ['triceps'], ['pecho', 'hombro'], corporal),
  ej('Press militar', 'empuje', 'barra', ['hombro'], ['hombroLateral', 'triceps', 'trapecio']),
  ej('Press militar sentado', 'empuje', 'barra', ['hombro'], ['hombroLateral', 'triceps']),
  ej('Press de hombro con mancuernas', 'empuje', 'mancuernas', ['hombro'], ['hombroLateral', 'triceps']),
  ej('Press de hombro a una mano', 'empuje', 'mancuernas', ['hombro'], ['hombroLateral', 'triceps', 'oblicuos']),
  ej('Press Arnold', 'empuje', 'mancuernas', ['hombro'], ['hombroLateral', 'triceps']),
  ej('Press de hombro en máquina', 'empuje', 'máquina', ['hombro'], ['hombroLateral', 'triceps']),
  ej('Elevaciones laterales', 'empuje', 'mancuernas', ['hombroLateral'], []),
  ej('Elevaciones laterales en polea', 'empuje', 'polea', ['hombroLateral'], []),
  ej('Elevaciones frontales', 'empuje', 'mancuernas', ['hombro'], ['pecho']),
  ej('Press cerrado', 'empuje', 'barra', ['triceps'], ['pecho', 'hombro']),
  ej('Press francés', 'empuje', 'barra', ['triceps'], []),
  ej('Extensión de tríceps en polea', 'empuje', 'polea', ['triceps'], []),
  ej('Extensión de tríceps sobre la cabeza', 'empuje', 'polea', ['triceps'], []),
  ej('Extensión de tríceps en máquina', 'empuje', 'máquina', ['triceps'], []),
  ej('Patada de tríceps', 'empuje', 'mancuernas', ['triceps'], []),
  ej('Flexiones', 'empuje', 'peso corporal', ['pecho'], ['triceps', 'hombro', 'abdomen'], flexion(0.64)),
  ej('Flexiones con lastre', 'empuje', 'peso corporal', ['pecho'], ['triceps', 'hombro', 'abdomen'], flexion(0.64)),
  ej('Flexiones diamante', 'empuje', 'peso corporal', ['triceps'], ['pecho', 'hombro'], flexion(0.64)),
  ej('Flexiones en pica', 'empuje', 'peso corporal', ['hombro'], ['hombroLateral', 'triceps', 'trapecio'], flexion(0.74)),
  ej('Flexiones en pino', 'empuje', 'pared', ['hombro'], ['hombroLateral', 'triceps', 'trapecio'], flexion(0.74)),
  ej('Flexiones a una mano', 'empuje', 'peso corporal', ['pecho'], ['triceps', 'abdomen', 'oblicuos'], { carga: 'altura' }),

  // --- Tirón --------------------------------------------------------------
  ej('Dominadas', 'tirón', 'barra fija', ['dorsal'], ['biceps', 'antebrazoFlexor'], corporal),
  ej('Dominadas supinas', 'tirón', 'barra fija', ['dorsal', 'biceps'], ['antebrazoFlexor'], corporal),
  ej('Dominadas neutras', 'tirón', 'barra fija', ['dorsal'], ['biceps', 'antebrazoFlexor'], corporal),
  ej('Dominadas asistidas', 'tirón', 'máquina', ['dorsal'], ['biceps', 'antebrazoFlexor'], { carga: 'asistida' }),
  ej('Dominadas con lastre', 'tirón', 'barra fija', ['dorsal'], ['biceps', 'antebrazoFlexor'], corporal),
  ej('Dominadas negativas', 'tirón', 'barra fija', ['dorsal'], ['biceps', 'antebrazoFlexor'], corporal),
  ej('Jalón al pecho', 'tirón', 'polea', ['dorsal'], ['biceps']),
  ej('Jalón con agarre estrecho', 'tirón', 'polea', ['dorsal'], ['biceps']),
  ej('Pullover en polea', 'tirón', 'polea', ['dorsal'], ['triceps']),
  ej('Remo con barra', 'tirón', 'barra', ['dorsal'], ['trapecio', 'biceps', 'lumbar', 'hombroPosterior']),
  ej('Remo con mancuerna', 'tirón', 'mancuernas', ['dorsal'], ['biceps', 'hombroPosterior']),
  ej('Remo en T', 'tirón', 'barra', ['dorsal'], ['trapecio', 'biceps', 'lumbar']),
  ej('Remo en polea a la cintura', 'tirón', 'polea', ['dorsal'], ['trapecio', 'biceps', 'hombroPosterior']),
  ej('Remo en polea al pecho', 'tirón', 'polea', ['trapecio', 'hombroPosterior'], ['dorsal', 'biceps']),
  ej('Remo en máquina', 'tirón', 'máquina', ['dorsal'], ['trapecio', 'biceps', 'hombroPosterior']),
  ej('Remo invertido', 'tirón', 'barra baja', ['dorsal'], ['biceps', 'hombroPosterior'], corporal),
  ej('Face pull', 'tirón', 'polea', ['hombroPosterior'], ['trapecio']),
  ej('Pájaros con mancuernas', 'tirón', 'mancuernas', ['hombroPosterior'], ['trapecio']),
  ej('Pájaro a una mano', 'tirón', 'mancuerna', ['hombroPosterior'], ['trapecio']),
  ej('Pájaro con codo doblado', 'tirón', 'mancuerna', ['hombroPosterior'], ['trapecio']),
  ej('Pájaros en máquina', 'tirón', 'máquina', ['hombroPosterior'], ['trapecio']),
  ej('Remo al mentón', 'tirón', 'barra', ['trapecio', 'hombroLateral'], ['hombro', 'biceps']),
  ej('Encogimientos de trapecio', 'tirón', 'mancuernas', ['trapecio'], ['antebrazoFlexor']),
  ej('Curl de bíceps con barra', 'tirón', 'barra', ['biceps'], ['antebrazoFlexor']),
  ej('Curl de bíceps con mancuernas', 'tirón', 'mancuernas', ['biceps'], ['antebrazoFlexor']),
  ej('Curl martillo', 'tirón', 'mancuernas', ['biceps', 'antebrazoExtensor'], []),
  ej('Curl concentrado', 'tirón', 'mancuernas', ['biceps'], []),
  ej('Curl predicador', 'tirón', 'barra', ['biceps'], ['antebrazoFlexor']),
  ej('Curl inclinado', 'tirón', 'mancuernas', ['biceps'], []),
  ej('Curl en polea', 'tirón', 'polea', ['biceps'], ['antebrazoFlexor']),
  ej('Curl de bíceps en máquina', 'tirón', 'máquina', ['biceps'], []),
  ej('Curl invertido', 'tirón', 'barra', ['antebrazoExtensor'], ['biceps']),
  ej('Curl de muñeca', 'tirón', 'mancuernas', ['antebrazoFlexor'], []),
  ej('Extensión de muñeca', 'tirón', 'mancuernas', ['antebrazoExtensor'], []),
  ej('Colgarse de la barra', 'tirón', 'barra fija', ['antebrazoFlexor'], ['dorsal', 'hombro'], { carga: 'pesoCorporal', esfuerzo: 'tiempo' }),
  ej('Paseo del granjero', 'tirón', 'mancuernas', ['antebrazoFlexor'], ['trapecio', 'abdomen'], { esfuerzo: 'tiempo' }),

  // --- Pierna -------------------------------------------------------------
  ej('Sentadilla', 'pierna', 'barra', ['cuadriceps'], ['gluteo', 'lumbar', 'aductores']),
  ej('Sentadilla frontal', 'pierna', 'barra', ['cuadriceps'], ['gluteo', 'abdomen', 'lumbar']),
  ej('Sentadilla goblet', 'pierna', 'mancuerna', ['cuadriceps'], ['gluteo', 'aductores']),
  ej('Sentadilla búlgara', 'pierna', 'mancuernas', ['cuadriceps', 'gluteo'], ['aductores']),
  ej('Sentadilla búlgara con barra', 'pierna', 'barra', ['cuadriceps', 'gluteo'], ['aductores']),
  ej('Sentadilla hack', 'pierna', 'máquina', ['cuadriceps'], ['gluteo']),
  ej('Sentadilla en multipower', 'pierna', 'multipower', ['cuadriceps'], ['gluteo']),
  ej('Sentadilla a una pierna', 'pierna', 'peso corporal', ['cuadriceps', 'gluteo'], ['aductores'], corporal),
  ej('Sentadilla sissy', 'pierna', 'peso corporal', ['cuadriceps'], [], corporal),
  ej('Prensa de piernas', 'pierna', 'máquina', ['cuadriceps'], ['gluteo']),
  ej('Peso muerto', 'pierna', 'barra', ['isquios', 'gluteo'], ['lumbar', 'trapecio', 'antebrazoFlexor']),
  ej('Peso muerto con mancuernas', 'pierna', 'mancuernas', ['isquios', 'gluteo'], ['lumbar', 'trapecio', 'antebrazoFlexor']),
  ej('Peso muerto rumano con mancuernas', 'pierna', 'mancuernas', ['isquios'], ['gluteo', 'lumbar']),
  ej('Peso muerto sumo', 'pierna', 'barra', ['gluteo', 'aductores'], ['isquios', 'lumbar', 'cuadriceps']),
  ej('Peso muerto rumano', 'pierna', 'barra', ['isquios'], ['gluteo', 'lumbar']),
  ej('Buenos días', 'pierna', 'barra', ['isquios', 'lumbar'], ['gluteo']),
  ej('Zancadas', 'pierna', 'mancuernas', ['cuadriceps'], ['gluteo']),
  ej('Zancadas hacia atrás', 'pierna', 'mancuernas', ['gluteo', 'cuadriceps'], ['isquios']),
  ej('Subida al cajón', 'pierna', 'cajón', ['cuadriceps', 'gluteo'], []),
  ej('Hip thrust', 'pierna', 'barra', ['gluteo'], ['isquios']),
  ej('Puente de glúteo', 'pierna', 'peso corporal', ['gluteo'], ['isquios'], corporal),
  ej('Patada de glúteo en polea', 'pierna', 'polea', ['gluteo'], ['isquios']),
  ej('Máquina de glúteo', 'pierna', 'máquina', ['gluteo'], ['isquios']),
  ej('Extensión de cuádriceps', 'pierna', 'máquina', ['cuadriceps'], []),
  ej('Curl femoral tumbado', 'pierna', 'máquina', ['isquios'], []),
  ej('Curl femoral sentado', 'pierna', 'máquina', ['isquios'], []),
  // Curl nórdico: el tronco y los muslos (un 88 % del peso) actúan con una palanca corta; se cuenta como un 65 %
  // del peso corporal (estimación de la app, sin estudio).
  ej('Curl nórdico', 'pierna', 'peso corporal', ['isquios'], [], flexion(0.65)),
  // Kinoshita 2023: de pie crecen el gemelo y el sóleo (este, igual que
  // sentado); sentado, el gemelo apenas crece.
  ej('Elevación de gemelos', 'pierna', 'máquina', ['gemelo', 'soleo'], []),
  ej('Gemelo de pie con barra', 'pierna', 'barra', ['gemelo'], ['soleo']),
  ej('Elevación de gemelos sentado', 'pierna', 'máquina', ['soleo'], []),
  ej('Elevación de tibiales', 'pierna', 'pared', ['tibial'], [], corporal),
  ej('Tibial con disco', 'pierna', 'disco', ['tibial'], []),
  ej('Abductores en máquina', 'pierna', 'máquina', ['abductores'], ['gluteo']),
  ej('Abducción en polea', 'pierna', 'polea', ['abductores'], ['gluteo']),
  ej('Aductores en máquina', 'pierna', 'máquina', ['aductores'], []),
  ej('Plancha Copenhague', 'pierna', 'banco', ['aductores'], ['oblicuos'], { carga: 'pesoCorporal', esfuerzo: 'tiempo' }),
  ej('Hiperextensiones', 'pierna', 'banco', ['lumbar'], ['gluteo', 'isquios'], corporal),

  // --- Core ---------------------------------------------------------------
  ej('Crunch abdominal', 'core', 'máquina', ['abdomen'], []),
  ej('Crunch en polea', 'core', 'polea', ['abdomen'], ['oblicuos']),
  ej('Crunch inverso', 'core', 'banco', ['abdomen'], [], corporal),
  ej('Plancha', 'core', 'peso corporal', ['abdomen'], ['oblicuos'], { carga: 'pesoCorporal', esfuerzo: 'tiempo' }),
  ej('Plancha lateral', 'core', 'peso corporal', ['oblicuos'], ['abdomen', 'abductores'], { carga: 'pesoCorporal', esfuerzo: 'tiempo' }),
  ej('Plancha lateral dinámica', 'core', 'peso corporal', ['oblicuos'], ['abdomen', 'abductores'], corporal),
  ej('Posición hueca', 'core', 'suelo', ['abdomen'], [], { carga: 'pesoCorporal', esfuerzo: 'tiempo' }),
  ej('Bicho muerto', 'core', 'suelo', ['abdomen'], ['lumbar'], corporal),
  ej('Pájaro-perro', 'core', 'suelo', ['lumbar'], ['gluteo', 'abdomen'], corporal),
  ej('Superman', 'core', 'suelo', ['lumbar'], ['gluteo'], corporal),
  ej('Rueda abdominal', 'core', 'rueda', ['abdomen'], ['oblicuos', 'dorsal'], corporal),
  ej('Leñador en polea', 'core', 'polea', ['oblicuos'], ['abdomen']),
  ej('Leñador en polea hacia arriba', 'core', 'polea', ['oblicuos'], ['abdomen', 'hombro']),
  ej('Leñador con mancuerna', 'core', 'mancuernas', ['oblicuos'], ['abdomen', 'hombro']),
  ej('Giros rusos', 'core', 'disco', ['oblicuos'], ['abdomen']),
  ej('Press pallof', 'core', 'polea', ['oblicuos'], ['abdomen'], { esfuerzo: 'tiempo' }),
  // Elevaciones de piernas: se levantan las dos piernas, un 32 % del peso (Winter 2009, tablas de Dempster).
  ej('Elevación de piernas colgado', 'core', 'barra fija', ['abdomen'], ['oblicuos', 'antebrazoFlexor'], flexion(0.32)),
  ej('Elevación de rodillas colgado', 'core', 'barra fija', ['abdomen'], ['oblicuos', 'antebrazoFlexor'], flexion(0.32)),
  ej('Elevación de piernas en el suelo', 'core', 'libre', ['abdomen'], ['oblicuos'], flexion(0.32)),
  ej('Elevaciones de rodillas en paralelas', 'core', 'paralelas', ['abdomen'], [], corporal),
  ej('Bandera del dragón', 'core', 'banco', ['abdomen'], ['oblicuos', 'lumbar'], corporal),

  // === Ampliación: guía de Ángel7Real y Heavy Duty (Mentzer) ===============

  // --- Antebrazo ----------------------------------------------------------
  ej('Curl de muñeca con barra', 'tirón', 'barra', ['antebrazoFlexor'], []),
  ej('Sujeción de barra en rack', 'tirón', 'barra', ['antebrazoFlexor'], ['trapecio'], { esfuerzo: 'tiempo' }),
  ej('Jalón con cuerda', 'tirón', 'polea', ['dorsal', 'antebrazoFlexor'], ['biceps']),

  // --- Bíceps -------------------------------------------------------------
  ej('Curl bayesian en polea', 'tirón', 'polea', ['biceps'], ['antebrazoFlexor']),
  ej('Curl araña', 'tirón', 'mancuernas', ['biceps'], []),
  ej('Curl predicador en polea', 'tirón', 'polea', ['biceps'], ['antebrazoFlexor']),
  ej('Jalón supino', 'tirón', 'polea', ['dorsal', 'biceps'], ['antebrazoFlexor']),

  // --- Tríceps ------------------------------------------------------------
  ej('JM press en multipower', 'empuje', 'multipower', ['triceps'], ['pecho', 'hombro']),
  ej('Extensión de tríceps unilateral en polea', 'empuje', 'polea', ['triceps'], []),
  ej('Extensión de tríceps tipo katana', 'empuje', 'polea', ['triceps'], []),
  ej('Patada de tríceps en polea', 'empuje', 'polea', ['triceps'], []),

  // --- Hombro -------------------------------------------------------------
  ej('Press de hombro en multipower', 'empuje', 'multipower', ['hombro'], ['hombroLateral', 'triceps', 'trapecio']),
  ej('Press tras nuca', 'empuje', 'barra', ['hombro'], ['hombroLateral', 'triceps', 'trapecio']),
  ej('Elevaciones laterales en máquina', 'empuje', 'máquina', ['hombroLateral'], []),
  ej('Pájaros en polea', 'tirón', 'polea', ['hombroPosterior'], ['trapecio']),
  ej('Pull apart en polea', 'tirón', 'polea', ['hombroPosterior'], ['trapecio']),
  ej('Remo abierto en polea', 'tirón', 'polea', ['hombroPosterior'], ['trapecio', 'dorsal']),

  // --- Espalda y trapecio -------------------------------------------------
  ej('Jalón unilateral en polea', 'tirón', 'polea', ['dorsal'], ['biceps']),
  ej('Jalón tras nuca', 'tirón', 'polea', ['dorsal'], ['trapecio', 'biceps']),
  ej('Dominadas tras nuca', 'tirón', 'barra fija', ['dorsal'], ['trapecio', 'biceps'], corporal),
  ej('Remo unilateral en polea', 'tirón', 'polea', ['dorsal'], ['biceps', 'hombroPosterior']),
  ej('Pullover con mancuerna', 'tirón', 'mancuerna', ['dorsal'], ['pecho', 'triceps']),
  ej('Pullover en máquina', 'tirón', 'máquina', ['dorsal'], ['triceps']),
  ej('Encogimientos de trapecio con barra', 'tirón', 'barra', ['trapecio'], ['antebrazoFlexor']),

  // --- Pecho --------------------------------------------------------------
  ej('Press de banca en multipower', 'empuje', 'multipower', ['pecho'], ['triceps', 'hombro']),
  ej('Press convergente en máquina', 'empuje', 'máquina', ['pecho'], ['triceps', 'hombro']),
  ej('Press unilateral en polea', 'empuje', 'polea', ['pecho'], ['triceps', 'hombro']),
  ej('Cruces en polea baja', 'empuje', 'polea', ['pecho'], ['hombro']),
  ej('Cruces en polea sentado', 'empuje', 'polea', ['pecho'], ['hombro']),
  ej('Fondos de pecho', 'empuje', 'paralelas', ['pecho'], ['triceps', 'hombro'], corporal),

  // --- Isquios y glúteo ---------------------------------------------------
  ej('Peso muerto piernas rígidas', 'pierna', 'barra', ['isquios'], ['gluteo', 'lumbar']),
  ej('Curl femoral de pie', 'pierna', 'máquina', ['isquios'], []),
  ej('Hip thrust en máquina', 'pierna', 'máquina', ['gluteo'], ['isquios']),
  ej('Hiperextensiones inversas', 'pierna', 'banco', ['gluteo'], ['isquios', 'lumbar'], corporal),
  ej('Pull through en polea', 'pierna', 'polea', ['gluteo'], ['isquios', 'lumbar']),

  // --- Gemelo -------------------------------------------------------------
  ej('Elevación de gemelos en multipower', 'pierna', 'multipower', ['gemelo', 'soleo'], []),
  ej('Elevación de gemelos en prensa', 'pierna', 'máquina', ['gemelo', 'soleo'], []),
  ej('Elevación de gemelos tipo burro', 'pierna', 'máquina', ['gemelo', 'soleo'], []),

  // --- Abdomen y oblicuos -------------------------------------------------
  ej('Crunch en suelo', 'core', 'suelo', ['abdomen'], [], corporal),
  ej('Crunch lastrado', 'core', 'disco', ['abdomen'], []),
  ej('Plancha dinámica', 'core', 'peso corporal', ['abdomen'], ['oblicuos', 'hombro'], corporal),
  ej('Plancha con arrastre de kettlebell', 'core', 'kettlebell', ['abdomen'], ['oblicuos', 'hombro']),
  ej('Giros en landmine', 'core', 'landmine', ['oblicuos'], ['abdomen', 'hombro']),
  ej('Inclinaciones laterales con mancuerna', 'core', 'mancuerna', ['oblicuos'], ['abdomen']),

  // --- Cardio -------------------------------------------------------------
  ej('Escalador', 'cardio', 'máquina', ['cuadriceps'], ['gluteo', 'gemelo'], { ...sinCarga, distancia: true }),

  // --- Cuello -------------------------------------------------------------
  ej('Flexión de cuello con disco', 'core', 'disco', ['cuello'], []),
  ej('Extensión de cuello con arnés', 'core', 'arnés', ['cuello'], ['trapecio']),
  ej('Flexión lateral de cuello', 'core', 'disco o goma', ['cuello'], []),
  ej('Isométricos de cuello', 'core', 'mano o goma', ['cuello'], [], sinCarga),
  ej('Isométrico de cuello hacia delante', 'core', 'mano', ['cuello'], [], sinCarga),
  ej('Isométrico de cuello hacia atrás', 'core', 'mano', ['cuello'], ['trapecio'], sinCarga),

  // --- Cardio -------------------------------------------------------------
  ej('Cardio', 'cardio', 'libre', [], [], { ...sinCarga, distancia: true }),
  ej('HIIT', 'cardio', 'libre', [], ['cuadriceps', 'gemelo'], sinCarga),
  ej('Tabata', 'cardio', 'libre', [], ['cuadriceps', 'gemelo'], sinCarga),
  ej('Burpees', 'cardio', 'peso corporal', ['cuadriceps'], ['pecho', 'hombro', 'abdomen'], { carga: 'ninguna', esfuerzo: 'repeticiones' }),
  ej('Jumping jacks', 'cardio', 'peso corporal', [], ['gemelo', 'hombroLateral'], sinCarga),
  ej('Rodillas al pecho', 'cardio', 'peso corporal', [], ['cuadriceps', 'abdomen'], sinCarga),
  ej('Comba', 'cardio', 'comba', ['gemelo'], [], sinCarga),
  ej('Boxeo', 'cardio', 'saco o sombra', [], ['hombro'], sinCarga),
  ej('Escaleras', 'cardio', 'libre', ['cuadriceps'], ['gemelo'], { ...sinCarga, distancia: true }),
  ej('Carrera', 'cardio', 'libre', [], ['cuadriceps', 'gemelo'], { ...sinCarga, distancia: true }),
  ej('Bicicleta', 'cardio', 'bici', [], ['cuadriceps'], { ...sinCarga, distancia: true }),
  ej('Bicicleta de aire', 'cardio', 'máquina', [], ['cuadriceps', 'hombro'], { ...sinCarga, distancia: true }),
  ej('Elíptica', 'cardio', 'máquina', [], [], { ...sinCarga, distancia: true }),
  ej('Remo de cardio', 'cardio', 'máquina', [], ['dorsal', 'cuadriceps'], { ...sinCarga, distancia: true }),
  ej('Natación', 'cardio', 'piscina', [], ['dorsal', 'hombro'], { ...sinCarga, distancia: true }),
  ej('Caminar', 'cardio', 'libre', [], [], { ...sinCarga, distancia: true }),
  ej('Senderismo', 'cardio', 'montaña', [], ['cuadriceps', 'gemelo'], { ...sinCarga, distancia: true }),
  ej('Cinta de correr', 'cardio', 'máquina', [], ['cuadriceps', 'gemelo'], { ...sinCarga, distancia: true }),
  ej('Bicicleta estática', 'cardio', 'máquina', [], ['cuadriceps'], { ...sinCarga, distancia: true }),
  ej('Spinning', 'cardio', 'bici de sala', [], ['cuadriceps', 'gluteo'], { ...sinCarga, distancia: true }),
  ej('Cinta de andar en cuesta', 'cardio', 'máquina', [], ['gluteo', 'gemelo'], { ...sinCarga, distancia: true }),
  ej('Escalera sin fin', 'cardio', 'máquina', ['cuadriceps'], ['gluteo', 'gemelo'], { ...sinCarga, distancia: true }),
  ej('Esquí de fondo (máquina)', 'cardio', 'máquina', [], ['dorsal', 'cuadriceps'], { ...sinCarga, distancia: true }),
  ej('Patinaje', 'cardio', 'patines', [], ['cuadriceps', 'gluteo'], { ...sinCarga, distancia: true }),
  ej('Baile', 'cardio', 'libre', [], ['cuadriceps', 'gemelo'], sinCarga),
  ej('Sprints', 'cardio', 'libre', [], ['isquios', 'gluteo', 'gemelo'], { ...sinCarga, distancia: true }),
  ej('Paseo del granjero', 'cardio', 'mancuernas', ['antebrazoFlexor', 'trapecio'], ['abdomen', 'gemelo'], { esfuerzo: 'tiempo', distancia: true }),
  ej('Trineo (empujar)', 'cardio', 'trineo', ['cuadriceps'], ['gluteo', 'gemelo'], { esfuerzo: 'tiempo', distancia: true }),
  ej('Battle ropes', 'cardio', 'cuerdas', ['hombro'], ['abdomen', 'antebrazoFlexor'], sinCarga),
  ej('Air squat', 'cardio', 'peso corporal', ['cuadriceps'], ['gluteo'], { carga: 'ninguna', esfuerzo: 'repeticiones' }),
  ej('Mountain climbers', 'cardio', 'peso corporal', ['abdomen'], ['hombro', 'cuadriceps'], sinCarga),
  ej('Kettlebell swing', 'cardio', 'kettlebell', ['gluteo', 'isquios'], ['lumbar', 'hombro'], { esfuerzo: 'repeticiones' }),
  ej('Burpees', 'cardio', 'peso corporal', [], ['pecho', 'cuadriceps'], { carga: 'ninguna' }),
  ej('Saltos al cajón', 'cardio', 'cajón', ['cuadriceps'], ['gluteo', 'gemelo'], { carga: 'altura' }),
  // Pliometría: saltos y lanzamientos explosivos. Se apuntan repeticiones y, si procede, la altura o la distancia.
  ej('Sentadilla con salto', 'pierna', 'peso corporal', ['cuadriceps', 'gluteo'], ['gemelo'], { carga: 'ninguna' }),
  ej('Zancadas con salto', 'pierna', 'peso corporal', ['cuadriceps', 'gluteo'], ['gemelo'], { carga: 'ninguna' }),
  ej('Salto vertical', 'pierna', 'peso corporal', ['cuadriceps', 'gluteo'], ['gemelo'], { carga: 'altura' }),
  ej('Salto de longitud', 'pierna', 'peso corporal', ['cuadriceps', 'gluteo'], ['gemelo'], { carga: 'altura' }),
  ej('Saltos a la pata coja', 'pierna', 'peso corporal', ['gemelo', 'cuadriceps'], ['gluteo'], { carga: 'ninguna' }),
  ej('Flexiones con palmada', 'empuje', 'peso corporal', ['pecho', 'triceps'], ['hombro'], { carga: 'pesoCorporal', fraccion: 0.64 }),
  ej('Lanzamiento de balón medicinal', 'core', 'balón medicinal', ['abdomen', 'hombro'], ['pecho'], { carga: 'peso' }),

  // --- Estiramientos ------------------------------------------------------
  estiramiento('Estiramiento', []),
  estiramiento('Estiramiento de isquios (Janu Sirsasana)', ['isquios'], ['gemelo'], 'libre', conMano),
  estiramiento('Estiramiento de cuádriceps', ['cuadriceps']),
  estiramiento('Estiramiento de psoas en zancada (Anjaneyasana)', ['cuadriceps'], ['abdomen']),
  estiramiento('Estiramiento de gemelo en pared', ['gemelo'], [], 'pared'),
  estiramiento('Estiramiento de glúteo en figura de 4 (Supta Kapotasana)', ['gluteo'], ['abductores']),
  estiramiento('Estiramiento de aductores en mariposa (Baddha Konasana)', ['aductores']),
  estiramiento('Estiramiento de pectoral en el marco de la puerta', ['pecho'], ['hombro'], 'marco de puerta'),
  estiramiento('Estiramiento de dorsal', ['dorsal'], ['triceps']),
  estiramiento('Estiramiento de tríceps', ['triceps'], ['dorsal']),
  estiramiento('Estiramiento de hombro cruzado', ['hombroPosterior'], ['trapecio']),
  estiramiento('Estiramiento lateral de cuello', ['cuello'], ['trapecio']),
  estiramiento('Estiramiento de antebrazo', ['antebrazoFlexor', 'antebrazoExtensor']),
  estiramiento('Estiramiento de antebrazo (flexores)', ['antebrazoFlexor']),
  estiramiento('Estiramiento de lumbares con rodillas al pecho (Apanasana)', ['lumbar'], ['gluteo']),

  // --- Movilidad ----------------------------------------------------------
  movilidad('Movilidad dinámica de torso', ['hombro'], ['pecho', 'dorsal']),
  movilidad('Movilidad dinámica de pierna', ['cuadriceps'], ['gluteo', 'isquios', 'aductores']),
  movilidad('CARs de cadera', ['gluteo'], ['aductores', 'abductores']),
  movilidad('Rotaciones de hombro con palo', ['hombro'], ['pecho', 'hombroPosterior'], 'pica o goma'),
  movilidad('Tobillo con rodilla a la pared', ['gemelo'], ['tibial'], 'pared', { carga: 'altura', esfuerzo: 'repeticiones' }),
  movilidad('Rotación torácica en libro abierto', ['oblicuos'], ['pecho']),
  movilidad('Sentadilla profunda mantenida (Malasana)', ['aductores'], ['gemelo', 'lumbar']),
  movilidad('Sentadilla cosaca', ['aductores'], ['cuadriceps', 'gluteo'], 'libre', { esfuerzo: 'repeticiones' }),
  movilidad('Movilidad de muñeca', ['antebrazoFlexor', 'antebrazoExtensor']),
  movilidad('Rotación 90/90', ['gluteo'], ['abductores'], 'suelo', { esfuerzo: 'repeticiones' }),
  movilidad('Gato-camello (Marjaryasana-Bitilasana)', ['lumbar'], ['abdomen'], 'suelo'),
  movilidad('Deslizamiento neural (nerve floss)', [], [], 'libre', { esfuerzo: 'repeticiones' }),
  movilidad('Deslizamiento neural ciático', ['isquios'], ['lumbar']),
  movilidad('Deslizamiento neural cervical', ['cuello'], ['antebrazoFlexor', 'antebrazoExtensor']),
  movilidad('Rotación tibial con rodilla flexionada', ['tibial'], ['gemelo']),
  estiramiento('Estiramiento de sóleo en pared', ['gemelo'], [], 'pared'),
  movilidad('Rotación torácica en cuadrupedia', ['dorsal'], ['oblicuos']),
  estiramiento('Estiramiento de trapecio superior', ['trapecio'], ['cuello']),
  estiramiento('Estiramiento del elevador de la escápula', ['trapecio'], ['cuello']),
  movilidad('Puente por fases', ['lumbar'], ['gluteo', 'hombro'], 'suelo'),
  estiramiento('Postura del sastre, apertura lateral (Upavistha Konasana)', ['aductores'], ['gluteo'], 'libre', conMano),
  estiramiento('Zancada hacia el split frontal (Hanumanasana)', ['isquios'], ['cuadriceps', 'gluteo'], 'libre', conMano),
  movilidad('Rotación externa de hombro con banda', ['hombroPosterior'], ['hombro'], 'goma'),
  movilidad('Rotación interna de hombro con toalla', ['hombro'], ['hombroPosterior'], 'toalla'),
  movilidad('Retracción cervical (chin tuck)', ['cuello'], [], 'libre', { esfuerzo: 'repeticiones' }),
  movilidad('Flexión lateral de cuello activa', ['cuello'], ['trapecio'], 'libre', { esfuerzo: 'repeticiones' }),
  movilidad('Extensión torácica sobre rodillo', ['dorsal'], ['pecho'], 'rodillo', { esfuerzo: 'repeticiones' }),
  movilidad('Elevaciones Y-T-W', ['hombroPosterior'], ['trapecio'], 'libre', { esfuerzo: 'repeticiones' }),
  movilidad('Extensión torácica en silla', ['dorsal'], ['pecho'], 'silla', { esfuerzo: 'repeticiones' }),
  movilidad('Cobra en el suelo (Bhujangasana)', ['lumbar'], ['hombroPosterior', 'gluteo'], 'suelo'),
  estiramiento('Estiramiento del sofá (couch stretch)', ['cuadriceps'], ['gluteo'], 'pared'),
  estiramiento('Estiramiento de glúteo en paloma (Eka Pada Rajakapotasana)', ['gluteo'], ['cuadriceps']),
  movilidad('Flexión y extensión de dedos del pie', ['tibial'], ['gemelo'], 'libre', { esfuerzo: 'repeticiones' }),
  movilidad('Isométrico de flexión plantar', ['gemelo'], ['tibial']),
  // Fuerza en recorrido largo para el spagat y movilidad general (rutina «Spagat y movilidad»). El peso es opcional:
  // se puede apuntar, pero no progresa solo ni pide 1RM.
  movilidad('Mariposa con peso', ['aductores'], ['gluteo'], 'mancuernas o disco', { carga: 'peso', esfuerzo: 'repeticiones' }),
  movilidad('Jefferson curl', ['isquios', 'lumbar'], ['gemelo'], 'mancuerna o disco', { carga: 'peso', esfuerzo: 'repeticiones' }),
  movilidad('Jefferson curl con piernas abiertas', ['isquios', 'aductores'], ['lumbar'], 'mancuerna o disco', { carga: 'peso', esfuerzo: 'repeticiones' }),
  movilidad('Buenos días con piernas abiertas', ['isquios', 'aductores'], ['gluteo', 'lumbar'], 'disco o mancuerna', { carga: 'peso', esfuerzo: 'repeticiones' }),
  movilidad('Elevaciones de piernas sentado con piernas abiertas', ['cuadriceps', 'abductores'], ['abdomen'], 'suelo', { esfuerzo: 'repeticiones' }),
  movilidad('Postura del jinete (horse stance)', ['cuadriceps', 'aductores'], ['gluteo']),
  movilidad('Equilibrio a un pie', ['gemelo'], ['tibial', 'gluteo']),
  estiramiento('Estiramiento del empeine', ['tibial'], []),
  estiramiento('Estiramiento de los dedos del pie', ['tibial'], ['gemelo']),
  movilidad('Liberación con rodillo', [], [], 'rodillo'),

  // --- Yoga: de pie -------------------------------------------------------
  yoga('Guerrero I', 'Virabhadrasana I', 'de pie', ['cuadriceps', 'gluteo'], ['hombro', 'abdomen']),
  yoga('Guerrero II', 'Virabhadrasana II', 'de pie', ['cuadriceps', 'aductores'], ['hombro']),
  yoga('Guerrero III', 'Virabhadrasana III', 'de pie', ['isquios', 'gluteo'], ['lumbar']),
  yoga('Flexión de tronco de pie', 'Uttanasana', 'de pie', ['isquios'], ['gemelo', 'lumbar']),
  yoga('Flexión de tronco en postura amplia', 'Prasarita Padottanasana', 'de pie', ['isquios', 'aductores'], []),
  yoga('Estiramiento lateral intenso', 'Parsvottanasana', 'de pie', ['isquios'], ['gluteo']),
  yoga('Montaña', 'Tadasana', 'de pie', [], ['abdomen']),
  yoga('Silla', 'Utkatasana', 'de pie', ['cuadriceps', 'gluteo'], ['hombro', 'lumbar']),
  yoga('Águila', 'Garudasana', 'de pie', ['abductores', 'gluteo'], ['hombroPosterior']),
  yoga('Árbol', 'Vrksasana', 'de pie', ['gluteo'], ['aductores', 'gemelo']),
  yoga('Rey de los bailarines', 'Natarajasana', 'de pie', ['cuadriceps'], ['pecho', 'hombro']),
  yoga('Triángulo', 'Trikonasana', 'de pie', ['isquios', 'aductores'], ['oblicuos']),
  yoga('Mano al dedo gordo del pie', 'Utthita Hasta Padangusthasana', 'de pie', ['isquios'], ['gluteo']),
  yoga('Ángulo lateral extendido', 'Utthita Parsvakonasana', 'de pie', ['cuadriceps', 'aductores'], ['oblicuos']),
  yoga('Ángulo lateral girado', 'Parivritta Baddha Parsvakonasana', 'de pie', ['oblicuos'], ['cuadriceps']),
  yoga('Triángulo girado', 'Parivritta Trikonasana', 'de pie', ['isquios', 'oblicuos'], []),
  yoga('Sentada en cuclillas', 'Upavesasana', 'de pie', ['aductores'], ['gemelo', 'lumbar']),

  // --- Yoga: sentadas -----------------------------------------------------
  yoga('Medio señor de los peces', 'Ardha Matsyendrasana', 'sentada', ['oblicuos'], ['gluteo', 'lumbar']),
  yoga('Ángulo ligado', 'Baddha Konasana', 'sentada', ['aductores'], []),
  yoga('Ángulo ligado tumbado', 'Supta Baddha Konasana', 'sentada', ['aductores'], []),
  yoga('Bastón', 'Dandasana', 'sentada', ['isquios'], ['lumbar']),
  yoga('Cara de vaca', 'Gomukhasana', 'sentada', ['gluteo', 'abductores'], ['triceps', 'hombro']),
  yoga('Mono', 'Hanumanasana', 'sentada', ['isquios', 'cuadriceps'], []),
  yoga('Cabeza a la rodilla', 'Janu Sirsasana', 'sentada', ['isquios'], ['lumbar']),
  yoga('Cabeza a la rodilla girada', 'Parivritta Janu Sirsasana', 'sentada', ['isquios', 'oblicuos'], ['dorsal']),
  yoga('Tortuga', 'Kurmasana', 'sentada', ['isquios', 'lumbar'], ['aductores']),
  yoga('Tortuga tumbada', 'Supta Kurmasana', 'sentada', ['isquios', 'lumbar'], ['aductores']),
  yoga('Gran sello', 'Mahamudra', 'sentada', ['isquios'], []),
  yoga('Barca', 'Navasana', 'sentada', ['abdomen'], ['cuadriceps']),
  yoga('Estiramiento del oeste', 'Paschimottanasana', 'sentada', ['isquios'], ['lumbar', 'gemelo']),
  yoga('Sentada en ángulo amplio', 'Upavistha Konasana', 'sentada', ['aductores', 'isquios'], []),

  // --- Yoga: de rodillas --------------------------------------------------
  yoga('Paloma real con una pierna', 'Eka Pada Rajakapotasana', 'de rodillas', ['gluteo'], ['cuadriceps']),
  yoga('Camello', 'Ustrasana', 'de rodillas', ['cuadriceps', 'abdomen'], ['pecho']),
  yoga('Niño o embrión', 'Balasana', 'de rodillas', ['lumbar'], ['dorsal']),
  yoga('León', 'Simhasana', 'de rodillas', ['cuello'], []),
  yoga('Pasador de puerta', 'Parighasana', 'de rodillas', ['oblicuos'], ['dorsal', 'aductores']),
  yoga('Héroe tendido', 'Supta Virasana', 'de rodillas', ['cuadriceps'], []),

  // --- Yoga: tumbado boca arriba ------------------------------------------
  yoga('Banco sobre dos apoyos', 'Dwi Pada Pitham', 'boca arriba', ['gluteo'], ['isquios']),
  yoga('Oreja a la rodilla', 'Karnapidasana', 'boca arriba', ['lumbar'], ['cuello', 'isquios']),
  yoga('Vishnu en el diván', 'Anantasana', 'boca arriba', ['aductores', 'isquios'], []),
  yoga('Apana', 'Apanasana', 'boca arriba', ['lumbar'], ['gluteo']),
  yoga('Arado', 'Halasana', 'boca arriba', ['lumbar', 'cuello'], ['isquios']),
  yoga('Cadáver', 'Savasana', 'boca arriba', [], []),
  yoga('Pez', 'Matsyasana', 'boca arriba', ['pecho'], ['cuello', 'abdomen']),
  yoga('Puente', 'Setu Bandhasana', 'boca arriba', ['gluteo'], ['isquios', 'lumbar']),
  yoga('Piernas en la pared', 'Viparita Karani', 'boca arriba', ['isquios'], []),
  yoga('Sobre los hombros con apoyo', 'Salamba Sarvangasana', 'boca arriba', ['cuello'], ['abdomen', 'trapecio']),
  yoga('Sobre los hombros sin apoyo de brazos', 'Niralamba Sarvangasana', 'boca arriba', ['abdomen'], ['cuello']),
  yoga('Torsión abdominal', 'Jathara Parivritti', 'boca arriba', ['oblicuos'], ['lumbar', 'gluteo']),

  // --- Yoga: tumbado boca abajo -------------------------------------------
  yoga('Langosta completa', 'Viparita Salabhasana', 'boca abajo', ['lumbar'], ['gluteo', 'isquios']),
  yoga('Cobra', 'Bhujangasana', 'boca abajo', ['lumbar'], ['abdomen', 'triceps']),
  yoga('Langosta', 'Salabhasana', 'boca abajo', ['lumbar'], ['gluteo', 'isquios']),
  yoga('Arco', 'Dhanurasana', 'boca abajo', ['lumbar', 'cuadriceps'], ['pecho', 'hombro']),

  // --- Yoga: sobre los brazos ---------------------------------------------
  yoga('Banco sobre cuatro apoyos', 'Catush Pada Pitham', 'sobre los brazos', ['gluteo'], ['isquios', 'triceps']),
  yoga('Grulla', 'Bakasana', 'sobre los brazos', ['abdomen', 'triceps'], ['antebrazoFlexor']),
  yoga('Grulla lateral', 'Parsva Bakasana', 'sobre los brazos', ['oblicuos', 'triceps'], ['antebrazoFlexor']),
  yoga('Plancha hacia arriba', 'Purvottanasana', 'sobre los brazos', ['gluteo', 'triceps'], ['hombro', 'pecho']),
  yoga('Plancha lateral del sabio', 'Vasisthasana', 'sobre los brazos', ['oblicuos'], ['hombro', 'abductores']),
  yoga('Ángulo en ocho', 'Astavakrasana', 'sobre los brazos', ['triceps', 'oblicuos'], ['pecho']),
  yoga('Árbol boca abajo', 'Adho Mukha Vrksasana', 'sobre los brazos', ['hombro'], ['triceps', 'trapecio']),
  yoga('Rueda o arco hacia arriba', 'Urdhva Dhanurasana', 'sobre los brazos', ['hombro', 'lumbar'], ['triceps', 'gluteo']),
  yoga('Báculo sobre cuatro miembros', 'Chaturanga Dandasana', 'sobre los brazos', ['pecho', 'triceps'], ['abdomen']),
  yoga('Escorpión', 'Vrschikasana', 'sobre los brazos', ['hombro', 'lumbar'], []),
  yoga('Pavo real con la cola desplegada', 'Pincha Mayurasana', 'sobre los brazos', ['hombro'], ['triceps', 'abdomen']),
  yoga('Pavo real', 'Mayurasana', 'sobre los brazos', ['antebrazoFlexor', 'abdomen'], ['triceps']),
  yoga('Perro boca abajo', 'Adho Mukha Svanasana', 'sobre los brazos', ['isquios', 'gemelo'], ['hombro', 'dorsal']),
  yoga('Perro boca arriba', 'Urdhva Mukha Svanasana', 'sobre los brazos', ['lumbar'], ['triceps', 'pecho']),
  yoga('Sobre la cabeza con apoyo', 'Salamba Sirsasana', 'sobre los brazos', ['hombro'], ['cuello', 'abdomen']),
];

// Qué clase de ejercicio es, para el filtro «Tipo».
export const TIPOS_EJERCICIO = {
  fuerza: 'Fuerza',
  cardio: 'Cardio',
  estiramiento: 'Estiramientos',
  movilidad: 'Movilidad',
  yoga: 'Yoga',
};

export function tipoDeEjercicio(ej) {
  if (['cardio', 'estiramiento', 'movilidad', 'yoga'].includes(ej?.grupo)) return ej.grupo;
  return 'fuerza';
}

// Máquinas de placas y poleas: sus pesos van de placa en placa y la
// secuencia de una serie descendente se puede dejar fija.
export function esMaquinaDePlacas(x) {
  return ['máquina', 'polea'].includes(x?.material);
}

// Estiramientos, movilidad y yoga no dejan fatiga en el mapa de recuperación.
export function cuentaParaFatiga(ej) {
  return !['estiramiento', 'movilidad', 'yoga'].includes(ej?.grupo);
}

// Ejercicios creados «en blanco» (sin grupo ni músculos, por ejemplo desde
// una rutina prehecha cuando aún no estaban en el catálogo) se completan con
// lo que diga el catálogo si el nombre coincide. Lo que ya se rellenó a mano
// no se toca. Devuelve cuántos se han completado.
export function completarDesdeCatalogo(datos) {
  let n = 0;
  const usados = new Set((datos.sesiones ?? []).flatMap((s) => (s.ejercicios ?? []).map((x) => x.ejercicioId)));
  for (const ej of datos.ejercicios ?? []) {
    // Las elevaciones de gemelos de antes solo llevaban «gemelo»: se ponen como
    // en el catálogo (de pie, gemelo y sóleo; sentado, sóleo), una sola vez.
    if (!ej.borrado && /elevaci[oó]n de gemelos/i.test(ej.nombre ?? '')
      && JSON.stringify(ej.musculos?.principales ?? []) === '["gemelo"]' && !(ej.musculos?.secundarios ?? []).includes('soleo')) {
      const igual = CATALOGO.find((c) => normalizar(c.nombre) === normalizar(ej.nombre));
      if (igual) {
        ej.musculos = { principales: [...igual.musculos.principales], secundarios: [...igual.musculos.secundarios] };
        n += 1;
      }
    }
    if (ej.borrado || ej.grupo || ej.musculos?.principales?.length) continue;
    const base = CATALOGO.find((c) => normalizar(c.nombre) === normalizar(ej.nombre));
    if (!base) continue;
    ej.grupo = base.grupo;
    ej.musculos = { principales: [...(base.musculos?.principales ?? [])], secundarios: [...(base.musculos?.secundarios ?? [])] };
    if (!ej.material && base.material) ej.material = base.material;
    if (base.asistencia && !ej.estiramiento) ej.estiramiento = { tecnica: null, asistencia: base.asistencia };
    // Cómo se mide solo se cambia si nunca se ha apuntado nada con él.
    if (!usados.has(ej.id)) {
      if (base.carga) ej.carga = { ...ej.carga, tipo: base.carga };
      if (base.esfuerzo) {
        ej.esfuerzo = { ...ej.esfuerzo, tipo: base.esfuerzo };
        ej.medidas = [base.esfuerzo];
      }
      if (base.carga === 'pesoCorporal') ej.fraccionCorporal = base.fraccion ?? 1;
    }
    n += 1;
  }
  return n;
}

export function normalizar(texto) {
  return (texto || '').normalize('NFKD').replace(/[̀-ͯ]/g, '').toLowerCase().trim();
}
