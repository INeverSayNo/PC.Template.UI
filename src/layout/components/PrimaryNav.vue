<script setup lang="ts">
  withDefaults(
    defineProps<{
      routes: AppRouteRecordRaw[]
      activePath?: string
      mode?: 'top' | 'rail'
    }>(),
    {
      activePath: '',
      mode: 'top'
    }
  )

  const emit = defineEmits<{
    select: [route: AppRouteRecordRaw]
  }>()
</script>

<template>
  <nav :class="['primary-nav', `primary-nav--${mode}`]" aria-label="主导航">
    <button
      v-for="route in routes"
      :key="route.path"
      type="button"
      :class="['primary-nav__item', { 'is-active': activePath === route.path }]"
      :title="route.meta?.title || ''"
      @click="emit('select', route)"
    >
      <DAliIcon v-if="route.meta?.icon" :icon-name="route.meta.icon" :size="mode === 'rail' ? 22 : 18" />
      <span>{{ route.meta?.title || '' }}</span>
    </button>
  </nav>
</template>

<style lang="less" scoped>
  .primary-nav {
    display: flex;

    &__item {
      position: relative;
      display: flex;
      align-items: center;
      color: inherit;
      cursor: pointer;
      background: transparent;
      border: 0;

      &:focus-visible {
        outline: 2px solid var(--el-color-primary);
        outline-offset: -2px;
      }
    }

    &--top {
      height: 100%;
      min-width: 0;
      padding: 0 16px;
      overflow-x: auto;
      color: var(--top-header-text-color);
      flex: 1;
      gap: 4px;
      align-items: center;

      .primary-nav__item {
        gap: var(--dczy-space-4);
        height: 36px;
        padding: 0 16px;
        font-size: var(--dczy-fs-body-sm);
        font-weight: 500;
        white-space: nowrap;
        border-radius: var(--dczy-radius-pill);

        &:hover {
          color: var(--el-color-primary);
          background: var(--top-header-hover-color);
        }

        &.is-active {
          font-weight: 600;
          color: var(--el-color-primary);
          background: var(--el-color-primary-light-9);
        }

        &:focus-visible {
          box-shadow: inset 0 0 0 2px var(--el-color-primary-light-7);
        }
      }
    }

    &--rail {
      flex-direction: column;
      gap: 6px;
      align-items: center;
      padding: 12px 8px;
      color: var(--left-menu-text-color);

      .primary-nav__item {
        flex-direction: column;
        gap: var(--dczy-space-2);
        justify-content: center;
        width: 56px;
        min-height: 58px;
        padding: 8px 4px;
        border-radius: var(--dczy-radius-lg);

        span {
          width: 100%;
          overflow: hidden;
          font-size: var(--dczy-fs-caption);
          text-overflow: ellipsis;
          white-space: nowrap;
        }

        &:hover {
          color: var(--left-menu-text-active-color);
          background: var(--top-header-hover-color);
        }

        &.is-active {
          font-weight: 600;
          color: var(--left-menu-text-active-color);
          background: var(--left-menu-bg-active-color);
        }

        &.is-active::before {
          position: absolute;
          top: 12px;
          bottom: 12px;
          left: -8px;
          width: 3px;
          background: var(--el-color-primary);
          border-radius: 0 var(--dczy-radius-xs) var(--dczy-radius-xs) 0;
          content: '';
        }
      }
    }
  }
</style>
