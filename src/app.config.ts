import dotenv from 'dotenv'
import { maskEnv } from './utils/env.js'
const modes = [
    '.env.local',
    '.env',
]
let envObj: Record<string, string> = {}
for (let i = 0; i < modes.length; i++) {
    const mode = modes[i]
    const result = dotenv.config({ path: mode })
    if (result.parsed) {
        envObj = Object.assign(result.parsed, envObj)
    }
}
const env = process.env

export const NODE_ENV = env.NODE_ENV

export const __DEV__ = NODE_ENV === 'development'

if (__DEV__) {
    console.log(maskEnv(envObj))
}

export const PORT = Number(env.PORT || 3000)
// 时区
export const TZ = env.TZ || 'Asia/Shanghai'

export const TIMEOUT = Number(env.TIMEOUT || 10 * 1000)

// 反向代理层数。默认信任 1 层代理（nginx / 云厂商负载均衡），
// 不可设为 true，否则 express-rate-limit 会拒绝基于 IP 的限流；纯直连可设为 0
const trustProxyHops = Number(env.TRUST_PROXY || 1)
export const TRUST_PROXY = Number.isNaN(trustProxyHops) ? 1 : trustProxyHops

// mongodb 配置
export const MONGODB_URL = env.MONGODB_URL
export const MONGODB_USER = env.MONGODB_USER
export const MONGODB_PASSWORD = env.MONGODB_PASSWORD
