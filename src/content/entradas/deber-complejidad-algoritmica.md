---
titulo: "Análisis de complejidad de tres algoritmos de ordenamiento"
tipo: "Deber"
materia: "Estructuras de Datos"
fecha: 2026-05-08
autores: ["Steveen Paredes", "Kevin Peñafiel", "Erick Agilar", "Adrian Romero", "Steeven Toala", "Gabriel Llerena"]
resumen: "Medición empírica de burbuja, mezcla y rápido sobre entradas de 10² a 10⁶ elementos, contrastada con la cota teórica de cada uno."
tecnologias: ["Python", "matplotlib"]
placeholder: true
---

## Método

Cada algoritmo se ejecutó sobre cinco tamaños de entrada y tres distribuciones: aleatoria, ya ordenada e inversamente ordenada. Cada combinación se repitió 30 veces y se tomó la mediana, no el promedio, para que un pico del sistema operativo no contaminara la medición.

```python
def medir(algoritmo, datos, repeticiones=30):
    tiempos = []
    for _ in range(repeticiones):
        copia = datos.copy()          # nunca medir sobre datos ya ordenados
        inicio = perf_counter()
        algoritmo(copia)
        tiempos.append(perf_counter() - inicio)
    return median(tiempos)
```

## Resultados frente a la teoría

| Algoritmo | Cota teórica | Comportamiento observado |
|---|---|---|
| Burbuja | O(n²) | Coincide. Inutilizable a partir de 10⁴. |
| Mezcla | O(n log n) | Coincide en las tres distribuciones. |
| Rápido | O(n log n) promedio, O(n²) peor caso | Coincide, salvo con entrada ya ordenada y pivote fijo. |

## El caso interesante

Con pivote en el primer elemento y entrada ya ordenada, el ordenamiento rápido degeneró exactamente a O(n²): la partición produce siempre un subarreglo vacío y otro de n−1. Cambiar a pivote mediana de tres eliminó la degeneración por completo.

Es el recordatorio de que la complejidad promedio describe un promedio, y que la entrada ya ordenada no es un caso raro en la práctica: es el caso más común cuando los datos vienen de una base de datos con `ORDER BY`.
