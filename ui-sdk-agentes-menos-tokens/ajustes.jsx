import { AlertDialog, AlertDialogBackdrop, AlertDialogClose, AlertDialogContent, AlertDialogDescription, AlertDialogTitle } from "@ui-sdk/react/alert-dialog"
import { Button } from "@ui-sdk/react/button"
import { Field, FieldLabel } from "@ui-sdk/react/field"
import { Input } from "@ui-sdk/react/input"
import { Menu, MenuContent, MenuItem, MenuTrigger } from "@ui-sdk/react/menu"
import { Select, SelectContent, SelectItem, SelectLabel, SelectTrigger, SelectValue } from "@ui-sdk/react/select"
import { Tabs, TabsList, TabsPanel, TabsTab } from "@ui-sdk/react/tabs"
import { useState } from "react"

const visibilidades = [
  { value: "private", label: "Private" },
  { value: "internal", label: "Internal" },
  { value: "public", label: "Public" },
]
const nombres = ["Ada Okafor", "Ben Carter", "Chloé Martin", "Daniel Kim", "Elena Rossi", "Farah Haddad", "Priya Shah", "Quinn Murphy", "Tom Becker", "Wen Li"]

export function Ajustes() {
  const [ajustes, setAjustes] = useState({
    name: "Apollo",
    visibility: "private",
    members: nombres.map((name, i) => ({ id: String(i), name, role: i === 0 ? "admin" : "member" })),
  })
  const [quitando, setQuitando] = useState(null)
  const [guardado, setGuardado] = useState(false)
  const cambia = (parte) => { setGuardado(false); setAjustes((a) => ({ ...a, ...parte })) }
  const cambiaRol = (id) =>
    cambia({ members: ajustes.members.map((m) => (m.id === id ? { ...m, role: m.role === "admin" ? "member" : "admin" } : m)) })

  return (
    <main className="pantalla">
      <h1>Project settings</h1>
      <Tabs defaultValue="general">
        <TabsList className="fila" aria-label="Settings">
          <TabsTab value="general">General</TabsTab>
          <TabsTab value="members">Members</TabsTab>
        </TabsList>

        <TabsPanel value="general" className="pantalla">
          <Field className="campo">
            <FieldLabel>Project name</FieldLabel>
            <Input
              value={ajustes.name}
              onValueChange={(name, details) => {
                // La página sabe si el cambio lo ha hecho una persona o el agente.
                console.log(`Project name = ${name} (${details?.source ?? "?"})`)
                cambia({ name })
              }}
            />
          </Field>
          <Select items={visibilidades} value={ajustes.visibility} onValueChange={(visibility) => cambia({ visibility })}>
            <div className="campo">
              <SelectLabel>Visibility</SelectLabel>
              <SelectTrigger className="disparador"><SelectValue /></SelectTrigger>
            </div>
            <SelectContent className="popup">
              {visibilidades.map((v) => <SelectItem key={v.value} value={v.value} className="opcion">{v.label}</SelectItem>)}
            </SelectContent>
          </Select>
        </TabsPanel>

        <TabsPanel value="members">
          <ul className="miembros">
            {ajustes.members.map((m) => (
              <li key={m.id} className="fila">
                <span className="nombre">{m.name}</span>
                <span>{m.role === "admin" ? "Admin" : "Member"}</span>
                <Menu onAction={(accion) => (accion === "remove" ? setQuitando(m) : cambiaRol(m.id))}>
                  <MenuTrigger className="boton" aria-label={`Actions for ${m.name}`}>⋯</MenuTrigger>
                  <MenuContent className="popup">
                    <MenuItem value="role" className="opcion">{m.role === "admin" ? "Make member" : "Make admin"}</MenuItem>
                    <MenuItem value="remove" className="opcion">Remove</MenuItem>
                  </MenuContent>
                </Menu>
              </li>
            ))}
          </ul>
        </TabsPanel>
      </Tabs>

      <AlertDialog open={quitando !== null} onOpenChange={(open) => !open && setQuitando(null)}>
        <AlertDialogBackdrop className="fondo" />
        <AlertDialogContent className="dialogo">
          <AlertDialogTitle>Remove {quitando?.name}?</AlertDialogTitle>
          <AlertDialogDescription>They lose access to this project right away.</AlertDialogDescription>
          <div className="fila">
            <AlertDialogClose className="boton">Cancel</AlertDialogClose>
            <AlertDialogClose className="boton" onClick={() => cambia({ members: ajustes.members.filter((m) => m.id !== quitando?.id) })}>
              Remove
            </AlertDialogClose>
          </div>
        </AlertDialogContent>
      </AlertDialog>

      <Button className="boton" onClick={() => setGuardado(true)}>Save settings</Button>
      {guardado && <p role="status">Saved</p>}
    </main>
  )
}
