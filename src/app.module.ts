import { Module } from '@nestjs/common'
import { AppController } from './app.controller.js'
import { AppService } from './app.service.js'
import { CommonModule } from './common/common.module.js'
import { UserService } from './services/user/user.service.js'

@Module({
    imports: [
        CommonModule,
        // DbModule,
    ],
    controllers: [
        AppController,
        // UserController,
    ],
    providers: [AppService, UserService],
})
export class AppModule { }
