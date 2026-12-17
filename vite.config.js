import { defineConfig } from 'vite'
import { resolve } from 'path'

export default defineConfig({
  base: '/my-life-manager/',
  plugins: [],
  build: {
    rollupOptions: {
      input: resolve(__dirname, 'my life manager.html'),
    },
  },
})