---
name: DevBox
description: Bitácora académica modular — cuadrícula bento neutra atravesada por un único azul cobalto, donde el entregable es el objeto más pesado de la página.
colors:
  cobalt: "#1A1AF0"
  cobalt-quiet: "#3A3FC4"
  ink: "#111214"
  ink-soft: "#232529"
  paper: "#F1F1EF"
  card: "#FFFFFF"
  muted: "#5C5F66"
  muted-deep: "#3F434A"
  hairline: "#DCDCD8"
  on-ink: "#FFFFFF"
  on-ink-muted: "#9BA0A8"
  on-cobalt: "#FFFFFF"
  on-cobalt-muted: "#C7C7FB"
typography:
  display:
    fontFamily: "Archivo Variable, system-ui, sans-serif"
    fontSize: "clamp(2.75rem, 9vw, 6rem)"
    fontWeight: 900
    lineHeight: 0.85
    letterSpacing: "-0.03em"
    fontVariation: "font-stretch: 125%"
  wordmark:
    fontFamily: "Archivo Variable, system-ui, sans-serif"
    fontSize: "clamp(3.5rem, 11vw, 8.5rem)"
    fontWeight: 900
    lineHeight: 0.8
    letterSpacing: "-0.03em"
    fontVariation: "font-stretch: 125%"
  h1:
    fontFamily: "Archivo Variable, system-ui, -apple-system, Segoe UI, sans-serif"
    fontSize: "clamp(1.875rem, 4vw, 2.75rem)"
    fontWeight: 700
    lineHeight: 1.08
    letterSpacing: "-0.022em"
  h2:
    fontFamily: "Archivo Variable, system-ui, -apple-system, Segoe UI, sans-serif"
    fontSize: "clamp(1.375rem, 2.4vw, 1.75rem)"
    fontWeight: 700
    lineHeight: 1.18
    letterSpacing: "-0.015em"
  h3:
    fontFamily: "Archivo Variable, system-ui, -apple-system, Segoe UI, sans-serif"
    fontSize: "1.0625rem"
    fontWeight: 650
    lineHeight: 1.3
    letterSpacing: "-0.01em"
  body:
    fontFamily: "Archivo Variable, system-ui, -apple-system, Segoe UI, sans-serif"
    fontSize: "1rem"
    fontWeight: 400
    lineHeight: 1.6
  small:
    fontFamily: "Archivo Variable, system-ui, -apple-system, Segoe UI, sans-serif"
    fontSize: "0.8125rem"
    fontWeight: 550
    lineHeight: 1.55
  label:
    fontFamily: "Archivo Variable, system-ui, -apple-system, Segoe UI, sans-serif"
    fontSize: "0.75rem"
    fontWeight: 600
    letterSpacing: "0.07em"
  code:
    fontFamily: "JetBrains Mono Variable, ui-monospace, Cascadia Code, monospace"
    fontSize: "0.8125rem"
    fontWeight: 400
    lineHeight: 1.65
rounded:
  r-xs: "4px"
  r-sm: "8px"
  r-md: "14px"
  r-lg: "20px"
  r-pill: "999px"
spacing:
  s-1: "4px"
  s-2: "8px"
  s-3: "12px"
  s-4: "16px"
  s-6: "24px"
  s-8: "32px"
  s-12: "48px"
  s-16: "64px"
  s-24: "96px"
