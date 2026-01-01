import express from 'express';
import { getAIInsight } from '../controllers/ai.controller.js';
import { authMiddleware } from '../middlewares/auth.middleware.js';

const router = express.Router();

/**
 * @swagger
 * tags:
 *   name: AI
 *   description: AI business insight
 */

/**
 * @swagger
 * /ai/insight:
 *   post:
 *     tags: [AI]
 *     summary: Get AI insight from sales data
 *     security:
 *       - BearerAuth: []
 */
router.post('/insight', authMiddleware, getAIInsight);

export default router;
