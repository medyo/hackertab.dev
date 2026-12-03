import { sentryVitePlugin } from '@sentry/vite-plugin'
import tailwindcss from '@tailwindcss/vite'
import react from '@vitejs/plugin-react'
import fs from 'fs'
import path from 'path'
import { defineConfig, loadEnv } from 'vite'
import { ViteEjsPlugin } from 'vite-plugin-ejs'
import svgrPlugin from 'vite-plugin-svgr'
import viteTsconfigPaths from 'vite-tsconfig-paths'

export default defineConfig(({ mode }) => {
  const env = loadEnv(mode, process.cwd(), '')
  const isDev = mode === 'development'
  const buildTarget = env.VITE_BUILD_TARGET || 'web'
  const buildPlatform = env.VITE_BUILD_PLATFORM
  const manifestPath = path.resolve(__dirname, 'public', 'base.manifest.json')
  const manifest = JSON.parse(fs.readFileSync(manifestPath, 'utf-8'))
  const appVersion = manifest.version || '0.0.0'
  if (!env.VITE_API_URL) {
    throw new Error('VITE_API_URL is not defined, create an .env file with this variable')
  }

  if (buildTarget == 'extension' && !buildPlatform) {
    throw new Error(
      'VITE_BUILD_PLATFORM is not defined, create an .env file with this variable with either "firefox" or "chrome"'
    )
  }

  const outputTarget = buildTarget === 'web' ? 'web' : buildPlatform
  const outDir = path.resolve(__dirname, 'dist', outputTarget)

  return {
    plugins: [
      ViteEjsPlugin((viteConfig) => {
        return {
          isWebBuild: viteConfig.env.VITE_BUILD_TARGET === 'web',
        }
      }),
      tailwindcss(),
      react(),
      viteTsconfigPaths(),
      svgrPlugin(),
      sentryVitePlugin({
        org: 'hackertabdev',
        project: 'hackertab',
        authToken: env.SENTRY_AUTH_TOKEN,
        disable: isDev,
        release: {
          name: `${appVersion}-${buildTarget == 'extension' ? buildPlatform : buildTarget}`,
        },
        sourcemaps: !isDev
          ? {
              filesToDeleteAfterUpload: [`./dist/${outputTarget}/assets/*.map`],
            }
          : false,
      }),
    ],
    define: {
      'process.env': {},
    },
    build: {
      outDir,
      sourcemap: true,
      emptyOutDir: true,
      rollupOptions: {
        output: {
          entryFileNames: `assets/[name]-[hash].js`,
          chunkFileNames: `assets/[name]-[hash].js`,
          assetFileNames: `assets/[name]-[hash].[ext]`,
        },
      },
    },
    server: {
      open: true,
      sourcemap: false,
      proxy: {
        '/api': {
          target: env.VITE_API_URL,
          changeOrigin: true,
          secure: false,
          rewrite: (path) => path.replace(/^\/api/, ''),
        },
      },
    },
    resolve: {
      alias: {
        src: path.resolve(__dirname, './src'),
      },
    },
  }
})
