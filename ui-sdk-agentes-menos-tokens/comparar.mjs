// Hace la misma tarea en la pantalla de ajustes de dos formas y cuenta lo que tendría que leer el agente:
//   1. A clics, como las herramientas tipo Playwright MCP: cada acción devuelve la página entera en texto
//      (el árbol de accesibilidad, con ariaSnapshot).
//   2. Con el puente de UI SDK: snapshot() una vez y todos los pasos en un solo act(), que devuelve lo que cambió.
// Después, con ?noborrar, el agente intenta quitar a un miembro y la página se lo rechaza.
// No hay un modelo de IA: los pasos están escritos a mano para que el resultado sea siempre el mismo.
import { chromium } from "playwright-core"
import { createServer } from "vite"

const tarea = "Project name → Atlas, Visibility → Internal, Priya Shah → admin, quitar a Tom Becker y guardar"

const servidor = await createServer({ server: { port: 5491, strictPort: true } })
await servidor.listen()
const url = "http://localhost:5491/"

let navegador
try {
  navegador = await chromium.launch({ channel: "chrome" })
} catch {
  console.error("No encuentro Google Chrome. Instálalo o ejecuta: npx playwright-core install chromium")
  await servidor.close()
  process.exit(1)
}

async function abrir(params = "") {
  const page = await navegador.newPage()
  const consola = []
  page.on("console", (m) => consola.push(m.text()))
  await page.goto(url + params)
  await page.waitForFunction(() => window.agent?.snapshot().length > 0)
  return { page, consola }
}

// 1. A clics: cada llamada devuelve la página entera, como hace Playwright MCP.
{
  const { page } = await abrir()
  let llamadas = 0
  let caracteres = 0
  const leer = async () => {
    llamadas++
    caracteres += (await page.locator("body").ariaSnapshot()).length
  }
  const clic = async (locator) => { await locator.click(); await leer() }

  await leer() // mirar la página
  await page.getByRole("textbox", { name: "Project name" }).fill("Atlas"); await leer()
  await clic(page.getByRole("combobox", { name: "Visibility" }))
  await clic(page.getByRole("option", { name: "Internal" }))
  await clic(page.getByRole("tab", { name: "Members" }))
  await clic(page.getByRole("button", { name: "Actions for Priya Shah" }))
  await clic(page.getByRole("menuitem", { name: "Make admin" }))
  await clic(page.getByRole("button", { name: "Actions for Tom Becker" }))
  await clic(page.getByRole("menuitem", { name: "Remove" }))
  await clic(page.getByRole("alertdialog").getByRole("button", { name: "Remove" }))
  await clic(page.getByRole("button", { name: "Save settings" }))
  await page.getByRole("status").waitFor()

  console.log(`Tarea: ${tarea}\n`)
  console.log(`A clics (tipo Playwright):  ${String(llamadas).padStart(2)} llamadas, ${caracteres.toLocaleString("es")} caracteres leídos`)
  globalThis.clics = { llamadas, caracteres }
  await page.close()
}

// 2. Con el puente: la página le da snapshot y act, y act recibe todos los pasos juntos.
{
  const { page, consola } = await abrir()
  const r = await page.evaluate(async () => {
    const vista = window.agent.snapshot()
    const hecho = await window.agent.act({
      steps: [
        { ref: "Project name", action: "setValue", args: ["Atlas"] },
        { ref: "Visibility", action: "setValue", args: ["Internal"] },
        { ref: "Actions for Priya Shah", action: "press", args: ["Make admin"] },
        { ref: "Actions for Tom Becker", action: "press", args: ["Remove"] },
        { ref: "Remove Tom Becker?", action: "press", args: ["Remove"] },
        { ref: "Save settings", action: "press" },
      ],
    })
    return { vista: JSON.stringify(vista).length, hecho, respuesta: JSON.stringify(hecho).length }
  })
  if (!r.hecho.ok) throw new Error(`act ha fallado: ${JSON.stringify(r.hecho)}`)
  await page.getByRole("status").waitFor()
  const caracteres = r.vista + r.respuesta
  console.log(`Con el puente (act):        ${String(2).padStart(2)} llamadas, ${caracteres.toLocaleString("es")} caracteres leídos`)
  console.log("\nLo que devuelve act, paso a paso (solo lo que ha cambiado):")
  for (const paso of r.hecho.steps) {
    const cambios = (paso.changes ?? []).map((c) => `${c.label}: ${JSON.stringify(c.value)}`).join(", ")
    console.log(`  ${paso.step + 1}. ${cambios || paso.result || "sin cambios"}`)
  }
  console.log(`  + ${r.hecho.appeared?.length ?? 0} componentes que han aparecido al abrir la pestaña Members`)
  console.log(`\nLa página sabe quién ha hecho el cambio: «${consola.find((l) => l.startsWith("Project name"))}»`)
  await page.close()
}

// 3. La página no deja que el agente confirme un borrado.
{
  const { page } = await abrir("?noborrar")
  const r = await page.evaluate(() =>
    window.agent.act({
      steps: [
        { ref: "Actions for Tom Becker", action: "press", args: ["Remove"] },
        { ref: "Remove Tom Becker?", action: "press", args: ["Remove"] },
      ],
    })
  )
  const sigue = await page.evaluate(() => window.agent.query({ text: "Tom Becker", closed: true }))
  console.log(`\nCon ?noborrar, el agente intenta quitar a Tom Becker:\n${JSON.stringify({ ok: r.ok, error: r.error }, null, 2)}`)
  console.log(`Tom Becker sigue en la lista: ${sigue.length > 0 ? "sí" : "no"}`)
  await page.close()
}

await navegador.close()
await servidor.close()
