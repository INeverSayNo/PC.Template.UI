import type { ConfigOptions, RuntimeEndpoints, RuntimeEnv, UrlObject } from './types'

const resolveUrl = (name: string, urls: UrlObject, env: RuntimeEnv): string => {
  const value = urls?.[env]?.trim()
  if (!value) throw new Error(`运行配置缺少 ${name}.${env}`)
  return value.replace(/\/$/, '')
}

export const normalizeRuntimeEndpoints = (
  config: ConfigOptions,
  env: RuntimeEnv
): RuntimeEndpoints => ({
  gateway: resolveUrl('gateway_url', config.gateway_url, env),
  login: resolveUrl('login_url', config.login_url, env),
  view: resolveUrl('view_url', config.view_url, env),
  estimatePrice: resolveUrl('estimatePrice_url', config.estimatePrice_url, env),
  businessDataSync: resolveUrl('businessDataSync_url', config.businessDataSync_url, env),
  singleMap: resolveUrl("single_map_url", config.single_map_url, env),
})
