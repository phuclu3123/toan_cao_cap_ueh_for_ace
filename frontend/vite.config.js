import { defineConfig } from 'vite'
import react from '@vitejs/plugin-react'
import { fileURLToPath } from 'node:url'

// https://vite.dev/config/
export default defineConfig({
  // Prepare the lazy PDF reader before its first open in development.
  optimizeDeps: { include: ['pdfjs-dist'] },
  plugins: [react(), {
    name: 'ueh-isolated-dev-cache',
    config(config, { command, isPreview }) {
      if (command !== 'serve' || isPreview) return;
      // Concurrent local/test servers must not overwrite each other's optimizer cache.
      return { cacheDir: `node_modules/.vite/dev-${config.server?.port || 5173}` };
    }
  }],
  server: {
    host: 'localhost',
    port: 5173,
    strictPort: true,
    // Both the browser and API consume the bank and formula helpers in /shared.
    fs: { allow: [fileURLToPath(new URL('..', import.meta.url))] },
    // OneDrive/editor writes can briefly expose a truncated file. Transform only
    // once the source has settled, so the dev cache cannot keep an empty module.
    watch: { awaitWriteFinish: { stabilityThreshold: 180, pollInterval: 40 } },
    proxy: {
      '/api': {
        // Pin the loopback family; the backend must be running on port 5000.
        target: 'http://127.0.0.1:5000',
        changeOrigin: true
      }
    }
  },
  build: {
    sourcemap: false,
    rolldownOptions: {
      output: {
        codeSplitting: {
          groups: [
            {
              name: 'react-vendor',
              test: /node_modules[\\/](?:react|react-dom|react-router|react-router-dom)[\\/]/,
              priority: 20
            },
            {
              name: 'firebase',
              test: /node_modules[\\/](?:firebase|@firebase)[\\/]/,
              priority: 15
            },
            {
              name: 'icons',
              test: /node_modules[\\/]lucide-react[\\/]/,
              priority: 10
            },
            {
              name: 'math',
              test: /node_modules[\\/]katex[\\/]/,
              priority: 10
            }
          ]
        }
      }
    }
  }
})
