// SVN 检出、源码压缩包和未安装 Git 的机器都不需要 Husky。
import { existsSync } from 'node:fs'
if (existsSync('.git') && existsSync('.husky')) {
  const { default: install } = await import('husky')
  const message = install()
  if (message) console.warn(message)
}
