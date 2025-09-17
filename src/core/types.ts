import { Context, Next } from 'koa';

export type Constructor<T = {}> = new (...args: any[]) => T;
export type ServiceIdentifier<T = any> = Constructor<T> | string | symbol;
export type Middleware = (ctx: Context, next: Next) => Promise<any>;

export interface ServiceMetadata {
  identifier: ServiceIdentifier;
  singleton: boolean;
  factory?: () => any;
  dependencies?: ServiceIdentifier[];
}

export interface ControllerMetadata {
  path: string;
  target: Constructor;
}

export interface RouteMetadata {
  method: string;
  path: string;
  propertyKey: string;
  middlewares: Middleware[];
}

export interface ParamMetadata {
  type: 'body' | 'param' | 'query' | 'header' | 'ctx';
  name?: string;
  index: number;
}

export interface ApplicationConfig {
  port?: number;
  cors?: boolean;
  bodyParser?: boolean;
  logger?: boolean;
  prefix?: string;
}

export interface DIContainer {
  get<T>(identifier: ServiceIdentifier<T>): T;
  register<T>(identifier: ServiceIdentifier<T>, target: Constructor<T>, options?: Partial<ServiceMetadata>): void;
  has(identifier: ServiceIdentifier): boolean;
}

export enum HttpMethod {
  GET = 'get',
  POST = 'post',
  PUT = 'put',
  DELETE = 'delete',
  PATCH = 'patch',
  HEAD = 'head',
  OPTIONS = 'options'
}