import express from 'express';

import authRoutes from './auth.route.js';
import userRoutes from './user.route.js';
import productRoutes from './product.route.js';
import hppRoutes from './hpp.route.js';
import reportRoutes from './report.route.js';
import aiRoutes from './ai.route.js';

const router = express.Router();

router.use('/auth', authRoutes);
router.use('/users', userRoutes);
router.use('/products', productRoutes);
router.use('/hpp', hppRoutes);
router.use('/reports', reportRoutes);
router.use('/ai', aiRoutes);

export default router;
