import { Injectable } from '../core/decorators/injectable';
import { Controller } from '../core/decorators/controller';
import { Get } from '../core/decorators/routes';
import { Ctx } from '../core/decorators/params';
import { LoggerService } from '../services/logger.service';
import { Context } from 'koa';

@Injectable()
@Controller('/health')
export class HealthController {
  constructor(private logger: LoggerService) {}

  @Get()
  async checkHealth(@Ctx() ctx: Context) {
    this.logger.info('Health check requested');
    
    const healthInfo = {
      status: 'ok',
      timestamp: new Date().toISOString(),
      uptime: process.uptime(),
      memory: process.memoryUsage(),
      version: process.version,
      environment: process.env.NODE_ENV || 'development',
    };

    ctx.status = 200;
    return healthInfo;
  }

  @Get('/ping')
  async ping() {
    return { message: 'pong' };
  }
}