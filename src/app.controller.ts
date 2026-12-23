import os from 'os'
import { readFileSync } from 'node:fs'
import { Controller, Get } from '@nestjs/common'
import { AppService } from './app.service.js'
import { HttpError } from './models/HttpError.js'
import { sleep } from './utils/helper.js'

const { name, version } = JSON.parse(readFileSync(new URL('../package.json', import.meta.url), 'utf-8')) as { name: string, version: string }

@Controller()
export class AppController {
    constructor(private readonly appService: AppService) { }

    @Get('/')
    getHello() {
        return this.appService.getHello()
    }

    @Get('/error')
    getError() {
        throw new HttpError(500, '服务器出现异常')
    }

    @Get('/async-error')
    async getAsyncError() {
        throw new HttpError(500, '服务器出现异步异常')
    }

    @Get('/timeout')
    async timeout() {
        await sleep(11 * 1000)
        return {
            message: '测试请求超时',
        }
    }

    @Get('/status')
    async getStatus() {
        return {
            name,
            version,
            nodeVersion: process.versions.node,
            type: os.type(),
            hostname: os.hostname(),
        }
    }
}
