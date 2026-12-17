import { defineConfig } from 'vite'
import { resolve } from 'path'

export default defineConfig({
  base: '/my-life-manager/',
  build: {
    rollupOptions: {
      input: {
        index: resolve(__dirname, 'my life manager.html'),
      },
    },
  },
})