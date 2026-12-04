# nest-template

基于nest-cli脚手架生成的默认项目进行了一些修改，使得更加符合个人习惯

改动如下

1.  使用eslint替换tslint
2.  增加了一些常用的包，基本满足后端通用开发需求

## 测试

```bash
pnpm test        # 单元测试 + e2e 测试
pnpm test:unit   # 仅单元测试（src/**/*.spec.ts）
pnpm test:e2e    # 仅 e2e 测试（test/**/*.e2e-spec.ts）
```

e2e 测试通过 `src/main.ts` 导出的 `createApp()` 启动真实应用（包含全局中间件、异常过滤器、拦截器与管道），在不需要数据库的情况下验证项目能否正常启动并对外提供服务。

## 环境变量

复制 `.env.example` 为 `.env` 后按需填写，`.env` 不会进入版本库。

| 变量                                   | 说明                | 默认值            |
| -------------------------------------- | ------------------- | ----------------- |
| `PORT`                                 | 监听端口            | `3000`            |
| `TIMEOUT`                              | 请求超时时间（ms）  | `10000`           |
| `TZ`                                   | 时区                | `Asia/Shanghai`   |
| `TRUST_PROXY`                          | 反向代理层数        | `1`               |
| `MONGODB_URL`                          | MongoDB 连接地址    | -                 |
| `MONGODB_USER`                         | MongoDB 用户名      | -                 |
| `MONGODB_PASSWORD`                     | MongoDB 密码        | -                 |
