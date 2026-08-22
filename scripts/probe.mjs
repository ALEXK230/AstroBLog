/**
 * Mide propiedades calculadas en el sitio construido vía CDP.
 *   node scripts/probe.mjs <puerto-cdp> <url> '<expresion-js>'
 */
const [cdpPort, url, expr] = process.argv.slice(2);

const lista = await (await fetch(`http://127.0.0.1:${cdpPort}/json/list`)).json();
const t = lista.find((x) => x.type === 'page');
const ws = new WebSocket(t.webSocketDebuggerUrl);
await new Promise((r, j) => {
  ws.onopen = r;
  ws.onerror = j;
});

let id = 0;
const pend = new Map();
const oy = new Map();
ws.onmessage = (ev) => {
  const m = JSON.parse(ev.data);
  if (m.id && pend.has(m.id)) {
    const { res, rej } = pend.get(m.id);
    pend.delete(m.id);
    m.error ? rej(new Error(JSON.stringify(m.error))) : res(m.result);
  } else if (m.method && oy.has(m.method)) {
    oy.get(m.method)();
    oy.delete(m.method);
  }
};
const send = (method, params = {}) =>
  new Promise((res, rej) => {
    const n = ++id;
    pend.set(n, { res, rej });
    ws.send(JSON.stringify({ id: n, method, params }));
  });

await send('Page.enable');
await send('Runtime.enable');
await send('Emulation.setDeviceMetricsOverride', {
  width: 1440, height: 1000, deviceScaleFactor: 1, mobile: false,
});

const cargado = new Promise((res, rej) => {
  const to = setTimeout(() => rej(new Error('timeout load')), 20000);
  oy.set('Page.loadEventFired', () => { clearTimeout(to); res(); });
});
await send('Page.navigate', { url });
await cargado;

const ev = async (e) => {
  const r = await send('Runtime.evaluate', { expression: e, awaitPromise: true, returnByValue: true });
  if (r.exceptionDetails) throw new Error(r.exceptionDetails.text + ' ' + (r.exceptionDetails.exception?.description ?? ''));
  return r.result?.value;
};

await ev('document.fonts.ready.then(()=>new Promise(r=>requestAnimationFrame(()=>setTimeout(r,300)))).then(()=>1)');
console.log(JSON.stringify(await ev(expr), null, 2));

await send('Emulation.clearDeviceMetricsOverride');
ws.close();
