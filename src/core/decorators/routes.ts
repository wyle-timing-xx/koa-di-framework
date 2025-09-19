import 'reflect-metadata';
import { ROUTE_METADATA } from '../metadata-keys';
import { RouteMetadata, Middleware, HttpMethod } from '../types';

/**
 * 创建路由装饰器的工厂函数
 * @param method HTTP 方法
 */
function createRouteDecorator(method: HttpMethod) {
  return function (path: string = '', ...middlewares: Middleware[]) {
    /**
     * target class 原型类
     * propertyKey 目前应用在 [HTTP 方法装饰器], 所以这里我们理解为 functionName 即可
    */
    return function (target: any, propertyKey: string, descriptor: PropertyDescriptor) {
      const routes: RouteMetadata[] = Reflect.getMetadata(ROUTE_METADATA, target.constructor) || [];
      
      routes.push({
        method,
        path: path.startsWith('/') ? path : `/${path}`,
        propertyKey,
        middlewares,
      });
      
      Reflect.defineMetadata(ROUTE_METADATA, routes, target.constructor);
    };
  };
}

// HTTP 方法装饰器
export const Get = createRouteDecorator(HttpMethod.GET);
export const Post = createRouteDecorator(HttpMethod.POST);
export const Put = createRouteDecorator(HttpMethod.PUT);
export const Delete = createRouteDecorator(HttpMethod.DELETE);
export const Patch = createRouteDecorator(HttpMethod.PATCH);
export const Head = createRouteDecorator(HttpMethod.HEAD);
export const Options = createRouteDecorator(HttpMethod.OPTIONS);