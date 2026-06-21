import { Router } from 'express';
import { authMiddleware } from '../middleware/auth.js';
import { asyncHandler } from '../middleware/validate.js';
import * as lessonController from '../controllers/lessonController.js';

const router = Router();

router.use(authMiddleware);

router.post('/generate', asyncHandler(lessonController.generateLesson));
router.get('/history', asyncHandler(lessonController.getHistory));
router.get('/recommended', asyncHandler(lessonController.getRecommended));
router.get('/:id/status', asyncHandler(lessonController.getLessonStatus));
router.get('/:id', asyncHandler(lessonController.getLesson));
router.delete('/:id', asyncHandler(lessonController.deleteLesson));
router.post('/:id/duplicate', asyncHandler(lessonController.duplicateLessonHandler));
router.put('/:id', asyncHandler(lessonController.updateLesson));
router.post('/:id/regenerate-diagram', asyncHandler(lessonController.regenerateDiagramHandler));
router.post('/:id/regenerate-quiz', asyncHandler(lessonController.regenerateQuizHandler));

export default router;
