# Pendientes de código (Claude Code)

Lo de dibujo y estética está aparte, en `pendientes-design.md`.

Todo lo que está hablado y aún no está hecho. Se anota aquí en cuanto se
decide, aunque no toque hacerlo ahora: es la memoria del proyecto, para que
nada se quede solo en una conversación.

Orden: primero lo que impide usar la app con gusto, después lo que la mejora,
y al final lo que es decoración o depende de terceros.

---

## 0. Lo que queda ahora (repaso del 02-11-2026)

Resumen vivo de lo pendiente. El detalle de cada punto está más abajo o en el
archivo que se cita; lo ya hecho se ha marcado con [x].

- [x] **Auditoría de experiencia de uso con Fable y Hevy** (hecha la noche del 11 al 12-11-2026, rondas 0.87.0 a
      0.88.1; ver `CLAUDE.md`, «Auditoría con Fable»). Informe con capturas y «Vale / Repetir»:
      https://claude.ai/artifact/6WHq2fAbLuBEo6x4CdT21K. Para volver: etiqueta `v0.86.3-antes-auditoria`.
- [x] **Comparar un entreno en Hevy y en Entreno** (11-11-2026): probado Hevy en el móvil de Dan por Enlace Móvil
      (entreno de prueba descartado, nada guardado). Hevy: todas las series del ejercicio en una tabla y un ✓ por
      fila; con un rango («3-5») el ✓ apunta el mínimo y, para poner lo real, son cuatro toques; no propone ningún
      peso y el que escribes se copia a todas las filas, calentamientos incluidos. Entreno desde la 0.90.0: una serie
      son dos toques (repeticiones y recámara) con el peso ya puesto.
- [x] **Lo que Dan aceptó del informe** (0.90.0 y 0.90.1): cuatro pestañas y vista «una serie» para quien empieza,
      dibujo pequeño al entrenar, papelera y tipo en la serie de prueba, «Te has saltado…» en una línea, «+ Añadir
      sitio» con nombre, calendario con objetivo de días, recuperación arriba en Entrenar, «kg cada una».
- [ ] **Lo que queda del informe** (Dan decide con fotos en el informe nuevo): mostrar el material junto al nombre
      del ejercicio («Press de banca · barra») en vez de renombrar con una migración; teclado propio con calculadora
      de discos (Hevy la tiene); Ajustes «más intuitivo» (pidió repensarlo, sin detalle); la serie descendente sigue
      siendo la pantalla más cargada del entreno; el «% 1RM» de una casilla no se refresca hasta repintar; el texto
      del paso de la recámara en la guía de bienvenida dice «viene puesta 1» y ya no viene puesta.
- [x] **El aviso del fin del descanso con la pantalla apagada** (0.91.3): va por el servidor de avisos, al segundo.
      Dan lo vio llegar el 26-11-2026 con las notificaciones de la app en importancia alta (0.94.8).
- [ ] **Cuando la app se compile como app de Android de verdad** (decisión de Dan, 07-12-2026): fuera «Pantalla
      encendida mientras entrenas» (`web/js/pantalla.js`, `perfil.pantallaEncendida`, Ajustes → Descansos; 0.94.9).
      Es un apaño de la web: con la app cerrada, el sonido y la vibración del aviso los decide el canal de
      notificaciones de Chrome (en silencio solo vibra, y la vibración depende de Chrome), así que se mantiene la
      pantalla encendida para que avise la propia app. Una app compilada tiene su propio canal de notificaciones y
      puede vibrar (y sonar como alarma) **con la pantalla apagada y el móvil en silencio**: eso es lo que tiene que
      hacer, sin pantalla encendida.
- [x] **Aviso de Google Cloud sobre agentes de IA y MCP** (revisado el 07-12-2026): no afecta a la app. Solo llama a
      la API REST de Drive v3 (`web/js/drive.js`, permiso `drive.file`) desde el navegador de cada usuario, y no es un
      agente de IA: lo de usar MCP desde el 01-02-2027 es para clientes marcados «Use this client for an AI-powered
      agent», y ese no hay que marcarlo nunca. El nivel estándar gratuito no tiene tope diario de peticiones REST,
      solo por minuto (1 000 000 unidades por proyecto y 325 000 por usuario; leer 5, cambiar 50, descargar 200): una
      sincronización gasta unas 55-255 unidades. Los 5000 al día son solo para MCP. No hay que hacer nada.
