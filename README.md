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

## 项目详细介绍

### 项目概述

这是一个我基于 Koa 和 TypeScript 开发的轻量级依赖注入框架。项目的核心理念是通过装饰器模式实现类似于 Spring Boot 或 NestJS 的开发体验，但保持 Koa 的轻量级特性。

### 技术栈与架构设计

- **核心框架**: Koa.js - 选择它是因为其洋葱模型的中间件机制和轻量级特性
- **语言**: TypeScript - 提供类型安全和装饰器支持
- **元编程**: reflect-metadata - 实现装饰器元数据的存储和读取
- **架构模式**: 依赖注入容器 + 装饰器驱动 + 分层架构

### 核心功能模块

#### 1. 依赖注入容器 (Container)

```typescript
// 核心实现思路
class Container {
  private services = new Map();
  private instances = new Map(); // 单例缓存
  
  register(token, constructor) {
    this.services.set(token, constructor);
  }
  
  get(token) {
    // 检查单例缓存
    // 解析构造函数依赖
    // 递归创建依赖实例
  }
}
```

#### 2. 装饰器系统

- `@Injectable`: 标记服务可注入
- `@Controller`: 定义控制器和路由前缀
- `@Get/@Post/@Put/@Delete`: HTTP 方法路由
- `@Body/@Param/@Query`: 参数注入

#### 3. 应用生命周期管理

从启动到请求处理的完整流程控制，包括服务注册、路由注册、中间件设置等。

---

## 面试问答环节

### Q1: 为什么选择自己实现依赖注入框架，而不是使用现有的如 NestJS？

**A**: 主要考虑几个方面：

1. **学习目的**: 深入理解依赖注入的底层实现原理
2. **性能考虑**: NestJS 基于 Express，我们项目需要 Koa 的性能优势
3. **轻量级需求**: 现有框架功能过于庞大，我们只需要核心的 DI 功能
4. **定制化**: 可以根据具体业务需求进行优化和扩展

**技术深度体现**: 这展现了我对框架底层原理的理解和手动实现复杂系统的能力。

### Q2: 你的依赖注入容器是如何解决循环依赖问题的？

**A**: 目前的实现还没有完整的循环依赖检测，这是一个可以改进的点。解决方案有几种：

```typescript
// 1. 惰性注入 - 使用工厂函数
@Injectable()
class ServiceA {
  constructor(@Inject(() => ServiceB) private serviceB) {}
}

// 2. 循环检测
class Container {
  private resolving = new Set();
  
  get(token) {
    if (this.resolving.has(token)) {
      throw new Error(`Circular dependency detected: ${token}`);
    }
    this.resolving.add(token);
    // ... 创建实例
    this.resolving.delete(token);
  }
}
```

**展现思考**: 承认当前实现的不足，同时提出具体的解决方案。

### Q3: 装饰器的元数据是如何存储和读取的？请详细说明。

**A**: 使用 `reflect-metadata` 库：

```typescript
// 存储元数据
export function Controller(path: string = '') {
  return function(target: any) {
    Reflect.defineMetadata(CONTROLLER_METADATA, { path }, target);
  };
}

// 读取元数据
const controllerMeta = Reflect.getMetadata(CONTROLLER_METADATA, ControllerClass);
const routes = Reflect.getMetadata(ROUTE_METADATA, ControllerClass) || [];
```

**关键点**:

1. 元数据存储在构造函数或原型上
2. 使用唯一的 Symbol 作为键避免冲突
3. 参数装饰器需要特别处理 `parameterIndex`

### Q4: 请求处理的完整流程是怎样的？性能瓶颈在哪里？

**A**: 流程如下：

1. **HTTP 请求到达** → Koa 中间件链
2. **路由匹配** → Koa Router 找到对应处理器
3. **依赖注入** → Container.get() 获取控制器实例
4. **参数解析** → 根据装饰器元数据从 ctx 提取参数
5. **方法执行** → 调用控制器方法
6. **响应返回** → 设置 ctx.body

