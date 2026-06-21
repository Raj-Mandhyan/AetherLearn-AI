import { api } from './api';
import type {
  AuthResponse,
  User,
  Lesson,
  LessonHistoryItem,
  LessonStatus,
  QuizData,
  QuizResult,
  Recommendation,
  GenerateLessonPayload,
  UserPreferences,
  AccessibilitySettings,
} from '@/types';

export const authService = {
  register: (name: string, email: string, password: string) =>
    api.post<AuthResponse>('/auth/register', { name, email, password }),

  login: (email: string, password: string) =>
    api.post<AuthResponse>('/auth/login', { email, password }),

  getProfile: () => api.get<User>('/auth/profile'),
};

export const userService = {
  updatePreferences: (prefs: Partial<UserPreferences> & { onboardingCompleted?: boolean }) =>
    api.put<{ success: boolean; user: User }>('/users/preferences', prefs),

  updateAccessibility: (settings: Partial<AccessibilitySettings>) =>
    api.put<{ success: boolean }>('/users/accessibility', settings),

  updateProfile: (data: { name?: string }) =>
    api.put<{ success: boolean; user: User }>('/users/profile', data),
};

export const lessonService = {
  generate: (payload: GenerateLessonPayload) =>
    api.post<{ success: boolean; lessonId: string; status: string }>('/lessons/generate', payload),

  getStatus: (id: string) => api.get<LessonStatus>(`/lessons/${id}/status`),

  getById: (id: string) => api.get<Lesson>(`/lessons/${id}`),

  getHistory: () => api.get<LessonHistoryItem[]>('/lessons/history'),

  getRecommended: () => api.get<Recommendation[]>('/lessons/recommended'),

  delete: (id: string) => api.delete<{ success: boolean }>(`/lessons/${id}`),

  duplicate: (id: string) =>
    api.post<{ success: boolean; lessonId: string }>(`/lessons/${id}/duplicate`),

  update: (id: string, data: Partial<Lesson>) =>
    api.put<{ success: boolean; lesson: Lesson }>(`/lessons/${id}`, data),

  regenerateDiagram: (id: string) =>
    api.post<{ success: boolean }>(`/lessons/${id}/regenerate-diagram`),

  regenerateQuiz: (id: string) =>
    api.post<{ success: boolean }>(`/lessons/${id}/regenerate-quiz`),
};

export const quizService = {
  getByLesson: (lessonId: string) => api.get<QuizData>(`/quizzes/${lessonId}`),

  submit: (lessonId: string, answers: number[]) =>
    api.post<QuizResult>(`/quizzes/${lessonId}/submit`, { answers }),
};

export const exportService = {
  downloadPdf: async (lessonId: string, topic: string) => {
    const token = localStorage.getItem('aether_token');
    const res = await fetch(`/api/export/pdf/${lessonId}`, {
      headers: token ? { Authorization: `Bearer ${token}` } : {},
    });
    const blob = await res.blob();
    const url = URL.createObjectURL(blob);
    const a = document.createElement('a');
    a.href = url;
    a.download = `${topic.replace(/\s/g, '_')}.txt`;
    a.click();
    URL.revokeObjectURL(url);
  },

  getAudio: (lessonId: string) =>
    api.get<{ url: string; duration?: number }>(`/export/audio/${lessonId}`),

  getVideo: (lessonId: string) =>
    api.get<{ url: string; duration?: number; subtitles?: string }>(`/export/video/${lessonId}`),
};
