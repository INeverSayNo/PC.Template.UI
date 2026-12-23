<template>
  <span v-clipboard:value="phoneText" class="private-phone">
    <span v-if="extraStr" class="mr-4px">{{ extraStr }}</span>
    <span class="phone cu-pointer" @click.stop.prevent="toggle">{{ shownText }}</span>
    <DAliIcon v-if="!noClick" icon-name="copy" class="inline-block ml-4px cursor-pointer" />
  </span>
</template>

<script setup lang="ts">
  import { computed, getCurrentInstance, ref } from 'vue'
  import { DAliIcon } from '@dczy/tie-pc'
  import { clipboard as vClipboard } from '@/directives'

  const props = withDefaults(
    defineProps<{
      phone?: string | number
      extraStr?: string
      noClick?: boolean
    }>(),
    {
      phone: '',
      extraStr: '',
      noClick: false
    }
  )

  // 同一时刻只允许展开一个号码，点击其它号码会自动收起
  const revealedUid = ref<number | null>(null)
  const uid = getCurrentInstance()?.uid ?? -1

  const phoneText = computed(() => (props.phone ? String(props.phone) : ''))
  const shownText = computed(() =>
    revealedUid.value === uid
      ? phoneText.value
      : phoneText.value
        ? `${phoneText.value.slice(0, 3)}${'*'.repeat(4)}${phoneText.value.slice(-4)}`
        : ''
  )

  const toggle = () => {
    revealedUid.value = revealedUid.value === uid ? null : uid
  }
</script>

<style lang="less" scoped>
  .private-phone {
    display: inline-flex;
    align-items: center;

    .phone {
      user-select: none;
    }
  }
</style>
