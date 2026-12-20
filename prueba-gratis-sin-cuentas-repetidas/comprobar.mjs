// Ana quiere repetir la prueba. Marta, su compañera de piso, solo quiere la suya.
import {crearApp} from './barreras.mjs';

const PISO = '203.0.113.7';
const MOVIL = '198.51.100.24';
const VISA = '4242424242424242'; // tarjetas de prueba públicas
const MASTERCARD = '5555555555554444';

function probar(titulo, barrera, pasos) {
  const app = crearApp();
  console.log(`\n${titulo}`);
  for (const [quien, datos] of pasos) {
    const r = app.registrar(barrera, datos);
    const resultado = r.entra ? `entra, ${r.dias} días` : r.pideTarjeta ? 'pide la tarjeta' : `NO entra: ${r.motivo}`;
    console.log(`  ${quien.padEnd(46)} ${resultado}`);
    if (r.entra && quien.startsWith('Ana')) app.pasanDias(7);
  }
  return app;
}

const ana = (n, mas = {}) => ({email: n === 1 ? 'ana@gmail.com' : `ana+${n}@gmail.com`, ip: PISO, dispositivo: 'portatil-ana', ...mas}); // secretos: permitido (correos inventados)
const marta = {email: 'marta@gmail.com', ip: PISO, dispositivo: 'portatil-marta'}; // secretos: permitido (correos inventados)

probar('Solo el correo', 'correo', [
  ['Ana', ana(1)],
  ['Ana, mismo correo', ana(1)],
  ['Ana, ana+2', ana(2)],
  ['Ana, ana+3', ana(3)],
]);

probar('Barrera 1: la IP', 'ip', [
  ['Ana, wifi del piso', ana(1)],
  ['Marta, wifi del piso', marta],
  ['Ana, ana+2, datos del móvil', ana(2, {ip: MOVIL})],
]);

probar('Barrera 2: el dispositivo', 'dispositivo', [
  ['Ana', ana(1)],
  ['Marta, su portátil', marta],
  ['Ana, ana+2, mismo navegador', ana(2)],
  ['Ana, ana+2, otro navegador', ana(2, {dispositivo: 'portatil-ana-firefox'})],
]);

probar('Barrera 3: la tarjeta', 'tarjeta', [
  ['Ana, sin tarjeta', ana(1)],
  ['Ana, Visa', ana(1, {numeroTarjeta: VISA})],
  ['Ana, ana+2, otra red y otro móvil, misma Visa', ana(2, {ip: MOVIL, dispositivo: 'movil-ana', numeroTarjeta: VISA})],
  ['Ana, ana+2, Mastercard', ana(2, {numeroTarjeta: MASTERCARD})],
]);

const app = probar('Las tres sumadas', 'sumadas', [
  ['Ana, semana 1', ana(1)],
  ['Marta, misma IP', marta],
  ['Ana, ana+2, semana 2', ana(2)],
  ['Ana, ana+2, semana 2, otra red', ana(2, {ip: MOVIL})],
  ['Ana, ana+2, semana 2, con la Visa', ana(2, {numeroTarjeta: VISA})],
  ['Ana, ana+3, semana 3, misma Visa', ana(3, {numeroTarjeta: VISA})],
  ['Ana, ana+3, semana 3, otro navegador', ana(3, {dispositivo: 'portatil-ana-firefox'})],
]);

console.log('\nTu tabla, con las dos consultas');
console.log(`  correos con +: ${app.correosConMas()}`);
for (const {ip_registro, cuentas} of app.cuentasPorIp()) console.log(`  cuentas desde ${ip_registro}: ${cuentas}`);
