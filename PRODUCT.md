# Product

<!-- impeccable:product-schema 1 -->

## Platform

web

## Stack

Astro, sitio estático sin backend. El contenido se autoriza como archivos Markdown/MDX (o JSON) versionados en el repositorio; no hay base de datos, autenticación ni subida desde el navegador. Deploy en **Cloudflare Pages** (sin ruta base; `site` apunta al dominio de Pages).

## Users

**Usuario primario: el profesor que evalúa.** Llega normalmente desde un enlace o listado, a menudo sin contexto previo de la entrega concreta, y necesita localizar el trabajo correcto, verificar que está completo y descargarlo o abrirlo. Su éxito es cerrar la evaluación sin preguntar nada al grupo.

**Autores: un grupo de 6 estudiantes que se presenta como un equipo de desarrollo.** Publican mediante archivos en el repositorio, no a través de una interfaz. No existen cuentas ni permisos: el control de acceso es el propio repositorio. El grupo tiene roles repartidos como los de una empresa de software (gestión, análisis y QA, frontend, backend, UX/UI, base de datos), y esa estructura es parte de lo que el sitio debe comunicar.

**Audiencia secundaria: el propio grupo**, que consulta lo ya publicado como archivo de su trabajo. No es el caso de uso que manda en las decisiones de diseño.

## Product Purpose

DevBox es el sitio público donde un grupo de 6 estudiantes publica sus deberes, talleres y proyectos como entradas de blog, para que sean encontrados, revisados y descargados. Existe para que un trabajo entregado deje de vivir en un archivo suelto y pase a tener una URL estable, con su autoría, su fecha y su entregable adjunto.

Éxito = el profesor abre el sitio, encuentra la entrega buscada y accede al trabajo sin fricción; el grupo publica una entrada nueva haciendo commit de un archivo.

## Positioning

No es una plataforma de entregas ni un LMS: no gestiona plazos, calificaciones ni cuentas. Es la bitácora pública del grupo, donde el repositorio es la fuente de verdad y cada entrega es un documento versionado y citable. Un blog genérico no distingue tipos de trabajo académico ni carga entregables; una plataforma de entregas no deja rastro público ni reutilizable.

El grupo se presenta con lenguaje de equipo profesional —misión, visión, cargos definidos— y no como un conjunto de estudiantes entregando tareas sueltas. DevBox es, en consecuencia, a la vez el archivo evaluable del curso y la carta de presentación del equipo. Cuando ambas lecturas compiten, gana la evaluable.

## Operating Context

- La publicación ocurre en el flujo de trabajo del desarrollador: crear archivo → commit → deploy automático en Cloudflare Pages.
- La consulta ocurre en navegador, previsiblemente desktop en el caso del profesor, pero el acceso desde móvil debe funcionar.
- Los trabajos se acumulan a lo largo de un curso: el volumen de entradas crece y la recuperación se vuelve el problema real con el tiempo.
- Tres tipos de contenido conviven bajo el mismo sistema: **deberes**, **talleres** y **proyectos**.

**Rutas confirmadas (tres páginas):**

1. **Home** — entrada al sitio; presenta DevBox y da acceso a lo más reciente.
2. **Entradas / Blog** — el índice completo de deberes, talleres y proyectos, con su filtrado. Cada entrada tiene además su propia página de detalle.
3. **Nosotros** — los seis integrantes con nombre, fotografía y cargo, más la misión y la visión del equipo.

## Capabilities and Constraints

**Confirmado que existe:**
- Entradas escritas en Markdown/MDX o JSON dentro del repositorio.
- Cada entrada puede contener: bloques de **código con resaltado de sintaxis** (posiblemente varios lenguajes), **archivos descargables** (PDF, .zip, .docx del entregable), **capturas e imágenes** del resultado, y **enlaces a demo o repositorio** (GitHub, despliegue en vivo, embebido).
- Autoría por entrada: seis autores posibles.
- Clasificación por tipo de trabajo: deber / taller / proyecto.

