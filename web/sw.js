// Service worker: permite abrir la app sin conexión.
//
// Estrategia «primero la copia» (desde la 0.94.1): al instalar una versión se
// guardan todos sus archivos y desde ahí se sirven sin esperar a la red. Cuando
// se publica otra versión, el navegador la instala sola y la app avisa.
//
// Solo se ocupa del CÓDIGO de la app. Los datos del usuario nunca pasan por
// aquí: viven en el dispositivo (IndexedDB) y en su Google Drive.

const VERSION = '0.100.0';
const CACHE = `entreno-${VERSION}`;
// Las imágenes van en un almacén aparte que NO se borra al actualizar la app:
// así se ven sin conexión aunque haya salido una versión nueva.
// Si cambian las imágenes, se sube el número y los móviles bajan las nuevas.
const CACHE_IMAGENES = 'entreno-imagenes-63';  // el mismo nombre en app.js (guardarImagenesParaSinConexion)
// Los audios de hipnosis, igual: almacén aparte que NO se borra al actualizar
// la app. Pesan varios megas cada uno y no cambian nunca, así que se guardan
// la primera vez que suenan y a partir de ahí se oyen sin conexión. Si algún
// día se cambia un audio sin cambiarle el nombre, se sube este número.
const CACHE_AUDIOS = 'entreno-audios-1';
// Qué avisos hay pendientes y para cuándo (lo apunta la app, avisos-push.js): con eso se pone el texto del push.
const CACHE_AVISOS = 'entreno-avisos-1';

const ARCHIVOS = [
  './',
  './index.html',
  './manifest.webmanifest',
  './privacidad.html',
  './css/estilo.css',
  './iconos/icono.svg',
  './iconos/icono-v2-192.png',
  './js/app.js',
  './js/vistas/guia-estilo.js',
  './js/vistas/prueba-presentacion.js',
  './js/vistas/prueba-botones.js',
  './js/vistas/configurar-series.js',
  './fuentes/Manrope.ttf',
  './sonidos/caja-golpe.wav',
  './sonidos/caja-paf.wav',
  './js/iconos.js',
  './js/lluvia-matrix.js',
  './js/vistas/cribado.js',
  './js/vistas/historico-pvt.js',
  './js/vistas/pvt.js',
  './js/peso.js',
  './js/records.js',
  './js/fotos.js',
  './js/diario.js',
  './js/habitos.js',
  './js/vistas/habitos.js',
  './js/plan-sueno.js',
  './js/vistas/plan-sueno.js',
  './js/vistas/bajon.js',
  './js/audios.js',
  './js/avisos-push.js',
  './js/vistas/audios.js',
  './js/presentacion.js',
  './js/vistas/diario.js',
  './js/vistas/importar.js',
  './js/rapidas.js',
  './js/medidas-estiramiento.js',
  './js/rutina-texto.js',
  './js/vistas/voy-hoy.js',
  './js/almacen-local.js',
  './js/bibliografia.js',
  './js/calculos.js',
  './js/ciclos.js',
  './js/catalogo.js',
  './js/musculos.js',
  './js/recuperacion.js',
  './js/config.js',
  './js/drive.js',
  './js/esquema.js',
  './js/exportar.js',
  './js/xlsx.js',
  './js/formula1rm.js',
  './js/recomendaciones.js',
  './js/sedes.js',
  './js/plantillas.js',
  './js/modo-prueba.js',
  './js/imagenes.js',
  './js/series.js',
  './js/estado.js',
  './js/google-auth.js',
  './js/sincronizacion.js',
  './js/fusion.js',
  './js/ui.js',
  './js/pantalla.js',
  './js/pestana-unica.js',
  './js/version.js',
  './js/vistas/ajustes.js',
  './js/vistas/bienvenida.js',
  './js/vistas/cuerpo.js',
  './js/vistas/descanso.js',
  './js/vistas/ejercicios.js',
  './js/vistas/graficas.js',
  './js/vistas/historial.js',
  './js/vistas/inicio.js',
  './js/vistas/instalar.js',
  './js/vistas/resumen-sesion.js',
  './js/vistas/rutinas.js',
  './js/vistas/selector-ejercicios.js',
  './js/vistas/sesion.js',
  './js/vistas/tecnicas.js',
  './js/vistas/tira.js',
  './js/vistas/records.js',
  './js/vistas/medidas.js',
  './js/vistas/fotos-progreso.js',
  './js/vistas/cifras.js',
  './js/vistas/tutorial.js',
  './js/vistas/aprender.js',
  './js/vistas/glosario.js',
  './js/vistas/intervalos.js',
  './js/vistas/reloj-serie.js',
  './js/vistas/cuestionario.js',
  './js/vistas/prueba-colores.js',
  './js/vistas/equilibrio.js',
];

