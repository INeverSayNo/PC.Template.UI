import type { ConfigOptions, RuntimeEnv } from './types'
import { normalizeRuntimeEndpoints } from './runtimeConfig'

const response = await fetch(`/config.json?t=${Date.now()}`)
if (!response.ok) throw new Error(`运行配置加载失败：HTTP ${response.status}`)

const data = (await response.json()) as ConfigOptions


const configuredEnv = import.meta.env.VITE_ENV_TYPE

const FILE_URL_SUFFIX = "/api/files/static/resource/p"
const GET_FILE_URL_SUFFIX = "/api/abp/minio"
const TRACE_URL_SUFFIX = "/trace"

export const env: RuntimeEnv = ['dev', 'test', 'pro'].includes(configuredEnv)
  ? (configuredEnv as RuntimeEnv)
  : 'pro'

export const runtimeEndpoints = normalizeRuntimeEndpoints(data, env)

export const GATEWAY_URL = runtimeEndpoints.gateway
export const LOGIN_URL = runtimeEndpoints.login
export const FILE_URL = runtimeEndpoints.gateway + FILE_URL_SUFFIX
export const GETFILE_URL = runtimeEndpoints.gateway + GET_FILE_URL_SUFFIX
export const TRACE_URL = runtimeEndpoints.gateway + TRACE_URL_SUFFIX
export const VIEW_URL = runtimeEndpoints.view
export const ESTIMATE_PRICE_URL = runtimeEndpoints.estimatePrice
export const BUSINESS_DATA_SYNC_URL = runtimeEndpoints.businessDataSync
export const SINGLE_MAP_URL = runtimeEndpoints.singleMap
export const ApplicationId = data.applicationId
export const USE_CRY_PTO = data.useCrypto
export const CRYPT_TYPE = data.cryptoType
export const LOGIN_CLIENT_ID = data.auth.clientId
// 浏览器端 clientSecret 仅兼容既有后端协议，不具备保密性。
export const LOGIN_CLIENT_SECRET = data.auth.clientSecret
