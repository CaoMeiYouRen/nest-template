import { Controller } from '@nestjs/common'
import { ApiTags } from '@nestjs/swagger'
import { Crud } from 'nestjs-mongoose-crud'
import { InjectModel } from 'nestjs-typegoose-next'
import { User, type UserModel } from '../../db/models/User.model.js'

// nestjs-typegoose-next 的参数装饰器类型未包含构造函数参数的 undefined key，这里显式收敛为 ParameterDecorator
const InjectUserModel = InjectModel(User) as ParameterDecorator

@Crud({
    model: User,
})
@ApiTags('user')
@Controller('user')
export class UserController {
    constructor(@InjectUserModel private readonly model: UserModel) {
    }
}
