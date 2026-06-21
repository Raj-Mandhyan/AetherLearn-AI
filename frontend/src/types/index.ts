export interface UserPreferences {
  ageGroup: string;
  language: string;
  learningStyle: string;
  interests: string[];
}

export interface AccessibilitySettings {
  subtitles: boolean;
  imageDescriptions: boolean;
  highContrast: boolean;
}

export interface User {
  _id: string;
  name: string;
  email: string;
  role: string;
  onboardingCompleted: boolean;
  preferences: UserPreferences;
  accessibility: AccessibilitySettings;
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
  subject: string;
  difficulty: string;
  language: string;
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
  type: string;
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
  hallucinationRisk: string;
}

export interface SourceData {
  title: string;
  url?: string;
}

export interface GenerationSteps {
  understanding?: string;
  objectives?: string;
  content?: string;
  diagram?: string;
  audio?: string;
  video?: string;
  quiz?: string;
}

export interface Lesson {
  _id: string;
  userId: string;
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
  generationSteps?: GenerationSteps;
  generationLogs?: string[];
  createdAt: string;
  updatedAt: string;
}

export interface LessonHistoryItem {
  _id: string;
  topic: string;
  subject: string;
  difficulty: string;
  language: string;
  status: string;
  estimatedTime?: string;
  confidence?: number;
  createdAt: string;
}

export interface LessonStatus {
  status: string;
  progress: number;
  steps: GenerationSteps;
  logs: string[];
  topic: string;
}

export interface QuizQuestion {
  question: string;
  options: string[];
}

export interface QuizData {
  _id: string;
  lessonId: string;
  questions: QuizQuestion[];
  attempt?: {
    score: number;
    total: number;
    submitted: boolean;
  };
}

export interface QuizResult {
  score: number;
  total: number;
  percentage: number;
  explanations: {
    question: string;
    correct: boolean;
    selectedAnswer: string;
    correctAnswer: string;
    explanation: string;
  }[];
}

export interface Recommendation {
  topic: string;
  subject: string;
  reason: string;
}

export interface AuthResponse {
  success: boolean;
  token: string;
  user: User;
}

export interface GenerateLessonPayload {
  topic: string;
  subject: string;
  difficulty: string;
  language: string;
  learningGoal?: string;
  outputs: GenerationOutputs;
}
