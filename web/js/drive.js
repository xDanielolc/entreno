// Acceso a Google Drive (API REST v3).
//
// Con el permiso drive.file la app solo ve los archivos que ella misma ha
// creado. Todo lo demás del Drive del usuario es invisible para ella.
//
// La revisión de los datos se guarda también en las propiedades del archivo
// (appProperties), para saber si Drive tiene algo más nuevo sin descargarlo.

import { tokenVigente } from './google-auth.js';

const API = 'https://www.googleapis.com/drive/v3';
const API_SUBIDA = 'https://www.googleapis.com/upload/drive/v3';
const TIPO_CARPETA = 'application/vnd.google-apps.folder';
const NOMBRE_CARPETA = 'App de entrenamiento';

export class ErrorDrive extends Error {
  constructor(mensaje, estado) {
    super(mensaje);
    this.name = 'ErrorDrive';
    this.estado = estado;           // 401 = hay que volver a conectar
  }
}

async function peticion(url, opciones = {}) {
  const token = tokenVigente();
  if (!token) throw new ErrorDrive('Sin conexión con Google', 401);
  let respuesta;
  try {
    respuesta = await fetch(url, {
      ...opciones,
      headers: { Authorization: `Bearer ${token}`, ...(opciones.headers || {}) },
    });
  } catch {
    throw new ErrorDrive('Sin conexión a internet', 0);
  }
  if (!respuesta.ok) {
    let detalle = '';
    try { detalle = (await respuesta.json()).error?.message || ''; } catch { /* nada */ }
    throw new ErrorDrive(`Drive respondió ${respuesta.status} ${detalle}`.trim(), respuesta.status);
  }
  return respuesta;
}

