import { useState } from 'react';
import { useNavigate, useLocation } from 'react-router-dom';
import { motion, AnimatePresence } from 'framer-motion';
import { Sparkles, Zap } from 'lucide-react';
import { Button } from '@/components/ui/button';
import { Input } from '@/components/ui/input';
import { Card } from '@/components/ui/card';
import { SUBJECTS, DIFFICULTIES, LANGUAGES, LEARNING_GOALS } from '@/constants';
import { lessonService } from '@/services';
import { useGenerationStore } from '@/store';
import { cn } from '@/utils/cn';
import type { GenerateLessonPayload } from '@/types';

export default function CreateLessonPage() {
  const navigate = useNavigate();
  const location = useLocation();
  const state = location.state as { topic?: string; subject?: string } | null;
  const { setPendingLessonId } = useGenerationStore();

  const [topic, setTopic] = useState(state?.topic ?? '');
  const [subject, setSubject] = useState(state?.subject ?? 'Computer Science');
  const [difficulty, setDifficulty] = useState('Intermediate');
  const [language, setLanguage] = useState('English');
  const [learningGoal, setLearningGoal] = useState('');
  const [outputs, setOutputs] = useState({ text: true, diagram: true, audio: true, video: true, quiz: true });
  const [activating, setActivating] = useState(false);
  const [error, setError] = useState('');

  const toggleOutput = (key: keyof typeof outputs) => {
    setOutputs((prev) => ({ ...prev, [key]: !prev[key] }));
  };

  const handleGenerate = async () => {
    if (!topic.trim()) {
      setError('Please enter a topic');
      return;
    }
    setError('');
    setActivating(true);

    await new Promise((r) => setTimeout(r, 2000));

    try {
      const payload: GenerateLessonPayload = {
        topic: topic.trim(),
        subject,
        difficulty,
        language,
        learningGoal: learningGoal || undefined,
        outputs,
      };
      const res = await lessonService.generate(payload);
      setPendingLessonId(res.lessonId);
      navigate(`/generate/${res.lessonId}`);
    } catch {
      setError('Failed to start generation. Please try again.');
      setActivating(false);
    }
  };

  return (
    <div className="mx-auto flex min-h-[80vh] max-w-2xl items-center justify-center">
      <AnimatePresence mode="wait">
        {activating ? (
          <motion.div
            key="activation"
            initial={{ scale: 0.8, opacity: 0 }}
            animate={{ scale: 1, opacity: 1 }}
            className="flex flex-col items-center"
          >
            <motion.div
              animate={{ scale: [1, 1.2, 1], rotate: [0, 180, 360] }}
              transition={{ duration: 2, repeat: Infinity }}
              className="relative mb-8"
            >
              <div className="h-32 w-32 rounded-full bg-gradient-to-br from-primary to-accent glow-primary" />
              <motion.div
                animate={{ scale: [1, 2, 1], opacity: [0.5, 0, 0.5] }}
                transition={{ duration: 1.5, repeat: Infinity }}
                className="absolute inset-0 rounded-full border-2 border-primary"
              />
              <Sparkles className="absolute inset-0 m-auto h-12 w-12 text-white" />
            </motion.div>
            <p className="text-lg font-medium gradient-text">Activating AI Core...</p>
          </motion.div>
        ) : (
          <motion.div key="form" initial={{ opacity: 0, y: 20 }} animate={{ opacity: 1, y: 0 }} className="w-full">
            <div className="mb-8 text-center">
              <h1 className="text-3xl font-bold">Create a <span className="gradient-text">Lesson</span></h1>
              <p className="mt-2 text-muted">Configure your AI-generated learning experience</p>
            </div>

            <Card className="glass-strong space-y-6 p-8">
              <Input
                id="topic"
                label="What do you want to learn today?"
                placeholder="e.g. Binary Search, Monsoon Formation, Pythagoras Theorem"
                value={topic}
                onChange={(e) => setTopic(e.target.value)}
              />

              <div className="space-y-2">
                <label className="text-sm font-medium text-muted">Subject</label>
                <div className="grid grid-cols-3 gap-2">
                  {SUBJECTS.map((s) => (
                    <button
                      key={s}
                      type="button"
                      onClick={() => setSubject(s)}
                      className={cn(
                        'rounded-xl border p-3 text-xs font-medium transition-all sm:text-sm',
                        subject === s ? 'border-primary bg-primary/15 text-primary' : 'border-border hover:border-primary/30'
                      )}
                    >
                      {s}
                    </button>
                  ))}
                </div>
              </div>

              <div className="space-y-2">
                <label className="text-sm font-medium text-muted">Difficulty: {difficulty}</label>
                <input
                  type="range"
                  min={0}
                  max={2}
                  value={DIFFICULTIES.indexOf(difficulty as typeof DIFFICULTIES[number])}
                  onChange={(e) => setDifficulty(DIFFICULTIES[Number(e.target.value)])}
                  className="w-full accent-primary"
                />
                <div className="flex justify-between text-xs text-muted">
                  {DIFFICULTIES.map((d) => <span key={d}>{d}</span>)}
                </div>
              </div>

              <div className="space-y-2">
                <label className="text-sm font-medium text-muted">Language</label>
                <div className="grid grid-cols-3 gap-2">
                  {LANGUAGES.map((l) => (
                    <button
                      key={l}
                      type="button"
                      onClick={() => setLanguage(l)}
                      className={cn(
                        'rounded-xl border p-3 text-sm transition-all',
                        language === l ? 'border-primary bg-primary/15 text-primary' : 'border-border hover:border-primary/30'
                      )}
                    >
                      {l}
                    </button>
                  ))}
                </div>
              </div>

              <div className="space-y-2">
                <label className="text-sm font-medium text-muted">Output Types</label>
                <div className="flex flex-wrap gap-2">
                  {(Object.keys(outputs) as (keyof typeof outputs)[]).map((key) => (
                    <button
                      key={key}
                      type="button"
                      onClick={() => toggleOutput(key)}
                      className={cn(
                        'rounded-full border px-4 py-2 text-sm capitalize transition-all',
                        outputs[key] ? 'border-primary bg-primary/15 text-primary' : 'border-border text-muted'
                      )}
                    >
                      {key}
                    </button>
                  ))}
                </div>
              </div>

              <div className="space-y-2">
                <label className="text-sm font-medium text-muted">Learning Goal (optional)</label>
                <div className="grid grid-cols-2 gap-2">
                  {LEARNING_GOALS.map((g) => (
                    <button
                      key={g}
                      type="button"
                      onClick={() => setLearningGoal(g)}
                      className={cn(
                        'rounded-xl border p-3 text-xs transition-all sm:text-sm',
                        learningGoal === g ? 'border-accent bg-accent/15 text-accent' : 'border-border hover:border-accent/30'
                      )}
                    >
                      {g}
                    </button>
                  ))}
                </div>
              </div>

              {error && <p className="text-sm text-red-400">{error}</p>}

              <Button variant="accent" size="lg" className="w-full group" onClick={handleGenerate}>
                <Zap className="h-5 w-5 transition-transform group-hover:scale-110" />
                Generate Lesson
              </Button>
            </Card>
          </motion.div>
        )}
      </AnimatePresence>
    </div>
  );
}
