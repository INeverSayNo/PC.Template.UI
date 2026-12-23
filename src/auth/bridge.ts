import { UserInfo } from '@/types/user'

type AccessTokenProvider = () => string
type UnauthorizedHandler = (requestToken: string) => void | Promise<void>
type CurrentUserProvider = () => null | UserInfo

let accessTokenProvider: AccessTokenProvider = () => ''
let unauthorizedHandler: UnauthorizedHandler = () => undefined

let currentUserProvider: CurrentUserProvider = () => null

export const registerAccessTokenProvider = (provider: AccessTokenProvider): void => {
  accessTokenProvider = provider
}

export const registerUnauthorizedHandler = (handler: UnauthorizedHandler): void => {
  unauthorizedHandler = handler
}

export const registerCurrentUserProvider = (provider: CurrentUserProvider): void => {
  currentUserProvider = provider
}

export const getAccessToken = (): string => accessTokenProvider()
export const getCurrentUser = (): UserInfo | null => currentUserProvider()

export const isUnauthorizedForCurrentSession = (
  requestToken: string,
  currentToken: string
): boolean => Boolean(requestToken && requestToken === currentToken)

export const notifyUnauthorized = async (requestToken: string): Promise<void> => {
  await unauthorizedHandler(requestToken)
}
