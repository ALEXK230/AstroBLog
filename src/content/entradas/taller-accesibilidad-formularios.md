---
titulo: "Taller de accesibilidad: formularios que un lector de pantalla puede completar"
tipo: "Taller"
materia: "Interacción Humano-Computador"
fecha: 2026-05-22
autores: ["Steveen Paredes", "Kevin Peñafiel", "Erick Agilar", "Adrian Romero", "Steeven Toala", "Gabriel Llerena"]
resumen: "Auditoría de un formulario de registro con NVDA y navegación por teclado, y su corrección: etiquetas asociadas, errores anunciados y foco gestionado."
tecnologias: ["HTML", "ARIA", "NVDA"]
placeholder: true
---

## Qué falló en la versión original

El formulario se veía correcto y era inutilizable sin ratón:

- Los `placeholder` hacían de etiqueta, así que al escribir desaparecía la única pista del campo.
- Los errores se pintaban en rojo y nada más: un lector de pantalla no los anunciaba y una persona con daltronismo protán no los distinguía.
- El foco quedaba invisible porque un reset global traía `outline: none`.
- Tras enviar con errores, el foco permanecía en el botón, al final del formulario.

## Correcciones

Etiqueta real y asociada, más un mensaje de error vinculado por `aria-describedby` y anunciado por una región viva:

```html
<label for="correo">Correo institucional</label>
<input
  id="correo"
  name="correo"
  type="email"
  autocomplete="email"
  aria-describedby="correo-error"
  aria-invalid="true"
/>
<p id="correo-error" role="alert">
  El correo debe terminar en @uni.edu.ec
</p>
```

El error nombra el problema **y** la corrección. "Correo inválido" no le sirve a nadie.

## Gestión del foco

Al enviar con errores, el foco se mueve al primer campo inválido en lugar de quedarse en el botón:

```js
form.addEventListener('submit', (e) => {
  const primerError = form.querySelector('[aria-invalid="true"]');
  if (primerError) {
    e.preventDefault();
    primerError.focus();
  }
});
```

## Verificación

Se recorrió el formulario completo con NVDA y solo teclado. Los cuatro problemas quedaron resueltos y el contraste del texto de error subió de 3,1:1 a 5,8:1.
