declare module 'vue' {
  export interface GlobalComponents {
    ImgIcon: typeof import('./ImgIcon/index').default
  }
  interface ComponentCustomProperties {}
}

export {}
