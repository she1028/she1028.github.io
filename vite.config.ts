import react from '@vitejs/plugin-react'
import { defineConfig } from 'vite'

// served from the domain root on both she1028.github.io and Vercel
export default defineConfig({
  plugins: [react()],
})
