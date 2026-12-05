// Versión 1: cada componente hace su fetch y lleva sus estados con useState.
import { useEffect, useState } from 'react'
import { actualizarUsuario, pedirUsuarios } from './api.js'

function Administradores() {
  const [admins, setAdmins] = useState(null)
  const [cargando, setCargando] = useState(true)
  const [error, setError] = useState(null)

  useEffect(() => {
    let cancelado = false
    setCargando(true)
    setError(null)
    pedirUsuarios({ rol: 'admin' })
      .then((datos) => {
        if (!cancelado) setAdmins(datos)
      })
      .catch((fallo) => {
        if (!cancelado) setError(fallo)
      })
      .finally(() => {
        if (!cancelado) setCargando(false)
      })
    return () => {
      cancelado = true
    }
  }, [])

  if (cargando) return <p className="cargando">Cargando…</p>
  if (error) return <p className="error">{error.message}</p>

  return <p data-pieza="admins">Administradores: {admins.map((u) => u.nombre).join(', ')}</p>
}

function Fila({ usuario, alGuardar }) {
  const [nombre, setNombre] = useState(usuario.nombre)
  const [guardando, setGuardando] = useState(false)

  async function guardar() {
    setGuardando(true)
    try {
      await actualizarUsuario({ id: usuario.id, nombre })
      alGuardar() // la lista se vuelve a pedir; los demás componentes no se enteran
    } finally {
      setGuardando(false)
    }
  }

  return (
    <li data-id={usuario.id}>
      <b data-pieza="nombre">{usuario.nombre}</b> <small>{usuario.rol}</small>
      <input value={nombre} onChange={(e) => setNombre(e.target.value)} />
      <button disabled={guardando} onClick={guardar}>
        Guardar
      </button>
    </li>
  )
}

function ListaUsuarios() {
  const [rol, setRol] = useState('todos')
  const [usuarios, setUsuarios] = useState(null)
  const [cargando, setCargando] = useState(true)
  const [error, setError] = useState(null)
  const [vuelta, setVuelta] = useState(0)

  useEffect(() => {
    let cancelado = false
    setCargando(true)
    setError(null)
    pedirUsuarios({ rol })
      .then((datos) => {
        if (!cancelado) setUsuarios(datos)
      })
      .catch((fallo) => {
        if (!cancelado) setError(fallo)
      })
      .finally(() => {
        if (!cancelado) setCargando(false)
      })
    return () => {
      cancelado = true
    }
  }, [rol, vuelta])

  return (
    <section>
      <select value={rol} onChange={(e) => setRol(e.target.value)}>
        <option value="todos">Todos</option>
        <option value="admin">Admin</option>
        <option value="editor">Editor</option>
      </select>
      {cargando ? (
        <p className="cargando">Cargando…</p>
      ) : error ? (
        <p className="error">{error.message}</p>
      ) : (
        <ul data-pieza="lista">
          {usuarios.map((usuario) => (
            <Fila key={usuario.id} usuario={usuario} alGuardar={() => setVuelta((v) => v + 1)} />
          ))}
        </ul>
      )}
    </section>
  )
}

export default function UsuariosAMano() {
  return (
    <>
      <Administradores />
      <ListaUsuarios />
    </>
  )
}