self.addEventListener('install', (evento) => {
  evento.waitUntil(
    caches.open(CACHE)
      .then((cache) => cache.addAll(ARCHIVOS.map((url) => new Request(url, { cache: 'reload' }))))
      .then(() => self.skipWaiting()));
});

self.addEventListener('activate', (evento) => {
  evento.waitUntil(
    caches.keys()
      .then((claves) => Promise.all(claves.filter((c) => ![CACHE, CACHE_IMAGENES, CACHE_AUDIOS, CACHE_AVISOS].includes(c)).map((c) => caches.delete(c))))
      .then(() => self.clients.claim()));
});

self.addEventListener('fetch', (evento) => {
  const peticion = evento.request;
  const url = new URL(peticion.url);
  // Google (inicio de sesión y Drive) y cualquier otro dominio: sin tocar.
  if (peticion.method !== 'GET' || url.origin !== self.location.origin) return;

  // Imágenes: primero la copia guardada (no cambian) y, si no está, se
  // descarga y se guarda para siempre.
  if (url.pathname.includes('/imagenes/') && !url.pathname.endsWith('.json')) {
    evento.respondWith((async () => {
      const cache = await caches.open(CACHE_IMAGENES);
      const guardada = await cache.match(peticion, { ignoreSearch: true });
      if (guardada) return guardada;
      const respuesta = await fetch(peticion);
      if (respuesta.ok) cache.put(peticion, respuesta.clone());
      return respuesta;
    })());
    return;
  }

  // Audios: igual que las imágenes, pero sin el tope de 4 s de la red, porque
  // son de varios megas. La pantalla los pide con fetch() entero (nunca por
  // tramos), que es justo lo que se puede guardar.
  if (url.pathname.includes('/audios/')) {
    evento.respondWith((async () => {
      const cache = await caches.open(CACHE_AUDIOS);
      const guardada = await cache.match(peticion, { ignoreSearch: true });
      if (guardada) return guardada;
      const respuesta = await fetch(peticion);
      if (respuesta.ok && respuesta.status === 200) cache.put(peticion, respuesta.clone());
      return respuesta;
    })());
    return;
  }

  // El código: primero la copia de ESTA versión, que se guardó entera al instalarla. Antes iba primero a la red y,
  // con poca cobertura (la del gimnasio), esperaba hasta 4 s por cada archivo: la app iba a tirones (Dan, 24-11-2026).
  // Las versiones nuevas llegan igual: el navegador mira sw.js por su cuenta, instala la nueva con todos sus archivos
  // y la app avisa con «Actualizar».
  evento.respondWith((async () => {
    const deEstaVersion = await (await caches.open(CACHE)).match(peticion, { ignoreSearch: true });
    if (deEstaVersion) return deEstaVersion;
    try {
      // Lo que no se guardó al instalar (pocas cosas): a la red, sin esperar eternamente.
      const respuesta = await fetch(peticion, { cache: 'no-cache', signal: AbortSignal.timeout(6000) });
      if (respuesta.ok) {
        const cache = await caches.open(CACHE);
        cache.put(peticion, respuesta.clone());
      }
      return respuesta;
    } catch {
      const guardada = await caches.match(peticion, { ignoreSearch: true });
      if (guardada) return guardada;
      if (peticion.mode === 'navigate') return caches.match('./index.html');
      throw new Error('Sin conexión y sin copia guardada');
    }
  })());
});

