# Entreno: contexto para Claude Code

App web instalable (PWA) de registro de entrenamientos. Ver `README.md` para
la estructura y `docs/esquema-datos.md` para el formato de los datos.

## Con quién trabajas

- El propietario no es programador. Explica cada término técnico nuevo en una
  línea la primera vez. Español de España (RAE).
- Termina cada respuesta con un resumen breve y las decisiones pendientes
  numeradas.
- Ciclo: él propone, se construye, lo prueba en uso real, devuelve
  observaciones concretas. No adelantes trabajo grande sin que haya probado.
- Hay notas privadas (rutas de su ordenador, cuentas) en
  `datos-privados/notas.md`, fuera de Git. Léelas al empezar.

## Decisiones tomadas (no reabrir sin motivo)

- JavaScript sin compilación ni dependencias: lo que hay en `web/` es lo que
  se publica. Sin Node.
- Datos: primero en el dispositivo (IndexedDB) y sincronizados con un JSON en
  el Google Drive de cada usuario, permiso `drive.file`. Sin servidor propio.
- Esquema versionado: cualquier cambio de forma de los datos sube
  `VERSION_ACTUAL` en `web/js/esquema.js` y añade una migración. Nunca se
  modifica una migración publicada.
- Colores solo mediante variables CSS: el diseño y los temas (claro, oscuro y
  4 o 5 más) se harán después en Claude Design.
- **Botones y centrado por defecto**: toda acción es un botón (nunca un enlace
  de texto suelto) y todo va centrado (títulos, botones, tablas con cebra),
  como en una app del móvil. Dan lo ha tenido que corregir muchas veces.
- **Móvil primero**: todo se diseña para 375 px de ancho; ningún texto se
  sale de su botón; las explicaciones largas, detrás de un «?».
- **Colores**: el navegador de su móvil (Ecosia) oscurece la página e invierte
  imágenes. Probar los cambios de color con Chrome en oscuro forzado
  (`--blink-settings=forceDarkModeEnabled=true`) y no darlos por buenos sin
  su captura. El mapa del cuerpo se pinta en un `<canvas>` por eso.
- Pendientes en dos listas: `docs/pendientes.md` (código, Claude Code) y
  `docs/pendientes-design.md` (dibujos y estética, Claude Design).
- Repositorio **público** (GitHub Pages gratis): nada personal en el código,
  la documentación ni los commits. El autor de Git es la dirección noreply.

## Publicar

Subir la versión en `web/js/version.js` y en `web/sw.js` (deben coincidir),
commit y `git push`. GitHub Actions publica `web/` en
https://xdanielolc.github.io/entreno/.

## Cómo verificar

- `Probar la app en el ordenador.bat` sirve la app en http://localhost:8000
  (origen autorizado en Google Cloud).
- El navegador integrado de Claude no admite service workers: compruébalos en
  Chrome.
- Los cálculos Bilbo deben coincidir con las hojas de cálculo originales:
  1RM = carga × reps × 0,03 + carga; objetivo del día siguiente =
  (1RM anterior − carga de hoy) / (carga de hoy × 0,03). Es una **variante de
  Epley con 0,03**: Epley de verdad es carga × (1 + reps / 30), es decir 0,0333.

## Pendiente

- Temas visuales (al final, con Claude Design): Fallout años 50, pixel art,
  arcano, heavy metal, terminal con toque Matrix y gimnasio ochentero. El
  encargo ya está escrito en `docs/encargo-para-design.md`.
- Dibujo propio del cuerpo: el actual es de wger y funciona; mejorarlo con
  Design usando el segundo encargo de ese mismo archivo.
- Pulir con Design los 122 muñecos propios (`web/imagenes/munecos`, generados
  con `herramientas/dibujar_munecos.py`) para igualarlos al estilo de wger.
- Importar el historial de las hojas de cálculo (`herramientas/importar_excel.py`
  ya genera el JSON; falta la pantalla para cargarlo). Aparcado a petición suya.
- Publicar la pantalla de consentimiento de Google (ahora en «Prueba») cuando
  la usen familiares y amigos.

## Hecho (no rehacer)

Rutinas con día automático y modo de uno en uno; series con progresión propia
por ejercicio; técnicas de intensidad combinables con sus medidas; recámara;
progresión «máximo trabajo»; gráficas de 1RM y trabajo por ciclos; cronómetro
de descanso; catálogo de ejercicios predefinidos; papelera y deshacer.
0.9.0: 19 músculos en el mapa (7 capas propias en `herramientas/dibujar_capas_extra.py`),
catálogo de 200 ejercicios con yoga (español y sánscrito, índice de Kaminoff),
buscador con filtros y tres vistas, drop set rellenado con el 1RM de la serie
de arriba, descansos cortos entre bajadas, resumen al terminar con récords,
mejoras, volumen y «¿solo hoy o para siempre?», explicación del cálculo de
recuperación.
0.10.0: recuperación según cercanía al fallo con curva de volumen y factor
personal por músculo (con «¿Cómo llegas?» y sugerencias), guía de respiración
en miorrepeticiones, tramos «como la última vez / por defecto / lo de aquí»,
pesos fijos de drop set, técnica y ayuda en estiramientos, imagen para todo
(wger, Everkinetic y muñecos propios).
0.11.0: 1RM con fórmula por ejercicio (personal calibrada / Marzagao 2026 / Epley),
recomendaciones con ~20 situaciones, «elegir carga por kg o % 1RM» en tramos,
lo de la última vez en los tramos, máquina de placas, sitios (gimnasio, casa,
calle) con «separar por sitio», entrenamientos de otro día. OJO: los objetivos
Bilbo solo coinciden con los Excel si el ejercicio usa la variante de Epley con 0,03.
0.12.0: se quita la variante de Epley con 0,03 (decisión suya: mejor la fórmula buena más ajuste). El
ajuste personal es UN factor sobre el divisor de Marzagao, buscado por
consistencia en quincenas y encogido hacia 1 (confianza n/(n+3)).
Explicaciones plegables en Ajustes y en la ficha. Rutinas prehechas
(`web/js/plantillas.js`): la suya y cinco de Heavy Duty resumidas con
palabras propias. Traer pesos fijos de otro ejercicio.
0.13.0: ciclo Bilbo nuevo al 50 % del 1RM (ajustable), factor 1RM con
confianza n/(n+1), corrección de fatiga del drop set (`fatigaTrasSerie`) y aviso
si la primera bajada se aleja de lo esperado, modo prueba con cartel y paso a
la cuenta (`modo-prueba.js`, fusiona sin duplicar), cinco rutinas prehechas más
(PPL 3 días suya de 11-2025, torso/pierna con pautas de Ángel7Real, sin máquinas,
principiantes, calistenia).
0.13.1 (tras su prueba en el móvil): pase de Google en localStorage y renovado
en silencio con cada toque (se «salía de la cuenta» al caducar); indicador en
rojo y con «Google Drive»; fichas de ejercicio y rutina se guardan solas (sin
botón Guardar: «Listo»/«Descartar»); papeleras rojas con confirmación; grupo como
desplegable; «primera vez» solo si nunca se hizo el ejercicio; curva de volumen
de la recuperación más pendiente (1 serie = 57 %); volumen semanal solo con ≥3
sesiones; aviso de drop set al 75 %/125 %; Hoy sin cuerpo pero con recuperación,
rutinas y sugerencias de ajuste aunque no haya ejercicios; tarjeta de instalar
(`vistas/instalar.js`: el aviso «app no segura» es de Samsung Internet, no
nuestro); quitada la rutina de Ángel7Real (su guía no trae rutina); muñecos
de cardio (corazón) y rueda abdominal; cuello delantero desplazado 1,5 px.
0.14.0: esquema v10. Tutorial por niveles con pistas cerrables
(`vistas/tutorial.js`, `pista(clave, texto)`), Ajustes en apartados plegados
con perfil y cuenta arriba, fórmula con dos opciones y «Saber más», músculos
en desplegable con aviso, «¿Cómo quieres ir?» al empezar (series de una en
una / ejercicios / todo, recordado en `perfil.modoEntreno`), descanso: al
saltar o alargar ofrece cambiar el ajuste (sin pullas), resumen ofrece quitar
las series saltadas también sin rutina, peso corporal automático con fracción
(Ebben 2011) y lastre, drop set por kg/% en cuatro niveles (`modoCargaDe`),
«A más cada vez» en repeticiones o en peso, sin Bilbo en series de intensidad,
bajadas ocultas con pesos fijos, aviso en Hoy de cuándo toca (músculos aún
tocados y días parado).
0.15.0: varias rutinas activas con `queToca()` (días fijos de la semana o
propuesta por recuperación; `diasSemana` en la rutina), explicación de la
rutina visible en Hoy, Rutinas en activas / mías / prehechas, +45 ejercicios
de la guía de Ángel7Real y Mentzer (catálogo 174), borrar ejercicio (blando:
`borrado`, se recupera en Ajustes; sin historial se elimina), máquinas con sus
pesos (`pesosMaquina`, `aPesoDisponible()` en drop sets, doble progresión,
ciclos), separar por sitio eligiendo sitios, progresión «programa» (5×5,
5/3/1, HST: `PROGRAMAS`, `seriesDelPrograma`, un plan genera varias series con
`programaSet`), rutinas prehechas 5×5 y 5/3/1 y filosofía en todas.
0.16.0: cuenta. Zona de peligro en Ajustes: «Borrar todos mis datos»
(`estado.vaciarDatos()`, se sobrescribe Drive) y «Eliminar mi cuenta»
(`eliminarCuenta()`: borra todo lo de la app en Drive, revoca el pase y quita
la copia local), ambas escribiendo BORRAR / ELIMINAR. Hojas legibles CSV en la
carpeta de Drive (`exportar.js`, se rehacen cada media hora si hay cambios;
meta.csvIds/csvRevision/csvHora). `drive.js` admite cualquier tipo, lista y
borra. Saludo aleatorio por hora en Hoy. `web/privacidad.html` enlazada
desde la entrada y Ajustes; pasos de verificación en docs/google-cloud.md
(los tiene que dar él en la consola). El texto «Anterior / Siguiente» que
vio en el móvil lo pone el navegador sobre los desplegables, no la app.
0.16.1: guía paso a paso real (`iniciarGuia`/`pintarGuia` en tutorial.js: panel
fijo abajo, 7 pasos básicos + 4 avanzados, `perfil.tutoriales.paso`), el
cartel «¿Te guío?» espera a que se cierre el de modo prueba, tarjeta de
instalar arriba de Hoy y en la pantalla de entrada, y la app ya NO se recarga
sola con la pantalla a la vista al llegar una versión nueva (cortaba el
acceso de Google y obligaba a entrar dos veces): avisa con «Actualizar».
0.16.2 (probado por Claude en el Chrome de Dan, modo prueba): grupos de la
lista sin distinguir mayúsculas («Empuje» y «empuje» eran dos), objetivo Bilbo
entero y con tope 40 (avisa «peso muy bajo»), «+ Serie» tras una Bilbo crea
una libre sin plantilla (no duplica el día del ciclo), programa sin peso
inicial estima uno (60 % del 1RM, 90 % en 5/3/1, o 20 kg). Google Drive no se
puede probar desde la extensión de Chrome: bloquea la ventana de Google.
0.17.0 (tras su segunda prueba): cuestionario de bienvenida (`vistas/
cuestionario.js`: experiencia, objetivo, dónde, tema → `perfil.cuestionario`,
`perfil.tema` aplicado con data-tema, rutina recomendada en Hoy); glosario con
«¿Qué es…?» (`vistas/glosario.js`); guía con «entrenamiento de prueba»
(sesion.tutorial: al terminar, guardar o borrar); elección de vista a pantalla
completa y reversible («Vista: … · cambiar», guardada en sesion.vista) y
última pantalla recordada al reabrir; resumen reescrito («Estadísticas y
consejos», tabla, «Has hecho N series menos… ¿las quito?»); avisos con ✕;
Google: el pase ya no se revoca al caducar ni al salir (solo al eliminar la
cuenta); «Borrar todos mis datos» mantiene la revisión subiendo y, si el
archivo de Drive desaparece, la app pregunta antes de volver a subir lo local;
modo prueba pregunta si continuar la anterior o empezar de cero; descanso
ofrece cambiar el ajuste cada vez; ciclo Bilbo «agotado» por debajo de 15
repeticiones (`perfil.bilboMinReps`); CSV de entrenamientos con una fila por
ejercicio y las series en columnas; filosofía de las rutinas en puntos;
overflow horizontal cortado.
0.18.0: ciclos configurables (`web/js/ciclos.js`): la progresión «bilbo» es
ahora «Ciclo (Bilbo y otros)» con prehechos (Bilbo 17, lineal, semanal, más
repeticiones, más tiempo, a mi manera), corte por sesiones / objetivo mínimo /
esfuerzo máximo, reinicio automático (al % del 1RM, al % del último, igual o
a mano) con `renovarSiToca()` al crear la serie del día, «+5 sesiones» y
«Cortar y empezar otro». El día 1 de un ciclo compara con la última serie
del anterior.
0.19.0: cronómetro de intervalos HIIT (`vistas/intervalos.js`): prehechos
Tabata, 30/30, 40/20, EMOM, sprints y a mi manera; pitidos por fase y en los
últimos 3 s; pausa, saltar, parar; Wake Lock; al acabar apunta los segundos
de trabajo en la serie y el detalle en las notas. Botón «⏱ Intervalos» en los
ejercicios de cardio medidos en tiempo. Catálogo: HIIT, Tabata, Burpees,
Jumping jacks, Rodillas al pecho, con muñeco.
0.20.0: +23 estiramientos y ejercicios de movilidad con muñeco, dos rutinas
prehechas nuevas sacadas de sus documentos de OneDrive (generalizadas, sin
datos médicos): «Flexibilidad: tres sesiones» y «Movilidad para sentarse a
meditar» (helper `t(seg)` en plantillas.js). Los 45 ejercicios de la guía
llevan imagen por alias (`aliasDe` en creditos.json, misma foto que el
ejercicio base). La guía hace parpadear el botón del que habla
(`selector` en cada paso, clase `.parpadea`). Quitada `epley()` (sin uso).
0.20.1-0.20.2: Drive: `carpetaDeLaApp()` cacheada, `asegurarEnCarpeta()` y
`ordenarCarpeta()` (una vez por sesión de la app recoge en la carpeta todo lo
que la app tenga suelto: él veía los archivos en «Mi unidad»). Estiramientos
de prueba (sastre, split, isquios) con `asistencia: 'mano'` de fábrica → la
escala de la mano sale como desplegable en cada serie. Filas del drop set con
cabecera única (kg / % 1RM / reps) y decimales con coma. El cardio sin
músculo principal ya no sale como «falta músculo».
0.20.3-0.20.10 (rondas sin supervisión, 20-09-2026): parpadeo de la guía
visible (halo naranja; con «reducir animaciones» activo en el móvil también
parpadea, antes no: ese era su «no parpadea»), sin «undefined» en el panel
(`anadir()` en vez de `replaceChildren` con hijos), la pantalla deja sitio al
panel y el objetivo se pone a la vista; tras el entrenamiento de prueba la
guía pasa sola al paso siguiente (`guiaTrasPrueba()`) y no pregunta la vista.
`conGlosario(texto)` (glosario.js) pone «?» tras la primera aparición de cada
término (1RM, fallo, recámara, drop set, volumen, Bilbo, descarga, HIIT…) en
consejos, récords, rutinas prehechas y descripciones. `completarDesdeCatalogo()`
(catalogo.js) rellena al abrir (y al descargar de Drive) los ejercicios en
blanco cuyo nombre esté en el catálogo (los de las rutinas de yoga quedaron sin
músculos). Descanso entre estiramientos aparte (`perfil.descansoEstiramientos`,
20 s) y «+30 s» en descansos cortos. Cartel «¿Cómo quieres verlo?» sin
duplicar (`preguntandoVista`). Textos en llano: línea del 1RM del ciclo, tabla
«Frente a otras veces» («7 % más que la última vez»), récord de trabajo en kg,
fechas dd/mm/aaaa (`fechaCorta` en ui.js), total exacto del HIIT y frase de
introducción con glosario, saludo sin nombre, plural «1 sesión hecha».
El «diagnóstico gym» lo dio él por cerrado (no era de la app).
0.20.12-0.21.3 (tras su prueba del 20-09-2026, todo pedido por él): avisos
negros a casi todo el ancho; carteles (`.modal-fondo`) centrados y la guía
oculta mientras hay uno (`body:has(.modal-fondo) .guia`); escala de la mano
con emojis y orden real (surf, pulgar, puño, mano abierta, 3-2-1 dedos, sin
mano); tiempo en «mm:ss» (`leerTiempo`/`formatearTiempo` en ui.js,
`textoEsfuerzo` en sesion.js); «¿cómo llegas?» en cualquier vista, con oferta
de quitarla al segundo «hoy no» (`perfil.preguntarComoLlegas`); sesión de
prueba del tutorial que no se cuelga; peso muerto con barra (alias del rumano)
y «Peso muerto con mancuernas» nuevo; banda verde «Entrenamiento en curso ·
Volver» en cualquier pantalla (app.js `pintarBandaEntreno`); nota «primera vez
con X» en el resumen. Tutorial reescrito: `PASOS` con texto largo y `corto`,
niveles basico («explícamelo todo») / avanzado («solo dónde está cada cosa»:
sin pistas salvo `sesion-datos`, sin glosario), primer entrenamiento guiado
casilla a casilla (`subpasoDePrueba`: reps → recámara → terminar, la sesión
llama a `pintarGuia()` al teclear), sin PASOS_AVANZADOS. Pantalla «Aprender»
(`vistas/aprender.js`, ruta `#/aprender`, enlace desde Ajustes): tutorial,
glosario, «Cómo decide la app qué te toca» (progresiones y programas en llano),
estiramientos (técnicas, pasivo/activo, FNP/CRAC, ayudas, escala de la mano) y
fuentes (antes en Ajustes). Rutinas: buscador y chips por tipo
(`tipoDePlantilla`, `tipoDeRutina`), plantilla «Cardio: tres días». Ficha del
ejercicio reestructurada (ejercicios.js): «¿Con qué peso se hace?» (peso
libre / máquina de placas / peso corporal / asistida / altura o distancia de
salto / sin peso → carga.tipo + maquinaPlacas), «¿Qué apuntas?» (reps / tiempo
/ distancia / tiempo y distancia), «¿Cómo te lleva la app?» con una regla por
serie (`progresionesPara()` según medida; `plan.tipo` sale de `tipoDePlan()`:
calentamiento (casilla `plan.calentamiento`) / bilbo / intensidad / libre; ya
no se elige el tipo), drop set con una sola pregunta (modos ultima / ajustes /
plantilla / fijos), ciclo siempre «a mi manera» con chips de prehechos y corte
también por `corte.cargaMax` y `corte.rmPct` (calculos.js), «Ajustes finos»
plegados (sede, fórmula, `ej.recamaraPorDefecto`, notas). Recámara: al poner
dos veces el mismo valor en un ejercicio, la sesión ofrece fijarlo
(`ofrecerRecamara`). Pliometría en el catálogo (7 entradas, imagen por alias).
Página de pruebas del artefacto ahora guarda en `pruebas/v021` (26 puntos).
## Rondas 0.22.0 a 0.23.2 (22-09-2026): la lista larga de Dan

Casillas de la serie: rejilla `repeat(auto-fit, minmax(84px, 1fr))` con el
nombre encima de cada una (`span.et`), como la tabla de las bajadas; el
`.carga-con-porcentaje` usa `display: contents` dentro de la serie. Carteles
negros: tokens propios `--cartel-fondo/-texto/-borde` por tema (en oscuro ya
no salen blancos), se reparten solos (`min-width: min(100%, 20em)` en el
texto) y duran más. «Aprender» es una pestaña (`pestana: 'aprender'`, seis
columnas en la barra) y recoge «Cómo se estima tu 1RM» y los créditos de las
imágenes; Ajustes queda entero plegado, con Perfil y Personalización aparte.
Los apartados llevan `id` (`idApartado()` en ui.js: «ap-entrenamiento-y-
series»), que es lo que señala la guía.

Ciclos: la ficha los parte en tres bloques («¿Qué mejoras cada sesión?»,
«¿Cuándo se acaba el ciclo?» con casilla por condición, «¿Por dónde empieza el
siguiente?»). Nuevo modo de reinicio `rm-ciclo` (al % del mejor 1RM logrado en
ese ciclo, `mejorRMDelCiclo()` en calculos.js), que es lo que hace Bilbo de
verdad; las sesiones son un tope, no la meta. `ciclo.generador.inicialEsfuerzo`
y `.incrementoEsfuerzo` permiten que suban peso y repeticiones a la vez. Los
textos dejan de dar órdenes («objetivo X», no «llega a X»). Cortar un ciclo y
quitar una serie se deshacen desde el aviso.

Medidas: `ej.medidas` (lista ordenada; la primera manda) y `serie.extras`
(por nombre de medida); `medidasDe()` y `extraDeSerie()` en esquema.js leen
también el formato viejo (`esfuerzo` + `esfuerzoExtra`). El tiempo se escribe
en tres huecos (h/min/s, `campoTiempo()` en sesion.js): el teclado del móvil
no tiene dos puntos.

Buscar en la pestaña Ejercicios encuentra también los del catálogo que aún no
tienes, con «+ Añadir» (`tarjetaCatalogo`). Drop set: una sola pregunta («de
dónde salen los pesos»: ultima / auto / mano / fijos) y se expone
`plan.tramoInicio` (el % del 1RM por el que arranca). Glosario: `perfil.glosario`
= siempre | primera | ninguno (por defecto siempre; avanzado = ninguno), y el
propio cartel lleva «No me pongas más «?»». Sesión: fuera el botón grande de
«Siguiente ejercicio» (quedan las flechas, ahora `.boton-paso`), la línea de
vista solo al final, y el cartel de «¿cómo quieres verlo?» se puede quitar
(`perfil.preguntarVista`). Volumen: el mínimo de 10 series baja a 6 en los
músculos que entrenas al fallo o con bajadas (`durezaSemanal()`,
`serieDura()`), que era la queja de «no me convence lo de las 10 series».

Tutorial: tres guías (`GUIAS`: bienvenida / ejercicios / rutinas), la de
bienvenida en orden lógico (lo que ya viene hecho → los ajustes que ahorran
trabajo → ejercicios → entrenar → cuerpo → historial → aprender), y el
entrenamiento de prueba va casilla a casilla incluido «+ Añadir ejercicio».
El cuestionario de bienvenida ahora cambia cosas de verdad (crea la sede, fija
`perfil.glosario`, la recámara si eres novato y la rutina recomendada) y al
acabar dice qué ha cambiado.

Cardio: cronómetro (`abrirCronometro`) además de los intervalos, en cualquier
ejercicio medido en tiempo; intervalos propios (`perfil.hiitPropios`); quince
tipos de cardio más en el catálogo; ni técnicas de intensidad ni programas en
cardio. Google: el pase se renueva a los quince minutos de margen, con
`pedirToken({ forzar: true })` (antes no renovaba nada porque el token seguía
«vigente»), como mucho cada diez minutos, nunca mientras escribes, y avisando
antes: era el «parpadeo de la pantalla de Google» a mitad de entrenamiento.

Estiramientos: `estiramiento.asistencias` (chips, varias a la vez) y
`estiramiento.cm`, para medir por la mano y por centímetros en la misma serie.
Al montar una rutina, `avisoChoques()` señala los días seguidos que comparten
músculo principal. Un ejercicio nuevo arranca en doble progresión, no en ciclo.

## Rondas 0.24.0 a 0.24.2 (23-09-2026): la regla de la serie, reestructurada

Dan lo dijo claro: «todo son ciclos». La regla de una serie son cuatro
opciones (`REGLAS` en ejercicios.js): **un ciclo**, **máximo trabajo**,
**calentamiento** (que sube al principio y no progresa) y **solo apuntar**.
Dentro de «un ciclo» están todos los prehechos juntos (`prehechosPara()`:
doble progresión, Bilbo, lineal, sube cada semana, 5×5, 5/3/1, HST, más
repeticiones, más tiempo, a mi manera), que por debajo siguen siendo
`progresion.tipo` 'carga' | 'bilbo' | 'programa'. Debajo, los bloques:
1 · qué mejoras cada sesión (una fila por medida del ejercicio, incluidas
distancia y tiempo, con `generador.extras`), 2 · cómo es la serie (las
técnicas, drop set incluido, ahora **dentro** del ciclo: un drop set es una
forma de hacer la serie, no una progresión), 3 · cuándo se acaba el ciclo y
4 · por dónde empieza el siguiente.

Corte: cada condición es un botón que se queda marcado (`.boton-marca`, no
casillas: él las quiere así en toda la app) y `corte.cuantas` dice con
cuántas hace falta (1, 2… o 'todas'); el tope de sesiones va aparte y siempre
manda. Reinicio: modo `reps` («al peso con el que harías X repeticiones»),
que usa `pesoParaReps()` en formula1rm.js, una bisección sobre `estimar1RM`.

Serie en el entreno: una línea, columnas de 62px mínimo, nombre centrado
encima y `align-items: start` con alturas fijas para `.et` y `small`, que es
lo que estaba descuadrando las casillas. Fuera el número de cada bajada.

Otros: partir un ejercicio en dos variantes (`partirEnVariante`, con fecha
desde la que se lleva el historial), el cronómetro sale si el ejercicio mide
tiempo aunque no sea su medida principal (`mideTiempo`), `extraDeSerie` solo
respalda el formato viejo para la distancia, el buscador busca solo por
nombre, y la ventana de Google **ya no se abre sola nunca**: sale un cartel
con botón «Renovar» a los quince minutos, porque el navegador bloquea la
ventana si no viene de un toque.

Pendientes y encargos: `docs/pendientes.md` (lo que está hablado y sin
hacer) y `docs/encargo-para-design.md` (temas, silueta y ahora los dibujos de
técnica de todos los ejercicios).

## Ronda 0.25.0 (25-09-2026): prehechos a su gusto

Prehechos (`prehechosPara()`), en este orden: Personalizar (preset
'personalizado', en blanco), «Rango de hipertrofia (músculo) · recomendado»
(tipo 'carga', 6-10 reps; 10-15 si `perfil.cuestionario.experiencia` es
'novato'), «Bilbo / incremento de peso lineal (fuerza)» (absorbe lineal y
«sube cada semana», que ya no se ofrecen aunque siguen en PRESETS_CICLO para
lo guardado), 5×5, 5/3/1, HST, más repeticiones, más tiempo. Topes de 20
sesiones (`DIAS_CICLO_POR_DEFECTO`). `inicialDelPrograma()` calcula el primer
peso con la fórmula: 5/3/1 = 90 % del 1RM, HST = 15RM, 5×5 = peso para 5 con 3
en recámara. 5/3/1 lleva `prog.porSemana`. Personalizar admite
`generador.fases` ([{ reps, sesiones }], `faseDelDia()`), que manda sobre el
objetivo del día. Los programas y los ciclos cuentan **sesiones del
ejercicio**, no semanas: Dan preguntó cómo sabe la app en qué semana va.

Ficha: bloques plegados con resumen (`bloque()` en ejercicios.js, recuerda
los abiertos al repintar), `p.sinMejora` deja todo sin marcar con aviso rojo
y bloquea «Listo», las técnicas son chips (tecnicas.js ya no usa `<select>`:
el del móvil sacaba una barra «Anterior/Siguiente»). Ajustes tiene el
apartado «Intervalos (HIIT)».

