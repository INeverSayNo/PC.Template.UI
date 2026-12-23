import { parse, parseExpression } from '@babel/parser'
import { parse as parseSfc } from 'vue/compiler-sfc'
import { parse as parseTemplate, NodeTypes } from '@vue/compiler-dom'
import postcss from 'postcss'
import less from 'postcss-less'
import { createRules } from './rules.mjs'

const propertyName = (key) => key?.name ?? key?.value
const options = (jsx) => ({
  sourceType: 'module',
  plugins: jsx ? ['typescript', 'jsx'] : ['typescript']
})
const cssName = /^(?:class|className|style)$/

// 只遍历语法节点，普通文本、脚本注释、无关数据和 URL 均不作为样式检查。
function walk(node, visit) {
  if (!node?.type || typeof node.type !== 'string') return
  if (visit(node) === false) return
  for (const field of Object.values(node)) {
    if (Array.isArray(field)) field.forEach((child) => walk(child, visit))
    else if (field?.type) walk(field, visit)
  }
}

export function inspect(file, source) {
  const issues = []
  function report(offset, rule, message, severity = 'error') {
    const prefix = source.slice(0, Math.max(0, offset))
    issues.push({
      file,
      line: prefix.split('\n').length,
      column: prefix.length - prefix.lastIndexOf('\n'),
      rule,
      message,
      severity
    })
  }
  const rules = createRules(file, report)
  function css(text, start, lang = 'css') {
    const parser = lang === 'less' ? less : postcss
    const root = parser.parse(text, { from: file })
    root.walkDecls((d) =>
      rules.declaration(d.prop, d.value, start + d.source.start.offset, d.important)
    )
    root.walkAtRules('apply', (a) => rules.classes(a.params, start + a.source.start.offset))
  }
  function literal(kind, value, at) {
    if (kind === 'style') css(String(value), at)
    else if (kind === 'class' || kind === 'className') rules.classes(String(value), at)
    else
      rules.declaration(
        kind,
        typeof value === 'number' && /^(fontSize|borderRadius)$/.test(kind) ? value + 'px' : value,
        at
      )
  }
  function binding(kind, node, base) {
    if (!node) return
    const at = base + node.start
    switch (node.type) {
      case 'JSXExpressionContainer':
      case 'ParenthesizedExpression':
      case 'TSAsExpression':
      case 'TSSatisfiesExpression':
        return binding(kind, node.expression, base)
      case 'StringLiteral':
      case 'NumericLiteral':
        return literal(kind, node.value, at)
      case 'TemplateLiteral':
        if (!node.expressions.length) return literal(kind, node.quasis[0].value.cooked, at)
        if (kind === 'class' || kind === 'className') {
          node.quasis.forEach((q) => rules.classes(q.value.raw, base + q.start))
          node.expressions.forEach((e) => binding(kind, e, base))
        } else if (kind === 'style' || /^(?:borderRadius|fontSize)$/.test(kind))
          rules.issue('dynamic', kind, at)
        return
      case 'ConditionalExpression':
        binding(kind, node.consequent, base)
        return binding(kind, node.alternate, base)
      case 'LogicalExpression':
        if (node.operator !== '&&') binding(kind, node.left, base)
        return binding(kind, node.right, base)
      case 'ArrayExpression':
        return node.elements.forEach((e) => binding(kind, e, base))
      case 'ObjectExpression':
        for (const prop of node.properties) {
          if (
            prop.type !== 'ObjectProperty' ||
            (prop.computed && prop.key.type !== 'StringLiteral')
          ) {
            if (kind === 'style') rules.issue('dynamic', kind, base + prop.start)
            continue
          }
          const key = propertyName(prop.key)
          if (!key) continue
          if (kind === 'style') binding(key, prop.value, base)
          else if (kind === 'class' || kind === 'className')
            rules.classes(key, base + prop.key.start)
        }
        return
      default:
        if (kind === 'style' || /^(?:borderRadius|fontSize)$/.test(kind))
          rules.issue('dynamic', kind, at)
    }
  }
  function script(text, start, jsx) {
    walk(parse(text, options(jsx)), (node) => {
      if (node.type === 'JSXAttribute' && cssName.test(node.name.name)) {
        binding(node.name.name, node.value, start)
        return false
      }
      if (node.type === 'ObjectProperty') {
        const key = propertyName(node.key)
        if (['class', 'className', 'style'].includes(key)) {
          binding(key, node.value, start)
          return false
        }
      }
      if (node.type === 'VariableDeclarator') {
        const annotation = node.id.typeAnnotation?.typeAnnotation?.typeName
        if (
          /(?:styles?|cssProperties)$/i.test(node.id.name ?? '') ||
          annotation?.name === 'CSSProperties' ||
          annotation?.right?.name === 'CSSProperties'
        ) {
          binding('style', node.init, start)
        }
      }
      if (
        node.type === 'CallExpression' &&
        node.callee.property?.name === 'setAttribute' &&
        ['class', 'style'].includes(node.arguments[0]?.value)
      ) {
        binding(node.arguments[0].value, node.arguments[1], start)
      }
      if (node.type === 'AssignmentExpression' && node.left.object?.property?.name === 'style') {
        binding(propertyName(node.left.property), node.right, start)
      }
      if (
        node.type === 'CallExpression' &&
        node.callee.property?.name === 'setProperty' &&
        node.arguments[0]?.type === 'StringLiteral'
      ) {
        binding(node.arguments[0].value, node.arguments[1], start)
      }
    })
  }
  function template(text, start) {
    function visit(node) {
      if (node.type === NodeTypes.ELEMENT) {
        if (node.tag === 'style' || node.tag === 'script') {
          for (const child of node.children) {
            const offset = start + child.loc.start.offset
            if (node.tag === 'style') css(child.content, offset)
            else if (child.content?.trim()) script(child.content, offset, false)
          }
          return
        }
        for (const attr of node.props) {
          if (attr.type === NodeTypes.ATTRIBUTE && cssName.test(attr.name) && attr.value) {
            literal(attr.name, attr.value.content, start + attr.value.loc.start.offset + 1)
          }
          if (
            attr.type === NodeTypes.DIRECTIVE &&
            attr.name === 'bind' &&
            attr.exp &&
            (!attr.arg || cssName.test(attr.arg.content))
          ) {
            const expression = parseExpression(attr.exp.content, options(false))
            const base = start + attr.exp.loc.start.offset
            if (attr.arg) binding(attr.arg.content, expression, base)
            else if (expression.type === 'ObjectExpression') {
              for (const prop of expression.properties) {
                const key = propertyName(prop.key)
                if (cssName.test(key)) binding(key, prop.value, base)
              }
            }
          }
        }
      }
      node.children?.forEach(visit)
    }
    visit(parseTemplate(text, { comments: false }))
  }

  try {
    if (file.endsWith('.vue')) {
      const { descriptor, errors } = parseSfc(source, { filename: file })
      if (errors.length) throw errors[0]
      const { template: block, styles } = descriptor
      if (block) template(block.content, block.loc.start.offset)
      for (const style of styles) css(style.content, style.loc.start.offset, style.lang)
      for (const scriptBlock of [descriptor.script, descriptor.scriptSetup]) {
        if (scriptBlock)
          script(
            scriptBlock.content,
            scriptBlock.loc.start.offset,
            /sx$/.test(scriptBlock.lang ?? '')
          )
      }
    } else if (file.endsWith('.html')) template(source, 0)
    else if (/\.[jt]sx?$/.test(file)) script(source, 0, file.endsWith('x'))
    else css(source, 0, file.split('.').pop())
  } catch (error) {
    report(
      error.pos ?? error.loc?.start?.offset ?? 0,
      'parse',
      '无法检查该文件，请修复语法。' + error.message
    )
  }
  return issues
}
