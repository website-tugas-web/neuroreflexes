import { defineConfig } from 'vite'
import react from '@vitejs/plugin-react'
import tailwindcss from '@tailwindcss/vite'

export default defineConfig({
  plugins: [react(), tailwindcss()],
  base: '/neuro-reflexes/dist/',
  server: {
    port: 4000,
    strictPort: true,
  },
})