- [ ] **El aviso del test de atención** (no le llegaba: era un temporizador de la página). Servidor de avisos hecho
      en la 0.89.0 y **creado en Cloudflare el 11-11-2026** (Worker `entreno-avisos`, con su almacén `AVISOS`, la
      variable `ORIGENES` y el cron de cada minuto; responde bien desde fuera). **Falta la prueba real en el móvil
      de Dan**: abrir la app (0.90.0 o posterior) con el aviso activado y ver que llega con la pantalla apagada.
- [x] **Parte del sueño, corregida desde aquí con permiso de Dan** (0.90.0): horas de Ajustes en dos casillas
      (`campoHora`), fuera `huboIlusiones`, `estaSonando`, `faltaCribado` y la importación `modoPVT`. La conversación
      del sueño no estaba en marcha: cuando vuelva, que lea esto y lo de `pvt.js` (0.89.0: tres líneas de importación y
      un bloque al final de `programarAvisoPvt()` y en `quitarAvisoPvt()` para el servidor de avisos).
- [ ] **Dibujos**: de la octava revisión, lo que no necesitaba IA está hecho (0.90.2, `herramientas/fijar_zona.py`) y
      a la espera de que Dan lo marque en https://claude.ai/artifact/XgcLvhLqNji2DioHGBHiJA (colección `dibujos9`,
      antes y después; fuente en `datos-privados/revision-dibujos-9/`, se rehace con su `montar.py`). Lo que pide
      redibujar con IA sigue en `imagenes-ia/cola.md` («Octava revisión» y «Novena pasada»).
- [x] **«Remo en polea» → «Remo en polea a la cintura»** (0.88.2, esquema v39, `RENOMBRADOS_V39`).
- [ ] **Nombres con el material** («Elevaciones laterales con mancuernas»…),
      del repaso de dibujos del 21-10.
- [ ] **Elevación de piernas colgado**: el paso de 2 × 5-8 a 2 × 8-12 es a mano
      (la nota del ejercicio lo recuerda). Si Dan quiere, que la app lo proponga.
- [ ] **Etiqueta «multiarticular»** en el catálogo (ronda 0.66).
- [ ] **App a la medida**: hecho lo de quitar pestañas de la barra (0.87.2, Ajustes → Personalización); falta
      activar o quitar apartados enteros dentro de cada pantalla. Diario fases B y
      C (lo lleva la conversación del sueño) y revisar cómo se apuntan las
      técnicas de alta intensidad.
- [ ] **Decoración**: nombre e icono de la app, muñeco del cuerpo por tema,
      elíptica animada (Gemini y ChatGPT no la sacan).
- [ ] **Cosas de Dan**: publicar la app en la consola de Google; pulsar
      «Actualizar mi rutina» en «Fuerza sin máquinas» (versión 10) y en las dos
      de estirar.


## 0. Encargo de la investigación «Fuerza e hipertrofia» (9-10-2026)

- [x] Aplicado `docs/encargo-bibliografia.md` (0.42.0): bibliografía de 27
      temas, textos de Bilbo, fracciones de Ebben (esquema v12) y «variante de
      Epley con 0,03».
- [x] Punto 4 del encargo (aprobado por Dan, 0.42.1): Morán-Navarro y horas
      estimadas en la recuperación; «se gana poco más y sube la fatiga» por
      encima de 20 series; última bajada al 30 % del 1RM; prueba del 1RM de 3
      a 10 repeticiones; OMS con fuerza 2 o más días.
- [ ] **Aviso del 1RM estimado con muchas repeticiones** (aprobado por Dan
      el 9-10-2026). Cuando el 1RM de un ejercicio salga sobre todo de series
      de más de 10 repeticiones (las Bilbo de 20-30), la app debe avisar de
      que es una estimación poco fiable: las fórmulas aciertan más por debajo
      de 10 (Mayhew 2008, DOI 10.1519/JSC.0b013e31817b02ad) y, con series
      largas, lo que mejora la resistencia con ese peso se lee como «más 1RM».
      Proponer cómo (marca en la gráfica, frase en el resumen, sugerencia de
      comprobarlo con una serie de 3-5) y preguntar a Dan antes de hacerlo.