## Ronda 0.26.0 (26-09-2026): «?» en vez de texto

Regla de Dan: en el ciclo, como mucho una línea visible por cosa además del
«?» y del resumen. `ayuda(titulo, texto, { lista })` en ui.js es un «?» que
sale siempre (no depende de `perfil.glosario`). Las opciones (reglas,
reinicio, bajadas) van en `opciones(…, { compacto: true })` y su explicación
en el «?»; `bloque()` pone el «?» en el título si es lo primero del contenido.
Fuera «Más repeticiones»; hipertrofia siempre 6-10. `describirCiclo(prog,
unidad, nombreEsfuerzo)` cuenta lo que sube de verdad (0 kg y una repetición =
«sube 1 repetición cada sesión»). `planPorDefecto()` en series.js: objetivo
«fuerza» → Bilbo; si no, hipertrofia 6-10; sin peso → solo apuntar. Se usa
al crear ejercicio a mano, al añadirlo del catálogo y al entrar en un
entrenamiento un ejercicio sin reglas; Bilbo sin 1RM monta el ciclo en la
segunda sesión (la primera: «haz todas las que puedas»).

## Ronda 0.27.0 (26-09-2026): tu 1RM si lo sabes

`ej.rmManual`: el 1RM que pones en la ficha (campo `campo1RM()`, en la
fórmula del 1RM y, mientras el ejercicio no tenga series, en la propia
regla). `rmDeReferencia` y el objetivo de Bilbo lo usan solo si no hay
ninguna serie; cambiarlo recalcula un ciclo que aún no ha empezado. Sin él,
la primera sesión dice «pon un peso con el que hagas de 5 a 15 y haz todas
las que puedas». Máximo trabajo tiene suelo del 30 % del 1RM
(`SUELO_MAXIMO_TRABAJO`): por debajo no hay estudios de que se gane músculo
igual.

## Ronda 0.28.0 (27-09-2026): cómo cuenta un drop set

`perfil.cuentaDropSet`: 'ozaki' (por defecto, 1 + 0,5 por tramo de más) o
'x-1' (tramos menos uno). `seriesDeTramos()` en recuperacion.js; se elige en
Ajustes → Entrenamiento y series y en Aprender. Máximo trabajo ya ajusta una
parábola (U invertida) a sus series y va a la cima; el suelo solo actúa si la
cima cae por debajo del 30 %. Los apartados de Ajustes y Aprender recuerdan
si estaban abiertos (`apartadoPlegable` en ui.js).

## Rondas 0.29.0 y 0.30.0 (27-09-2026): la lista larga de Dan

- Drop set por defecto X−1 (Fink 2018), Ozaki como opción.
- Sin `<select>` en toda la app: `selector()` en ui.js (botones que se quedan
  marcados; con muchas opciones, un botón que abre la lista). `campo()` solo
  es `<label>` si envuelve una casilla de texto.
- `plegable()` y `apartadoPlegable()` recuerdan lo abierto; `abrirAlLlegar()`
  + `llevarAlDestino()` abren una explicación desde otra pantalla.
- Historial: un día terminado se abre en resumen (`resumenDelDia` en
  sesion.js); «Editar» lo pasa al set `editando`. Buscador y filtros.
- Cuerpo: mapa con tres modos (recuperación, semana, dos meses), objetivos de
  series por músculo (`perfil.objetivoSeries`), colores `claseSeries()`.
  Ritmo de recuperación automático (`factorAutomatico`, sale de «¿Cómo
  llegas?»; cada sensación guarda el `factor` de ese día); a mano sigue en
  `perfil.recuperacion.factores`.
- Ficha: vistas Progreso / Ficha completa / Paso a paso; borrador nuevo a
  medias (`borradorNuevo`); bloques abiertos por ejercicio. Unidades por
  ejercicio (`ej.unidades`, `unidadMedida()`).
- Inicio de ciclo: `prog.inicio` ({modo: porcentaje | reps | mismo | prueba})
  y reinicio 'prueba' (`ciclo.pendientePrueba`). `prepararCiclo()` fija el
  peso del primer día al crear la serie; `esperaPrueba()` hace que la
  sugerencia pida la prueba. «% del último valor» queda solo para datos viejos.
- Progreso: todo el historial con tendencia del 1RM (mínimos cuadrados, kg/mes)
  o por ciclos.

## Ronda 0.31.0 (28-09-2026): la sincronización ya no pisa lo del móvil

Fallo grave que vio Dan: con cambios sin subir en el móvil (permiso de Google
caducado) y el ordenador subiendo antes, ganaba Drive y lo del móvil solo
quedaba en `entrenamiento-conflicto-*.json`. Ahora `fusion.js` hace una
fusión a tres bandas contra `meta.base` (la última versión compartida, que se
guarda al subir y al bajar): lo cambiado en un solo lado se queda; si cambió
en los dos, manda este dispositivo y la versión de Drive va a una copia. Los
objetos (perfil, factores de recuperación…) se funden por dentro. Ajustes →
Cuenta → «Recuperar algo de una copia guardada aparte» junta una copia con lo
de ahora, eligiendo quién manda.

## Ronda 0.32.0 (28-09-2026): notas de la 0.30

Tu 1RM en la ficha es una pregunta (Sí, ahora con una prueba / a mano / el
primer día); la prueba ahora calcula con `estimar1RM` al momento. En el
entrenamiento, una serie que espera prueba sale como tarjeta con «No, lo meto
a mano» (`ponerRMaMano`, rehace la serie). Paso a paso: pesos de la máquina
en su propio paso, «¿Cuántas series?» y si son iguales (`igualesFicha`,
`copiarPrimeraSerie`). Tipo de peso plegado una vez elegido
(`cambiandoCarga`). Las pestañas Ejercicios e Historial recuerdan su última
pantalla (`entreno-ultima-por-pestana`). Resumen al terminar rehecho (cifras,
récords, tabla, consejos plegados, cambios con botones). Cuerpo: modos en tres
columnas, tablas en vez de frases, «Qué entrenar» colorea todos los músculos.
Hoy: «Más info» es un botón que abre un cartel. «Distancia/Altura».

## Ronda 0.33.0 (28-09-2026): una sola lista de lo que se apunta

Cambio aislado a propósito (Dan: «si no, volvemos»; la 0.32.0 tiene la
etiqueta `v0.32.0` en Git). «¿Con qué peso se hace?» y «¿Qué apuntas?» son
una sola lista (`APUNTABLES`: peso, distancia/altura, repeticiones, tiempo,
distancia); si hay peso, «¿Qué peso?» pregunta el tipo. El modelo de datos
no cambia (`carga.tipo` + `medidas`). Para volver: `git revert` del commit de
esta ronda, o volver a publicar desde `v0.32.0` subiendo la versión.

## Ronda 0.33.2 (28-09-2026): fotos del móvil

Bajadas del drop set con `saltoAjustado()` (la última no baja del 30 % del
peso de partida, en múltiplos de 1,25 kg). Técnicas en su propia fila en la
cabecera de la serie. Flecha de volver arriba solo al deslizar hacia arriba,
dos segundos. Consejos: fuera de Cuerpo; `avisosDeHoy()` en inicio.js (dos
como mucho, `pista` con clave por semana). Barra de recuperación fina.

## Ronda 0.34.0 (29-09-2026): notas de la 0.33

- Google: sin avisos de «caduca en X min»; `renovarAlTocar()` renueva al
  tocar Empezar o Terminar. Sin servidor propio no se puede más (el pase dura
  una hora). Indicador tranquilo: «En el móvil · toca para subir».
- Imágenes sin conexión: almacén `entreno-imagenes` que no se borra al
  actualizar, primero la copia; `guardarImagenesParaSinConexion()` en app.js.
- Copias aparte: un solo «Juntar» (manda la copia) y se marcan
  `juntada: 'si'` en Drive (`drive.marcar`), o «Ya está: quitar».
- Resumen al terminar: compara 1RM con 1RM (trabajo solo si no hay 1RM, sin
  color); cambios agrupados por tipo con botones.
- Mapa: tokens `--mapa-*`; en «Qué entrenar», azul (te pasas) y morado (te
  pasas mucho). Tablas en cebra.
- Prehechos por grupos (Hipertrofia, Fuerza, Aguante). `planesPorDefecto()`:
  con «fuerza», Bilbo + 3×5 (`progresion.series` en el 5×5).
- Gemelo y sóleo por separado (capas propias en dibujar_capas_extra.py).
- Catálogo de la lista general por grupos plegados. Hasta 20 series en el
  paso a paso; «Ajustes finos» como último paso. Tu peso desde Hoy.

## Rondas 0.34.1-0.35.0 (1-10-2026)

- Sin tope del 1RM ni «récords sospechosos»: Dan lo rechazó (si mejoras mucho,
  la app no se mete). Se quedan: `conMargen()` (un ciclo empieza como mucho
  en el peso de 2 × el mínimo de repeticiones, 30 si el mínimo es 15; es el
  «indicador universal» de Bilbo) y que el día 1 nunca agote el ciclo.
- Renovador de Google en Cloudflare listo (`herramientas/cloudflare/`,
  `docs/cloudflare.md`, `CONFIG.urlRenovador` vacío hasta que Dan lo cree).
- Las capas de wger tenían opacidad 0,52: se pusieron a 1 (todas iguales).
  Almacén de imágenes `entreno-imagenes-2`: subir el número si cambian.
- Resumen al terminar: «Frente a la última vez» con insignias (más fuerte, más
  aguante…), sin consejos; cambios «Toca los cambios de hoy que quieras
  hacer permanentes» con botones cortos.
- Tipo de serie con explicación; «Ciclo» en vez de «Bilbo»; si el ejercicio
  no tiene ciclo, `elegirCiclo()` pregunta.
- Buscadores: botón «Filtros» a la derecha, orden alfabético por defecto (o
  por grupo o músculo). Bajadas en rejilla con la cabecera alineada.
- Navegación entre ejercicios también abajo. Series sin tope.

PENDIENTE: nombre e icono con Design («luego ya decoramos»); publicar la app
en la consola de Google (es cosa suya); repasar las descripciones de las
progresiones contrastándolas con las fuentes, que él pidió y solo está hecho
lo de Bilbo.

## Ronda 0.44.0 (15-10-2026): rutinas por día y «¿Voy hoy?»

Esquema v13. Editor de rutinas rehecho (`filaEjercicio`, `detalleEjercicio`,
`anadirRapido` en rutinas.js): foto y resumen (`resumenPlanes`/`textoPlan`
en series.js), series del día marcables y «añadir series» rápido. Las que
se añaden «solo en esta rutina» llevan `plan.soloRutina` y no salen en la
ficha del ejercicio ni al entrenar sin rutina (`planesDeItem`). «¿Voy hoy?»
(`vistas/voy-hoy.js`): solo suma cansancio; la pereza es «sin ganas con el
cuerpo bien»; sin pulso. Su árbol original v5 está en la carpeta «Test y
árboles de decisión HTML», al lado del proyecto. `imagenDeEjercicio(ej)`
usa `ej.fotoDe` en las variantes partidas.

## Ronda 0.45.0 (16-10-2026): consejos, peso y superseries

Esquema v14. Consejos de la lista v044 en recomendaciones.js
(`progresoPorEjercicio` diagnostica por qué baja o se estanca; `descansos`
usa `serie.hechaA`; `tecnicasDeMas`, `calentamiento`, `dolor` con la lista
`DOLOR`, `pesoSinActualizar`, `llegasCansado`). Fuera los consejos 20 y 30
(Dan). Récord al momento en el entreno (`avisarRecord` en sesion.js, a los
2 s de escribir las repeticiones). Peso con fecha (`peso.js`, tarjeta en
Cuerpo). Superserie: `item.superserie`; tras una serie del primero no hay
descanso y se avisa del segundo. Las preguntas a Dan, siempre con la
herramienta de test (AskUserQuestion), no en lista de texto.

## Ronda 0.45.1 (16-10-2026): capas del cuerpo repasadas

Todas las capas propias de `herramientas/dibujar_capas_extra.py` se
redibujaron sobre el dibujo ampliado (pecho bajo la clavícula, por el
esternón y hasta la línea del hombro; aductores sin meterse entre las
piernas; abdomen, antebrazos, tibial, abductores y sóleo ajustados) e
isquios pasa a capa propia (wger solo pintaba el bíceps femoral). Para
repasar una capa: renderizar el SVG del cuerpo ampliado con rejilla y las
capas encima (Chrome sin ventana) y trazar sobre las líneas que se ven.
Almacén de imágenes `entreno-imagenes-7`, el mismo nombre en `sw.js` y en
`app.js` (antes app.js usaba otro y el service worker lo borraba).

## Ronda 0.46.0 (16-10-2026): meter una rutina sin sufrir

Esquema v15. Dan va a meter su rutina nueva de fuerza (cuatro días, series
máxima + 4 × 4 con 2 en recámara, Bilbo + normales, drop set en la última).
Lo que cambió para que eso sea fácil:
- `web/js/rapidas.js`: las «formas» de serie (normales, fuerza con 2 en
  recámara, drop set en la última, Bilbo, serie máxima, calentamiento y los
  prehechos del usuario) y `crearPlanesRapidos()`, que usan el editor de
  rutinas y la rutina pegada.
- Editor de rutinas: las series del día son una lista con ✕ (`quitarDelDia`:
  las del ejercicio solo se desmarcan; las «solo aquí» sin otro día se
  borran) y «+ Añadir series» abre un cartel con un toque por cosa (forma,
  cuántas con − y +, rango de repeticiones o tiempo en chips). Un ejercicio
  de la lista general entra en la rutina **sin series** (`nuevo.series = []`);
  las primeras que se le añaden son las suyas y las demás, «solo aquí».
- `web/js/rutina-texto.js`: «Pegar una rutina escrita»: líneas
  «Ejercicio: 1 × 1-2 máxima + 4 × 4 fuerza» o una tabla con sesión,
  ejercicio, series, tipo y cómo (la que escriben las IA); entiende Bilbo,
  máxima, fuerza, drop, calentamiento, min/s, opcional, superserie y «N en
  recámara». Cuadra nombres con los tuyos y el catálogo por palabras
  (`parecidoDeNombres`); el resto se crean en blanco. Vista previa antes de
  crear. Su tabla real (borrador 10) entra entera sin avisos.
- Doble progresión con `recamaraMin` (sube solo si dejaste esas en recámara)
  y el salto al disco disponible. Prehecho «De 3 a 5 con 2 en recámara ·
  fuerza»; Bilbo pasa al grupo Hipertrofia (series de 15-30 cerca del fallo).
- Prehechos míos: `perfil.prehechos`, «Guardar esta regla como prehecho mío»
  en la ficha (grupo «Míos»), se quitan en Ajustes.
- Redondeo: `perfil.redondeoKg` (Ajustes) y `ej.redondeoKg` (Ajustes finos);
  `fijarRedondeo()` en calculos.js lo recibe desde `estado.emitir`.
- Hoy: «¿Voy hoy?» dentro de la tarjeta Recuperación, una pregunta cada vez
  con barra de progreso; últimos entrenamientos en breve (fecha y día) con
  «Con detalle» recordado en localStorage.

## Ronda 0.46.1 (16-10-2026): su rutina como prehecha

«Fuerza sin máquinas: cuatro días» en `plantillas.js`, escrita en el formato
de texto (`deTexto()`; `anadirPlantilla` usa `crearRutinaDesdeTexto` si la
plantilla trae `texto`): así cada día lleva sus propias series del mismo
ejercicio. Las notas entre paréntesis de cada línea van a `item.nota` (y la
columna «cómo» de una tabla también). «Gemelo de pie con barra» en el
catálogo con la foto de la elevación de gemelos. El redondeo es un número
libre (0,25 con microdiscos), 2,5 por defecto.

## Ronda 0.47.0 (16-10-2026): identidad visual

Dan pidió «hacerla más bonita, como un diseñador con rienda suelta». Hecho
en CSS, sin Design: papel cálido de fondo en claro y azul noche en oscuro,
acento azul cobalto (no se confunde con el verde, ámbar y rojo de los
estados), tarjetas sin borde con sombra suave, botones píldora con un poco
de relieve, campos con fondo suave y anillo de foco, barra superior y
navegación translúcidas con desenfoque, iconos de trazo propios
(`web/js/iconos.js`, antes emojis) con la pestaña activa en una píldora, la
marca con su icono, carteles como hoja que sube desde abajo en el móvil
(centrados en pantalla grande), números de las series más grandes y
tabulares. Token nuevo `--acento-fuerte` y `--sombra-alta`. Los temas de
fantasía (Fallout, pixel art…) siguen pendientes para Design. El service
worker tenía sin listar `peso.js`, `voy-hoy.js`, `rapidas.js`,
`rutina-texto.js` e `iconos.js` (sin conexión habrían fallado): ya están.

## Ronda 0.47.1 (16-10-2026): fuente y presentación

Fuente Manrope (OFL, variable, `web/fuentes/Manrope.ttf`, 165 KB, en el
service worker; Dan autorizó la descarga). Presentación al abrir
(`#presentacion` en index.html, CSS al final de estilo.css): la pesa entra a
saltos desde la izquierda aplastándose al caer (origen de transformación
abajo, por eso al encoger se sube 24 px), la caja del logo se cierra sobre
ella y aparece el nombre; dura 1,85 s, un toque la quita y con «reducir
movimiento» solo hay un fundido. Pidió «rollo Pixar, como la lámpara».

## Ronda 0.48.0 (16-10-2026): su primer día real

Esquema v16. Lo que vio Dan en el gimnasio y cómo quedó:
- La rutina «entraba sin progresión»: una serie de doble progresión sin
  historial no proponía peso. Ahora `sugerenciaSerie` (carga) sin historial
  calcula el peso con el 1RM (`pesoParaReps(rm, máximo del rango,
  recamaraMin)`) y, sin 1RM, la **primera serie del día es la prueba**
  (tarjeta como la de Bilbo, una sola vez); las demás dicen «espera a la
  prueba» y, al apuntarla (`onchange` del peso o las repeticiones,
  `rellenarDesdePrueba` en sesion.js), cogen su peso del 1RM de hoy
  (`rmDeHoy`: mejor serie hecha arriba, si no el historial).
- El descanso arranca solo cuando están el peso y las repeticiones
  (`serieCompleta`), en el orden que sea.
- Notificación del descanso (`descanso.js`: `activarNotificaciones`,
  `notificar` por `showNotification` del service worker con `tag:
  'descanso'`, actualizada cada 15 s en silencio y con vibración al acabar;
  `notificationclick` en sw.js vuelve a la app). Se activa en Ajustes →
  Descansos o con la campana de la barra; requiere un toque (permiso).
- Botones del entreno de uno en uno: abajo, «Siguiente ejercicio › nombre»
  grande (o «Terminar» en el último); «Terminar entrenamiento» pasa a
  secundario mientras queden ejercicios.
- Colores: el azul chocaba con el verde. Acento **tinta** (negro en claro,
  blanco en oscuro); verde, ámbar y rojo solo para estados y cuerpo.
- Presentación: el nombre sale debajo de la caja y después de que la pesa
  entre (2,3 s en total).
- Catálogo: «Elevación de piernas colgado» (por defecto, piernas estiradas,
  muñeco propio), «Elevación de rodillas colgado» (muñeco) y «Elevación de
  piernas en el suelo» (foto de Everkinetic); el nombre viejo «Elevaciones
  de piernas» conserva su foto por alias. Fracciones del peso corporal:
  piernas 0,32 (Winter 2009), curl nórdico 0,65 (estimación);
  `FRACCION_CORPORAL_POR_NOMBRE` y migración v16 para los ya creados.
- 0.48.1: la recámara de una serie nueva sale de la regla (`recamaraMin`, 2
  en fuerza) antes que del ejercicio o de Ajustes; la barra del descanso
  vuelve a caber en una línea (`.boton.enlace` tenía un `min-width` de 14em
  que la rompía); tras la prueba, la serie dice el 1RM que ha salido. Las
  gráficas siguen con su paleta propia (azul, naranja, verde, ámbar): datos,
  no interfaz.

## Ronda 0.49.0 (17-10-2026): la programación, por fin sencilla

Esquema v17. Dan: «la programación me da más problemas que el papel». Hecho:
- **Asistente de series** (`vistas/configurar-series.js`, `abrirAsistenteSeries`):
  una pregunta cada vez (qué serie es → qué mejoras → cómo te lleva la app →
  rango o valor → recámara, cuántas, cómo son y dónde, ya contestadas). Lo
  contestado queda en una línea con «Cambiar». Se usa en la rutina y en la
  ficha («+ Añadir series»). Formas y planes en `rapidas.js`
  (`crearPlanesRapidos`, `completarForma`, `textoForma`); los modos son
  doble progresión, sube al completarlas (reps fijas), **peso según tu 1RM**
  (`progresion.porRM`: fijas reps o %; el peso sale del mejor 1RM de 8
  semanas, `rmReciente`, y el objetivo son las reps que superan el 1RM de la
  última vez), un poco más cada vez, solo apuntar y los prehechos propios.
  Series **ascendentes** (pirámide: reps del máximo al mínimo, peso sube).
- Ficha: cada serie en una línea (`lineaPlan`, `nombreRegla` en series.js)
  con «Ajustar» (abre el editor de siempre) y ✕ con «Deshacer». Los tres
  botones de vista, en rejilla fija. «Deshacer los cambios» en ficha y rutina
  (foto al entrar: `fotosFicha`, `fotoRutina`).
- Rutina: quitar una serie del día ya no borra nada (queda en «Series de
  este ejercicio que hoy no hace este día»).
- Entreno: letrero «Prueba de 1RM» en la serie de prueba (`esPrueba`);
  «espera a la prueba» aparece y desaparece con ella (`pruebasVistas`);
  `pesoDePlan` (calculos.js) pone el peso de cualquier serie desde un 1RM.
- Prehecha «Fuerza sin máquinas» versión 2 (curl femoral sentado, cardio de
  calentamiento al empezar los días de pierna, pautas de calentamiento);
  `plantillaNueva` / `actualizarDesdePlantilla` y el aviso «Actualizar mi
  rutina» en Hoy y en el editor (no toca los entrenamientos).
- «Drop set» pasa a **serie descendente** en todos los textos (la clave
  interna sigue siendo 'drop-set').
- Estética (`docs/guia-de-estilo.md`, nueva): iconos de trazo en toda la app
  (papelera, bocadillo, ojo, reloj, cerrar, bombilla…); los desplegables son
  botoncitos redondos con «+»/«−»; sin cortes con guion; avisos del descanso
  con una pregunta clara al entrenar (`preguntaAvisos`) y sin campana;
  vibración más larga; presentación con la caja más lenta, sonidos de rebote
  sintetizados (solo suenan si el navegador lo deja) y la pesa nítida al
  final (`.pesa.quieta`); oblicuos como capa propia simétrica; fuera el pulso
  de las fuentes de «¿Voy hoy?».
- GIF: las animaciones grises con músculos en rojo (peso muerto sumo,
  prensa, tríceps sobre la cabeza) son de FitnessProgramer, subidas a wger
  por terceros; sus condiciones prohíben copiarlas. No se añaden más.
- 0.49.1-0.49.2: página oculta `#/prueba-botones` (`vistas/prueba-botones.js`)
  con cuatro formas de ordenar los botones de abajo del entreno, para que Dan
  elija. Borrador de correo a FitnessProgramer pidiendo permiso (en Gmail de
  Dan, lo envía él). Animaciones libres provisionales: `herramientas/
  animar_imagenes.py` junta las dos posturas de Everkinetic y wger en un
  WebP animado (`web/imagenes/ejercicios/anim/`, 62 ejercicios); creditos
  guarda la estática en `estatica` y marca `animada`. El encargo de dibujos
  a Design pide el estilo de la guía de Ángel7Real (figura gris, músculo en
  rojo) con dibujos propios.

## Ronda 0.50.0 (17-10-2026): entreno nuevo, asistente con su árbol y guía de estilo

- **Asistente de series** con el árbol de Dan: primero «¿La app te lleva el
  progreso?». No → qué serie es (trabajo, calentamiento, máxima) y objetivo
  orientativo. Sí → qué mejoras (peso, repeticiones, tiempo, distancia) →
  cómo (doble progresión, sube al completarlas, según tu 1RM, **por ciclos**
  con los prehechos Bilbo, lineal, semanal, 5×5, 5/3/1, HST, más reps, más
  tiempo o «a mi manera», o un prehecho tuyo) → rango → recámara, cuántas,
  cómo son (iguales, descendente, ascendentes, **miorrepeticiones** o
  **rest-pause** en la última) y dónde. `CICLOS_ASISTENTE` en rapidas.js.
  También en el entreno: «+ Series nuevas…» junto a «+ Serie»
  (`asistenteEnEntreno` en sesion.js; crea las series en el ejercicio o solo
  para la rutina y las mete en el entreno de hoy).
- **Pantalla de entreno** (lo eligió Dan con `#/prueba-botones`): en el móvil
  se desliza la tarjeta para cambiar de ejercicio (`deslizable`), puntitos
  arriba y una pista que se cierra; barra fija abajo con «+ Añadir
  ejercicio» y «⋯» a la misma altura y «Terminar entrenamiento» a todo el
  ancho cuando toca (último ejercicio, todo hecho o viendo todos). En el
  ordenador, barra fija con ‹, «Siguiente › nombre» y «⋯». «⋯» abre «Más
  opciones» (ver todos/uno a uno, cómo verlo, comentario, terminar,
  cancelar), con iconos alineados. Foto grande del ejercicio arriba; al
  tocarla se abren sus estadísticas en un cartel (`verProgreso`). Títulos de
  los carteles, centrados. Sin prueba de 1RM en ejercicios con tu peso.
- **Presentación**: la pesa entra ya a su tamaño (nítida) y la caja la
  atrapa. Variantes «cae» (del cielo, se apoya en la esquina derecha «\»,
  bote y cae a plano) y «derecha» (entra recta, choca y se asienta); se
  eligen en `#/prueba-presentacion` (localStorage `entreno-presentacion`).
  El sonido no suena: el navegador no deja sonar nada antes de tocar la app.
  Iconos de la app (y el color del arranque del móvil) en tinta y blanco.
- **Guía de estilo** v2 (`docs/guia-de-estilo.md`) con paleta nombrada en
  claro y oscuro, tipos, espacios, radios, componentes, iconos, movimiento y
  tono; y **guía viva** en `#/guia-estilo` (`vistas/guia-estilo.js`), que lee
  los colores de las variables CSS.
- Equilibrio sin «Ver por» ni «Periodo» y «Otro» sin puntos; sitios sin
  emojis; logo de la bienvenida con el icono; oblicuos más separados.
- **Animaciones**: `animar_imagenes.py` encaja las dos posturas por abajo
  (`ancla`: lo que no se mueve) y recorta sobre blanco; `FORZADOS` toma de
  Everkinetic dominadas, negativas (empiezan arriba, `invertir`), fondos,
  prensa, peso muerto, tríceps sobre la cabeza, etc. Fuera las tres de
  FitnessProgramer (borradas del repositorio). 78 animadas. Almacén de
  imágenes `entreno-imagenes-8`.
- Idea de Dan para Design: tema por defecto «Cartoon» (estos dibujos de
  línea, también el muñeco del cuerpo con los músculos) y tema «Anatómico»
  (lo de ahora con músculos en rojo).

## Ronda 0.51.0 (19-10-2026): su primer entreno de verdad con la 0.50