// El aviso que manda el servidor de avisos a su hora (`herramientas/cloudflare/avisos.js`). Llega sin contenido:
// el texto se pone aquí. Por la mañana es el test de atención de la mañana y, desde las 15:00, el de la tarde. Si la
// app ya enseñó el suyo (estaba abierta), se repone sin volver a vibrar.
self.addEventListener('push', (evento) => {
  evento.waitUntil((async () => {
    // El push llega sin texto: se mira qué aviso de los apuntados por la app toca ahora.
    let apuntados = null;
    try {
      const ficha = await (await caches.open(CACHE_AVISOS)).match('./__avisos-pendientes');
      if (ficha) apuntados = (await ficha.json()).avisos ?? [];
    } catch { apuntados = null; }
    const ahora = Date.now();
    // Sin ficha (una app anterior a la 0.91.3), como siempre: es el test de atención.
    let tipo = apuntados ? null : 'pvt';
    if (apuntados) {
      // El más cercano a ahora: un descanso vale si acabó hace menos de 3 minutos; un test, hasta media hora después.
      const vale = (a) => (a.tipo === 'descanso' || a.tipo === 'bajon' ? ahora - a.cuando < 3 * 60_000 : ahora - a.cuando < 31 * 60_000) && a.cuando - ahora < 15_000;
      const toca = apuntados.filter(vale).sort((a, b) => Math.abs(a.cuando - ahora) - Math.abs(b.cuando - ahora))[0];
      tipo = toca ? (['descanso', 'bajon'].includes(toca.tipo) ? toca.tipo : 'pvt') : null;
    }
    // El final del bajón de la tarde (vistas/bajon.js): despertar suave, sin insistir.
    if (tipo === 'bajon') {
      await self.registration.showNotification('Fin del bajón', {
        body: 'Abre los ojos, estírate y levántate despacio.', tag: 'bajon', renotify: true,
        icon: './iconos/icono-v2-192.png', badge: './iconos/icono-v2-192.png', vibrate: [500, 250, 500],
        data: { url: `${self.registration.scope}#/diario` },
      });
      return;
    }
    if (tipo === 'descanso') {
      // Con la app a la vista ya suena y vibra ella: la notificación solo cambia de texto, en silencio.
      const ventanas = await self.clients.matchAll({ type: 'window', includeUncontrolled: true });
      const aLaVista = ventanas.some((v) => v.visibilityState === 'visible');
      const ya = (await self.registration.getNotifications({ tag: 'descanso' })).some((n) => n.title.startsWith('¡Descanso terminado'));
      await self.registration.showNotification('¡Descanso terminado!', {
        body: 'A por la siguiente serie.', tag: 'descanso', renotify: !aLaVista && !ya, silent: aLaVista || ya,
        icon: './iconos/icono-v2-192.png', badge: './iconos/icono-v2-192.png',
        ...(aLaVista || ya ? {} : { vibrate: [700, 250, 700, 250, 1000, 250, 1000] }), requireInteraction: true,   // silenciosa: sin `vibrate`, o el navegador la rechaza
        data: { url: ventanas[0]?.url ?? self.registration.scope },
      });
      return;
    }
    if (tipo !== 'pvt') return;   // un aviso que ya no toca (el descanso se saltó): nada
    const tarde = new Date().getHours() >= 15;
    const tag = tarde ? 'pvt-tarde' : 'pvt';
    const ya = await self.registration.getNotifications({ tag });
    await self.registration.showNotification(tarde ? 'Test de atención de la tarde' : 'Test de atención', {
      body: tarde ? 'El segundo del día. Son 5 minutos, y es el que recoge el cansancio acumulado.'
        : 'Hoy aún no lo has hecho. Son 5 minutos, antes del té o el café.',
      tag, renotify: ya.length === 0, icon: './iconos/icono-v2-192.png', badge: './iconos/icono-v2-192.png',
      vibrate: [400, 200, 400], data: { url: `${self.registration.scope}#/diario` },
    });
  })());
});

// Al tocar la notificación del descanso, se vuelve a la app (o se abre).
self.addEventListener('notificationclick', (evento) => {
  evento.notification.close();
  evento.waitUntil((async () => {
    const ventanas = await self.clients.matchAll({ type: 'window', includeUncontrolled: true });
    if (ventanas.length) return ventanas[0].focus();
    return self.clients.openWindow(evento.notification.data?.url ?? './');
  })());
});
