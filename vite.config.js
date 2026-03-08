import { defineConfig } from 'vite'
import vue from '@vitejs/plugin-vue'
import path from 'path'

export default defineConfig({
  plugins: [vue()],

  resolve: {
    alias: {
      '@': path.resolve(__dirname, './src'),
      '@assets': path.resolve(__dirname, './src/assets'),
      '@three': path.resolve(__dirname, './src/three'),
      '@components': path.resolve(__dirname, './src/components')
    }
  },

  server: {
    host: '0.0.0.0',     // ✅ REQUIRED for mobile + ngrok
    port: 5173,
    strictPort: true,
    open: false,

    // ✅ THIS FIXES "Blocked request. Host not allowed"
    allowedHosts: [
      'localhost',
      '.ngrok-free.app'  // allow ALL ngrok subdomains
    ],

    cors: true
  },

  build: {
    target: 'esnext',
    outDir: 'dist',
    assetsDir: 'assets',
    sourcemap: false,

    rollupOptions: {
      output: {
        manualChunks: {
          three: ['three'],
          vue: ['vue', 'vue-router']
        }
      }
    }
  },

  assetsInclude: [
    '**/*.glb',
    '**/*.gltf',
    '**/*.hdr',
    '**/*.fbx',
    '**/*.obj',
    '**/*.mp4',
    '**/*.webm'
  ]
})

