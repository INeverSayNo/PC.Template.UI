// 项目配色的唯一入口。其余规范由基线统一维护。
type Step = 50 | 100 | 200 | 300 | 400 | 500 | 600 | 700 | 800 | 900
type Override = Exclude<`${'A' | 'B'}${Step}`, 'A700' | 'B500'>
export default {
  primaryA: '#3C4175',
  primaryB: '#414EE0',
  overrides: {
    // B600: '#303CC4'
  }
} satisfies {
  primaryA: string
  primaryB: string
  overrides?: Partial<Record<Override, string>>
}