Esquema v18 (todo opcional). Lo que vio Dan en el gimnasio y cómo quedó:
- **Un solo 1RM por ejercicio** (`rmDelEjercicio` en calculos.js): base =
  mejor serie de 8 semanas (o de siempre, o el puesto a mano si nunca lo
  has hecho); manda una serie de hoy si da más (o cualquiera de hoy si la
  base era a mano, salvo que lo pongas a mano después: `rmManualEn`). Sale
  en la cabecera de la tarjeta («Tu 1RM: 134 kg · sale de…» con «?»); el
  % de cada serie usa el de las series de arriba (`antesDe`), así no cambia
  al apuntar las de abajo. Fuera el «1RM X · primera vez» de cada fila.
- No cuentan para el 1RM (`valeParaRM`): calentamientos, tramos y series
  con más de 5 en recámara. La calibración personal ignora el entreno en
  curso (si no, el 1RM de cada serie bailaba al teclear).
- Pesos que pone la app (`serie.cargaAuto`): se ajustan solos si el 1RM de
  hoy cambia (`reajustarDebajo`, al salir de una casilla y al pintar); los
  que tocas tú (`cargaAMano`), no. Un ciclo sin montar se monta con el 1RM
  de hoy (`crearSerieDesdePlan(..., { rmHoy })` → `prepararCiclo({ rm })`).
  La prueba de 1RM solo sale si no hay ningún 1RM (ni de antes ni de hoy).
- Textos: «Hoy: 82,5 kg × 4 dejando 2…» en vez de «Primera vez…»; en un
  ciclo nuevo «↑ Objetivo: N reps (las que igualan tu 1RM de X kg)» y la
  marca «✓ objetivo cumplido» (`objetivoDe: 'rm'`); «superado» solo con una
  vez anterior. Calentamiento sin marca, sin recámara y sin comparación;
  una serie pasada a calentamiento suelta su regla (`planIdAntes`). El tipo
  de serie «Libre» se llama como su regla («Doble progresión», «Serie
  máxima»…). Recámara: 0 al fallo, 1 casi, 2-3 cerca, 4+ lejos, y se
  actualiza al escribir.
- **Peso mínimo** (`pesoMinimoDe`): con barra, 20 kg (o `ej.pesoMinimo`, en
  Ajustes finos); `materialDe` lo saca del catálogo si el ejercicio no lo
  guarda. `aPesoDisponible` nunca propone menos.
- **Modo «una serie»**: se ve una sola serie («Serie 2 de 4» y puntitos) y
  se desliza de serie en serie y luego al siguiente ejercicio (`avanzar`,
  `indiceSerie`, `sesion.vista.serie`). Fuera «aparece al apuntar esta».
- Móvil: el entreno sin las pestañas de abajo (`body.entreno-a-pantalla`;
  «⋯ → Ir a la app»); la flecha de volver arriba va encima de la barra
  (`--alto-barra-entreno`, con ResizeObserver). Sin zoom en la página
  (viewport); el mapa del cuerpo se abre grande al tocarlo.
- Ejercicio sin series: nota clara, «+ Serie suelta» y «Programar series…»
  (antes «+ Serie» y «+ Series nuevas…»). Casillas vacías con lo de la
  última vez en gris.
- «Cómo vas» enseña gráfica desde el primer día (1RM de cada serie).
- Rutina prehecha «Fuerza sin máquinas» versión 3: los calentamientos van
  como series (`calentamiento 1 × 8 al 50 %`, `con la barra` = 0 %; el
  parser lee el %, `progresion.porRM` pct en el plan de calentamiento).
  «Actualizar mi rutina» reutiliza las series iguales de antes
  (`reutilizarPlanes`, por firma): no se pierde «la última vez» ni el ciclo.
- Animaciones: el lienzo abarca las dos posturas (antes se salían y se
  cortaban); sentadilla y peso muerto, solo la postura completa (en el
  original de Everkinetic la otra viene cortada). Almacén de imágenes
  `entreno-imagenes-9`.
- 0.51.1: «Desliza para terminar» en el móvil (lo eligió Dan entre cuatro
  opciones): `deslizarParaTerminar()` en sesion.js; un toque solo da la
  pista, con el teclado Intro termina.

## Ronda 0.52.0 (19-10-2026): Diario, fase A

Encargo «Diario y test» (el original, con su plan, está en `datos-privados/`,
fuera de Git: nada personal en el código). Esquema v19: `diario[]` (una
entrada por día con `id` = `fecha` = el día en que te levantas; horas
«HH:MM») y `perfil.necesidadSuenoH` (8,5). `fusion.js` funde `diario` como
las demás colecciones. Pestaña nueva «Diario» (siete pestañas, más
estrechas): peso (peso.js, el mismo de Cuerpo), sueño (luz, levantarse,
latencia, despierto, remoloneo → en cama, sueño real y eficiencia, en
`diario.js`), sensación 1-5 con «?» («es un dato, no un criterio»), alcohol,
último café, pulso nocturno y siesta; tabla de 14 días (tocar uno lo edita);
«Tu semana» frente a la anterior (medias, fin de semana frente a laborables,
repeticiones de trabajo en los básicos y su cambio); gráficas de sueño (con
la línea de la necesidad) y de pulso. Tema «Sueño y rendimiento» en la
bibliografía. Pendiente: fase B (PVT de 3 min, Karolinska, Epworth, línea
base, semáforo, enlace con «¿Voy hoy?») y fase C (cama ampliada, adelanto de
fase), tras probar la A.

## Ronda 0.53.0 (19-10-2026): presentación, calentamiento y dibujos

- Presentación en `web/js/presentacion.js`: los sonidos salen de una tabla
  por variante calculada de los fotogramas clave del CSS, se programan con el
  reloj del audio desde lo que lleva la animación y descontando la latencia
  del altavoz (`outputLatency` + `baseLatency`); lo que ya pasó no suena.
  Se repite al volver a la app tras más de 20 min fuera (si el móvil la
  guardaba en segundo plano, abrirla desde el icono no la arrancaba).
- Iconos renombrados a `icono-v2-*.png`: con otra dirección, Chrome nota el
  cambio y actualiza el icono instalado (puede tardar un día o dos; si no,
  quitar y volver a instalar).
- `planesDeItem` respeta el orden del día de la rutina (al actualizar a la
  v3 los calentamientos quedaban al final). Los calentamientos previstos
  (`calentamientoPrevisto`: tipo calentamiento con plan de calentamiento)
  van en una franja de botones «50 kg × 8» encima de la primera serie de
  trabajo; no cuentan en «Serie 2 de 5» ni en los puntitos. «Cambiar pesos»
  los abre como series normales. `sesion.vista.serie` es ahora la posición
  entre las series de trabajo (`trabajoDe`).
- Pasar de serie ya no sube a la foto: se coloca en «Serie N de M».
- «Programar series» sin puntos suspensivos; en el entreno el asistente
  pregunta «¿Estas series nuevas llevan progresión?» y avisa de que las que
  ya tienes siguen igual.
- Dibujos: `animar_imagenes.py` tiene ahora una tabla (`FORZADOS`) con el
  dibujo de Everkinetic elegido a mano para ~85 ejercicios (revisión hoja a
  hoja), con «solo-final»/«solo-inicio» donde el original corta una postura
  (sentadillas, zancadas, peso muerto). Fuera los de wger con aspecto de
  webs comerciales (marcas de agua, músculos en rojo). Los alias copian la
  imagen de su base. `dibujar_munecos.py`: SVG con dos posturas que se
  alternan (SMIL, funciona en `<img>`), segunda postura para 40 muñecos con
  movimiento (yoga y estiramientos se quedan quietos: se aguantan), y 18
  muñecos nuevos (cardio sin imagen, face pull, curl de muñeca, press
  pallof). Almacén de imágenes `entreno-imagenes-10`.
- Pendiente de imágenes: abducción en polea (el dibujo es de la máquina),
  aperturas de pecho, flexiones en pica/pino y elevaciones laterales en polea
  siguen sin animar; el estilo único para todo (tema «Cartoon») sigue
  encargado a Design.

## Ronda 0.54.0 (20-10-2026): sus notas de la 0.53

- Entreno: la foto es el mismo `<img>` al cambiar de serie (`fotosVivas`), la
  pantalla no se mueve y solo entra la serie (`serieEntra`); fuera el
  letrero «Cómo vas» (pista `foto-estadisticas` una vez). «Desliza para
  terminar» en el modo «una serie» solo en la última serie del último
  ejercicio. Calentamientos en columna y con descanso (60 s entre ellos, el
  normal tras el último). «?» en la esquina de la línea de qué toca
  (`porQueHoy`): por qué hoy ese peso y ese objetivo, regla por regla.
- Historial: «Mover a la papelera» y «Estadísticas y cambios» en el resumen
  del día; mantener pulsado ya no saca el menú del navegador
  (`contextmenu` en app.js).
- Flecha de volver arriba: solo en Historial y la lista de Ejercicios, muy
  abajo, en colores invertidos.
- Cuerpo: los «Cómo funciona / Qué es / Cómo se calcula» pasan a un «?» en
  la esquina (`ayudaEsquina` en ui.js); equilibrio sin la frase (pista), con
  el radio en raíz cuadrada (con pocas series ya no es un puntito) y más
  grande. `ampliar()` en ui.js: el mapa, el equilibrio y el dibujo de la
  ficha a pantalla completa; se giran si tumbas el móvil (deviceorientation,
  porque la app va en vertical). Pistas de uso también en el nivel avanzado
  (`PISTAS_DE_USO` en tutorial.js).
- Esquema v20: todas las fórmulas del 1RM a «se ajusta a ti»;
  `ej.pesoMinimoPct` (con `pesoMinimo`, manda el más alto); recámara por
  defecto según la serie (`recamaraPorDefectoDe`: 2 si son 6 o menos).
- Presentación más larga (4,4 s): la pesa entra desde el borde; todo espera
  a «en-marcha» y animación y sonido arrancan juntos (`preparar`); golpe seco
  al caer la caja y sordo al quedar plana. Con «reducir movimiento» del
  sistema (el Windows de Dan lo tiene) solo hay un fundido.
- Instalar: el botón «Instalar» aparece aunque el aviso del navegador llegue
  después de pintar la tarjeta.
- Dibujos: `encajar()` en animar_imagenes.py coloca la segunda postura donde
  más líneas coinciden (adiós al «teletransporte»). Estilo de línea en
  `dibujar_munecos.py` (`figura_linea`, `par()`, `igualar()` sobre el pie, la
  rodilla o la mano): sentadillas, peso muerto, zancadas, rueda, hip thrust,
  dominadas con lastre y asistidas, flexiones con lastre, máquina de glúteo,
  abducción y los dos de prueba. Almacén `entreno-imagenes-11`.


## Ronda 0.55 (20-10-2026): su rutina del borrador 11

- `datos-privados/rutina-dan-borrador-11.md` mandaba (ya sustituido por el 12, ver ronda 0.58). La
  prehecha «Fuerza sin máquinas» va por la versión 4: calentamiento general
  (cardio 15 min los días de pierna, 5 min los de torso), «Movilidad
  dinámica de torso/pierna» (3 min, ejercicios nuevos del catálogo) y
  aproximaciones por básico; básicos pesados con «según tu 1RM» (el parser
  lo convierte en `progresion.porRM` con `semanas: 2`: máxima para 2 con 1 en
  recámara, bajadas para 4-6 con 2), remo pesado 3 × 4-5. Calentamiento «al
  50 % del trabajo» (`porRM.fija: 'pctTrabajo'`): sale del peso de la
  primera serie de trabajo de ese día (en `ajustes()` de sesion.js). Duración
  en el nombre del día.
- Descansos: aproximaciones ligeras seguidas; 2,5 min antes de una de 80 % o
  más y antes de la primera de trabajo; `descansoDeSerie`: 4 min tras una
  máxima, 3 min entre series de fuerza (6 o menos con 2 en recámara).
- Las notas de la rutina de cada ejercicio, en un «?» junto a su nombre.
- Aprender: «Cómo calentar», «Por qué la serie máxima va primero» y «Cómo
  progresan los básicos»; bibliografía «Calentamiento y aproximaciones» y
  «Serie máxima y series de bajada». Diferencia con el papel: la rutina dice
  ±2,5 kg; la app recalcula el peso con el 1RM de las dos últimas semanas.
- 0.55.1: presentación que arranca con la pesa grande en el centro (donde la
  deja la pantalla de arranque de Android) y salta hacia atrás haciéndose
  pequeña; Diario con «Guardar el día», aviso de apuntarlo cada mañana y
  casillas de hora más anchas.
- 0.55.2 (sus respuestas de la v054): fuera la flecha de volver arriba;
  `deslizarParaConfirmar` en ui.js (terminar el entreno y, en rojo y a todo
  el ancho, mover un día a la papelera); sin «Volver al historial» (la app
  no lleva botones de volver); Equilibrio sin el «null» (replaceChildren con
  hijos nulos); ver en grande tumbado gira toda la zona; `overflow-x: clip`
  en html y body (la lista de Ejercicios bailaba de lado); sonidos de la caja
  «pim» al caer y «paf» al quedar plana; la línea del peso en Cuerpo lleva
  su explicación.

## Ronda 0.56.0 (20-10-2026): calentamientos como series y reloj dentro

- 0.55.3: la 0.55.2 borró sin querer `trabajoDe` (al sustituir un bloque
  entre dos comentarios) y rompía la pantalla de entreno. Al recortar por
  índices, mirar qué funciones caen dentro.
- Los calentamientos son series como las demás, en su orden (fuera la franja
  de botones): en el modo «serie» cada uno es su página («Calentamiento 2 de
  4», puntitos más pequeños) y se marcan con «✓ Hecho: 55 kg × 5»
  (`hechoDeUnToque`), que pasa solo a la siguiente (`pasarTrasHecha`).
  Descansos de calentamiento en `descansoEntreSeries`: seguidas las ligeras,
  2:30 antes de una de 80 % o más y antes de la primera de trabajo, ninguno si
  era lo último del ejercicio. Un ejercicio solo de calentamiento (cardio,
  movilidad) enseña su serie directamente.
- Reloj dentro de la serie (`vistas/reloj-serie.js`, `relojSerie`): cuenta
  atrás con lo programado, cronómetro o intervalos (chips con los de siempre,
  los tuyos y «A mi manera», que abre la configuración de intervalos.js con
  `alElegir`), anillo SVG que se llena, pitidos y apunte automático por id de
  serie. El estado vive en el módulo: repintar no lo para. Fuera los botones
  «Cronómetro / Intervalos (HIIT)» de arriba y `apuntarTiempo`.
- Tarjeta «Desliza la tarjeta a los lados…» con `siempre: true` (sale con
  cualquier nivel de pistas) y se quita sola al deslizar la primera vez.

## Ronda 0.57.0 (20-10-2026): notas de su segundo día en el gimnasio

- Recámara: ya no se rellena sola (`crearSerieDesdePlan` la deja en null salvo
  que una técnica la fije); en gris sale la de la última vez o la de la
  regla. Si una serie hecha se queda sin recámara, la siguiente enseña
  `olvidoRecamara` (chips 0-5+, también para la última serie del ejercicio
  anterior).
- `propuestaPorRMDeHoy`: si la serie anterior da otro 1RM, propone el peso que
  saldría (series «según tu 1RM» a la baja; doble progresión al alza si
  llegó arriba del rango con su recámara, o a la baja si no llegó al mínimo,
  vuelta al mínimo del rango). «Usar» lo pone a mano en las que quedan con
  la misma regla (`mismaRegla`: cada serie de «3 × 6-8» tiene su plan).
- `avisoSaltos`: ejercicios sin ninguna serie hecha antes del actual; ✕ lo
  cierra hasta cerrar la app. Los tres avisos se quitan para siempre
  deslizando dentro de la tarjeta (`deslizarParaConfirmar(..., { clase:
  'pequeno' })`) y vuelven en Ajustes (`perfil.avisosEntreno` recamara /
  saltos / rmHoy).
- Calentamientos de 10 en 10 kg (`aPesoDisponible(..., { calentamiento })`,
  `perfil.calentamientoRedondo`, desactivable; explicado en Aprender). El
  trabajo sigue con el % exacto.
- Prueba de 1RM: «para cuando te quede 1 en recámara» y botón «La prueba
  cansa: quitar una serie de hoy» (`quitarPorPrueba`, con Deshacer).
- «Desliza para terminar» en gris (`apagado`) hasta que la última serie del
  último ejercicio esté hecha (`listoParaTerminar`).
- Horario «18:20 a 19:41 · 81 min» (`horario()` en ui.js) en el historial y
  en el resumen del día; columnas Empieza, Acaba y Minutos en la hoja CSV.
- Copiar y pegar en comentarios: el `contextmenu` de app.js ya no se bloquea
  en casillas de texto. «Probar la vibración» en Ajustes → Descansos.
- 0.57.1: el permiso de avisos es de cada móvil y `perfil.avisarDescanso` viaja
  con la cuenta (a Dan le salía «activado» sin permiso en ese móvil): la
  tarjeta `preguntaAvisos` sale mientras el permiso esté sin dar en ese móvil y
  Ajustes dice «Falta el permiso en este móvil». Fin del descanso: con la app
  delante, sonido propio (tres notas que suben) y vibración; la notificación,
  cuyo sonido no se puede cambiar desde la web, solo si la app no se ve o el
  móvil no aceptó vibrar.
- 0.57.2: el botón de los calentamientos redondos también dentro de Aprender
  → «Cómo calentar», justo donde se explica. Regla de Dan: una opción va
  donde se nombra (puede estar además en Ajustes), sin mandar a otro sitio.

## Ronda 0.58.0 (21-10-2026): su rutina del borrador 12

- `datos-privados/rutina-dan-borrador-12.md` sustituye al 11. Prehecha
  «Fuerza sin máquinas» versión 5: aproximaciones como mucho 3 (barra × 5,
  60 % × 3, 80 % × 1; militar 60/80; una a 50 % en sentadilla d4 y rumano
  d2; sumo con «los discos grandes más ligeros», sin peso calculado),
  bajadas «al 80 %» (el parser de rutina-texto convierte «N × R al P %» en
  `porRM` pct con `conReps`, que conserva el objetivo de repeticiones),
  sentadilla d2 3 × 4, rumano 2 × 6-8 y curl femoral 2 × 8-12 los dos días
  de pierna, cardio 10 min, duraciones nuevas.
- Esquema v21: `item.aviso` en los ejercicios de un día de rutina (paréntesis
  que empieza por «!» en el texto), visible siempre en el entreno
  (`.aviso-rutina`).
- 1RM de referencia (`rmReciente`, `rmDelEjercicio`, gráfica del historial):
  solo series de 12 o menos y sin Bilbo (`valeParaReferencia`, Halperin
  2022); si el ejercicio no tiene ninguna, las que haya. `valeParaRM` NO
  cambia: el ciclo Bilbo sigue usando sus series para reiniciar.
- Calentamientos: todas las aproximaciones seguidas; 2:30 solo antes de la
  primera serie de trabajo.
- Aprender: «Cómo calentar», «Por qué la serie máxima va primero» y «Cómo
  progresa esta rutina» con los apartados 3-5 del borrador 12; Halperin en
  la bibliografía de la serie máxima (Schoenfeld 2019 ya estaba en
  Frecuencia).

## Ronda 0.59.0 (21-10-2026): sus respuestas de la página de pruebas v057

- 1RM de referencia: vuelve el máximo de todas las series (Dan: «si una
  larga da más, que cuente»); `valeParaReferencia` queda sin uso salvo en
  `rmDeReferencia({ referencia })`. El «?» del 1RM dice de qué serie sale
  (resaltado, `.subrayado`); fuera la línea pequeña de debajo. Las líneas
  «Hoy …» ya no repiten % ni 1RM. El tipo de serie dice «Programación: …».
- Modo «serie»: `indiceSerie` fija la serie que ves (`serieElegida` ahora es
  `let`): al apuntarla ya no salta sola a la siguiente.
- `deslizable`: vale empezar encima de una casilla; por encima de
  `.contador-series` cambia de ejercicio y por debajo, de serie.
- `avisoRecuperacion(ej)`: músculos principales por debajo del 90 % al
  empezar (sin contar el entreno en curso) y, solo entonces, el `item.aviso`
  de la rutina. Se quita en Ajustes (`avisosEntreno.recuperacion`).
- Rutina versión 6: primera aproximación al 30 % (el peso mínimo, la barra,
  manda si es más) y el aviso del rumano en los dos días de pierna.
  `actualizarDesdePlantilla` conserva el id de cada día por orden (antes te
  devolvía al día 1).
- «¿Cómo llegas?» se borra al cancelar el entreno y, al quitar un
  ejercicio, lo de sus músculos. Prueba de 1RM: «quitar una serie» con 2 o
  más sin hacer y también tras la prueba. El tiempo a mano, plegado bajo
  «Escribir el tiempo a mano» mientras haya reloj. Diario: peso y sueño en
  tarjetas aparte, estrellas en tinta. Gráfica del peso con kilos y fechas.
  Permiso de avisos también en Hoy. Más aire en los botones de Ajustes y
  Aprender.
- 0.59.1: los golpes de la caja de la presentación son ahora la grabación
  que eligió Dan (Freesound, CC0, «box impact»), cortada en
  `web/sonidos/caja-golpe.wav` (al caer) y `caja-paf.wav` (al quedar plana),
  a 24 kHz mono; `presentacion.js` los descarga al cargar y programa cada
  golpe medio segundo antes (si no han llegado, suenan los sintetizados).
  El .wav original queda fuera de Git, en la carpeta del proyecto.
