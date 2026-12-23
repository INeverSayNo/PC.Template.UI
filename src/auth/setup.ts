import {
  isUnauthorizedForCurrentSession,
  registerAccessTokenProvider,
  registerUnauthorizedHandler,
  registerCurrentUserProvider
} from './bridge'
import { useUserStoreWithOut } from '@/store/modules/user'
import { migrateLegacyAuthStorage } from '@/utils/loginPreferences'

export const setupAuth = (): void => {
  migrateLegacyAuthStorage()
  registerAccessTokenProvider(() => useUserStoreWithOut().token)
  registerCurrentUserProvider(() => useUserStoreWithOut().userInfo)
  registerUnauthorizedHandler(async (requestToken) => {
    const userStore = useUserStoreWithOut()
    if (isUnauthorizedForCurrentSession(requestToken, userStore.token)) {
      await userStore.expireSession()
    }
  })
}
