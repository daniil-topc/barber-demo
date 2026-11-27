import tailwindcss from '@tailwindcss/vite'
import react from '@vitejs/plugin-react'
import { defineConfig } from 'vite'

// Served from https://<user>.github.io/barber-demo/
export default defineConfig({
  base: '/barber-demo/',
  plugins: [react(), tailwindcss()],
})
