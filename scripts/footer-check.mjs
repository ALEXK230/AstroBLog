/**
 * Comprueba el pie: el relleno de la marca al entrar en pantalla, sus
 * dos rutas de degradación (sin línea de tiempo de scroll y con
 * movimiento reducido) y el contraste del colofón.
 *
 *   node scripts/footer-check.mjs <puerto-cdp> <puerto-sitio>
 */
import { writeFileSync, mkdirSync } from 'node:fs';

const [cdpPort = '9231', sitePort = '4430'] = process.argv.slice(2);

const lista = await (await fetch(`http://127.0.0.1:${cdpPort}/json/list`)).json();
const ws = new WebSocket(lista.find((x) => x.type === 'page').webSocketDebuggerUrl);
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
  if (r.exceptionDetails) throw new Error(r.exceptionDetails.exception?.description || r.exceptionDetails.text);
  return r.result?.value;
};

const CONTRASTE = String.raw`(() => {
  const lum = c => { const [r,g,b] = c.map(v => { v/=255; return v <= 0.03928 ? v/12.92 : Math.pow((v+0.055)/1.055, 2.4); }); return 0.2126*r + 0.7152*g + 0.0722*b; };
  const parse = s => { const n = (s.match(/-?[\d.]+/g) || []).map(Number); const frac = /color\(/.test(s); return frac ? n.slice(0,3).map(v => Math.round(v*255)) : n.slice(0,3); };
  const ratio = (a,b) => { const L1 = lum(a), L2 = lum(b); return +(((Math.max(L1,L2)+0.05)/(Math.min(L1,L2)+0.05))).toFixed(2); };
  const pie = document.querySelector('.foot');
  const bg = parse(getComputedStyle(pie).backgroundColor);
  const t = document.querySelector('.foot__build');
  const legal = document.querySelector('.foot__legal');
  const nota = document.querySelector('.foot__nota');
  const enlace = document.querySelector('.foot__list a');
  const nombre = document.querySelector('.foot__list--nombres li');
  const w = document.querySelector('.foot__word');
  const rf = document.querySelector('.foot').getBoundingClientRect();
  const rw = w.getBoundingClientRect();
  return {
    sello: { texto: t.textContent.trim(), datetime: t.getAttribute('datetime'), contraste: ratio(parse(getComputedStyle(t).color), bg) },
    colofon: ratio(parse(getComputedStyle(legal).color), bg),
    nota: ratio(parse(getComputedStyle(nota).color), bg),
    enlace: ratio(parse(getComputedStyle(enlace).color), bg),
    nombre: ratio(parse(getComputedStyle(nombre).color), bg),
    columnas: document.querySelectorAll('.foot__col').length,
    sangrado: {
      // El párrafo es bloque y siempre mide el 100%: hay que medir el
      // texto renderizado con un Range para saber qué cubre de verdad.
      cubre_pct: (() => { const rg = document.createRange(); rg.selectNodeContents(w); return Math.round(rg.getBoundingClientRect().width / rf.width * 100); })(),
      caja_pct: Math.round(rw.width / rf.width * 100),
      recorte_abajo: Math.round(rw.bottom - rf.bottom),
      overflowX: document.documentElement.scrollWidth > document.documentElement.clientWidth
    }
  };
})()`;

const MARCA = `(() => {
  const w = document.querySelector('.foot__word');
  const cs = getComputedStyle(w);
  return { color: cs.color, stroke: cs.webkitTextStrokeColor, timeline: cs.animationTimeline, nombre: cs.animationName };
})()`;

await s('Page.enable');
await s('Runtime.enable');
await s('Emulation.setDeviceMetricsOverride', { width: 1440, height: 900, deviceScaleFactor: 1, mobile: false });

/**
 * Espera verificable: el evento `load` de la pestaña inicial resuelve
 * antes de que la navegación termine, así que se comprueba la ruta y la
 * presencia real del pie en vez de fiarse del evento.
 */
const cargar = async (url) => {
  const ruta = new URL(url).pathname;
  await s('Page.navigate', { url });
  for (let i = 0; i < 60; i++) {
    const listo = await ev(
      `document.readyState === 'complete' && location.pathname === ${JSON.stringify(ruta)} && !!document.querySelector('.foot__word')`
    ).catch(() => false);
    if (listo) break;
    await new Promise((r) => setTimeout(r, 100));
  }
  await ev(`document.fonts.ready.then(() => new Promise(r => setTimeout(r, 400))).then(() => 1)`);
};

await cargar(`http://localhost:${sitePort}/nosotros`);
console.log('soporte animation-timeline:', await ev(`CSS.supports('animation-timeline: view()')`));
console.log('marca, pie fuera de pantalla :', JSON.stringify(await ev(MARCA)));

await ev(`window.scrollTo(0, document.body.scrollHeight); 1`);
await ev(`new Promise(r => requestAnimationFrame(() => requestAnimationFrame(() => setTimeout(r, 400)))).then(() => 1)`);
console.log('marca, pie al fondo         :', JSON.stringify(await ev(MARCA)));
console.log('pie                         :', JSON.stringify(await ev(CONTRASTE)));

// degradación 1: movimiento reducido
await s('Emulation.setEmulatedMedia', { features: [{ name: 'prefers-reduced-motion', value: 'reduce' }] });
await cargar(`http://localhost:${sitePort}/nosotros?rm=1`);
await ev(`document.querySelector('.foot__word').scrollIntoView({ block: 'center', behavior: 'instant' }); 1`);
await ev(`new Promise(r => setTimeout(r, 400)).then(() => 1)`);
console.log('movimiento reducido         :', JSON.stringify(await ev(MARCA)));
await s('Emulation.setEmulatedMedia', { features: [] });

mkdirSync(process.env.TEMP + '/dbx', { recursive: true });
await s('Emulation.setDeviceMetricsOverride', { width: 1440, height: 900, deviceScaleFactor: 2, mobile: false });
await cargar(`http://localhost:${sitePort}/nosotros`);
await ev(`window.scrollTo(0, document.body.scrollHeight); 1`);
await ev(`new Promise(r => requestAnimationFrame(() => setTimeout(r, 600))).then(() => 1)`);
const p = await ev(`(() => { const f = document.querySelector('.foot').getBoundingClientRect();
  return { x: 0, y: Math.max(0, Math.round(f.top + scrollY)), w: Math.round(f.width), h: Math.round(f.height) }; })()`);
const shot = await s('Page.captureScreenshot', { format: 'png', captureBeyondViewport: true, clip: { x: p.x, y: p.y, width: p.w, height: p.h, scale: 1 } });
writeFileSync(process.env.TEMP + '/dbx/footer.png', Buffer.from(shot.data, 'base64'));
console.log('captura lista');

ws.close();
