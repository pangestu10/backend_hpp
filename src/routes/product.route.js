import express from 'express';
import {
  createProduct,
  getProducts,
  updateProduct,
  deleteProduct
} from '../controllers/product.controller.js';
import { authMiddleware } from '../middlewares/auth.middleware.js';

const router = express.Router();

/**
 * @swagger
 * tags:
 *   name: Product
 *   description: Product management
 */

/**
 * @swagger
 * /products:
 *   post:
 *     tags: [Product]
 *     summary: Create product
 *     security:
 *       - BearerAuth: []
 */
router.post('/', authMiddleware, createProduct);

/**
 * @swagger
 * /products:
 *   get:
 *     tags: [Product]
 *     summary: Get all products
 *     security:
 *       - BearerAuth: []
 */
router.get('/', authMiddleware, getProducts);

/**
 * @swagger
 * /products/{id}:
 *   put:
 *     tags: [Product]
 *     summary: Update product
 *     security:
 *       - BearerAuth: []
 */
router.put('/:id', authMiddleware, updateProduct);

/**
 * @swagger
 * /products/{id}:
 *   delete:
 *     tags: [Product]
 *     summary: Delete product
 *     security:
 *       - BearerAuth: []
 */
router.delete('/:id', authMiddleware, deleteProduct);

export default router;
