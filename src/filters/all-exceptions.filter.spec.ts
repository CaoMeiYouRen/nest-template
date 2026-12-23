import { jest } from '@jest/globals'
import { ArgumentsHost, BadRequestException, Logger, NotFoundException } from '@nestjs/common'
import { HttpError } from '../models/HttpError.js'
import { HttpStatusCode } from '../models/HttpStatusCode.js'
import { AllExceptionsFilter } from './all-exceptions.filter.js'

describe('AllExceptionsFilter', () => {
    let filter: AllExceptionsFilter<Error>
    let status: jest.Mock
    let json: jest.Mock
    let host: ArgumentsHost

    beforeEach(() => {
        jest.spyOn(Logger.prototype, 'error').mockImplementation(() => undefined)
        json = jest.fn()
        status = jest.fn().mockReturnValue({ json })
        host = {
            switchToHttp: () => ({
                getResponse: () => ({ status }),
            }),
        } as unknown as ArgumentsHost
        filter = new AllExceptionsFilter()
    })

    afterEach(() => {
        jest.restoreAllMocks()
    })

    it('HttpError 按其状态码返回统一结构', () => {
        filter.catch(new HttpError(HttpStatusCode.INTERNAL_SERVER_ERROR, '服务器出现异常'), host)
        expect(status).toHaveBeenCalledWith(500)
        expect(json).toHaveBeenCalledWith({
            statusCode: 500,
            message: '服务器出现异常',
        })
    })

    it('HttpException 的数组 message 会被拼接', () => {
        filter.catch(new BadRequestException(['username 不能为空', 'password 不能为空']), host)
        expect(status).toHaveBeenCalledWith(400)
        expect(json).toHaveBeenCalledWith({
            statusCode: 400,
            message: 'username 不能为空, password 不能为空',
        })
    })

    it('404 保留异常自身的 message', () => {
        filter.catch(new NotFoundException(), host)
        expect(status).toHaveBeenCalledWith(404)
        expect(json).toHaveBeenCalledWith({
            statusCode: 404,
            message: 'Not Found',
        })
    })

    it('普通 Error 在生产环境兜底为 500 且不暴露内部信息', () => {
        filter.catch(new Error('数据库连接失败'), host)
        expect(status).toHaveBeenCalledWith(500)
        expect(json).toHaveBeenCalledWith({
            statusCode: 500,
            message: '服务器内部错误',
        })
    })

    it('非 Error 异常兜底为 500 通用提示', () => {
        filter.catch('unknown' as unknown as Error, host)
        expect(status).toHaveBeenCalledWith(500)
        expect(json).toHaveBeenCalledWith({
            statusCode: 500,
            message: '服务器内部错误',
        })
    })
})
