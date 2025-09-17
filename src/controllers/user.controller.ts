import { Injectable } from '../core/decorators/injectable';
import { Controller } from '../core/decorators/controller';
import { Get, Post, Put, Delete } from '../core/decorators/routes';
import { Body, Param, Query, Ctx } from '../core/decorators/params';
import { UserService, User } from '../services/user.service';
import { Context } from 'koa';
import { LoggerService } from '../services/logger.service';

@Injectable()
@Controller('/users')
export class UserController {
  constructor(
    private userService: UserService,
    private logger: LoggerService
  ) {}

  @Get()
  async getAllUsers(@Query('page') page?: string, @Query('limit') limit?: string) {
    this.logger.info('Getting all users', { page, limit });
    
    const users = await this.userService.getAllUsers();
    const pageNum = parseInt(page || '1');
    const limitNum = parseInt(limit || '10');
    
    const startIndex = (pageNum - 1) * limitNum;
    const endIndex = startIndex + limitNum;
    
    return {
      data: users.slice(startIndex, endIndex),
      pagination: {
        page: pageNum,
        limit: limitNum,
        total: users.length,
        totalPages: Math.ceil(users.length / limitNum),
      },
    };
  }

  @Get('/:id')
  async getUserById(@Param('id') id: string, @Ctx() ctx: Context) {
    const userId = parseInt(id);
    
    if (isNaN(userId)) {
      ctx.status = 400;
      return { error: 'Invalid user ID' };
    }

    this.logger.info('Getting user by ID', { userId });
    
    const user = await this.userService.getUserById(userId);
    
    if (!user) {
      ctx.status = 404;
      return { error: 'User not found' };
    }

    return { data: user };
  }

  @Post()
  async createUser(@Body() userData: Omit<User, 'id' | 'createdAt'>, @Ctx() ctx: Context) {
    this.logger.info('Creating new user', { userData });
    
    // 简单验证
    if (!userData.name || !userData.email) {
      ctx.status = 400;
      return { error: 'Name and email are required' };
    }

    const user = await this.userService.createUser(userData);
    
    ctx.status = 201;
    return { 
      message: 'User created successfully',
      data: user 
    };
  }

  @Put('/:id')
  async updateUser(
    @Param('id') id: string,
    @Body() userData: Partial<Omit<User, 'id' | 'createdAt'>>,
    @Ctx() ctx: Context
  ) {
    const userId = parseInt(id);
    
    if (isNaN(userId)) {
      ctx.status = 400;
      return { error: 'Invalid user ID' };
    }

    this.logger.info('Updating user', { userId, userData });
    
    const user = await this.userService.updateUser(userId, userData);
    
    if (!user) {
      ctx.status = 404;
      return { error: 'User not found' };
    }

    return { 
      message: 'User updated successfully',
      data: user 
    };
  }

  @Delete('/:id')
  async deleteUser(@Param('id') id: string, @Ctx() ctx: Context) {
    const userId = parseInt(id);
    
    if (isNaN(userId)) {
      ctx.status = 400;
      return { error: 'Invalid user ID' };
    }

    this.logger.info('Deleting user', { userId });
    
    const deleted = await this.userService.deleteUser(userId);
    
    if (!deleted) {
      ctx.status = 404;
      return { error: 'User not found' };
    }

    return { message: 'User deleted successfully' };
  }
}