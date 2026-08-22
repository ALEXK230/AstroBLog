import { defineConfig } from 'astro/config';

/**
 * Tema de resaltado propio, derivado de la paleta de DESIGN.md
 * (neutros + cobalto). No se importa un tema genérico: el código
 * es contenido evaluable y debe leerse dentro del sistema.
 */
const devbox = {
  name: 'devbox',
  type: 'light',
  colors: {
    'editor.background': '#F1F1EF',
    'editor.foreground': '#111214',
  },
  settings: [
    { scope: ['comment', 'punctuation.definition.comment'], settings: { foreground: '#676D76', fontStyle: 'italic' } },
    { scope: ['keyword', 'storage', 'storage.type', 'keyword.control', 'variable.language'], settings: { foreground: '#1A1AF0', fontStyle: 'bold' } },
    { scope: ['string', 'string.quoted', 'punctuation.definition.string'], settings: { foreground: '#3A3FC4' } },
    { scope: ['constant.numeric', 'constant.language', 'constant.character'], settings: { foreground: '#3F434A' } },
    { scope: ['entity.name.function', 'support.function', 'meta.function-call'], settings: { foreground: '#111214', fontStyle: 'bold' } },
    { scope: ['entity.name.tag', 'entity.name.type', 'support.class'], settings: { foreground: '#1A1AF0' } },
    { scope: ['entity.other.attribute-name'], settings: { foreground: '#3A3FC4' } },
    { scope: ['punctuation', 'meta.brace', 'punctuation.separator'], settings: { foreground: '#5C5F66' } },
    { scope: ['variable', 'variable.other', 'meta.object-literal.key'], settings: { foreground: '#111214' } },
  ],
};

/**
 * Hermano oscuro del tema anterior: misma asignación de scopes, paleta
 * invertida de tokens.css. Se compila aparte porque el resaltado de
 * Shiki es de compilación, no de CSS — con `shikiConfig.themes` abajo,
 * Astro emite ambos como variables `--shiki-*` y el CSS de global.css
 * decide cuál se pinta según `data-theme`, que solo vale 'dark' tras
 * la elección explícita del botón de tema (el claro es el defecto).
 */
const devboxOscuro = {
  name: 'devbox-oscuro',
  type: 'dark',
  colors: {
    'editor.background': '#0E0F11',
    'editor.foreground': '#ECEDEF',
  },
  settings: [
    { scope: ['comment', 'punctuation.definition.comment'], settings: { foreground: '#7C838C', fontStyle: 'italic' } },
    { scope: ['keyword', 'storage', 'storage.type', 'keyword.control', 'variable.language'], settings: { foreground: '#8E92FF', fontStyle: 'bold' } },
    { scope: ['string', 'string.quoted', 'punctuation.definition.string'], settings: { foreground: '#A9ADFF' } },
    { scope: ['constant.numeric', 'constant.language', 'constant.character'], settings: { foreground: '#C2C6CC' } },
    { scope: ['entity.name.function', 'support.function', 'meta.function-call'], settings: { foreground: '#ECEDEF', fontStyle: 'bold' } },
    { scope: ['entity.name.tag', 'entity.name.type', 'support.class'], settings: { foreground: '#8E92FF' } },
    { scope: ['entity.other.attribute-name'], settings: { foreground: '#A9ADFF' } },
    { scope: ['punctuation', 'meta.brace', 'punctuation.separator'], settings: { foreground: '#9BA0A8' } },
    { scope: ['variable', 'variable.other', 'meta.object-literal.key'], settings: { foreground: '#ECEDEF' } },
  ],
};


/**
 * Envuelve cada tabla de Markdown en un contenedor con scroll propio.
 * Sin esto una tabla ancha empuja la página entera en pantallas
 * estrechas. Se hace con un recorrido propio para no depender de
 * `unist-util-visit`, que aquí solo existe como dependencia transitiva.
 */
function envolverTablas() {
  return (tree) => {
    const recorrer = (nodo) => {
      if (!Array.isArray(nodo.children)) return;
      nodo.children = nodo.children.map((hijo) => {
        recorrer(hijo);
        if (hijo.type === 'element' && hijo.tagName === 'table') {
          return {
            type: 'element',
            tagName: 'div',
            properties: { className: ['tabla-scroll'] },
            children: [hijo],
          };
        }
        return hijo;
      });
    };
    recorrer(tree);
    return tree;
  };
}

export default defineConfig({
  site: 'https://devbox.pages.dev',
  markdown: {
    rehypePlugins: [envolverTablas],
    shikiConfig: {
      themes: { light: devbox, dark: devboxOscuro },
      defaultColor: false,
      wrap: false,
    },
  },
});