**Confirmado que NO existe:**
- Sin cuentas, sin login, sin permisos.
- Sin formulario de subida ni backend.
- Sin CMS externo.
- Sin comentarios ni reacciones.

**Sin decidir (no inventar):**
- Taxonomía concreta más allá de deber/taller/proyecto (materias, semestres, unidades): pendiente de los datos reales del grupo.
- Dominio final.
- Si las entradas antiguas requieren archivado o paginación específica.

## Brand Commitments

Nombre del producto: **DevBox**.

**Misión (texto vinculante, literal):** "Crear soluciones de software innovadoras y a la medida que impulsen la eficiencia y el crecimiento de nuestros clientes."

**Visión (texto vinculante, literal):** "Ser el referente regional en desarrollo tecnológico, reconocidos por la calidad de nuestros productos digitales y nuestra capacidad de adaptación."

Ambos textos los aportó el usuario y se reproducen sin reescribir. Fijan la voz del sitio: el equipo habla como empresa de desarrollo, no como grupo de estudiantes. Nótese que hablan de "clientes" y de posición regional; ninguna otra afirmación comercial (cartera de clientes, cifras, años de operación, servicios contratables) está confirmada y ninguna puede inventarse a partir de estas dos frases.

No hay logotipo. El mundo visual está fijado en DESIGN.md a partir de una referencia gráfica aportada por el usuario.

## Evidence on Hand

**Entregado y en uso (`src/data/team.json`):** los seis integrantes con nombre, cargo y ruta de imagen.

| Nombre | Cargo |
|---|---|
| Kevin Peñafiel | Analista de Requisitos y QA |
| Adrian Romero | Desarrollador Frontend |
| Steveen Paredes | Project Manager |
| Steeven Toala | Desarrollador Backend |
| Erick Agilar | Diseñador UX/UI |
| Gabriel Llerena | Arquitecto DB |

Todos figuran con la biografía "estudiante", que confirma el contexto académico detrás del lenguaje corporativo de la misión y la visión.

**Pendiente y no inventable:**

- **Fotografías.** Solo Kevin Peñafiel tiene imagen propia (`/images/kvn02.jpg`); los otros cinco apuntan al mismo archivo genérico `/images/images.jpg`. El sistema degrada a un avatar de iniciales en vez de repetir una foto que no corresponde a la persona.
- **Ortografía de "Erick Agilar"** — posible errata de "Aguilar", sin confirmar. No se corrige sin permiso del interesado.
- **Trabajos terminados.** El usuario declara tenerlos, pero aún no están en el repositorio. Las entradas actuales son de ejemplo y están marcadas visiblemente como marcador de posición.
- Materia, institución, semestre y fechas reales de entrega.

No hay testimonios, métricas, clientes, prensa ni logotipo. Las dos frases de misión y visión son la única declaración institucional existente y no autorizan derivar ninguna otra.

## Product Principles

1. **La evaluación manda.** Ante un conflicto entre lucir bien y dejar que el profesor encuentre y verifique una entrega, gana encontrar y verificar.
2. **El repositorio es la interfaz de autoría.** Publicar nunca debe requerir más que añadir un archivo; cualquier función que exija un backend está fuera del producto.
3. **Una entrega es recuperable, no solo visible.** El entregable real —archivo, repo o demo— debe estar a un clic desde la entrada, no descrito en prosa.
4. **La autoría es explícita.** Con seis personas compartiendo un sitio, cada entrada declara sin ambigüedad quién la hizo y cuándo.
5. **Escala por acumulación.** El sistema se diseña para el estado con muchas entradas al final del curso, no para el estado vacío del primer día.

## Accessibility & Inclusion

No se estableció ningún requisito normativo específico. Aplica el estándar base: contraste suficiente, navegación por teclado, y bloques de código y descargas legibles por lector de pantalla.
