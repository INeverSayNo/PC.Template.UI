import { checkProject } from './index.mjs'
import theme from '../../src/config/theme.ts'
import { createPalette, paletteWarnings } from '../../build/theme/palette.mjs'
try {
  for (const warning of paletteWarnings(createPalette(theme))) console.warn(warning)
  checkProject(process.cwd(), true)
  console.log('设计规范检查通过')
} catch (error) {
  console.error(error.message)
  process.exitCode = 1
}