- [ ] **Técnica «Negativas»** (pedida por Dan el 10-10-2026, para dominadas y
      fondos sin gomas ni máquina asistida). Solo la bajada: se sube con
      ayuda (salto, cajón o pies) y se baja lo más lento posible. Apuntar por
      serie las repeticiones y los segundos de bajada (o el tiempo medio por
      repetición), y que se pueda combinar en la misma serie con repeticiones
      completas primero («2 limpias + 3 negativas»), igual que se combinan las
      técnicas de intensidad. Valorar también un «colgado isométrico» (segundos
      colgado o sujetando arriba) como medida. Progresión propuesta: más
      segundos de bajada o más repeticiones; cuando haya 3 series de 5
      negativas de 5 s, avisar de que toca probar repeticiones completas.
      Distinguirla de «Excéntricas lentas», que hoy es bajar despacio una
      repetición completa. No hay estudio sobre negativas para aprender a hacer
      dominadas: es una decisión práctica; el excéntrico con carga alta da
      fuerza muy específica del excéntrico (Roig 2009, DOI
      10.1136/bjsm.2008.051417) y suele dar más agujetas al principio.
      Preguntar a Dan cómo lo quiere ver antes de hacerlo.
      **Actualización del 10-10-2026:** en su rutina nueva las negativas
      se han sustituido por dominadas con los pies apoyados en un banco
      (las piernas ayudan lo justo), dominadas en racimo (5-6 series de 1-2
      con 45-60 s) y fondos en banco o flexiones cerradas con pies en alto.
      Las negativas bajan de prioridad. Lo que sí le hará falta: apuntar
      cuánto ayudan las piernas en las dominadas con pies apoyados (una
      escala sencilla, como la de la mano en estiramientos) y la altura de
      los pies en flexiones (30 o 61 cm, Ebben 2011). Preguntar a Dan cuando
      pruebe a meter la rutina a mano.

## 0b. Revisión general del código (14-10-2026)

- [x] Arreglado en la 0.43.3: el 1RM de referencia ya no cuenta drop sets ni
      rest-pause (salía inflado y se realimentaba), la fusión guarda antes de
      subir la copia de conflicto, Drive se lista página a página (borrar la
      cuenta lo borra todo), aviso si el móvil se queda sin espacio, fechas de
      ciclo en hora local, medidas del catálogo coherentes, «?» con nombre.
- [ ] Limpiar el CSS que se pisa (colores del mapa, cabecera de la serie,
      cuatro cebras): ronda aparte, probando con oscuro forzado.
- [ ] Rendimiento del entreno: `sugerenciaSerie` se calcula hasta tres veces
      por serie y la calibración del 1RM se rehace con cada cambio.
- [ ] Los tramos de un drop set se crean al pintar (`sesion.js`), sin pasar
      por `estado.cambiar`: crearlos al crear la serie.
- [ ] Preguntar a Dan: las medidas se ordenan solas (reps → tiempo →
      distancia); ¿debería mandar la primera que marque?
- [ ] Código muerto: `buscarEnCatalogo`, `recomendacionesDeSesion`,
      `listaRecomendaciones`, `rutinaActiva`, `elegirNivel`.
- [ ] Intervalos propios: la ✕ es un span dentro de un botón (teclado).

## 0c. Ronda 0.44 (15-10-2026)

- [x] Editor de rutinas: cada ejercicio con foto y resumen, desplegable;
      series por día (marcar cuáles) y «añadir series» rápido (n × de-a,
      normales / drop set en la última / Bilbo / serie máxima), solo en esta
      rutina o en el ejercicio.
- [x] «¿Voy hoy?» en Hoy (árbol de Dan revisado; v5 en su carpeta original).
- [x] Aviso de días sin la rutina a partir de 4.
- [x] Variantes en la lista general: fondos en paralelas con lastre y
      negativos, dominadas con lastre y negativas, flexiones con lastre,
      pájaro a una mano. Las variantes partidas conservan la foto del original.
- [x] 0.46.0: «¿Voy hoy?» en la tarjeta de recuperación y de una pregunta en
      una con barra; últimos entrenamientos en breve (con detalle a un toque);
      Bilbo en hipertrofia; prehecho «De 3 a 5 con 2 en recámara» (doble
      progresión de fuerza, `recamaraMin`); prehechos míos; redondeo de
      pesos (Ajustes y por ejercicio); editor de rutinas con las series del
      día en lista y «Añadir series» en un cartel; «Pegar una rutina escrita»
      (texto o tabla, `rutina-texto.js`).
- [x] 0.45.0: superseries en la rutina; consejos de la v044 programados
      (diagnóstico de bajadas y estancamientos, descansos cortos, técnicas
      de más, sin calentar, dolor, peso sin apuntar, llegar cansado, ciclo a
      punto de acabar, fuerza menos de 2 días); récord al momento en el
      entreno; «Cómo calentar» en Aprender; registro del peso en Cuerpo.
- [ ] Foto según el material elegido (barra / mancuernas / peso corporal):
      hace falta una imagen por variante; con Design.
- [ ] Que el 1RM de las series de pocas repeticiones pese más que el de las
      de 20-30 (la calibración personal lo corrige en parte, no del todo).

