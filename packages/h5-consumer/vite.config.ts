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
        // 移动端适配
        pxtoviewport({
          viewportWidth: 375,
          viewportUnit: 'vw',
          minPixelValue: 1,
          mediaQuery: false,
        }),
      ],
    },
  },
  server: {
    port: 3002, // H5 端口
    open: true,
    cors: true,
  },
  build: {
    outDir: 'dist',
  },
})