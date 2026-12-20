import {readFileSync} from 'node:fs';
import {createServer} from 'node:http';
import {crearApp} from './barreras.mjs';

const PUERTO = Number(process.env.PORT ?? 3101);
const app = crearApp();
const BARRERAS = {'/': 'correo', '/ip': 'ip', '/dispositivo': 'dispositivo', '/tarjeta': 'tarjeta', '/sumadas': 'sumadas'};

// En tu ordenador todas las peticiones llegan desde la misma IP, así que la red se elige en la página.
// Son IP reservadas para ejemplos. En un servidor real sale de la conexión, nunca de lo que diga el navegador.
const REDES = {piso: '203.0.113.7', movil: '198.51.100.24'};

const archivo = (nombre) => readFileSync(new URL(nombre, import.meta.url), 'utf8');

async function leerJson(req) {
  let texto = '';
  for await (const trozo of req) {
    texto += trozo;
    if (texto.length > 10_000) throw new Error('Demasiado largo');
  }
  return JSON.parse(texto || '{}');
}

createServer(async (req, res) => {
  const enviar = (estado, datos, tipo = 'application/json') => {
    res.writeHead(estado, {'content-type': `${tipo}; charset=utf-8`, 'cache-control': 'no-store'});
    res.end(tipo === 'application/json' ? JSON.stringify(datos) : datos);
  };
  const {pathname} = new URL(req.url, 'http://localhost');
  try {
    if (req.method === 'GET') {
      if (BARRERAS[pathname]) return enviar(200, archivo('registro.html'), 'text/html');
      if (pathname === '/usuarios') return enviar(200, archivo('usuarios.html'), 'text/html');
      if (pathname === '/huella.js') return enviar(200, archivo('huella.js'), 'text/javascript');
      if (pathname === '/api/usuarios') {
        return enviar(200, {usuarios: app.usuarios(), correosConMas: app.correosConMas(), cuentasPorIp: app.cuentasPorIp()});
      }
    }
    if (req.method === 'POST') {
      const datos = await leerJson(req);
      if (pathname === '/api/registro') {
        const email = String(datos.email ?? '').trim().toLowerCase();
        if (!/^[^\s@]+@[^\s@]+$/.test(email)) return enviar(400, {motivo: 'Escribe un correo'});
        const respuesta = app.registrar(BARRERAS[datos.pagina] ?? 'correo', {
          email,
          ip: REDES[datos.red] ?? REDES.piso,
          dispositivo: datos.huella ? String(datos.huella) : null,
          numeroTarjeta: datos.tarjeta ? String(datos.tarjeta) : null,
        });
        return enviar(respuesta.entra ? 201 : respuesta.pideTarjeta ? 402 : 403, respuesta);
      }
      if (pathname === '/api/pasan-7-dias') { app.pasanDias(7); return enviar(200, {}); }
      if (pathname === '/api/reiniciar') { app.reiniciar(); return enviar(200, {}); }
    }
    enviar(404, {motivo: 'No existe'});
  } catch (error) {
    enviar(400, {motivo: error.message});
  }
}).listen(PUERTO, '127.0.0.1', () => {
  const url = `http://localhost:${PUERTO}`;
  console.log(`Solo mira el correo      ${url}/
Barrera 1, la IP         ${url}/ip
Barrera 2, dispositivo   ${url}/dispositivo
Barrera 3, la tarjeta    ${url}/tarjeta
Las tres sumadas         ${url}/sumadas
Tabla de usuarios        ${url}/usuarios

Ctrl+C para parar. No se guarda nada.`);
});
