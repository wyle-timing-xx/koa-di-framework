import { Inject, Injectable } from '../core/decorators/injectable';
import { Property } from '../core/decorators/property';

export interface User {
  id: number;
  name: string;
  email: string;
  createdAt: Date;
}

@Injectable()
export class UserService {
  @Property()
  public name: string='abc'

  private users: User[] = [
    {
      id: 1,
      name: 'John Doe',
      email: 'john@example.com',
      createdAt: new Date('2023-01-01'),
    },
    {
      id: 2,
      name: 'Jane Smith',
      email: 'jane@example.com',
      createdAt: new Date('2023-01-02'),
    },
  ];

  /**
   * 获取所有用户
   */
  async getAllUsers(): Promise<User[]> {
    return this.users;
  }

  /**
   * 根据ID获取用户
   */
  async getUserById(id: number): Promise<User | undefined> {
    return this.users.find(user => user.id === id);
  }

  /**
   * 创建新用户
   */
  async createUser(userData: Omit<User, 'id' | 'createdAt'>): Promise<User> {
    const newUser: User = {
      id: Math.max(...this.users.map(u => u.id)) + 1,
      ...userData,
      createdAt: new Date(),
    };
    
    this.users.push(newUser);
    return newUser;
  }

  /**
   * 更新用户
   */
  async updateUser(id: number, userData: Partial<Omit<User, 'id' | 'createdAt'>>): Promise<User | undefined> {
    const userIndex = this.users.findIndex(user => user.id === id);
    
    if (userIndex === -1) {
      return undefined;
    }

    this.users[userIndex] = {
      ...this.users[userIndex],
      ...userData,
    };

    return this.users[userIndex];
  }

  /**
   * 删除用户
   */
  async deleteUser(id: number): Promise<boolean> {
    const userIndex = this.users.findIndex(user => user.id === id);
    
    if (userIndex === -1) {
      return false;
    }

    this.users.splice(userIndex, 1);
    return true;
  }
}