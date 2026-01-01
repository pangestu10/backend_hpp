import express from 'express';
import { getMe } from '../controllers/user.controller.js';
import { authMiddleware } from '../middlewares/auth.middleware.js';

const router = express.Router();

/**
 * @swagger
 * tags:
 *   name: User
 *   description: User profile
 */

/**
 * @swagger
 * /users/me:
 *   get:
 *     tags: [User]
 *     summary: Get logged in user profile
 *     security:
 *       - BearerAuth: []
 */
router.get('/me', authMiddleware, getMe);

export default router;