## 0d. Encargo «Diario y test» (17-10-2026)

Viene de la investigación «Dormir menos sin perder descanso». Encargo
completo en `docs/encargo-diario-y-test.md` (tres fases, estimación y
fuentes). Hacer la fase A primero: permite empezar la línea base del plan.

- [ ] Fase A: apartado «Diario» (peso reutilizando `peso.js`, sueño con
      tiempo en cama, sueño real y eficiencia, sensación 1-5, alcohol,
      pulso nocturno), resumen semanal con repeticiones de los básicos,
      gráfica, esquema v18 con `diario[]` y `perfil.necesidadSuenoH`.
- [x] **Fase A bis, pedida por Dan el 26-10-2026** con el diario ya en uso
      (6 noches: 8,36 h de sueño real, 94,9 % de eficiencia y hora de
      acostarse entre la 01:10 y las 03:10; duerme bien y a deshora).
      1. **Resumen semanal en el Diario**: medias de los últimos 7 días de
         sueño real, tiempo en cama, eficiencia, pulso nocturno y sensación;
         diferencia entre el punto medio del sueño del fin de semana y el de
         los laborables (jet lag social, Roenneberg 2012); variación de la
         hora de acostarse y de levantarse (la mayor menos la menor), porque
         la regularidad predice la mortalidad mejor que la duración (Windred
         2024); y repeticiones totales de las series de trabajo de los
         básicos de la semana frente a la anterior, sacadas de `sesiones`.
         Una pantalla a 375 px, sin scroll horizontal.
      2. **Aviso de hora de acostarse**: en Ajustes, hora de levantarse
         objetivo y fecha de inicio; la app calcula la hora de acostarse de
         esta semana (objetivo menos `perfil.necesidadSuenoH`, adelantando
         15-30 min por semana desde la hora actual) y la enseña en Inicio
         con las dos que la acompañan: cortar pantallas 2 h antes y cenar
         antes de las 21:00 (paquete de Facer-Childs 2019). Nunca propone
         una hora que deje menos de 7 h de sueño real (Watson 2015).
      El encargo original (`docs/encargo-diario-y-test.md`) ya no está en el
      repositorio; la investigación completa sigue en
      «IA y automatizaciones\Investigación sueño».
      **Hecho (esquema v25).** El «Resumen semanal» del Diario calcula sobre
      los 7 últimos apuntes del diario (`resumenUltimos7` en `diario.js`) y
      saca, un número por línea: medias de sueño real, tiempo en cama,
      eficiencia, pulso y sensación; jet lag social en horas y minutos;
      cuánto se mueven la hora de acostarse y la de levantarse; y las
      repeticiones de trabajo en los básicos frente a los 7 días anteriores
      (un guion si no tienes ninguno de los básicos). Los básicos se
      reconocen por el nombre tolerando variantes, dejando fuera los
      estiramientos y las posturas de yoga. En Ajustes → Perfil están la hora
      de levantarse objetivo, la fecha de inicio y la necesidad de sueño; con
      ellas, la tarjeta de Inicio da la hora de acostarse de esta semana
      (`horaAcostarse`), con pantallas 2 h antes y cena antes de las 21:00, y
      el tope de 7 h de sueño real con su aviso de una línea. Si faltan los
      ajustes o hay menos de 3 noches, la tarjeta dice qué falta en vez de
      inventar un número. Queda pendiente de que Dan lo vea en el móvil.
- [x] **Fase B, primera parte: el test de atención (PVT).** Hecho (esquema
      v26). Pantalla propia a oscuras desde el Diario (`web/js/vistas/pvt.js`),
      con **tres duraciones** elegibles antes de empezar: 3 min (intervalos de
      1 a 4 s, lapso por encima de 355 ms), 5 min y 10 min (de 2 a 10 s, lapso
      por encima de 500 ms). **Por defecto, 5 min.** Los tiempos se miden con
      `performance.now()`; mantener el dedo apoyado no cuenta; salir a mitad o
      irse a segundo plano descarta el test entero sin guardar nada; se pide
      `navigator.wakeLock` con su try/catch.
      El dato principal es la **velocidad de respuesta** (respuestas por
      segundo, la media de 1/TR), con el tiempo de reacción y los lapsos
      debajo: con 7 h en cama la velocidad baja pero los lapsos no suben
      (Belenky 2003). Cada resultado guarda su duración y **las tres no se
      mezclan nunca** (en gente descansada el de 3 min y el de 10 ni se
      parecen, r = 0,134; Antler 2022). Se decide sobre la media de los
      últimos 7 tests, con línea base de los días 8 al 21 y un umbral de
      cambio real del 11-12 % (Thompson 2022); por debajo, variación normal.
      Detrás del «?» de los resultados: no hay baremos publicados de ninguna
      versión (Taillard 2024) y la pantalla táctil añade unos 68 ms
      (Arsintescu 2017), así que no se cambia de móvil ni se compara con
      estudios. Los tests se guardan en el día del diario (`pvt[]`, puede
      haber varios al día) y el resumen semanal lleva velocidad, reacción y
      lapsos con una línea por duración.
      **Recordatorio de la mañana**: `perfil.avisarPvt` y `perfil.avisarPvtHora`
      (por defecto, media hora después de la hora de levantarse), interruptor
      en Ajustes → Descansos y activación también en el Diario. Una web no se
      despierta sola con el navegador cerrado: se programa el aviso con la app
      abierta y se registra `periodicSync` si existe, y lo que no falla es la
      tarjeta de «hoy no lo has hecho» en Hoy y en el Diario.
