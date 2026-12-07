import { Router } from 'express';
import {
  getProducts,
  getProduct,
  createProduct,
  updateProduct,
  deleteProduct,
  toggleStock,
  updatePrice,
} from '../controllers/productController.js';
import { protect, adminOnly } from '../middleware/auth.js';
import { uploadImages } from '../middleware/upload.js';

const router = Router();

// Public routes
router.get('/', getProducts);
router.get('/:id', getProduct);

// Protected Admin routes
router.post('/', protect, adminOnly, uploadImages, createProduct);
router.put('/:id', protect, adminOnly, uploadImages, updateProduct);
router.delete('/:id', protect, adminOnly, deleteProduct);
router.patch('/:id/stock', protect, adminOnly, toggleStock);
router.patch('/:id/price', protect, adminOnly, updatePrice);

export default router;

