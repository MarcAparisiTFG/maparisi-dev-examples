// Versión 2: los componentes solo llaman a los hooks de queries/usuarios.js.
import { useState } from 'react'
import { useUpdateUser, useUsers } from './queries/usuarios.js'

function Administradores() {
  const { data: admins, isLoading, error } = useUsers({ rol: 'admin' })

  if (isLoading) return <p className="cargando">Cargando…</p>
  if (error) return <p className="error">{error.message}</p>

  return <p data-pieza="admins">Administradores: {admins.map((u) => u.nombre).join(', ')}</p>
}

function Fila({ usuario }) {
  const [nombre, setNombre] = useState(usuario.nombre)
  const actualizar = useUpdateUser()

  return (
    <li data-id={usuario.id}>
      <b data-pieza="nombre">{usuario.nombre}</b> <small>{usuario.rol}</small>
      <input value={nombre} onChange={(e) => setNombre(e.target.value)} />
      <button disabled={actualizar.isPending} onClick={() => actualizar.mutate({ id: usuario.id, nombre })}>
        Guardar
      </button>
    </li>
  )
}

function ListaUsuarios() {
  const [rol, setRol] = useState('todos')
  const { data: usuarios, isLoading, error } = useUsers({ rol })

  return (
    <section>
      <select value={rol} onChange={(e) => setRol(e.target.value)}>
        <option value="todos">Todos</option>
        <option value="admin">Admin</option>
        <option value="editor">Editor</option>
      </select>
      {isLoading ? (
        <p className="cargando">Cargando…</p>
      ) : error ? (
        <p className="error">{error.message}</p>
      ) : (
        <ul data-pieza="lista">
          {usuarios.map((usuario) => (
            <Fila key={usuario.id} usuario={usuario} />
          ))}
        </ul>
      )}
    </section>
  )
}

export default function UsuariosConReactQuery() {
  return (
    <>
      <Administradores />
      <ListaUsuarios />
    </>
  )
}
