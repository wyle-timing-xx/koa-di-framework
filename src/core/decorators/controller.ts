import 'reflect-metadata';
import { CONTROLLER_METADATA } from '../metadata-keys';
import { Constructor, ControllerMetadata } from '../types';

/**
 * 控制器装饰器
 * @param path 基础路径
 */
export function Controller(path: string = '') {
  return function <T extends Constructor>(target: T) {
    const metadata: ControllerMetadata = {
      path: path.startsWith('/') ? path : `/${path}`,
      target,
    };
    
    Reflect.defineMetadata(CONTROLLER_METADATA, metadata, target);
    return target;
  };
}