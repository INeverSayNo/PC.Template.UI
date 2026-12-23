// 首版只启用浅色。以后增加暗色模式时在这里恢复模式选择，品牌色仍在构建时确定。
export const useTheme = () => {
  document.documentElement.classList.remove('dark')
  document.documentElement.classList.add('light')
}
