import { defineStore } from 'pinia'
import type { RouteRecordRaw } from 'vue-router'
import router, { asyncRouterMap, constantRouterMap } from '@/router'
import type { BackendMenuResponse } from '@/api/login/types'
import { createBackendRoutes, normalizeBackendMenus } from '@/utils/menuAdapter'
import { isUrl } from '@/utils/routerHelper'
import { store } from '../index'

let dynamicRouteRemovers: Array<() => void> = []

export interface PermissionState {
  routers: AppRouteRecordRaw[]
  addRouters: AppRouteRecordRaw[]
  isAddRouters: boolean
}

export interface AsyncRouteFilterResult {
  routes: AppRouteRecordRaw[]
  warnings: string[]
}

const removeInstalledRoutes = (): void => {
  for (const removeRoute of [...dynamicRouteRemovers].reverse()) removeRoute()
  dynamicRouteRemovers = []
}

const cloneRoutes = (routes: AppRouteRecordRaw[]): AppRouteRecordRaw[] =>
  routes.map((route) => ({
    ...route,
    meta: { ...route.meta },
    props:
      route.props && typeof route.props === 'object' && !Array.isArray(route.props)
        ? { ...route.props }
        : route.props,
    children: route.children ? cloneRoutes(route.children) : undefined
  }))

export const isProductionRouteEnvironment = (
  envType = import.meta.env.VITE_ENV_TYPE as string | undefined
): boolean => envType === 'pro'

export const resolvePermissionRoutes = (
  routes: AppRouteRecordRaw[],
  response: BackendMenuResponse | undefined,
  envType = import.meta.env.VITE_ENV_TYPE as string | undefined
): AsyncRouteFilterResult => {
  if (!isProductionRouteEnvironment(envType)) return { routes: cloneRoutes(routes), warnings: [] }

  const menus = response === undefined ? null : normalizeBackendMenus(response)
  if (!menus) throw new Error('菜单解析失败')
  return createBackendRoutes(menus)
}

const installRouteSet = (routes: AppRouteRecordRaw[]): void => {
  const removers: Array<() => void> = []
  try {
    for (const route of routes) {
      if (!isUrl(route.path)) removers.push(router.addRoute(route as RouteRecordRaw))
    }
    dynamicRouteRemovers = removers
  } catch (error) {
    for (const removeRoute of removers.reverse()) removeRoute()
    throw error instanceof Error ? error : new Error('动态路由注册失败')
  }
}

export const usePermissionStore = defineStore('permission', {
  state: (): PermissionState => ({
    routers: [...constantRouterMap],
    addRouters: [],
    isAddRouters: false
  }),
  getters: {
    homePath: () => '/dashboard'
  },
  actions: {
    prepareRoutes(response?: BackendMenuResponse): AppRouteRecordRaw[] {
      const result = resolvePermissionRoutes(asyncRouterMap, response)
      for (const warning of result.warnings) console.warn(warning)
      return result.routes
    },
    replaceRoutes(routes: AppRouteRecordRaw[]): void {
      const previousRoutes = this.addRouters
      const previousIsAddRouters = this.isAddRouters
      removeInstalledRoutes()
      try {
        installRouteSet(routes)
      } catch (error) {
        this.addRouters = previousRoutes
        this.routers = constantRouterMap.concat(previousRoutes)
        this.isAddRouters = previousIsAddRouters
        try {
          installRouteSet(previousRoutes)
        } catch (rollbackError) {
          console.error('旧动态路由恢复失败', rollbackError)
          this.reset()
        }
        throw error
      }

      this.addRouters = routes
      this.routers = constantRouterMap.concat(routes)
      this.isAddRouters = true
    },
    removeDynamicRoutes(): void {
      removeInstalledRoutes()
      this.addRouters = []
      this.routers = [...constantRouterMap]
      this.isAddRouters = false
    },
    reset(): void {
      this.removeDynamicRoutes()
    }
  }
})

export const usePermissionStoreWithOut = () => usePermissionStore(store)
