import { jest } from '@jest/globals'
import { CallHandler } from '@nestjs/common'
import { NEVER, firstValueFrom, of, catchError } from 'rxjs'
import { HttpError } from '../models/HttpError.js'
import { TIMEOUT } from '../app.config.js'
import { TimeoutInterceptor } from './timeout.interceptor.js'

describe('TimeoutInterceptor', () => {
    const interceptor = new TimeoutInterceptor()

    function createHandler(observable: ReturnType<CallHandler['handle']>) {
        return {
            handle: () => observable,
        } as CallHandler
    }

    it('正常请求原样返回', async () => {
        const result = await firstValueFrom(interceptor.intercept({} as any, createHandler(of({ ok: true }))))
        expect(result).toEqual({ ok: true })
    })

    it('超时后转为 408 错误', async () => {
        jest.useFakeTimers()
        try {
            const promise = firstValueFrom(
                interceptor.intercept({} as any, createHandler(NEVER)).pipe(
                    catchError((error) => of(error)),
                ),
            )
            jest.advanceTimersByTime(TIMEOUT + 1)
            const error = await promise
            expect(error).toBeInstanceOf(HttpError)
            expect(error.getStatus()).toBe(408)
            expect(error.message).toBe('请求超时')
        } finally {
            jest.useRealTimers()
        }
    })
})
