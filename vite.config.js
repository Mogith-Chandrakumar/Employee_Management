import { defineConfig } from 'vite'
import react from '@vitejs/plugin-react'
import tailwindcss from '@tailwindcss/vite'

// https://vite.dev/config/
export default defineConfig({
  plugins: [react(), tailwindcss()],
  // No base needed for Vercel (defaults to '/')
  // SPA routing is handled by vercel.json rewrites
  build: {
    outDir: 'dist',
    sourcemap: false,
  },
})
