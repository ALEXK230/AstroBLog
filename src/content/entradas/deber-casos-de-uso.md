---
titulo: "Especificación de casos de uso y criterios de aceptación"
tipo: "Deber"
materia: "Ingeniería de Requisitos"
fecha: 2026-06-10
autores: ["Steveen Paredes", "Kevin Peñafiel", "Erick Agilar", "Adrian Romero", "Steeven Toala", "Gabriel Llerena"]
resumen: "Ocho casos de uso del sistema de inventario, cada uno con actor, precondición, flujo principal, flujos alternativos y criterios de aceptación verificables."
tecnologias: ["UML", "Gherkin"]
entregable:
  etiqueta: "Especificación de casos de uso"
  url: "/entregables/casos-de-uso.pdf"
  formato: "PDF · 1 pág."
placeholder: true
---

## Criterio de redacción

Un criterio de aceptación que no se puede ejecutar no es un criterio, es una opinión. Cada uno se escribió en forma de escenario con estado inicial, acción y resultado observable.

```gherkin
Escenario: registrar un movimiento con cantidad mayor al saldo disponible
  Dado un artículo con saldo de 5 unidades en la bodega "A"
  Cuando un operador registra una salida de 8 unidades desde "A"
  Entonces el sistema rechaza la operación
  Y muestra el saldo disponible real
  Y no se crea ningún movimiento
```

## Casos especificados

1. Registrar ingreso de mercadería
2. Trasladar entre ubicaciones
3. Registrar salida
4. Ajustar por conteo físico
5. Anular un movimiento
6. Consultar saldo por artículo
7. Consultar saldo a una fecha pasada
8. Exportar reporte de movimientos

## Hallazgo

Al escribir el caso 7 apareció un requisito que no estaba en el enunciado: si el saldo se almacena como campo, la consulta histórica es imposible sin una tabla de instantáneas. Ese hallazgo cambió el modelo de datos del proyecto y quedó documentado como decisión de arquitectura.

Escribir los criterios antes de modelar la base fue lo que lo detectó a tiempo.
