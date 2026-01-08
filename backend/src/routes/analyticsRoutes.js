import express from 'express';
import { analyticsController } from '../controllers/analyticsController.js';
import { authenticate, requireRole } from '../middleware/auth.js';

const router = express.Router();

// All routes require authentication and admin role
router.use(authenticate);
router.use(requireRole(['admin']));

router.get('/summary', analyticsController.getSummary);
router.get('/department', analyticsController.getDepartmentWiseStats);
router.get('/drives', analyticsController.getDriveWiseStats);

export default router;
