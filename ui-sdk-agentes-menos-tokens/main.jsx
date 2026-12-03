// Pantalla de ajustes con componentes de UI SDK y el puente para agentes (createAgent).
// Adaptada, más corta, de la pantalla del benchmark de github.com/vercel-labs/ui (Apache-2.0).
import { createAgent } from "@ui-sdk/react/agent"
import { createRoot } from "react-dom/client"

// El agente se crea antes de pintar nada, para que oiga cada componente al crearse.
// Con ?noborrar, la página no deja que el agente confirme un borrado (el paso falla).
const noBorrar = new URLSearchParams(location.search).has("noborrar")
window.agent = createAgent({
  allow: (step) => !(noBorrar && step.action === "press" && step.label?.startsWith("Remove ")),
})

const { Ajustes } = await import("./ajustes.jsx")
createRoot(document.getElementById("root")).render(<Ajustes />)
