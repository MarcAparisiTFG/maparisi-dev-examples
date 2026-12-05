// API falsa de usuarios que cuenta las peticiones y, si existe dist/, sirve también la página.
//   node servidor.mjs                 → http://localhost:4820
//   GET   /api/usuarios?rol=admin     → la lista, filtrada por rol (tarda 300 ms, para que se vea el «Cargando…»)
//   PATCH /api/usuarios/1             → cambia el nombre de ese usuario
//   GET   /api/contador               → cuántas peticiones han llegado (no cuenta)
//   POST  /api/reiniciar              → contador a cero, datos originales y avería apagada (no cuenta)
//   POST  /api/averia  {"activa":true} → a partir de ahora los GET responden 500 (no cuenta)
import { createServer } from 'node:http'
import { readFile } from 'node:fs/promises'
import { extname, join } from 'node:path'

const PUERTO = Number(process.env.PUERTO ?? 4820)
const ESPERA_MS = Number(process.env.ESPERA_MS ?? 300)
const DIST = join(import.meta.dirname, 'dist')
const TIPOS = { '.html': 'text/html; charset=utf-8', '.js': 'text/javascript', '.css': 'text/css' }

const iniciales = () => [
  { id: 1, nombre: 'Ana', rol: 'admin' },
  { id: 2, nombre: 'Luis', rol: 'admin' },
  { id: 3, nombre: 'Marta', rol: 'editor' },
  { id: 4, nombre: 'Pau', rol: 'editor' },
  { id: 5, nombre: 'Noa', rol: 'editor' },
]
const aCero = () => ({ GET: 0, PATCH: 0, porRol: {} })
let usuarios = iniciales()
let contador = aCero()
let averia = false

const esperar = (ms) => new Promise((r) => setTimeout(r, ms))
const json = (res, dato, estado = 200) => {
  res.writeHead(estado, { 'Content-Type': 'application/json', 'Cache-Control': 'no-store' })
  res.end(JSON.stringify(dato))
}
const cuerpo = async (req) => {
  let texto = ''
  for await (const trozo of req) texto += trozo
  return texto ? JSON.parse(texto) : {}
}

createServer(async (req, res) => {
  const url = new URL(req.url, 'http://localhost')
  const ruta = url.pathname

  if (ruta === '/api/usuarios' && req.method === 'GET') {
    const rol = url.searchParams.get('rol') ?? 'todos'
    contador.GET += 1
    contador.porRol[rol] = (contador.porRol[rol] ?? 0) + 1
    console.log(`GET   /api/usuarios?rol=${rol}  (petición ${contador.GET})${averia ? '  → 500' : ''}`)
    await esperar(ESPERA_MS)
    if (averia) return json(res, { error: 'El servidor ha fallado' }, 500)
    return json(res, rol === 'todos' ? usuarios : usuarios.filter((u) => u.rol === rol))
  }

  const conId = ruta.match(/^\/api\/usuarios\/(\d+)$/)
  if (conId && req.method === 'PATCH') {
    const id = Number(conId[1])
    const { nombre } = await cuerpo(req)
    contador.PATCH += 1
    usuarios = usuarios.map((u) => (u.id === id ? { ...u, nombre } : u))
    console.log(`PATCH /api/usuarios/${id}  → ${nombre}`)
    await esperar(ESPERA_MS)
    return json(res, usuarios.find((u) => u.id === id))
  }

  if (ruta === '/api/contador') return json(res, contador)
  if (ruta === '/api/reiniciar' && req.method === 'POST') {
    usuarios = iniciales()
    contador = aCero()
    averia = false
    console.log('--- contador a cero ---')
    return json(res, contador)
  }
  if (ruta === '/api/averia' && req.method === 'POST') {
    averia = Boolean((await cuerpo(req)).activa)
    console.log(`--- avería ${averia ? 'encendida' : 'apagada'} ---`)
    return json(res, { averia })
  }

  try {
    const archivo = ruta === '/' ? '/index.html' : ruta
    const datos = await readFile(join(DIST, archivo))
    res.writeHead(200, { 'Content-Type': TIPOS[extname(archivo)] ?? 'application/octet-stream' })
    res.end(datos)
  } catch {
    res.writeHead(404).end('No está. ¿Has hecho npm run build?')
  }
}).listen(PUERTO, () => console.log(`http://localhost:${PUERTO}/?v=amano  ·  http://localhost:${PUERTO}/?v=query`))
