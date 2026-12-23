import { jest } from '@jest/globals'
import { ArgumentsHost, Logger } from '@nestjs/common'

jest.unstable_mockModule('../app.config.js', () => ({ __DEV__: true }))
const { AllExceptionsFilter } = await import('./all-exceptions.filter.js')
type Filter = InstanceType<typeof AllExceptionsFilter>

describe('AllExceptionsFilter（开发环境）', () => {
    let filter: Filter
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

    it('普通 Error 保留 message 与 stack 便于本地排查', () => {
        const error = new Error('数据库连接失败')
        filter.catch(error, host)
        expect(status).toHaveBeenCalledWith(500)
        expect(json).toHaveBeenCalledWith({
            statusCode: 500,
            message: '数据库连接失败',
            stack: error.stack,
        })
    })
})
