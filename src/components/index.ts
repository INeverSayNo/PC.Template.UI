import type { App } from 'vue'

import ImgIcon from './ImgIcon'

export { ImgIcon }

export const setupGlobCom = (app: App<Element>): void => {
  const components = [ImgIcon]
  components.forEach((component) => {
    app.component(component.name!, component)
  })
}
