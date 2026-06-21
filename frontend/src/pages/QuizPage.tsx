import { useState } from 'react';
import { useParams, Link } from 'react-router-dom';
import { useQuery, useMutation } from '@tanstack/react-query';
import { motion, AnimatePresence } from 'framer-motion';
import { ChevronLeft, ChevronRight, Trophy, CheckCircle, XCircle } from 'lucide-react';
import { Card, CardTitle } from '@/components/ui/card';
import { Button } from '@/components/ui/button';
import { quizService } from '@/services';
import { cn } from '@/utils/cn';
import type { QuizResult } from '@/types';

export default function QuizPage() {
  const { lessonId } = useParams<{ lessonId: string }>();
  const [current, setCurrent] = useState(0);
  const [answers, setAnswers] = useState<number[]>([]);
  const [result, setResult] = useState<QuizResult | null>(null);

  const { data: quiz, isLoading } = useQuery({
    queryKey: ['quiz', lessonId],
    queryFn: () => quizService.getByLesson(lessonId!),
    enabled: !!lessonId,
  });

  const submitMutation = useMutation({
    mutationFn: () => quizService.submit(lessonId!, answers),
    onSuccess: (data) => setResult(data),
  });

  if (isLoading) {
    return <div className="flex min-h-[60vh] items-center justify-center"><div className="h-8 w-8 animate-spin rounded-full border-2 border-primary border-t-transparent" /></div>;
  }

  if (!quiz?.questions.length) {
    return <div className="text-center text-muted py-20">Quiz not available for this lesson</div>;
  }

  if (result) {
    return (
      <div className="mx-auto max-w-2xl py-8">
        <motion.div initial={{ scale: 0.9, opacity: 0 }} animate={{ scale: 1, opacity: 1 }}>
          <Card className="text-center p-8">
            <Trophy className="mx-auto mb-4 h-12 w-12 text-accent" />
            <h1 className="text-3xl font-bold">Quiz Complete!</h1>
            <p className="mt-2 text-5xl font-bold gradient-text">{result.score}/{result.total}</p>
            <p className="mt-1 text-muted">{result.percentage}% correct</p>
          </Card>

          <div className="mt-6 space-y-4">
            {result.explanations.map((exp, i) => (
              <Card key={i} className="p-4">
                <div className="flex items-start gap-3">
                  {exp.correct ? <CheckCircle className="h-5 w-5 text-emerald-400 shrink-0" /> : <XCircle className="h-5 w-5 text-red-400 shrink-0" />}
                  <div>
                    <p className="font-medium text-sm">{exp.question}</p>
                    <p className="mt-1 text-xs text-muted">Your answer: {exp.selectedAnswer}</p>
                    {!exp.correct && <p className="text-xs text-emerald-400">Correct: {exp.correctAnswer}</p>}
                    <p className="mt-2 text-sm text-muted">{exp.explanation}</p>
                  </div>
                </div>
              </Card>
            ))}
          </div>

          <Link to={`/lesson/${lessonId}`} className="mt-6 block">
            <Button variant="accent" className="w-full">Back to Lesson</Button>
          </Link>
        </motion.div>
      </div>
    );
  }

  const question = quiz.questions[current];
  const selected = answers[current];

  return (
    <div className="mx-auto max-w-2xl py-8">
      <div className="mb-6 flex items-center justify-between">
        <Link to={`/lesson/${lessonId}`}><Button variant="ghost" size="sm"><ChevronLeft className="h-4 w-4" /> Back</Button></Link>
        <span className="text-sm text-muted">Question {current + 1} of {quiz.questions.length}</span>
      </div>

      <div className="mb-4 h-1.5 rounded-full bg-surface-elevated">
        <div className="h-full rounded-full bg-primary transition-all" style={{ width: `${((current + 1) / quiz.questions.length) * 100}%` }} />
      </div>

      <AnimatePresence mode="wait">
        <motion.div key={current} initial={{ opacity: 0, x: 20 }} animate={{ opacity: 1, x: 0 }} exit={{ opacity: 0, x: -20 }}>
          <Card className="p-8">
            <CardTitle className="mb-6">{question.question}</CardTitle>
            <div className="space-y-3">
              {question.options.map((opt, i) => (
                <button
                  key={i}
                  onClick={() => {
                    const newAnswers = [...answers];
                    newAnswers[current] = i;
                    setAnswers(newAnswers);
                  }}
                  className={cn(
                    'flex w-full items-center gap-3 rounded-xl border p-4 text-left text-sm transition-all',
                    selected === i ? 'border-primary bg-primary/15 text-primary' : 'border-border hover:border-primary/30'
                  )}
                >
                  <span className="flex h-8 w-8 shrink-0 items-center justify-center rounded-lg bg-surface-elevated text-xs font-bold">
                    {String.fromCharCode(65 + i)}
                  </span>
                  {opt}
                </button>
              ))}
            </div>
          </Card>
        </motion.div>
      </AnimatePresence>

      <div className="mt-6 flex justify-between">
        <Button variant="ghost" disabled={current === 0} onClick={() => setCurrent(current - 1)}>
          <ChevronLeft className="h-4 w-4" /> Previous
        </Button>
        {current < quiz.questions.length - 1 ? (
          <Button variant="accent" disabled={selected === undefined} onClick={() => setCurrent(current + 1)}>
            Next <ChevronRight className="h-4 w-4" />
          </Button>
        ) : (
          <Button variant="accent" disabled={answers.length < quiz.questions.length} onClick={() => submitMutation.mutate()}>
            {submitMutation.isPending ? 'Submitting...' : 'Submit Quiz'}
          </Button>
        )}
      </div>
    </div>
  );
}
