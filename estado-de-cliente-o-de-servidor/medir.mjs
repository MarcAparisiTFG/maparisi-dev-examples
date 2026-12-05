// Mide en un Chrome de verdad lo que hace cada versión: peticiones que llegan a la API,
// avisos de «Cargando…» y lo que se ve en pantalla después de editar un usuario.
//   npm run medir   → compila, arranca el servidor en el puerto 4821 y escribe salida.json
import { spawn } from 'node:child_process'
import { writeFile } from 'node:fs/promises'
import { createRequire } from 'node:module'
import puppeteer from 'puppeteer-core'

const PUERTO = 4821
const BASE = `http://localhost:${PUERTO}`
const CHROME = process.env.CHROME ?? '/Applications/Google Chrome.app/Contents/MacOS/Google Chrome'
const esperar = (ms) => new Promise((r) => setTimeout(r, ms))
const version = (paquete) => createRequire(import.meta.url)(`${paquete}/package.json`).version

const servidor = spawn(process.execPath, ['servidor.mjs'], {
  cwd: import.meta.dirname,
  env: { ...process.env, PUERTO: String(PUERTO) },
  stdio: 'ignore',
})
await esperar(500)

const contador = async () => (await fetch(`${BASE}/api/contador`)).json()
const averia = (activa) => fetch(`${BASE}/api/averia`, { method: 'POST', body: JSON.stringify({ activa }) })
const navegador = await puppeteer.launch({ executablePath: CHROME, headless: true })

async function medir(nombre, consulta) {
  await fetch(`${BASE}/api/reiniciar`, { method: 'POST' })
  const pagina = await navegador.newPage()
  await pagina.goto(`${BASE}/?${consulta}`)

  const boton = (texto) => pagina.evaluate((t) => [...document.querySelectorAll('nav button')].find((b) => b.textContent.trim() === t).click(), texto)
  const cargando = () => pagina.evaluate(() => document.querySelectorAll('.cargando').length)
  const errores = () => pagina.evaluate(() => [...document.querySelectorAll('.error')].map((e) => e.textContent))
  const seVe = () =>
    pagina.evaluate(() => ({
      administradores: document.querySelector('[data-pieza="admins"]')?.textContent ?? null,
      lista: [...document.querySelectorAll('[data-pieza="nombre"]')].map((e) => e.textContent),
    }))
  const desde = async (antes) => {
    const ahora = await contador()
    const porRol = {}
    for (const rol of Object.keys(ahora.porRol)) {
      const n = ahora.porRol[rol] - (antes.porRol[rol] ?? 0)
      if (n) porRol[rol] = n
    }
    return { GET: ahora.GET - antes.GET, PATCH: ahora.PATCH - antes.PATCH, porRol }
  }
  const pasos = {}

  // 1. Abrir la pantalla de usuarios: arriba los administradores, debajo la lista con «Todos»
  let antes = await contador()
  await boton('Usuarios')
  await esperar(50)
  const cargandoAlAbrir = await cargando()
  await esperar(1200)
  pasos.alAbrir = { peticiones: await desde(antes), avisosDeCargando: cargandoAlAbrir, seVe: await seVe() }

  // 2. Filtro nuevo: «Editor» no se había pedido nunca
  antes = await contador()
  await pagina.select('select', 'editor')
  await esperar(50)
  const cargandoFiltroNuevo = await cargando()
  await esperar(1200)
  pasos.filtroNuevo = { filtro: 'editor', peticiones: await desde(antes), avisosDeCargando: cargandoFiltroNuevo, seVe: await seVe() }

  // 3. Filtro que ya tiene otro componente: «Admin» es lo mismo que pide el de arriba
  antes = await contador()
  await pagina.select('select', 'admin')
  await esperar(50)
  const cargandoFiltroRepetido = await cargando()
  await esperar(1200)
  pasos.filtroQueYaTieneOtroComponente = { filtro: 'admin', peticiones: await desde(antes), avisosDeCargando: cargandoFiltroRepetido }

  // 4. Volver a «Todos» y editar a Ana desde su fila de la lista
  await pagina.select('select', 'todos')
  await esperar(1200)
  antes = await contador()
  const campo = await pagina.$('li[data-id="1"] input')
  await campo.focus()
  await campo.evaluate((el) => el.select())
  await campo.type('Ana María')
  await pagina.click('li[data-id="1"] button')
  await esperar(450) // el PATCH tarda 300 ms: aquí ya se están volviendo a pedir las listas
  const cargandoTrasEditar = await cargando()
  await esperar(1500)
  pasos.trasEditar = { peticiones: await desde(antes), avisosDeCargando: cargandoTrasEditar, seVe: await seVe() }
  if (consulta.includes('query')) {
    // «Editor» está en la caché pero ahora no lo usa nadie: ¿se ha pedido?, ¿está marcada?
    pasos.trasEditar.claveSinUsar = await pagina.evaluate(() => {
      const estado = window.queryClient.getQueryState(['usuarios', { rol: 'editor' }])
      return { clave: "['usuarios', { rol: 'editor' }]", marcadaComoInvalida: estado.isInvalidated }
    })
    pasos.trasEditar.clavesEnLaCache = await pagina.evaluate(() => window.queryClient.getQueryCache().getAll().map((q) => JSON.stringify(q.queryKey)))
  }

  // 5. Irse a Inicio y volver
  await boton('Inicio')
  await esperar(300)
  antes = await contador()
  await boton('Usuarios')
  await esperar(50)
  const cargandoAlVolver = await cargando()
  await esperar(1200)
  pasos.alVolverALaPantalla = { peticiones: await desde(antes), avisosDeCargando: cargandoAlVolver }
  await pagina.close()

  // 6. La API falla (500) y se abre la pantalla desde cero
  await averia(true)
  const otra = await navegador.newPage()
  await otra.goto(`${BASE}/?${consulta}`)
  antes = await contador()
  const inicio = Date.now()
  await otra.evaluate(() => [...document.querySelectorAll('nav button')].find((b) => b.textContent.trim() === 'Usuarios').click())
  await otra.waitForSelector('.error', { timeout: 20000 })
  const msHastaElError = Date.now() - inicio
  await esperar(1500)
  pasos.siLaApiFalla = {
    peticiones: await desde(antes),
    segundosHastaVerElError: Math.round(msHastaElError / 100) / 10,
    seVe: await otra.evaluate(() => [...document.querySelectorAll('.error')].map((e) => e.textContent)),
  }
  await averia(false)
  await otra.close()

  console.log(nombre, JSON.stringify(pasos))
  return pasos
}

const resultado = {
  fecha: new Date().toISOString().slice(0, 10),
  versiones: { node: process.version, chrome: await navegador.version(), react: version('react'), 'react-query': version('@tanstack/react-query') },
  espera_ms_de_la_api: 300,
  aMano: await medir('A mano', 'v=amano'),
  reactQuery: await medir('React Query', 'v=query'),
}

await navegador.close()
servidor.kill()
await writeFile(new URL('./salida.json', import.meta.url), JSON.stringify(resultado, null, 2) + '\n')
console.log('→ salida.json')
process.exit(0)
