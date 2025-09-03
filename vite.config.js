import { defineConfig } from 'vite'
import react from '@vitejs/plugin-react'
import path from 'node:path'

// If your repo is a project repo (e.g., 'portfolio'), set base to '/portfolio/'
// If your repo is 'USERNAME.github.io', leave base as ''.
export default defineConfig({
  plugins: [react()],
  resolve: { alias: { '@': path.resolve(__dirname, 'src') } },
  base: '/portfolio/'
})
