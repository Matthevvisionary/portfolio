import { defineConfig } from 'vite'
import react from '@vitejs/plugin-react'

export default defineConfig({
  base: '/',
  plugins: [react()],
  build: {
    rollupOptions: {
      input: {
        portfolio: 'index.html',
        buildTheInfernoCaseStudy: 'case-studies/build-the-inferno/index.html'
      }
    }
  },
  server: {
    port: 5173
  }
})
