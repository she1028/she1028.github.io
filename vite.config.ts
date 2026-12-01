import react from '@vitejs/plugin-react'
import { defineConfig } from 'vite'

export default defineConfig(({ command, isPreview }) => ({
  plugins: [react()],
  // GitHub Pages serves the repo at /My-Portfolio/, only the dev server stays at the root
  base: command === 'serve' && !isPreview ? '/' : '/My-Portfolio/',
}))
