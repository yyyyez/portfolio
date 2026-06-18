import { defineConfig } from 'vite'
import react from '@vitejs/plugin-react'

export default defineConfig({
  // GitHub Pages 部署在子路径 /portfolio/ 下，base 必须与之匹配
  base: '/portfolio/',
  plugins: [react()],
  server: {
    port: 5173,
  },
})
