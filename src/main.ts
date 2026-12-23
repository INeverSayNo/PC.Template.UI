import 'vue/jsx'
import './styles/entry'
import { setupStore } from '@/store'
import { setupGlobCom } from '@/components'
import { setupElementPlus } from '@/plugins/elementPlus'
import { setupRouter } from './router'
import { createApp } from 'vue'
import App from './App.vue'

import { setupPermission } from './permission'
import { setupAuth } from './auth/setup'
import { setupMonitor } from './plugins/monitor'
import { setupDirectives } from './directives'
import { createPrivatePhone } from '@/components/PrivatePhone/createPrivatePhone'
import setupDczyTiePC from './plugins/tiePc'

const getPrivatePhone = (value: string | number): string => {
  if (!value) return ''
  const phone = String(value)
  return `${phone.slice(0, 3)}${'*'.repeat(4)}${phone.slice(-4)}`
}

// 创建实例
const setupAll = async () => {
  const app = createApp(App)

  setupStore(app)

  setupMonitor(app)

  setupAuth()

  app.config.globalProperties.getPrivatePhone = getPrivatePhone
  app.config.globalProperties.createPrivatePhone = (value: string | number) =>
    createPrivatePhone(String(value))
  window.getPrivatePhone = getPrivatePhone

  setupDirectives(app)

  setupDczyTiePC(app)

  await setupPermission()

  setupGlobCom(app)

  setupElementPlus(app)

  setupRouter(app)

  app.mount('#app')
}

setupAll()
