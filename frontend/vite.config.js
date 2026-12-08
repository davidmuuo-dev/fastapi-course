import react from '@vitejs/plugin-react'
import { defineConfig } from 'vite'
import tailwindcss from '@tailwindcss/vite'

// https://vite.dev/config/
export default defineConfig({
  plugins: [react(),tailwindcss(),],
   server: {
    host: true, // or '0.0.0.0'
    proxy: {
      '/users': {
        target: 'http://127.0.0.1:5173',
        changeOrigin: true,
      },
      '/posts': {
        target: 'http://127.0.0.1:5173',
        changeOrigin: true,
      },
    },
  },

})

