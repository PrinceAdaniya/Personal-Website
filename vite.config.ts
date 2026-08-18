import { defineConfig } from 'vite'
import react from '@vitejs/plugin-react'

// https://vite.dev/config/
// If deploying to https://<user>.github.io/<repo>/ (project page), set base to '/<repo>/'.
// If deploying to https://<user>.github.io/ (user/org page repo), leave base as '/'.
export default defineConfig({
  plugins: [react()],
  base: process.env.VITE_BASE_PATH || "/",
})
