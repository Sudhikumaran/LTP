import express from 'express';
import { applicationController } from '../controllers/applicationController.js';
import { authenticate, requireRole } from '../middleware/auth.js';
import { validate, schemas } from '../middleware/validate.js';

const router = express.Router();

// All routes require authentication
router.use(authenticate);

// Student routes
router.post('/', requireRole(['student']), validate(schemas.applyToDrive), applicationController.applyToDrive);
router.delete('/:id', requireRole(['student']), applicationController.withdrawApplication);
router.get('/me', requireRole(['student']), applicationController.getMyApplications);

// Admin routes
router.get('/drive/:driveId', requireRole(['admin']), applicationController.getApplicationsByDrive);
router.patch(
  '/:id/status',
  requireRole(['admin']),
  validate(schemas.updateApplicationStatus),
  applicationController.updateApplicationStatus
);
router.get('/drive/:driveId/stats', requireRole(['admin']), applicationController.getApplicationStats);
router.get('/drive/:driveId/export', requireRole(['admin']), applicationController.exportApplications);

export default router;
