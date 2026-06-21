import { Router } from 'express';
import { authMiddleware } from '../middleware/auth.js';
import { asyncHandler } from '../middleware/validate.js';
import * as exportController from '../controllers/exportController.js';

const router = Router();

router.use(authMiddleware);

router.get('/pdf/:lessonId', asyncHandler(exportController.exportPdf));
router.get('/audio/:lessonId', asyncHandler(exportController.exportAudio));
router.get('/video/:lessonId', asyncHandler(exportController.exportVideo));

export default router;
