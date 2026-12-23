import { jest } from '@jest/globals'
import { sleep, timeFormat } from './helper.js'

describe('helper', () => {
    describe('sleep', () => {
        it('在指定时间后 resolve', async () => {
            jest.useFakeTimers()
            try {
                let done = false
                const promise = sleep(1000).then(() => {
                    done = true
                })
                expect(done).toBe(false)
                await jest.advanceTimersByTimeAsync(1000)
                await promise
                expect(done).toBe(true)
            } finally {
                jest.useRealTimers()
            }
        })
    })

    describe('timeFormat', () => {
        it('默认按东八区格式化毫秒时间戳', () => {
            expect(timeFormat(new Date('2024-01-01T00:00:00.000Z'))).toBe('2024-01-01 08:00:00.000')
        })

        it('自动识别 10 位秒级时间戳', () => {
            expect(timeFormat(1704067200)).toBe('2024-01-01 08:00:00.000')
        })

        it('支持自定义格式化模板', () => {
            expect(timeFormat(new Date('2024-01-01T00:00:00.000Z'), 'YYYY/MM/DD')).toBe('2024/01/01')
        })

        it('默认使用当前时间', () => {
            jest.useFakeTimers()
            jest.setSystemTime(new Date('2024-01-01T00:00:00.000Z'))
            try {
                expect(timeFormat()).toBe('2024-01-01 08:00:00.000')
            } finally {
                jest.useRealTimers()
            }
        })
    })
})
