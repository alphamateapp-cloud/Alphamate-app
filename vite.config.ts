import tailwindcss from '@tailwindcss/vite';
import react from '@vitejs/plugin-react';
import fs from 'fs';
import path from 'path';
import {defineConfig, type Plugin} from 'vite';
import {VitePWA} from 'vite-plugin-pwa';

const packageJson = JSON.parse(
  fs.readFileSync(path.resolve(import.meta.dirname, 'package.json'), 'utf8')
);
const APP_VERSION: string = String(packageJson.version || '1.5.5');
const APP_VERSION_CODE = (() => {
  try {
    const gradle = fs.readFileSync(
      path.resolve(import.meta.dirname, 'android/app/build.gradle'),
      'utf8'
    );
    const match = gradle.match(/versionCode\s+(\d+)/);
    if (match) return Number(match[1]);
  } catch {
    // Fallback if android directory is absent
  }
  return 20;
})();

function emitVersionManifestPlugin(): Plugin {
  const payload = JSON.stringify(
    {
      version: APP_VERSION,
      buildNumber: APP_VERSION_CODE,
      androidPackageId: 'com.alphamate.liveparty',
      playStoreUrl: 'https://play.google.com/store/apps/details?id=com.alphamate.liveparty',
      releasedAt: new Date().toISOString(),
    },
    null,
    2
  );
  return {
    name: 'alphamate-emit-version-manifest',
    configureServer(server) {
      server.middlewares.use((req, res, next) => {
        if (req.url && req.url.split('?')[0] === '/version.json') {
          res.setHeader('Content-Type', 'application/json; charset=utf-8');
          res.setHeader('Cache-Control', 'no-cache, no-store, must-revalidate');
          res.end(payload);
          return;
        }
        next();
      });
    },
    generateBundle() {
      this.emitFile({
        type: 'asset',
        fileName: 'version.json',
        source: payload,
      });
    },
  };
}

/**
 * Vite 8 throws SendBeforeConnectError if import.meta.hot.send() is invoked before
 * the HMR WebSocket opens. vite-plugin-pwa@2.0.0 calls import.meta.hot.send()
 * synchronously inside registerDevSW() on page load, so defer it until vite:ws:connect.
 */
function pwaDevHmrSafeGuard(): Plugin {
  return {
    name: 'alphamate-pwa-dev-hmr-guard',
    apply: 'serve',
    enforce: 'post',
    transform(code, id) {
      if (!id.includes('pwa-entry-point-loaded')) return null;
      const target = "import.meta.hot.send('vite-pwa-plugin:dev-ready');";
      if (!code.includes(target)) return null;
      const patched =
        `let __pwaWsConnected = false;\n` +
        `if (import.meta.hot) {\n` +
        `  import.meta.hot.on('vite:ws:connect', () => { __pwaWsConnected = true; });\n` +
        `}\n` +
        code.replace(
          target,
          `if (import.meta.hot) {
            const sendReady = () => {
              try {
                import.meta.hot.send('vite-pwa-plugin:dev-ready');
              } catch {
                // Ignore if HMR socket is unavailable
              }
            };
            if (__pwaWsConnected) {
              sendReady();
            } else {
              import.meta.hot.on('vite:ws:connect', sendReady);
            }
          }`
        );
      return {code: patched, map: null};
    },
  };
}

