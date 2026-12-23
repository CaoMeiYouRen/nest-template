import { pathToFileURL } from 'node:url'
import { NestFactory } from '@nestjs/core'
import { SwaggerModule, DocumentBuilder } from '@nestjs/swagger'
import { NestExpressApplication } from '@nestjs/platform-express'
import helmet from 'helmet'
import { ValidationPipe } from '@nestjs/common'
import { PORT, __DEV__, TRUST_PROXY } from './app.config.js'
import { consoleLogger, fileLogger } from './middlewares/logger.middleware.js'
import { TimeoutInterceptor } from './interceptors/timeout.interceptor.js'
import { limiter } from './middlewares/limit.middleware.js'
import { AllExceptionsFilter } from './filters/all-exceptions.filter.js'
import { AppModule } from './app.module.js'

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

const entryUrl = process.argv[1] ? pathToFileURL(process.argv[1]).href : undefined
const isMainModule = entryUrl !== undefined && (import.meta.url === entryUrl || import.meta.url === `${entryUrl}.js`)

if (isMainModule) {
    bootstrap()
}
