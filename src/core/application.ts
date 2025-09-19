import Koa from 'koa';
import Router from 'koa-router';
import bodyParser from 'koa-bodyparser';
import cors from 'koa-cors';
import logger from 'koa-logger';
import { Container } from './container';
import { 
  Constructor, 
  ApplicationConfig, 
  ControllerMetadata, 
  RouteMetadata, 
  ParamMetadata 
} from './types';
import { 
  CONTROLLER_METADATA, 
  ROUTE_METADATA, 
  PARAM_METADATA, 
  DESIGN_PARAMTYPES
} from './metadata-keys';

export class Application {
  private app: Koa;
  private router: Router;
  private container: Container;
  private config: ApplicationConfig;

  constructor(config: ApplicationConfig = {}) {
    this.app = new Koa();
    this.router = new Router();
    this.container = new Container();
    this.config = {
      port: 3000,
      cors: true,
      bodyParser: true,
      logger: true,
      prefix: '/api',
      ...config,
    };

    this.setupMiddlewares();
  }

  /**
   * 设置中间件
   */
  private setupMiddlewares(): void {
    // 错误处理中间件
    this.app.use(async (ctx, next) => {
      try {
        await next();
      } catch (err: any) {
        ctx.status = err.status || 500;
        ctx.body = {
          error: err.message,
          status: ctx.status,
          timestamp: new Date().toISOString(),
        };
        console.error('Application Error:', err);
      }
    });

    // 日志中间件
    if (this.config.logger) {
      this.app.use(logger());
    }

    // CORS 中间件
    if (this.config.cors) {
      this.app.use(cors());
    }

    // 请求体解析中间件
    if (this.config.bodyParser) {
      this.app.use(bodyParser());
    }
  }

  /**
   * 注册服务
   */
  registerService<T>(target: Constructor<T>): void {
    // @ts-ignore
    this.container.autoRegister(target);
  }

  /**
   * 注册控制器
   */
  registerController<T extends Constructor>(ControllerClass: T): void {
    console.log(`🎮 Registering controller: ${ControllerClass.name}`);
    
    const controllerMetadata: ControllerMetadata = Reflect.getMetadata(CONTROLLER_METADATA, ControllerClass);
    console.log(controllerMetadata, "controllerMetadata");
    
    if (!controllerMetadata) {
      throw new Error(`Class ${ControllerClass.name} is not marked with @Controller decorator`);
    }

    // 注册控制器为服务, 因为控制器里也需要依赖注入, 并且路由也需要到它 , 所以需要注册为服务
    this.container.autoRegister(ControllerClass);

    // 获取路由元数据
    const routes: RouteMetadata[] = Reflect.getMetadata(ROUTE_METADATA, ControllerClass) || [];
    console.log(`📍 Found ${routes.length} routes in ${ControllerClass.name}`);

    // 注册路由
    routes.forEach(route => {
      const controllerPath = controllerMetadata.path.endsWith('/') 
        ? controllerMetadata.path.slice(0, -1) 
        : controllerMetadata.path;
      let routePath = route.path.startsWith('/') ? route.path : `/${route.path}`;
      // 如果方法路径是根路径('/')，则不追加，避免生成尾随斜杠
      if (routePath === '/') {
        routePath = '';
      }
      const fullPath = `${controllerPath}${routePath}`.replace(/\/+/g, '/');
      
      console.log(`📌 Registering route: ${route.method.toUpperCase()} ${fullPath}`);
      
      // @ts-ignore
      this.router[route.method](fullPath, ...route.middlewares, async (ctx, next) => {
        
        try {
          const controllerInstance = this.container.get(ControllerClass);
          // @ts-ignore
          const handler = controllerInstance[route.propertyKey];
          
          if (typeof handler !== 'function') {
            throw new Error(`Handler ${route.propertyKey} is not a function`);
          }

          // 解析方法参数
          const args = this.resolveMethodParameters(ctx, ControllerClass, route.propertyKey);
          
          // 执行处理器
          const result = await handler.apply(controllerInstance, args);
          
          // 设置响应
          if (result !== undefined) {
            ctx.body = result;
          }
        } catch (error) {
          console.error(`Error in ${ControllerClass.name}.${route.propertyKey}:`, error);
          throw error;
        }
      });
    });
  }

  /**
   * 解析方法参数, 意思就是解析  Body Header Post Ctx 等等
   */
  private resolveMethodParameters(ctx: Koa.Context, target: Constructor, propertyKey: string): any[] {
    const paramMetadata: ParamMetadata[] = Reflect.getMetadata(PARAM_METADATA, target.prototype, propertyKey) || [];
    const paramTypes = Reflect.getMetadata(DESIGN_PARAMTYPES, target.prototype, propertyKey) || [];
    const args: any[] = new Array(paramTypes.length);
    paramMetadata.forEach(param => {
      switch (param.type) {
        case 'body':
          args[param.index] = ctx.request.body;
          break;
        case 'param':
          args[param.index] = param.name ? ctx.params[param.name] : ctx.params;
          break;
        case 'query':
          args[param.index] = param.name ? ctx.query[param.name] : ctx.query;
          break;
        case 'header':
          args[param.index] = param.name ? ctx.headers[param.name.toLowerCase()] : ctx.headers;
          break;
        case 'ctx':
          args[param.index] = ctx;
          break;
      }
    });
    return args;
  }

  /**
   * 使用中间件
   */
  use(middleware: Koa.Middleware): void {
    this.app.use(middleware);
  }

  /**
   * 获取容器实例
   */
  getContainer(): Container {
    return this.container;
  }

  /**
   * 启动应用
   */
  async listen(port?: number): Promise<void> {
    const serverPort = port || this.config.port || 3000;
    
    // 注册路由
    if (this.config.prefix) {
      this.router.prefix(this.config.prefix);
    }
    this.app.use(this.router.routes());
    this.app.use(this.router.allowedMethods());

    return new Promise((resolve) => {
      this.app.listen(serverPort, () => {
        console.log(`🚀 Server is running on port ${serverPort}`);
        console.log(`📡 API prefix: ${this.config.prefix || '/'}`);
        resolve();
      });
    });
  }

  /**
   * 获取 Koa 应用实例
   */
  getApp(): Koa {
    return this.app;
  }
}