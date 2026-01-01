import express from 'express';
import { authMiddleware } from '../middlewares/auth.middleware.js';

const router = express.Router();

/**
 * @swagger
 * /test/protected:
 *   get:
 *     summary: Test protected endpoint
 *     tags:
 *       - Test
 *     security:
 *       - bearerAuth: []
 *     responses:
 *       200:
 *         description: Auth success
 *         content:
 *           application/json:
 *             schema:
 *               type: object
 *               properties:
 *                 message:
 *                   type: string
 *                 user:
 *                   type: object
 *       401:
 *         description: Unauthorized
 */
router.get('/protected', authMiddleware, (req, res) => {
  res.json({
    message: '✅ Auth success',
    user: req.user
  });
});

export default router;
