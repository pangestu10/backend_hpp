import express from 'express';
import { createHPP, getHPPHistory } from '../controllers/hpp.controller.js';
import { authMiddleware } from '../middlewares/auth.middleware.js';

const router = express.Router();

/**
 * @swagger
 * tags:
 *   name: HPP
 *   description: HPP calculation
 */

/**
 * @swagger
 * /hpp:
 *   post:
 *     tags: [HPP]
 *     summary: Create HPP record
 *     security:
 *       - BearerAuth: []
 */
router.post('/', authMiddleware, createHPP);

/**
 * @swagger
 * /hpp:
 *   get:
 *     tags: [HPP]
 *     summary: Get HPP history by product
 *     security:
 *       - BearerAuth: []
 *     parameters:
 *       - in: query
 *         name: product_id
 *         required: true
 *         schema:
 *           type: string
 */
router.get('/', authMiddleware, getHPPHistory);

export default router;
