// ?v=amano → fetch + useState en cada componente
// ?v=query → React Query, con un hook por llamada (src/queries/usuarios.js)
import { useState } from 'react'
import { createRoot } from 'react-dom/client'
import { QueryClient, QueryClientProvider } from '@tanstack/react-query'
import UsuariosAMano from './AMano.jsx'
import UsuariosConReactQuery from './ConReactQuery.jsx'
import './estilos.css'

const version = new URLSearchParams(location.search).get('v') === 'query' ? 'query' : 'amano'

const queryClient = new QueryClient()
window.queryClient = queryClient // para mirar la caché desde la consola y desde medir.mjs

function App() {
  const [pantalla, setPantalla] = useState('inicio')
  const Usuarios = version === 'query' ? UsuariosConReactQuery : UsuariosAMano

  return (
    <main>
      <p className="version">{version === 'query' ? 'React Query' : 'fetch + useState'}</p>
      <nav>
        <button onClick={() => setPantalla('inicio')} aria-pressed={pantalla === 'inicio'}>
          Inicio
        </button>
        <button onClick={() => setPantalla('usuarios')} aria-pressed={pantalla === 'usuarios'}>
          Usuarios
        </button>
      </nav>
      {pantalla === 'inicio' ? <p data-pieza="inicio">Aquí no se pide nada.</p> : <Usuarios />}
    </main>
  )
}

// Sin StrictMode a propósito: en desarrollo ejecuta cada efecto dos veces
// y la versión a mano haría el doble de peticiones.
createRoot(document.getElementById('root')).render(
  <QueryClientProvider client={queryClient}>
    <App />
  </QueryClientProvider>,
)