components:
  module:
    backgroundColor: "{colors.card}"
    textColor: "{colors.ink}"
    rounded: "{rounded.r-md}"
    padding: "{spacing.s-4}"
  module-ink:
    backgroundColor: "{colors.ink}"
    textColor: "{colors.on-ink}"
    rounded: "{rounded.r-md}"
    padding: "{spacing.s-8}"
  module-cobalt:
    backgroundColor: "{colors.cobalt}"
    textColor: "{colors.on-cobalt}"
    rounded: "{rounded.r-lg}"
    padding: "48px 32px"
  deliverable:
    backgroundColor: "{colors.ink}"
    textColor: "{colors.on-ink}"
    rounded: "{rounded.r-sm}"
    padding: "{spacing.s-4}"
  deliverable-hover:
    backgroundColor: "{colors.ink-soft}"
    textColor: "{colors.on-ink}"
  deliverable-compact:
    backgroundColor: "{colors.ink}"
    textColor: "{colors.on-ink}"
    rounded: "{rounded.r-sm}"
    padding: "12px 12px 12px 16px"
  deliverable-empty:
    backgroundColor: "transparent"
    textColor: "{colors.muted}"
    rounded: "{rounded.r-sm}"
    padding: "{spacing.s-4}"
  pill:
    backgroundColor: "transparent"
    textColor: "{colors.muted}"
    typography: "{typography.label}"
    rounded: "{rounded.r-pill}"
    padding: "0 12px"
    height: "26px"
  pill-tipo:
    backgroundColor: "transparent"
    textColor: "{colors.ink}"
    rounded: "{rounded.r-pill}"
    padding: "0 12px"
    height: "26px"
  pill-tech:
    backgroundColor: "transparent"
    textColor: "{colors.muted}"
    typography: "{typography.code}"
    rounded: "{rounded.r-pill}"
    padding: "0 12px"
    height: "26px"
  chip:
    backgroundColor: "{colors.card}"
    textColor: "{colors.muted}"
    rounded: "{rounded.r-pill}"
    padding: "0 16px"
    height: "36px"
  chip-active:
    backgroundColor: "{colors.cobalt}"
    textColor: "{colors.on-cobalt}"
    rounded: "{rounded.r-pill}"
    padding: "0 16px"
    height: "36px"
  input:
    backgroundColor: "{colors.card}"
    textColor: "{colors.ink}"
    typography: "{typography.small}"
    rounded: "{rounded.r-pill}"
    padding: "0 16px 0 36px"
    height: "36px"
  select:
    backgroundColor: "{colors.card}"
    textColor: "{colors.ink}"
    typography: "{typography.small}"
    rounded: "{rounded.r-pill}"
    padding: "0 34px 0 16px"
    height: "36px"
  btn:
    backgroundColor: "{colors.ink}"
    textColor: "{colors.on-ink}"
    typography: "{typography.small}"
    rounded: "{rounded.r-sm}"
    padding: "0 24px"
    height: "40px"
  btn-hover:
    backgroundColor: "{colors.cobalt}"
    textColor: "{colors.on-cobalt}"
  tab:
    backgroundColor: "transparent"
    textColor: "{colors.muted}"
    typography: "{typography.small}"
    rounded: "{rounded.r-pill}"
    padding: "0 12px"
    height: "34px"
  tab-active:
    backgroundColor: "{colors.card}"
    textColor: "{colors.ink}"
    rounded: "{rounded.r-pill}"
    padding: "0 12px"
    height: "34px"
  avatar:
    backgroundColor: "{colors.ink}"
    textColor: "{colors.on-ink}"
    rounded: "{rounded.r-md}"
    size: "72px"
  skip-link:
    backgroundColor: "{colors.cobalt}"
    textColor: "{colors.on-cobalt}"
    rounded: "{rounded.r-sm}"
    padding: "12px 16px"
---

# DevBox — Sistema de diseño

## Overview

**Creative North Star: "El tablero de entregas"**

DevBox es un archivo de trabajo académico que se lee como un tablero, no como un feed. Cada entrada es un módulo con bordes propios: tipo, autoría, fecha, materia y entregable viven dentro del mismo rectángulo, de modo que el profesor evalúa una entrada sin desplazarse a buscar su contexto. Lo que el sistema rechaza es la lista cronológica de blog —título, extracto, "leer más"— que obliga a abrir cada entrada para saber si era la que buscaba.

El mundo es una base neutra fría —papel gris, tinta casi negra, blanco de tarjeta— atravesada por un único azul cobalto saturado que aparece **una vez por vista, en campo grande**. La cuadrícula organiza; el peso tonal jerarquiza. La página es plana: no existe una sola sombra en el código, y la profundidad se construye con capa tonal, filete de 1px y densidad de color. El movimiento es funcional y corto (120–180 ms): confirma un estado, nunca presenta la página.

