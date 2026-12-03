import { fileURLToPath, URL } from 'node:url'

import tailwindcss from '@tailwindcss/vite'
import vue from '@vitejs/plugin-vue'
import { defineConfig } from 'vite'

// El sitio se publica en https://opencdn.site/adaggio/
export default defineConfig({
  base: '/adaggio/',
  plugins: [vue(), tailwindcss()],
  resolve: {
    alias: {
      '@': fileURLToPath(new URL('./src', import.meta.url)),
    },
  },
  server: {
    port: 5173,
  },
  build: {
    outDir: 'dist',
    // Los assets del bundle van a /adaggio/static/ y los estáticos de
    // public/ (imágenes, json) se copian tal cual a /adaggio/assets/...
    assetsDir: 'static',
    sourcemap: false,
  },
})
