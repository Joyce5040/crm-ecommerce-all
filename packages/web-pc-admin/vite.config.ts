import { defineConfig } from 'vite'
import vue from '@vitejs/plugin-vue'
import { resolve } from 'path'
import autoprefixer from 'autoprefixer'

export default defineConfig({
  plugins: [vue()],
  resolve: {
    // 路径别名
    alias: {
      '@': resolve(__dirname, 'src'),
      '@shared': resolve(__dirname, '../../shared'),
    },
  },
  css: {
    postcss: {
      plugins: [
        autoprefixer({}), // CSS 自动兼容
      ],
    },
  },
  server: {
    port: 3000, // PC 端口
    open: true,
    cors: true,
  },
  build: {
    outDir: 'dist',
    sourcemap: false,
  },
})