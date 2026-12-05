// Las llamadas a la API. Las dos versiones usan estas mismas funciones.
export async function pedirUsuarios({ rol = 'todos' } = {}) {
  const respuesta = await fetch(`/api/usuarios?rol=${rol}`)
  if (!respuesta.ok) throw new Error('No se han podido cargar los usuarios')
  return respuesta.json()
}

export async function actualizarUsuario({ id, nombre }) {
  const respuesta = await fetch(`/api/usuarios/${id}`, {
    method: 'PATCH',
    headers: { 'Content-Type': 'application/json' },
    body: JSON.stringify({ nombre }),
  })
  if (!respuesta.ok) throw new Error('No se ha podido guardar')
  return respuesta.json()
}
