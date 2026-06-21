export const APP_NAME = 'AetherLearn AI';
export const APP_TAGLINE = 'Universal Generative AI Teaching Agent';

export const COLORS = {
  background: '#030712',
  surface: '#0F172A',
  primary: '#7C3AED',
  secondary: '#A855F7',
  accent: '#22D3EE',
  text: '#FFFFFF',
  muted: '#94A3B8',
} as const;

export const SUBJECTS = ['Mathematics', 'Computer Science', 'Geography'] as const;
export const DIFFICULTIES = ['Beginner', 'Intermediate', 'Advanced'] as const;
export const LANGUAGES = ['English', 'Hindi', 'Bengali'] as const;
export const AGE_GROUPS = ['Grade 1-5', 'Grade 6-8', 'Grade 9-12', 'College', 'Professional'] as const;
export const LEARNING_STYLES = ['Visual', 'Audio', 'Reading', 'Mixed'] as const;
export const LEARNING_GOALS = [
  'Exam Preparation',
  'Interview Preparation',
  'Quick Revision',
  'Deep Understanding',
] as const;

export const GENERATION_STEPS = [
  { key: 'understanding', label: 'Understanding Topic' },
  { key: 'objectives', label: 'Creating Objectives' },
  { key: 'content', label: 'Generating Content' },
  { key: 'diagram', label: 'Generating Diagram' },
  { key: 'audio', label: 'Generating Audio' },
  { key: 'video', label: 'Generating Video' },
  { key: 'quiz', label: 'Generating Quiz' },
] as const;

export const CURSOR_PARTICLES = ['π', 'Σ', '∞', '√', 'λ', '{}'] as const;

export const API_BASE = import.meta.env.VITE_API_URL ?? '/api';
