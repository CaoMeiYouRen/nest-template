# nest-template

基于nest-cli脚手架生成的默认项目进行了一些修改，使得更加符合个人习惯

## 运行环境

- Node.js：`^22.22.3 || ^24.15.0 || >=26.0.0`
- 包管理器：pnpm（`packageManager` 已声明为 `pnpm@11.28.5`）
- 模块体系：ESM（`package.json` 中声明 `"type": "module"`），TypeScript 使用 `nodenext`；源码内相对导入需保留 `.js` 扩展名
- 框架：NestJS 12

> 迁移说明：已从 CommonJS 迁移到 ESM，移除 `@/` 路径别名与 `module-alias`；原 `@/xxx` 导入需改为带 `.js` 扩展名的相对路径。

改动如下

1.  使用eslint替换tslint
2.  增加了一些常用的包，基本满足后端通用开发需求

## 测试

```bash
pnpm run lint        # ESLint 检查
pnpm run typecheck   # TypeScript 类型检查
pnpm run build       # 构建到 dist/
pnpm run test        # 单元测试 + e2e 测试（Jest ESM）
pnpm run test:unit   # 仅单元测试（src/**/*.spec.ts）
pnpm run test:e2e    # 仅 e2e 测试（test/**/*.e2e-spec.ts）
```

e2e 测试通过 `src/main.ts` 导出的 `createApp()` 启动真实应用（包含全局中间件、异常过滤器、拦截器与管道），在不需要数据库的情况下验证项目能否正常启动并对外提供服务。

> 说明：模板默认未启用数据库与用户示例模块（`src/db`、`src/controllers/user`）。它们依赖的 `nestjs-typegoose-next`、`nestjs-mongoose-crud` 仍为面向旧版 Nest 的 CommonJS 依赖，启用前请替换为兼容 NestJS 12 的维护中依赖并补充相应测试。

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
