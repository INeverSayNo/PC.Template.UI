<script setup lang="ts">
  import {
    getTagCacheName,
    isResourceDiyTable,
    useTagsViewStore,
    type TagRouteLike
  } from '@/store/modules/tagsView'
  import {
    cloneVNode,
    computed,
    defineComponent,
    defineAsyncComponent,
    ref,
    watch,
    type Component,
    type PropType,
    type VNode
  } from 'vue'
  import { useRouter } from 'vue-router'
  import { DASHBOARD_PATH } from '@/store/modules/tagsView'
  const tagsViewStore = useTagsViewStore()
  const { currentRoute } = useRouter()

  const Dashboard = defineAsyncComponent(() => import('@/views/Dashboard/index.vue'))
  const dashboardMounted = ref(false)
  const isDashboard = computed(() => currentRoute.value.path === DASHBOARD_PATH)

  watch(
    isDashboard,
    (active) => {
      if (active) dashboardMounted.value = true
    },
    { immediate: true }
  )

  const cachedViews = computed(() => tagsViewStore.cachedViews)

  const resourceDiyTableWrappers = new Map<string, Component>()

  const getResourceDiyTableWrapper = (route: TagRouteLike): Component | undefined => {
    if (!isResourceDiyTable(route)) return

    const cacheName = getTagCacheName(route)
    if (!cacheName) return

    const cachedWrapper = resourceDiyTableWrappers.get(cacheName)
    if (cachedWrapper) return cachedWrapper

    const wrapper = defineComponent({
      name: cacheName,
      props: {
        view: {
          type: Object as PropType<VNode>,
          required: true
        }
      },
      setup(props) {
        return () => cloneVNode(props.view)
      }
    })

    resourceDiyTableWrappers.set(cacheName, wrapper)
    return wrapper
  }

  watch(
    () => tagsViewStore.visitedViews,
    (views) => {
      const activeCacheNames = new Set(views.map(getTagCacheName).filter(Boolean))
      resourceDiyTableWrappers.forEach((_, cacheName) => {
        if (!activeCacheNames.has(cacheName)) resourceDiyTableWrappers.delete(cacheName)
      })
    },
    { deep: true }
  )
</script>

<template>
  <section class="dashboard-app-view box-border h-full w-full bg-[var(--app-content-bg-color)]">
    <div v-if="dashboardMounted" v-show="isDashboard" class="dashboard-host">
      <Dashboard :key="tagsViewStore.dashboardRefreshKey" :active="isDashboard" />
    </div>
    <router-view>
      <template #default="{ Component, route }">
        <keep-alive :include="cachedViews">
          <component
            :is="getResourceDiyTableWrapper(route)"
            v-if="!isDashboard && getResourceDiyTableWrapper(route)"
            :key="route.fullPath"
            :view="Component"
          />
          <component v-else-if="!isDashboard" :is="Component" :key="route.fullPath" />
        </keep-alive>
      </template>
    </router-view>
  </section>
  <!-- <Footer v-if="appConfig.ui.footer" /> -->
</template>

<style scoped>
  .dashboard-app-view {
    position: relative;
  }

  .dashboard-host {
    position: relative;
    width: 100%;
    height: 100%;
    min-height: 0;
  }
</style>
