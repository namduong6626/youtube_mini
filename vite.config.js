import { defineConfig } from 'vite'
import react from '@vitejs/plugin-react'

export default defineConfig({
  plugins: [react()],
  base: '/youtube_mini/', // Tên repository chính xác của bạn trên GitHub
})