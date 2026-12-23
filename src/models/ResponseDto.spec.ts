import { ResponseDto } from './ResponseDto.js'

describe('ResponseDto', () => {
    it('无参时所有字段为空', () => {
        const dto = new ResponseDto()
        expect(dto.statusCode).toBeUndefined()
        expect(dto.message).toBeUndefined()
        expect(dto.data).toBeUndefined()
    })

    it('拷贝传入的字段', () => {
        const dto = new ResponseDto({
            statusCode: 200,
            message: 'Hello World!',
            data: { id: 1 },
        })
        expect(dto.statusCode).toBe(200)
        expect(dto.message).toBe('Hello World!')
        expect(dto.data).toEqual({ id: 1 })
    })
})
