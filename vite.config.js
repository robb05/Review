import { defineConfig } from 'vite'
import react from '@vitejs/plugin-react'

// Build the React SPA. The /api folder is handled by Vercel serverless
// functions, not by Vite, so it stays out of the client bundle.
export default defineConfig({
  plugins: [react()],
})
