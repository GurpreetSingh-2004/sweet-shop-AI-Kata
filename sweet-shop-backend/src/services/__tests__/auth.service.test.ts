import { AuthService } from '../auth.service';
import pool from '../../config/database';
import bcrypt from 'bcryptjs';

jest.mock('../../config/database');
jest.mock('bcryptjs');

describe('AuthService', () => {
  let authService: AuthService;
  let mockPool: any;

  beforeEach(() => {
    authService = new AuthService();
    mockPool = {
      query: jest.fn(),
    };
    (pool as any) = mockPool;
    jest.clearAllMocks();
  });

  describe('register', () => {
    it('should register a new user successfully', async () => {
      const userData = {
        username: 'testuser',
        email: 'test@example.com',
        password: 'password123',
      };

      mockPool.query
        .mockResolvedValueOnce({ rows: [] }) // Check existing user
        .mockResolvedValueOnce({
          rows: [
            {
              id: 1,
              username: 'testuser',
              email: 'test@example.com',
              role: 'user',
              created_at: new Date(),
            },
          ],
        });

      (bcrypt.hash as jest.Mock).mockResolvedValue('hashedpassword');

      const result = await authService.register(userData);

      expect(result.user).toHaveProperty('id');
      expect(result.user.username).toBe('testuser');
      expect(result.user.email).toBe('test@example.com');
      expect(result).toHaveProperty('token');
      expect(mockPool.query).toHaveBeenCalledTimes(2);
    });

    it('should throw error if user already exists', async () => {
      const userData = {
        username: 'testuser',
        email: 'test@example.com',
        password: 'password123',
      };

      mockPool.query.mockResolvedValueOnce({
        rows: [{ id: 1, email: 'test@example.com' }],
      });

      await expect(authService.register(userData)).rejects.toThrow(
        'User with this email or username already exists'
      );
    });
  });

  describe('login', () => {
    it('should login user with valid credentials', async () => {
      const loginData = {
        email: 'test@example.com',
        password: 'password123',
      };

      const hashedPassword = await bcrypt.hash('password123', 10);

      mockPool.query.mockResolvedValueOnce({
        rows: [
          {
            id: 1,
            username: 'testuser',
            email: 'test@example.com',
            password: hashedPassword,
            role: 'user',
            created_at: new Date(),
          },
        ],
      });

      (bcrypt.compare as jest.Mock).mockResolvedValue(true);

      const result = await authService.login(loginData);

      expect(result.user).toHaveProperty('id');
      expect(result.user.email).toBe('test@example.com');
      expect(result).toHaveProperty('token');
      expect(result.user).not.toHaveProperty('password');
    });

    it('should throw error if user does not exist', async () => {
      const loginData = {
        email: 'test@example.com',
        password: 'password123',
      };

      mockPool.query.mockResolvedValueOnce({ rows: [] });

      await expect(authService.login(loginData)).rejects.toThrow(
        'Invalid email or password'
      );
    });

    it('should throw error if password is incorrect', async () => {
      const loginData = {
        email: 'test@example.com',
        password: 'wrongpassword',
      };

      mockPool.query.mockResolvedValueOnce({
        rows: [
          {
            id: 1,
            email: 'test@example.com',
            password: 'hashedpassword',
            role: 'user',
          },
        ],
      });

      (bcrypt.compare as jest.Mock).mockResolvedValue(false);

      await expect(authService.login(loginData)).rejects.toThrow(
        'Invalid email or password'
      );
    });
  });
});

