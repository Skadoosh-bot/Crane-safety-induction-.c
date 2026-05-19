import { defineConfig } from 'vite'
import react from '@vitejs/plugin-react'
import { VitePWA } from 'vite-plugin-pwa'

export default defineConfig({
  plugins: [
    react(),
    VitePWA({
      registerType: 'autoUpdate',
      workbox: {
        globPatterns: ['**/*.{js,css,html,ico,png,svg}'],
        runtimeCaching: [
          {
            urlPattern: /^https:\/\/.*\.supabase\.co\/.*/i,
            handler: 'NetworkFirst',
            options: { cacheName: 'supabase-cache', expiration: { maxEntries: 50, maxAgeSeconds: 86400 } }
          },
          {
            urlPattern: /\.(mp4|webm|jpg|jpeg|png|gif|svg)$/i,
            handler: 'CacheFirst',
            options: { cacheName: 'media-cache', expiration: { maxEntries: 100, maxAgeSeconds: 604800 } }
          }
        ]
      },
      manifest: {
        name: 'SafeLearn',
        short_name: 'SafeLearn',
        description: 'Safety Training Platform',
        theme_color: '#4f7cff',
        background_color: '#0a0c0f',
        display: 'standalone',
        icons: [
          { src: '/icon-192.png', sizes: '192x192', type: 'image/png' },
          { src: '/icon-512.png', sizes: '512x512', type: 'image/png' }
        ]
      }
    })
  ]
})
