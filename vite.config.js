import { defineConfig } from 'vite'
import react from '@vitejs/plugin-react'

export default defineConfig({
  plugins: [react()],

  // ── Dev server ──────────────────────────────────────────────────────────────
  server: {
    historyApiFallback: true,
  },

  // ── Preview server (vite preview) ──────────────────────────────────────────
  preview: {
    historyApiFallback: true,
  },

  // ── Production build ────────────────────────────────────────────────────────
  build: {
    // No source maps in production (reduces bundle size & hides internals)
    sourcemap: false,

    // Warn only when a single chunk exceeds 1 MB (heavy deps like Leaflet are expected)
    chunkSizeWarningLimit: 1000,

    rollupOptions: {
      output: {
        /**
         * Manual chunk splitting — each large vendor is its own cacheable chunk.
         * The browser only re-downloads a chunk when that library changes.
         */
        manualChunks(id) {
          // React core
          if (
            id.includes('node_modules/react/') ||
            id.includes('node_modules/react-dom/') ||
            id.includes('node_modules/react-is/')
          ) {
            return 'vendor-react'
          }

          // React Router
          if (
            id.includes('node_modules/react-router') ||
            id.includes('node_modules/@remix-run/')
          ) {
            return 'vendor-router'
          }

          // Mapping — Leaflet is large; isolate it
          if (
            id.includes('node_modules/leaflet/') ||
            id.includes('node_modules/react-leaflet/') ||
            id.includes('node_modules/@react-leaflet/')
          ) {
            return 'vendor-leaflet'
          }

          // Charts — Recharts + d3 dependencies
          if (
            id.includes('node_modules/recharts/') ||
            id.includes('node_modules/d3') ||
            id.includes('node_modules/victory-vendor/')
          ) {
            return 'vendor-recharts'
          }

          // Animations
          if (
            id.includes('node_modules/framer-motion/') ||
            id.includes('node_modules/motion/')
          ) {
            return 'vendor-framer'
          }

          // Slider
          if (id.includes('node_modules/swiper/')) {
            return 'vendor-swiper'
          }

          // Icons
          if (
            id.includes('node_modules/lucide-react/') ||
            id.includes('node_modules/react-icons/')
          ) {
            return 'vendor-icons'
          }
        },

        // Deterministic file names for better CDN caching
        chunkFileNames: 'assets/js/[name]-[hash].js',
        entryFileNames: 'assets/js/[name]-[hash].js',
        assetFileNames: 'assets/[ext]/[name]-[hash].[ext]',
      },
    },
  },
})


