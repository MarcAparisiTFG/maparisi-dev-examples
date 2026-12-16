// La misma comprobación con y sin el interrogante.
export const CON = /^[a-z0-9]+(-?[a-z0-9]+)*$/; // peligrosa: el guion es opcional
export const SIN = /^[a-z0-9]+(-[a-z0-9]+)*$/; // segura: el guion es obligatorio
export const DIRECCION = 'cuanto-cuesta-un-software-a-medida-en-mallorca';
