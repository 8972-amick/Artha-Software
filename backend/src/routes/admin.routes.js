import express from 'express';
import {
  getStats,
  getUsers,
  updateUserRole,
  getProducts,
  createProduct,
  updateProduct,
  deleteProduct,
  getOrders,
  getContacts,
  updateContactStatus,
  getBlogPosts,
  createBlogPost,
  updateBlogPost,
  deleteBlogPost,
} from '../controllers/admin.controller.js';
import { protect, admin } from '../middleware/auth.middleware.js';

const router = express.Router();

router.use(protect);
router.use(admin);

router.get('/stats', getStats);
router.get('/users', getUsers);
router.put('/users/:id/role', updateUserRole);
router.get('/products', getProducts);
router.post('/products', createProduct);
router.put('/products/:id', updateProduct);
router.delete('/products/:id', deleteProduct);
router.get('/orders', getOrders);
router.get('/contacts', getContacts);
router.put('/contacts/:id/status', updateContactStatus);
router.get('/blog', getBlogPosts);
router.post('/blog', createBlogPost);
router.put('/blog/:id', updateBlogPost);
router.delete('/blog/:id', deleteBlogPost);

export default router;