La firma del sistema es el **bloque de entregable**: dentro de una tarjeta clara, el acceso al archivo es un rectángulo de tinta, el objeto más oscuro y pesado del módulo. Ese contraste se repite en el índice, en el detalle y en la tarjeta compacta, y tiene su propio estado vacío escrito ("Sin archivo adjunto") para las entradas que no adjuntan nada.

**Key Characteristics:**

- Neutro frío + un solo cobalto en superficie grande, nunca espolvoreado.
- Plano por decisión: cero sombras, cero cristal decorativo.
- Una superfamilia (Archivo Variable) en dos posiciones de eje; JetBrains Mono solo por función.
- Módulo de una sola profundidad: la región agrupa, la tarjeta es hoja.
- El entregable es siempre el objeto más pesado de su módulo.
- El tipo de trabajo se escribe, no se colorea.

## Colors

Paleta neutra fría de cinco grises y una tinta, cruzada por un cobalto eléctrico que es el único color del sistema.

### Primary

- **Cobalto eléctrico** (`cobalt`): el acento único. Ocupa campos completos —panel del héroe en Inicio, cabecera de Entradas y de cada entrada, módulo de Visión en Nosotros— y además marca estado funcional: chip de filtro activo, anillo de foco (`outline: 2px`, `outline-offset: 3px`), selección de texto, caret y `accent-color`, viñeta y numeración de `.prose`, y el hover del botón de tinta.
- **Cobalto sordo** (`cobalt-quiet`): cobalto desaturado reservado al resaltado de sintaxis (cadenas y nombres de atributo). Existe para que el código se lea dentro del sistema sin traer un segundo azul vibrante a la página.

### Neutral

- **Tinta** (`ink`): texto principal sobre claro y fondo de los objetos pesados: bloque de entregable, avatar, pie de sitio, botón sólido, módulo `--ink`.
- **Tinta suave** (`ink-soft`): único estado hover de una superficie de tinta.
- **Papel** (`paper`): fondo de página y fondo de los chips de código en línea. Nunca es el fondo de una tarjeta.
- **Blanco de tarjeta** (`card`): fondo de módulo. Flota más claro que el papel: ahí está toda la separación.
- **Gris de apoyo** (`muted`): texto secundario sobre claro —fechas, conteos, metadatos, `dt` de fichas—, y color de borde en hover.
- **Gris profundo** (`muted-deep`): constantes numéricas del resaltado de sintaxis.
- **Filete** (`hairline`): borde de 1px de todo módulo, separador de secciones, pulgar de la barra de desplazamiento y color de subrayado por defecto de los enlaces.
- **Blanco sobre tinta / sobre cobalto** (`on-ink`, `on-cobalt`) y sus apoyos **teñidos** (`on-ink-muted`, `on-cobalt-muted`): el texto secundario sobre superficie de color se tiñe de esa superficie, nunca se agrisa.

### Named Rules

**La Regla del Campo Único.** El cobalto aparece **una sola vez por vista y siempre como superficie grande**, más los estados funcionales (filtro activo, foco, selección, y la pestaña activa de la barra de navegación). Tres cosas azules en pantalla equivalen a ninguna destacada.

**La Regla del Apoyo Teñido.** Sobre tinta se usa `on-ink-muted`; sobre cobalto, `on-cobalt-muted`. `muted` es exclusivo de superficies claras.

**La Regla del Tipo Escrito.** Deber, Taller y Proyecto se distinguen por etiqueta escrita, jamás por color. Tres colores de categoría convertirían el acento único en una paleta y se romperían con la cuarta categoría.

### Dark mode

El claro es el punto de partida incondicional: el sitio no sigue la preferencia del sistema operativo. Se alterna con el botón de la barra, y esa elección se guarda y persiste entre visitas. `ink`, `paper`, `card`, `muted`, `muted-deep` y `hairline` invierten de valor: la página oscurece y el texto aclara, exactamente el mismo papel que cumplen en claro.