export default defineConfig(() => {
  return {
    define: {
      __APP_VERSION__: JSON.stringify(APP_VERSION),
      __APP_VERSION_CODE__: JSON.stringify(APP_VERSION_CODE),
    },
    plugins: [
      react(),
      tailwindcss(),
      emitVersionManifestPlugin(),
      pwaDevHmrSafeGuard(),
      VitePWA({
        registerType: 'autoUpdate',
        injectRegister: false,
        includeAssets: [
          'pwa-192x192.png',
          'pwa-512x512.png',
          'pwa-maskable-512x512.png',
          'apple-touch-icon.png',
          'alpha-mate-logo-emblem.webp',
          'alpha-mate-logo-full.webp',
        ],
        manifest: {
          id: '/',
          name: 'Alpha Mate — Live • Party • Social',
          short_name: 'Alpha Mate',
          description:
            'Premium social entertainment platform featuring live streaming, PK battles, audio party rooms, 1-on-1 chat, and VIP honors.',
          theme_color: '#09070F',
          background_color: '#09070F',
          display: 'standalone',
          orientation: 'portrait',
          start_url: '/',
          scope: '/',
          categories: ['social', 'entertainment'],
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
          cleanupOutdatedCaches: true,
          clientsClaim: true,
          skipWaiting: true,
          maximumFileSizeToCacheInBytes: 6 * 1024 * 1024,
          globPatterns: ['**/*.{html,ico,svg,woff,woff2}', 'assets/index-*.{js,css}', 'assets/vendor-react-*.js', 'assets/vendor-firebase-*.js'],
          globIgnores: [
            '**/assets/aistudio/**',
            '**/uploads/gifts/**',
            '**/app-icon.png',
            '**/AgoraRTC*',
            '**/vendor-agora*',
            '**/AdminDashboard*',
          ],
          navigateFallback: '/index.html',
          navigateFallbackDenylist: [/^\/api\//, /^\/ws/, /^\/__/, /^\/uploads\/gifts\//, /^\/assets\//],
          runtimeCaching: [
            // Never cache real-time voice/video tokens, auth OTPs, uploads, live rooms API, or app version manifests
            {
              urlPattern: ({url}) =>
                url.pathname === '/version.json' ||
                url.pathname === '/api/app/version' ||
                /^\/api\/(agora|sfu|webrtc|auth|account|reels\/upload|realtime|admin|gemini)/.test(url.pathname),
              handler: 'NetworkOnly',
            },
            // Cacheable public catalog/music API endpoints (StaleWhileRevalidate)
            {
              urlPattern: ({url}) => /^\/api\/music\/(search|trending)/.test(url.pathname),
              handler: 'StaleWhileRevalidate',
              options: {
                cacheName: 'alphamate-music-api-v1',
                expiration: {
                  maxEntries: 60,
                  maxAgeSeconds: 60 * 10, // 10 minutes
                },
                cacheableResponse: {
                  statuses: [0, 200],
                },
              },
            },
            // Hashed lazy-loaded JS/CSS route & vendor chunks (cached on first visit)
            {
              urlPattern: ({url, request}) =>
                url.origin === self.location.origin &&
                url.pathname.startsWith('/assets/') &&
                (request.destination === 'script' || request.destination === 'style'),
              handler: 'CacheFirst',
              options: {
                cacheName: 'alphamate-lazy-chunks-v1',
                expiration: {
                  maxEntries: 120,
                  maxAgeSeconds: 60 * 60 * 24 * 30, // 30 days
                },
                cacheableResponse: {
                  statuses: [0, 200],
                },
              },
            },
            // Service Worker cached user profile snippets (served instantly offline and on cold boot)
            {
              urlPattern: ({url}) => url.pathname.startsWith('/__sw_cache__/profile-snippets/'),
              handler: 'CacheFirst',
              options: {
                cacheName: 'alphamate-profile-snippets-v1',
                expiration: {
                  maxEntries: 250,
                  maxAgeSeconds: 60 * 60 * 24 * 7, // 7 days
                },
                cacheableResponse: {
                  statuses: [0, 200],
                },
              },
            },
            // User profile avatars & remote media thumbnails (images only; video streams are handled by reelVideoCache + Range)
            {
              urlPattern: ({url, request}) =>
                /^https:\/\/(lh[0-9]+\.googleusercontent\.com|firebasestorage\.googleapis\.com|storage\.googleapis\.com|images\.unsplash\.com|media\.alphamate\.app|.*\.r2\.dev)$/i.test(
                  url.origin
                ) &&
                (request.destination === 'image' || /\.(jpe?g|png|webp|gif|avif)(\?.*)?$/i.test(url.pathname)),
              handler: 'StaleWhileRevalidate',
              options: {
                cacheName: 'alphamate-profile-avatars-v1',
                expiration: {
                  maxEntries: 200,
                  maxAgeSeconds: 60 * 60 * 24 * 14, // 14 days
                },
                cacheableResponse: {
                  statuses: [0, 200],
                },
              },
            },
            // Core UI background, party room WebP themes & static image/font assets
            {
              urlPattern: ({url, request}) =>
                url.origin === self.location.origin &&
                (url.pathname.startsWith('/assets/backgrounds/') ||
                  url.pathname.startsWith('/assets/party-backgrounds/') ||
                  (url.pathname.startsWith('/assets/gifts/') && request.destination === 'image') ||
                  (!url.pathname.startsWith('/assets/aistudio/') &&
                    (request.destination === 'image' || request.destination === 'font'))),
              handler: 'CacheFirst',
              options: {
                cacheName: 'alphamate-ui-assets-v3',
                expiration: {
                  maxEntries: 140,
                  maxAgeSeconds: 60 * 60 * 24 * 30, // 30 days
                },
                cacheableResponse: {
                  statuses: [0, 200],
                },
              },
            },
            // Google Fonts stylesheets
            {
              urlPattern: /^https:\/\/fonts\.googleapis\.com\/.*/i,
              handler: 'CacheFirst',
              options: {
                cacheName: 'google-fonts-cache',
                expiration: {
                  maxEntries: 10,
                  maxAgeSeconds: 60 * 60 * 24 * 365, // 1 year
                },
                cacheableResponse: {
                  statuses: [0, 200],
                },
              },
            },
            // Google Fonts font files
            {
              urlPattern: /^https:\/\/fonts\.gstatic\.com\/.*/i,
              handler: 'CacheFirst',
              options: {
                cacheName: 'gstatic-fonts-cache',
                expiration: {
                  maxEntries: 10,
                  maxAgeSeconds: 60 * 60 * 24 * 365, // 1 year
                },
                cacheableResponse: {
                  statuses: [0, 200],
                },
              },
            },
          ],
        },
        devOptions: {
          // Avoid injecting @vite-plugin-pwa dev HMR client hooks when Vite HMR is disabled
          enabled: process.env.DISABLE_HMR !== 'true',
          type: 'module',
          navigateFallback: 'index.html',
        },
      }),
    ],
    resolve: {
      alias: {
        '@': path.resolve(import.meta.dirname, '.'),
      },
    },
    build: {
      target: 'es2020',
      cssCodeSplit: true,
      sourcemap: false,
      reportCompressedSize: false,
      chunkSizeWarningLimit: 1700,
      rolldownOptions: {
        onwarn(warning, defaultHandler) {
          // Third-party svgaplayerweb minified bundle uses eval internally for protobuf decoding
          if (
            warning.code === 'EVAL' &&
            String(warning.id || warning.message || '').includes('svgaplayerweb')
          ) {
            return;
          }
          defaultHandler(warning);
        },
        output: {
          codeSplitting: {
            groups: [
              { name: 'vendor-agora', test: /node_modules[\\/]agora-rtc-sdk-ng/ },
              { name: 'vendor-firebase', test: /node_modules[\\/](@?firebase)/ },
              {
                name: 'vendor-react',
                test: /node_modules[\\/](react-dom|react|scheduler)[\\/]/,
              },
              { name: 'vendor-icons', test: /node_modules[\\/]lucide-react/ },
              { name: 'vendor-motion', test: /node_modules[\\/](motion|framer-motion)/ },
              { name: 'vendor-i18n', test: /node_modules[\\/](i18next|react-i18next)/ },
              {
                name: 'vendor-svga',
                test: /node_modules[\\/](svgaplayerweb|pako|protobufjs)/,
              },
              { name: 'vendor-capacitor', test: /node_modules[\\/]@capacitor/ },
            ],
          },
        },
      },
    },
    server: {
      port: 3000,
      host: '0.0.0.0',
      allowedHosts: true as const,
      // HMR is disabled in AI Studio via DISABLE_HMR env var.
      // Do not modify—file watching is disabled to prevent flickering during agent edits.
      hmr: process.env.DISABLE_HMR !== 'true',
      // Disable file watching when DISABLE_HMR is true to save CPU during agent edits.
      watch: process.env.DISABLE_HMR === 'true' ? null : {},
    },
    preview: {
      port: 3000,
      host: '0.0.0.0',
      allowedHosts: true as const,
    },
  };
});
