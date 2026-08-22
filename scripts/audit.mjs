/**
 * Barrido de revisión: recorre todas las vistas en escritorio y móvil y
 * reporta desbordes, espacio muerto y el estado de las piezas que ya
 * han fallado antes (tabla, cajón del héroe, alineación del héroe).
 *
 *   node scripts/audit.mjs <puerto-cdp> <puerto-sitio>
 */
const [cdpPort = '9228', sitePort = '4400'] = process.argv.slice(2);

const lista = await (await fetch(`http://127.0.0.1:${cdpPort}/json/list`)).json();
const objetivo = lista.find((x) => x.type === 'page');
const ws = new WebSocket(objetivo.webSocketDebuggerUrl);
await new Promise((r, j) => { ws.onopen = r; ws.onerror = j; });

let id = 0;
const pend = new Map();
const oy = new Map();
ws.onmessage = (e) => {
  const m = JSON.parse(e.data);
  if (m.id && pend.has(m.id)) {
    const { res, rej } = pend.get(m.id);
    pend.delete(m.id);
    m.error ? rej(new Error(JSON.stringify(m.error))) : res(m.result);
  } else if (m.method && oy.has(m.method)) { oy.get(m.method)(); oy.delete(m.method); }
};
const s = (method, params = {}) =>
  new Promise((res, rej) => { const n = ++id; pend.set(n, { res, rej }); ws.send(JSON.stringify({ id: n, method, params })); });
const ev = async (expr) => {
  const r = await s('Runtime.evaluate', { expression: expr, awaitPromise: true, returnByValue: true });
  if (r.exceptionDetails) throw new Error(r.exceptionDetails.text);
  return r.result?.value;
};

const SONDA = `(() => {
  const d = document.documentElement, cw = d.clientWidth;
  const fuera = [];
  document.querySelectorAll('*').forEach(el => {
    const r = el.getBoundingClientRect();
    if (r.width > 0 && r.right > cw + 1 && !el.closest('pre') && !el.closest('.tabla-scroll')) {
      const c = typeof el.className === 'string' ? el.className.split(' ')[0] : '';
      fuera.push(el.tagName.toLowerCase() + (c ? '.' + c : ''));
    }
  });
  // espacio muerto real entre el contenido y el pie
  const pie = document.querySelector('footer'), main = document.getElementById('main');
  let fondo = -1e9;
  main.querySelectorAll('*').forEach(el => { const r = el.getBoundingClientRect(); if (r.height > 0 && r.bottom > fondo) fondo = r.bottom; });
  const tw = document.querySelector('.tabla-scroll');
  const campo = document.querySelector('.field');
  let cajon = null;
  if (campo) {
    const rf = campo.getBoundingClientRect();
    const b = [...campo.querySelectorAll('.box')].map(x => x.getBoundingClientRect());
    if (b.length) cajon = Math.round(((rf.height - Math.min(...b.map(c => c.top - rf.top))) / rf.height) * 100);
  }
  const hl = document.querySelector('.hero__left'), ul = document.querySelector('.tipos');
  return {
    overflowX: d.scrollWidth > cw,
    desbordan: [...new Set(fuera)].slice(0, 5),
    antes_pie: Math.round(pie.getBoundingClientRect().top - fondo),
    tabla: tw ? {
      td_pad: getComputedStyle(document.querySelector('.prose td')).padding,
      collapse: getComputedStyle(document.querySelector('.prose table')).borderCollapse,
      scrollea: tw.scrollWidth > tw.clientWidth
    } : null,
    cajon_pct: cajon,
    hero_sobra: (hl && ul) ? Math.round(hl.getBoundingClientRect().bottom - ul.getBoundingClientRect().bottom) : null
  };
})()`;

await s('Page.enable');
await s('Runtime.enable');

const rutas = ['/', '/entradas', '/nosotros', '/entradas/deber-complejidad-algoritmica/', '/404'];

for (const [w, h, etq] of [[1440, 900, 'escritorio'], [390, 844, 'movil']]) {
  console.log(`\n--- ${etq} (${w}px) ---`);
  await s('Emulation.setDeviceMetricsOverride', { width: w, height: h, deviceScaleFactor: 1, mobile: w < 768 });
  for (const ruta of rutas) {
    const cargado = new Promise((r) => oy.set('Page.loadEventFired', r));
    await s('Page.navigate', { url: `http://localhost:${sitePort}${ruta}` });
    await cargado;
    const espera = ruta === '/' ? 3800 : 400;
    await ev(`document.fonts.ready.then(() => new Promise(r => setTimeout(r, ${espera}))).then(() => 1)`);
    console.log(ruta.padEnd(42), JSON.stringify(await ev(SONDA)));
  }
}

ws.close();