**El cobalto no se apaga.** Es la marca, y un campo de `#1A1AF0` ya funciona sobre fondo oscuro sin perder lectura ni intensidad. Apagarlo diluiría el acento único que sostiene la Regla del Campo Único.

**Un papel se separa de `ink`.** Hasta ahora `ink` cumplía dos funciones a la vez: color de texto y fondo de los objetos pesados (entregable, avatar, pie). Al invertir el valor de `ink` para que sirva de texto sobre página oscura, esas superficies pesadas necesitan seguir siendo *superficie*, no texto — así que pasan a un token aparte, `invert` (con su hover `invert-hover`), que en oscuro vale lo que `ink` valía en claro. El entregable sigue siendo el objeto más pesado del módulo en ambos modos.

## Typography

**Display Font:** Archivo Variable (`wght` 900, `font-stretch: 125%`), con `system-ui` de reserva
**Body Font:** Archivo Variable en ancho normal, con `system-ui`, `-apple-system`, `Segoe UI`
**Label/Mono Font:** JetBrains Mono Variable, con `ui-monospace` y `Cascadia Code`

**Character:** una sola superfamilia grotesca hace todo el trabajo cambiando de eje en vez de cambiar de fuente: en ancho normal es la voz de interfaz, legible y neutra; llevada a peso 900 y ancho 125% se convierte en la letra de identidad, gruesa y empaquetada. La distorsión es el eje `wdth` real de la variable, nunca un `transform: scaleX()`.

### Hierarchy

- **Display** (`.display`, 900, `font-stretch: 125%`, mayúsculas, interlínea 0.85): solo identidad. Tres apariciones en todo el sitio.
- **H1** (700, interlínea 1.08, `text-wrap: balance`): título de página y de entrada; se limita por medida (`max-width` de 15–22ch según la vista).
- **H2** (700, interlínea 1.18): cabecera de sección dentro de la prosa y de las bandas de Inicio.
- **H3** (650, 1.0625rem): título de tarjeta, nombre de integrante y subtítulos de prosa. El mismo cuerpo se reutiliza en los enlaces de acción destacados (CTA).
- **Body** (400, 1rem, interlínea 1.6): texto general. La prosa de una entrada sube a 1.0625rem y se limita a `54ch` de Archivo, medidos en pantalla como ~70 caracteres reales.
- **Small** (550–650, 0.8125rem): resúmenes, metadatos, navegación, controles, listas de pie.
- **Label** (600, 0.75rem, `letter-spacing: 0.07em`, mayúsculas): rótulo de columna o de bloque —"Secciones", "Equipo", "Ficha", "Misión", dirección del paginador—. Rotula agrupaciones, nunca introduce un encabezado.
- **Code** (JetBrains Mono, 0.8125rem, interlínea 1.65): bloques de código, código en línea (0.875em) y píldoras `pill--tech` (0.6875rem).

### Named Rules

**La Regla de la Letra Muda.** La cara display no toca nunca contenido que deba leerse. Sus únicas tres apariciones son la palabra del pie, el número del 404 y el lockup del héroe; en el pie va incluso `aria-hidden` y en contorno.

**La Regla de los Dos Techos.** El *texto* display comparte el token `--t-display` (`clamp(2.75rem, 9vw, 6rem)`). El **lockup de identidad** —marca de agua a sangre— no está sujeto a ese techo y se dimensiona por vista: `clamp(3.5rem, 11vw, 8.5rem)` en el héroe de Inicio, `clamp(3.5rem, 17vw, 11rem)` en el pie, `clamp(4rem, 15vw, 9rem)` en el 404. Limitar el lockup a 6rem habría entregado una versión tímida del mundo fijado por la referencia; la escala edge-to-edge es el gesto, y solo es admisible porque ese texto no transporta información.

**La Regla de la Cifra Alineada.** `font-variant-numeric: tabular-nums` (`.tabular`) en toda fecha, conteo o cifra que pueda aparecer en columna.

**La Regla de la Monoespaciada Ganada.** La mono se usa por función —código, ruta, etiqueta técnica— y nunca como disfraz de "técnico".

## Layout

