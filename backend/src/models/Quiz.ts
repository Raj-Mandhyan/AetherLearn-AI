import mongoose, { Schema, Document, Types } from 'mongoose';
import type { QuizQuestion, QuizAttempt } from '../types/index.js';

export interface IQuiz extends Document {
  lessonId: Types.ObjectId;
  userId: Types.ObjectId;
  questions: QuizQuestion[];
  attempt?: QuizAttempt;
  createdAt: Date;
  updatedAt: Date;
}

const quizSchema = new Schema<IQuiz>(
  {
    lessonId: { type: Schema.Types.ObjectId, ref: 'Lesson', required: true, index: true },
    userId: { type: Schema.Types.ObjectId, ref: 'User', required: true },
    questions: [
      {
        question: { type: String, required: true },
        options: { type: [String], required: true },
        correctAnswer: { type: String, required: true },
        explanation: { type: String, required: true },
      },
    ],
    attempt: {
      score: Number,
      total: Number,
      submitted: { type: Boolean, default: false },
      answers: [Number],
    },
  },
  { timestamps: true }
);

export const Quiz = mongoose.model<IQuiz>('Quiz', quizSchema);
