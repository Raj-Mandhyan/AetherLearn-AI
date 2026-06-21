import { Response } from 'express';
import { z } from 'zod';
import { Lesson } from '../models/Lesson.js';
import { Quiz } from '../models/Quiz.js';
import {
  startGeneration,
  duplicateLesson,
  regenerateDiagram,
  regenerateQuiz,
} from '../services/lessonService.js';
import type { AuthRequest } from '../types/index.js';

const generateSchema = z.object({
  topic: z.string().min(2).max(200),
  subject: z.enum(['Mathematics', 'Computer Science', 'Geography']),
  difficulty: z.enum(['Beginner', 'Intermediate', 'Advanced']),
  language: z.enum(['English', 'Hindi', 'Bengali']),
  learningGoal: z.string().optional(),
  outputs: z.object({
    text: z.boolean().default(true),
    diagram: z.boolean().default(true),
    audio: z.boolean().default(true),
    video: z.boolean().default(true),
    quiz: z.boolean().default(true),
  }),
});

export async function generateLesson(req: AuthRequest, res: Response): Promise<void> {
  const data = generateSchema.parse(req.body);
  const lessonId = await startGeneration(req.user!.id, data);

  res.status(202).json({
    success: true,
    lessonId: String(lessonId),
    status: 'processing',
  });
}

export async function getLessonStatus(req: AuthRequest, res: Response): Promise<void> {
  const lesson = await Lesson.findOne({ _id: req.params.id, userId: req.user?.id });
  if (!lesson) {
    res.status(404).json({ success: false, message: 'Lesson not found' });
    return;
  }

  const steps = lesson.generationSteps;
  const completedCount = Object.values(steps).filter((s) => s === 'completed').length;
  const totalSteps = Object.keys(steps).length || 7;
  const progress = Math.round((completedCount / totalSteps) * 100);

  res.json({
    status: lesson.status,
    progress,
    steps: lesson.generationSteps,
    logs: lesson.generationLogs,
    topic: lesson.generationRequest.topic,
  });
}

export async function getLesson(req: AuthRequest, res: Response): Promise<void> {
  const lesson = await Lesson.findOne({ _id: req.params.id, userId: req.user?.id });
  if (!lesson) {
    res.status(404).json({ success: false, message: 'Lesson not found' });
    return;
  }

  res.json(lesson);
}

export async function getHistory(req: AuthRequest, res: Response): Promise<void> {
  const lessons = await Lesson.find({ userId: req.user?.id })
    .select('_id generationRequest status estimatedTime confidence createdAt updatedAt')
    .sort({ createdAt: -1 })
    .limit(50);

  res.json(
    lessons.map((l) => ({
      _id: l._id,
      topic: l.generationRequest.topic,
      subject: l.generationRequest.subject,
      difficulty: l.generationRequest.difficulty,
      language: l.generationRequest.language,
      status: l.status,
      estimatedTime: l.estimatedTime,
      confidence: l.confidence?.score,
      createdAt: l.createdAt,
    }))
  );
}

export async function deleteLesson(req: AuthRequest, res: Response): Promise<void> {
  const lesson = await Lesson.findOneAndDelete({ _id: req.params.id, userId: req.user?.id });
  if (!lesson) {
    res.status(404).json({ success: false, message: 'Lesson not found' });
    return;
  }

  await Quiz.deleteMany({ lessonId: lesson._id });
  res.json({ success: true });
}

export async function duplicateLessonHandler(req: AuthRequest, res: Response): Promise<void> {
  const id = String(req.params.id);
  try {
    const newId = await duplicateLesson(id, req.user!.id);
    res.status(202).json({ success: true, lessonId: String(newId), status: 'processing' });
  } catch {
    res.status(404).json({ success: false, message: 'Lesson not found' });
  }
}

export async function updateLesson(req: AuthRequest, res: Response): Promise<void> {
  const lesson = await Lesson.findOneAndUpdate(
    { _id: req.params.id, userId: req.user?.id },
    { $set: req.body },
    { new: true }
  );

  if (!lesson) {
    res.status(404).json({ success: false, message: 'Lesson not found' });
    return;
  }

  res.json({ success: true, lesson });
}

export async function regenerateDiagramHandler(req: AuthRequest, res: Response): Promise<void> {
  const id = String(req.params.id);
  try {
    await regenerateDiagram(id, req.user!.id);
    res.json({ success: true, message: 'Diagram regenerated' });
  } catch {
    res.status(404).json({ success: false, message: 'Lesson not found' });
  }
}

export async function regenerateQuizHandler(req: AuthRequest, res: Response): Promise<void> {
  const id = String(req.params.id);
  try {
    await regenerateQuiz(id, req.user!.id);
    res.json({ success: true, message: 'Quiz regenerated' });
  } catch {
    res.status(404).json({ success: false, message: 'Lesson not found' });
  }
}

export async function getRecommended(req: AuthRequest, res: Response): Promise<void> {
  const recent = await Lesson.find({ userId: req.user?.id, status: 'completed' })
    .sort({ createdAt: -1 })
    .limit(3)
    .select('generationRequest.topic generationRequest.subject');

  const recommendations = [
    { topic: 'Graph Algorithms', subject: 'Computer Science', reason: 'Build on your recent CS lessons' },
    { topic: 'Quadratic Equations', subject: 'Mathematics', reason: 'Popular among learners like you' },
    { topic: 'Climate Zones', subject: 'Geography', reason: 'Expand your geographic knowledge' },
  ];

  if (recent.length > 0) {
    recommendations[0] = {
      topic: recent[0].generationRequest.subject === 'Computer Science' ? 'Trees & Hashing' : 'Advanced Topics',
      subject: recent[0].generationRequest.subject,
      reason: `Because you studied: ${recent[0].generationRequest.topic}`,
    };
  }

  res.json(recommendations);
}
