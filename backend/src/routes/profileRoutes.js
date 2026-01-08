import express from 'express';
import { profileController } from '../controllers/profileController.js';
import { authenticate } from '../middleware/auth.js';
import { validate, schemas } from '../middleware/validate.js';
import { upload } from '../middleware/upload.js';
import { uploadLimiter } from '../middleware/rateLimiter.js';

const router = express.Router();

// All routes require authentication
router.use(authenticate);

router.get('/me', profileController.getProfile);
router.put('/me', validate(schemas.updateProfile), profileController.updateProfile);
router.post(
  '/resume',
  uploadLimiter,
  upload.single('resume'),
  profileController.uploadResume
);
router.delete('/resume', profileController.deleteResume);

export default router;
