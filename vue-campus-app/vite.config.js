import { defineConfig } from 'vite'
import vue from '@vitejs/plugin-vue'

export default defineConfig({
  // 相对路径打包，dist 放到任意目录下都能打开
  base: './',
  plugins: [vue()]
})
