import 'reflect-metadata';
import { 
  Constructor, 
  ServiceIdentifier, 
  ServiceMetadata, 
  DIContainer 
} from './types';
import { SERVICE_METADATA, DESIGN_PARAMTYPES } from './metadata-keys';

export class Container implements DIContainer {
  private services = new Map<ServiceIdentifier, Constructor>();
  private singletons = new Map<ServiceIdentifier, any>();
  private metadata = new Map<ServiceIdentifier, ServiceMetadata>();

  /**
   * 注册服务
   */
  register<T>(
    identifier: ServiceIdentifier<T>, 
    target: Constructor<T>, 
    options: Partial<ServiceMetadata> = {}
  ): void {
    const serviceMetadata: ServiceMetadata = {
      identifier,
      singleton: options.singleton !== false,
      factory: options.factory,
      dependencies: options.dependencies || Reflect.getMetadata(DESIGN_PARAMTYPES, target) || [],
    };
    // @ts-ignore
    this.services.set(identifier, target);
    this.metadata.set(identifier, serviceMetadata);
  }

  /**
   * 自动注册带有 @Injectable 装饰器的类
   */
  autoRegister<T extends Constructor>(target: T): void {
    const metadata: ServiceMetadata = Reflect.getMetadata(SERVICE_METADATA, target);
    
    if (!metadata) {
      throw new Error(`Class ${target.name} is not marked with @Injectable decorator`);
    }
    
    this.register(metadata.identifier, target, metadata);
  }

  /**
   * 获取服务实例
   */
  get<T>(identifier: ServiceIdentifier<T>): T {
    const metadata = this.metadata.get(identifier);
    
    if (!metadata) {
      throw new Error(`Service ${String(identifier)} is not registered`);
    }

    // 如果是单例且已创建，直接返回
    if (metadata.singleton && this.singletons.has(identifier)) {
      return this.singletons.get(identifier);
    }

    const instance = this.createInstance(identifier);

    // 如果是单例，缓存实例
    if (metadata.singleton) {
      this.singletons.set(identifier, instance);
    }

    return instance;
  }

  /**
   * 检查服务是否已注册
   */
  has(identifier: ServiceIdentifier): boolean {
    return this.services.has(identifier);
  }

  /**
   * 创建服务实例
   */
  private createInstance<T>(identifier: ServiceIdentifier<T>): T {
    const target = this.services.get(identifier);
    const metadata = this.metadata.get(identifier);

    if (!target || !metadata) {
      throw new Error(`Service ${String(identifier)} is not registered`);
    }

    // 如果有工厂函数，使用工厂函数创建
    if (metadata.factory) {
      return metadata.factory();
    }

    // 解析依赖
    const dependencies = this.resolveDependencies(metadata.dependencies || []);
    
    // 创建实例
    // @ts-ignore
    return new target(...dependencies);
  }

  /**
   * 解析依赖
   */
  private resolveDependencies(dependencies: ServiceIdentifier[]): any[] {
    return dependencies.map(dep => {
      if (!this.has(dep)) {
        throw new Error(`Dependency ${String(dep)} is not registered`);
      }
      return this.get(dep);
    });
  }

  /**
   * 清除所有单例实例
   */
  clear(): void {
    this.singletons.clear();
  }

  /**
   * 获取所有已注册的服务标识符
   */
  getRegisteredServices(): ServiceIdentifier[] {
    return Array.from(this.services.keys());
  }
}