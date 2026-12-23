import { readFileSync } from 'node:fs'
import { jest } from '@jest/globals'
import { AppController } from './app.controller.js'
import { AppService } from './app.service.js'
import { HttpError } from './models/HttpError.js'

const { name, version } = JSON.parse(readFileSync(new URL('../package.json', import.meta.url), 'utf-8')) as { name: string, version: string }

describe('AppController', () => {
    let appController: AppController

    beforeEach(() => {
        appController = new AppController(new AppService())
    })

    it('/ 返回问候语', () => {
        expect(appController.getHello()).toEqual({
            statusCode: 200,
            message: 'Hello World!',
        })
    })

    it('/error 抛出 500 错误', () => {
        expect(() => appController.getError()).toThrow(HttpError)
        expect(() => appController.getError()).toThrow('服务器出现异常')
        try {
            appController.getError()
        } catch (error) {
            expect((error as HttpError).getStatus()).toBe(500)
        }
    })

    it('/async-error 抛出 500 异步错误', async () => {
        await expect(appController.getAsyncError()).rejects.toThrow('服务器出现异步异常')
        await expect(appController.getAsyncError()).rejects.toBeInstanceOf(HttpError)
    })

    it('/status 返回服务基本信息', async () => {
        const result = await appController.getStatus()
        expect(result).toEqual(expect.objectContaining({
            name,
            version,
            nodeVersion: process.versions.node,
        }))
        expect(typeof result.type).toBe('string')
        expect(typeof result.hostname).toBe('string')
    })

    it('/timeout 等待 11 秒后返回提示信息', async () => {
        jest.useFakeTimers()
        try {
            const promise = appController.timeout()
            await jest.advanceTimersByTimeAsync(11 * 1000)
            await expect(promise).resolves.toEqual({
                message: '测试请求超时',
            })
        } finally {
            jest.useRealTimers()
        }
    })
})
