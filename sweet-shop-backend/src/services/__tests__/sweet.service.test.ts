import { SweetService } from '../sweet.service';
import pool from '../../config/database';

jest.mock('../../config/database');

describe('SweetService', () => {
  let sweetService: SweetService;
  let mockPool: any;

  beforeEach(() => {
    sweetService = new SweetService();
    mockPool = {
      query: jest.fn(),
    };
    (pool as any) = mockPool;
    jest.clearAllMocks();
  });

  describe('create', () => {
    it('should create a new sweet', async () => {
      const sweetData = {
        name: 'Chocolate Bar',
        category: 'Chocolate',
        price: 5.99,
        quantity: 100,
      };

      mockPool.query.mockResolvedValueOnce({
        rows: [
          {
            id: 1,
            ...sweetData,
            created_at: new Date(),
            updated_at: new Date(),
          },
        ],
      });

      const result = await sweetService.create(sweetData);

      expect(result).toHaveProperty('id');
      expect(result.name).toBe('Chocolate Bar');
      expect(result.category).toBe('Chocolate');
      expect(result.price).toBe(5.99);
      expect(result.quantity).toBe(100);
    });
  });

  describe('findAll', () => {
    it('should return all sweets', async () => {
      const mockSweets = [
        { id: 1, name: 'Sweet 1', category: 'Category 1', price: 10, quantity: 50 },
        { id: 2, name: 'Sweet 2', category: 'Category 2', price: 15, quantity: 30 },
      ];

      mockPool.query.mockResolvedValueOnce({ rows: mockSweets });

      const result = await sweetService.findAll();

      expect(result).toHaveLength(2);
      expect(result[0].name).toBe('Sweet 1');
    });
  });

  describe('findById', () => {
    it('should return a sweet by id', async () => {
      const mockSweet = {
        id: 1,
        name: 'Chocolate Bar',
        category: 'Chocolate',
        price: 5.99,
        quantity: 100,
      };

      mockPool.query.mockResolvedValueOnce({ rows: [mockSweet] });

      const result = await sweetService.findById(1);

      expect(result).toEqual(mockSweet);
    });

    it('should return null if sweet not found', async () => {
      mockPool.query.mockResolvedValueOnce({ rows: [] });

      const result = await sweetService.findById(999);

      expect(result).toBeNull();
    });
  });

  describe('search', () => {
    it('should search sweets by name', async () => {
      const mockSweets = [
        { id: 1, name: 'Chocolate Bar', category: 'Chocolate', price: 5.99, quantity: 100 },
      ];

      mockPool.query.mockResolvedValueOnce({ rows: mockSweets });

      const result = await sweetService.search({ name: 'Chocolate' });

      expect(result).toHaveLength(1);
      expect(mockPool.query).toHaveBeenCalledWith(
        expect.stringContaining('name ILIKE'),
        expect.arrayContaining(['%Chocolate%'])
      );
    });

    it('should search sweets by category', async () => {
      const mockSweets = [
        { id: 1, name: 'Sweet', category: 'Candy', price: 3.99, quantity: 50 },
      ];

      mockPool.query.mockResolvedValueOnce({ rows: mockSweets });

      const result = await sweetService.search({ category: 'Candy' });

      expect(result).toHaveLength(1);
    });

    it('should search sweets by price range', async () => {
      const mockSweets = [
        { id: 1, name: 'Sweet', category: 'Candy', price: 5.99, quantity: 50 },
      ];

      mockPool.query.mockResolvedValueOnce({ rows: mockSweets });

      const result = await sweetService.search({ minPrice: 5, maxPrice: 10 });

      expect(result).toHaveLength(1);
    });
  });

  describe('update', () => {
    it('should update a sweet', async () => {
      const updateData = { name: 'Updated Sweet', price: 7.99 };

      mockPool.query.mockResolvedValueOnce({
        rows: [
          {
            id: 1,
            name: 'Updated Sweet',
            category: 'Chocolate',
            price: 7.99,
            quantity: 100,
            updated_at: new Date(),
          },
        ],
      });

      const result = await sweetService.update(1, updateData);

      expect(result?.name).toBe('Updated Sweet');
      expect(result?.price).toBe(7.99);
    });
  });

  describe('delete', () => {
    it('should delete a sweet', async () => {
      mockPool.query.mockResolvedValueOnce({ rows: [{ id: 1 }] });

      const result = await sweetService.delete(1);

      expect(result).toBe(true);
    });

    it('should return false if sweet not found', async () => {
      mockPool.query.mockResolvedValueOnce({ rows: [] });

      const result = await sweetService.delete(999);

      expect(result).toBe(false);
    });
  });

  describe('purchase', () => {
    it('should decrease quantity when purchasing', async () => {
      const mockSweet = {
        id: 1,
        name: 'Chocolate Bar',
        category: 'Chocolate',
        price: 5.99,
        quantity: 100,
      };

      mockPool.query
        .mockResolvedValueOnce({ rows: [mockSweet] }) // findById
        .mockResolvedValueOnce({
          rows: [{ ...mockSweet, quantity: 95 }],
        }); // update

      const result = await sweetService.purchase(1, 5);

      expect(result?.quantity).toBe(95);
    });

    it('should throw error if insufficient quantity', async () => {
      const mockSweet = {
        id: 1,
        name: 'Chocolate Bar',
        category: 'Chocolate',
        price: 5.99,
        quantity: 10,
      };

      mockPool.query.mockResolvedValueOnce({ rows: [mockSweet] });

      await expect(sweetService.purchase(1, 20)).rejects.toThrow(
        'Insufficient quantity in stock'
      );
    });
  });

  describe('restock', () => {
    it('should increase quantity when restocking', async () => {
      const mockSweet = {
        id: 1,
        name: 'Chocolate Bar',
        category: 'Chocolate',
        price: 5.99,
        quantity: 100,
      };

      mockPool.query
        .mockResolvedValueOnce({ rows: [mockSweet] }) // findById
        .mockResolvedValueOnce({
          rows: [{ ...mockSweet, quantity: 150 }],
        }); // update

      const result = await sweetService.restock(1, 50);

      expect(result?.quantity).toBe(150);
    });
  });
});

