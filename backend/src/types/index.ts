export interface UserPreferences {
  ageGroup: 'Grade 1-5' | 'Grade 6-8' | 'Grade 9-12' | 'College' | 'Professional';
  language: 'English' | 'Hindi' | 'Bengali';
  learningStyle: 'Visual' | 'Audio' | 'Reading' | 'Mixed';
  interests: string[];
}

export interface AccessibilitySettings {
  subtitles: boolean;
  imageDescriptions: boolean;
  highContrast: boolean;
}

export interface GenerationOutputs {
  text: boolean;
  diagram: boolean;
  audio: boolean;
  video: boolean;
  quiz: boolean;
}

export interface GenerationRequest {
  topic: string;
  subject: 'Mathematics' | 'Computer Science' | 'Geography';
  difficulty: 'Beginner' | 'Intermediate' | 'Advanced';
  language: 'English' | 'Hindi' | 'Bengali';
  learningGoal?: string;
  outputs: GenerationOutputs;
}

export interface ConceptExplanation {
  introduction: string;
  coreIdea: string;
  whyItWorks: string;
  realWorldUsage: string;
}

export interface LessonExample {
  title: string;
  content: string;
}

export interface DiagramData {
  type: 'mermaid' | 'image';
  code?: string;
  url?: string;
}

export interface MediaData {
  url: string;
  duration?: number;
  subtitles?: string;
}

export interface ConfidenceData {
  score: number;
  hallucinationRisk: 'Low' | 'Medium' | 'High';
}

export interface SourceData {
  title: string;
  url?: string;
}

export interface GenerationSteps {
  understanding: 'pending' | 'processing' | 'completed';
  objectives: 'pending' | 'processing' | 'completed';
  content: 'pending' | 'processing' | 'completed';
  diagram: 'pending' | 'processing' | 'completed';
  audio: 'pending' | 'processing' | 'completed';
  video: 'pending' | 'processing' | 'completed';
  quiz: 'pending' | 'processing' | 'completed';
}

export interface QuizQuestion {
  question: string;
  options: string[];
  correctAnswer: string;
  explanation: string;
}

export interface QuizAttempt {
  score: number;
  total: number;
  submitted: boolean;
  answers?: number[];
}

import type { Request } from 'express';

export interface AuthRequest extends Request {
  user?: {
    id: string;
    email: string;
    name: string;
    role: string;
  };
}
