import { defineConfig, presetUno } from 'unocss'
import transformerVariantGroup from '@unocss/transformer-variant-group'

export default defineConfig({
  theme: {
    colors: {
      primary: 'var(--dczy-color-primary)',
      structure: 'var(--dczy-color-structure)',
      surface: 'var(--dczy-color-surface)',
      canvas: 'var(--dczy-color-canvas)',
      success: 'var(--dczy-success)',
      warning: 'var(--dczy-warning)',
      error: 'var(--dczy-error)',
      info: 'var(--dczy-info)'
    }
  },
  rules: [
    [/^fs-(\d+)$/, ([, size]) => ({ 'font-size': size + 'px' })],
    [
      /^type-(display|h[1-4]|body|body-sm|body-lg|caption|label)$/,
      ([, role]) => ({
        'font-size': 'var(--dczy-fs-' + role + ')',
        'line-height': 'var(--dczy-lh-' + role + ')'
      })
    ]
  ],
  shortcuts: {
    'header-action':
      'h-full flex cursor-pointer items-center px-12px pt-1px transition-colors duration-200 hover:bg-[var(--top-header-hover-color)]'
  },
  presets: [presetUno({ dark: 'class', attributify: false })],
  transformers: [transformerVariantGroup()]
})