- [x] **El test encadenado al diario** (pedido por Dan el 26-10-2026:
      «molaría que inicie el contador al llenar mi diario de sueño para hacer
      el test»). Son las dos cosas de la mañana seguidas: apunta la noche y se
      encuentra el test delante sin buscarlo. Cuando el diario de **hoy** tiene
      las horas de la noche (las que hacen falta para calcular el sueño) y hoy
      no hay ningún test hecho, sale un cartel, «Te toca el test de atención»,
      con una línea de que son 5 minutos, una cuenta atrás visible de 5 s y dos
      botones: «Empezar ya (5 min)» y «Ahora no». Al llegar a cero arranca
      solo y entra **directo** al test en la duración de siempre (5 min), sin
      volver a preguntarla (`abrirPVT({ directo: true })`); elegir duración
      sigue estando en «Hacer el test» del Diario. Nunca de golpe y sin avisar:
      el test mide tiempos de reacción y pillarle desprevenido estropea la
      medida. Se cancela con «Ahora no», con la X o tocando fuera, y entonces
      no se insiste: queda la tarjeta de siempre de «hoy no lo has hecho», sin
      segundas ventanas. Sale al llegar a la pantalla del Diario o al tocar
      «Guardar el día», nunca en mitad de lo que estás escribiendo, y **una
      sola vez al día**: el día en que se ofreció se guarda en el aparato
      (localStorage `entreno-pvt-ofrecido`) y no en los datos, así que el
      esquema sigue en v26. Si ya hizo el test antes de rellenar el diario, no
      sale nada; si el aviso de la mañana (`perfil.avisarPvt`) está activado,
      el cartel dice que es el del aviso. En `web/js/vistas/pvt.js`
      (`ofrecerPvtTrasDiario`) y `web/js/vistas/diario.js`.
- [ ] **Fase B, lo que queda**: Karolinska, Epworth, semáforo dominical,
      enlace con «¿Voy hoy?», tema «Sueño y rendimiento» en `bibliografia.js`
      (y corregir la cifra de Craven). Al PVT le falta, cuando Dan lo haya
      usado: gráfica de la velocidad por días y, si la quiere, la fila del
      test en la tabla de 14 días del Diario.
- [ ] `web/sw.js` (lo publica la otra sesión): añadir `./js/vistas/pvt.js` a
      `ARCHIVOS`, o sin conexión fallará el Diario. Y, si se quiere que el
      aviso de la mañana pueda llegar con la app cerrada, escuchar
      `periodicsync` con la etiqueta `pvt-manana`.
- [ ] Fase C: prueba de la cama ampliada y plan de adelanto de fase.

## 1. La app funcionando en condiciones

Es lo primero. Dan lo dijo así el 23-09-2026: *«Me rindo con el tutorial hasta
que la app funcione en condiciones. Centrémonos en eso»*.

- [ ] **Probar de verdad un ciclo entero** con la ficha nueva: que los cuatro
      bloques abarquen todo lo que él tiene apuntado.
- [ ] **Que las demás medidas (distancia, tiempo) puedan mandar en la
      progresión**, no solo tener objetivo del día. Hoy la escalera del ciclo
      la hace el peso o la medida principal.
- [x] Partir un ejercicio en dos variantes (0.24.1).
- [x] Ventana de Google: ya no se abre sola nunca (0.24.1). Queda comprobar en
      el móvil que el cartel con el botón «Renovar» sí la deja abrir.
- [x] Borrar los intervalos guardados (0.24.0).

### Lista del 3-10-2026 (tras probar la 0.37)