function escaparConsulta(texto) {
  return texto.replace(/\\/g, '\\\\').replace(/'/g, "\\'");
}

export async function usuarioActual() {
  const r = await peticion(`${API}/about?fields=user(emailAddress,displayName)`);
  return (await r.json()).user;
}

async function buscar(consulta) {
  const q = encodeURIComponent(`${consulta} and trashed = false`);
  const campos = encodeURIComponent('files(id,name,appProperties,modifiedTime,headRevisionId)');
  const r = await peticion(`${API}/files?q=${q}&fields=${campos}&orderBy=modifiedTime desc&spaces=drive`);
  return (await r.json()).files;
}

let carpetaId = null;
async function carpetaDeLaApp() {
  if (carpetaId) return carpetaId;
  const existentes = await buscar(`name = '${NOMBRE_CARPETA}' and mimeType = '${TIPO_CARPETA}'`);
  if (existentes.length) { carpetaId = existentes[0].id; return carpetaId; }
  const r = await peticion(`${API}/files?fields=id`, {
    method: 'POST',
    headers: { 'Content-Type': 'application/json' },
    body: JSON.stringify({ name: NOMBRE_CARPETA, mimeType: TIPO_CARPETA }),
  });
  carpetaId = (await r.json()).id;
  return carpetaId;
}

// Mete un archivo en la carpeta de la app si no está ya (los creados por
// versiones antiguas o desde otro dispositivo pueden haber quedado sueltos en
// «Mi unidad»). Devuelve true si lo ha movido.
export async function asegurarEnCarpeta(id) {
  const padre = await carpetaDeLaApp();
  const r = await peticion(`${API}/files/${id}?fields=parents`);
  const padres = (await r.json()).parents ?? [];
  if (padres.includes(padre)) return false;
  const quitar = padres.length ? `&removeParents=${padres.join(',')}` : '';
  await peticion(`${API}/files/${id}?addParents=${padre}${quitar}&fields=id`, { method: 'PATCH' });
  return true;
}

// Recoge en la carpeta todo lo que la app haya dejado suelto.
export async function ordenarCarpeta() {
  const padre = await carpetaDeLaApp();
  const archivos = await listarTodo();
  let movidos = 0;
  for (const a of archivos) {
    if (a.id === padre || a.mimeType === TIPO_CARPETA) continue;
    if (a.parents?.includes(padre)) continue;   // ya está dentro: sin preguntar a Drive
    if (await asegurarEnCarpeta(a.id)) movidos += 1;
  }
  return movidos;
}

export async function buscarArchivo(nombre) {
  const [archivo] = await buscar(`name = '${escaparConsulta(nombre)}' and mimeType = 'application/json'`);
  return archivo || null;
}

export async function metadatos(id) {
  const r = await peticion(`${API}/files/${id}?fields=id,name,appProperties,modifiedTime,trashed,headRevisionId`);
  return r.json();
}

export async function descargar(id) {
  const r = await peticion(`${API}/files/${id}?alt=media`);
  return r.json();
}

// Las versiones guardadas de un archivo (sus id), de la más vieja a la más nueva. Con ellas la sincronización ve si otro
// dispositivo ha subido algo justo entre que miró Drive y subió lo suyo.
export async function revisiones(id) {
  const ids = [];
  let pagina = null;
  do {
    const r = await peticion(`${API}/files/${id}/revisions?pageSize=200&fields=nextPageToken,revisions(id)`
      + (pagina ? `&pageToken=${encodeURIComponent(pagina)}` : ''));
    const json = await r.json();
    ids.push(...(json.revisions || []).map((x) => x.id));
    pagina = json.nextPageToken;
  } while (pagina);
  return ids;
}

export async function descargarRevision(id, revision) {
  const r = await peticion(`${API}/files/${id}/revisions/${revision}?alt=media`);
  return r.json();
}

// Un archivo binario (las fotos de progreso), como Blob.
export async function descargarBinario(id) {
  const r = await peticion(`${API}/files/${id}?alt=media`);
  return r.blob();
}

// contenido: un objeto (se guarda como JSON) o un texto ya hecho (CSV…).
function cuerpoMultiparte(metadatosArchivo, contenido, mime = 'application/json') {
  const limite = `limite${crypto.getRandomValues(new Uint32Array(1))[0]}`;
  // Archivos binarios (el Excel): el cuerpo va como Blob, sin pasar a texto.
  if (contenido instanceof Uint8Array) {
    const cuerpo = new Blob([
      `--${limite}\r\nContent-Type: application/json; charset=UTF-8\r\n\r\n${JSON.stringify(metadatosArchivo)}\r\n`
        + `--${limite}\r\nContent-Type: ${mime}\r\n\r\n`,
      contenido, `\r\n--${limite}--`]);
    return { cuerpo, tipo: `multipart/related; boundary=${limite}` };
  }
  const texto = typeof contenido === 'string' ? contenido : JSON.stringify(contenido);
  const cuerpo =
    `--${limite}\r\nContent-Type: application/json; charset=UTF-8\r\n\r\n` +
    `${JSON.stringify(metadatosArchivo)}\r\n` +
    `--${limite}\r\nContent-Type: ${mime}; charset=UTF-8\r\n\r\n` +
    `${texto}\r\n--${limite}--`;
  return { cuerpo, tipo: `multipart/related; boundary=${limite}` };
}

export async function crear(nombre, contenido, propiedades = {}, mime = 'application/json') {
  const padre = await carpetaDeLaApp();
  const { cuerpo, tipo } = cuerpoMultiparte(
    { name: nombre, mimeType: mime, parents: [padre], appProperties: propiedades }, contenido, mime);
  const r = await peticion(`${API_SUBIDA}/files?uploadType=multipart&fields=id,appProperties,headRevisionId`, {
    method: 'POST', headers: { 'Content-Type': tipo }, body: cuerpo,
  });
  return r.json();
}

export async function actualizar(id, contenido, propiedades = {}, mime = 'application/json') {
  const { cuerpo, tipo } = cuerpoMultiparte({ appProperties: propiedades }, contenido, mime);
  const r = await peticion(`${API_SUBIDA}/files/${id}?uploadType=multipart&fields=id,appProperties,headRevisionId`, {
    method: 'PATCH', headers: { 'Content-Type': tipo }, body: cuerpo,
  });
  return r.json();
}

// Un archivo cualquiera de la app por su nombre (CSV incluidos).
export async function buscarPorNombre(nombre) {
  const [archivo] = await buscar(`name = '${escaparConsulta(nombre)}'`);
  return archivo || null;
}

// Todo lo que la app ha creado en Drive: archivos y su carpeta.
export async function listarTodo() {
  const campos = encodeURIComponent('nextPageToken,files(id,name,mimeType,parents,appProperties)');
  const todos = [];
  let pagina = null;
  do {
    const r = await peticion(`${API}/files?q=${encodeURIComponent('trashed = false')}&fields=${campos}&pageSize=200&spaces=drive`
      + (pagina ? `&pageToken=${encodeURIComponent(pagina)}` : ''));
    const json = await r.json();
    todos.push(...(json.files || []));
    pagina = json.nextPageToken;
  } while (pagina);
  return todos;
}

// Cambia solo las etiquetas de un archivo, sin tocar su contenido.
export async function marcar(id, propiedades) {
  const r = await peticion(`${API}/files/${id}?fields=id,appProperties`, {
    method: 'PATCH', headers: { 'Content-Type': 'application/json' }, body: JSON.stringify({ appProperties: propiedades }),
  });
  return r.json();
}

// Borrado definitivo (no va a la papelera de Drive).
export async function borrar(id) {
  await peticion(`${API}/files/${id}`, { method: 'DELETE' });
}
