# DevBox

Archivo público de deberes, talleres y proyectos del equipo. Sitio estático en Astro: **no hay cuentas, no hay backend y no hay formulario de subida**. Publicar es añadir un archivo Markdown y hacer commit.

## Poner en marcha

```bash
npm install
```

```bash
npm run dev
```

El sitio queda en `http://localhost:4321`.

> Si ese puerto está ocupado, Astro **no falla**: salta al siguiente libre y escribe la URL real en la consola. Léela antes de abrir el navegador — con varios proyectos corriendo a la vez es fácil terminar mirando otro sitio sin darse cuenta.

| Comando | Qué hace |
|---|---|
| `npm run dev` | Servidor de desarrollo con recarga en caliente |
| `npm run build` | Compila el sitio estático en `dist/` |
| `npm run preview` | Sirve `dist/` para revisar el resultado final |

## Publicar una entrada

Crea un archivo en `src/content/entradas/`. El nombre del archivo es la URL: `taller-normalizacion-bd.md` → `/entradas/taller-normalizacion-bd/`.

```markdown
---
titulo: "Título completo de la entrega"
tipo: "Taller"                    # Deber | Taller | Proyecto
materia: "Base de Datos"
fecha: 2026-06-28
autores: ["Gabriel Llerena", "Steeven Toala"]
resumen: "Una o dos frases. Es lo que el profesor lee en el índice antes de abrir."
tecnologias: ["PostgreSQL", "SQL"]
entregable:
  etiqueta: "Taller resuelto y esquema SQL"
  url: "/entregables/normalizacion-taller.pdf"
  formato: "PDF · 1 pág."
repo: "https://github.com/usuario/repositorio"     # opcional
demo: "https://ejemplo.pages.dev"                  # opcional
placeholder: false                                 # true muestra el aviso de ejemplo
---

## Contenido

Markdown normal. Los bloques de código se resaltan con el tema propio del sitio.
```

El esquema se valida al compilar (`src/content.config.ts`): si falta un campo obligatorio o `tipo` no es uno de los tres valores, el build falla y te dice cuál es el archivo. Solo `titulo`, `tipo`, `materia`, `fecha`, `autores` y `resumen` son obligatorios.

## Imagen del hero

El cuadro azul de la portada es un marco vacío hasta que le des una imagen. Deja el archivo en `public/images/` y rellena `heroImage` en `src/data/site.json`:

```json
"heroImage": {
  "src": "/images/hero.jpg",
  "alt": "Descripción de lo que se ve en la imagen"
}
```

Con `src` vacío se muestra el estado «Imagen pendiente», que está diseñado y no es un error. Si la ruta apunta a un archivo que no existe, la imagen se retira sola y vuelve ese mismo estado, nunca el icono de imagen rota del navegador.

El `alt` es obligatorio en la práctica: descríbelo para quien no puede verla. Recomendado 1200×900 o mayor, en horizontal; el marco recorta con `object-fit: cover`. La imagen recibe un velo azul suave para integrarse con el sitio y muestra su color pleno al pasar el cursor.

### Archivos descargables

Van en `public/entregables/` y se referencian desde la raíz: `/entregables/mi-archivo.pdf`. Si una entrada no tiene adjunto, omite el bloque `entregable` y la tarjeta mostrará su estado vacío correspondiente.

## Pendientes de contenido real

Hay tres cosas que este repositorio **no** puede inventar y que el equipo debe aportar:

1. **Fotografías.** `src/data/team.json` apunta cinco de los seis retratos al mismo archivo genérico `/images/images.jpg`, y el único propio (`/images/kvn02.jpg`) todavía no existe en `public/images/`. Mientras falten, el avatar muestra las iniciales sobre tinta, que es una respuesta de diseño deliberada y no un error. Para activar una foto: deja el archivo en `public/images/` y pon su ruta en `image`.
2. **Trabajos reales.** Las seis entradas actuales son de ejemplo, llevan `placeholder: true` y se muestran marcadas como tales en la interfaz. Los PDF de `public/entregables/` dicen en su propia página que deben reemplazarse; se regeneran con `node scripts/gen-placeholder-pdf.mjs`.
3. **Datos académicos.** Materia, institución, semestre y fechas de entrega reales.

## Despliegue en Cloudflare Pages

Salida estática, sin adaptador ni ruta base.

| Ajuste | Valor |
|---|---|
| Build command | `npm run build` |
| Output directory | `dist` |
| Node version | 20 o superior |

Cuando el dominio definitivo esté decidido, actualiza `site` en `astro.config.mjs`: alimenta la URL canónica y las etiquetas Open Graph.

## Estructura

```
src/
  content/entradas/   Las entradas, en Markdown
  content.config.ts   Esquema que valida cada entrada al compilar
  data/               team.json (integrantes) · site.json (misión y visión)
  pages/              index · entradas · entradas/[...slug] · nosotros · 404
  layouts/Base.astro  Cabecera, pie y metadatos comunes
  components/         Módulos del sistema de diseño
  styles/             tokens.css (fuente normativa) · global.css
public/
  entregables/        Archivos descargables
  images/             Retratos del equipo
```

`PRODUCT.md` guarda la verdad de producto y `DESIGN.md` el sistema visual. Ambos son la referencia cuando haya que decidir algo nuevo.
