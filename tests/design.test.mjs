// @vitest-environment node
import { describe, expect, it } from 'vitest'
import { readFileSync } from 'node:fs'
import postcss from 'postcss'
import less from 'less'
import { fileURLToPath } from 'node:url'
import { createPalette, paletteCss, paletteWarnings } from '../build/theme/palette.mjs'
import { inspect } from '../scripts/design-check/inspect.mjs'

const theme = { primaryA: '#3C4175', primaryB: '#414EE0' }
const base = createPalette(theme)
describe('项目主题', () => {
  it('固定样式变量与基线快照一致', () => {
    const fixed = postcss.parse(
      readFileSync(new URL('../src/styles/tokens/fixed.css', import.meta.url), 'utf8')
    )
    const tokens = new Map()
    fixed.walkDecls((decl) => {
      expect(decl.parent.selector).toBe(':root')
      expect(decl.prop).toMatch(/^--dczy-/)
      expect(tokens.has(decl.prop), decl.prop).toBe(false)
      tokens.set(decl.prop, decl.value.replace(/\s+/g, ' ').trim())
    })
    expect(Object.fromEntries(tokens)).toMatchInlineSnapshot(`
      {
        "--dczy-aux-cyan": "#10b5b0",
        "--dczy-aux-orange": "#f0883e",
        "--dczy-aux-pink": "#e8618c",
        "--dczy-aux-violet": "#7b61ff",
        "--dczy-elev-1": "0 1px 2px rgba(60, 64, 67, 0.06)",
        "--dczy-elev-2": "0 2px 8px rgba(26, 29, 46, 0.06), 0 1px 2px rgba(26, 29, 46, 0.04)",
        "--dczy-elev-3": "0 12px 32px rgba(26, 29, 46, 0.1), 0 2px 6px rgba(26, 29, 46, 0.05)",
        "--dczy-error": "#e5484d",
        "--dczy-error-bg": "#fdecec",
        "--dczy-error-text": "#b33236",
        "--dczy-font-mono": "'JetBrains Mono', 'Cascadia Mono', 'SF Mono', Consolas, 'Courier New', monospace",
        "--dczy-font-sans": "'PingFang SC', 'Microsoft YaHei', 'Noto Sans SC', 'Segoe UI', system-ui, -apple-system, sans-serif",
        "--dczy-fs-body": "14px",
        "--dczy-fs-body-lg": "16px",
        "--dczy-fs-body-sm": "13px",
        "--dczy-fs-button-lg": "15px",
        "--dczy-fs-caption": "12px",
        "--dczy-fs-display": "36px",
        "--dczy-fs-h1": "28px",
        "--dczy-fs-h2": "20px",
        "--dczy-fs-h3": "16px",
        "--dczy-fs-h4": "14px",
        "--dczy-fs-label": "12px",
        "--dczy-info": "#2e7ce4",
        "--dczy-info-bg": "#e8f1fd",
        "--dczy-info-text": "#1f5bb0",
        "--dczy-lh-body": "22px",
        "--dczy-lh-body-lg": "26px",
        "--dczy-lh-body-sm": "20px",
        "--dczy-lh-caption": "18px",
        "--dczy-lh-display": "44px",
        "--dczy-lh-h1": "36px",
        "--dczy-lh-h2": "28px",
        "--dczy-lh-h3": "24px",
        "--dczy-lh-h4": "22px",
        "--dczy-lh-label": "16px",
        "--dczy-n0": "#ffffff",
        "--dczy-n100": "#f0f1f7",
        "--dczy-n200": "#e5e7f0",
        "--dczy-n300": "#d5d8e4",
        "--dczy-n400": "#b4b9cb",
        "--dczy-n50": "#f7f8fc",
        "--dczy-n500": "#8e94ab",
        "--dczy-n600": "#6b7190",
        "--dczy-n700": "#4e5470",
        "--dczy-n800": "#3a3f57",
        "--dczy-n900": "#262a3d",
        "--dczy-overlay": "rgb(26 29 46 / 45%)",
        "--dczy-radius-2xl": "16px",
        "--dczy-radius-lg": "8px",
        "--dczy-radius-md": "6px",
        "--dczy-radius-pill": "999px",
        "--dczy-radius-sm": "4px",
        "--dczy-radius-xl": "12px",
        "--dczy-radius-xs": "2px",
        "--dczy-space-0": "0px",
        "--dczy-space-1": "2px",
        "--dczy-space-10": "40px",
        "--dczy-space-11": "48px",
        "--dczy-space-12": "64px",
        "--dczy-space-2": "4px",
        "--dczy-space-3": "6px",
        "--dczy-space-4": "8px",
        "--dczy-space-5": "12px",
        "--dczy-space-6": "16px",
        "--dczy-space-7": "20px",
        "--dczy-space-8": "24px",
        "--dczy-space-9": "32px",
        "--dczy-success": "#12a66a",
        "--dczy-success-bg": "#e6f7f0",
        "--dczy-success-text": "#0b7f52",
        "--dczy-text-inverse": "#ffffff",
        "--dczy-text-primary": "#1a1d2e",
        "--dczy-text-secondary": "#5b6180",
        "--dczy-text-tertiary": "#8d93a9",
        "--dczy-warning": "#e8951a",
        "--dczy-warning-bg": "#fef4e3",
        "--dczy-warning-text": "#9a6106",
      }
    `)
  })

  it('默认双主色生成的二十档色值与基线快照一致', () => {
    expect(Object.keys(base)).toHaveLength(20)
    expect(base).toMatchInlineSnapshot(`
      {
        "A100": "#E6E8F5",
        "A200": "#C9CDE8",
        "A300": "#A6ABD6",
        "A400": "#7F86BF",
        "A50": "#F3F4FA",
        "A500": "#5F66A2",
        "A600": "#4A5088",
        "A700": "#3C4175",
        "A800": "#2E3359",
        "A900": "#1F2340",
        "B100": "#DDE0FD",
        "B200": "#BFC3FA",
        "B300": "#9BA1F4",
        "B400": "#737CEC",
        "B50": "#EEF0FE",
        "B500": "#414EE0",
        "B600": "#303CC4",
        "B700": "#262FA0",
        "B800": "#1F2780",
        "B900": "#1A2063",
      }
    `)
    expect(paletteWarnings(base)).toEqual([])
  })
  it.each([
    ['A', 'A700', '#164B35'],
    ['B', 'B500', '#00875A']
  ])('只调整 %s 组', (group, anchor, value) => {
    const config = { ...theme, ['primary' + group]: value }
    const result = createPalette(config)
    expect(result[anchor]).toBe(value)
    expect(paletteCss(result)).toBe(paletteCss(createPalette(config)))
    for (const key of Object.keys(base)) {
      if (key.startsWith(group)) expect(result[key]).not.toBe(base[key])
      else expect(result[key]).toBe(base[key])
      expect(result[key]).toMatch(/^#[0-9A-F]{6}$/)
    }
  })
  it('覆盖比自动生成优先，删除覆盖后恢复派生值', () => {
    const config = { primaryA: '#164B35', primaryB: '#00875A', overrides: { B600: '#006944' } }
    expect(createPalette(config).B600).toBe('#006944')
    expect(createPalette({ ...config, primaryB: '#884488' }).B600).toBe('#006944')
    expect(createPalette({ ...config, overrides: {} }).B600).toBe('#00704A')
    expect(paletteCss(createPalette(config))).toContain('--dczy-primary-rgb:0,135,90')
  })
  it.each([
    { primaryA: 'red' },
    { primaryB: '#abcd' },
    { overrides: { A700: '#123456' } },
    { overrides: { B333: '#123456' } },
    { overrides: { B600: 'invalid' } },
    { overrides: null },
    { spacing: 30 }
  ])('拒绝错误配置 %j', (bad) => {
    expect(() => createPalette({ ...theme, ...bad })).toThrow(/theme\.ts/)
  })
  it('给出低对比度警告，保留原值', () => {
    const palette = createPalette({ ...theme, primaryB: '#FFFFFF' })
    expect(palette.B500).toBe('#FFFFFF')
    expect(paletteWarnings(palette).join()).toContain('B500')
  })
})

describe('开发和构建使用相同规则', () => {
  it.each([
    ['vue', '<template><div class="hover:bg-[#414ee0]"/></template>'],
    ['vue', '<template><div :class="{ \'c-#fff\': ok }" /></template>'],
    ['vue', '<template><div style="background: #123456"/></template>'],
    ['vue', "<template><button :style=\"{color: ok ? '#fff' : 'var(--dczy-error)'}\"/></template>"],
    [
      'vue',
      '<template><i /></template><style scoped lang="less">.a { &:hover {color: rgb(1 2 3);} }</style>'
    ],
    ['ts', 'const titleStyle = { color: "#abcd" }'],
    ['ts', 'const title: CSSProperties = { backgroundColor: "#abcd" }'],
    ['ts', 'el.setAttribute("style","color: #abc")'],
    ['vue', `<template><i v-bind="{style:{backgroundColor:'#123'}}"/></template>`],
    ['vue', '<template><div class="hover:bg-blue-500/80" /></template>'],
    ['vue', '<template><div class="bg-[tomato]" /></template>'],
    ['css', '.a { border: 1px solid tomato }'],
    ['html', '<style>body { background:#145ca8 }</style>'],
    ['tsx', 'const item = <b style={{color:"#ff4500",backgroundColor:"rgba(1,2,3,.3)"}} />'],
    ['css', '.chart { --series: #147dff; background: linear-gradient(red, hsl(240 50% 50%)); }'],
    ['vue', '<template><i :style="{ color: row.color }" :fill="iconColor" /></template>']
  ])('允许 %s 中的业务配色 %s', (ext, code) => {
    expect(inspect('src/views/Page.' + ext, code)).toEqual([])
  })
  it.each([
    ['tsx', 'const el = <div style={{borderRadius:7}} />', 'radius'],
    ['tsx', 'const el = <div class="rounded-[7px]" />', 'radius'],
    ['tsx', 'const el = <p class={["fs-17"]} />', 'font'],
    ['css', '.a { font-size: 17px }', 'font'],
    ['less', '.a {color: var(--dczy-color-primary) !important}', 'important'],
    ['css', ':root {--el-color-primary: var(--other)}', 'variable'],
    ['css', '.a{--dczy-color-primary:red}', 'variable'],
    ['vue', '<template><i class="bg-[#414ee0] rounded-[7px]" /></template>', 'radius']
  ])('拦截 %s 中的 %s', (ext, code, rule) => {
    expect(inspect('src/views/Page.' + ext, code)).toEqual(
      expect.arrayContaining([expect.objectContaining({ rule, severity: 'error' })])
    )
  })
  it('保留源文件位置，间距问题仅提示', () => {
    const issues = inspect(
      'src/page.vue',
      '<template><i /></template>\n<style>\n.item {\n  gap: 13px;\n  font-size: 17px;\n}\n</style>'
    )
    expect(issues[0]).toMatchObject({ line: 4, column: 3, severity: 'warning' })
    expect(issues[1]).toMatchObject({ line: 5, column: 3, severity: 'error' })
  })
  it('合法语义类、注释、图标片段、业务字符串和标准尺寸不误报', () => {
    expect(
      inspect(
        'src/good.vue',
        '<template><p class="c-primary fs-14 bg-[var(--dczy-n0)]">#abc</p></template><script setup>const text="#fff"</script><style>/* #333 */ .x {color:var(--dczy-text-primary); background:url(icon.svg#abc); border-radius:4px;}</style>'
      )
    ).toEqual([])
    expect(inspect('src/view.ts', 'const record={color:"#fff", title:"text-17px"}')).toEqual([])
    expect(
      inspect(
        'src/styles/adapters/tie-pc.less',
        '.d-layout{--el-bg-color:var(--dczy-color-surface)}'
      )
    ).toEqual([])
  })
  it('不静默跳过解析失败的文件', () => {
    expect(inspect('src/view.ts', 'const =')[0]).toMatchObject({ rule: 'parse', severity: 'error' })
  })
})

describe('组件适配的作用范围', () => {
  const filename = fileURLToPath(new URL('../src/styles/index.less', import.meta.url))
  const stylesheet = less
    .render(readFileSync(filename, 'utf8'), { filename })
    .then(({ css }) => postcss.parse(css))

  it('全局 Element Plus 变量仅允许配色和字体族，组件样式需要显式启用', async () => {
    const css = await stylesheet
    const globals = new Map()
    css.walkRules((rule) => {
      for (const selector of rule.selectors) {
        if (selector.includes('.el-') || selector.includes('.d-layout')) {
          expect(selector, '组件选择器需限定到 dczy-* 类').toMatch(/\.dczy-/)
        }
      }
      if (rule.selector === 'html:root' || rule.selector === ':root') {
        rule.walkDecls(/^--el-/, (decl) => {
          expect(decl.prop).toMatch(/color|^--el-font-family$/)
          globals.set(decl.prop, decl.value)
        })
      }
    })
    expect(globals.get('--el-color-primary')).toBe('var(--dczy-color-primary)')
  })

  it('弹窗及消息框的宽度由调用方和组件库决定', async () => {
    const css = await stylesheet
    css.walkDecls((decl) => {
      expect(decl.prop).not.toMatch(/^--el-(?:dialog|message-?box)-(?:min-|max-)?width$/)
      if (/\.el-(?:dialog|message-box|overlay)\b/.test(decl.parent.selector || '')) {
        expect(decl.prop).not.toMatch(/^(?:min-|max-)?(?:width|inline-size)$/)
      }
    })
  })
})
