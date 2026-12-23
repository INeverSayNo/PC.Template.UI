import type { BackendMenuNode, BackendMenuResponse } from '@/api/login/types'
import { getParentLayout, Layout } from './routerHelper'

type RouteComponent = NonNullable<AppRouteRecordRaw['component']>
type RouteComponentResolver = (source: string, menuLabel: string) => RouteComponent | undefined

const viewModules = import.meta.glob('@/views/**/*.vue') as Record<string, () => Promise<unknown>>

const featurePermissions: Array<{ path: string; features: string[] }> = [
  {
    path: 'cost-setting',
    features: ['add', 'edit', 'newVersion', 'editVersion']
  },
  {
    path: 'demand-head',
    features: ['all']
  },
  {
    path: 'enquiry-accept-new',
    features: ['all']
  }
]

const isMenuNode = (value: unknown): value is BackendMenuNode =>
  typeof value === 'object' && value !== null && !Array.isArray(value)

export const normalizeBackendMenus = (value: BackendMenuResponse): BackendMenuNode[] | null => {
  try {
    const parsed: unknown = typeof value === 'string' ? JSON.parse(value) : value
    if (Array.isArray(parsed)) return parsed.every(isMenuNode) ? parsed : null
    return isMenuNode(parsed) ? [parsed] : null
  } catch {
    return null
  }
}

const getMenuLabel = (node: BackendMenuNode): string =>
  node.featureName || node.name || node.menuCode || node.code || '未知'

const getMenuSource = (node: BackendMenuNode): string =>
  (node.featureUrl || node.menuCode || node.code || '').trim()

const toLegacyUrl = (node: BackendMenuNode, isChild: boolean): string => {
  const source = getMenuSource(node)
  if (!source) return ''

  let url = source.startsWith('/') ? source : `/${source}`
  if (isChild) url = url.slice(1)
  return url
}

const getPath = (url: string): string => url.split(/[?#]/, 1)[0]

const getQueryProps = (url: string): Record<string, string> | undefined => {
  if (!url.includes('?')) return undefined
  const query = url.slice(url.indexOf('?') + 1).split('#', 1)[0]
  const props = Object.fromEntries(new URLSearchParams(query).entries())
  return Object.keys(props).length ? props : undefined
}

const normalizeViewSource = (source: string): string =>
  source
    .trim()
    .replace(/^.*\/views\//, '')
    .replace(/^@\/views\//, '')
    .replace(/^\/?src\/views\//, '')
    .replace(/^\/+/, '')
    .replace(/\.vue$/, '')

const viewModulesBySource = new Map(
  Object.entries(viewModules).map(([path, component]) => [normalizeViewSource(path), component])
)

export const resolveBackendRouteComponent: RouteComponentResolver = (source, menuLabel) => {
  const componentSource = source.trim()
  if (!componentSource || componentSource === '#') return Layout
  if (componentSource.includes('##')) {
    return getParentLayout(componentSource.split('##')[1] || 'ParentView')
  }

  const normalizedSource = normalizeViewSource(componentSource)
  const componentPath = `@/views/${normalizedSource}.vue`
  const component = viewModulesBySource.get(normalizedSource)
  if (!component) {
    return undefined
  }
  return component as RouteComponent
}

export interface BackendRouteResult {
  routes: AppRouteRecordRaw[]
  warnings: string[]
}

export interface BackendRouteOptions {
  resolveComponent?: RouteComponentResolver
}

export const createBackendRoutes = (
  nodes: BackendMenuNode[],
  options: BackendRouteOptions = {}
): BackendRouteResult => {
  const warnings: string[] = []
  const resolveComponent = options.resolveComponent ?? resolveBackendRouteComponent

  const visit = (items: BackendMenuNode[], isChild: boolean): AppRouteRecordRaw[] => {
    const routes: AppRouteRecordRaw[] = []

    for (const node of items) {
      if (isChild && !node.featureIsMenu) continue

      const label = getMenuLabel(node)
      const url = toLegacyUrl(node, isChild)
      if (!url) {
        continue
      }

      const path = getPath(url)
      const props = getQueryProps(url)
      const routeName = node.menuCode || node.code
      const icon = node.icon || node.menuIcon
      if (node.childModules?.length) {
        const children = visit(node.childModules, true)
        if (!children.length) continue
        const firstConfiguredChildUrl = toLegacyUrl(node.childModules[0], true)
        const redirectChild =
          getPath(firstConfiguredChildUrl) === children[0].path
            ? firstConfiguredChildUrl
            : children[0].path
        const route: AppRouteRecordRaw = {
          path,
          name: routeName,
          component: Layout,
          redirect: `${path}/${redirectChild.replace(/^\/+/, '')}`,
          meta: {
            alwaysShow: true,
            title: label,
            icon,
            noCache: false
          },
          children
        }
        if (props) route.props = props
        routes.push(route)
        continue
      }

      const isShortcut = node.featureIsShortCut
      const component = resolveComponent(node.featureControllerName || '#', label)
      if (!component) continue
      const route: AppRouteRecordRaw = {
        path,
        name: routeName,
        component,
        meta: {
          title: label,
          icon,
          showMainRoute: isShortcut === undefined ? false : !isShortcut,
          hidden: isShortcut === undefined ? false : !isShortcut,
          features: featurePermissions.find((item) => item.path === url)?.features || [],
          noCache: false
        }
      }
      if (props) route.props = props
      routes.push(route)
    }

    return routes
  }

  return { routes: visit(nodes, false), warnings }
}
