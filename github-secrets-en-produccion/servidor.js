// Lee la clave de Stripe de una variable de entorno: en local sale del .env, en producción la pone quien despliega.
try { process.loadEnvFile(); } catch {}   // Node ≥ 20.12: carga .env si existe

const clave = process.env.STRIPE_KEY;
if (!clave) {
  console.error('Falta STRIPE_KEY');
  process.exit(1);
}
console.log('STRIPE_KEY cargada:', clave.slice(0, 8) + '…');
