import { PORT, __DEV__, TRUST_PROXY } from './app.config'
import path from 'path'
import moduleAlias from 'module-alias'
moduleAlias.addAlias('@', path.join(__dirname, './'))
import { NestFactory } from '@nestjs/core'
import { SwaggerModule, DocumentBuilder } from '@nestjs/swagger'
import { NestExpressApplication } from '@nestjs/platform-express'
import helmet from 'helmet'
import { ValidationPipe } from '@nestjs/common'
import { consoleLogger, fileLogger } from './middlewares/logger.middleware'
import { TimeoutInterceptor } from './interceptors/timeout.interceptor'
import { limiter } from './middlewares/limit.middleware'
import { AllExceptionsFilter } from './filters/all-exceptions.filter'
import { AppModule } from './app.module'

/**
 * 创建应用并完成全局中间件、过滤器、拦截器、管道的装配。
 * 抽成独立函数便于测试直接启动完整应用。
 *
 * @author CaoMeiYouRen
 * @export
 * @returns
 */
export async function createApp() {
    const app = await NestFactory.create<NestExpressApplication>(AppModule)
    if (__DEV__) {
        const options = new DocumentBuilder()
            .setTitle('nest template docs')
            .setDescription('nest template docs')
            .setVersion('0.1.0')
            // .addBearerAuth()
            .build()
        const document = SwaggerModule.createDocument(app, options)
        SwaggerModule.setup('docs', app, document)
    }
    app.enableCors({})
    app.set('trust proxy', TRUST_PROXY)
    app.use(limiter)
    app.use(helmet({}))
    app.use(fileLogger)
    app.use(consoleLogger)
    app.useGlobalFilters(new AllExceptionsFilter())
    app.useGlobalInterceptors(new TimeoutInterceptor())
    app.useGlobalPipes(new ValidationPipe())

    return app
}

export async function bootstrap() {
    const app = await createApp()
    await app.listen(PORT)
    console.log(`Docs http://127.0.0.1:${PORT}/docs`)
    return app
}

if (require.main === module) {
    bootstrap()
}
