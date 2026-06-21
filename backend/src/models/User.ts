import mongoose, { Schema, Document } from 'mongoose';
import type { UserPreferences, AccessibilitySettings } from '../types/index.js';

export interface IUser extends Document {
  name: string;
  email: string;
  password?: string;
  googleId?: string | null;
  role: 'student' | 'teacher';
  preferences: UserPreferences;
  accessibility: AccessibilitySettings;
  onboardingCompleted: boolean;
  createdAt: Date;
  updatedAt: Date;
}

const userSchema = new Schema<IUser>(
  {
    name: { type: String, required: true, trim: true },
    email: { type: String, required: true, unique: true, lowercase: true, trim: true },
    password: { type: String },
    googleId: { type: String, default: null },
    role: { type: String, enum: ['student', 'teacher'], default: 'student' },
    onboardingCompleted: { type: Boolean, default: false },
    preferences: {
      ageGroup: {
        type: String,
        enum: ['Grade 1-5', 'Grade 6-8', 'Grade 9-12', 'College', 'Professional'],
        default: 'College',
      },
      language: { type: String, enum: ['English', 'Hindi', 'Bengali'], default: 'English' },
      learningStyle: {
        type: String,
        enum: ['Visual', 'Audio', 'Reading', 'Mixed'],
        default: 'Visual',
      },
      interests: { type: [String], default: [] },
    },
    accessibility: {
      subtitles: { type: Boolean, default: true },
      imageDescriptions: { type: Boolean, default: true },
      highContrast: { type: Boolean, default: false },
    },
  },
  { timestamps: true }
);

export const User = mongoose.model<IUser>('User', userSchema);
