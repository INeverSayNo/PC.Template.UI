import '@/styles/entry'
import { createPinia } from 'pinia'
import { createApp } from 'vue'
import ElementPlus from 'element-plus'
import zhCn from 'element-plus/es/locale/lang/zh-cn'
import Preview from './Preview.vue'

createApp(Preview).use(createPinia()).use(ElementPlus, { locale: zhCn }).mount('#app')
