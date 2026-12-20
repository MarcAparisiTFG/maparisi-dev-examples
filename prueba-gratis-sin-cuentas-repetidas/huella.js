// Huella sencilla del navegador: no guarda nada, pregunta y calcula.
// Es para entender la idea. Una librería como FingerprintJS mira muchas más cosas.

const FUENTES = ['American Typewriter', 'Andale Mono', 'Arial', 'Arial Black', 'Arial Narrow', 'Avenir', 'Avenir Next',
  'Baskerville', 'Bahnschrift', 'Calibri', 'Cambria', 'Candara', 'Chalkboard', 'Cochin', 'Comic Sans MS', 'Consolas',
  'Constantia', 'Copperplate', 'Courier New', 'DejaVu Sans', 'Didot', 'Franklin Gothic Medium', 'Futura', 'Geneva',
  'Georgia', 'Gill Sans', 'Helvetica', 'Helvetica Neue', 'Hoefler Text', 'Impact', 'Liberation Sans', 'Lucida Grande',
  'Marker Felt', 'Menlo', 'Monaco', 'Noto Sans', 'Optima', 'Palatino', 'Papyrus', 'Rockwell', 'Roboto', 'Segoe UI',
  'Skia', 'Tahoma', 'Times New Roman', 'Trebuchet MS', 'Ubuntu', 'Verdana'];

/** Una fuente está instalada si el mismo texto mide distinto con ella que con la de reserva. */
function fuentesInstaladas() {
  const lienzo = document.createElement('canvas').getContext('2d');
  const medir = (fuente) => {
    lienzo.font = `72px ${fuente}`;
    return lienzo.measureText('mmmmmmmmmmlli10OQ@').width;
  };
  const reservas = ['monospace', 'serif', 'sans-serif'];
  const base = reservas.map(medir);
  return FUENTES.filter((fuente) => reservas.some((reserva, i) => medir(`"${fuente}", ${reserva}`) !== base[i]));
}

const resumir = async (texto) => {
  const resumen = await crypto.subtle.digest('SHA-256', new TextEncoder().encode(texto));
  return [...new Uint8Array(resumen)].slice(0, 4).map((n) => n.toString(16).padStart(2, '0')).join('');
};

/** El mismo texto, dibujado por otro navegador, no sale igual píxel a píxel. */
function dibujo() {
  const lienzo = document.createElement('canvas');
  lienzo.width = 300;
  lienzo.height = 60;
  const c = lienzo.getContext('2d');
  c.fillStyle = '#f60';
  c.fillRect(120, 5, 80, 40);
  c.fillStyle = 'rgba(0, 80, 160, 0.7)';
  c.font = '24px Arial';
  c.fillText('Prueba gratis 😀', 8, 34);
  return [...c.getImageData(0, 0, 300, 60).data].join();
}

export async function calcularHuella() {
  const fuentes = fuentesInstaladas();
  const datos = {
    pantalla: `${screen.width} × ${screen.height}`,
    zona: Intl.DateTimeFormat().resolvedOptions().timeZone,
    fuentes: fuentes.length,
    dibujo: await resumir(dibujo()),
  };
  // Con solo pantalla, zona y fuentes, Chrome y Safari dan la misma huella en el mismo Mac. El dibujo las separa.
  const huella = await resumir(JSON.stringify([datos.pantalla, datos.zona, fuentes, datos.dibujo]));
  return {huella, datos};
}

/** La otra forma: guardar un ID. Se pierde al borrar los datos o al abrir una ventana de incógnito. */
export function idGuardado() {
  const anterior = localStorage.getItem('id');
  if (anterior) return {id: anterior, nuevo: false};
  const id = crypto.randomUUID().slice(0, 8);
  localStorage.setItem('id', id);
  return {id, nuevo: true};
}
