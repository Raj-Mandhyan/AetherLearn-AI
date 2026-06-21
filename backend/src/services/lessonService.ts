import { Types } from 'mongoose';
import { Lesson } from '../models/Lesson.js';
import { Quiz } from '../models/Quiz.js';
import type { GenerationRequest } from '../types/index.js';
import { buildLessonContent, buildQuizQuestions, delay } from './aiService.js';

type StepKey = keyof typeof STEP_ORDER;

const STEP_ORDER = {
  understanding: { next: 'objectives', log: 'Analyzing topic and context...', delay: 800 },
  objectives: { next: 'content', log: 'Creating learning objectives...', delay: 1000 },
  content: { next: 'diagram', log: 'Generating structured explanations...', delay: 1500 },
  diagram: { next: 'audio', log: 'Rendering visual diagrams...', delay: 1200 },
  audio: { next: 'video', log: 'Synthesizing audio narration...', delay: 1000 },
  video: { next: 'quiz', log: 'Composing video explainer...', delay: 1500 },
  quiz: { next: null, log: 'Building interactive quiz...', delay: 1000 },
} as const;

export async function processLessonGeneration(lessonId: string): Promise<void> {
  const lesson = await Lesson.findById(lessonId);
  if (!lesson) return;

  lesson.status = 'processing';
  await lesson.save();

  const request = lesson.generationRequest;
  const outputs = request.outputs;

  const stepsToRun: StepKey[] = ['understanding', 'objectives'];
  if (outputs.text) stepsToRun.push('content');
  if (outputs.diagram) stepsToRun.push('diagram');
  if (outputs.audio) stepsToRun.push('audio');
  if (outputs.video) stepsToRun.push('video');
  if (outputs.quiz) stepsToRun.push('quiz');

  for (const step of stepsToRun) {
    const config = STEP_ORDER[step];
    lesson.generationSteps[step] = 'processing';
    lesson.generationLogs.push(`[${new Date().toISOString()}] ${config.log}`);
    await lesson.save();

    await delay(config.delay);

    lesson.generationSteps[step] = 'completed';
    await lesson.save();
  }

  const content = buildLessonContent(request);

  lesson.estimatedTime = content.estimatedTime;
  lesson.learningObjectives = content.learningObjectives;
  lesson.conceptExplanation = content.conceptExplanation;
  lesson.examples = content.examples;
  lesson.stepByStepSolution = content.stepByStepSolution;
  lesson.confidence = content.confidence;
  lesson.sources = content.sources;
  lesson.keyTakeaways = content.keyTakeaways;

  if (outputs.diagram) lesson.diagram = content.diagram;
  if (outputs.audio) lesson.audio = content.audio;
  if (outputs.video) lesson.video = content.video;

  lesson.status = 'completed';
  lesson.generationLogs.push(`[${new Date().toISOString()}] Generation complete!`);
  await lesson.save();

  if (outputs.quiz) {
    const existingQuiz = await Quiz.findOne({ lessonId: lesson._id });
    if (!existingQuiz) {
      await Quiz.create({
        lessonId: lesson._id,
        userId: lesson.userId,
        questions: buildQuizQuestions(request.topic),
      });
    }
  }
}

export async function regenerateDiagram(lessonId: string, userId: string): Promise<void> {
  const lesson = await Lesson.findOne({ _id: lessonId, userId });
  if (!lesson) throw new Error('Lesson not found');

  const content = buildLessonContent(lesson.generationRequest);
  lesson.diagram = content.diagram;
  await lesson.save();
}

export async function regenerateQuiz(lessonId: string, userId: string): Promise<void> {
  const lesson = await Lesson.findOne({ _id: lessonId, userId });
  if (!lesson) throw new Error('Lesson not found');

  const questions = buildQuizQuestions(lesson.generationRequest.topic);
  await Quiz.findOneAndUpdate(
    { lessonId: lesson._id },
    { questions, attempt: undefined },
    { upsert: true, new: true }
  );
}

export async function duplicateLesson(lessonId: string, userId: string): Promise<Types.ObjectId> {
  const original = await Lesson.findOne({ _id: lessonId, userId });
  if (!original) throw new Error('Lesson not found');

  const newLesson = await Lesson.create({
    userId: original.userId,
    generationRequest: original.generationRequest,
    status: 'pending',
    generationSteps: {},
    generationLogs: [],
  });

  processLessonGeneration(String(newLesson._id)).catch(console.error);
  return newLesson._id as Types.ObjectId;
}

export async function startGeneration(userId: string, request: GenerationRequest): Promise<Types.ObjectId> {
  const lesson = await Lesson.create({
    userId,
    generationRequest: request,
    status: 'pending',
    generationSteps: {},
    generationLogs: [`[${new Date().toISOString()}] Lesson generation initiated for: ${request.topic}`],
  });

  processLessonGeneration(String(lesson._id)).catch(console.error);
  return lesson._id as Types.ObjectId;
}
