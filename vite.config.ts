import { defineConfig } from 'vite'
import react from '@vitejs/plugin-react'
import tailwindcss from '@tailwindcss/vite'
// https://vite.dev/config/
export default defineConfig({
  server: {
    host: true,  // หรือ '0.0.0.0' ก็ได้
    allowedHosts: [
      "f4bff1c76c84.ngrok-free.app", // ใส่ hostname ngrok ที่ error บอกมา
      "localhost",
      "127.0.0.1",
      ""
    ],
  },
  plugins: [react(),tailwindcss()],
})
