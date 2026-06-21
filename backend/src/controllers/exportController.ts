import { Response } from 'express';
import { Lesson } from '../models/Lesson.js';
import type { AuthRequest } from '../types/index.js';

export async function exportPdf(req: AuthRequest, res: Response): Promise<void> {
  const lesson = await Lesson.findOne({ _id: req.params.lessonId, userId: req.user?.id });
  if (!lesson) {
    res.status(404).json({ success: false, message: 'Lesson not found' });
    return;
  }

  const content = buildExportText(lesson);
  res.setHeader('Content-Type', 'text/plain');
  res.setHeader('Content-Disposition', `attachment; filename="${lesson.generationRequest.topic.replace(/\s/g, '_')}.txt"`);
  res.send(content);
}

export async function exportAudio(req: AuthRequest, res: Response): Promise<void> {
  const lesson = await Lesson.findOne({ _id: req.params.lessonId, userId: req.user?.id });
  if (!lesson?.audio?.url) {
    res.status(404).json({ success: false, message: 'Audio not available' });
    return;
  }

  res.json({ url: lesson.audio.url, duration: lesson.audio.duration });
}

export async function exportVideo(req: AuthRequest, res: Response): Promise<void> {
  const lesson = await Lesson.findOne({ _id: req.params.lessonId, userId: req.user?.id });
  if (!lesson?.video?.url) {
    res.status(404).json({ success: false, message: 'Video not available' });
    return;
  }

  res.json({ url: lesson.video.url, duration: lesson.video.duration, subtitles: lesson.video.subtitles });
}

function buildExportText(lesson: InstanceType<typeof Lesson>): string {
  const req = lesson.generationRequest;
  let text = `AetherLearn AI — ${req.topic}\n`;
  text += `${'='.repeat(50)}\n\n`;
  text += `Subject: ${req.subject} | Difficulty: ${req.difficulty} | Language: ${req.language}\n\n`;

  if (lesson.learningObjectives.length) {
    text += `LEARNING OBJECTIVES\n${'-'.repeat(30)}\n`;
    lesson.learningObjectives.forEach((o, i) => { text += `${i + 1}. ${o}\n`; });
    text += '\n';
  }

  if (lesson.conceptExplanation) {
    const ce = lesson.conceptExplanation;
    text += `CONCEPT EXPLANATION\n${'-'.repeat(30)}\n`;
    text += `Introduction: ${ce.introduction}\n\n`;
    text += `Core Idea: ${ce.coreIdea}\n\n`;
    text += `Why It Works: ${ce.whyItWorks}\n\n`;
    text += `Real World Usage: ${ce.realWorldUsage}\n\n`;
  }

  if (lesson.stepByStepSolution.length) {
    text += `STEP-BY-STEP SOLUTION\n${'-'.repeat(30)}\n`;
    lesson.stepByStepSolution.forEach((s) => { text += `${s}\n`; });
    text += '\n';
  }

  if (lesson.keyTakeaways.length) {
    text += `KEY TAKEAWAYS\n${'-'.repeat(30)}\n`;
    lesson.keyTakeaways.forEach((t, i) => { text += `${i + 1}. ${t}\n`; });
  }

  return text;
}
