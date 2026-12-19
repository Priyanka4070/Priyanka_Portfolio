import react from '@vitejs/plugin-react'
import tailwindcss from '@tailwindcss/vite'
import { defineConfig } from 'vite'

export default defineConfig({
  base: '/Priyanka_Portfolio/',
  plugins: [react(), tailwindcss()],
})
