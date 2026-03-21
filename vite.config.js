import { defineConfig } from 'vite'
import react from '@vitejs/plugin-react'

export default defineConfig({
  plugins: [react()],
  base: '/ytb-app/', // Tên repository chính xác của bạn trên GitHub
})