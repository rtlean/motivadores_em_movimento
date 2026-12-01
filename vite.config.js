import { defineConfig } from 'vite'
import react from '@vitejs/plugin-react'

// Dev local: `npx netlify dev` serve o front e as funções na porta 8888.
export default defineConfig({
  plugins: [react()],
  server: { proxy: { '/api': 'http://localhost:8888' } }
})
