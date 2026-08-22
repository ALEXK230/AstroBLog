/**
 * Genera PDF de una página, válido y mínimo, para los entregables de
 * marcador de posición. No simula un trabajo: dice en la propia hoja
 * que debe reemplazarse por el archivo real del equipo.
 *
 *   node scripts/gen-placeholder-pdf.mjs
 */
import { writeFileSync, mkdirSync } from 'node:fs';
import { dirname, join } from 'node:path';

const salida = join(process.cwd(), 'public', 'entregables');
mkdirSync(salida, { recursive: true });

/** Escapa paréntesis y barras, y pasa a Latin-1 para /WinAnsiEncoding. */
const esc = (s) => s.replace(/([\\()])/g, '\\$1');

function pdf(lineas) {
  const contenido =
    'BT\n/F1 15 Tf\n60 780 Td\n20 TL\n' +
    lineas.map((l) => `(${esc(l)}) Tj T*`).join('\n') +
    '\nET\n';

  const objetos = [
    '<< /Type /Catalog /Pages 2 0 R >>',
    '<< /Type /Pages /Kids [3 0 R] /Count 1 >>',
    '<< /Type /Page /Parent 2 0 R /MediaBox [0 0 595 842] ' +
      '/Resources << /Font << /F1 4 0 R >> >> /Contents 5 0 R >>',
    '<< /Type /Font /Subtype /Type1 /BaseFont /Helvetica /Encoding /WinAnsiEncoding >>',
    `<< /Length ${Buffer.byteLength(contenido, 'latin1')} >>\nstream\n${contenido}endstream`,
  ];

  let out = '%PDF-1.4\n';
  const offsets = [];
  objetos.forEach((cuerpo, i) => {
    offsets.push(Buffer.byteLength(out, 'latin1'));
    out += `${i + 1} 0 obj\n${cuerpo}\nendobj\n`;
  });

  const inicioXref = Buffer.byteLength(out, 'latin1');
  out += `xref\n0 ${objetos.length + 1}\n0000000000 65535 f \n`;
  for (const o of offsets) out += `${String(o).padStart(10, '0')} 00000 n \n`;
  out += `trailer\n<< /Size ${objetos.length + 1} /Root 1 0 R >>\n`;
  out += `startxref\n${inicioXref}\n%%EOF\n`;

  return Buffer.from(out, 'latin1');
}

const entregables = [
  ['inventario-informe.pdf', 'Sistema de inventario con roles y auditoria'],
  ['normalizacion-taller.pdf', 'Taller de normalizacion: de 1FN a 3FN'],
  ['casos-de-uso.pdf', 'Especificacion de casos de uso'],
  ['api-rest-documentacion.pdf', 'API REST con autenticacion por token'],
];

for (const [archivo, titulo] of entregables) {
  const bytes = pdf([
    'DevBox - entregable de marcador de posicion',
    '',
    titulo,
    '',
    'Este archivo NO es el trabajo real. Existe unicamente para que',
    'el sistema de descarga del sitio funcione mientras el equipo',
    'carga los entregables definitivos.',
    '',
    'Para reemplazarlo: sustituye este PDF en public/entregables/',
    'conservando el mismo nombre, o actualiza la ruta en el campo',
    '"entregable" del archivo Markdown correspondiente.',
  ]);
  const destino = join(salida, archivo);
  mkdirSync(dirname(destino), { recursive: true });
  writeFileSync(destino, bytes);
  console.log(`${archivo}  ${bytes.length} bytes`);
}
