import { defineConfig } from 'vite'
import react from '@vitejs/plugin-react'

// En desarrollo, Vite sirve la página en 5173 y manda /api al servidor de la demo.
export default defineConfig({
  plugins: [react()],
  server: { proxy: { '/api': 'http://localhost:4820' } },
})
