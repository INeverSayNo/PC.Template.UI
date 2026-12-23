import { resolve } from 'path'
import { loadEnv } from 'vite'
import type { UserConfig, ConfigEnv, PluginOption } from 'vite'
import Vue from '@vitejs/plugin-vue'
import VueJsx from '@vitejs/plugin-vue-jsx'
import UnoCSS from 'unocss/vite'
import theme from './src/config/theme.ts'
import { designPlugin } from './build/theme/plugin.mjs'
import { visualizer } from 'rollup-plugin-visualizer'

const root = process.cwd()

function pathResolve(dir: string) {
  return resolve(root, '.', dir)
}

export default ({ mode, command }: ConfigEnv): UserConfig => {
  const env = loadEnv(mode, root)
  return {
    base: env.VITE_BASE_PATH,
    plugins: [
      Vue(),
      VueJsx(),
      designPlugin(theme),
      UnoCSS()
      // ...(command === 'build'
      //   ? [
      //       visualizer({
      //         open: true,
      //         gzipSize: true,
      //         brotliSize: true,
      //         filename: 'stats.html'
      //       }) as PluginOption
      //     ]
      //   : [])
    ],

    resolve: {
      alias: [
        {
          find: /@\//,
          replacement: `${pathResolve('src')}/`
        }
      ]
    },
    build: {
      target: 'esnext',
      outDir: env.VITE_OUT_DIR || 'dist',
      sourcemap: env.VITE_SOURCEMAP === 'true',
      cssCodeSplit: !(env.VITE_USE_CSS_SPLIT === 'false'),
      cssTarget: ['chrome31'],
      rolldownOptions: {
        output: {
          codeSplitting: {
            groups: [
              {
                name: 'zrender',
                test: /node_modules[\\/]zrender[\\/]/
              },
              {
                name: 'crypto',
                test: /node_modules[\\/](elliptic|crypto-js)[\\/]/
              },
              {
                name: 'http',
                test: /node_modules[\\/](axios|@dczy[\\/]tie-tools)[\\/]/
              }
            ]
          }
        }
      }
    },
    server: {
      port: 8001,
      proxy: {
        '/api': {
          target: 'http://127.0.0.1:8000',
          changeOrigin: true,
          rewrite: (path) => path.replace(/^\/api/, '')
        }
      },
      hmr: {
        overlay: false
      },
      host: '0.0.0.0'
    }
  }
}
