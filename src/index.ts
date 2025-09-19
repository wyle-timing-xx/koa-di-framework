import 'reflect-metadata';
import { Application } from './core';
import { UserService } from './services/user.service';
import { LoggerService } from './services/logger.service';
import { UserController } from './controllers/user.controller';
import { HealthController } from './controllers/health.controller';
import { authMiddleware } from './middlewares/auth.middleware';

async function bootstrap() {
  console.log('🚀 Starting application...');
  
  // 创建应用实例
  const app = new Application({
    port: parseInt(process.env.PORT || '3000'),
    cors: true,
    bodyParser: true,
    logger: true,
    prefix: '/api/v1',
  });

  // 注册服务（先注册依赖的服务）
  console.log('📦 Registering services...');
  app.registerService(LoggerService);
  app.registerService(UserService);

  // 注册控制器
  console.log('🎮 Registering controllers...');
  app.registerController(HealthController);
  // app.registerController(UserController);

  // 添加全局中间件
  console.log('⚙️  Setting up middlewares...');
  app.use(async (ctx, next) => {
    const start = Date.now();
    console.log(`📥 ${ctx.method} ${ctx.path}`);
    await next();
    const ms = Date.now() - start;
    ctx.set('X-Response-Time', `${ms}ms`);
    console.log(`📤 ${ctx.method} ${ctx.path} - ${ctx.status} - ${ms}ms`);
  });

  // 可以为特定路由添加认证中间件
  // app.use(authMiddleware);

  // 启动服务器
  console.log('🔥 Starting server...');
  await app.listen();
  
  console.log('🎉 Application started successfully!');
  console.log('📚 Available endpoints:');
  console.log('  GET    /api/v1/health');
  console.log('  GET    /api/v1/health/ping');
  console.log('  GET    /api/v1/users');
  console.log('  GET    /api/v1/users/:id');
  console.log('  POST   /api/v1/users');
  console.log('  PUT    /api/v1/users/:id');
  console.log('  DELETE /api/v1/users/:id');
  console.log('');
  console.log('💡 Test the health endpoint: curl http://localhost:3000/api/v1/health');
}

// 错误处理
process.on('uncaughtException', (error) => {
  console.error('Uncaught Exception:', error);
  process.exit(1);
});

process.on('unhandledRejection', (reason, promise) => {
  console.error('Unhandled Rejection at:', promise, 'reason:', reason);
  process.exit(1);
});

// 启动应用
bootstrap().catch((error) => {
  console.error('Failed to start application:', error);
  process.exit(1);
});