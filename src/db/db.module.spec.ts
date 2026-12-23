import { jest } from '@jest/globals'

type ForRootAsyncOptions = {
    useFactory: () => { uri: string }
}

let capturedOptions: ForRootAsyncOptions | undefined

jest.unstable_mockModule('nestjs-typegoose-next', () => ({
    TypegooseModule: {
        forFeature: () => ({ module: class { }, providers: [] }),
        forRootAsync: (options: ForRootAsyncOptions) => {
            capturedOptions = options
            return { module: class { }, providers: [] }
        },
    },
}))

const { DbModule, createTypegooseOptions } = await import('./db.module.js')

describe('DbModule', () => {
    it('加载模块元数据且保留数据模型导入', () => {
        const imports = Reflect.getMetadata('imports', DbModule) as unknown[]
        expect(Array.isArray(imports)).toBe(true)
        expect(imports.length).toBe(2)
        expect(capturedOptions).toBeDefined()
    })

    it('生成连接选项并校验 MONGODB_URL', () => {
        expect(createTypegooseOptions('mongodb://127.0.0.1:27017/test', 'user', 'pass')).toEqual({
            uri: 'mongodb://127.0.0.1:27017/test',
            auth: {
                username: 'user',
                password: 'pass',
            },
        })
        expect(() => createTypegooseOptions(undefined)).toThrow('MONGODB_URL 未配置')
    })
})
