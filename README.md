# Koa TypeScript 依赖注入框架

一个基于 Koa 和 TypeScript 的轻量级依赖注入框架，提供装饰器驱动的路由和服务管理。

## 特性

- 🎯 **装饰器驱动**: 使用装饰器来定义控制器、路由和依赖注入
- 🔄 **依赖注入**: 自动解析和注入服务依赖
- 🏗️ **模块化架构**: 清晰的项目结构和关注点分离
- 🛡️ **TypeScript**: 完整的类型安全和 IntelliSense 支持
- 🚀 **高性能**: 基于 Koa 的轻量级框架
- 🔧 **可扩展**: 易于扩展的中间件和服务系统

## 项目结构

```
src/
├── core/                   # 核心框架代码
│   ├── decorators/         # 装饰器定义
│   │   ├── injectable.ts   # @Injectable, @Inject
│   │   ├── controller.ts   # @Controller
│   │   ├── routes.ts       # @Get, @Post, etc.
│   │   └── params.ts       # @Body, @Param, etc.
│   ├── application.ts      # 应用程序类
│   ├── container.ts        # 依赖注入容器
│   ├── types.ts           # 类型定义
│   ├── metadata-keys.ts   # 元数据常量
│   └── index.ts           # 核心模块导出
├── controllers/           # 控制器
│   ├── user.controller.ts
│   └── health.controller.ts
├── services/              # 服务层
│   ├── user.service.ts
│   └── logger.service.ts
├── middlewares/           # 中间件
│   └── auth.middleware.ts
└── index.ts              # 应用入口
```

## 快速开始

### 1. 安装依赖

```bash
npm install
```

### 2. 配置环境变量

```bash
cp .env.example .env
```

### 3. 启动开发服务器

```bash
npm run dev
```

### 4. 构建生产版本

```bash
npm run build
npm start
```

## 使用指南

### 定义服务

```typescript
import { Injectable } from './core';

@Injectable()
export class UserService {
  async getUsers() {
    return [{ id: 1, name: 'John' }];
  }
}
```

### 定义控制器

```typescript
import { Injectable, Controller, Get, Post, Body, Param } from './core';
import { UserService } from './services/user.service';

@Injectable()
@Controller('/users')
export class UserController {
  constructor(private userService: UserService) {}

  @Get()
  async getAllUsers() {
    return await this.userService.getUsers();
  }

  @Get('/:id')
  async getUserById(@Param('id') id: string) {
    return await this.userService.getUserById(parseInt(id));
  }

  @Post()
  async createUser(@Body() userData: any) {
    return await this.userService.createUser(userData);
  }
}
```

### 注册服务和控制器

```typescript
import { Application } from './core';
import { UserService } from './services/user.service';
import { UserController } from './controllers/user.controller';

const app = new Application({
  port: 3000,
  prefix: '/api/v1'
});

// 注册服务
app.registerService(UserService);

// 注册控制器
app.registerController(UserController);

// 启动应用
await app.listen();
```

## 装饰器参考

### 服务装饰器

- `@Injectable(options?)` - 标记类为可注入的服务
- `@Inject(token?)` - 注入特定的依赖

### 控制器装饰器

- `@Controller(path?)` - 定义控制器和基础路径

### 路由装饰器

- `@Get(path?, ...middlewares)` - GET 请求
- `@Post(path?, ...middlewares)` - POST 请求
- `@Put(path?, ...middlewares)` - PUT 请求
- `@Delete(path?, ...middlewares)` - DELETE 请求
- `@Patch(path?, ...middlewares)` - PATCH 请求

### 参数装饰器

- `@Body()` - 注入请求体
- `@Param(name)` - 注入路径参数
- `@Query(name?)` - 注入查询参数
- `@Header(name)` - 注入请求头
- `@Ctx()` - 注入 Koa 上下文对象

## API 端点

启动服务器后，可以访问以下端点：

- `GET /api/v1/health` - 健康检查
- `GET /api/v1/health/ping` - 简单 ping
- `GET /api/v1/users` - 获取用户列表
- `GET /api/v1/users/:id` - 获取特定用户
- `POST /api/v1/users` - 创建新用户
- `PUT /api/v1/users/:id` - 更新用户
- `DELETE /api/v1/users/:id` - 删除用户

## 高级特性

### 中间件

```typescript
// 全局中间件
app.use(async (ctx, next) => {
  console.log(`${ctx.method} ${ctx.path}`);
  await next();
});

// 路由级中间件
@Get('/', authMiddleware)
async getProtectedData() {
  return { data: 'secret' };
}
```

### 依赖注入容器

```typescript
const container = app.getContainer();

// 手动注册服务
container.register('DATABASE_URL', DatabaseService);

// 获取服务实例
const dbService = container.get(DatabaseService);
```

## 贡献

欢迎提交 Issue 和 Pull Request！

## 许可证

MIT License