- Design: sistema de diseño «Entreno» (https://claude.ai/artifact/WqVmYfoN7ZvuFDJX6v1jfj,
  sacado de estilo.css, Manrope, iconos.js y la guía de estilo) y lienzo de
  4 dibujos de prueba (https://claude.ai/artifact/LKwqWx7KXyqbN3qv31mKLy).
  Design dibuja con código: pictogramas, no ilustraciones. Pendiente: lienzo
  con todas las pantallas para el repaso del proyecto.
- 0.59.2: la caja ya no bota («la caja es dura»): toca con una esquina
  (2,14 s, golpe) y cae a plano sobre la otra (2,43 s, «paf»); solo esos dos
  sonidos, de 0,15 s cada uno.

## Ronda 0.60 (21-10-2026, de noche, sin Dan): dibujos hechos con IA

- Los pictogramas de Design no le valieron («un mierdón»). Los dibujos los
  hacen Gemini y ChatGPT con sus cuentas abiertas en su Chrome: estilo de
  línea tipo Everkinetic, el mismo hombre calvo con cara de maniquí, pantalón
  corto y descalzo, y el inicio y el final del movimiento en UNA imagen
  apaisada. Referencia de estilo: `imagenes-ia/gemini/prueba1-elevaciones-laterales.jpg`.
- Peticiones en `imagenes-ia/peticiones.json` (`herramientas/peticion_ia.py
  <slug>` da el texto; `anadir_peticiones.py` junta listas como
  `nuevas-a.json`, `nuevas-b.json`). Originales en `imagenes-ia/gemini/` y
  `imagenes-ia/chatgpt/` (fuera de Git, pesan mucho): `fases-<slug>` o
  `quieto-<slug>`. `imagenes-ia/mover.sh <nombre> [chatgpt]` mueve la última
  descarga. Lo que salió mal, en `imagenes-ia/pendientes.md`.
- `herramientas/imagenes_ia.py`: parte por el hueco blanco, blanquea el gris
  del fondo de ChatGPT, encaja las dos posturas por su `ancla` (pies, barra,
  atras = borde izquierdo y suelo, cabeza = centro de la cabeza, encajar =
  máquina por correlación) y guarda `web/imagenes/ejercicios/ia/<slug>.webp`
  (animada) y `-quieta.webp`; en creditos.json `fuente: 'ia'` y `autor`
  (los alias copian la imagen). `textoCredito` lo dice. Almacén de imágenes
  `entreno-imagenes-12`.
- Límites gratuitos: Gemini unas 35-40 imágenes y se reabre en ~1,5 h;
  ChatGPT unas 10 al día. Gemini: conversación nueva por dibujo (si no,
  edita el anterior); descargar recargando la página y con hover antes
  del clic, si no a veces no descarga.
- 0.60.3 (de madrugada): 90 dibujos propios (127 ejercicios con alias). Anclas
  nuevas en imagenes_ia.py: `delante` (borde derecho y suelo). Lo que Gemini
  no supo dibujar está en `imagenes-ia/pendientes.md` (no se usa; queda el
  dibujo de antes). La cola completa la saca un bucle sobre peticiones.json
  saltando lo que ya tiene original en gemini/ o chatgpt/.
- Estilo: «Volver» de la banda verde como píldora, títulos de tarjeta
  centrados en toda la app, chips centrados, el cuestionario de bienvenida
  no vuelve a salir si lo cierras (localStorage `entreno-cuestionario-cerrado`).
- 0.60.4 (21-10-2026, mañana): +45 dibujos (cardio, gimnasio y estiramientos):
  186 ejercicios con dibujo propio. Gemini no sabe alternar piernas (correr,
  andar, pedalear: saca dos figuras iguales), así que esos van con una sola
  figura quieta (`quieto-`) o con `"solo": true` en peticiones.json (usa solo
  la primera figura). `"espejo"` solo si la IA dibujó la segunda mirando al
  otro lado (comprobarlo en el original, no en la captura). Ancla nueva
  `pies-sin-suelo` (los pies sin la línea del suelo, que la IA dibuja de
  distinto largo). Almacén `entreno-imagenes-14`.
- 0.60.5 (21-10-2026, tarde, tras su revisión): **manda el dibujo hecho por una persona**.
  Si el ejercicio tenía dibujo de Everkinetic o wger, la app lo usa (`hecho_por_persona` y
  `imagenes-ia/creditos-antes.json`, el creditos de la 0.59); el de IA solo donde había muñeco y le
  valía, o con `"usar": "ia"` en peticiones.json tras la comparativa
  (https://claude.ai/artifact/KjxMo32vHkVN25pGW69Vdi). Revisión de la primera tanda:
  https://claude.ai/artifact/7vCe7PkKhYgXQEWjZeRkgf. Errores típicos de la IA en `peticion_ia.py`
  y en `imagenes-ia/pendientes.md`. Gemini se maneja sin ver la pantalla: la referencia por el
  portapapeles (Dan no copia nada mientras) y la descarga con un `<a download>` sobre el blob de la
  imagen de la respuesta (`model-response img`), al momento. Almacén `entreno-imagenes-16` (0.60.6: más yoga).

- 0.60.7 (21-10-2026, noche): últimas posturas de yoga (escorpión, pavo real con la cola,
  paloma real…). La descarga de Gemini dejó de funcionar: ahora se pulsa «Copiar imagen» y se
  guarda el portapapeles (scratchpad `copiada.sh`), restaurando la referencia antes de cada
  petición y comprobando que el adjunto está antes de escribir. Los dibujos malos van a
  `imagenes-ia/descartes/` (fuera de Git) y se anotan en `imagenes-ia/pendientes.md`.
  Almacén `entreno-imagenes-17`.
- 0.60.8 (22-10-2026, tras su comparativa): `"usar"` aplicado a sus 59 elecciones y descartados
  (`imagenes-ia/descartes/`, que el procesado ya no lee) los dibujos de IA que no quiso. `"sinAlias"`
  en peticiones.json (el dibujo no pasa a los alias) y `OTRO_DIBUJO` en imagenes_ia.py (el de
  «Fondos asistidos» de antes es ahora el de «Fondos de pecho»). **Dibujos completados**: los de
  Everkinetic venían cortados a media pierna; `completo-<nombre del anim>.png` (Gemini, pidiéndole
  que complete sin tocar lo demás) sustituye a ese dibujo donde se use, con su licencia y
  `completadoCon` (textoCredito lo dice). Se borran las líneas de suelo (`sin_suelo`) y se encaja
  por las líneas que coinciden con el suelo quieto (`encajar-suelo`); los fondos, por las barras
  (`ANCLA_COMPLETO`). Al procesar un solo dibujo, `OTRO_DIBUJO` deshace los completados de otros:
  antes de publicar, el procesado entero. Almacén `entreno-imagenes-18`. Página de comparación con
  correcciones de un toque y «Borrar el otro» marcado por defecto.
- 0.60.9 (22-10-2026): sus correcciones. `herramientas/reencajar.py` reencaja dibujos de Everkinetic
  que «se teletransportaban» (zona quieta o desplazamiento medido a ojo, `mover`); la prensa, con la
  persona quieta (lo pidió así). Arreglos con Gemini adjuntando el dibujo y pidiendo la corrección
  (originales en `imagenes-ia/arreglos/`, fuera de Git): dominadas (y negativas = la dominada al revés,
  `"invertir"` en peticiones.json), supinas (`"ancla": "barra-centrada"`), fondos de tríceps,
  flexiones en pica, aperturas (placas), extensión de tríceps en máquina; nuevos: elevaciones
  laterales en polea, fondos asistidos. `QUIETOS` (plancha lateral sin animar). Variantes nuevas en el
  catálogo: «Press de hombro a una mano» y «Peso muerto rumano con mancuernas» (el dibujo de antes vía
  `OTRO_DIBUJO`). Su elección en Design: estilo A (docs/pendientes-design.md). Almacén `entreno-imagenes-19`.
- 0.60.10 (22-10-2026, noche): sus notas de la tercera revisión. Completados encajados por las piernas
  (`encajar(..., desde=0.55)`) y sin líneas de suelo (`sin_suelo` busca el tramo largo en la cuarta parte de
  abajo del dibujo). Opciones nuevas en peticiones.json: `"mover"` (retoque a ojo de la segunda postura) y
  `"escala"` (la segunda figura salió de otro tamaño). Reencajados a ojo en `reencajar.py`: remo invertido,
  plancha lateral (ahora la dinámica), sentadilla búlgara (la de barra), prensa. Variantes nuevas en el
  catálogo: plancha lateral dinámica, press militar sentado, remo en polea al pecho, sentadilla búlgara con
  barra (y «Pájaros en polea» se queda el dibujo de antes de los pájaros en máquina). **Mejora general** de
  los que eran muñeco (`scratchpad cola-musculo.json`): Gemini redibuja cada uno con más músculo, cara lisa y
  trazo más grueso; 52 de 132 hechos (el límite diario de Gemini son unas 100 imágenes). La página de
  revisión tiene «Rehacer entero: alucinación de la IA». Cola de pendientes en `imagenes-ia/cola.md`.
  Almacén `entreno-imagenes-20`.
- 0.60.11 (22-10-2026): regla de Dan: si Gemini llega al tope, se sigue con ChatGPT (cuenta gratuita: unas 8
  imágenes y se reabre al día siguiente a la misma hora). ChatGPT edita el dibujo pegado en el mensaje y la
  imagen se baja con un `<a download>` sobre el blob de `img[alt^="Imagen generada"]`. 8 mejorados más con
  ChatGPT (saltos al cajón, senderismo y sentadillas); originales en `imagenes-ia/chatgpt/`. Almacén
  `entreno-imagenes-21`.
- 0.60.12 (23-10-2026, de madrugada): su cuarta revisión. **Encaje píxel a píxel**: `reencajar.py` buscaba de
  4 en 4 píxeles (de ahí los «mini teletransportes»); ahora afina a 1 píxel, parte del original de Git (repetirlo
  no desplaza dos veces), admite `mover` + `zona` y `fijo_desde` (la segunda postura lleva desde esa altura lo
  mismo que la primera: piernas de los completados) y lo usan también los dibujos de la IA («ia»: True, lo llama
  imagenes_ia.py). Comprobar siempre con la superposición rojo/azul (scratchpad `superponer.py`).
  **Método de dos pasos** contra «la máquina cambia»: se recorta la postura 1 y se pide a la IA «edita esta
  imagen, cambia solo la postura»; `pasos-<slug>-1.png` y `-2.png` en imagenes-ia/<ia>/ (sin encajar: mismo
  lienzo). Ninguna IA sabe alternar piernas o brazos (carrera, escalera, elíptica, natación). Opciones nuevas en
  peticiones.json: `recorte` (fracciones) y `grosor` (engorda el trazo; no se aplica al completo-). `CONGELADOS`
  en imagenes_ia.py (se queda el WebP de Git). Catálogo: «Leñador con mancuerna». Gemini: la subida va por el
  input de archivo del menú «+» (el portapapeles de Windows estaba bloqueado) y la descarga con un clic real en
  «Descargar imagen a tamaño completo» (las descargas por código las bloquea Chrome tras unas pocas).
  Almacén `entreno-imagenes-22`.
- 0.60.13 (23-10-2026, mañana): los 12 arreglos que quedaban de su cuarta revisión (press militar, puente de
  glúteo, remos en máquina y en polea, crunch inverso, encogimientos, hack, superman, gemelos en multipower,
  fondos negativos solo con piernas, patada de glúteo, pájaros en contractora nuevo con `usar: ia`). Truco: hacer
  los dos pasos en la MISMA conversación de Gemini (primero «más músculo» o el aparato, luego «sobre esta última
  imagen, cambia solo la postura»): salen del mismo lienzo y el hombre es el mismo. Gemini cambia poco las
  posturas en máquinas (hack, puente, gemelos): recorrido corto. Almacén `entreno-imagenes-23`.
- 0.60.14 (23-10-2026, mañana): 30 dibujos más de la cola «más músculo» (spinning, sprints, trineo, split,
  zancadas y 25 posturas de yoga); quedan 42 (yoga, desde «cabeza a la rodilla girada»). Gemini se reabre a las
  10:38; las dos cuentas de ChatGPT, agotadas. Las zancadas hacia atrás se quedan como estaban (la IA giraba la
  segunda figura de frente). Almacén `entreno-imagenes-24`.
- 0.60.15 (23-10-2026, mediodía): **cola «más músculo» terminada** (132 de 132): las 42 posturas de yoga que
  quedaban y las zancadas hacia atrás rehechas de perfil. Gemini a veces devuelve el dibujo sin tocar: se repite
  con «Haz un dibujo nuevo a partir de este» y la postura descrita en palabras; «pantalón dibujado solo con línea,
  sin relleno negro» evita el pantalón negro. Almacén `entreno-imagenes-25`.
- 0.60.16: los dos últimos arreglos de la lista: press militar sentado completado (piernas y pies con Gemini,
  `completo-press-militar-ek.png`, piernas y banco quietos con `fijo_desde`) y remo en polea al pecho reencajado
  por el banco (`reencajar.py`). Almacén `entreno-imagenes-26`.
- 0.60.17 (23-10-2026, tarde): su sexta revisión, apuntada entera en `imagenes-ia/cola.md` («Sexta revisión»).
  Vuelven los dibujos de antes que prefirió: 16 posturas de yoga (originales devueltos desde descartes),
  sentadilla hack y elevaciones laterales (`CONGELADOS`), remo al mentón (sin `grosor`) y peso muerto rumano
  (el de antes, pies clavados). Reglas nuevas en la memoria: cara lisa, bañador blanco, máquinas con foto de
  ejemplo. Almacén `entreno-imagenes-27`.
- 0.60.18: retoques a mano: suelo de los cruces en polea y línea suelta del pectoral en el marco borrados
  (están en `CONGELADOS`, que ahora vale también para dibujos quietos). En los `pasos-` la segunda postura se
  pone al tamaño de la primera antes de nada y `grosor` engorda y oscurece las dos (antes solo la primera: el
  remo de cardio tenía un trazo distinto en cada lado). 0.60.19: el cambio de tamaño va después de `invertir` (en la
  0.60.18 el hip thrust, los saltos al cajón y las negativas salían a menos resolución). Almacén `entreno-imagenes-29`.
- 0.60.20: esquema v22. Los estiramientos y ejercicios de movilidad que son una postura de yoga llevan su nombre en
  sánscrito en el título (`RENOMBRADOS_V22` en esquema.js: isquios = Janu Sirsasana, mariposa, sastre, split, paloma,
  psoas, figura de 4, rodillas al pecho, gato-camello, cobra, sentadilla profunda); la migración renombra los tuyos.
  Press militar sentado encajado por el respaldo y la cadera («se parte por la mitad»). Almacén `entreno-imagenes-30`.
- 0.60.21: el estilo A de Design (que eligió el 22-10) pasa a la app. Hoy: saludo con la fecha, tarjeta «Hoy te
  toca» con el día, la duración en la línea de debajo y los tres primeros ejercicios con sus series de trabajo
  (`listaDelDia` en inicio.js, «y N más»), y dos últimos entrenamientos. Entreno: el descanso es una banda de tinta
  con −30 s, el tiempo, +30 s y Saltar (`acortar`/`alargar(30)` en descanso.js; antes +1 min en los largos) y las
  casillas de la serie, de 56 px.
- 0.60.22: sexta revisión, sección 2 hecha con Gemini: cara lisa en 27 dibujos (yoga, superman, goblet, elevador de la
  escápula), pantalón blanco en héroe tendido y sofá, banco sobre cuatro apoyos con el cuerpo de antes, montaña y silla
  con la postura de antes (pasándole el dibujo viejo de modelo). Revisión en el grupo «Sexta vuelta» de la página de
  comparación. Almacén `entreno-imagenes-31`.
- 0.60.23: sección 3 empezada: león y vela (sobre los hombros con apoyo) rehechos, gemelo en pared con el talón
  apoyado (hecho desde cero: editando, Gemini no cambia los pies). La paloma real no sale. Gemini al tope a las 17:30.
  Almacén `entreno-imagenes-32`.
- 0.60.24: con la segunda cuenta de Gemini (u/1, condiciones aceptadas con el visto bueno de Dan): paloma real con la
  página del libro de Kaminoff de modelo (`Literatura/`, fuera de Git; la pierna de más se borró a mano), cara lisa en
  puente por fases, flexiones en pica (encajadas ahora por las manos) y tríceps en máquina. Almacén `entreno-imagenes-33`.
- 0.60.25: esquema v23 («CARs de hombro» y «Dislocaciones con pica» → «Rotaciones de hombro con palo», `RENOMBRADOS_V23`);
  variantes nuevas «Estiramiento de antebrazo (flexores)» y «Leñador en polea hacia arriba». Rehechos gato-camello, puente de
  glúteo, encogimientos y dominadas (y negativas) con las dos posturas en una imagen; face pull sin piernas fijas. Aprendido:
  editando, Gemini no cambia posturas; pidiendo las dos figuras en una sola imagen sí, y del mismo tamaño. Almacén `entreno-imagenes-34`.
- 0.60.26: sección 4 (máquinas con foto de ejemplo): dominadas y fondos asistidos, pájaros en contractora, remo en máquina,
  patada de glúteo en polea (pasa a `usar: ia`), sentadilla hack (fuera de `CONGELADOS`), máquina de glúteo y esquí de fondo,
  todos con una captura de una foto con las dos posturas como modelo (método en `imagenes-ia/cola.md`). Elevaciones laterales
  con las piernas fijas (`fijo_desde`) y cabeza lisa. Almacén `entreno-imagenes-35`.
- 0.60.27: gemelos sentado (el peso sube; `usar: ia`) y sentadilla en multipower (de frente) con foto de modelo; elevación de
  gemelos que sube más (`subir` en reencajar.py: el cuerpo sube y el tramo bajo de las piernas se estira); «sobre la cabeza»
  alterna vista de frente y de lado cada 2 s (`duracion` en peticiones.json); cabeza a la rodilla con la frente en la rodilla.
  Preparado `tres-<nombre>` (tres figuras animadas 1-2-3-2) para correr y escalador, pero Gemini dibuja la 1 y la 3 iguales.
  Almacén `entreno-imagenes-36`.
- 0.60.28: sóleo en pared por fin con las dos rodillas dobladas y los talones apoyados (lámina de modelo; deja de usarse el
  muñeco), dominadas supinas por detrás como las pronas y mountain climbers en tres posturas (`tres-`, ahora
  separadas por manchas de trazo con scipy: la IA las junta tanto que no hay columna en blanco) y carrera que alterna
  rodillas (lámina de modelo). Almacén `entreno-imagenes-37`.
- 0.60.29: zancadas (las dos) con el pie quieto clavado (`mover` en reencajar.py), escalera sin fin animada con lámina de
  modelo (`escala` para igualar las dos máquinas; `usar: ia`), gemelos en multipower que suben más (`subir`). La elíptica no
  sale: Gemini pinta las dos máquinas en espejo y, al darle la vuelta, las dos posturas quedan iguales. Almacén `entreno-imagenes-38`.
- 0.60.30 (24-10-2026): Diario con días pasados (Dan: «ayer se me olvidó»): flechas ‹ › de día en día, calendario
  (`input type=date`, como mucho hoy) y «Apuntar ayer»; `desplazarDia()` en vistas/diario.js. Sin cambio de esquema.
- 0.60.31: cara lisa en las dos zancadas con ChatGPT («Edita esta imagen sin redibujarla… cambia SOLO las cabezas»: al
  contrario que Gemini, conserva el cuerpo). La elíptica tampoco sale con ChatGPT (dibuja las dos posturas iguales):
  sigue quieta. Almacén `entreno-imagenes-39`.

- 0.60.32 (25-10-2026, sus notas del To Do de su entreno): **1RM con pesos ligeros y mancuernas**: el divisor de
  Marzagao no baja del de 10 kg (`PESO_MINIMO_DIVISOR`: 2 kg × 10 daba 14 kg de 1RM) y con dos mancuernas usa la carga
  de las dos (`modelo.escala`, `escalaDe` en formula1rm.js; curl martillo 10 × 9 pasa de 17 a 15 kg). `unLado()` y
  `conMancuernas()` en calculos.js; mancuernas de 2 en 2 (`perfil.redondeoMancuernasKg`) y nota «peso de una mancuerna /
  de un solo lado» en la tarjeta (`notaPorLado`). Serie descendente: arranca como mucho al peso del fallo en el máximo
  de su rango (`inicioDeTramos` en series.js) y las bajadas nunca repiten peso; el «?» explica por qué no hay recámara.
  **Bilbo**: tope de repeticiones por día (`perfil.bilboRepsMax`, 22: el peso sube si la escalera pediría más,
  `subidoPorTope`), recámara de los ciclos (`perfil.bilboRecamara`, 2) y objetivo que SUPERA el 1RM anterior (floor + 1),
  ambos en Ajustes → Ciclos; `conMargen` usa el tope en vez de 30. Entreno: 1RM de la cabecera al momento
  (`refrescar1RM`), propuesta por cansancio rehecha («Seguir con C × R», `objetivoDe: 'hoy'`), «superado» solo frente a la
  última vez de esa serie, «?» que explica los grises, comparación «frente a esta serie la última vez (fecha)», el
  descanso ofrece guardar el cambio también al acabar (no solo al saltarlo) y «¿Cómo llegas?» pregunta además por los
  músculos que aún se recuperan de entrenos recientes.

## Ronda 0.61.0 (26-10-2026): su borrador 14

`datos-privados/rutina-dan-borrador-14.md` sustituye al 13. Esquema v24 (todo opcional: `plan.descansoSegundos`,
`perfil.bilboRepsMax`, `perfil.bilboRecamara`, `perfil.redondeoMancuernasKg`).
- **1RM de referencia**: `rmReciente` vuelve a preferir series de 12 o menos sin Bilbo (`valeParaReferencia`; Dan lo
  pidió en el borrador 14, deshace lo de la 0.59) y marca `corta`; en el entreno, una serie corta de hoy manda sobre
  una base de series largas aunque dé menos (`rmDelEjercicio`).
- **Serie máxima** (`esMaxima`): objetivo como mucho sus repeticiones (2); sin 1RM de series cortas,
  `subirAproximaciones` (tarjeta: subir con solas de más). **Bajadas** (`esBajada`: porRM pct con rango): esperan a
  la máxima si el 1RM es de series largas (`esperaMaxima`), marca «dentro del rango», sin «superar», y
  `corregidoPorRecamara()` entre sesiones (todas arriba con 3+ en recámara: un salto más; alguna por debajo: repite;
  dos seguidas: un salto menos). A mitad del ejercicio el peso no cambia solo (ajustes() se para en cuanto hay una
  serie de la misma regla hecha) y `propuestaPorRMDeHoy` solo propone BAJAR, si la anterior de esa regla acabó por
  debajo del rango con 0-1 en recámara.
- Bilbo: `BILBO_REPS_MAX_POR_DEFECTO` 23; Dan con `bilboMinReps` 22.
- Descansos por tipo (`tipoDescanso` en sesion.js): máxima 3 min, bajadas 2:30, Bilbo y normales 2 min, accesorios
  1:15, racimos 50 s. Lo que cambias en el entreno se guarda en ese tipo de serie (`plan.descansoSegundos` de todos
  los planes de la misma regla), no en el ejercicio entero.
- Prehecha «Fuerza sin máquinas» versión 7 (borrador 14: día 3 nuevo, 3 × 3-5 en los básicos pesados, militar 2 × 3-5,
  racimos 4 × 1-2, fondos negativos, sin laterales el día 3, duraciones nuevas). «Pájaro a una mano con el brazo
  estirado» en el catálogo (misma foto). Nota de la descendente: la última bajada, hasta 0-1 en recámara.
- `proximoDia` reconoce el día por sus ejercicios si el id ya no existe (sus entrenos viejos apuntaban a días
  rehechos y la app volvía al día 1). Sonido de la presentación adelantado 0,12 s (`ADELANTO_S`).
- 0.61.1: la última serie máxima manda en el 1RM de referencia (`esSerieMaxima`; en el entreno, la de hoy en cuanto
  se apunta, dé más o menos). Datos de Dan pasados a la versión 7 de la rutina en su Chrome: «Pájaro a una mano con el
  brazo estirado» partido con lo del 25-10, `bilboMinReps` 22 y el corte de sus Bilbo a 22, fuera el descanso de 195 s
  que tenía el remo en todo el ejercicio.
- 0.61.2: una «máxima» de más de 3 repeticiones no cuenta como máxima (las del 25-10 salieron de 8 y 6).
- 0.61.3: «la última vez» de una serie de trabajo ya no puede ser un calentamiento apuntado con su plan.
- 0.61.4: `rmDeReferencia` prefiere por defecto las series de 12 o menos sin Bilbo (`referencia = true`): las series
  nuevas de doble progresión y las descendentes salían del 1RM de una serie de 17. En los datos de Dan, las series del
  25-10 hechas con el 1RM inflado (banca 95 × 1 y 80 × 2, martillo descendente a 15 kg) se desengancharon de su plan
  (`planIdAntes` guarda el de antes) para que no hagan de «la última vez»; siguen contando para el 1RM.
- 0.61.5 (26-10-2026, su corrección al borrador 14): máxima de 1-2 a 1-2 del fallo; con 3 o más en recámara,
  `otraSola()` (sesion.js) propone subir un 5 % (10 % con 4 o más) y hacer otra sola: la de antes pasa a calentamiento
  (`tipoAntes`) y la nueva es la que vale. Descansos: 2 min en todo lo pesado (`DESCANSO_ANTES_DE_PESADA` 120, máxima y
  bajadas 120). Bilbo: suelo de siempre (15), techo 25 (`BILBO_REPS_MAX_POR_DEFECTO`; el ciclo empieza en el peso de 24
  con 2 en recámara, `conMargen`). El pájaro de la app es «Pájaro a una mano» (con el brazo estirado desde el 25-10); lo
  de antes y lo que venga de los Excel va a «Pájaro con codo doblado» (catálogo, créditos e `importar_excel.py`).
  Prehecha versión 8. Ojo: dentro de la nota de un ejercicio (entre paréntesis) no puede ir otro paréntesis: el
  lector cierra la nota en el primero y lo demás lo lee como series.

## Ronda 0.62.0 (26-10-2026, noche sin Dan): historial de los Excel

- `vistas/importar.js`: Ajustes → Cuenta → «Cargar el historial de mis Excel» lee el JSON de
  `herramientas/importar_excel.py`, lo migra y lo junta (`juntarImportado`, idempotente por `importId`). Los básicos
  de peso libre (`JUNTAR_CON`) se juntan con su ejercicio de la app; lo demás, archivado y con su sitio en el nombre;
  sitios «Madrid (gimnasio de antes)» y «Asturias» archivados. Antes, `guardarCopiaAparte('antes-de-importar')` en Drive.
- Las sesiones con `origen: 'importado-excel'` no cuentan para `rmReciente` ni para la calibración de la fórmula.
- `datos-privados/origenes.json` apuntaba a carpetas que Dan renombró («Entrenamientos Madrid» y «Entrenamientos
  Asturias»); corregido (el de antes, `origenes-antes-26-10.json`). Importación nueva: 415 días hasta el 06-10-2026
  (la de septiembre queda en `entrenamiento-importado-17-09.json`).

## Ronda 0.63.0 (26-10-2026, noche): temas de fantasía y pájaro a una mano

- Seis temas en CSS (final de estilo.css, «Temas de fantasía»): `fallout`, `pixel`, `arcano`, `metal`, `matrix`,
  `ochentero`. `TEMAS` y `aplicarTema()` en cuestionario.js: pone `data-tema` y, en los oscuros, `data-fondo="oscuro"`
  (los retoques que solo valían para `[data-tema="oscuro"]` tienen su copia con `[data-fondo="oscuro"]`), y pinta la
  barra del móvil (`theme-color`) del fondo del tema. Fuentes del sistema. Falta el selector en Ajustes →
  Personalización (ajustes.js lo tenía la sesión del sueño esa noche) y la prueba de Dan en oscuro forzado.
- «Pájaro a una mano» con dibujo propio de Gemini (un brazo, el estirado, mano apoyada en un banco; `usar: ia`,
  `ancla: encajar`); el de antes (pájaros con mancuernas, Everkinetic) sigue para «Pájaro con codo doblado».
  Intentos descartados en `imagenes-ia/descartes/fases-pajaro-a-una-mano-*`. Almacén `entreno-imagenes-40`.
- imagenes_ia.py necesita numpy: se lanza con el `python` del sistema, no con el de `herramientas/.venv`.
- 0.63.1: la 0.63.0 publicó por error cinco dibujos de antes (encogimientos de trapecio, fondos asistidos, press de
  hombro con mancuernas, press militar sentado y su alias): el procesado de un solo dibujo los deshacía y el procesado
  entero tampoco los recupera. `creditos.json` vuelve al de la 0.62.0 más el pájaro. OJO: ahora mismo
  `imagenes_ia.py` (entero o de uno) no reproduce esas cinco entradas «-completo»: tras procesar, comparar
  creditos.json con el de antes y restaurar lo que cambie sin querer.
- 0.63.2: limpieza: fuera el código muerto (`buscarEnCatalogo`, `recomendacionesDeSesion`, `listaRecomendaciones`,
  `rutinaActiva`, `elegirNivel`); la ✕ de los intervalos propios es un botón de verdad, al lado de la opción
  (`.opcion-con-quitar`), y se llega con el teclado.
- 0.63.3: `calibrar()` se memoriza por las series que usa (antes por `datos.revision`, que cambia con cada tecla).
- 0.63.4: explicaciones de las progresiones repasadas con sus fuentes (Aprender y bibliografía): el 5×5 es la regla de
  StrongLifts (el de Bill Starr subía el peso de serie en serie); 5/3/1 con el incremento de Wendler (2,5 kg torso, 5 kg
  pierna) y la última serie «todas las que puedas»; el HST de Haycock tiene un cuarto bloque y 7-10 días de
  desentrenamiento que la app no hace. Bilbo y la serie máxima/bajadas explicadas como funcionan desde el borrador 14.
  Falta lo mismo en `PROGRAMAS` de esquema.js (el 5×5 dice «de StrongLifts y de Bill Starr»).
- 0.63.5: «¿Se hace de un solo lado?» en Ajustes finos (`ej.unilateral`, opcional: true/false; sin él, por el nombre);
  `unLado()` lo respeta (nota de la tarjeta y escala del 1RM). El texto del descanso de la ficha explica los descansos
  por tipo de serie.
- 0.63.6: los seis temas se eligen en Ajustes → Personalización (`opciones(TEMAS, …)`) y el cuestionario ofrece
  «Otro con más carácter». OJO: en ajustes.js se publicó solo este cambio (índice preparado con `git update-index
  --cacheinfo` sobre la versión de HEAD); en el archivo de trabajo siguen los campos del plan de sueño que la sesión
  del sueño dejó sin publicar (y su esquema v25 en esquema.js).

## Ronda 0.64.0 (26-10-2026): el plan de sueño, publicado

Hecho por la conversación «Reducir horas de sueño sin perjuicio» y publicado desde aquí a petición de Dan. Esquema v25
(`perfil.levantarseObjetivo` «HH:MM» y `perfil.inicioPlanSueno` «YYYY-MM-DD», opcionales). Diario con resumen semanal
(medias de 7 días, jet lag social, variación de horas, repeticiones de los básicos frente a la semana anterior) y
tarjeta en Inicio con la hora de acostarse de la semana (adelanto de 15 min por semana, nunca menos de 7 h de sueño
real). Campos en Ajustes → Perfil (`camposSueno`). Ver docs/pendientes.md, sección 0d.
- 0.64.1: quince ejercicios enseñaban el muñeco viejo aunque Dan había elegido el dibujo nuevo en la revisión de «más
  músculo» (sentadilla y su alias con salto, sentadilla frontal y en multipower, face pull y pull apart, dominadas
  asistidas, máquina de glúteo, leñador en polea, remo de cardio, esquí, las dos cintas y cuatro estiramientos): en
  peticiones.json seguían con `usar: antes` de la primera comparativa (0.60.8) y esa elección mandaba. Ahora
  `usar: ia` y creditos.json apuntado a mano (sin el procesado entero, que deshace los completados). Antes de dar por
  buena una elección de Dan, mirar su última revisión (prefijos de la colección `comparar`: 1ª, corr-, mej-, c3-, c4-,
  m5-): «corr-» con «nueva» es el dibujo de persona corregido, no el de IA. Almacén `entreno-imagenes-41`.
- 0.64.2: los ejercicios cargados de los Excel toman dibujo, músculos, grupo y material del catálogo
  (`COMO_EN_CATALOGO` y `completarImportados()` en importar.js; «Dominadas» y «Fondos de tríceps» de los Excel eran en
  máquina asistida). En el ordenador ya no sale «¿Te aviso cuando acabe cada descanso?» (solo con pantalla táctil,
  `enMovil()` en descanso.js); si el permiso no llega, la tarjeta se va y el aviso dice «el navegador» y cómo
  cambiarlo.

## 0.64.3 (26-10-2026): prehecha «Flexibilidad: spagat y hombro»

Hecha desde la conversación de la investigación «Elasticidad» (carpeta «Investigación flexibilidad», plan personal y
`RUTINA_app_flexibilidad.md`). `flexibilidad-spagat-y-hombro` en plantillas.js, tipo flexibilidad, un solo día de unos
20 min para casa, 4 veces por semana: CARs de cadera; isquios (Janu Sirsasana, la postura que a Dan le va bien) y psoas
en zancada 6 × 45 s (1-3 un lado, 4-6 el otro); apertura lateral 2 × 60 s; pectoral en marco de puerta 6 × 45 s;
dorsal 2 × 60 s; prueba mensual opcional en la zancada hacia el split frontal (cm ingle-suelo). Fuentes en `porQue`.
Solo se tocaron plantillas.js, version.js, sw.js y este archivo.
- 0.64.3: pájaro a una mano con el banco quieto (en la segunda postura, el banco es el de la primera salvo donde cuelga
  la mancuerna); en `CONGELADOS`. Almacén `entreno-imagenes-42`.
- 0.64.4: «Sin músculos» solo en ejercicios de fuerza (salía en su Cardio). «Movilidad dinámica de torso» y «de
  pierna» con dibujo por alias (rotaciones de hombro con palo y sentadilla profunda mantenida).
- 0.64.5: tres temas rehechos con las referencias de Dan: «Años 50» es ahora un diner (rojo cereza, crema, cromo,
  damero bajo la barra de arriba); «Pixel art», el cielo, la tierra y la hierba de Owlboy con el lila de Axiom Verge;
  «Arcano», piedra ocre, pergamino, oro y runas turquesa que brillan (carta modernista y mago del mosaico). Terminal:
  título con serifa y brillo como el cartel de Matrix. En pixel y terminal, la barra de abajo con letra normal (no cabía).
- 0.64.6 (26-10-2026): sus notas de los dibujos. Fondos de tríceps sin manos que se mueven, dominadas pronas que cuelgan
  del todo (y negativas), supinas de frente con agarre estrecho, «Dominadas neutras» nuevas en el catálogo (de perfil,
  asas paralelas), elevaciones laterales rehechas enteras y elíptica con su foto de modelo (quieta). Gemini no cambia la
  postura editando: la postura que falta se pide en conversación nueva con solo la referencia de estilo, o las dos en
  una lámina. Lo anterior, en `imagenes-ia/antes-26-10/` (fuera de Git). 0.64.7: en las laterales, las piernas
  quietas desde más abajo (`fijo_desde` 0,72: con 0,58 se copiaban trozos de las mancuernas). Almacén `entreno-imagenes-44`.
- 0.64.8: al añadir una rutina prehecha, la pregunta es corta («¿Añadir «X»? Trae N ejercicios nuevos.», sin la lista) y
  el aviso, «Rutina añadida.» con una frase de ánimo al azar (`FRASES_RUTINA_NUEVA` en rutinas.js).

## Ronda 0.65.0 (26-10-2026): la presentación en vídeo

Con cascos Bluetooth el sonido de la presentación llegaba tarde (el móvil informa mal de ese retraso). Ahora es un
vídeo por tema (`web/imagenes/presentacion/<tema>.webm`, AV1 + Opus, unos 18 KB cada uno): el reproductor del móvil
pone la imagen a la par con el sonido. Se fabrican con `herramientas/video_presentacion.py` (Chrome sin ventana,
fotograma a fotograma desde la animación CSS de siempre, el mismo sonido que presentacion.js y ffmpeg de
`imageio-ffmpeg`; necesita `pip install --user imageio-ffmpeg websocket-client`): si cambia la animación o un tema,
volver a lanzarlo. En la app (`conVideo` en presentacion.js): solo la variante «cae», con el móvil en vertical, si el
navegador reproduce AV1 y el vídeo llega en 0,8 s (va por el almacén de imágenes del service worker, así que desde la
segunda vez sale al momento); si no, la animación CSS con sonido de siempre. Con sonido si el navegador deja; si no,
mudo. El tema se guarda también en localStorage (`entreno-tema`, `aplicarTema`) y index.html lo pone antes de pintar.
- 0.65.1: curl nórdico con dibujo propio, por fin, hecho con ChatGPT (cuerpo recto de las rodillas a la cabeza, mismo
  aparato en las dos posturas; la colchoneta de la segunda copiada de la primera, en `CONGELADOS`). Dan deja usar
  ChatGPT siempre que convenga para los dibujos.

## Ronda 0.66.0 (26-10-2026): lo que quedaba de su revisión de la noche

- Bilbo: con reinicio `rm-ciclo`, un ciclo de menos de 3 sesiones ya no decide el peso del siguiente (manda el 1RM de
  referencia, `inicialSiguiente` en ciclos.js): a Dan un 65 × 7 del primer día le dejó el ciclo nuevo en 40 kg. El
  primer día de un ciclo dice «Para superar el 1RM de la última vez» (el peso es otro).
- Progreso (graficas.js): eje X con fechas (antes «entrenamiento 1, 2…», que no cuadraba con la tabla), fechas a la
  vista (Todo, 1 año, 3 meses, 1 mes, Desde… → `rango`), gráfica y tendencia solo con series de 12 o menos si hay
  4 días o más (`valeParaReferencia`), y la sección se repinta sola (`construirProgreso`, también en el cartel del
  entreno).
- Comentarios de las celdas de sus Excel: `texto_comentario()` en importar_excel.py (clásicos y encadenados) →
  `serie.nota`; `ponerNotas()` en importar.js los añade también a lo ya cargado (misma sesión, ejercicio y serie
  por orden). Hay que volver a cargar el JSON en Ajustes → Cuenta.
- Descanso: la barra se va sola a los 3 s de acabar.
- Temas: fuera Heavy metal (también su vídeo; `metal` guardado vale como «Como el móvil»), bola de discoteca junto
  al nombre en el ochentero (`.marca-app::after`), lluvia de letras de Matrix al cambiar de pantalla en el tema
  Terminal (`lluvia-matrix.js`, nada con «reducir movimiento»). Botones del mapa más cortos («Esta semana», «Menos
  entrenado»).

## Ronda 0.67.0 (26-10-2026): 1RM de las 3 últimas máximas y test de atención

- 1RM de referencia (`rmReciente`, `rmDelEjercicio` en calculos.js): con series máximas, manda la mejor de las 3
  últimas sesiones con máxima (`MAXIMAS_QUE_CUENTAN`); la de hoy cuenta como una de ellas. Un día malo no baja el
  peso. En el entreno, junto a «Tu 1RM», el récord de siempre para comparar (`records`). «Cambiar» sale siempre: un
  1RM puesto a mano hoy manda en ese entreno (salvo una máxima apuntada después).
- Test de atención (PVT) en el Diario, hecho por la conversación del sueño y publicado desde aquí: `vistas/pvt.js`,
  esquema v26 (`diario[].pvt[]`, `perfil.avisarPvt`, `perfil.avisarPvtHora`), aviso de la mañana en Ajustes →
  Descansos (`avisoTestAtencion` en ajustes.js) y tarjeta en Hoy. Sin `periodicsync` en sw.js: el aviso solo llega
  con la app abierta. Reparto con esa conversación: sueño suyo, ejercicio mío; ella avisa y yo publico.
- 0.67.1 (27-10-2026): presentación más grande (escena al 140 %), sin salto al arrancar el vídeo (index.html pone
  `--ajuste-video` = cuánto se estira el vídeo de 360 × 780 para llenar la pantalla, y la escena de antes se escala
  igual) y nítida (vídeos a 1080 × 2340 y crf 30, unos 30 KB). Bilbo: sin un ciclo de 3 sesiones que valga, el
  siguiente empieza con el peso con el que hiciste las repeticiones de tope en una Bilbo de los últimos 3 meses
  (`pesoBilboDemostrado` en ciclos.js, Excel incluidos): la fórmula se queda corta con muchas repeticiones. El ciclo de
  banca de Dan, rehecho en su cuenta desde 55 kg (su 55 × 25 del 06-10). Almacén `entreno-imagenes-45` (vídeos nuevos).
- 0.67.2: al dejar completo el diario de sueño de la mañana, si aún no hay test de atención, un cartel con cuenta
  atrás de 5 s lo arranca solo en el modo de 5 min («Ahora no», la ✕ o tocar fuera lo quitan hasta el día siguiente;
  lo «ya ofrecido» va en localStorage). Hecho por la conversación del sueño (vistas/pvt.js y vistas/diario.js).
- 0.67.3: textos de la línea base del test de atención aclarados (Dan no entendía «primeros 21 días… hacen falta 5»):
  la base son los primeros 5 tests y 21 días es el plazo para hacerlos. Hecho por la conversación del sueño.

## 0.67.4 (27-10-2026): correcciones de contenido de las dos rutinas de flexibilidad

Hecha desde la conversación «Investigación flexibilidad», tras las notas de Dan del 26-27/10 al probarlas. Solo
contenido: plantillas.js (las dos suben a version 2), catalogo.js, version.js, sw.js y este archivo. Lo que es de la app
(series por lado, pedir la medida, imágenes, casa/gimnasio, actualizar las copias de Dan) va como encargo aparte.
- Nuevo ayudante `reps(n, min, max)` en plantillas.js: repeticiones sin peso con progresión libre («Solo apuntar»).
  La meditación usaba `series()`, que ponía «Sube el peso al completarlas» en ejercicios sin peso.
- `movilidad-para-meditar`: una serie por lado en todo lo unilateral (flexión lateral de cuello, trapecio, elevador,
  CARs, 90/90, tobillo, sofá, paloma; búlgara 4 series, 2 por lado); isométricos de cuello separados en hacia delante,
  hacia atrás y lateral (2 series); la extensión torácica sobre rodillo pasa a «Extensión torácica en silla» (Dan no
  tiene rodillo); Y-T-W de pie en bisagra de cadera; gato-camello con manos y rodillas quietas; «En casa».
- `flexibilidad-spagat-y-hombro`: notas por lado; psoas con la rodilla apoyada en un cojín; apertura lateral sentado
  sobre cojín (menos de 90° es normal); dorsal = hombro por encima de la cabeza, no Balasana; prueba del split 2 × 30 s,
  una por pierna, medida con cinta desde cualquier altura; el descanso entre series solo para cambiar de lado (0-10 s).
- catalogo.js: «Isométrico de cuello hacia delante», «Isométrico de cuello hacia atrás», «Extensión torácica en silla»
  (las tres sin imagen todavía); Y-T-W pasa de material «suelo» a «libre».

## Ronda 0.68.0 (27-10-2026): estiramientos por lado y con su medida

Encargo de la conversación de flexibilidad tras la prueba de Dan (notas en su To Do). Esquema v27 (todo opcional).
- **Prehechas de lista que se actualizan**: `plantillaNueva` ya no exige `texto`; `diasDePlantilla()` (plantillas.js)
  monta los días con las series de cada ejercicio (propias si el ejercicio no tenía, si no «solo de esta rutina») y
  `actualizarDesdePlantilla` la usa igual que el texto, con `reutilizarPlanes` (que ahora casa una serie sin lado con
  una nueva con lado y le pone el lado). `anadirPlantilla` guarda `versionPlantilla` también en las de lista.
- **Lados** (`plan.lado` 'izquierda' | 'derecha'): `porLado([...])` (todas las de un lado y luego las del otro) y
  `alternos([...])` en plantillas.js; «por lado / por brazo / por pierna» en el texto de una rutina (`forma.porLado`,
  `crearPlanesRapidos` duplica cada serie). La serie enseña «Lado izquierdo» (`.insignia-lado`) y el contador «Serie
  1 de 6 · izquierda»; `resumenPlanes` dice «3 × 45 s por lado». De izquierda a derecha del mismo ejercicio no hay
  descanso. Prehechas con lados: las dos de flexibilidad (versión 3), «Flexibilidad: tres sesiones» (2), PPL Heavy
  Duty de 3 días (2), 5/3/1 (2), calistenia (2) y «Fuerza sin máquinas» (9: el pájaro, «2 × 12-15 por brazo»).
- **Medidas de estiramientos** (`web/js/medidas-estiramiento.js`, `medidaDe`, `medidaApuntada`): una línea por
  estiramiento con qué medir y cómo (cm o escala de la mano); los que no tienen medida sencilla no piden nada.
  `ej.estiramiento.medida` (elegible en la serie, «Cómo se mide») manda. Fuera las ayudas en chips de la serie.
  Al acabar el reloj de un estiramiento con medida, `pedirMedida` la pide antes de pasar de postura («Luego» la
  deja para la casilla de la serie).
- Empezar otra serie (escribir en ella o arrancar su reloj) con el descanso en marcha cuenta como saltarlo
  (`saltarDescanso` en descanso.js). Descanso entre estiramientos por defecto 10 s (antes 20).
- **Dónde**: al empezar sale «¿Dónde entrenas hoy?» si tienes dos sitios o más (la propuesta, primero);
  `sedeInicial` propone «Casa» en las rutinas de estirar, movilidad o yoga, y las prehechas de flexibilidad nuevas
  van con la sede de casa.
- «Hoy: 30 min:s» → «Hoy: 30 s» (`conUnidad`/`rangoConUnidad` en `lineaSugerenciaBase`).
- OJO al editar con `python - <<'EOF'` desde la herramienta: «\b» y «\n» llegan como «\b» y «\n» (un retroceso o un
  salto de línea de verdad). Para reemplazos con barras, script en el scratchpad con Write.
- 0.68.1: dibujos de sus rutinas de estirar (Gemini, todos con la cabeza lisa): gato-camello con la espalda muy redonda y muy
  hundida y manos y rodillas quietas, Y-T-W de pie en bisagra de cadera, extensión torácica en silla (nuevo), flexión lateral
  de cuello activa (la IA inclinaba las dos cabezas al mismo lado: la segunda figura es la primera en espejo), CARs de cadera
  vistos desde atrás, psoas con la rodilla de atrás en el suelo sobre un cojín, apertura lateral moderada sobre un cojín e
  isométrico de cuello hacia delante (nuevo, mano en la frente). «Isométricos de cuello» (ahora el lateral) usa el dibujo de
  Everkinetic de la flexión lateral, y «hacia atrás», el que tenía antes. Lo de antes, en `imagenes-ia/antes-27-10/`; los
  intentos malos, en `descartes/`. Para quitar orejas, lo que funciona: conversación NUEVA de Gemini con el dibujo adjunto y
  «Haz un dibujo nuevo a partir de este, idéntico en todo… cambia SOLO las cabezas»; en la misma conversación se inventa otro
  dibujo. La descarga más fiable: clic en la imagen (abre el editor) y su botón de descargar arriba a la derecha.
  `creditos.json` se ajusta a mano tras procesar (el procesado deshace los cinco «-completo»). Almacén `entreno-imagenes-46`.
- 0.68.2: más dibujos de sus rutinas de estirar que eran muñecos: retracción cervical, rotación externa (codos pegados) e
  interna (con toalla) de hombro, tobillo con la rodilla a la pared, deslizamientos neurales ciático y cervical (cabeza
  hacia el brazo y lejos de él: la de una figura se pasó a espejo centrada en el cuello) e isométrico de flexión plantar.
  Gemini no supo 90/90, rotación torácica a cuatro patas ni sentarse sobre los talones (dedos del pie): siguen los muñecos;
  apuntado en `imagenes-ia/pendientes.md`. Almacén `entreno-imagenes-47`.

## Ronda 0.69.0 (27-10-2026): ideas de Lyfta y presentación

Esquema v28 (`medidas[]`, `fotos[]`, y en el perfil `medidasPropias`, `recordsHoy`, `retos`; `fusion.js` funde
`medidas` y `fotos` como las demás colecciones).
- **Tira de abajo** (`vistas/tira.js`, `tiraInferior`, clase `hay-tira` en body, que app.js quita al cambiar de
  pantalla): Cuerpo (Resumen, Récords, Medidas, Fotos; rutas `#/cuerpo/<apartado>`), Historial (Lista, Calendario con
  racha de semanas, `#/historial/calendario`) y los filtros de Ejercicios. Dan eligió «tira en varias pestañas».
- **Filtros de ejercicios** (`barraFiltros(…, { tira, junto })` en selector-ejercicios.js): arriba solo el buscador,
  «+ Nuevo» y cómo ver la lista; abajo Músculo, Equipo, Función y Orden, cada uno abre una hoja con dibujos. Equipo sale
  del material (`EQUIPOS`, `equipoDe`, iconos nuevos en iconos.js). En las ventanas (elegir ejercicio) van en una fila.
- **Muñeco recortado** (`musculoRecortado(claves, { vista, lado })` en musculos.js): busca dónde está el músculo en su
  capa y encuadra un cuadrado alrededor. `siluetaCuerpo({ lado: 'izq' | 'der' })` colorea solo un lado (el de la
  persona). Clases `principal` (rojo) y `secundario` (azul).
- Ficha del ejercicio: «Músculos que trabaja», el muñeco grande con principales y secundarios. Equilibrio en «Músculos»:
  el trozo de muñeco de cada zona alrededor de la araña.
- Resumen de Cuerpo: tarjetas que se deslizan con entrenamientos, volumen y duración de 12 semanas frente a las 12
  anteriores (`cifrasPorSemanas` en records.js; sin horas apuntadas, la de duración no sale).
- **Récords** (`web/js/records.js`: `recordsDe`, `tiposDe`, `TIPOS_RECORD`: 1RM, más peso, más repeticiones, volumen en
  una serie y en un día, tiempo, distancia). Página en Cuerpo y tarjeta en Hoy con los básicos por defecto o los que
  elijas («Elegir cuáles» → `perfil.recordsHoy`). **Retos del mes** a tu medida en Hoy (`retosDelMes`: tu media de los
  tres meses anteriores + 10 %, redondeado), se quitan con ✕ o en Ajustes → Personalización.
- **Medidas** (`vistas/medidas.js`): peso (sigue en `perfil.pesos`), grasa, kcal, perímetros con lado y altura, más las
  tuyas; masa magra calculada. **Fotos de progreso** (`web/js/fotos.js` + `vistas/fotos-progreso.js`): reducidas a
  1280 px, en IndexedDB `entreno-fotos` y en la carpeta de la app de Drive (`drive.descargarBinario`, `subirPendientes`
  tras cada sincronización); comparar dos (mantener pulsada o «Comparar»). «Borrar todos mis datos» y «Eliminar mi
  cuenta» borran también las fotos.
- Fuera los títulos que repiten la pestaña (Ejercicios, Historial, Cuerpo, Ajustes, Aprender y Diario).
- Mancuernas y un solo lado: la casilla del peso dice «kg ×2» o «kg/lado» con su «?» (`etiquetaPeso` en sesion.js);
  fuera la línea aparte.
- Presentación: la pesa entra botando desde la izquierda, ya a su tamaño (fuera el salto hacia atrás encogiendo), y caja
  y pesa más grandes. El vídeo salía a un tercio de tamaño: a `video_presentacion.py` le faltaba la etiqueta viewport y
  Chrome pintaba a 980 px de ancho. Vídeos rehechos. Almacén `entreno-imagenes-48`.
- 0.69.1: dibujos de IA para 35 de los 37 ejercicios que seguían con muñeco en vector (auditoría en `imagenes-ia/cola.md`,
  «Muñecos que faltan»; HIIT y Tabata se quedan con muñeco, son conceptos, y la tortuga tumbada no salió), cara lisa
  en 8 más y orejas fuera en 10 (sentadillas, boxeo, burpees, plancha, bici…). Hip thrust pasa al dibujo de ChatGPT
  (`usar: ia`). Flojos, para su revisión: press Arnold (codos abiertos), movilidad de muñeca (dedos hacia delante),
  rotación tibial (flechitas), libro abierto (esterilla torcida). Lo de antes, en `imagenes-ia/antes-27-10/`.
  Almacén `entreno-imagenes-49`.
- 0.69.2 (28-10-2026, urgente): el entreno no se abría («Maximum call stack size exceeded»): en la 0.68.0 un reemplazo
  global dejó `conUnidad` llamándose a sí misma en `lineaSugerenciaBase` (sesion.js); salía en cuanto una serie tenía
  objetivo. Ver en grande: en vertical se desliza dentro del cartel (el cuerpo de espaldas quedaba cortado debajo) y lo
  de detrás ya no se mueve (`body:has(.modal-fondo)`). Pestañas renombradas: Hoy → «Entrenar» y Diario → «Sueño».
- 0.69.3: los últimos muñecos en vector con dibujo por alias en creditos.json: HIIT = burpees, Tabata = jumping jacks,
  «Dislocaciones con pica» = rotaciones de hombro con palo y rodillas al pecho tumbado = Apana (el mismo dibujo).
  Solo queda la tortuga tumbada (Supta Kurmasana). Almacén `entreno-imagenes-50`.
- 0.69.4: tortuga tumbada (Supta Kurmasana) con dibujo de Gemini, por fin: con la lámina del libro de Kaminoff de modelo
  (`imagenes-ia/arreglos/modelo-tortuga-tumbada.png`, fuera de Git) y después la cabeza lisa en conversación nueva. Ya no
  queda ningún ejercicio con muñeco en vector. Almacén `entreno-imagenes-51`.

## Ronda 0.70.0 (28-10-2026): cribado del sueño

Esquema v29. Hecho por la conversación del sueño y publicado desde aquí: cribado del sueño (22 preguntas de sí o no,
una sola vez, desde la pestaña Sueño; `vistas/cribado.js`, preguntas y veredicto en `diario.js`) para descartar apnea,
piernas inquietas, nariz y sustancias antes de tocar las horas; da avisos con prioridad y fuente, nunca un diagnóstico.
La línea base del test de atención deja de tener plazo: son los primeros 5 tests, lleguen cuando lleguen, con aviso si
quedan repartidos en más de 21 días. `cribadoSueno` va en la raíz de los datos: `fusion.js` lo funde con `SUELTOS`
(si no, al juntar el móvil con Drive se perdía el de un lado).

## Ronda 0.71.0 (28-10-2026): sus notas de la sesión de yoga

Esquema v30 (`sedesBasicas` en esquema.js: Gimnasio, Casa y Calle de serie, el que falte por tipo).
- «¿Dónde entrenas hoy?» solo la primera vez que haces una rutina: la respuesta se guarda en `rutina.sedeId` y las
  siguientes empieza ahí (se cambia con el sitio de arriba del entreno). Sin rutina, no pregunta. El cuestionario usa
  el sitio de ese tipo en vez de crear otro.
- Estiramientos en el entreno (`camposEstiramiento` en sesion.js): la medida (cm o mano) y la **ayuda** (ladrillo,
  pared, cinta, silla, goma…; varias a la vez, `elegirAyudas`) en casillas como las demás; la técnica debajo, en una
  línea que abre todas con su explicación (`elegirTecnica`); «Cómo se mide» ya no sale en cada serie: está en el «?» de
  la línea «Mide…» y vale para el ejercicio. La escala de la mano, en rejilla de dos columnas.
- Descanso entre estiramientos: la barra dice «suelta, respira y colócate» y, la primera vez de cada entreno, un aviso
  explica qué hacer en ese rato.
- 0.71.1: histórico del test de atención (`vistas/historico-pvt.js`, hecho por la conversación del sueño), en un cartel
  con «Ver el histórico» desde la tarjeta del test en Sueño. Cada duración por separado (la de 3 min no correlaciona con
  la de 10: Antler 2022), la velocidad de respuesta como medida principal en vez de los lapsos (Belenky 2003) y el límite
  del 11,5 % dibujado, que es el cambio mínimo detectable (Thompson 2022). `graficaLineas` admite `decimalesY` (por
  defecto 0, así que las gráficas de ejercicio no cambian).
- 0.71.2 (29/30-10-2026): repaso de dibujos tras su séptima revisión. Todas sus notas de todas las rondas (colecciones
  `comparar` y `revision`) cruzadas una a una con lo publicado; las que seguían sin hacer, en `imagenes-ia/cola.md`
  («Repaso del 29-10»). Mini teletransportes: `herramientas/buscar_saltos.py` mide en todas las animaciones si lo quieto
  coincide mejor desplazado 1-6 px; ~45 reencajados (los press, curls, jalones, cuello, máquinas…: entradas del 29-10 en
  `REENCAJAR`, con `fijo_desde` también para los de Everkinetic) y `herramientas/escalar_encajar.py` para los que además
  cambian de tamaño (press de hombro en máquina, escalera, face pull, elevación de piernas). Superman y puente de glúteo
  enseñaban el de Everkinetic aunque Dan eligió el nuevo (`usar: ia`). Con Gemini: fondos asistidos sobre la máquina de
  las dominadas asistidas, fondos con lastre (cinturón y disco sobre el completado de los negativos; nueva petición),
  dominadas asistidas sin los dos agarres, elevaciones laterales con los pies apoyados, supinas con el mismo agarre
  (segunda figura estrechada a mano), cara lisa en montaña, vela, triángulo y multipower. A mano: barra quieta y sin
  orejas en dominadas y negativas, trozo de pesa en encogimientos, orejas (`herramientas/quitar_orejas.py`, cabezas de
  frente) en elevaciones laterales, encogimientos, polea lateral y remo de cardio. Todo lo retocado a mano, en
  `CONGELADOS`. OJO: Pillow no da la duración de un fotograma WebP sin `load()`; las duraciones se leen con seek + load
  (mountain climbers va a 450/300 ms). Almacén `entreno-imagenes-52`.

## Ronda 0.72.0 (30-10-2026): sus notas de la página de pruebas 0.71

- Entrenar sin «Últimos entrenamientos» (ya están el historial y lo que toca hoy). Medidas sin «Ingesta calórica»
  (Dan: «para eso ya está MyFitnessPal»).
- Músculos secundarios en amarillo (`--mapa-ambar`), como en el mapa, no en azul.
- `musculoRecortado(…, { encuadre: 'cerca' | 'normal' | 'entero', ambosLados })`: los filtros de músculo, de cerca;
  «Todos», el cuerpo entero en rojo; muslos y pantorrillas de Medidas, centrados entre las dos piernas. Equilibrio:
  los trozos de muñeco más grandes y sin nombre.
- Filtro de equipo rehecho: balón, rueda, cajón, comba, cuerdas y saco por separado; nadar y el monte van a «Sin
  material»; dibujos nuevos de polea y esterilla; «Todos» con tres dibujos; solo salen los equipos que tiene algún
  ejercicio.
- Atrás del móvil cierra el cartel de arriba (`modal()` deja una entrada en el historial; `cerrarCarteles()` en ui.js
  para cerrarlos por código sin dejar entradas sueltas). Ver en grande sin bailar de lado (100 % en vez de 100vw).
- Ajustes: «Dónde entrenas» y «Ejercicios borrados» ya no se cierran al añadir o recuperar (el título llevaba el número
  y el apartado se recuerda por su título).
- Descanso: empezar la serie siguiente lo quita en silencio, sin proponer cambiar el ajuste (`saltarDescanso`).
- Calendario: el ✓ de la derecha, explicado (semanas con algún entreno, las de la racha).
- «Por lado» no le salía porque su rutina de flexibilidad es anterior a los lados y no la había actualizado: con
  «Actualizar mi rutina» las series salen por lado (comprobado sobre una copia de sus datos).

## Ronda 0.73.0 (02-11-2026): su entreno del 30-10 (pierna, día 4)

- **Actualizar una rutina ya no crea series nuevas sin historial** por un detalle: `reutilizarPlanes` (plantillas.js)
  hace una segunda pasada con `firmaSuelta` (sin recámara, prehecho ni semanas del 1RM) y la serie de antes toma la
  regla nueva conservando su id. Con «10-15» → «10-15 con 1 en recámara» el gemelo y la sentadilla salían sin «la
  última vez». Si aun así una serie no tiene historial propio, la línea dice «La última vez (fecha), en esta serie: …»
  con la serie del mismo puesto del último día (mejor el mismo día de la rutina; `ultimaEquivalente` en sesion.js).
- Debajo de lo que toca: «Con tu 1RM de X kg, con P kg te salen unas N al fallo; N+1 lo superan» (`repsQueSalen`).
- **1RM**: un 1RM puesto a mano hoy lo sube una serie apuntada después que dé más (`masFuerteDespues` en
  `rmDelEjercicio`); la cabecera dice «Hoy vas más fuerte: pasa de A a B» con «Volver a A» en vez de «Cambiar»
  (`guardarRM`). El récord de 1RM prefiere series de 12 o menos sin Bilbo (una Bilbo de 30 daba 184 kg en sentadilla).
- Cambiar tú el peso de una serie lo pasa a las de debajo con la misma regla cuyo peso puso la app.
- Tras la prueba de 1RM, las series de la misma regla con la casilla de peso vacía se rellenan (curl femoral).
- Comparaciones: «frente a esta serie la última vez» sin calentamientos (salía ▲ 217 % frente a 20 × 14) y esperando a
  la recámara; el resumen al terminar compara con el mismo día de la rutina y dice con qué fecha y cifra; el consejo
  «lleva 3 sesiones sin superar tu 1RM» solo cuenta sesiones del mismo día de la rutina.
- Dibujos: 11 reencajados con `escalar_encajar.py` (ahora resta la tinta que no coincide y no deja salir nada del
  lienzo; `--salida` para probar), rotaciones de hombro con palo sin suelo ni orejas, isométricos de cuello quietos.
  Almacén `entreno-imagenes-53`.
- 0.73.1: los pesos de una máquina se pueden escribir todos de golpe separados por espacios (su curl femoral va en
  libras: 4,5 9 14 18 23 29 36 43…, sin paso fijo); medida para paloma, psoas en zancada, dorsal, 90/90, héroe tendido y
  sentadilla cosaca (`medidas-estiramiento.js`, de su To Do: «muchos siguen sin medición, como Eka Pada»). En sus datos:
  el 16-10 de «Elevaciones de piernas» pasado a «Elevación de piernas colgado» (con su fracción del peso, 29,8 kg).

## 0.73.2 (02-11-2026): «Movilidad para sentarse a meditar» versión 4

Desde la conversación «Investigación flexibilidad», tras el repaso de Dan del 28-10 al 01-11. Solo plantillas.js,
version.js, sw.js y este archivo. La de spagat no cambia (sigue en versión 3).
- Día B sin fuerza: fuera sentadilla búlgara, elevación de gemelos y tobillo con rodilla a la pared (le era fácil).
  La cosaca se queda sin peso, lenta y sin cansarse. Entran sentadilla profunda mantenida (Malasana, 2 × 60 s, el tobillo
  con carga) y figura de 4 (por lado, 45 s); mariposa a 2 × 45 s. El día era corto: ahora unos 15 min.
- Día A: hombro por encima de la cabeza con «Rotaciones de hombro con palo» (2 × 10, ya tiene medida). El pasivo va
  en la rutina del spagat (dorsal).
- Tobillos: «Flexión y extensión de dedos del pie» pasa de series() a reps(): ya no queda ningún series() en las dos
  rutinas de estirar, así que nada dice «sube el peso».
- 0.73.2 (hecho por la conversación del sueño): el cartel del test de atención da dos cifras con su nombre: la del
  test de hoy (informativa, no tiñe nada) y la de la media móvil, que es la que manda y lleva el umbral de
  `CAMBIO_REAL_PVT`. Las horas del diario se escriben en dos casillas h/min separadas por dos puntos, nunca con
  `input type="time"`: su selector corta el botón «Establecer» en el móvil.
- 0.73.3: solo sube la versión. La rutina de meditar (conversación de flexibilidad) y lo del sueño salieron los dos como
  0.73.2, y un móvil que ya tuviera la primera no habría cogido la segunda. Antes de publicar, mirar `git log` por si
  otra conversación ya ha usado ese número.

## Ronda 0.74.0 (02-11-2026): su borrador 15

`datos-privados/rutina-dan-borrador-15.md` sustituye al 14 (hecho por la conversación de hipertrofia tras el entreno
de 90 min del 30-10). Prehecha «Fuerza sin máquinas» versión 10: básicos pesados con máxima + 2 bajadas (banca, la 2.ª
con serie descendente; militar del día 3, máxima + 1 con descendente), Bilbo + 1 normal (con descendente en militar día 1
y banca día 3), accesorios 1 serie + descendente, fuera el pájaro del día 1, negativas 2 × 3-5, rumano 2 × 6-8, 2 en
recámara en todo lo normal, elevación de piernas colgado 2 × 5-8, «Carrera» de calentamiento.
- Doble progresión: en una serie descendente solo cuenta la parte normal (el primer tramo) para subir (`parteNormal` en
  `sugerenciaSerie`), y dos sesiones seguidas por debajo del mínimo del rango con el mismo peso bajan un salto (`baja`).
- La regla 7 del borrador («los kilos de la sentadilla del día 4, la normal tras la Bilbo y el rumano salen de la
  última vez de ese mismo día») ya la cumple la doble progresión: cada día de la rutina tiene sus propias series, con su
  historial. La primera vez, el peso sale del 1RM (el que da el máximo del rango con 2 en recámara, ~70-75 %).
- El paso de 2 × 5-8 a 2 × 8-12 en las elevaciones no es automático: lo dice la nota.

## Ronda 0.75.0 (03-11-2026): objetivo de hoy y su remo de 60 kg

- Esquema v31: `plan.sigueA` (opcional). Una serie de rutina que nunca se ha hecho sigue el historial de la del mismo
  puesto el último día terminado de ese día de la rutina (`enlazarPorPuesto` en esquema.js, lo usan la migración y
  `actualizarDesdePlantilla`). A Dan, la serie normal del remo cambió de regla, se quedó sin «última vez» y la app le
  puso el peso del 1RM para 10 (60 kg) en vez de los 67,5 de la última vez.
- Borrador 15, ampliación 2: «Objetivo de hoy» con kilos, repeticiones y recámara. Doble progresión: los kilos de la
  última vez y una repetición más sin pasar del tope (`esfuerzoObjetivo` siempre); al subir o bajar, el mínimo. Máxima:
  1-2 dejando 1-2 y «Tu máxima anterior». Bajadas: «3-5 dejando 2, las que salgan». Debajo, «Para a 2 del fallo o al
  llegar a N, lo que llegue antes; apunta la recámara real». Los grises de las casillas son el objetivo de hoy
  (`objetivoHoyDe`) y la recámara de la regla.
- Tipo de serie: «Ciclo Bilbo» (o el nombre de su ciclo, `nombreCiclo`) y sin la opción «Programación: Ciclo», que
  salía repetida. La línea del ciclo dice «Bilbo · ciclo 1 · sesión 3».
- Saludo sin frases motivacionales: solo «Hola, Daniel.».
- «¿Cómo llegas?» pregunta también por los músculos del último entreno terminado de la semana, aunque la app los dé
  por recuperados.
- 0.75.1: el «67,5 × 6» que le salía en el remo moderado era una bajada del día de remo pesado: `ultimaEquivalente`
  (sesion.js) ya solo mira el mismo día de la rutina. El 60 kg era el peso correcto del 1RM para 8-10 con 2 en
  recámara. Rutina versión 11: la normal del remo y del militar del día 1 pasan a 6-8 (Dan: «6-8 o menos, para ir
  por fuerza»). En sus datos: esos planes a 6-8 y las dos series de remo del 03-11 sueltas de su plan
  (`planIdAntes`), así la próxima vez el peso sale del 1RM para 8 (65 kg); siguen contando para el 1RM.

## Ronda 0.76.0 (04-11-2026): el hombro, en dos

Dan: «el hombro está en amarillo y no he hecho nada de hombro, especialmente hombro medio». Era la banca, que lleva
el hombro de secundario, y el muñeco pintaba delantero y lateral juntos. Esquema v32: `hombro` es ahora el hombro
delantero y entra `hombroLateral` (capa propia en `dibujar_capas_extra.py`, el borde de fuera de la cabeza del hombro
visto de frente). Catálogo y migración: elevaciones laterales solo al lateral, remo al mentón y jumping jacks al
lateral, los press por encima de la cabeza (militar, de hombro, Arnold, tras nuca, pica, pino) con el lateral de
secundario; objetivos, ritmo de recuperación y sensaciones del hombro copiados al lateral. Equilibrio, medidas y el
consejo de empuje/tirón cuentan los dos. Almacén `entreno-imagenes-54`.

## 0.77.0 (08-11-2026, conversación del sueño)

Dos tests de atención al día (mañana, a los 45 min de la hora objetivo de levantarse, y tarde, aviso propio a las
18:00), cafeína antes del test, pulso mínimo de la noche y audio de hipnosis en el diario. Esquema v33. Dueña de
vistas/pvt.js, diario.js y su parte de ajustes.js: la conversación del sueño.

## Ronda 0.78.0 (08-11-2026): borrador 16 y presentación más corta

- `datos-privados/rutina-dan-borrador-16.md` sustituye al 15. Prehecha «Fuerza sin máquinas» versión 12: 2
  aproximaciones en el primer básico de cada día (barra × 5 = 30 % y 70 % × 2), dominadas en racimo 4 × 1-2 también el
  día 1 (fuera las negativas), fuera los fondos negativos del día 3, días de 65-70 min, y en los accesorios el final de
  la serie a elegir cada día. Aprender («Cómo calentar», «Cómo progresa esta rutina») al día con el borrador 16.
- Entreno: en los accesorios (series con descendente de un ejercicio sin Bilbo ni series según el 1RM,
  `descendenteOMio`), la cabecera de la serie lleva «Descendente / Miorrepeticiones» con su «?» (`finalDeLaSerie`).
  Miorrepeticiones = la serie normal y 3 miniseries de 5 como objetivo con el mismo peso; las bajadas de antes se
  guardan en `serie.tramosDescendente` mientras tanto. Solo la parte normal (tramo 0) cuenta para subir el peso.
- Presentación a 1,75 veces (`VELOCIDAD` en presentacion.js: 2,5 s en vez de 4,4; vídeo con `playbackRate`, la
  animación CSS con el `playbackRate` de cada animación y los sonidos divididos), la escena oculta hasta que arranca
  (se veía quieta un momento y luego empezaba: «sale a medias y luego entera») y sin repetir si ya hay una en marcha.

## 0.79.0 (08-11-2026, conversación del sueño)

Qué audio de hipnosis se puso cada noche (`audioVersion`) y la tarjeta «Ilusiones» (nivel 1-6 y cuatro notas de 0 a
3) en el diario. Esquema v34.

## Ronda 0.80.0 (09-11-2026): el test de atención, a los 45 min de levantarse de verdad

Pedido por la conversación del sueño y encargado aquí por Dan. Esquema v35.
- `horaAvisoPvt(datos, fecha)` (diario.js): hora fija de Ajustes si la hay; si no, la hora de «levantado» del diario
  de ese día + 45 min (`AVISO_PVT_TRAS_LEVANTARSE_MIN`); si aún no la ha apuntado, la hora objetivo del perfil + 45.
- `listoParaPvt()` y `VENTANA_PVT_MANANA_MIN` (120): el test de la mañana toca entre 45 min y 2 h 45 min después de
  levantarse. El cartel con cuenta atrás de la 0.67.2 (`ofrecerPvtTrasDiario`) ya no arranca el test antes de los
  45 min: dice a qué hora toca y deja el aviso puesto; pasada la ventana, hoy ya no lo ofrece. La tarjeta de Hoy dice
  «a partir de las HH:MM».
- Cada test guarda `minTrasLevantarse` (`minutosTrasLevantarse()`, null si no hay hora apuntada).

## 0.86.2 (09-11-2026): equilibrio sin dibujos montados

Los trozos de muñeco alrededor de la araña de «Equilibrio» se montaban unos encima de otros (en el ordenador y peor en
el móvil). Ahora van en redondeles cuyo tamaño y distancia salen del número de zonas (`arana()` en vistas/equilibrio.js:
diámetro = 92 % de la distancia entre vecinos, sin tocar la red); comprobado a 375 px, 12 zonas, ninguno se toca.

## Auditoría con Fable (noche del 11 al 12-11-2026, sin Dan)

Encargo de Dan: que la app sea más intuitiva que Hevy sin perder lo complejo, comprobar lo que mandó corregir y limpiar.
Para volver a como estaba antes de la auditoría: etiqueta `v0.86.3-antes-auditoria`. Cada ronda es un commit que se
deshace solo con `git revert`. Informe con capturas: https://claude.ai/artifact/6WHq2fAbLuBEo6x4CdT21K. Para probar a
375 px con capturas fiables se usó un Chrome sin ventana manejado por código (el panel integrado las recorta); sin Node,
la carga de todos los módulos se comprueba importándolos en ese Chrome antes de publicar.

### 0.87.0: el primer entreno, sin carteles ni párrafos

Recorrido de alguien nuevo (modo prueba): antes había 7 tarjetas y 9 botones en «Entrenar», dos carteles tras elegir el
primer ejercicio y 1800 px de cosas por encima de las casillas de la primera serie (ahora, unos 700). Ahora:
- Bienvenida: «Entreno», una frase y una línea sobre Drive. Modo prueba: cartel corto y, en Inicio, una línea con
  «Guardar en Google».
- Inicio (`inicio.js`): saludo, lo que toca (o «Empezar entrenamiento») y debajo lo demás. Sin rutinas, «Rutina
  recomendada» con «Usar esta rutina», que la añade de un toque (`anadirPlantilla`). Instalar, avisos del descanso y «Poner
  mi peso» van debajo de lo principal; la recuperación y la pregunta de avisos solo salen cuando ya has entrenado; fuera
  la pista «hoy» y el consejo del peso repetido.
- Entreno (`sesion.js`): un ejercicio de la lista general entra sin preguntar; el entreno vacío dice «Empieza por un
  ejercicio»; la vista se pone sola (la de la última vez o «un ejercicio cada vez») y el cartel «¿Cómo quieres verlo?»
  solo sale si se marca en Ajustes (`perfil.preguntarVista === true`; se cambia con el ojo o en «⋯»); «¿Cómo llegas?»
  sale plegado en una línea para quien nunca lo ha usado; «¿Dónde entrenas hoy?» solo para quien ha entrenado en dos
  sitios o más; la pregunta de avisos, tras la primera serie; puntitos y pista de deslizar solo con dos ejercicios o más;
  sin línea «Tu 1RM: aún no lo sabe la app» ni casilla «% 1RM» mientras no hay 1RM; fecha, sitio y ojo en una fila;
  cabecera de cada serie en una fila (el tipo dice solo la regla en el móvil); «para a 2 del fallo…» y «con tu 1RM te
  salen N» solo en la serie que toca; dibujo algo más bajo en el móvil (20 % del alto).
- **«✓ Hecho: 60 kg × 8»** (`hechoComoPrevisto`): en la serie que toca, si la app sabe el peso y las repeticiones del
  objetivo (o las de la última vez), un toque la apunta, arranca el descanso y la siguiente pregunta la recámara con
  chips («¿Cuántas te quedaban…?»). No sale en la prueba de 1RM, en ciclos, en máximas ni en series con bajadas: ahí
  cuenta lo que salga y se escribe. Es el ✓ de Hevy.
- **Fallo arreglado (ui.js), venía de la 0.72**: cerrar un cartel y cambiar de pantalla en el mismo toque («⋯ → Ir a la
  app», «⋯ → Terminar entrenamiento», enlaces dentro de un cartel) devolvía a la pantalla de antes y el resumen no salía.
  Chrome lanza un `popstate` al cambiar de pantalla y se contaba como el «atrás» propio del cartel. Ahora `cierres`,
  `urlAlCerrar` y `destinoTrasCerrar` los distinguen por la dirección. Probado con toques reales.
- Una mancuerna no es dos (`conMancuernas` en calculos.js): sentadilla goblet, pullover, «remo con mancuerna», curl
  concentrado y leñador ya no llevan «kg ×2» ni cuentan doble en el 1RM; el salto de peso sigue siendo el de mancuernas
  (`usaMancuernas`).

### 0.87.1: lo encontrado al comprobar las rondas 0.72 a 0.86

Se comprobó cada corrección en la app (modo prueba, 375 px) o llamando a sus funciones con datos montados a mano; la
lista con el resultado está en el informe. Funcionaba todo lo comprobado. Fallos nuevos, arreglados aquí:
- Poner el 1RM a mano en un ejercicio cuya serie es descendente dejaba las bajadas sin peso (`guardarRM` no rehacía las
  series con tramos; ahora sí, si aún no has empezado ninguna bajada).
- El descanso de la última serie seguía contando (y avisando) con el entreno ya terminado o cancelado: `terminar()` y
  `cancelar()` llaman a `saltarDescanso()`.
- La guía de bienvenida: los dos últimos pasos del entreno de prueba no señalaban nada desde la 0.50 (buscaban botones
  que ya no existen); ahora señalan «+ Añadir ejercicio» de la barra y «Desliza para terminar».
- «Paloma real con una pierna (Eka Pada Rajakapotasana)» (la de yoga) no tenía medida; lleva la de la paloma.
- Cifras que se quedaban viejas hasta repintar («Prueba hecha: tu 1RM sale en 79» con la cabecera en 82; «pasa de 60 a
  76»): llevan la marca `data-rm-ejercicio` y cambian a la vez que la cabecera. «Te sale 1» en singular.
- Textos: las tres tarjetas de «primera vez» dicen lo mismo en dos líneas; «Mide…» sale una vez por ejercicio (en la
  serie que toca), no en todas.
- Limpieza: fuera `abrirCronometro` (lo sustituyó el reloj de la serie en la 0.56), `REDONDEOS`, `diasDesdePeso`,
  `e_primeraVez` y 13 importaciones sin usar. `sw.js` lista todo lo que hace falta (comprobado sin conexión, 14
  pantallas). Quedan sin tocar por ser de la conversación del sueño: `huboIlusiones`, `estaSonando`, `faltaCribado`,
  la importación `modoPVT` de historico-pvt.js y un `input type="time"` en Ajustes → Perfil (ella evita ese tipo de
  casilla en el diario porque su selector se corta en el móvil).

### 0.87.2: montar una rutina en tres toques y pestañas a tu medida (esquema v38)

- Editor de rutinas (`rutinas.js`): una rutina nueva ya trae su «Día 1»; las opciones (activa, días fijos, dónde) van
  plegadas debajo de los días con lo elegido a la vista («Opciones: activa · cualquier día»). Un ejercicio recién añadido
  al día ofrece sus series de un toque (`seriesDeUnToque`: 3 × 8-12, 3 × 6-10, 4 × 4-6; en tiempo, 3 × 30 s…) y se
  pliega al elegirlas, así el día queda como una lista; todo lo demás (ciclos, 1RM, descendentes) sigue en «Otras
  series», que abre el asistente de siempre. La nota de cada ejercicio sale recortada en la fila (entera al abrirlo).
- `perfil.pestanasOcultas` (v38, opcional): Ajustes → Personalización → «Pestañas de la barra de abajo» quita Cuerpo,
  Sueño, Historial o Aprender de la barra (`PESTANAS_OPCIONALES` en esquema.js; `pintarNavegacion` en app.js). Por
  defecto se ven todas; la pantalla quitada se abre desde ese mismo sitio y, si estás en ella, su pestaña se ve.
- Avisos de abajo: el texto y la ✕ en la misma fila.

### 0.87.3: tu peso desde la serie y hoja de estilos más ligera

- `pedirPesoCorporal()` en peso.js: el cartel «Tu peso corporal» de Entrenar sale también en la serie que lo necesita
  (botón «Poner mi peso» donde antes decía «pon tu peso en Ajustes») y rellena al guardar las series con tu peso de ese
  entreno.
- Fuera 57 reglas de `estilo.css` de 35 clases que ya no pinta nadie (`franja-calentamiento`, `volver-arriba`,
  `terminar-entreno`, `fila-iconos-entreno`…): 5 KB menos. Comprobado comparando capturas de 16 pantallas antes y
  después, píxel a píxel (solo cambian el fotograma de un dibujo animado y la barra de desplazamiento).
- `web/zz-capas.html` (una página para trazar capas del cuerpo que se coló en la 0.49) pasa a `herramientas/`: ya no se
  publica.
- Barrido a 375 px con todos los plegables abiertos: 19 pantallas sin nada que se salga ni botones cortados. Con el
  oscurecido forzado de Chrome, Inicio y el entreno se leen bien.

### 0.88.0 (experimento, ronda aparte): las series que no tocan, en una fila

En las vistas «un ejercicio cada vez» y «todos los ejercicios», cada serie ocupaba un bloque entero (objetivo, tipo,
casillas…): un ejercicio de cinco series eran tres pantallas. Ahora solo quedan enteras **la serie que toca y la
anterior** (para ponerle la recámara o corregirla); las demás salen en una fila corta, como la tabla de Hevy
(«C · 20 kg × 5 ✓», «2 · 47,5 kg × 3-5», «3 · Serie descendente»), y se abren al tocarlas (`resumida()`,
`filaResumida()` y `seriesAbiertas` en sesion.js; estilos `.serie-resumida`). No cambia nada en la vista «una serie»
(la de Dan), ni en ejercicios de una o dos series, ni en el entreno de prueba del tutorial. El «✓ Hecho» de un toque
tampoco sale ya en las series de bajada («las que salgan»). Para deshacer solo esto: `git revert` del commit de la
0.88.0.

### 0.88.1: el peso que cambias lo siguen las series de debajo

Al comprobar la corrección del 30-10 («si subo el peso, las de debajo siguen»): solo seguían las series cuyo peso salía
del 1RM (`cargaAuto`), no las que lo traían de la última vez, que es lo normal en doble progresión. Ahora siguen también
las que iban con el mismo peso que tenía la casilla antes de tocarla (`cargaAlEntrar`, al entrar en la casilla) y que tú
no has tocado. Pendientes al día en `docs/pendientes.md` (sección 0: lo que la auditoría dejó como propuesta y lo que
hay que decirle a la conversación del sueño).

Cómo se probó todo esto (por si hace falta repetirlo): Chrome sin ventana por el puerto de depuración con un perfil
propio, a 375 × 812 y densidad 2, manejado desde Python con `websocket-client` (el mismo método que
`herramientas/video_presentacion.py`): evaluar JavaScript en la página (los módulos de la app se importan y se llaman
con datos montados a mano), toques y deslizamientos reales con `Input.dispatchTouchEvent`, capturas a página completa,
«sin conexión» con `Network.emulateNetworkConditions` y oscuro forzado con `--blink-settings=forceDarkModeEnabled=true`.
Los scripts están en `herramientas/pruebas/` (con su `LEEME.md`); `comprobar.sh` hay que pasarlo antes de cada
publicación, porque sin Node un nombre repetido o una importación rota solo se ve al cargar la app.

### 0.88.2 (12-11-2026, ya con Dan): «Remo en polea a la cintura» y el aviso del test

- Esquema v39 (`RENOMBRADOS_V39`): «Remo en polea» pasa a «Remo en polea a la cintura» en tus ejercicios (el historial
  va por id), el catálogo, las dos prehechas que lo llevan, lo que viene de los Excel y los créditos de los dibujos (el
  nombre viejo queda como alias). Las herramientas de dibujos (`animar_imagenes.py`, `imagenes_ia.py`,
  `peticiones.json`) usan ya el nombre nuevo.
- El aviso del test de atención a los 45 min **no le llega** a Dan. La hora se calcula bien; lo que falla es el método:
  es un temporizador de la página y el móvil congela la app al apagar la pantalla, así que nunca se dispara. Sin un
  servidor que mande el aviso (push) no tiene arreglo dentro de la app. Las tres salidas están en `docs/pendientes.md`
  (sección 0); no se ha tocado `pvt.js`, que es de la conversación del sueño.

## Ronda 0.89.0 (12-11-2026): avisos a su hora con un segundo Worker

Dan eligió «avisos con Cloudflare» para el test de atención. Matiz de la decisión «sin servidor propio»: los **datos**
siguen sin servidor (dispositivo y Drive); Cloudflare solo lleva dos ayudas que no los ven (el renovador del pase de
Google y este servidor de avisos).
- `herramientas/cloudflare/avisos.js` (Worker `entreno-avisos`): `GET /clave` y `POST /programar { endpoint, avisos:
  [{ tipo, cuando }] }` (el estado completo de ese móvil; lista vacía = quitar). Guarda en un KV (`AVISOS`) la lista
  de avisos pendientes en una sola clave y su par de claves VAPID, que crea él solo (sin secretos a mano). Un cron cada
  minuto (`scheduled`) manda los que tocan como push **sin contenido** (solo firma ES256; nada que cifrar) y los borra;
  los de más de 30 min de retraso se descartan y un móvil que ya no existe (404/410) se quita.
- `web/js/avisos-push.js`: `programarPush(avisos)`. Se apunta al push con la clave pública del servidor (guardada un
  día), no repite lo ya dicho (`entreno-push-estado` en localStorage) y, si el servidor no contesta, no insiste en diez
  minutos. `CONFIG.urlAvisos` solo en la web publicada.
- `pvt.js` (de la conversación del sueño, cambio mínimo): `programarAvisoPvt()` le pasa lo que queda por avisar hoy y
  `quitarAvisoPvt()` lo vacía. El temporizador de siempre se queda como respaldo con la app abierta.
- `sw.js`: `push` enseña «Test de atención» (o «…de la tarde» desde las 15:00) con el mismo `tag` que la app, sin volver
  a vibrar si ya estaba. `avisos-push.js` está en la lista de archivos.
- `privacidad.html` cuenta las dos ayudas de Cloudflare (antes decía «no tiene servidor propio»): **Dan debe leerla**.
- Probado sin Cloudflare: el Worker dentro de Chrome con almacén y servicio de avisos simulados (orígenes, validación,
  reparto a su hora, baja con 410, firma verificada con la clave pública) y el `push` del service worker con
  `ServiceWorker.deliverPushMessage`. **Sin probar**: el envío real (necesita que Dan cree el Worker: cuatro pasos en
  `docs/cloudflare.md`, «Avisos a su hora») y apuntarse desde un móvil.

## Ronda 0.89.1 (12-11-2026): la rutina de Dan en Hevy y las series «como en papel»

Dan pidió meter sus rutinas en Hevy para comparar. Hecho: los cuatro días de «Fuerza sin máquinas» están en su cuenta
de Hevy (creados por la web; apuntar entrenos allí solo se puede en el móvil, así que eso lo tiene que probar él).
- Lo que Hevy admite al montar una rutina: nota por ejercicio, un descanso por ejercicio, tipo de serie (calentamiento,
  normal, al fallo, descendente) y repeticiones o rango. No tiene % del 1RM, ni recámara objetivo, ni ciclos, ni pone
  pesos: todo eso fue a las notas. A mano son unos 25 toques por ejercicio complejo (unos 400 para los cuatro días).
- Lo que Entreno ya hacía mejor: la prehecha entra de dos toques y la rutina pegada en texto, de tres, con sus pesos.
- Lo copiado: en el editor de rutinas, cada ejercicio abierto tiene «O escríbelas como en papel» (`seriesEscritas` y
  `crearEscritas` en rutinas.js): una línea como «calentamiento 1 × 5 al 30 % + máxima 1-2 + 2 × 3-5 al 80 % con 2 en
  recámara, descendente en la última (2 min)» crea todas las series de golpe con el lector de `rutina-texto.js`
  (`analizarRutina`), enseña antes lo que va a añadir y acepta Intro. Y el ejercicio plegado cuenta sus series
  («3 series + 2 de calentamiento») cuando la línea entera pasa de 60 letras.
- Para meter las rutinas en Hevy sin cientos de clics se usó lo mismo que manda su web al guardar (se vio creando dos
  rutinas de prueba a mano); nada de eso queda en el repositorio.

## Ronda 0.90.0 (11-11-2026): lo que Dan marcó en el informe de la auditoría

Dan contestó el informe punto por punto (colección `respuestas` del artefacto). Regla nueva suya: los informes de cambios
van siempre con una imagen a cada lado (antes y después), botones de test y comentario; lo que ya está «comprobado,
funciona» no hace falta que lo marque. Hecho en esta ronda (esquema v40, `perfil.objetivoDiasSemana`, opcional):
- **La serie, en una pantalla** (móvil, entreno en curso): el dibujo va pequeño junto al nombre (al tocarlo se abre
  grande con las estadísticas), la línea de qué toca es una frase («Hoy: 80 kg × 3-5, dejando 2») más lo de la última
  vez, y lo demás («para a 2 del fallo…», «con tu 1RM te salen unas N», el ciclo anterior) va al «?» de esa línea
  (`linea.extras` en `lineaSugerenciaBase`). En el modo «una serie» las casillas y el «Hecho» van antes que el tipo de
  serie, el comentario y la papelera (`cabeceraAbajo`). Cabecera más baja (solo el día de la rutina, en una línea).
- **«Hecho» en todas las series de repeticiones** (`hechoComoPrevisto` + `repsDeUnToque`): un botón por cada número de
  repeticiones del rango («✓ Hecho con 80 kg: ¿cuántas? 3 · 4 · 5»); en un ciclo, el objetivo y los de alrededor; en la
  máxima, 1, 2 o 3. Después, la recámara de un toque (`recamaraDeUnToque`, solo en «una serie») y pasa sola a la
  siguiente: una serie son dos toques. Sigue sin salir en la prueba de 1RM ni en las series con bajadas.
- «Te has saltado N ejercicios» en una línea con «Ver» (la lista y «no avisarme más» van en el cartel).
- La serie de prueba de 1RM lleva tipo, comentario y papelera como las demás.
- Quien empieza de cero (`archivoNuevo`): vista «una serie» y cuatro pestañas (Entrenar, Cuerpo, Ejercicios, Ajustes);
  Sueño, Historial y Aprender se ponen en Ajustes → Personalización. A quien ya usaba la app no le cambia nada.
- Entrenar: la recuperación, justo debajo de lo que toca (Dan: «es una de las mejores características»); sigue sin
  salir a quien no ha entrenado nunca.
- Calendario del historial: objetivo de días por semana (1 a 7), cuatro cifras (semanas seguidas cumpliendo, últimas
  12 semanas cumplidas, días seguidos, entrenamientos del mes) y la explicación en un «?» (`rachaDeSemanas(fechas,
  objetivo)`, `rachaDeDias`, `semanasCumplidas`).
- `campoHora()` en ui.js (dos casillas, sin el selector del navegador): las tres horas de Ajustes y la del
  «entrenamiento de otro día». «+ Añadir sitio» pregunta nombre y tipo. Icono de «Músculo»: un brazo sacando bíceps
  (trazado de Lucide, licencia ISC).
- Con permiso de Dan («corrige todo»), lo que quedaba de la parte de sueño: fuera `huboIlusiones`, `estaSonando`,
  `faltaCribado` y la importación `modoPVT` del histórico.

### 0.90.1 (11-11-2026): Cloudflare, Hevy en el móvil y retoques

- Servidor de avisos creado en Cloudflare (ver `docs/cloudflare.md`): `/clave` y `/programar` responden desde fuera.
  Falta ver llegar un aviso al móvil de Dan con la pantalla apagada.
- Hevy probado en el móvil de Dan con Enlace Móvil (un entreno de prueba, descartado). Lo aprendido está en
  `docs/pendientes.md`, sección 0. Lo que Hevy hace mejor ya está copiado (tabla, ✓); lo que hace peor: con un rango
  apunta el mínimo y no propone pesos.
- Con mancuernas, la casilla del peso dice «kg cada una» (antes «kg ×2», que no se entendía), también en la tabla de
  las bajadas. En los estiramientos por lado, el reloj va justo debajo de «Lado izquierdo» (el tipo de serie, abajo).

### 0.90.2 (11-11-2026): dibujos, lo de la octava revisión que no necesitaba IA

- `herramientas/fijar_zona.py` (nuevo): `ver` (posturas superpuestas en rojo y azul), `medir`/`fijar` (clava una zona:
  los pies, las manos), `dos` (mueve dos puntos a la vez, pies y manos, deformando lo de en medio; `--soporte` deja el
  banco o el suelo en su sitio; `--primera` mueve la primera postura), `congelar` (deja idéntico entre posturas todo lo
  que no se mueve) y `todo` (el congelado a todas las animaciones). (`congelar` y `todo` se quitaron el 15-11-2026: rompían los dibujos; ver la 0.91.8.)
- Aplicado: hip thrust, las tres flexiones, hack, elevaciones colgado, cobra, puente de glúteo y el congelado en las
  221 animaciones. Montados con dibujos que ya había: «Zancadas» (hacia delante), «Dominadas» y «Dominadas supinas»
  (dos vistas alternas, `dominadas-dos-vistas.webp`) y «Colgarse de la barra» de frente. Los de `ia/` tocados a mano
  están en `CONGELADOS` (imagenes_ia.py). Almacén `entreno-imagenes-55`.
- Lo que sigue pidiendo IA (dibujos propios para los alias que no corresponden, caras, búlgara, laterales…) está en
  `imagenes-ia/cola.md`, «Octava revisión» y «Novena pasada». Copia de los dibujos de antes: `imagenes-ia/antes-11-11/`.

### 0.90.3 (11-11-2026): primera tanda de dibujos con Gemini

Goblet, press Arnold, patada de glúteo y abducción en polea rehechos (cabezas y orejas; la abducción, entera); oreja de
las dominadas asistidas borrada a mano; jalón al pecho con la cabeza corregida (`jalon-al-pecho-ek-completo`) y dibujos
propios de «Jalón con cuerda», «Jalón tras nuca» y «Jalón unilateral en polea» (antes llevaban el del jalón al pecho).
`herramientas/procesar_uno.py`: procesa un original suelto sin tocar creditos.json y le pasa el congelado. Almacén
`entreno-imagenes-56`. El método con Gemini y lo que queda, en `imagenes-ia/cola.md` («Novena pasada»).

### 0.91.1 (12-11-2026): segunda tanda de dibujos con Gemini

(La 0.91.0 es de la conversación del sueño: audios nuevos.) Dibujos propios para «Curl predicador en polea», «Press de
banca en multipower», «Press de hombro a una mano», «Encogimientos de trapecio con barra», «Dominadas neutras» y
«Flexiones en pino» (antes de wger); «Giros rusos» animado; «Elevaciones frontales» alternas (cuatro posturas) y
«Subida al cajón» con la postura de arriba (`completadoCon`); peso muerto con mancuernas más musculoso.
`procesar_uno.py` admite el ancla como segundo argumento y `--sin-tabla`. Almacén `entreno-imagenes-57`. Lo descartado y
lo que falta, en `imagenes-ia/cola.md` y al final de la página de revisión.

### 0.91.2 (12-11-2026): tercera tanda de dibujos con Gemini

Rehechos: extensión torácica sobre rodillo, rotación torácica en cuadrupedia, pájaro a una mano, remo de cardio y
fondos asistidos. Dibujos propios: «Dominadas tras nuca» y «Extensión de cuello con arnés». Almacén
`entreno-imagenes-58`. Con esto, de la octava revisión de Dan quedan los de la lista final de la página de revisión
(colección `dibujos9`): los que Gemini no supo hacer, los de máquina con foto y dos marcados «mal» sin nota.

### 0.91.3 (12-11-2026): el fin del descanso avisa con la pantalla apagada

Dan: «el crono sale como completado antes de que yo vuelva a abrir la app, pero solo lo muestra cuando la abro».
Mismo motivo que el aviso del test: el móvil congela la página. Ahora el fin del descanso va también por el servidor
de avisos.
- `avisos-push.js`: `programarPush(avisos, grupo)`; cada parte de la app tiene su grupo (`pvt`, `descanso`), se
  recuerdan en localStorage (`entreno-push-grupos`) y al servidor va la suma. Lo pendiente se deja además en el
  almacén `entreno-avisos-1` (ficha `./__avisos-pendientes`), que es de donde el service worker saca qué texto poner:
  el push sigue llegando sin contenido. Los cambios seguidos (−30 s, +30 s) se juntan en un envío.
- `descanso.js`: `avisoRemoto()` al arrancar, alargar, acortar, saltar y parar; solo entre series y con los avisos
  activados. **Fallo antiguo arreglado**: una notificación silenciosa no puede llevar `vibrate` (ni vacío): el
  navegador la rechaza entera, así que la cuenta atrás «Descanso: 2:00» no había salido nunca.
- `sw.js`: en `push` busca el aviso apuntado más cercano a ahora (descanso: hasta 3 min después; test: hasta 31 min);
  si no hay ninguno que toque (el descanso se saltó), no enseña nada; sin ficha (app anterior), el test, como antes.
  Con la app a la vista la notificación del descanso solo cambia de texto, en silencio (la app ya suena y vibra).
- Worker (`herramientas/cloudflare/avisos.js`): avisa **al segundo**. El cron de cada minuto atiende los avisos de
  los próximos 55 s y espera dormido hasta la hora de cada uno (esperar no gasta proceso; el plan gratuito da 15 min
  de reloj por pasada); antes de mandar relee la lista por si el móvil lo quitó. Un aviso para dentro de 25 s o menos
  lo manda la propia petición con `waitUntil` (30 s de vida), sin pasar por el almacén. Solo escribe en el KV si algo
  cambia (tope gratuito: 1000 escrituras al día; un entreno son unas 75).
- «60 kg × 10 reps, te quedaban 2» en vez de «(2 en recámara)» en `textoSerie`: Dan dudó si las 2 estaban dentro de
  las 10. Son aparte: la fórmula suma hechas y recámara.
- Pruebas: `herramientas/pruebas/prueba_worker_hora.py` (hora exacta y cancelación) y `prueba_push_descanso.py`
  (qué notificación sale según lo apuntado). `prueba_push_real.py [segundos]`: de punta a punta contra el servidor de
  verdad desde el Chrome de pruebas (se apunta, programa un descanso y espera la notificación): llegó con 0,1 s de
  desfase. Sin probar: el aviso real en el móvil de Dan con la pantalla apagada.

### 0.91.5 (15-11-2026): los dibujos «se partían» por el congelado

Dan, al repasar la página de dibujos (colección `dibujos9`): «se rompen la mayoría de los que te he dicho repetir,
como si la imagen se partiera». Era el `congelar` de la 0.90.2: copiaba de la primera postura todo lo que coincidía a
3 píxeles y, donde una parte del cuerpo se movía 2 o 3 píxeles, el trazo quedaba cortado en la costura (columna a
trozos, brazo doble). Estaba pasado a las 221 animaciones.
- `congelar` nuevo en `herramientas/fijar_zona.py`: primero **deforma con suavidad** la postura (`campo_suave`: por
  zonas busca el desplazamiento de hasta 4 px con el que los trazos coinciden y lo suaviza; `deformar` lo aplica) y
  solo después copia de la primera lo que ya coincide al píxel, con el borde difuminado. Las líneas se doblan un pelo,
  nunca se parten. El de antes queda como `congelar_a_cortes` (no usar). Necesita scipy.
- `herramientas/rehacer_congelado.py`: rehace el congelado en todo lo que tocó la 0.90.2 o las tandas posteriores,
  partiendo del dibujo de antes del congelado (Git, `4bdb0a9^`) cuando el de ahora es justo «aquel + congelado viejo»
  (189) y, si no, del de ahora, que el método nuevo también cura (33). No toca los que Dan dio por buenos (`VALEN`).
  OJO: un retoque pequeño a mano posterior puede pasar por «igual» y perderse (pasó con la oreja de las dominadas
  asistidas, restaurada): si se vuelve a usar, comprobarlo como en esta ronda (diferencias concentradas en una zona).
- Flexiones (Everkinetic): pies y mano de abajo en el mismo sitio (`dos --primera`).
- Regla de Dan (15-11): los arreglos de postura o de partes del cuerpo (pies distintos, cuerpo que atraviesa el
  banco, caras) se piden a la IA de imagen; recortar y pegar a mano «no funciona». A mano solo desplazar o deformar
  el dibujo entero, nunca pegar trozos.
- Copia de lo de antes: `imagenes-ia/antes-15-11/` (fuera de Git). Almacén `entreno-imagenes-59`.
- Pendiente con IA: hip thrust (el cuerpo atraviesa el banco), pies de la sentadilla en multipower, cara lisa en
  goblet y flexiones con lastre, oreja del jalón al pecho, zancadas (prefiere el cuerpo del dibujo anterior).
- 0.91.6: con Gemini, tras el arreglo: cabezas lisas en sentadilla goblet y flexiones con lastre, hip thrust rehecho
  (la espalda se queda en el borde del banco; los pies, clavados después con `dos`) y sentadilla en multipower pedida
  con «pies idénticos» (Gemini los deja casi como estaban). Los cuatro pasan por `procesar_uno.py`, que ya usa el
  congelado nuevo. Método de Gemini de esta ronda: el menú «+» tarda unos segundos en crear las casillas de archivo
  (si no aparecen, volver a buscarlas sin recargar). Quedan: oreja del jalón al pecho y decidir las zancadas.
  Almacén `entreno-imagenes-60`.

### 0.91.8 (15-11-2026, tarde): fuera el «congelado» de los dibujos

Dan, tras repasar la página otra vez: «¿por qué ahora se te rompen todos? ¿qué le estás diciendo a Gemini?». No era
Gemini: era el paso `congelar` (0.90.2 y su «arreglo» de la 0.91.5), que copiaba de la primera postura lo que no se
movía. Borraba líneas finas (la cuerda de una polea, un antebrazo), y la versión «suave» además doblaba máquinas y
pesas. Los originales de Gemini procesados sin ese paso salen limpios.
- **Quitado de todo**: 189 animaciones vuelven byte a byte a como estaban antes de la 0.90.2 (Git, `4bdb0a9^`); las
  rehechas después con Gemini se reprocesan desde su original sin congelado (mismo encaje que tenían); las montadas a
  mano (dominadas con dos vistas, subida al cajón, elevaciones frontales, cobra, elevaciones colgado, puente) se
  rehacen moviendo posturas enteras. No se tocan las que Dan dio por buenas tal como estaban (los press de banca,
  curl en máquina, flexiones, flexiones diamante, hack, dedos del pie, colgarse, jalón al pecho y jalón unilateral).
- Herramientas: `fijar_zona.py` ya no tiene `congelar` ni `todo`; `procesar_uno.py` no congela; fuera
  `rehacer_congelado.py`. **Regla**: a una postura solo se le hace algo entera (moverla, `fijar`, `dos`); nunca copiar
  trozos de otra ni deformar por zonas. `--copiar` y `--soporte` también pegan: no usarlos en dibujos nuevos.
- Vuelven al dibujo anterior, porque Dan lo prefiere: «Zancadas» (y su alias con salto) a `ia/zancadas.webp`,
  «Encogimientos de trapecio con barra» al de Everkinetic completado y «Extensión de cuello con arnés» al de
  Everkinetic (el de Gemini «parecía de una revista BDSM»; guardado en `imagenes-ia/para-el-recuerdo/` porque le hizo
  mucha gracia; hay que rehacerlo en polea). Los tres dibujos retirados, en `imagenes-ia/descartes/` con `-15-11`.
- Lo que queda es de la IA (lo que dibujó distinto entre posturas, orejas, caras): lista en `imagenes-ia/cola.md`,
  «Undécima pasada». Página de revisión rehecha solo con lo que marcó «Repetir» (claves `t-…` en `dibujos9`,
  `datos-privados/revision-dibujos-9/montar_tarde.py`). Copia de lo de antes: `imagenes-ia/antes-15-11-tarde/`.
  Almacén `entreno-imagenes-61`.
- 0.91.9 (15-11-2026, tarde): con Gemini, sin congelado: cabezas sin orejas en los cuatro jalones (al pecho, con
  cuerda, tras nuca y unilateral) y en los giros rusos, cabeza lisa de siempre en la sentadilla goblet (a la tercera:
  «cabeza de maniquí de escaparate… el perfil de la cara es una sola curva, SIN nariz, SIN labios, SIN mentón marcado,
  SIN ojo, SIN ceja y SIN oreja») y flexiones en pino nuevas con el método de Dan (darle solo la figura de la derecha
  del dibujo de wger para que la haga nuestra; la subida «sobre esta misma imagen» no la cambia, devuelve la misma
  postura; sí sale pidiéndole después una lámina con las dos figuras a partir de la nuestra). El jalón unilateral sigue
  cambiando de brazo: Gemini no cambia posturas editando. Almacén `entreno-imagenes-62`.

## Ronda 0.92.0 (17-11-2026): pestaña Hábitos

Hecha desde la conversación de hábitos de Dan (no la del entreno). Dan deja la hoja de hábitos en papel y los quiere
en la app, aunque quede «totum revolutum»: rellenar es solo la tarjeta del siguiente hábito del día con Sí, No y
Luego, y las estadísticas son un cuadrante de cuánto ha hecho y cuánto no.
- Esquema v41: `habitos[]` y `registroHabitos[]` (ver `docs/esquema-datos.md`). Lógica en `web/js/habitos.js`,
  pantalla en `web/js/vistas/habitos.js`, ruta `#/habitos`, pestaña «Hábitos» (opcional en Ajustes →
  Personalización; oculta por defecto para quien empieza de cero; a quien ya usaba la app se le ve).
- Tarjeta: Sí o No guardan y pasan a la siguiente; **Luego** la aparca y vuelve a salir después del siguiente hábito
  contestado con Sí o No (`siguienteTarjeta`); si solo quedan aparcadas, por turnos. Lo aparcado y el «Deshacer la
  última» viven en el dispositivo (`localStorage`), no en los datos. El día cambia a las 5:00 (lo de la 1 de la
  madrugada es de la noche anterior).
- Cuadrante del mes: una fila por hábito y una columna por día; verde sí, rojo no, gris sin apuntar, rayado no
  toca, y el porcentaje global (sí ÷ días que tocaba, con lo no apuntado dentro) del mes y de la semana delante,
  porque Dan pidió empezar siempre por el número global. Tocar una casilla la corrige (sí → no → sin apuntar). Se
  abre con hoy a la vista.
- «Mis hábitos»: editar nombre, mínimo, días y bloque, subir, bajar y quitar (blando), y «Pegar una lista entera»
  (`nombre | mínimo | días | bloque`, días «todos», «L X V» o «L-V»/«V-L»). Un hábito no cuenta antes de su `desde`.
- Probado en el navegador integrado a 375 px con la cuenta de prueba: secuencia Sí/Luego/Luego/No (vuelven las
  aparcadas en su orden), deshacer, porcentajes y corregir casillas. **Sin probar**: Chrome con oscuro forzado
  (Ecosia), el móvil real y la fusión entre dos dispositivos.
- Fuera de esta versión: avisos, rachas, importar el histórico de sus hojas (Excel en su carpeta de hábitos) y
  marcar solos el gym (por las sesiones) o la noche (por el Pomodoro).

## Ronda 0.94.1 (26-11-2026): sus notas de To Do del 21 al 24-11

- «¿Por qué me sale dos veces la misma rutina?» y «llevas 63 días sin la rutina de pierna»: en sus datos seguían activas
  una copia de septiembre de «Movilidad para sentarse a meditar» y «PLPL Bilbo + Heavy Duty» (sin usar desde el 22-09),
  y `queToca` elige, entre las rutinas recuperadas, la que hace más tiempo que no haces: ganaba la abandonada. Con su
  visto bueno, las dos desactivadas en su cuenta (no borradas). Cómo elegir «Hoy te toca» entre fuerza y estirar, a la
  espera de que elija entre tres maquetas.
- «No va muy bien sin conexión» (él: «lento o se atasca»): el service worker iba primero a la red con 4 s de espera por
  archivo; con poca cobertura (gimnasio) cada módulo podía esperar 4 s. Ahora el código sale de la copia de su versión,
  guardada entera al instalarla («primero la copia»); con 5 s de latencia simulada la app pinta en 0,3 s. Las versiones
  nuevas siguen llegando por `controllerchange` y, al volver a la app, `registro.update()`. OJO al probar en local: sin
  subir la versión, el navegador sirve la copia vieja; borrar la caché `entreno-<versión>` o subir el número.
- `recordsDe` y `recomendacionesGenerales` se recuerdan mientras no cambie `datos.revision` (con sus 450 entrenamientos
  costaban más de 100 ms cada una al abrir Entrenar).
- Entreno: «⋯ → Cambiar o reordenar ejercicios» (`ordenarEjercicios` en sesion.js): subir, bajar, cambiar por otro (de
  los tuyos o de la lista general, con Deshacer) y quitar. Solo para hoy; la rutina no cambia.
- 0.94.2 (26-11-2026): esquema v42. «Hoy te toca» sigue rotando (lo eligió Dan entre tres maquetas: fuerza arriba, dos
  tarjetas o rotar). Semanas de la rutina (su nota «que cuente el ciclo desde el día en que empiezo»: eran las 6-8
  semanas de la rutina, no el ciclo Bilbo): `semanasDeRutina()` en rutinas.js cuenta desde `rutina.cuentaDesde` o, sin
  él, desde el primer entreno terminado con ella; Entrenar dice «semana N» y, cumplidas 6 (`SEMANAS_REVISAR`), avisa de
  revisarla (récords y medidas) con «Ya la he revisado», que vuelve a contar desde hoy (con Deshacer). La fecha se
  cambia en la rutina → Opciones. «Si te cuesta, empieza con algo menos de peso» ya no sale en las rutinas de estirar.
- 0.94.3 (26-11-2026, desde el gimnasio): en la serie máxima, arriba decía «1-2» y el gris de las repeticiones decía 5
  (su 90 × 5 del 03-11). El gris de la máxima y de las bajadas es ahora su rango (`grisRepeticiones` en sesion.js), nunca
  lo de la última vez. El salto de 90 a 102,5 kg era correcto: 90 × 5 dejando 2 da un 1RM de unos 114 kg, y 1-2
  dejando 1-2 es en torno al 90 %.
- 0.94.4 (26-11-2026): «si salgo de la app no pita». El código del aviso está bien si el push llega; para saber dónde
  falla, Ajustes → Descansos → «Probar con la app cerrada (30 s)» (`probarServidor` en avisos-push.js): comprueba
  navegador, permiso y servidor, apunta un fin de descanso a 30 s y dice qué ha pasado. La app la tiene instalada
  desde Chrome; tras actualizar a la 0.94.4, ya pita con la app cerrada.
- 0.94.5 (26-11-2026): una serie descendente nueva (nunca hecha con su regla) se compara con la última serie con bajadas
  de ese ejercicio (mejor del mismo día de la rutina) en vez de con la del mismo puesto: su descendente del día 1 salía
  frente a un 100 × 1 del 03-11 y sin grises en las bajadas. `ultimaEquivalente` y `tramosSerie` en sesion.js.
- 0.94.6 (26-11-2026): el aviso del descanso con la app cerrada NO le llega (se corrigió: no pitaba hasta entrar). El
  servidor funciona: `prueba_push_real.py` con 15 s y con 90 s llega al segundo. Con 40 s no llegó: los avisos de entre
  25 y ~60 s pasan por el almacén KV, que tarda en verse desde el cron (consistencia eventual); sus descansos son de 2
  min o más, así que no es eso. La prueba de Ajustes pasa a 20 s (el servidor la manda al momento, sin el cron) y exige
  los avisos del descanso activados: si con el móvil bloqueado no suena, es el móvil (ahorro de batería de Samsung con
  Chrome). Pendiente: el resultado de su prueba; si los de 25-60 s importan, pasar el almacén a un Durable Object.
- 0.94.7 (26-11-2026): lo que dura el entreno en curso (`relojDesde(inicio)` en ui.js): cuenta desde `sesion.inicio`,
  así que sigue bien aunque salgas de la app, hasta terminar. Sale en la fila de la fecha del entreno, en la banda de
  arriba en las demás pantallas («En curso 43:16 · Volver») y en «Continuar entrenamiento · 42:10» de Entrenar.
- 0.94.8 (26-11-2026): resuelto lo del aviso con la app cerrada. Era el móvil: con las notificaciones de la app en
  importancia alta, suena con la pantalla apagada (lo comprobó Dan). Dicho en Ajustes → Descansos y en el resultado
  de la prueba de 20 s.
- 0.94.9 (26-11-2026): esquema v43. Dan quería que el fin del descanso sonara y vibrara siempre, también en silencio;
  con la app cerrada lo decide Android (canal de notificaciones de Chrome: en silencio solo vibra, y la vibración se
  activa en Notificaciones → Chrome → la app). Eligió «pantalla encendida» frente a hacer una app de Android:
  `web/js/pantalla.js` pide el Wake Lock mientras hay un entreno en curso y la app se ve (lo vuelve a pedir al volver
  a la app y lo suelta al terminar), y así avisa la propia app, con su sonido (volumen multimedia) y vibración.
  Ajustes → Descansos → «Pantalla encendida mientras entrenas» (`perfil.pantallaEncendida`, encendida si falta).

## Ronda 0.95.0 (26-11-2026): fases en los hábitos

Desde la conversación de hábitos. Dan quiere las fases de sus hojas de papel en la app: cada hábito con una escalera de
mínimos que sube tras X días seguidos **o** X días en total desde que empezó la fase (7 y 10 por defecto, editables
por hábito), y que **pregunta** antes de subir (decisiones suyas del 26-11-2026).
- Sin cambio de versión del esquema: son campos opcionales del hábito (como en la 0.12.0), y otra conversación tenía la v43 a medias. Lógica en `habitos.js`: `progresoFase` (un día que
  tocaba en «no» o sin apuntar rompe la racha; hoy sin contestar no), `listoParaSubir`, `ponerFase`, `ponerEscalera`,
  `minimoDe`. `minimo` se copia del de la fase actual para lo que no sepa de fases.
- Pantalla: tarjeta «¿Subes a la fase N?» (Subir / Todavía no, que no vuelve a preguntar hasta el día siguiente)
  encima de la del día; la tarjeta del día enseña «Fase 2 de 4 (3/7 seguidos, 5/10)» y el mínimo de la fase; el
  cuadrante pone «F2» junto al nombre; en «Mis hábitos», cada hábito tiene «Fases»: una por línea, los dos números y
  botones para corregir la fase a mano. La lista pegada admite un quinto campo con las fases separadas por « / ».

- 0.95.1 (28-11-2026): enlace «melatonina» en los hábitos (`ENLACES.melatonina`): la tarjeta «Sin melatonina (anoche)» guarda en `diario.melatonina` ('si' la tomó / 'no'), como el alcohol, para comparar el sueño con y sin ella (Dan empieza a dejarla el 27-11 por la noche). Campo opcional del diario, sin cambio de esquema. `estadoDe` cuenta como hecho la primera opción de cualquier enlace con opciones.
- 0.95.2 (05-12-2026, desde la conversación del entreno: la de hábitos no estaba abierta): esquema v44. Cada «Luego»
  deja marca en los datos (`apuntarLuego` en habitos.js → `registroHabitos[].luego[id]`, veces de ese día; no cuenta
  como sí ni no; lo aparcado sigue en localStorage). Con 3 días seguidos de los que tocaba con «Luego»
  (`DIAS_LUEGO_AVISO`, `diasSeguidosLuego`), tarjeta «¿Lo pasamos más tarde?» encima de la del día: «Sí, más tarde» lo
  pone el último de los hábitos (`pasarMasTarde`) y «Déjalo así» no vuelve a preguntar hasta otra racha
  (`habito.masTardeAvisado`).

## Ronda 0.95.3 (05-12-2026): sus marcas del 26-11 en la página de dibujos

Sesión aparte, con la regla de siempre (solo mover o escalar la postura entera; lo demás, a la IA). Copia de lo de
antes: `imagenes-ia/antes-05-12/` (dibujos y originales sustituidos), fuera de Git.
- Encajados con `fijar_zona.py fijar` (y `--escala`): CARs de cadera, curl femoral tumbado, giros rusos, curl
  predicador en polea, jalón tras nuca y elevación de piernas colgado.
- Líneas del suelo iguales en las dos posturas de la cobra y de las flexiones con lastre (se alarga la corta y se le
  da el mismo grosor: solo se añade línea, no se pega nada de la otra postura). Trazo adelgazado en la sentadilla
  goblet por debajo de la cabeza (Dan: «líneas demasiado anchas bajo la cabeza») y en el remo de cardio, que además
  pierde `grosor` en peticiones.json.
- Con Gemini: cabezas lisas sin orejas en extensión torácica sobre rodillo, fondos asistidos (encajados por la
  máquina), remo de cardio (también los pies enteros), dominadas tras nuca (barra fijada) y press de hombro a una mano
  (las dos caras iguales). Rotación torácica en cuadrupedia nueva con la mano SIEMPRE en la nuca: Gemini no quitaba
  la oreja de la figura izquierda ni separaba las figuras; se separaron moviendo la derecha entera, se le dio a Gemini
  solo la izquierda (así sí quitó la oreja) y la animación se montó con las dos, alineadas por rodillas y pies.
- Vuelven al dibujo anterior, porque Dan lo prefería: elevaciones frontales. Pájaro a una mano y hip thrust,
  reprocesados desde su original sin retoques (el hip thrust con el banco quieto; los pies, distintos: Gemini).
- No salen moviendo la postura (la IA dibujó distinto la máquina, el cajón o el busto): press de banca en
  multipower, subida al cajón, face pull, jalón con cuerda (la cuerda cambia de largo), dominadas con lastre y los pies
  del hip thrust. Siguen en `imagenes-ia/cola.md`. ChatGPT no tiene la sesión abierta en el Chrome de Dan.
- Almacén `entreno-imagenes-63`.

- 0.96.1 (07-12-2026, conversación de hábitos): las tarjetas de Hábitos apuntan la hora a la que contestas (`registroHabitos[].t`, 'AAAA-MM-DDTHH:MM:SS' local; `apuntarHora`, `quitarHora`, `horaDe`, `ordenDelDia` en habitos.js). Las correcciones del cuadrante no la apuntan. «Día completo» enseña el orden de hoy con las horas y cada casilla lleva la hora en su etiqueta. Campo opcional, sin cambio de esquema.

## 0.96.2 (07-12-2026): la sincronización perdía cambios

La conversación del sueño avisó de que dos cambios del 26-11 (hábito «Ducha caliente…» borrado y
`perfil.levantarseObjetivo` a 10:00, subidos a las 17:03 con «Todo guardado en Google Drive») no estaban en ninguna
versión de Drive desde el 27-11. La causa: la app solo bajaba lo de Drive si su `revision` era **mayor** que la última
conocida, y dos dispositivos o pestañas que suben casi a la vez desde la misma versión suben el **mismo** número; el
segundo pisa al primero y nadie lo nota nunca. Reproducido con un Drive de mentira en Chrome sin ventana: con el código
de antes la ducha se perdía igual.
- `meta.cabeza` = `headRevisionId` de la versión de Drive que se vio o subió la última vez; si Drive tiene otra, se
  baja, aunque su número no sea mayor (`cambioFuera` en sincronizacion.js). `drive.js` pide `headRevisionId` y tiene
  `revisiones()` y `descargarRevision()`.
- Tras subir, `versionColada()` mira la versión anterior a la nuestra: si no es la que vimos, la baja, la junta con
  `fusionar(baseAntes, …)` y vuelve a subir (hasta tres vueltas).
- Una sola pestaña activa (`web/js/pestana-unica.js`, Web Locks + BroadcastChannel): la última que se abre se queda con
  la llave; las demás guardan lo que tuvieran a medias, dejan de guardar y sincronizar (`estado.dormir`, `dormida`) y
  enseñan «La app está abierta en otra pestaña · Usar aquí». Si la de antes está congelada y no contesta en 1,5 s, se
  le quita la llave y al despertar no guarda nada. Importa porque varias conversaciones de Claude abren pestañas de la
  app en el Chrome de Dan.
- `fusion.js` sin base («Juntar» una copia aparte): un null o hueco ya no pisa un dato.
- El historial de versiones de Drive se puede leer desde una pestaña de la app (token de `localStorage.tokenGoogle`,
  `files/<id>/revisions`); Drive junta las viejas en una por medio día y las de antes de ~10 días no deja bajarlas.

- 0.97.0 (11-12-2026, conversación de hábitos): hábitos en pausa. Campo opcional `pausas: [{ desde, hasta? }]` (sin cambio de esquema); `toca()` devuelve false en esos días, así que ni sale la tarjeta ni cuenta en el porcentaje, y lo anterior sigue contando. `pausar`, `reanudar` (cierra la pausa con `hasta` = hoy y reinicia `faseDesde`), `enPausa`, `pausadoHoy` en habitos.js; botón Pausar/Reanudar en cada ficha y la fila del cuadrante atenuada con «en pausa».

## 0.97.1 (11-12-2026): su borrador 17, como rutina nueva

`datos-privados/rutina-dan-borrador-17.md` sustituye al 16. Por decisión de Dan es una prehecha **nueva**,
«Cuerpo completo, dos días: fuerza» (`fuerza-dos-dias`, versión 1; en la 0.97.1 se llamaba «Fuerza torso y pierna: dos días»): días A y B de cuerpo entero alternos (A: sentadilla,
banca y remo pesados, dominadas en racimo y curl femoral; B: sumo y militar pesados, banca y remo con Bilbo, curl
martillo y tríceps sobre la cabeza; laterales, gemelo y rueda opcionales en los dos). La de cuatro días se queda en su
versión 12, sin tocar.
- `compartirPlanes()` (plantillas.js): al añadir una prehecha escrita como texto (y al actualizarla), cada serie nueva
  que nunca se ha hecho y es igual (`firmaPlan`, mismo lado) que una serie ya hecha del ejercicio usa esa misma (la hecha
  más recientemente): conserva «la última vez», el ciclo Bilbo y la corrección por recámara. La serie sigue siendo de su
  rutina de antes (`soloRutina`); la nueva solo la nombra en `item.series`.
- 1RM de referencia: una serie con la regla de la máxima que salió de 4 a 12 repeticiones (`esMaximaLarga`) manda si da
  más que las 3 últimas máximas (`rmReciente` → `maximaLarga`; también en el entreno). En los datos de Dan las
  referencias ya se habían puesto al día (sumo 117,5 de su 100 × 8, remo 104,6 de su 82,5 × 4, sentadilla 165,4 de su
  132,5 × 3) porque no tenían una máxima de 1-3 en las últimas 8 semanas; el arreglo cubre el caso en que sí la hay.
- Aprender («Cómo calentar», series de bajada y «Cómo progresa esta rutina») vale para las dos rutinas.
- Los descansos por tipo de serie ya eran los del borrador (2 min lo pesado, 1:15 accesorios, 50 s racimos).

- 0.98.0 (11-12-2026, conversación de hábitos): (1) plan y premio en la tarjeta (`habito.plan`, `habito.premio`, editables en la ficha); (2) tras un «No» en los hábitos normales, tarjeta con frase compasiva (`FRASES_NO`, sin repetir las 6 últimas, en localStorage) y «¿Qué ha pasado?» con cuatro motivos (`MOTIVOS`, `registroHabitos[].m`, `apuntarMotivo`, `motivoDe`, `motivosEntre`); deshacer borra también el motivo; (3) «Cómo vas»: % de los últimos 7, 15 y 30 días sin hoy, por hábito, construcción y todos, con los motivos del no de 30 días y su arreglo (`resumenPeriodos`); (4) tarjeta de bajar: en construcción, 14 días por debajo del 30 % con al menos 6 posibles propone bajar una fase o, en la más baja, pausar (`listoParaBajar`, `bajarNoHasta` = hoy + 7 con «Todavía no»). Todo campos opcionales, sin cambio de esquema.
- 0.98.1 (11-12-2026): «Cuerpo completo, dos días: fuerza» versión 2, a petición de Dan («primero torso y luego
  pierna»): día A = banca, remo, dominadas, movilidad de pierna, sentadilla (con sus dos aproximaciones: la pierna llega
  fría) y curl femoral; día B = militar, banca y remo Bilbo, curl martillo, tríceps, movilidad de pierna y sumo. Los
  opcionales, al final. Comprobado que «Actualizar mi rutina» no suelta ninguna serie con historial (`compartirPlanes`
  también actúa al actualizar).
- 0.98.2: al actualizar una rutina, `compartirPlanes` va antes que `reutilizarPlanes`, así cada serie se queda con la de
- 0.99.0 (12-12-2026, conversación de hábitos): (1) «Cómo vas» con barras y semáforo: % de los últimos N días sin hoy (30 por defecto; botones 7, 15, 30 y Otro), coloreado frente a los N anteriores: más de 10 puntos arriba verde, más de 10 abajo rojo, entre medias ámbar; gris con menos de 3 posibles antes (`resumenDias`, `tendencia`, `UMBRAL_TENDENCIA`). Sustituye a `resumenPeriodos`. (2) Cuadrante con Hoy (por defecto), Semana y Mes, con navegación por semanas y meses. (3) Las casillas de días que no tocan o en pausa siguen rayadas pero se pueden marcar (no cuentan en el %). (4) «?» (no me acuerdo), solo desde el cuadrante en días pasados: `registroHabitos[].q = { id: true }`, también para los enlazados al diario; fuera del % (`cuentas().nose`) y no cuenta como sin rellenar; la racha de fase lo salta. (5) Aviso en Inicio y en Hábitos de los días de esta semana (lunes a ayer) con algo sin rellenar (`diasSinRellenar`, `contestado`, `tarjetaSinRellenar`, `abrirSemanaHabitos`). (6) Hábitos enlazados a otros datos: `habito.auto` = 'levantarse' (sí si `diario.levantado` a ±30 min de `perfil.levantarseObjetivo`, `MARGEN_LEVANTARSE_MIN` del plan del sueño; cuando hay hora, manda sobre lo contestado) o 'entreno' (sí si ese día hay una sesión terminada; si no, vale lo contestado) (`autoDe`, `AUTOS`); en el cuadrante no se cambian a mano (avisa de dónde sale). (7) Hábitos de la app (`PREDEFINIDOS`, `habito.predef`) para añadir desde «Mis hábitos», como los ejercicios del catálogo; solo salen los que aún no tienes (por clave, enlace o nombre). Sin cambio de esquema.
- 0.99.1 (12-12-2026, conversación de hábitos): en `autoDe` de «levantarse», levantarse antes de la hora objetivo también cuenta como sí (para Dan la hora es un tope); después, hasta 30 min de margen. El plan del sueño (`plan-sueno.js`) sigue con ±30 min: no se ha tocado.
  la misma regla hecha más recientemente (en la cuenta de Dan, la banca del día A y el sumo cogían series del 03-11 y
  del 30-10 en vez de las del 26-11 y el 20-11), y una serie «retirada» que se vuelve a usar pasa a ser de la rutina.

## 0.98.3 (11-12-2026): su borrador 18, «Fuerza mínima, 4 días»

`datos-privados/rutina-dan-borrador-18.md` (Dan está quemado y pide lo mínimo que siga dando fuerza). Prehecha nueva
`fuerza-minima-cuatro-dias` (versión 1); las de dos y cuatro días no se tocan. Cuatro días en rotación (sin
`diasSemana`): D1 y D3 sentadilla + banca, D2 sumo + remo, D4 militar + remo. Cada básico: aproximaciones (barra × 5 y
70 % × 2; remo solo 70 % × 2), máxima 1-2 según tu 1RM y 1 bajada al 80 % con 2 en recámara (3-5; sumo 2-4).
Calentamiento: carrera 10 min y «Movilidad dinámica de pierna» 2 min (con los círculos de brazos en la nota). Sin
accesorios, Bilbo ni descendentes. Con `compartirPlanes`, casi todas sus series siguen el historial de las de antes; la
bajada del militar es nueva (antes llevaba descendente).

## Ronda 0.100.0 (12-12-2026): ejercicios opcionales y borrador 19

Esquema v45 (`sesiones[].ejercicios[].opcional` y `.saltado`, los dos opcionales).
- **Opcionales**: el editor de rutinas ya tenía la marca «Opcional» (`item.opcional`); ahora cuenta en el entreno.
  `empezarDia` copia la marca a la sesión y pone los opcionales al final, en su orden. En la tarjeta: etiqueta
  «Opcional», algo más tenue mientras no lo empiezas, botón «Saltar» (`marcarSaltado`: marca `saltado`, pasa al
  siguiente, con Deshacer; el saltado enseña «Hacerlo»), puntitos huecos. No hacen falta para terminar
  (`listoParaTerminar` y la barra: «Desliza para terminar» sale ya en el último obligatorio), no salen en «te has
  saltado» y al terminar no se ofrece quitarlos del día. Si se hacen, progresan como cualquier otro. Historial (lista y
  día): «2 de 3 opcionales» (`cuentaOpcionales`, `textoOpcionales` en esquema.js). Entrenar: «y 2 más · 3 opcionales».
- Lector de rutinas: «(opcional; nota)» marca opcional y deja el resto como nota (antes solo «(opcional)» a secas), y
  «miorrepeticiones en la última» (forma `ultima-mio` → `miorrepeticiones`).
- `datos-privados/rutina-dan-borrador-19.md` sustituye al 18: «Fuerza mínima, 4 días» pasa a la versión 2 (un básico
  por día con máxima + 2 bajadas al 80 %; curl femoral y militar 60 % × 3 + 2 × 5-8 los días 1 y 3, curl martillo y
  tríceps los días 2 y 4; opcionales laterales, gemelo y rueda los días 1 y 3, pájaro los 2 y 4). La de cuatro días
  (borrador 16, versión 12) no cambia.
- 0.100.1 (12-12-2026): «Fuerza mínima, 4 días» versión 3: opcionales de los días 2 y 4, por este orden: dominadas en
  racimo 4 × 1-2, flexiones 1 × 8-15 con miorrepeticiones (con disco si pasa de 15) y pájaro. El descanso entre racimos
  pasa de 50 a 45 s (`tipoDescanso`).

## 0.101.0 (18-12-2026): dónde entra un ejercicio añadido y calentamiento de torso

- «+ Añadir ejercicio» en el entreno pregunta «¿Dónde lo pones?» encima de la lista (`dondeAnadir` en sesion.js; opción
  `cabecera` de `elegirEjercicio` en selector-ejercicios.js): «Después del actual» (propuesto en cuanto hay algo apuntado;
  el actual es el que ves de uno en uno o, viéndolos todos, el último con series hechas), «Al final» (propuesto si aún no
  has apuntado nada) y «Elegir posición» (al principio o detrás del que toques). Si estabas a mitad de un ejercicio, sigues
  en él y un aviso dice dónde ha entrado el nuevo; si no, pasas al nuevo. «Crear ejercicio nuevo» sigue poniéndolo al final.
- «Fuerza mínima, 4 días» versión 4: los días 2 (banca) y 4 (remo) calientan con «Movilidad dinámica de torso» (círculos
  de brazos, palo por encima de la cabeza, giros de tronco; el día 4, además, bisagra de cadera); los días 1 y 3 siguen con
  la de pierna.

## Ronda 0.102.0 (18-12-2026): bajadas que se corrigen solas, opcionales en su sitio y descansos

Esquema v46 (`serie.bajadaCorregida`, opcional).
- **Bajadas** (`esBajada`): (lo de `rmParaBajadas`/`rmDeBajadas` se quitó en la 0.103.0; ver abajo). En el entreno,
  si una bajada se queda por debajo del rango (con cualquier recámara), la
  siguiente de la misma regla baja sola al 80 % del 1RM que da esa serie, hacia abajo al disco (`aPesoPorDebajo`), con
  una línea que dice por qué (`bajadaTrasLaAnterior`, `lineaBajadaCorregida` en sesion.js); si corriges la anterior,
  vuelve el peso de antes. `propuestaPorRMDeHoy` ya no sale en las bajadas.
- **Racimos** (`esRacimo`: doble progresión de 1-2 sin % del 1RM, sus dominadas): no progresan; el mismo peso y el
  máximo del rango (antes «llegaste arriba, sube el peso» con 1 en gris y sin lastre). La regla se llama «Racimo:
  pocas, lejos del fallo», no «Serie máxima».
- **Opcionales en su sitio**: `empezarDia` respeta el orden del día (antes los ponía al final).
- «Fuerza mínima, 4 días» versión 6: días 1 y 3 básico → militar → curl femoral → opcionales; días 2 y 4 básico →
  dominadas y flexiones (opcionales) → curl martillo → tríceps → pájaro (opcional) (multiarticulares antes, Nunes
  2020). Descansos: 3 min en el básico (antes de la máxima, tras ella y entre bajadas), 2 min en el militar, 75 s en
  los accesorios (el de siempre por tipo), aproximaciones seguidas.
- Lector de rutinas: «descanso 3 min» o «descanso 90 s» en una pieza → `plan.descansoSegundos`; al actualizar una
  rutina, la serie que se reutiliza toma el descanso nuevo. El descanso antes de la primera serie de trabajo es el de
  esa serie. OJO, sin tocar: «según» hace que la máxima se lea con `tiempo: true` y 2-2 (la regex de tiempo casa «seg»
  de «según»); funciona porque la máxima no usa esos campos.

## Ronda 0.103.0 (18-12-2026): el 1RM de cada serie

Dan: «¿y si hacemos el 1RM de cada serie? Así es más sencillo y claro… tus reglas me lían». Eligió aplicarlo a las
bajadas y a las normales, y el gris como «lo que te toca hoy».
- `sugerenciaPorSerie()` en calculos.js (con `valePorSerie`, `rmDeEstaSerie`, `repsParaSuperar`, `pesoPorSerie`): si la
  serie tiene historial propio, su 1RM es el de la última vez en ella (en una serie con tramos, la primera parte).
  Bajadas: 80 % de ese 1RM hacia abajo (`aPesoPorDebajo`) y objetivo = las repeticiones que lo superan dejando la
  recámara de la regla, dentro del rango. Normales (doble progresión, `prog.tipo` 'carga' sin porRM): el peso de la
  última vez y las repeticiones que superan su 1RM; si pasan del tope, un salto arriba; si no llegan al mínimo, abajo.
  Con descendente o miniseries (o si la última tuvo tramos): sin recámara (va al fallo) y sin el 80 %, mismo peso.
  Fuera: máximas, racimos, Bilbo, calentamientos, peso corporal, asistidas y series sin repeticiones. Sin historial
  propio, todo sigue como antes (1RM del ejercicio). Fuera `rmDeBajadas`, `rmParaBajadas` y `corregidoPorRecamara`.
- En el entreno, una serie por serie no sigue al 1RM de hoy (`ajustes()` y `recalcularTramos` la saltan); la bajada
  que se corrige sola tras otra por debajo del rango (0.102.0) sigue. «% 1RM» de esas series = % de su propio 1RM.
- Textos: «Hoy: 90 kg × 4, dejando 2» y «La última vez (fecha): … · 1RM de esta serie: 113 kg»; el «?» lo explica
  (`explicaPorSerie`); «En gris, lo que te toca hoy» encima de las casillas (`.leyenda-gris`); el gris de las bajadas
  por serie es su objetivo, no el rango. Aprender, al día.
- Su caso: laterales 8 kg × 20 en la primera parte de la descendente (rango 12-15) → la próxima vez 10 kg × 14.

## Ronda 0.104.0 (18-12-2026): fuerza sin lados por defecto

Dan, con el pájaro a una mano saliendo «Serie 1 de 2 · izquierda»: «lo hago en los dos lados igual alternamente y ya,
igual que el bíceps. Que haya opción de anotar cada lado no significa que se deba hacer por defecto. Se debería
advertir en el primer ejercicio unilateral y ya, y si quieres lo activas». Esquema v47.
- `esDeFuerza`, `juntarLados` y `separarLados` en esquema.js. La migración 46 junta los lados de todos los ejercicios
  de fuerza: quita las series del lado derecho que nunca se hicieron (ficha, rutinas y entrenos, también el que esté
  en curso) y el lado de las demás. Los estiramientos y la movilidad siguen por lado (lo pidió la conversación de
  flexibilidad). En sus datos solo había el pájaro: las derechas estaban todas sin hacer; las dos series del 25-10
  eran dos series de verdad (se les puso lado al actualizar en la 0.68) y se quedan.
- Rutinas prehechas de fuerza sin lados: «Fuerza mínima, 4 días» 7, «Fuerza sin máquinas» 13, PPL Heavy Duty 3 días 3,
  5/3/1 3 y calistenia 3 (fuera `alternos`). «por brazo» en una rutina escrita sigue funcionando si alguien lo pone.
- En el entreno, el primer ejercicio de fuerza de un solo lado (`unLado`) enseña una vez la pista `lados` (siempre,
  con cualquier nivel) con «actívalo aquí»; «⋯» tiene «X: apuntar cada lado por separado» o «X: los dos lados en una
  serie» para el ejercicio que ves (`cambiarLados` en sesion.js, con Deshacer).

## 0.104.1 (20-12-2026): la historia de esta noche

Hecho por la conversación del sueño. Dan pidió que la app, y no él, lleve la cuenta de «una historia nueva cada noche,
sin repetir la de anoche». En Sueño → Audios → Historias, arriba sale «Esta noche toca» con su botón: la que ya suena
esta noche si la hay; si no, la primera sin escuchar; si las ha oído todas, la que hace más noches que no oye. Cada
historia dice «La escuchaste anoche / hace N noches / Aún no la has escuchado», sacado de udioVersion del diario.
Las noches se cuentan respecto a la próxima (de 5:00 a 17:00, la de hoy). Sin cambios de esquema.

## 0.105.0 (22-12-2026): la raya del cambio de sitio

Hecho por la conversación de hábitos. Dan quiere saber con qué orden le va mejor un hábito (empezó moviendo Meditar
detrás de Leer el 19-12). Cada vez que mueves un hábito con las flechas de «Mis hábitos» o con «Pasarlo más tarde», se
apunta en el propio hábito `historialOrden: [{ desde, tras, base? }]` (`tras` = nombre del hábito de antes, null si va
el primero; `base` solo en el primero: dónde estaba antes). Varios movimientos el mismo día dejan uno; si vuelve a
donde estaba, no queda nada. El cuadrante pinta una raya a la izquierda de ese día en esa fila (`td.cambio-orden`), con
su texto en la etiqueta y en `title`; la leyenda añade «cambió de sitio» solo si hay alguna a la vista, y la ficha del
hábito lista los cambios. Sin cambio de esquema.

## 0.106.0 (23-12-2026): prehecha «Spagat y movilidad, 2 sesiones»

Encargo de la conversación de flexibilidad (`Investigación flexibilidad/_taller/ENCARGO_app_spagat_y_movilidad.md`). Plantilla
nueva `spagat-y-movilidad` (tipo flexibilidad, en casa); las otras de estirar no cambian. Ejercicios de dos vídeos de Pau
Bañón, con la zancada baja (psoas) añadida. Días «Spagat», «Movilidad general» y «Spagat» otra vez (A dos veces por
semana, B una): el tercer día lleva `repite: 0` y `diasDePlantilla` le pone los mismos ejercicios y las mismas series que
el primero (comparten historial); `copiarRepetidos` lo rehace tras `compartirPlanes`/`reutilizarPlanes`, al añadir y al
actualizar. Todo «Solo apuntar» (`reps()` y `t()`): nunca «sube el peso» ni 1RM.
- Catálogo (movilidad): «Mariposa con peso», «Jefferson curl», «Jefferson curl con piernas abiertas» y «Buenos días con
  piernas abiertas» (peso opcional, repeticiones), «Elevaciones de piernas sentado con piernas abiertas», «Postura del
  jinete (horse stance)» y «Equilibrio a un pie». Las dislocaciones con goma son «Rotaciones de hombro con palo».
- Dibujos provisionales por `aliasDe` (mariposa, Uttanasana, Prasarita, buenos días, sastre, árbol); el jinete sin dibujo.
  Los propios, en `imagenes-ia/cola.md` («Rutina Spagat y movilidad»).
- En la movilidad con peso, la serie no enseña «Ayuda» ni «Técnica» de estirar, y la pista dice «apunta las
  repeticiones (y el peso, si usas)».
- 0.106.1 (23-12-2026): el encargo cambió: la meta es el spagat frontal primero (el lateral, después). «Spagat y movilidad, 2 sesiones»
  versión 2: el día A empieza por psoas (3 × 45 s por lado) e isquios con una pierna delante (Janu Sirsasana, 2 × 45 s por lado),
  sigue con buenos días, Jefferson curl y elevaciones, y la mariposa con peso va al final con 2 × 10. El día B no cambia.

## 0.107.0 (25-12-2026): cada día cuenta con la hora de levantarse de entonces

Hecho por la conversación de hábitos. Al pasar `perfil.levantarseObjetivo` de 10:00 a 11:00 (conversación del sueño,
25-12), `autoDe` recalculaba todos los días pasados con las 11:00 y «Levantarme» pasaba de 12 a 24 de 32. Ahora cada
hábito `auto: 'levantarse'` guarda `objetivosAntes: [{ hasta, hora }]` y `objetivoLevantarse(datos, habito, fecha)`
da la hora vigente ese día (si no hay, la del perfil). Cambiar la hora en Ajustes pasa por `cambiarObjetivoLevantarse`,
que apunta la anterior. **Si cambias la hora por código, usa esa función**, no escribas el perfil a mano. Sin cambio
de esquema. `plan-sueno.js` y `diario.js` siguen leyendo la hora actual (no son de hábitos).
- 0.107.1 (30-12-2026): dibujos propios (Gemini) de los siete ejercicios de «Spagat y movilidad»; ya ninguno va por alias. Anclas en
  peticiones.json. Lo que funcionó: conversación nueva solo con texto para las dos posturas y, en esa misma conversación, «Haz un dibujo
  nuevo a partir de este, idéntico en todo… cambiando SOLO las cabezas… SIN OREJAS» (esta vez no cambió nada más). Gemini descarga ahora
  en `.jpeg` (`mover.sh` ya lo recoge) desde «⋯ → Descargar» encima de la imagen. Almacén `entreno-imagenes-64`.
