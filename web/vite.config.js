
import react from '@vitejs/plugin-react'
import { defineConfig } from 'vite'
import { resolve } from 'node:path'

export default defineConfig({
  plugins: [react()],
  resolve: {
    alias: {
      '@opportunities': resolve(import.meta.dirname, '../data/opportunities'),
    },
  },
})
