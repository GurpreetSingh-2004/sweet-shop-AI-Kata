import { Router } from 'express';
import { SweetController } from '../controllers/sweet.controller';
import { authenticate, requireAdmin } from '../middleware/auth';
import { body } from 'express-validator';

const router = Router();
const sweetController = new SweetController();

// Protected routes
router.use(authenticate);

// Get all sweets
router.get('/', sweetController.findAll.bind(sweetController));

// Search sweets
router.get('/search', sweetController.search.bind(sweetController));

// Create sweet (Admin only)
router.post(
  '/',
  requireAdmin,
  [
    body('name').trim().notEmpty().withMessage('Name is required'),
    body('category').trim().notEmpty().withMessage('Category is required'),
    body('price').isFloat({ min: 0 }).withMessage('Price must be a positive number'),
    body('quantity').isInt({ min: 0 }).withMessage('Quantity must be a non-negative integer'),
  ],
  sweetController.create.bind(sweetController)
);

// Update sweet (Admin only)
router.put(
  '/:id',
  requireAdmin,
  [
    body('name').optional().trim().notEmpty().withMessage('Name cannot be empty'),
    body('category').optional().trim().notEmpty().withMessage('Category cannot be empty'),
    body('price').optional().isFloat({ min: 0 }).withMessage('Price must be a positive number'),
    body('quantity').optional().isInt({ min: 0 }).withMessage('Quantity must be a non-negative integer'),
  ],
  sweetController.update.bind(sweetController)
);

// Delete sweet (Admin only)
router.delete('/:id', requireAdmin, sweetController.delete.bind(sweetController));

// Purchase sweet
router.post('/:id/purchase', sweetController.purchase.bind(sweetController));

// Restock sweet (Admin only)
router.post(
  '/:id/restock',
  requireAdmin,
  [
    body('quantity').isInt({ min: 1 }).withMessage('Quantity must be a positive integer'),
  ],
  sweetController.restock.bind(sweetController)
);

export default router;

