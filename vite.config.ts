import { defineConfig } from 'vite'
import react from '@vitejs/plugin-react'

// base підставляється з env (workflow передає назву репо),
// інакше fallback на локальне значення для dev/preview.
const base = process.env.VITE_BASE ?? '/ci-cd-lr-project/'

// https://vite.dev/config/
export default defineConfig({
  base,
  build: {
    rollupOptions: {
      output: {
        dir: 'dist',
        entryFileNames: 'ci-cd-lr-project.js'
      }
    }
  },
  plugins: [react()],
})