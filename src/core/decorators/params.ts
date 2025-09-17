import 'reflect-metadata';
import { PARAM_METADATA } from '../metadata-keys';
import { ParamMetadata } from '../types';

/**
 * 创建参数装饰器的工厂函数
 */
function createParamDecorator(type: ParamMetadata['type'], name?: string) {
  return function (target: any, propertyKey: string, parameterIndex: number) {
    const existingParams: ParamMetadata[] = Reflect.getMetadata(PARAM_METADATA, target, propertyKey) || [];
    
    existingParams[parameterIndex] = {
      type,
      name,
      index: parameterIndex,
    };
    
    Reflect.defineMetadata(PARAM_METADATA, existingParams, target, propertyKey);
  };
}

/**
 * 注入请求体
 */
export function Body() {
  return createParamDecorator('body');
}

/**
 * 注入路径参数
 * @param name 参数名称
 */
export function Param(name: string) {
  return createParamDecorator('param', name);
}

/**
 * 注入查询参数
 * @param name 参数名称
 */
export function Query(name?: string) {
  return createParamDecorator('query', name);
}

/**
 * 注入请求头
 * @param name 头部名称
 */
export function Header(name: string) {
  return createParamDecorator('header', name);
}

/**
 * 注入 Koa 上下文对象
 */
export function Ctx() {
  return createParamDecorator('ctx');
}