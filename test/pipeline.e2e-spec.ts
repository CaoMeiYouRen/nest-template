import { AddressInfo } from 'net'
import { INestApplication } from '@nestjs/common'
import request from 'supertest'
import { createApp } from '../src/main.js'

/**
 * 验证全局中间件与异常处理在完整启动流程中生效。
 */
describe('全局处理链 (e2e)', () => {
    let app: INestApplication
    let baseUrl: string

    beforeAll(async () => {
        app = await createApp()
        await app.listen(0)
        const address = app.getHttpServer().address() as AddressInfo
        baseUrl = `http://127.0.0.1:${address.port}`
    })

    afterAll(async () => {
        await app.close()
    })

    it('启用 CORS', async () => {
        const res = await request(baseUrl).get('/').expect(200)
        expect(res.headers['access-control-allow-origin']).toBe('*')
    })

    it('启用 helmet 安全响应头', async () => {
        const res = await request(baseUrl).get('/').expect(200)
        expect(res.headers['x-content-type-options']).toBe('nosniff')
        expect(res.headers['x-frame-options']).toBe('SAMEORIGIN')
    })

    it('不存在的路由返回统一格式的 404', async () => {
        const res = await request(baseUrl)
            .get('/not-exist')
            .expect(404)
        expect(res.body).toEqual({
            statusCode: 404,
            message: 'Cannot GET /not-exist',
        })
    })

    it('超过限流阈值返回统一格式的 429', async () => {
        // 限流配置为 1 秒内最多 10 次，并发 12 次请求必然触发限流
        const responses = await Promise.all(
            Array.from({ length: 12 }, () => request(baseUrl).get('/')),
        )
        const limited = responses.filter((res) => res.status === 429)
        expect(limited.length).toBeGreaterThan(0)
        expect(limited[0].body).toEqual({
            statusCode: 429,
            error: 'TOO_MANY_REQUESTS',
            message: '请求次数超限',
        })
    })
})
