import { defineConfig } from 'vite'
import react from '@vitejs/plugin-react'

// Update 'base' to match your GitHub repo name when deploying to GitHub Pages
// e.g. base: '/memento-mori/'
export default defineConfig({
  plugins: [react()],
  base: '/memento_mori/',
})
