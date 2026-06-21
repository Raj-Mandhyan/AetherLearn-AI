import mongoose, { Schema, Document, Types } from 'mongoose';
import type {
  GenerationRequest,
  ConceptExplanation,
  LessonExample,
  DiagramData,
  MediaData,
  ConfidenceData,
  SourceData,
  GenerationSteps,
} from '../types/index.js';

export interface ILesson extends Document {
  userId: Types.ObjectId;
  generationRequest: GenerationRequest;
  status: 'pending' | 'processing' | 'completed' | 'failed';
  estimatedTime?: string;
  learningObjectives: string[];
  conceptExplanation?: ConceptExplanation;
  examples: LessonExample[];
  stepByStepSolution: string[];
  diagram?: DiagramData;
  audio?: MediaData;
  video?: MediaData;
  confidence?: ConfidenceData;
  sources: SourceData[];
  keyTakeaways: string[];
  generationSteps: GenerationSteps;
  generationLogs: string[];
  createdAt: Date;
  updatedAt: Date;
}

const generationStepsSchema = new Schema<GenerationSteps>(
  {
    understanding: { type: String, enum: ['pending', 'processing', 'completed'], default: 'pending' },
    objectives: { type: String, enum: ['pending', 'processing', 'completed'], default: 'pending' },
    content: { type: String, enum: ['pending', 'processing', 'completed'], default: 'pending' },
    diagram: { type: String, enum: ['pending', 'processing', 'completed'], default: 'pending' },
    audio: { type: String, enum: ['pending', 'processing', 'completed'], default: 'pending' },
    video: { type: String, enum: ['pending', 'processing', 'completed'], default: 'pending' },
    quiz: { type: String, enum: ['pending', 'processing', 'completed'], default: 'pending' },
  },
  { _id: false }
);

const lessonSchema = new Schema<ILesson>(
  {
    userId: { type: Schema.Types.ObjectId, ref: 'User', required: true, index: true },
    generationRequest: {
      topic: { type: String, required: true },
      subject: { type: String, enum: ['Mathematics', 'Computer Science', 'Geography'], required: true },
      difficulty: { type: String, enum: ['Beginner', 'Intermediate', 'Advanced'], required: true },
      language: { type: String, enum: ['English', 'Hindi', 'Bengali'], required: true },
      learningGoal: { type: String },
      outputs: {
        text: { type: Boolean, default: true },
        diagram: { type: Boolean, default: true },
        audio: { type: Boolean, default: true },
        video: { type: Boolean, default: true },
        quiz: { type: Boolean, default: true },
      },
    },
    status: {
      type: String,
      enum: ['pending', 'processing', 'completed', 'failed'],
      default: 'pending',
      index: true,
    },
    estimatedTime: { type: String },
    learningObjectives: { type: [String], default: [] },
    conceptExplanation: {
      introduction: String,
      coreIdea: String,
      whyItWorks: String,
      realWorldUsage: String,
    },
    examples: [{ title: String, content: String }],
    stepByStepSolution: { type: [String], default: [] },
    diagram: { type: { type: String }, code: String, url: String },
    audio: { url: String, duration: Number },
    video: { url: String, duration: Number, subtitles: String },
    confidence: { score: Number, hallucinationRisk: { type: String, enum: ['Low', 'Medium', 'High'] } },
    sources: [{ title: String, url: String }],
    keyTakeaways: { type: [String], default: [] },
    generationSteps: { type: generationStepsSchema, default: () => ({}) },
    generationLogs: { type: [String], default: [] },
  },
  { timestamps: true }
);

lessonSchema.index({ createdAt: -1 });
lessonSchema.index({ 'generationRequest.topic': 'text' });

export const Lesson = mongoose.model<ILesson>('Lesson', lessonSchema);
