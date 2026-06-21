import { useState } from 'react';
import { useNavigate } from 'react-router-dom';
import { motion } from 'framer-motion';
import { ArrowRight, Check } from 'lucide-react';
import { Button } from '@/components/ui/button';
import { Card } from '@/components/ui/card';
import { AGE_GROUPS, LANGUAGES, LEARNING_STYLES, SUBJECTS } from '@/constants';
import { userService } from '@/services';
import { useAuthStore } from '@/store';
import { cn } from '@/utils/cn';

export default function OnboardingPage() {
  const navigate = useNavigate();
  const { setUser } = useAuthStore();
  const [step, setStep] = useState(0);
  const [ageGroup, setAgeGroup] = useState('');
  const [language, setLanguage] = useState('');
  const [learningStyle, setLearningStyle] = useState('');
  const [interests, setInterests] = useState<string[]>([]);
  const [loading, setLoading] = useState(false);

  const toggleInterest = (subject: string) => {
    setInterests((prev) =>
      prev.includes(subject) ? prev.filter((s) => s !== subject) : [...prev, subject]
    );
  };

  const handleComplete = async () => {
    setLoading(true);
    try {
      const res = await userService.updatePreferences({
        ageGroup: ageGroup as typeof AGE_GROUPS[number],
        language: language as typeof LANGUAGES[number],
        learningStyle: learningStyle as typeof LEARNING_STYLES[number],
        interests,
        onboardingCompleted: true,
      });
      setUser(res.user);
      navigate('/dashboard');
    } catch {
      navigate('/dashboard');
    } finally {
      setLoading(false);
    }
  };

  const steps = [
    {
      title: 'What\'s your age group?',
      content: (
        <div className="grid gap-3 sm:grid-cols-2">
          {AGE_GROUPS.map((g) => (
            <button
              key={g}
              onClick={() => setAgeGroup(g)}
              className={cn(
                'rounded-xl border p-4 text-left text-sm transition-all',
                ageGroup === g ? 'border-primary bg-primary/15 text-primary' : 'border-border hover:border-primary/30'
              )}
            >
              {g}
            </button>
          ))}
        </div>
      ),
      canNext: !!ageGroup,
    },
    {
      title: 'Preferred language?',
      content: (
        <div className="grid gap-3 sm:grid-cols-3">
          {LANGUAGES.map((l) => (
            <button
              key={l}
              onClick={() => setLanguage(l)}
              className={cn(
                'rounded-xl border p-4 text-sm transition-all',
                language === l ? 'border-primary bg-primary/15 text-primary' : 'border-border hover:border-primary/30'
              )}
            >
              {l}
            </button>
          ))}
        </div>
      ),
      canNext: !!language,
    },
    {
      title: 'How do you learn best?',
      content: (
        <div className="grid gap-3 sm:grid-cols-2">
          {LEARNING_STYLES.map((s) => (
            <button
              key={s}
              onClick={() => setLearningStyle(s)}
              className={cn(
                'rounded-xl border p-4 text-sm transition-all',
                learningStyle === s ? 'border-primary bg-primary/15 text-primary' : 'border-border hover:border-primary/30'
              )}
            >
              {s}
            </button>
          ))}
        </div>
      ),
      canNext: !!learningStyle,
    },
    {
      title: 'What interests you?',
      content: (
        <div className="grid gap-3">
          {SUBJECTS.map((s) => (
            <button
              key={s}
              onClick={() => toggleInterest(s)}
              className={cn(
                'flex items-center justify-between rounded-xl border p-4 text-sm transition-all',
                interests.includes(s) ? 'border-primary bg-primary/15 text-primary' : 'border-border hover:border-primary/30'
              )}
            >
              {s}
              {interests.includes(s) && <Check className="h-4 w-4" />}
            </button>
          ))}
        </div>
      ),
      canNext: interests.length > 0,
    },
  ];

  const current = steps[step];

  return (
    <div className="flex min-h-screen items-center justify-center p-4">
      <motion.div initial={{ opacity: 0, y: 20 }} animate={{ opacity: 1, y: 0 }} className="w-full max-w-lg">
        <div className="mb-8 text-center">
          <div className="mb-4 flex justify-center gap-2">
            {steps.map((_, i) => (
              <div
                key={i}
                className={cn('h-1.5 rounded-full transition-all', i <= step ? 'w-8 bg-primary' : 'w-4 bg-border')}
              />
            ))}
          </div>
          <h1 className="text-2xl font-bold">{current.title}</h1>
          <p className="mt-2 text-sm text-muted">Step {step + 1} of {steps.length}</p>
        </div>

        <Card className="glass-strong p-8">
          {current.content}

          <div className="mt-8 flex justify-between">
            {step > 0 ? (
              <Button variant="ghost" onClick={() => setStep(step - 1)}>Back</Button>
            ) : (
              <div />
            )}
            {step < steps.length - 1 ? (
              <Button variant="accent" disabled={!current.canNext} onClick={() => setStep(step + 1)}>
                Continue <ArrowRight className="h-4 w-4" />
              </Button>
            ) : (
              <Button variant="accent" disabled={!current.canNext || loading} onClick={handleComplete}>
                {loading ? 'Saving...' : 'Save & Continue'}
              </Button>
            )}
          </div>
        </Card>
      </motion.div>
    </div>
  );
}
