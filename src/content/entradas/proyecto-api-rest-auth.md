---
titulo: "API REST con autenticación por token y control de tasa"
tipo: "Proyecto"
materia: "Aplicaciones Distribuidas"
fecha: 2026-04-30
autores: ["Steveen Paredes", "Kevin Peñafiel", "Erick Agilar", "Adrian Romero", "Steeven Toala", "Gabriel Llerena"]
resumen: "Servicio con siete recursos, autenticación por token de vida corta con refresco rotatorio, límite de peticiones por cliente y documentación OpenAPI generada del código."
tecnologias: ["Node", "Fastify", "OpenAPI", "Redis"]
entregable:
  etiqueta: "Documentación OpenAPI del servicio"
  url: "/entregables/api-rest-documentacion.pdf"
  formato: "PDF · 1 pág."
placeholder: true
---

## Decisiones de diseño

**Token de acceso corto, refresco rotatorio.** El token de acceso vive 15 minutos; el de refresco, 7 días, y se invalida en cuanto se usa. Si alguien roba un token de refresco y lo usa, el legítimo falla en el siguiente intento y la sesión completa se revoca. Detectar el robo es más realista que impedirlo.

**El límite de tasa vive en el borde, no en la lógica.** Se implementó como un complemento aplicado a toda la instancia, con ventana deslizante en Redis:

```js
app.register(rateLimit, {
  max: 120,
  timeWindow: '1 minute',
  keyGenerator: (req) => req.usuario?.id ?? req.ip,
  errorResponseBuilder: (_req, ctx) => ({
    error: 'demasiadas_peticiones',
    mensaje: `Límite de ${ctx.max} peticiones por minuto alcanzado.`,
    reintentar_en: ctx.after,
  }),
});
```

El error nombra el límite y cuándo reintentar. Un `429` sin esa información obliga al cliente a adivinar.

**La documentación se genera del esquema.** Cada ruta declara su esquema de entrada y salida; ese mismo esquema valida en tiempo de ejecución y produce el OpenAPI. Una sola fuente de verdad significa que la documentación no puede quedar desactualizada respecto al código.

## Lo que quedó fuera

No hay paginación por cursor: los siete recursos usan desplazamiento con límite. Es suficiente para el volumen del proyecto y honesto reconocer que no escala a colecciones grandes con inserciones concurrentes.
