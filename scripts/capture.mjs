/**
 * Capturas de página completa vía CDP, contra la salida construida.
 *
 * Por qué CDP y no --screenshot: el flag de línea de comandos depende del
 * tamaño de ventana, que Chrome fija en un mínimo de 500px en Windows y
 * además recorta. Emulation.setDeviceMetricsOverride renderiza el ancho
 * pedido sin ventana, y la altura se toma de scrollHeight medido, no
 * adivinada.
 *
 *   node scripts/capture.mjs <puerto-cdp> <puerto-sitio> <dir-salida>
 */
import { writeFileSync, mkdirSync } from 'node:fs';
import { join } from 'node:path';

const [cdpPort = '9222', sitePort = '4330', outDir = '.impeccable/review'] = process.argv.slice(2);

const objetivos = [
  ['desktop', '/', 1440, 1],
  ['mobile', '/', 390, 2],
  ['desktop-entradas', '/entradas', 1440, 1],
  ['mobile-entradas', '/entradas', 390, 2],
  ['desktop-nosotros', '/nosotros', 1440, 1],
  ['mobile-nosotros', '/nosotros', 390, 2],
  ['desktop-detalle', '/entradas/taller-normalizacion-bd/', 1440, 1],
  ['mobile-detalle', '/entradas/taller-normalizacion-bd/', 390, 2],
];

const lista = await (await fetch(`http://127.0.0.1:${cdpPort}/json/list`)).json();
const objetivo = lista.find((t) => t.type === 'page');
if (!objetivo) throw new Error('No hay pestaña CDP disponible');

const ws = new WebSocket(objetivo.webSocketDebuggerUrl);
await new Promise((res, rej) => {
  ws.onopen = res;
  ws.onerror = rej;
});

let id = 0;
const pendientes = new Map();
const oyentes = new Map();

ws.onmessage = (ev) => {
  const msg = JSON.parse(ev.data);
  if (msg.id && pendientes.has(msg.id)) {
    const { res, rej } = pendientes.get(msg.id);
    pendientes.delete(msg.id);
    msg.error ? rej(new Error(JSON.stringify(msg.error))) : res(msg.result);
  } else if (msg.method && oyentes.has(msg.method)) {
    oyentes.get(msg.method)();
    oyentes.delete(msg.method);
  }
};

const enviar = (method, params = {}) =>
  new Promise((res, rej) => {
    const n = ++id;
    pendientes.set(n, { res, rej });
    ws.send(JSON.stringify({ id: n, method, params }));
  });

const esperarEvento = (method, ms = 20000) =>
  new Promise((res, rej) => {
    const t = setTimeout(() => rej(new Error(`timeout ${method}`)), ms);
    oyentes.set(method, () => {
      clearTimeout(t);
      res();
    });
  });

const evaluar = async (expr) => {
  const r = await enviar('Runtime.evaluate', {
    expression: expr,
    awaitPromise: true,
    returnByValue: true,
  });
  return r.result?.value;
};

await enviar('Page.enable');
await enviar('Runtime.enable');
mkdirSync(outDir, { recursive: true });

const informe = [];

for (const [nombre, ruta, ancho, dsf] of objetivos) {
  const esMovil = ancho < 768;

  await enviar('Emulation.setDeviceMetricsOverride', {
    width: ancho,
    height: 900,
    deviceScaleFactor: dsf,
    mobile: esMovil,
    screenWidth: ancho,
    screenHeight: 900,
  });

  const cargado = esperarEvento('Page.loadEventFired');
  await enviar('Page.navigate', { url: `http://localhost:${sitePort}${ruta}` });
  await cargado;

  // Fuentes listas y layout estable antes de medir.
  await evaluar('document.fonts.ready.then(() => new Promise(r => requestAnimationFrame(() => setTimeout(r, 350)))).then(() => 1)');

  // Identidad: en esta máquina conviven varios proyectos llamados
  // DevBox y los puertos se pisan. Sin esta comprobación se capturaría
  // otro sitio sin que nada avisara.
  const identidad = await evaluar(`(() => {
    const html = document.documentElement.outerHTML;
    return {
      contrato: html.includes('THESIS: Un archivo académico que se lee como tablero'),
      titulo: document.title,
      url: location.href
    };
  })()`);
  if (!identidad.contrato) {
    throw new Error(
      `CAPTURA ABORTADA: ${identidad.url} no es este proyecto ` +
        `(falta el contrato de dirección). Título servido: "${identidad.titulo}".`
    );
  }

  const m = await evaluar(`(() => {
    const d = document.documentElement;
    const pie = document.querySelector('footer');
    const rp = pie ? pie.getBoundingClientRect() : null;
    return {
      scrollHeight: d.scrollHeight,
      bodyHeight: Math.ceil(document.body.getBoundingClientRect().height),
      footerBottom: rp ? Math.ceil(rp.bottom + window.scrollY) : null,
      clientWidth: d.clientWidth,
      scrollWidth: d.scrollWidth,
      toolbar: !!document.querySelector('astro-dev-toolbar, astro-dev-overlay')
    };
  })()`);

  const alto = m.scrollHeight;

  // La ventana emulada crece a la altura real: nada se recorta y no
  // queda banda muerta por debajo del contenido.
  await enviar('Emulation.setDeviceMetricsOverride', {
    width: ancho,
    height: alto,
    deviceScaleFactor: dsf,
    mobile: esMovil,
    screenWidth: ancho,
    screenHeight: alto,
  });
  await evaluar('new Promise(r => requestAnimationFrame(() => setTimeout(r, 200))).then(() => 1)');

  const alto2 = await evaluar('document.documentElement.scrollHeight');

  const shot = await enviar('Page.captureScreenshot', {
    format: 'png',
    captureBeyondViewport: true,
    clip: { x: 0, y: 0, width: ancho, height: alto2, scale: 1 },
  });

  const archivo = join(outDir, `${nombre}.png`);
  writeFileSync(archivo, Buffer.from(shot.data, 'base64'));

  informe.push({
    nombre,
    ruta,
    ancho,
    dsf,
    alto: alto2,
    px: `${ancho * dsf}x${alto2 * dsf}`,
    footerBottom: m.footerBottom,
    huecoTrasPie: m.footerBottom == null ? null : alto2 - m.footerBottom,
    desbordeX: m.scrollWidth > m.clientWidth,
    barraDev: m.toolbar,
  });
}

await enviar('Emulation.clearDeviceMetricsOverride');
ws.close();

console.table(informe);
