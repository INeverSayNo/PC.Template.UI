import { defineComponent, h } from 'vue'
import ParentView from '@/components/ParentView/index.vue'

export const Layout = () => import('@/layout/Layout.vue')

const parentLayouts = new Map<string, ReturnType<typeof defineComponent>>()

export const getParentLayout = (name: string) => {
  const componentName = name.trim() || 'ParentView'
  const cached = parentLayouts.get(componentName)
  if (cached) return cached

  const component = defineComponent({
    name: componentName,
    setup: () => () => h(ParentView)
  })
  parentLayouts.set(componentName, component)
  return component
}

export const isUrl = (path: string) => /^(?:https?:|mailto:|tel:)/.test(path)

export const pathResolve = (parentPath: string, path: string) => {
  if (isUrl(path) || path.startsWith('/')) return path
  const childPath = path ? `/${path}` : path
  return `${parentPath}${childPath}`.replace(/\/\//g, '/').trim()
}
