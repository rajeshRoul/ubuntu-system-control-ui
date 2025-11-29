import { defineConfig } from 'vite'
import react from '@vitejs/plugin-react'

// https://vite.dev/config/
export default defineConfig({
  plugins: [react()],
  server: {
    proxy: {
      '/ping': 'http://localhost:5000',
      '/sleep': 'http://localhost:5000',
      '/screenoff': 'http://localhost:5000',
      '/exec': 'http://localhost:5000',
      '/keyboardstatus': 'http://localhost:5000',
      '/keyboarddisableinternal': 'http://localhost:5000',
    },
  },
});
