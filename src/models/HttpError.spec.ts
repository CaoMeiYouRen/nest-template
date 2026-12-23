import { HttpError } from './HttpError.js'
import { HttpStatusCode } from './HttpStatusCode.js'

describe('HttpError', () => {
    it('保存状态码、消息与状态文本', () => {
        const error = new HttpError(HttpStatusCode.INTERNAL_SERVER_ERROR, '服务器出现异常')
        expect(error.getStatus()).toBe(500)
        expect(error.message).toBe('服务器出现异常')
        expect(error.error).toBe('INTERNAL_SERVER_ERROR')
    })

    it('404 使用 NOT_FOUND 状态文本', () => {
        const error = new HttpError(HttpStatusCode.NOT_FOUND, '找不到资源')
        expect(error.getStatus()).toBe(404)
        expect(error.error).toBe('NOT_FOUND')
    })
})
