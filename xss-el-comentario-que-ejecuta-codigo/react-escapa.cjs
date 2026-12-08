// ¿React escapa el texto de un comentario? Prueba con react-dom/server (sin navegador).
// Instala antes las dependencias: npm install
// Uso: node react-escapa.cjs
const React = require('react');
const {renderToStaticMarkup} = require('react-dom/server');

const comentario = `<img src=x onerror="alert('Código de un comentario')">`;

// 1. Lo normal en React: el comentario como hijo de un elemento → {comentario}
console.log('React', React.version);
console.log('{comentario}             →', renderToStaticMarkup(React.createElement('div', null, comentario)));
// 2. La puerta de atrás: dangerouslySetInnerHTML
console.log('dangerouslySetInnerHTML  →', renderToStaticMarkup(React.createElement('div', {dangerouslySetInnerHTML: {__html: comentario}})));
