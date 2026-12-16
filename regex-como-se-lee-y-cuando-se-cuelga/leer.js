// La regex, montada pieza a pieza: qué acepta y qué rechaza en cada paso.
import {CON, SIN, DIRECCION} from './regex.js';

const pasos = [
  [/^[a-z0-9]$/, ['c', 'cuanto']],
  [/^[a-z0-9]+$/, ['cuanto', 'cuanto-cuesta']],
  [/^[a-z0-9]+-[a-z0-9]+$/, ['cuanto-cuesta', DIRECCION]],
  [SIN, [DIRECCION, 'cuanto', 'Cuanto-cuesta', 'cuanto--cuesta', 'cuanto-cuesta-']],
  [CON, ['cuanto-cuesta', 'cuanto', 'Cuanto-cuesta', 'cuanto--cuesta', 'cuanto-cuesta-']],
];
for (const [regex, textos] of pasos) {
  console.log(`\n${regex.source}`);
  for (const t of textos) console.log(`  ${regex.test(t) ? '✓' : '✗'} ${t}`);
}

// Formas de partir un texto cuando el guion es opcional: entre dos letras se puede cortar o no.
const formas = t => t.split('-').reduce((n, palabra) => n * 2 ** (palabra.length - 1), 1);
console.log('\nformas de partirlo con el guion opcional');
for (const t of ['cuanto', 'cuanto-cuesta', DIRECCION]) console.log(`  ${formas(t).toLocaleString('es-ES')}  ${t}`);
