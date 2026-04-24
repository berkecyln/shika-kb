import { defineConfig } from 'vite'
import react from '@vitejs/plugin-react'

export default defineConfig({
  plugins: [react()],
  // No base path override needed — HashRouter handles all routing client-side
  // so Vercel/GitHub Pages never need to serve sub-paths from the server
})