**性能瓶颈**:

- 每次请求都会进行元数据读取（可以在启动时缓存）
- 参数解析过程中的类型转换
- 依赖实例创建（已通过单例模式优化）

### Q5: 如果要支持异步中间件和装饰器，你会怎么设计？

**A**:

```typescript
// 异步装饰器
export function AsyncValidate(schema: any) {
  return function(target: any, propertyKey: string, descriptor: PropertyDescriptor) {
    const originalMethod = descriptor.value;
  
    descriptor.value = async function(...args: any[]) {
      await validateAsync(schema, args[0]); // 异步验证
      return originalMethod.apply(this, args);
    };
  };
}

// 异步中间件支持
class Application {
  async registerController(ControllerClass) {
    // 预处理所有异步装饰器
    await this.preprocessAsyncDecorators(ControllerClass);
    // 正常注册流程
  }
}
```

### Q6: 如何保证类型安全？特别是在运行时的依赖注入过程中？

**A**:

1. **编译时检查**: TypeScript 的静态类型检查
2. **运行时验证**:

```typescript
class Container {
  get<T>(token: Constructor<T>): T {
    // 类型保护
    const instance = this.createInstance(token);
    if (!(instance instanceof token)) {
      throw new TypeError(`Expected instance of ${token.name}`);
    }
    return instance;
  }
}
```

3. **装饰器类型约束**: 使用泛型确保参数类型正确

### Q7: 项目的可扩展性如何？如果要添加新功能怎么办？

**A**:
设计了良好的扩展点：

```typescript
// 1. 中间件扩展
app.use(customMiddleware);

// 2. 装饰器扩展
export function Cache(ttl: number) {
  return function(target: any, propertyKey: string) {
    // 实现缓存逻辑
  };
}

// 3. 容器扩展
container.registerFactory('DATABASE', () => new Database());

// 4. 插件系统
class Application {
  use(plugin: Plugin) {
    plugin.install(this);
  }
}
```

### Q8: 在生产环境中，这个框架可能遇到什么问题？

**A**:

1. **内存泄漏**: 单例服务如果持有大量数据
2. **启动时间**: 大量服务注册时的反射操作
3. **错误处理**: 需要更完善的错误边界
4. **监控**: 缺少性能指标和链路追踪
5. **测试**: 需要更好的 mock 和测试工具支持

**解决方案**:

- 添加内存监控和清理机制
- 实现服务懒加载
- 集成 APM 工具
- 提供测试实用工具

### Q9: 相比于其他主流框架，你的实现有什么优势和劣势？

**A**:
**优势**:

- 轻量级，启动快
- 基于 Koa，性能好
- 代码简洁，易于理解和定制
- TypeScript 原生支持

**劣势**:

- 生态不如成熟框架丰富
- 缺少高级功能（如微服务支持、ORM 集成等）
- 社区支持有限
- 需要更多的生产环境验证

### Q10: 如果让你重新设计这个项目，你会做哪些改进？

**A**:

1. **架构层面**:

   - 引入插件系统，提高可扩展性
   - 分离核心和扩展功能
   - 支持多种依赖注入模式（构造函数、属性、方法注入）
2. **性能优化**:

   - 元数据预编译和缓存
   - 服务懒加载和作用域管理
   - 更高效的路由匹配算法
3. **开发体验**:

   - 更完善的 CLI 工具
   - 代码生成器
   - 更好的错误提示和调试支持
4. **生产特性**:

   - 配置管理系统
   - 健康检查和监控
   - 更完善的日志系统

---

## 为什么 services 和 controller 同时需要 autoRegister 和 @Injectable 呢

核心原因是两者的职责不同

1. @Injectable 是负责标记用的, 告诉框架, 这个类是可以被依赖注入的, 但是不会被注册, 因为需要符合框架的单一原则
2. autoRegister 是负责将传进来的服务, 注册到容器里面去, 供全局使用
