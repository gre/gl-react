import { defineConfig } from 'vite'
import react from '@vitejs/plugin-react'
import { resolve } from 'path'

// When deploying to GitHub Pages under https://gre.github.io/gl-react/
// the assets and routes must be served from the /gl-react/ subpath.
// Set GH_PAGES=true in the deploy workflow to switch the base.
const base = process.env.GH_PAGES === 'true' ? '/gl-react/' : '/'

export default defineConfig({
  base,
  plugins: [react()],
  resolve: {
    alias: {
      '@': resolve(__dirname, './src'),
      'gl-react': resolve(__dirname, '../gl-react/src'),
      'gl-react-dom': resolve(__dirname, '../gl-react-dom/src'),
      'gl-react-blur': resolve(__dirname, '../gl-react-blur/src'),
      'gl-react-image': resolve(__dirname, '../gl-react-image/src'),
      buffer: resolve(__dirname, './src/shims/buffer.ts'),
    },
  },
  server: {
    port: 3001,
    open: true,
  },
  define: {
    global: 'globalThis',
  },
  build: {
    outDir: 'dist',
    sourcemap: true,
  },
})
