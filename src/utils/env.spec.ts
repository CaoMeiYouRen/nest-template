import { maskEnv } from './env.js'

describe('maskEnv', () => {
    it('对敏感键的值做脱敏', () => {
        expect(maskEnv({
            MONGODB_PASSWORD: '123456',
            JWT_SECRET: 'secret',
            ACCESS_TOKEN: 'token',
            API_KEY: 'key',
            AWS_CREDENTIAL: 'credential',
        })).toEqual({
            MONGODB_PASSWORD: '***',
            JWT_SECRET: '***',
            ACCESS_TOKEN: '***',
            API_KEY: '***',
            AWS_CREDENTIAL: '***',
        })
    })

    it('保留普通键的原始值', () => {
        expect(maskEnv({
            PORT: '3000',
            TZ: 'Asia/Shanghai',
            MONGODB_URL: 'mongodb://127.0.0.1:27017/test',
        })).toEqual({
            PORT: '3000',
            TZ: 'Asia/Shanghai',
            MONGODB_URL: 'mongodb://127.0.0.1:27017/test',
        })
    })

    it('键名匹配不区分大小写', () => {
        expect(maskEnv({ mongodb_password: 'x', Api_Key: 'y' })).toEqual({
            mongodb_password: '***',
            Api_Key: '***',
        })
    })

    it('不修改传入对象', () => {
        const env = { MONGODB_PASSWORD: '123456' }
        maskEnv(env)
        expect(env.MONGODB_PASSWORD).toBe('123456')
    })
})
