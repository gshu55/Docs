import { defineConfig } from 'vite'
import vue from '@vitejs/plugin-vue'
import { resolve } from 'path'

export default defineConfig({
  plugins: [vue()],
  base: './',
  resolve: {
    alias: {
      '@': resolve(__dirname, 'src'),
    },
  },
  server: {
    host: '0.0.0.0',
    port: 38656,
    hmr: {
      host: '192.168.31.185',
    },
  },
  build: {
    outDir: 'dist',
    assetsDir: 'assets',
  },
})
