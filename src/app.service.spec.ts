import { AppService } from './app.service.js'

describe('AppService', () => {
    const appService = new AppService()

    it('getHello 返回统一的响应结构', () => {
        expect(appService.getHello()).toEqual({
            statusCode: 200,
            message: 'Hello World!',
        })
    })
})
