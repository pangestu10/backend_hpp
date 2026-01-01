import express from 'express';
import {
  getDailyReport,
  getMonthlyReport
} from '../controllers/report.controller.js';
import { authMiddleware } from '../middlewares/auth.middleware.js';

const router = express.Router();

/**
 * @swagger
 * tags:
 *   name: Report
 *   description: Sales reports
 */

/**
 * @swagger
 * /reports/daily:
 *   get:
 *     tags: [Report]
 *     summary: Daily sales report
 *     security:
 *       - BearerAuth: []
 *     parameters:
 *       - in: query
 *         name: month
 *         required: true
 *         schema:
 *           type: string
 */
router.get('/daily', authMiddleware, getDailyReport);

/**
 * @swagger
 * /reports/monthly:
 *   get:
 *     tags: [Report]
 *     summary: Monthly sales report
 *     security:
 *       - BearerAuth: []
 *     parameters:
 *       - in: query
 *         name: year
 *         required: true
 *         schema:
 *           type: integer
 */
router.get('/monthly', authMiddleware, getMonthlyReport);

export default router;
