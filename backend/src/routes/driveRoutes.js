import express from 'express';
import { driveController } from '../controllers/driveController.js';
import { authenticate, requireRole } from '../middleware/auth.js';
import { validate, schemas } from '../middleware/validate.js';

const router = express.Router();

// All routes require authentication
router.use(authenticate);

// Student routes
router.get('/eligible', requireRole(['student']), driveController.getEligibleDrives);

// Admin routes
router.post(
  '/',
  requireRole(['admin']),
  validate(schemas.createDrive),
  driveController.createDrive
);

router.patch(
  '/:id',
  requireRole(['admin']),
  validate(schemas.updateDrive),
  driveController.updateDrive
);

router.delete('/:id', requireRole(['admin']), driveController.deleteDrive);

// Both admin and student can view
router.get('/', driveController.getAllDrives);
router.get('/:id', driveController.getDriveById);

export default router;
