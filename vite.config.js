import tailwindcss from '@tailwindcss/vite'
import react from '@vitejs/plugin-react'
import { defineConfig } from 'vite'

// https://vite.dev/config/
export default defineConfig({
  // relative asset paths: the build works on GitHub Pages or any sub-folder
  base: './',
  plugins: [react(), tailwindcss()],
})
