import { Response } from 'express';
import { z } from 'zod';
import { Quiz } from '../models/Quiz.js';
import { Lesson } from '../models/Lesson.js';
import type { AuthRequest } from '../types/index.js';

export async function getQuiz(req: AuthRequest, res: Response): Promise<void> {
  const lesson = await Lesson.findOne({ _id: req.params.lessonId, userId: req.user?.id });
  if (!lesson) {
    res.status(404).json({ success: false, message: 'Lesson not found' });
    return;
  }

  const quiz = await Quiz.findOne({ lessonId: req.params.lessonId });
  if (!quiz) {
    res.status(404).json({ success: false, message: 'Quiz not found' });
    return;
  }

  res.json({
    _id: quiz._id,
    lessonId: quiz.lessonId,
    questions: quiz.questions.map((q) => ({
      question: q.question,
      options: q.options,
    })),
    attempt: quiz.attempt,
  });
}

export async function submitQuiz(req: AuthRequest, res: Response): Promise<void> {
  const schema = z.object({
    answers: z.array(z.number().min(0).max(3)),
  });

  const { answers } = schema.parse(req.body);
  const quiz = await Quiz.findOne({ lessonId: req.params.lessonId });

  if (!quiz) {
    res.status(404).json({ success: false, message: 'Quiz not found' });
    return;
  }

  let score = 0;
  const explanations = quiz.questions.map((q, i) => {
    const selected = answers[i];
    const correctIndex = q.options.indexOf(q.correctAnswer);
    const isCorrect = selected === correctIndex;
    if (isCorrect) score++;
    return {
      question: q.question,
      correct: isCorrect,
      selectedAnswer: q.options[selected] ?? 'No answer',
      correctAnswer: q.correctAnswer,
      explanation: q.explanation,
    };
  });

  quiz.attempt = {
    score,
    total: quiz.questions.length,
    submitted: true,
    answers,
  };
  await quiz.save();

  res.json({
    score,
    total: quiz.questions.length,
    percentage: Math.round((score / quiz.questions.length) * 100),
    explanations,
  });
}
