import {createHmac, randomBytes} from 'node:crypto';
import {DatabaseSync} from 'node:sqlite';

export const DIAS = 7;
const DIA = 24 * 60 * 60 * 1000;

/** Todo vive en memoria: al parar el servidor no queda nada. */
export function crearApp() {
  const db = new DatabaseSync(':memory:');
  db.exec(`CREATE TABLE usuarios (
    id INTEGER PRIMARY KEY,
    email TEXT NOT NULL UNIQUE,
    ip_registro TEXT NOT NULL,
    dispositivo TEXT,
    tarjeta TEXT,
    empieza INTEGER NOT NULL
  )`);

  // Reloj de la demo: «pasan 7 días» lo adelanta para no esperar una semana.
  let adelanto = 0;
  const ahora = () => Date.now() + adelanto;

  const existe = (columna, valor) =>
    Boolean(valor) && Boolean(db.prepare(`SELECT 1 FROM usuarios WHERE ${columna} = ? LIMIT 1`).get(valor));

  // Simula el campo `fingerprint` que da Stripe: mismo número, misma huella, y el número no se guarda.
  // Con Stripe no calculas nada ni ves el número: la huella te llega hecha.
  const secreto = randomBytes(32);
  const huellaTarjeta = (numero) =>
    numero ? createHmac('sha256', secreto).update(numero).digest('base64url').slice(0, 16) : null;

  /** Cada barrera contesta: entra, no entra (con el motivo) o «dame la tarjeta». */
  const barreras = {
    correo: () => ({entra: true}),

    ip: ({ip}) => (existe('ip_registro', ip) ? {motivo: 'Esta IP ya ha usado la prueba'} : {entra: true}),

    dispositivo: ({dispositivo}) =>
      existe('dispositivo', dispositivo) ? {motivo: 'Este dispositivo ya ha usado la prueba'} : {entra: true},

    tarjeta: ({tarjeta}) => {
      if (!tarjeta) return {pideTarjeta: true};
      return existe('tarjeta', tarjeta) ? {motivo: 'Esta tarjeta ya ha usado la prueba'} : {entra: true};
    },

    // Que coincida la IP no bloquea ni pide nada: puede ser tu compañera de piso. Se guarda como pista.
    // Si coincide el dispositivo, aunque venga de otra red, tampoco bloquea: pide la tarjeta.
    // Exigir las dos a la vez sería peor: bastaría con cambiar de red para saltárselo.
    sumadas: (datos) => (existe('dispositivo', datos.dispositivo) ? barreras.tarjeta(datos) : {entra: true}),
  };

  function registrar(barrera, {email, ip, dispositivo, numeroTarjeta}) {
    if (!Object.hasOwn(barreras, barrera)) throw new Error(`No existe la barrera ${barrera}`);
    // Esto es lo único que miran muchas webs, y para ellas un correo nuevo es una persona nueva.
    if (existe('email', email)) return {motivo: 'Ese correo ya tiene cuenta'};

    const tarjeta = huellaTarjeta(numeroTarjeta);
    const respuesta = barreras[barrera]({ip, dispositivo, tarjeta});
    if (!respuesta.entra) return respuesta;

    db.prepare('INSERT INTO usuarios (email, ip_registro, dispositivo, tarjeta, empieza) VALUES (?, ?, ?, ?, ?)')
      .run(email, ip, dispositivo ?? null, tarjeta, ahora());
    return {entra: true, dias: DIAS};
  }

  const diasQueQuedan = (empieza) => Math.max(0, Math.ceil((empieza + DIAS * DIA - ahora()) / DIA));

  return {
    registrar,
    pasanDias: (dias) => { adelanto += dias * DIA; },
    reiniciar: () => { adelanto = 0; db.exec('DELETE FROM usuarios'); },
    usuarios: () => db.prepare('SELECT * FROM usuarios ORDER BY id').all()
      .map(({empieza, ...usuario}) => ({...usuario, dias: diasQueQuedan(empieza)})),
    // Las dos consultas para probar hoy en tu tabla. Son pistas: no dicen quién hace trampa.
    correosConMas: () => db.prepare("SELECT COUNT(*) AS n FROM usuarios WHERE email LIKE '%+%@%'").get().n,
    cuentasPorIp: () => db.prepare(`SELECT ip_registro, COUNT(*) AS cuentas
      FROM usuarios GROUP BY ip_registro HAVING COUNT(*) > 1 ORDER BY cuentas DESC`).all(),
  };
}
