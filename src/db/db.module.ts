import { Global, Module } from '@nestjs/common'
import { TypegooseModule } from 'nestjs-typegoose-next'
import { MONGODB_URL, MONGODB_USER, MONGODB_PASSWORD } from '../app.config.js'
import { User } from './models/User.model.js'

const models = TypegooseModule.forFeature([
    User,
])

export function createTypegooseOptions(uri: string | undefined, username?: string, password?: string) {
    if (!uri) {
        throw new Error('MONGODB_URL 未配置')
    }
    return {
        uri,
        auth: {
            username,
            password,
        },
    }
}

@Global()
@Module({
    imports: [
        models,
        TypegooseModule.forRootAsync({
            imports: [],
            useFactory() {
                return createTypegooseOptions(MONGODB_URL, MONGODB_USER, MONGODB_PASSWORD)
            },
        }),
    ],
    exports: [
        models,
    ],
})
export class DbModule { }
