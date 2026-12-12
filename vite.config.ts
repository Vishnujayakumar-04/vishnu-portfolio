import { defineConfig } from 'vite'
import react from '@vitejs/plugin-react'
import tailwindcss from '@tailwindcss/vite'

// https://vite.dev/config/
export default defineConfig({
  plugins: [react(), tailwindcss()],
  build: {
    // Hashed build output goes to /static (cached forever in vercel.json),
    // keeping it separate from the un-hashed files in public/assets.
    assetsDir: 'static',
  },
})