Contenedor de `1240px` con canal de `24px` (`.container`), ritmo espacial en base 4 (`4 · 8 · 12 · 16 · 24 · 32 · 48 · 64 · 96`): agrupación apretada dentro del módulo (`--s-1` a `--s-4`), separación generosa entre módulos y secciones (`--s-8` a `--s-16`), y `--s-24` como único respiro antes del pie.

- **Inicio: bento asimétrico**, el único lugar irregular del sitio. Héroe de `5fr 7fr` con la columna de materias y la flecha diagonal a la izquierda y el panel cobalto a la derecha (`min-height: 460px`), con el lockup alineado a la derecha y una fila real —`.hero__bottom`, flex con `space-between`— que reúne el año y los conteos sobre el borde inferior del panel. Cierra con una invitación a conocer al equipo, el mismo patrón "enlace + disco de flecha" que el cierre de Nosotros.
- **Índice de entradas: rejilla regular**, `repeat(3, 1fr)` con `gap: --s-4`. El bento asimétrico deja de componer cuando hay sesenta entradas; el índice se escanea.
- **Detalle: dos columnas**, `minmax(0, 1fr) 340px` con `gap: --s-12`. El raíl derecho es `position: sticky` a `calc(60px + var(--s-6))` —la altura exacta de la barra adhesiva— y contiene ficha, entregable y enlaces: lo evaluable no exige desplazamiento. La columna de contenido usa `minmax(0, 1fr)` y no `1fr` para que un bloque de código largo no desborde el viewport.
- **Navegación adhesiva** de 60px, `position: sticky`, fondo `paper` al 88% con `backdrop-filter: blur(10px)` y filete inferior. Es el único desenfoque del sistema y es funcional: mantiene legible la barra sobre el contenido que pasa por debajo.
- **Puntos de ruptura reales: 980px, 640px y 560px.** A 980px las rejillas de 3 pasan a 2, el héroe y las dos columnas colapsan a una, el raíl se vuelve estático en dos columnas y los paneles bajan de `--s-12 --s-8` a `--s-8 --s-6`. A 640px todo queda a una columna y los controles del índice ocupan el ancho completo. A 560px (solo la barra) desaparecen la palabra de la marca y el contador.
- **Densidad por acumulación:** el espaciado se juzga con el índice lleno al final del curso, no con tres entradas de ejemplo.

## Elevation & Depth

**El sistema es plano. No hay una sola sombra en el código.** No es una omisión: es el invariante que sostiene la referencia fijada.

La profundidad se construye con tres recursos, en este orden:

1. **Capa tonal.** El papel gris hunde el fondo; la tarjeta blanca flota sobre él.
2. **Filete de 1px** en `hairline`. Define el borde del módulo donde el contraste tonal no basta, y también las divisiones internas (`border-top` de metadatos, de secciones y de filas de materias).
3. **Peso de color.** Un módulo de tinta pesa más que uno blanco; uno de cobalto pesa más que ambos. Sobre superficie oscura el mismo recurso se logra con `color-mix` del blanco al 12–30%, no con un gris nuevo.

El estado no se comunica elevando: la tarjeta cambia el color de su borde (`hairline` → `muted` en hover, `cobalt` en `:focus-within`), el entregable cambia de fondo, la flecha se desplaza 2px.

### Named Rules

**La Regla Sin Sombra.** Prohibidas las sombras difusas, las sombras duras sin desenfoque, los halos de color y el cristal esmerilado decorativo. El único `backdrop-filter` del sistema es el de la barra adhesiva y existe por legibilidad.

**La Regla del Objeto Más Pesado.** En cualquier módulo que contenga un entregable, ese entregable es el elemento más oscuro. Prueba: si el profesor no encuentra la descarga en un segundo, el módulo falló.

## Shapes

Lenguaje de esquina generosa donde el radio codifica la escala del objeto: cuanto mayor el módulo, mayor el radio.

