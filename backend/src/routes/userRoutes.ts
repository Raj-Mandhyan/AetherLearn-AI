import { Router } from 'express';
import { authMiddleware } from '../middleware/auth.js';
import { asyncHandler } from '../middleware/validate.js';
import * as authController from '../controllers/authController.js';

const router = Router();

router.use(authMiddleware);

router.put('/preferences', asyncHandler(authController.updatePreferences));
router.put('/accessibility', asyncHandler(authController.updateAccessibility));
router.put('/profile', asyncHandler(authController.updateProfile));

export default router;
