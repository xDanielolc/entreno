// Una sola pestaña activa.
//
// Cada pestaña (o ventana de la app instalada) guarda en el dispositivo TODO lo que tiene en memoria. Con dos abiertas
// en el mismo navegador, la que llevaba días sin tocar podía guardar encima de la otra y, si además subía a Drive a la
// vez, lo de la otra se perdía. Ahora la última que se abre se queda con la llave (Web Locks) y las demás se duermen:
// guardan lo que tuvieran a medias, dejan de guardar y de sincronizar y enseñan un cartel con «Usar aquí».

import * as estado from './estado.js';

const LLAVE = 'entreno-pestana-activa';
const canal = 'BroadcastChannel' in self ? new BroadcastChannel('entreno-pestanas') : null;
const yo = crypto.randomUUID?.() ?? String(Math.random());
let soltarLlave = null;

// Antes de abrir los datos. Si otra pestaña tiene la llave, le pide que guarde y se duerma; si no contesta en un
// segundo y medio (una pestaña congelada en segundo plano), se la quita: al despertar, esa ya no guarda nada.
export async function tomarElRelevo() {
  if (!navigator.locks || !canal) return;
  const quedarse = (opciones) => new Promise((listo) => {
    let concedida = false;
    navigator.locks.request(LLAVE, opciones, (llave) => {
      if (!llave) { listo(false); return undefined; }
      concedida = true;
      listo(true);
      return new Promise((soltar) => { soltarLlave = soltar; });
    }).catch(() => {
      if (concedida) dormir({ guardar: false });   // otra pestaña nos la ha quitado
      else listo(false);                            // dejamos de esperar
    });
  });
  if (await quedarse({ ifAvailable: true })) return;
  canal.postMessage({ tipo: 'relevo', de: yo });
  const parar = new AbortController();
  const reloj = setTimeout(() => parar.abort(), 1500);
  const cogida = await quedarse({ signal: parar.signal });
  clearTimeout(reloj);
  if (!cogida) await quedarse({ steal: true });
}

canal?.addEventListener('message', (e) => {
  if (e.data?.tipo === 'relevo' && e.data.de !== yo && soltarLlave) dormir({ guardar: true });
});

function dormir({ guardar }) {
  if (estado.dormida()) return;
  estado.dormir({ guardar });
  const soltar = soltarLlave;
  soltarLlave = null;
  // Suelta la llave cuando lo guardado ya está escrito.
  Promise.resolve(estado.guardando()).finally(() => soltar?.());
  pintarCartel();
}

function pintarCartel() {
  if (document.querySelector('.pestana-dormida')) return;
  const boton = document.createElement('button');
  boton.className = 'boton';
  boton.textContent = 'Usar aquí';
  boton.addEventListener('click', () => location.reload());
  const titulo = document.createElement('h2');
  titulo.textContent = 'La app está abierta en otra pestaña';
  const texto = document.createElement('p');
  texto.textContent = 'Para que no se pisen los datos, solo funciona en una a la vez. Lo de aquí ya está guardado.';
  const caja = document.createElement('div');
  caja.className = 'tarjeta';
  caja.append(titulo, texto, boton);
  const fondo = document.createElement('div');
  fondo.className = 'pestana-dormida';
  fondo.append(caja);
  document.body.append(fondo);
}
