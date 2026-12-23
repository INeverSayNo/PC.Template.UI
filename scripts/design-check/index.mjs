import { readFileSync, readdirSync } from 'node:fs'
import { join, relative, sep } from 'node:path'
import { inspect } from './inspect.mjs'

export function isSource(file) {
  if (file === 'index.html') return true
  return (
    file.startsWith('src/') &&
    /\.(?:vue|[jt]sx?|css|less|scss|postcss)$/.test(file) &&
    !file.endsWith('.d.ts') &&
    file !== 'src/styles/tokens/fixed.css'
  )
}

export function checkFile(root, path) {
  const file = relative(root, path).split(sep).join('/')
  return isSource(file) ? inspect(file, readFileSync(path, 'utf8')) : []
}

export function scan(root) {
  const issues = []
  function visit(path) {
    for (const item of readdirSync(path, { withFileTypes: true })) {
      if (['node_modules', '.git', '.svn', 'dist', 'coverage'].includes(item.name)) continue
      const full = join(path, item.name)
      if (item.isDirectory()) visit(full)
      else if (item.isFile()) issues.push(...checkFile(root, full))
    }
  }
  visit(join(root, 'src'))
  issues.push(...checkFile(root, join(root, 'index.html')))
  return issues
}

export function formatIssues(issues) {
  return issues
    .map((i) => i.file + ':' + i.line + ':' + i.column + ' [' + i.rule + '] ' + i.message)
    .join('\n')
}

export function checkProject(root, strict, warn = console.warn) {
  const issues = scan(root)
  const errors = issues.filter((i) => i.severity === 'error')
  const warnings = issues.filter((i) => i.severity === 'warning')
  if (warnings.length) warn('样式复核建议（' + warnings.length + '）\n' + formatIssues(warnings))
  if (errors.length) {
    const message = '设计规范检查失败（' + errors.length + '）\n' + formatIssues(errors)
    if (strict) throw new Error(message)
    warn(message)
  }
  return issues
}
