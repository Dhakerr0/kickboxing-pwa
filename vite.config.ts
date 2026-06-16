import { defineConfig } from 'vite';
import react from '@vitejs/plugin-react';
import { VitePWA } from 'vite-plugin-pwa';

export default defineConfig({
  base: './',
  plugins: [
    react(),
    VitePWA({
      registerType: 'autoUpdate',
      injectRegister: null,
      includeAssets: ['favicon.svg', 'robots.txt', 'icon-192.svg', 'icon-512.svg'],
      manifest: {
        name: 'Pro Kickboxing Home Training',
        short_name: 'Kickboxing PWA',
        description: 'Professional kickboxing home training with adaptive workouts, analytics, and offline support.',
        theme_color: '#0B0B0B',
        background_color: '#0B0B0B',
        display: 'standalone',
        orientation: 'portrait',
        categories: ['fitness', 'sports', 'health'],
        shortcuts: [
          {
            name: 'Quick Start Workout',
            short_name: 'Quick Start',
            description: 'Generate a workout and begin training instantly.',
            url: '/generator'
          },
          {
            name: 'Continue Training',
            short_name: 'Continue',
            description: 'Resume your active workout session.',
            url: '/active'
          }
        ],
        icons: [
          {
            src: 'icon-192.svg',
            sizes: '192x192',
            type: 'image/svg+xml',
            purpose: 'any maskable'
          },
          {
            src: 'icon-512.svg',
            sizes: '512x512',
            type: 'image/svg+xml',
            purpose: 'any maskable'
          }
        ]
      },
      workbox: {
        navigateFallback: '/index.html',
        globPatterns: ['**/*.{js,css,html,svg,png,json}'],
        runtimeCaching: [
          {
            urlPattern: /^https:\/\/.*/,
            handler: 'NetworkFirst',
            options: {
              cacheName: 'offline-resources',
              expiration: {
                maxEntries: 50,
                maxAgeSeconds: 60 * 60 * 24 * 30
              }
            }
          }
        ]
      }
    })
  ],
  server: {
    port: 4173
  }
});
