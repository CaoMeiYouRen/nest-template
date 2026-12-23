import { jest } from '@jest/globals'
import { Inject } from '@nestjs/common'
import { Test } from '@nestjs/testing'

jest.unstable_mockModule('nestjs-mongoose-crud', () => ({
    Crud: () => () => undefined,
}))
jest.unstable_mockModule('nestjs-typegoose-next', () => ({
    InjectModel: () => Inject('UserModel'),
}))

const { UserController } = await import('./user.controller.js')

describe('UserController', () => {
    it('可通过 UserModel 注入并实例化', async () => {
        const model = { find: () => [] }
        const moduleRef = await Test.createTestingModule({
            controllers: [UserController],
            providers: [
                { provide: 'UserModel', useValue: model },
            ],
        }).compile()

        const controller = moduleRef.get(UserController)
        expect(controller).toBeInstanceOf(UserController)
        expect((controller as unknown as { model: unknown }).model).toBe(model)
    })
})
