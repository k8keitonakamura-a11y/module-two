import react from '@vitejs/plugin-react'
import { defineConfig } from 'vite'

// The published site lives at <user>.github.io/module-two/. Local use stays at the root.
export default defineConfig(({ command, isPreview }) => ({
  base: command === 'build' || isPreview ? '/module-two/' : '/',
  plugins: [react()],
}))
