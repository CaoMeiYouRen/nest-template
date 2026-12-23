import { AddressInfo } from 'net'
import { readFileSync } from 'node:fs'
import { INestApplication } from '@nestjs/common'
import request from 'supertest'
import { createApp } from '../src/main.js'

const { name, version } = JSON.parse(readFileSync(new URL('../package.json', import.meta.url), 'utf-8')) as { name: string, version: string }

/**
 * 模板可用性测试：使用 main.ts 中的 createApp 启动完整应用（含全部全局中间件、
 * 过滤器、拦截器和管道），验证项目可以正常启动并提供服务。
 */
describe('应用启动 (e2e)', () => {
    let app: INestApplication
    let baseUrl: string
    let address: AddressInfo

    beforeAll(async () => {
        app = await createApp()
        await app.listen(0)
        address = app.getHttpServer().address() as AddressInfo
        baseUrl = `http://127.0.0.1:${address.port}`
    })

    afterAll(async () => {
        await app.close()
    })

    it('能够启动并监听端口', () => {
        expect(address).toBeTruthy()
        expect(address.port).toBeGreaterThan(0)
    })

    it('GET / 返回问候语', async () => {
        const res = await request(baseUrl)
            .get('/')
            .expect(200)
        expect(res.body).toEqual({
            statusCode: 200,
            message: 'Hello World!',
        })
    })

    it('GET /status 返回服务信息', async () => {
        const res = await request(baseUrl)
            .get('/status')
            .expect(200)
        expect(res.body).toEqual(expect.objectContaining({
            name,
            version,
            nodeVersion: process.versions.node,
        }))
    })

    it('GET /error 返回统一格式的 500 响应', async () => {
        const res = await request(baseUrl)
            .get('/error')
            .expect(500)
        expect(res.body).toEqual({
            statusCode: 500,
            message: '服务器出现异常',
        })
    })

    it('GET /async-error 返回统一格式的 500 响应', async () => {
        const res = await request(baseUrl)
            .get('/async-error')
            .expect(500)
        expect(res.body).toEqual({
            statusCode: 500,
            message: '服务器出现异步异常',
        })
    })
})
