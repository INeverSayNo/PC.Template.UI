declare module 'vue' {
  export interface GlobalComponents {
    TableSelect: (typeof import('@/components/TableSelect/index.vue'))['default'],
  }

  export interface ComponentCustomProperties {
    getPrivatePhone: (value: string | number) => string
    createPrivatePhone: (value: string | number) => Element
  }
}

export {}
