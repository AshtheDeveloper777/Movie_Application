import { defineConfig, loadEnv } from 'vite'
import react from '@vitejs/plugin-react'

// https://vite.dev/config/
export default defineConfig(({ mode }) => {
  const env = loadEnv(mode, process.cwd(), '')
  return {
    plugins: [react()],
    // GitHub Pages project site: set VITE_BASE_PATH=/Movie_Application/ in .env.production
    base: env.VITE_BASE_PATH || '/',
  }
})
