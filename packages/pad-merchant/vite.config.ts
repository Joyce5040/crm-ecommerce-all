import { defineConfig } from 'vite'
import vue from '@vitejs/plugin-vue'
import { resolve } from 'path'
import autoprefixer from 'autoprefixer'
import pxtoviewport from 'postcss-px-to-viewport'

export default defineConfig({
  plugins: [vue()],
  resolve: {
    alias: {
      '@': resolve(__dirname, 'src'),
      '@shared': resolve(__dirname, '../../shared'),
    },
  },
  css: {
    postcss: {
      plugins: [
        autoprefixer({}),
        // px 自动转 viewport 适配 Pad + 手机
        pxtoviewport({
          viewportWidth: 375, // 设计稿宽度
          viewportUnit: 'vw',
          minPixelValue: 1,
          mediaQuery: false,
        }),
      ],
    },
  },
  server: {
    port: 3001, // Pad 端口
    open: true,
    cors: true,
  },
  build: {
    outDir: 'dist',
  },
})