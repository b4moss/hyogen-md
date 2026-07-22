import path from 'node:path'
import { fileURLToPath } from 'node:url'
import inject from '@rollup/plugin-inject'

const rootDir = path.dirname(fileURLToPath(import.meta.url))
const appSrc = path.resolve(rootDir, '../app/src')

export default defineNuxtConfig({
  modules: ['@nuxt/content'],
  content: {
    // Enable Shiki for fenced blocks (ts / js / markdown / …).
    // mdc stays off — we only need highlight, not MDC components in content.
    highlight: {
      theme: {
        default: 'github-light',
        dark: 'github-dark',
      },
      langs: [
        'ts',
        'typescript',
        'js',
        'javascript',
        'markdown',
        'md',
        'bash',
        'shell',
        'json',
        'yaml',
        'html',
      ],
    },
    markdown: {
      // Keep MDC off: hyogen docs use literal `{{ }}` everywhere, which
      // conflicts with MDC mustache bindings. Embed examples via
      // ```hg-example` fences handled by ProsePre instead.
      mdc: false,
    },
  },
  devtools: { enabled: true },
  compatibilityDate: '2024-04-03',
  css: ['~/assets/css/main.css', '~/assets/css/playground.css'],
  routeRules: {
    '/playground': { ssr: false },
  },
  app: {
    head: {
      title: 'hyogen.md',
      meta: [
        { name: 'viewport', content: 'width=device-width, initial-scale=1' },
        { name: 'description', content: 'Documentation for @b4moss/hyogen-md' },
      ],
      script: [
        {
          key: 'theme-init',
          type: 'text/javascript',
          innerHTML: `(function(){try{var p=localStorage.getItem('hyogen-md-theme')||'system';var d=p==='dark'||(p==='system'&&window.matchMedia('(prefers-color-scheme: dark)').matches);document.documentElement.dataset.theme=d?'dark':'light';}catch(e){}})();`,
        },
      ],
    },
  },
  nitro: {
    preset: 'static',
  },
  vite: {
    // Shared aliases for both client and SSR. Do NOT shim node:fs here —
    // browser shims break Vite SSR deps such as node-fetch-native
    // (`import { promises } from 'node:fs'` → promises is undefined).
    resolve: {
      alias: {
        '@b4moss/hyogen-md/client': path.join(appSrc, 'client.ts'),
        '@b4moss/hyogen-md': path.join(appSrc, 'index.ts'),
      },
    },
    define: {
      global: 'globalThis',
    },
    optimizeDeps: {
      include: ['buffer', 'yaml', 'path-browserify'],
      esbuildOptions: {
        define: {
          global: 'globalThis',
        },
      },
    },
    server: {
      fs: {
        allow: [rootDir, appSrc],
      },
    },
    // Playground / browser-only: shim Node builtins that the client bundle
    // must not pull in. SSR keeps real node:fs / node:path.
    $client: {
      plugins: [
        inject({
          Buffer: ['buffer', 'Buffer'],
        }),
      ],
      resolve: {
        alias: {
          'node:path': 'path-browserify',
          'node:fs/promises': path.join(appSrc, 'shims/fs-promises-browser.ts'),
          'node:fs': path.join(appSrc, 'shims/fs-browser.ts'),
          buffer: path.resolve(rootDir, 'node_modules/buffer/index.js'),
        },
      },
    },
  },
})
