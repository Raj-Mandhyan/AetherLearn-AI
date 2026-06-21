import { Router } from 'express';
import { authMiddleware } from '../middleware/auth.js';
import { asyncHandler } from '../middleware/validate.js';
import * as quizController from '../controllers/quizController.js';

const router = Router();

router.use(authMiddleware);

router.get('/:lessonId', asyncHandler(quizController.getQuiz));
router.post('/:lessonId/submit', asyncHandler(quizController.submitQuiz));

export default router;
