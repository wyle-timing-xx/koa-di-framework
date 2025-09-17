import { Context, Next } from 'koa';

/**
 * 简单的 API Key 认证中间件
 */
export const authMiddleware = async (ctx: Context, next: Next) => {
  const apiKey = ctx.headers['x-api-key'] || ctx.query.apiKey;
  
  // 这里可以实现更复杂的认证逻辑，比如 JWT 验证
  const validApiKeys = ['demo-api-key', 'test-key'];
  
  if (!apiKey || !validApiKeys.includes(apiKey as string)) {
    ctx.status = 401;
    ctx.body = {
      error: 'Unauthorized',
      message: 'Valid API key is required',
    };
    return;
  }

  // 将用户信息添加到上下文中
  ctx.state.user = {
    apiKey,
    authenticated: true,
  };

  await next();
};

/**
 * 可选认证中间件 - 不强制要求认证
 */
export const optionalAuthMiddleware = async (ctx: Context, next: Next) => {
  const apiKey = ctx.headers['x-api-key'] || ctx.query.apiKey;
  
  if (apiKey) {
    const validApiKeys = ['demo-api-key', 'test-key'];
    
    if (validApiKeys.includes(apiKey as string)) {
      ctx.state.user = {
        apiKey,
        authenticated: true,
      };
    }
  }

  await next();
};