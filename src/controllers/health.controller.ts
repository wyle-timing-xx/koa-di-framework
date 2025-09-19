import { Injectable } from '../core/decorators/injectable';
import { Controller } from '../core/decorators/controller';
import { Get, Post } from '../core/decorators/routes';
import { Body, Ctx, Param, Query } from '../core/decorators/params';
import { LoggerService } from '../services/logger.service';
import { Context } from 'koa';

@Injectable()
@Controller('/health')
export class HealthController {
  constructor(private logger: LoggerService) {}

  @Get('/:id')
  async checkHealth(@Ctx() ctx: Context, @Param('id') id: string, @Query() name: number) {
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
  @Post('/submit')
  async submit(@Param("name") name: string) {
    return { message: name };
  }
}