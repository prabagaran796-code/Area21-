import tailwindcss from '@tailwindcss/vite';
import react from '@vitejs/plugin-react';
import fs from 'fs';
import path from 'path';
import { defineConfig } from 'vite';
import { VitePWA } from 'vite-plugin-pwa';

export default defineConfig(() => {
  const root = __dirname;

  return {
    plugins: [
      react(),
      tailwindcss(),
      VitePWA({
        registerType: 'autoUpdate',
        includeAssets: [
          'favicon.ico',
          'apple-touch-icon.png',
          'icon.svg',
          'pwa-192x192.png',
          'pwa-512x512.png',
          'pwa-maskable-512x512.png',
        ],
        manifest: {
          id: '/',
          name: 'AREA 21 — Fine Sri Lankan & Grill Dining',
          short_name: 'AREA 21',
          description:
            'AREA 21 luxury dining, table booking, snacks, and take away ordering in Tamil, Sinhala, and English.',
          theme_color: '#000000',
          background_color: '#000000',
          display: 'standalone',
          orientation: 'portrait',
          start_url: '/',
          scope: '/',
          icons: [
            {
              src: '/pwa-192x192.png',
              sizes: '192x192',
              type: 'image/png',
              purpose: 'any',
            },
            {
              src: '/pwa-512x512.png',
              sizes: '512x512',
              type: 'image/png',
              purpose: 'any',
            },
            {
              src: '/pwa-maskable-512x512.png',
              sizes: '512x512',
              type: 'image/png',
              purpose: 'maskable',
            },
          ],
        },
        workbox: {
          maximumFileSizeToCacheInBytes: 5 * 1024 * 1024,
          globPatterns: ['**/*.{js,css,html,ico,png,svg,woff,woff2}'],
          navigateFallback: '/index.html',
          navigateFallbackDenylist: [/^\/api\//],
          runtimeCaching: [
            {
              urlPattern: /^https:\/\/fonts\.googleapis\.com\/.*/i,
              handler: 'CacheFirst',
              options: {
                cacheName: 'google-fonts-cache',
                expiration: {
                  maxEntries: 10,
                  maxAgeSeconds: 60 * 60 * 24 * 365,
                },
                cacheableResponse: {
                  statuses: [0, 200],
                },
              },
            },
            {
              urlPattern: /^https:\/\/fonts\.gstatic\.com\/.*/i,
              handler: 'CacheFirst',
              options: {
                cacheName: 'gstatic-fonts-cache',
                expiration: {
                  maxEntries: 10,
                  maxAgeSeconds: 60 * 60 * 24 * 365,
                },
                cacheableResponse: {
                  statuses: [0, 200],
                },
              },
            },
          ],
        },
        devOptions: {
          enabled: true,
          type: 'module',
        },
      }),
      // Copies src/assets into dist/ so root-relative URLs like
      // "/src/assets/images/..." (e.g. generate_image output) still resolve
      // in production builds. Do not remove.
      {
        name: 'copy-unbundled-src-assets',
        apply: 'build',
        closeBundle(error?: Error): void {
          if (error) return;
          const distDir = path.resolve(root, 'dist');
          const srcAssets = path.resolve(root, 'src/assets');
          const distAssets = path.resolve(distDir, 'src/assets');
          if (fs.existsSync(distDir) && fs.existsSync(srcAssets)) {
            fs.cpSync(srcAssets, distAssets, { recursive: true, force: true });
          }
        },
      },
    ],
    resolve: {
      alias: [
        // Root-level modules are imported from root-level components using
        // parent-relative paths in existing source files. Resolve those
        // legacy specifiers to the actual repository-root files.
        { find: '../types', replacement: path.resolve(root, 'types.ts') },
        { find: '../i18n', replacement: path.resolve(root, 'i18n.ts') },
        { find: '../initialData', replacement: path.resolve(root, 'initialData.ts') },
        { find: '../data/initialData', replacement: path.resolve(root, 'initialData.ts') },
        { find: '../sound', replacement: path.resolve(root, 'sound.ts') },
        { find: '../firebase', replacement: path.resolve(root, 'firebase.ts') },
        { find: '../firestoreService', replacement: path.resolve(root, 'firestoreService.ts') },
        { find: '../firebase-applet-config.json', replacement: path.resolve(root, 'firebase-applet-config.json') },
        { find: '../Header', replacement: path.resolve(root, 'Header.tsx') },
        { find: '../BottomNav', replacement: path.resolve(root, 'BottomNav.tsx') },
        { find: '../HomeTab', replacement: path.resolve(root, 'HomeTab.tsx') },
        { find: '../MenuTab', replacement: path.resolve(root, 'MenuTab.tsx') },
        { find: '../OrderModal', replacement: path.resolve(root, 'OrderModal.tsx') },
        { find: '../OrdersTab', replacement: path.resolve(root, 'OrdersTab.tsx') },
        { find: '../CommentsTab', replacement: path.resolve(root, 'CommentsTab.tsx') },
        { find: '../TablesTab', replacement: path.resolve(root, 'TablesTab.tsx') },
        { find: '../AdminModals', replacement: path.resolve(root, 'AdminModals.tsx') },
        { find: '../hooks/usePWAInstall', replacement: path.resolve(root, 'usePWAInstall.ts') },
        { find: '@', replacement: root },
      ],
    },
    server: {
      // HMR is disabled in AI Studio via DISABLE_HMR env var.
      // Do not modify—file watching is disabled to prevent flickering during agent edits.
      hmr: process.env.DISABLE_HMR !== 'true',
      // Disable file watching when DISABLE_HMR is true to save CPU during agent edits.
      watch: process.env.DISABLE_HMR === 'true' ? null : {},
    },
  };
});
