// 元数据键定义, 这里是自定义的 key 值, 所以必须是 Symbol
export const SERVICE_METADATA = Symbol('service_metadata');
export const CONTROLLER_METADATA = Symbol('controller_metadata');
export const ROUTE_METADATA = Symbol('route_metadata');
export const INJECT_METADATA = Symbol('inject_metadata');
export const PARAM_METADATA = Symbol('param_metadata');
export const MIDDLEWARE_METADATA = Symbol('middleware_metadata');

// 设计时类型信息, typescript 规定的key值 , 所以这些允许为字符串
export const DESIGN_PARAMTYPES = 'design:paramtypes';
export const DESIGN_TYPE = 'design:type';
export const DESIGN_RETURNTYPE = 'design:returntype';
