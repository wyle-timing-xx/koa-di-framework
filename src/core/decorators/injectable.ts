import 'reflect-metadata';
import { Constructor, ServiceMetadata, ServiceIdentifier } from '../types';
import { SERVICE_METADATA, DESIGN_PARAMTYPES, DESIGN_TYPE } from '../metadata-keys';

/**
 * 标记类为可注入的服务
 * @param options 配置选项
 */
export function Injectable(options: { singleton?: boolean } = {}) {
  return function <T extends Constructor>(target: T) {
    // 获取构造函数的参数的类型(数组的形式返回), 比如定义了 constructor(private a?: string); 那么就获取到 a 的string类型
    const paramTypes = Reflect.getMetadata(DESIGN_PARAMTYPES, target) || [];
    
    const metadata: ServiceMetadata = {
      identifier: target,
      singleton: options.singleton !== false, // 默认单例
      dependencies: paramTypes,
    };
    
    Reflect.defineMetadata(SERVICE_METADATA, metadata, target);
    return target;
  };
}

/**
 * 注入依赖装饰器
 * @param token 服务标识符
 */
export function Inject(token?: ServiceIdentifier) {
  return function (target: any, propertyKey: string | symbol | undefined, parameterIndex: number) {
    const existingTokens = Reflect.getMetadata('custom:inject', target) || [];
    const tokenToUse = token || Reflect.getMetadata(DESIGN_PARAMTYPES, target)?.[parameterIndex];
    existingTokens[parameterIndex] = tokenToUse;
    Reflect.defineMetadata('custom:inject', existingTokens, target);
  };
}