- [ ] **Probar borrar un ejercicio** (Dan): que no desaparezca de los
      entrenamientos pasados, recuperarlo en Ajustes y ver que vuelve bien.
- [ ] **Confirmar en su móvil los colores del cuerpo** pintados en lienzo
      (0.38.0). Si siguen saliendo marrones, el lienzo tampoco se libra del
      oscurecido de Ecosia y habrá que buscar otra vía.
- [x] Antebrazo en dos: flexores (palma) y extensores (nudillos), con
      migración de datos v11 (0.39.0).
- [ ] **Cebra en su móvil**: la 0.39 la pinta con un degradado; si tampoco
      sale, mirar qué letras ve en `#/prueba-colores` y usar esa forma.
- [ ] **Opción unilateral** en «Ajustes finos» del ejercicio (a una pierna o
      un brazo), cuando exista el muñeco de lado.
- [x] Comentarios por serie y del entrenamiento en las hojas de Drive (0.39.0).
- [x] Hoja de progresión como sus Excel: un .xlsx de verdad (colores, bordes,
      una pestaña por ejercicio, cada ciclo en su bloque), generado sin
      librerías en `web/js/xlsx.js` (0.43.0). Se puede descargar desde Ajustes.
- [x] Gráfico de araña «Equilibrio» en Cuerpo, idea de Lyfta (0.39.0); periodo a elegir y letra mayor (0.40.1).
- [ ] Equilibrio: dibujitos del cuerpo en cada eje, como Lyfta (Design).
- [x] Worker `entreno-renovador` creado en la cuenta profesional de Cloudflare
      con el código y las dos variables normales (4-10-2026).
- [x] Secretos puestos por Dan y comprobados (6-10-2026).
- [ ] Dan: aceptar la invitación de propietaria del proyecto de Google en la
      cuenta profesional, cambiar el correo de asistencia, «Publicar app» →
      «Confirmar» y quitar la cuenta personal.
- [x] Subdominio cambiado a `entreno-app.workers.dev` (6-10-2026): el Worker
      está en https://entreno-renovador.entreno-app.workers.dev y responde.
- [x] App conectada al renovador (0.41.0). Falta que Dan entre una vez en el
      móvil y en el ordenador (Google pide permiso una última vez).
- [ ] Ecosia en el móvil oscurece la app (colores apagados, cuerpo invertido,
      sin cebra); en Chrome se ve perfecta (capturas del 6-10-2026). Solución
      para Dan: instalarla desde Chrome. Mirar si se puede avisar a quien
      use un navegador que oscurece.

- [ ] **Revisar cómo se apuntan las demás técnicas de alta intensidad**
      (rest-pause, miorrepeticiones, isométrico final, excéntricas lentas,
      unilateral). A Dan no le convence del todo cómo se apuntan, aunque le
      falta probarlas. Pedido el 25-09-2026.
- [ ] **Mirar las apps Lyfta y Hevy** y apuntar qué cosas suyas merecería la
      pena traer aquí. Pedido el 25-09-2026.
- [ ] **Más visual, más intuitivo, menos texto.** Repaso general de la ficha
      del ejercicio y del entrenamiento con ese criterio (25-09-2026: «falta
      pulir y que sea más visual, intuitivo, con menos texto, más sencillo»).
- [x] Drop set: por defecto X−1 (Fink 2018); Ozaki (1 + media por bajada) queda
      como opción en Ajustes y Aprender. Decidido el 27-09-2026.
- [x] «Máximo trabajo»: suelo del 30 % del 1RM (0.27.0).
- [x] Ejercicios antiguos en «solo apuntar»: se quedan así (va a borrar sus
      datos de prueba al empezar de verdad).

### Lista del 27-09-2026 (mensaje largo tras probar la 0.28)

Hoy
- [x] «Entrenar sin rutina» pegado a recuperación: separarlo.
- [x] Recuperación de Hoy: el porcentaje a la derecha de la palabra no es estético.
- [x] Quitar la fecha de arriba y la lista de ejercicios del día.
- [x] «Por qué esta y no otra» y «por qué es así» dentro de un «Más info» plegado, al final.
- [x] «Otras rutinas activas»: botón como los demás, debajo del recuadro junto a
      «Entrenar sin rutina» y «Ver rutinas».

Cuerpo
- [x] Recomendaciones: hacerlo visual. Tres botones sobre el mismo dibujo del
      cuerpo: recuperación, qué necesita más entrenamiento esta semana, qué
      sueles entrenar menos (dos meses). Minileyenda en el recuadro.
