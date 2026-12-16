// Uso: node tiempo.js con|sin [texto]   → cuánto tarda en contestar (por defecto, la dirección con un guion de más).
import {CON, SIN, DIRECCION} from './regex.js';

const regex = process.argv[2] === 'con' ? CON : SIN;
const texto = process.argv[3] ?? DIRECCION + '-';
const inicio = performance.now();
const ok = regex.test(texto);
const ms = performance.now() - inicio;
console.log(`${regex.source}\n${ok ? '✓' : '✗'} ${texto}\n${ms < 1000 ? ms.toFixed(3) + ' ms' : (ms / 1000).toFixed(1) + ' s'}`);
