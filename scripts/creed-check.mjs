/**
 * Comprueba el par misión/visión: contraste en los cuatro estados de
 * color y que el campo cobalto siga siendo uno solo al conmutar.
 *
 *   node scripts/creed-check.mjs <puerto-cdp> <puerto-sitio>
 */
import { writeFileSync, mkdirSync } from 'node:fs';

const [cdpPort = '9229', sitePort = '4410'] = process.argv.slice(2);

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
  const out = {};
  document.querySelectorAll('.creed__card').forEach(c => {
    const bg = parse(getComputedStyle(c).backgroundColor);
    const txt = c.querySelector('.creed__text');
    const b = txt.querySelector('b');
    const h = c.querySelector('.creed__h');
    out[c.classList.contains('creed__card--mision') ? 'mision' : 'vision'] = {
      fondo: 'rgb(' + bg + ')',
      cuerpo: ratio(parse(getComputedStyle(txt).color), bg),
      enfasis: ratio(parse(getComputedStyle(b).color), bg),
      rotulo: ratio(parse(getComputedStyle(h).color), bg),
      frase: b.textContent
    };
  });
  return out;
})()`;

const COBALTOS = `[...document.querySelectorAll('.creed__card')].filter(c => getComputedStyle(c).backgroundColor.replace(/\\s/g,'') === 'rgb(26,26,240)').length`;

await s('Page.enable');
await s('Runtime.enable');
await s('Emulation.setDeviceMetricsOverride', { width: 1440, height: 900, deviceScaleFactor: 2, mobile: false });
const cargado = new Promise((r) => oy.set('Page.loadEventFired', r));
await s('Page.navigate', { url: `http://localhost:${sitePort}/nosotros` });
await cargado;
await ev(`document.fonts.ready.then(() => new Promise(r => setTimeout(r, 500))).then(() => 1)`);

console.log('REPOSO    ', JSON.stringify(await ev(CONTRASTE)));
console.log('  campos cobalto:', await ev(COBALTOS));

const c = await ev(`(() => { const r = document.querySelector('.creed__card--mision').getBoundingClientRect(); return { x: Math.round(r.left + r.width/2), y: Math.round(r.top + r.height/2) }; })()`);
await s('Input.dispatchMouseEvent', { type: 'mouseMoved', x: c.x, y: c.y });
await ev(`new Promise(r => setTimeout(r, 500)).then(() => 1)`);

console.log('HOVER MIS ', JSON.stringify(await ev(CONTRASTE)));
console.log('  campos cobalto:', await ev(COBALTOS));

mkdirSync(process.env.TEMP + '/dbx', { recursive: true });
await s('Input.dispatchMouseEvent', { type: 'mouseMoved', x: 5, y: 5 });
await ev(`new Promise(r => setTimeout(r, 500)).then(() => 1)`);
const p = await ev(`(() => { const a = document.querySelector('.intro').getBoundingClientRect(), b = document.querySelector('.creed').getBoundingClientRect();
  return { x: Math.max(0, Math.round(a.left) - 28), y: Math.max(0, Math.round(a.top + scrollY) - 40), w: Math.round(a.width) + 56, h: Math.round(b.bottom + scrollY - a.top) + 80 }; })()`);
const shot = await s('Page.captureScreenshot', { format: 'png', captureBeyondViewport: true, clip: { x: p.x, y: p.y, width: p.w, height: p.h, scale: 1 } });
writeFileSync(process.env.TEMP + '/dbx/delight.png', Buffer.from(shot.data, 'base64'));
console.log('captura lista');

ws.close();