- [x] «Mi ritmo de recuperación» → «Ajustar ritmo de recuperación»; en cada
      músculo, además del multiplicador, «Automático» con el multiplicador que
      sale de sus entrenamientos. Descripción plegada.
- [x] «Series por músculo en los últimos 7 días»: series como x/6, objetivos
      ajustables a mano; ordenados de más a menos; colores rojo-amarillo-verde,
      y al pasarse vuelve a amarillo y luego rojo (avisar, sobre todo si no se
      recupera). Explicación corta en viñetas y plegada; barras plegadas; sin
      «vas corto» ni «no has entrenado».
- [x] «De dónde salen estos números» debe abrir la explicación, no solo Ajustes.

Ejercicios
- [x] Abrir por defecto en «solo imagen».
- [x] Salir de un ejercicio a medias sin perder lo editado.
- [x] Gráfica: quitar «C1» del dibujo (dejarlo en la leyenda). Poder ver solo
      ciclos o todo el historial, informes y tendencia del 1RM.
- [x] «Altura o distancia»: no llamarlo salto; unidad elegible (km, m, cm).
      Si marca altura, que no salga el peso en cm: opciones propias por medida.
- [x] Pesos de máquina: avisar de que sin «Generar lista» se usa primero-último
      con los saltos.
- [x] Peso corporal: referencias de cuánto suele pesar cada cosa, en viñetas.
- [x] «Qué apuntas en cada serie además del peso» en una línea; la explicación
      corta bajo el título (0.30).
- [x] Unificar «qué apuntas» (0.33.0, a prueba: si no convence, volver a v0.32.0).
- [x] «Consejos» fuera de Cuerpo: como mucho dos avisos en Hoy, que se
      cierran con la ✕ (vuelven la semana siguiente si siguen pasando); el
      estancamiento de un ejercicio sale en su Progreso (0.33.2).
- [ ] Google Play: cuando a Dan le guste la estética y estén los pendientes.
      De momento, instalada desde Ecosia.
- [x] Botones de corte («llegas a tantas» / «te salen tantas»): reescribir como
      máximo o mínimo que corta.
- [x] Progreso y «cómo suelo programarlo» por separado: poder elegir qué ver.
- [x] Grupo del ejercicio: sigue saliendo «Anterior / Siguiente» (desplegables:
      revisarlo en toda la app).
- [x] Papelera de la serie: en el móvil sale debajo del título, no en la esquina.
- [x] Al modificar un ejercicio: ver todo, ver el informe de progreso o que la
      app guíe pregunta a pregunta.
- [x] Drop set: no deja marcar solo pesos fijos de máquina.
- [x] Tarjeta la primera vez: «Marca lo que quieres que suba sesión a sesión…».
- [x] Por dónde empieza la primera serie: opción «No lo sé» (prueba de 1RM), y
      mismas opciones para la primera y para las siguientes. Quitar «% del
      último valor».
- [x] Botón «hacer prueba» para dejar el 1RM apuntado.
- [x] Explicar fuerza (técnica y repeticiones con carga) e hipertrofia (carga
      mecánica con poca fatiga) con un metaanálisis; una línea en el «?» y más
      en Aprender.
- [x] Filtros plegados en el buscador.

Historial
- [x] Al abrir un día, resumen; editar solo con un botón.
- [x] Buscador y filtros: día, rutina, tipo, ejercicio, músculo.

Ajustes y general
- [x] Política de privacidad en un botón aparte.
- [x] Flecha de volver arriba abajo a la derecha, sin tapar pestañas ni botones.
- [x] Créditos solo en Aprender, no bajo cada imagen.

## 2. Tutorial y explicaciones

Aparcado por decisión suya hasta que lo de arriba esté. No se tira nada de lo
hecho; se retoma entero cuando toque.

- [ ] Revisar el orden y los textos de las tres guías con la app ya estable.
- [ ] Repasar **todas** las descripciones de las progresiones contrastándolas
      con las fuentes (libros, artículos, guías). Solo está hecho lo de Bilbo.
- [ ] Decidir si los «?» del glosario quedan como están.

## 3. Imágenes y estética

Pasado a `pendientes-design.md`. Se deja aquí lo que ya había, como historia.

- [ ] Los botones ‹ Ejercicio x de y › de abajo, al entrenar: funcionan pero no
      convencen de aspecto (2-10-2026).

