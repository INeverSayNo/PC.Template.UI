import { readFileSync } from 'node:fs'
import postcss from 'postcss'

// 从固定规范取允许值，避免检查器与样式表各自维护档位。
const fixed = postcss.parse(
  readFileSync(new URL('../../src/styles/tokens/fixed.css', import.meta.url), 'utf8')
)
function scale(prefix) {
  const values = new Set()
  fixed.walkDecls(new RegExp('^--dczy-' + prefix + '-'), (d) => values.add(d.value))
  return values
}
const fonts = scale('fs')
const radii = new Set([...scale('radius'), '0', '0px', '50%'])
const spaces = new Set([...scale('space'), '0', '0px'])
const priorityExceptions = new Set([
  'src/components/Menu/index.vue', // 菜单内联样式及传送浮层的优先级
  'src/layout/Layout.vue', // 多级菜单的透明底色
  'src/App.vue', // NProgress 和根布局
  'src/components/Gap/index.vue' // no-bg
])
const suggestions = {
  variable: '只在基线适配层定义组件变量，页面只引用',
  font: '使用 type-body 或规范中的字号',
  radius: '使用 var(--dczy-radius-sm) 或规范圆角',
  important: '请用限定范围的选择器代替 !important',
  spacing: '复核用途，优先使用 --dczy-space-* 间距档位',
  dynamic: '动态样式需人工复核，请使用语义变量或固定类名映射'
}

export function createRules(file, report) {
  const adapter = /^src\/styles\/adapters\/(element-plus|tie-pc)\.less$/.test(file)
  function issue(rule, value, offset) {
    report(
      offset,
      rule,
      suggestions[rule] + '（' + String(value).slice(0, 75) + '）',
      ['spacing', 'dynamic'].includes(rule) ? 'warning' : 'error'
    )
  }

  function declaration(name, raw, offset, important = false) {
    const prop = name.replace(/[A-Z]/g, (ch) => '-' + ch.toLowerCase())
    const value = String(raw)
      .trim()
      .replace(/\s*!important\s*$/i, '')
    if (/^--(?:el|dczy|theme)-/.test(name) && !adapter && file !== 'src/styles/var.css')
      issue('variable', name, offset)
    if (
      (important || /!important\s*$/i.test(String(raw))) &&
      !adapter &&
      !priorityExceptions.has(file)
    )
      issue('important', prop, offset)
    if (prop === 'font-size' && /^[\d.]+px$/.test(value) && !fonts.has(value))
      issue('font', value, offset)
    if (/^border(?:-[a-z]+)*-radius$/.test(prop)) {
      for (const size of value.split(/[\s/]+/)) {
        if (/^[\d.]+(?:px|%)$/.test(size) && !radii.has(size)) {
          issue('radius', size, offset)
          break
        }
      }
    }
    if (
      !adapter &&
      /^(?:(?:margin|padding)(?:-[a-z-]+)?|(?:column-|row-)?gap)$/.test(prop) &&
      value.split(/\s+/).some((v) => /^\d+px$/.test(v) && !spaces.has(v))
    )
      issue('spacing', value, offset)
  }

  function classes(text, offset) {
    for (const match of text.matchAll(/(?:^|[\s(:])(!?(?:text|rounded|fs)-[^\s)]+)/g)) {
      const token = match[1]
        .replace(/^!/, '')
        .replace(/!$/, '')
        .replace(/\/\d+$/, '')
      const at = offset + match.index + match[0].length - match[1].length
      const size = /^(fs|text|rounded)-\[?([\d.]+)(px)?\]?$/.exec(token)
      if (size && (size[1] === 'fs' || size[3]))
        declaration(size[1] === 'rounded' ? 'border-radius' : 'font-size', size[2] + 'px', at)
    }
  }
  return { declaration, classes, issue }
}
