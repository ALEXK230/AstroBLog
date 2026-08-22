---
titulo: "Taller de normalización: de 1FN a 3FN"
tipo: "Taller"
materia: "Base de Datos"
fecha: 2026-06-28
autores: ["Steveen Paredes", "Kevin Peñafiel", "Erick Agilar", "Adrian Romero", "Steeven Toala", "Gabriel Llerena"]
resumen: "Descomposición de una tabla plana de matrículas hasta tercera forma normal, con justificación de cada dependencia funcional eliminada y el costo en consultas."
tecnologias: ["PostgreSQL", "SQL"]
entregable:
  etiqueta: "Taller resuelto y esquema SQL"
  url: "/entregables/normalizacion-taller.pdf"
  formato: "PDF · 1 pág."
placeholder: true
---

## Punto de partida

Se entregó una única tabla `matricula_plana` con 14 columnas, donde el nombre del docente, su departamento y el nombre de la asignatura se repetían en cada fila. La redundancia producía las tres anomalías clásicas: al insertar una asignatura sin estudiantes no había dónde guardarla, al borrar la última matrícula desaparecía el docente, y renombrar un departamento exigía tocar cientos de filas.

## Dependencias funcionales encontradas

- `cedula → nombre_estudiante, correo`
- `codigo_asignatura → nombre_asignatura, creditos, id_docente`
- `id_docente → nombre_docente, departamento`

La tercera es la transitiva: el departamento depende de la matrícula solo a través del docente. Eliminarla es exactamente el paso de 2FN a 3FN.

## Resultado

Cuatro tablas: `estudiante`, `docente`, `asignatura`, `matricula`. La consulta del listado de clase pasa de leer una tabla a unir cuatro, pero cada dato queda escrito una sola vez.

```sql
SELECT e.nombre_estudiante, a.nombre_asignatura, d.nombre_docente
FROM   matricula  m
JOIN   estudiante e ON e.cedula = m.cedula
JOIN   asignatura a ON a.codigo  = m.codigo_asignatura
JOIN   docente    d ON d.id      = a.id_docente
WHERE  m.periodo = '2026-1'
ORDER  BY a.nombre_asignatura, e.nombre_estudiante;
```

## Conclusión del taller

Normalizar no es gratis: se cambian anomalías de escritura por uniones de lectura. La decisión correcta depende de cuál de las dos operaciones domina. En un sistema de matrículas, donde se escribe una vez y se lee constantemente, 3FN con índices adecuados sigue siendo la respuesta.
