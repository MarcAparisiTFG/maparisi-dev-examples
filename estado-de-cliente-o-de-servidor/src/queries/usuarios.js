// Un hook por cada llamada a la API. Los componentes solo usan estos hooks.
import { useMutation, useQuery, useQueryClient } from '@tanstack/react-query'
import { actualizarUsuario, pedirUsuarios } from '../api.js'

// Leer: useQuery, con su clave. Los filtros van dentro de la clave.
export function useUsers(filtros) {
  return useQuery({
    queryKey: ['usuarios', filtros],
    queryFn: () => pedirUsuarios(filtros),
  })
}

// Modificar: useMutation. Cuando sale bien, invalida todo lo que empiece por 'usuarios'.
export function useUpdateUser() {
  const queryClient = useQueryClient()

  return useMutation({
    mutationFn: actualizarUsuario,
    onSuccess: () => queryClient.invalidateQueries({ queryKey: ['usuarios'] }),
  })
}
