<template>
  <div
    :style="{ '--gap-radius': radiusSize + 'px', '--gap-width': radiusWidth + 'px' }"
    class="gap"
    :class="[type, position, { 'no-bg': !isBackground }]"
  >
    <slot />
  </div>
</template>
<script lang="ts">
  import { defineComponent } from 'vue'
  import type { PropType } from 'vue'

  type GapType = 'success' | 'warning' | 'info' | 'error'
  type PositionType = 'top' | 'left' | 'right' | 'bottom'
  export default defineComponent({
    name: 'Gap',
    props: {
      type: {
        type: String as PropType<GapType>,
        default: 'info'
      },
      isBackground: {
        type: Boolean as PropType<boolean>,
        default: true
      },
      radiusSize: {
        type: Number as PropType<number>,
        default: 4
      },
      radiusWidth: {
        type: Number as PropType<number>,
        default: 5
      },
      position: {
        type: String as PropType<PositionType>,
        default: 'left'
      }
    }
  })
</script>
<style lang="less" scoped>
  .gap {
    padding: var(--dczy-space-4) var(--dczy-space-6);
    border-radius: var(--gap-radius);
  }

  .left {
    border-left: var(--gap-width) solid;
  }

  .right {
    border-right: var(--gap-width) solid;
  }

  .top {
    border-top: var(--gap-width) solid;
  }

  .bottom {
    border-bottom: var(--gap-width) solid;
  }

  .no-bg {
    background-color: transparent !important;
  }

  .info {
    background-color: var(--dczy-info-bg);
    border-color: var(--dczy-info);
  }

  .error {
    background-color: var(--dczy-error-bg);
    border-color: var(--dczy-error);
  }

  .success {
    background-color: var(--dczy-success-bg);
    border-color: var(--dczy-success);
  }

  .warning {
    background-color: var(--dczy-warning-bg);
    border-color: var(--dczy-warning);
  }
</style>