- **8px (`--r-sm`)**: bloque de entregable, botón sólido, bloques y chips de código, imágenes de prosa, enlaces del raíl.
- **14px (`--r-md`)**: radio por defecto del sistema. Tarjeta de entrada, módulo estándar, avatar.
- **20px (`--r-lg`)**: paneles grandes a sangre —héroe, cabeceras cobalto, 404, módulos de credo—.
- **999px (`--r-pill`)**: píldoras de clasificación, chips de filtro, campos de búsqueda y selector, pestañas de navegación, discos de icono.

Los iconos son SVG de autoría propia (`Icon.astro`): rejilla de 24, un solo grosor de trazo (`stroke-width: 1.75`), remates y uniones redondos, `fill: none`, `currentColor`. Los iconos de acción viven dentro de discos circulares de 34–44px que invierten color en hover.

### Named Rules

**La Regla de una Sola Profundidad.** Una región agrupa; una tarjeta es la hoja. Módulos dentro de módulos están prohibidos: si algo parece pedirlo, la región exterior pierde fondo y borde y se convierte en agrupación.

**La Regla de la Píldora Clasificatoria.** La forma píldora está reservada a clasificar y filtrar (etiquetas, chips, pestañas, búsqueda). Un botón de acción no es una píldora: el botón sólido usa `--r-sm`.

**La Regla del Trazo Único.** Ningún emoji ni glifo Unicode sustituye a un icono, y ningún icono entra con otro grosor que 1.75 sobre rejilla de 24.

## Components

### Módulo (`.module`)

La unidad del sistema. Fondo blanco, filete de 1px, radio 14px; variantes `--ink` y `--cobalt` (fondo y borde del mismo color, texto invertido) y `--lg` para el radio de 20px. Padding interno `--s-4` en tarjeta y `--s-8` en panel. Estado: solo cambia el color del borde.

### Tarjeta de entrada (`EntryCard`)

Columna flex de altura completa. Cabecera con la fecha en cifra tabular a la izquierda y la píldora de tipo a la derecha; título H3 cuyo enlace se expande con `::after { inset: 0 }` para que la tarjeta entera sea clicable manteniendo **un solo destino tabulable**; resumen recortado a tres líneas; ficha `dt`/`dd` sobre un filete superior; hasta cuatro etiquetas técnicas; y el entregable compacto anclado al pie con `margin-top: auto`. Hover: borde `muted` y la flecha diagonal se desplaza `translate(2px, -2px)` y se tiñe de cobalto. Foco dentro: borde cobalto. El contenido de ejemplo se marca con una banderola punteada sobre el borde superior.

### Entregable (`Deliverable`) — componente firma

Bloque de tinta, radio 8px, texto a la izquierda (etiqueta en 650 + formato en cifra tabular sobre `on-ink-muted`) y disco de 34px a la derecha con el icono de descarga sobre un blanco al 12%. Hover: fondo `ink-soft` y el disco pasa a cobalto. Variante `--compact` para la tarjeta. **Estado vacío diseñado**, no ausencia: mismo rectángulo con fondo transparente, borde `1px dashed hairline`, texto `muted` y el par escrito "Sin archivo adjunto" / "El trabajo se consulta en esta página".

### Píldoras (`Tag`)

Altura 26px, borde de filete, texto de 0.75rem en 600, fondo transparente. `--tipo` sube a borde y texto de tinta con peso 650; `--tech` cambia a mono de 0.6875rem con `letter-spacing: 0`. Solo la variante enlazada tiene hover (texto tinta, borde `muted`).

### Chips de filtro

Píldora de 36px sobre blanco de tarjeta con su conteo en un `span` propio. Activo (`aria-pressed="true"`): campo cobalto pleno, texto blanco y conteo en `on-cobalt-muted`. Es la única pieza pequeña autorizada a llenarse de cobalto, porque comunica el estado del índice.

### Campos (búsqueda y selector)

Altura 36px, forma píldora, fondo de tarjeta, filete de 1px, texto small en 500. La búsqueda mide 288px y lleva el icono de lupa a 12px del borde izquierdo; el selector lleva el chevron a la derecha con `appearance: none`. Hover: borde `muted`. Foco: el anillo global de cobalto a 2px con 3px de separación. A 640px ambos pasan a ancho completo.

### Botón sólido (`.btn`)

