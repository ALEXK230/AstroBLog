---
titulo: "Sistema de inventario con roles y auditoría"
tipo: "Proyecto"
materia: "Ingeniería de Software"
fecha: 2026-07-14
autores: ["Steveen Paredes", "Kevin Peñafiel", "Erick Agilar", "Adrian Romero", "Steeven Toala", "Gabriel Llerena"]
resumen: "Aplicación de gestión de inventario con control de acceso por rol, historial de movimientos y reportes exportables. Incluye modelo entidad-relación y pruebas de aceptación."
tecnologias: ["Astro", "PostgreSQL", "Node", "Vitest"]
entregable:
  etiqueta: "Informe técnico del proyecto"
  url: "/entregables/inventario-informe.pdf"
  formato: "PDF · 1 pág."
placeholder: true
---

## Alcance

El sistema cubre el ciclo completo de un artículo en bodega: alta, movimiento entre ubicaciones, ajuste por conteo físico y baja. Cada operación deja registro con usuario, fecha y motivo, de modo que el inventario se puede reconstruir a cualquier fecha pasada.

## Modelo de datos

Se normalizó hasta tercera forma normal. Las tres entidades centrales son `articulo`, `ubicacion` y `movimiento`; el saldo nunca se almacena, se deriva de la suma de movimientos.

```sql
CREATE TABLE movimiento (
  id          BIGSERIAL PRIMARY KEY,
  articulo_id BIGINT      NOT NULL REFERENCES articulo(id),
  origen_id   BIGINT      REFERENCES ubicacion(id),
  destino_id  BIGINT      REFERENCES ubicacion(id),
  cantidad    NUMERIC(12,3) NOT NULL CHECK (cantidad > 0),
  motivo      TEXT        NOT NULL,
  creado_por  BIGINT      NOT NULL REFERENCES usuario(id),
  creado_en   TIMESTAMPTZ NOT NULL DEFAULT now(),
  CHECK (origen_id IS DISTINCT FROM destino_id)
);
```

Derivar el saldo en vez de almacenarlo elimina la clase entera de errores por desincronización, al precio de una agregación por consulta. Con un índice sobre `(articulo_id, creado_en)` el costo es despreciable en el volumen esperado.

## Control de acceso

Tres roles con permisos acumulativos:

1. **Consulta** — lee saldos y reportes.
2. **Operación** — registra movimientos, no puede ajustar ni borrar.
3. **Supervisión** — ajusta por conteo físico y anula movimientos, siempre dejando el registro anulado visible.

Ningún rol puede eliminar un movimiento. La anulación crea un movimiento inverso, que es lo que exige una auditoría real.

## Pruebas

Se cubrieron las reglas de negocio que un error silencioso volvería costoso: cantidad no positiva, origen igual a destino, y anulación doble del mismo movimiento.

```js
test('la anulación genera el movimiento inverso, no un borrado', async () => {
  const mov = await registrar({ articulo, origen: A, destino: B, cantidad: 10 });
  await anular(mov.id, { motivo: 'error de digitación' });

  const historial = await movimientosDe(articulo);
  expect(historial).toHaveLength(2);
  expect(saldoEn(B)).toBe(0);
});
```

## Resultado

El prototipo sostiene las operaciones descritas y reconstruye el saldo histórico correctamente. Queda pendiente la exportación a formato contable, que depende de un catálogo que la asignatura no cubrió.
