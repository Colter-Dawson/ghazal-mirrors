import { defineConfig } from 'vite'
import react from '@vitejs/plugin-react'

// Relative base so the built site works from any host or subfolder (GitHub Pages, Netlify, etc.).
export default defineConfig({
  plugins: [react()],
  base: './',
})
