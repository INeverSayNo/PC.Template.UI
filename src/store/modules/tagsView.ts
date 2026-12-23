import { defineStore } from 'pinia'
import type { LocationQuery, RouteLocationNormalizedLoaded } from 'vue-router'

export const RESOURCE_DIY_TABLE_PATH = '/resource/resource-diytable'
export const DASHBOARD_PATH = '/dashboard'

export interface TagRouteLike {
  path: string
  fullPath: string
  name?: string | symbol | null
  title?: string
  query: LocationQuery
}

export interface TagView {
  path: string
  fullPath: string
  name?: string
  title?: string
  icon?: string
  query: LocationQuery
  hash: string
  affix: boolean
  noCache: boolean
}

export interface TagsViewState {
  visitedViews: TagView[]
  cachedViews: string[]
  dashboardRefreshKey: number
}

const getQueryString = (query: LocationQuery, key: string): string | undefined => {
  const value = query[key]
  const normalizedValue = Array.isArray(value) ? value[0] : value

  return typeof normalizedValue === 'string' && normalizedValue ? normalizedValue : undefined
}

export const isResourceDiyTable = (view: Pick<TagRouteLike, 'path'>): boolean =>
  view.path === RESOURCE_DIY_TABLE_PATH

export const getTagKey = (view: Pick<TagRouteLike, 'path' | 'fullPath' | 'query'>): string => {
  if (!isResourceDiyTable(view)) return view.path

  const id = getQueryString(view.query, 'id')
  return id ? `${view.path}::${id}` : view.fullPath
}

export const isSameTag = (
  left: Pick<TagRouteLike, 'path' | 'fullPath' | 'query'>,
  right: Pick<TagRouteLike, 'path' | 'fullPath' | 'query'>
): boolean => getTagKey(left) === getTagKey(right)

export const getTagTitle = (
  view: Pick<TagRouteLike, 'path' | 'query' | 'title'>
): string | undefined => {
  if (isResourceDiyTable(view)) {
    return getQueryString(view.query, 'title') ?? view.title
  }

  return view.title
}

const encodeComponentName = (value: string): string =>
  Array.from(value, (character) => character.codePointAt(0)?.toString(16) ?? '').join('_')

export const getTagCacheName = (
  view: Pick<TagRouteLike, 'path' | 'query' | 'name'>
): string | undefined => {
  if (isResourceDiyTable(view)) {
    const id = getQueryString(view.query, 'id')
    return id ? `ResourceDiyTable_${encodeComponentName(id)}` : undefined
  }

  return typeof view.name === 'string' ? view.name : undefined
}

export const createTagView = (route: RouteLocationNormalizedLoaded): TagView | undefined => {
  if (route.meta.noTagsView) return

  const icon = [...route.matched].reverse().find((record) => record.meta.icon)?.meta.icon

  return {
    path: route.path,
    fullPath: route.fullPath,
    name: typeof route.name === 'string' ? route.name : undefined,
    title: route.meta.title,
    icon: icon ?? route.meta.icon,
    query: { ...route.query },
    hash: route.hash,
    affix: Boolean(route.meta.affix),
    noCache: Boolean(route.meta.noCache)
  }
}

export const useTagsViewStore = defineStore('tagsView', {
  state: (): TagsViewState => ({
    visitedViews: [],
    cachedViews: [],
    dashboardRefreshKey: 0
  }),
  actions: {
    refreshDashboard() {
      this.dashboardRefreshKey += 1
    },

    syncCachedViews() {
      this.cachedViews = [
        ...new Set(
          this.visitedViews.flatMap((view) => {
            if (view.noCache) return []

            const name = getTagCacheName(view)
            return name ? [name] : []
          })
        )
      ]
    },
    addView(view: TagView): boolean {
      const index = this.visitedViews.findIndex((item) => isSameTag(item, view))
      const fullPathChanged = index >= 0 && this.visitedViews[index].fullPath !== view.fullPath

      if (index === -1) {
        this.visitedViews.push(view)
      } else {
        this.visitedViews[index] = view
      }

      this.syncCachedViews()
      return fullPathChanged
    },
    removeView(view: TagView) {
      this.visitedViews = this.visitedViews.filter((item) => !isSameTag(item, view))
      this.syncCachedViews()
    },
    removeCachedView(view: TagView) {
      const name = getTagCacheName(view)
      if (name) {
        this.cachedViews = this.cachedViews.filter((item) => item !== name)
      }
    },
    removeAllViews(keepAffix = true) {
      this.visitedViews = keepAffix ? this.visitedViews.filter((view) => view.affix) : []
      this.syncCachedViews()
      if (!keepAffix) this.dashboardRefreshKey = 0
    },
    removeOtherViews(view: TagView) {
      this.visitedViews = this.visitedViews.filter((item) => item.affix || isSameTag(item, view))
      this.syncCachedViews()
    },
    removeLeftViews(view: TagView) {
      const index = this.visitedViews.findIndex((item) => isSameTag(item, view))
      if (index < 0) return

      this.visitedViews = this.visitedViews.filter(
        (item, itemIndex) => item.affix || itemIndex >= index
      )
      this.syncCachedViews()
    },
    removeRightViews(view: TagView) {
      const index = this.visitedViews.findIndex((item) => isSameTag(item, view))
      if (index < 0) return

      this.visitedViews = this.visitedViews.filter(
        (item, itemIndex) => item.affix || itemIndex <= index
      )
      this.syncCachedViews()
    }
  },
  persist: false
})
