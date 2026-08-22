/**
 * Comprueba la barra: el avance de lectura en el detalle de una entrada,
 * su ausencia en el resto de rutas y sus dos rutas de degradación.
 *
 *   node scripts/nav-check.mjs <puerto-cdp> <puerto-sitio>
 */
import { writeFileSync, mkdirSync } from 'node:fs';

const [cdpPort = '9240', sitePort = '4490'] = process.argv.slice(2);

const lista = await (await fetch(`http://127.0.0.1:${cdpPort}/json/list`)).json();
const ws = new WebSocket(lista.find((x) => x.type === 'page').webSocketDebuggerUrl);
await new Promise((r, j) => { ws.onopen = r; ws.onerror = j; });

let id = 0;
const pend = new Map();
ws.onmessage = (e) => {
  const m = JSON.parse(e.data);
  if (m.id && pend.has(m.id)) {
    const { res, rej } = pend.get(m.id);
    pend.delete(m.id);
    m.error ? rej(new Error(JSON.stringify(m.error))) : res(m.result);
  }
};
const s = (method, params = {}) =>
  new Promise((res, rej) => { const n = ++id; pend.set(n, { res, rej }); ws.send(JSON.stringify({ id: n, method, params })); });
const ev = async (expr) => {
  const r = await s('Runtime.evaluate', { expression: expr, awaitPromise: true, returnByValue: true });
  if (r.exceptionDetails) throw new Error(r.exceptionDetails.exception?.description || r.exceptionDetails.text);
  return r.result?.value;
};

/** Espera verificable: la ruta y la presencia del nodo, no el evento load. */
const ir = async (ruta, sel = '.nav') => {
  await s('Page.navigate', { url: `http://localhost:${sitePort}${ruta}` });
  for (let i = 0; i < 60; i++) {
    const listo = await ev(
      `document.readyState === 'complete' && !!document.querySelector(${JSON.stringify(sel)})`
    ).catch(() => false);
    if (listo) break;
    await new Promise((r) => setTimeout(r, 100));
  }
  await ev(`document.fonts.ready.then(() => new Promise(r => setTimeout(r, 400))).then(() => 1)`);
};

const ESTADO = `(() => {
  const a = document.querySelector('.nav__avance');
  if (!a) return { presente: false };
  const an = a.getAnimations();
  const cs = getComputedStyle(a);
  return {
    presente: true,
    progreso: an[0] ? +an[0].effect.getComputedTiming().progress.toFixed(2) : null,
    timeline: cs.animationTimeline,
    animacion: cs.animationName,
    ancho_pintado: Math.round(a.getBoundingClientRect().width),
    color: cs.backgroundColor
  };
})()`;

await s('Page.enable');
await s('Runtime.enable');
await s('Emulation.setDeviceMetricsOverride', { width: 1440, height: 900, deviceScaleFactor: 1, mobile: false });

console.log('soporte scroll():', await ev(`CSS.supports('animation-timeline: scroll()')`));

console.log('\n--- ausencia fuera del detalle ---');
for (const ruta of ['/', '/entradas', '/nosotros', '/404']) {
  await ir(ruta);
  const r = await ev(ESTADO);
  console.log(ruta.padEnd(12), r.presente ? 'PRESENTE (no debería)' : 'ausente');
}

console.log('\n--- avance en el detalle ---');
await ir('/entradas/taller-normalizacion-bd/');
for (const [etq, js] of [
  ['arriba', 'window.scrollTo(0, 0)'],
  ['mitad', 'window.scrollTo(0, (document.body.scrollHeight - innerHeight) / 2)'],
  ['fondo', 'window.scrollTo(0, document.body.scrollHeight)'],
]) {
  await ev(js + ';1');
  await ev(`new Promise(r => requestAnimationFrame(() => requestAnimationFrame(() => setTimeout(r, 250)))).then(() => 1)`);
  console.log(etq.padEnd(8), JSON.stringify(await ev(ESTADO)));
}

console.log('\n--- degradación: movimiento reducido ---');
await s('Emulation.setEmulatedMedia', { features: [{ name: 'prefers-reduced-motion', value: 'reduce' }] });
await ir('/entradas/taller-normalizacion-bd/?rm=1');
await ev(`window.scrollTo(0, document.body.scrollHeight); 1`);
await ev(`new Promise(r => setTimeout(r, 400)).then(() => 1)`);
console.log('        ', JSON.stringify(await ev(ESTADO)));
await s('Emulation.setEmulatedMedia', { features: [] });

console.log('\n--- gesto de la marca ---');
await ir('/');
console.log('        ', JSON.stringify(await ev(`(() => {
  const g = document.querySelector('.mark__glyph');
  return { transicion: getComputedStyle(g).transitionProperty, reposo: getComputedStyle(g).transform };
})()`)));

mkdirSync(process.env.TEMP + '/dbx', { recursive: true });
await s('Emulation.setDeviceMetricsOverride', { width: 1440, height: 900, deviceScaleFactor: 3, mobile: false });
await ir('/entradas/taller-normalizacion-bd/');
await ev(`window.scrollTo(0, (document.body.scrollHeight - innerHeight) * 0.55); 1`);
await ev(`new Promise(r => requestAnimationFrame(() => setTimeout(r, 350))).then(() => 1)`);
const shot = await s('Page.captureScreenshot', { format: 'png', clip: { x: 0, y: 0, width: 1440, height: 72, scale: 1 } });
writeFileSync(process.env.TEMP + '/dbx/nav.png', Buffer.from(shot.data, 'base64'));
console.log('\ncaptura lista');

ws.close();
