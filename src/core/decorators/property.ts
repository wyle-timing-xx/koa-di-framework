// src/core/decorators/property.ts
import 'reflect-metadata';

export interface PropertyOptions {
  description?: string;
  required?: boolean;
  default?: any;
}

/**
 * 属性装饰器 - 用于生成元数据和提供属性配置
 */
export function Property(options?: PropertyOptions | string): PropertyDecorator {
  return function (target: any, propertyKey: string | symbol) {
    // 如果传入的是字符串，当作描述
    const opts: PropertyOptions = typeof options === 'string' 
      ? { description: options }
      : options || {};
    
    // // 存储属性配置元数据
    // const existingProperties = Reflect.getMetadata('custom:properties', target) || [];
    // existingProperties.push({
    //   propertyKey,
    //   ...opts
    // });
    // Reflect.defineMetadata('custom:properties', existingProperties, target);

    const type = Reflect.getMetadata('design:type', target, propertyKey);

  };
}