- [ ] **Dibujos de técnica para todos los ejercicios**, del estilo del que hay
      en «Prensa de piernas»: figura anatómica en 3D, fondo blanco, músculos
      trabajados en rojo. Hay 97 imágenes para 300 ejercicios del catálogo. Las
      que faltan hay que encargarlas a Claude Design (ver
      `encargo-para-design.md`). Ojo con la licencia: las de wger y Everkinetic
      son CC-BY-SA y se citan; las nuevas serían propias. Gemelos en
      multipower, prensa y burro: sin imagen, la que tomaban prestada no
      se correspondía (2-10-2026).
- [ ] **Nombre e icono de la app**, y los seis temas del encargo de Design
      («luego ya decoramos»).

## 4. Cosas de Dan, fuera del código

- [ ] Publicar la app en la consola de Google (quitar el aviso de «app sin
      verificar»). Ver `google-cloud.md`.

---

## Preguntas abiertas

- ¿Una serie de calentamiento debe contar para la recuperación? Hoy no cuenta.
  Con 5 o 6 repeticiones de recámara y un 20 % del 1RM la fatiga es pequeña,
  pero no es cero. Pendiente de decidir con las fuentes delante.
- ¿Hasta dónde llega la app web? Dan preguntó si esto podrá ser «una app
  genuina» algún día. Respuesta corta: sí, y sin rehacerla (ver la nota en
  CLAUDE.md). Queda anotado por si algún día quiere darle ese paso.

## 0d. Ronda 0.54 (20-10-2026): lo que queda

- [ ] **Comprobar la rutina «Fuerza sin máquinas» contra la que tiene Dan
  estipulada**, día por día y serie por serie (él no ha podido; pidió dejarlo
  como pendiente). Esperar también a la respuesta de la conversación de
  investigación sobre el calentamiento (cuántas series de aproximación, a qué
  % y con cuántas repeticiones; por qué máxima y luego bajar).
- [ ] **App a la medida de cada uno** (idea de Dan, sin prisa): activar o
  quitar apartados enteros (Diario, Cuerpo, Historial…) y, dentro de cada
  uno, lo que se ve (por ejemplo, en Hoy el sueño sí y el peso no).
- [ ] Dibujos: pasar el resto de muñecos al estilo de línea si a Dan le
  gustan los de prueba (curl nórdico y elevación de piernas colgado); remo en
  máquina (sale el de polea); flexiones en pica y en pino, aperturas de pecho
  y elevaciones laterales en polea, sin animar.
- [ ] Diario, fases B y C (ver CLAUDE.md, ronda 0.52.0).

- [ ] **Programar a mano sigue sin ser intuitivo** (Dan, 21-10-2026: «es en
      mi opinión el apartado más flojo de la app»). Pendiente que él meta una
      rutina a mano entera para ver dónde se atasca y rehacerlo con eso.
- [x] (Hecho en la 0.59.1, licencia CC0) Sonidos de la caja de la presentación con su grabación de Freesound
      («box impact.wav», en la carpeta del proyecto): primer golpe al caer,
      segundo «paf». Falta saber su licencia antes de subirla al repositorio.
- [ ] Empezar por el día de la rutina que uno quiera: ya existe «Otro día de
      la rutina» en Hoy; comprobar que Dan lo encuentra.

## Del repaso de dibujos (21-10-2026)

- Nombres de ejercicio con el material: «Elevaciones laterales con mancuernas», «Elevaciones
  frontales con mancuerna»… Dan lo pidió para todos («lo tendrás que comprobar con todo»). Cambiar
  el nombre necesita migración (los entrenamientos guardan el ejercicio) y alias en creditos.json.
- Plancha: la estática debe decir que es estática; la dinámica y la de arrastre de kettlebell,
  con su propia animación.

## Ronda 0.66 (26-10-2026)

- [ ] **Etiqueta «multiarticular» en el catálogo** (idea de Dan vía la conversación del sueño): contar los
  ejercicios multiarticulares y no solo los cinco básicos; el resumen del sueño (`esBasico` en diario.js) podría
  usarla cuando exista.
- [x] **1RM de referencia y días malos** (hecho en la 0.67.0: manda la mejor de las 3 últimas máximas): ¿la última máxima manda aunque ese día
  estuvieras cansado? Él propone la media de las 3 últimas. Pendiente de que elija.
- [ ] **Elíptica animada** (Dan): pedir a la IA que anime el brazo que falta y alternar las imágenes con la central;
  antes, comprobar que las palancas cuadran con el brazo que toca. Si no sale, se queda quieta.
- [ ] Muñeco del cuerpo y dibujos de cada tema (cables en Terminal, como Axiom Verge): con Design, al final.

- Copiar una idea de la app de entrenamiento «Heavy» (To Do de Dan, 28-10): falta que Dan pase capturas de qué función.