Rectángulo de tinta de 40px, radio 8px, texto small en 650, sin borde. Hover: fondo cobalto. Aparece en el estado sin resultados ("Limpiar filtros"). Los demás llamados a la acción del sitio no son botones: son enlaces de 1.0625rem en 650 con un disco de icono de 36–40px que invierte color y se desplaza en hover.

### Navegación (`SiteNav`)

Barra adhesiva de 60px, papel translúcido con desenfoque, filete inferior. Marca a la izquierda (glifo de 28px con radio 8 + palabra en 700); en hover el glifo rota y se tiñe de cobalto. Pestañas píldora de 34px alineadas a la derecha: en reposo `muted`; hover teñido de cobalto (texto y fondo al 8%); activa (`aria-current="page"`) en campo cobalto sólido con texto `on-cobalt` en 650 —el mismo tratamiento que el chip de filtro activo—. Interruptor de tema a la derecha. A 560px se oculta la palabra de la marca.

### Pie (`SiteFooter`)

Campo de tinta a sangre. La palabra "DevBox" se imprime en la cara display a `clamp(3.5rem, 17vw, 11rem)` **en contorno** —`color: transparent` con `-webkit-text-stroke: 1px` de blanco al 26%—, `aria-hidden` y `user-select: none`. Debajo, columnas auto-ajustables de mínimo 200px con rótulos en label mayúsculas y enlaces de 32px de altura mínima que viran a `on-cobalt-muted` en hover.

### Avatar

Cuadrado redondeado (radio 14px, 72px por defecto) de fondo tinta con las iniciales en 700 como **capa base**; la foto se pinta encima solo si es propia de esa persona, en escala de grises con contraste 1.06, y se retira sola con `onerror` dejando las iniciales. Nunca el icono de imagen rota del navegador.

## Do's and Don'ts

### Do:

- **Do** hacer que el entregable sea el objeto más oscuro y pesado de su módulo, con su estado vacío escrito cuando no hay archivo.
- **Do** usar el cobalto en un único campo grande por vista, más los estados funcionales de filtro activo, foco y selección.
- **Do** distinguir el tipo de trabajo por etiqueta escrita.
- **Do** tematizar lo que el navegador pinta por defecto: selección, caret, `accent-color`, barra de desplazamiento, anillo de foco (`2px` cobalto, `offset 3px`) y desplazamiento del subrayado (`0.18em`).
- **Do** mover solo para confirmar estado, con `--fast` (120ms) para color y borde y `--base` (180ms) para desplazamiento, siempre con `--ease`; y respetar `prefers-reduced-motion`.
- **Do** cerrar cada tarjeta con un solo destino tabulable, expandiendo el enlace del título con `::after { inset: 0 }`.
- **Do** diseñar el vacío y el sin-resultados como piezas (rectángulo punteado, disco de icono, texto y salida).
- **Do** marcar visiblemente el contenido de ejemplo con la banderola punteada mientras no lleguen los datos reales.

### Don't:

- **Don't** poner la cara display en nada que deba leerse: es identidad, no información.
- **Don't** añadir sombras de ningún tipo. La planitud es el sistema.
- **Don't** repartir el cobalto en varios elementos pequeños de la misma vista.
- **Don't** anidar módulos dentro de módulos.
- **Don't** usar un kicker o antetítulo encima de un encabezado: el encabezado se sostiene solo. (La cabecera de detalle de entrada incumple esto hoy; es un defecto que arrastra el build, no una regla del sistema.)
- **Don't** convertir la píldora en un botón de acción ni el botón sólido en píldora.
- **Don't** codificar categorías con color, ni numerar secciones (01 / 02 / 03) salvo que el orden sea información necesaria.
- **Don't** animar el índice al cargar: sesenta tarjetas entrando son una barrera a la evaluación.
- **Don't** obtener la distorsión con `transform: scaleX()` ni con `font-stretch` sobre una fuente estática; se usa el eje real de Archivo Variable.
- **Don't** usar texto con degradado, una fuente del sistema como voz de identidad, iconos de emoji o imágenes de stock genéricas.
