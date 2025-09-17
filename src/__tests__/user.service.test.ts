import 'reflect-metadata';
import { UserService } from '../services/user.service';

describe('UserService', () => {
  let userService: UserService;

  beforeEach(() => {
    userService = new UserService();
  });

  describe('getAllUsers', () => {
    it('should return all users', async () => {
      const users = await userService.getAllUsers();
      expect(users).toHaveLength(2);
      expect(users[0]).toHaveProperty('id');
      expect(users[0]).toHaveProperty('name');
      expect(users[0]).toHaveProperty('email');
    });
  });

  describe('getUserById', () => {
    it('should return user when id exists', async () => {
      const user = await userService.getUserById(1);
      expect(user).toBeDefined();
      expect(user?.id).toBe(1);
      expect(user?.name).toBe('John Doe');
    });

    it('should return undefined when id does not exist', async () => {
      const user = await userService.getUserById(999);
      expect(user).toBeUndefined();
    });
  });

  describe('createUser', () => {
    it('should create a new user', async () => {
      const userData = {
        name: 'Test User',
        email: 'test@example.com',
      };

      const newUser = await userService.createUser(userData);
      expect(newUser).toHaveProperty('id');
      expect(newUser.name).toBe(userData.name);
      expect(newUser.email).toBe(userData.email);
      expect(newUser).toHaveProperty('createdAt');
    });
  });

  describe('updateUser', () => {
    it('should update existing user', async () => {
      const updateData = { name: 'Updated Name' };
      const updatedUser = await userService.updateUser(1, updateData);
      
      expect(updatedUser).toBeDefined();
      expect(updatedUser?.name).toBe('Updated Name');
      expect(updatedUser?.id).toBe(1);
    });

    it('should return undefined for non-existent user', async () => {
      const updateData = { name: 'Updated Name' };
      const updatedUser = await userService.updateUser(999, updateData);
      
      expect(updatedUser).toBeUndefined();
    });
  });

  describe('deleteUser', () => {
    it('should delete existing user', async () => {
      const result = await userService.deleteUser(1);
      expect(result).toBe(true);
      
      // Verify user is deleted
      const deletedUser = await userService.getUserById(1);
      expect(deletedUser).toBeUndefined();
    });

    it('should return false for non-existent user', async () => {
      const result = await userService.deleteUser(999);
      expect(result).toBe(false);
    });
  });
});