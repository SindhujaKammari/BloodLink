
import react from '@vitejs/plugin-react'
import { defineConfig } from 'vite'

// https://vite.dev/config/
export default defineConfig({
  plugins: [react()],
  preview: {
    allowedHosts: [
      'amiable-integrity-production-82f6574e.up.railway.app'
      //amiable-integrity-production-82f6574e.up.railway.app/
    ]
  }
})
