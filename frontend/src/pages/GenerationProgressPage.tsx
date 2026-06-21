import { useEffect } from 'react';
import { useParams, useNavigate } from 'react-router-dom';
import { useQuery } from '@tanstack/react-query';
import { motion } from 'framer-motion';
import { Check, Loader2, Circle } from 'lucide-react';
import { Card } from '@/components/ui/card';
import { GENERATION_STEPS } from '@/constants';
import { lessonService } from '@/services';
import { cn } from '@/utils/cn';

export default function GenerationProgressPage() {
  const { id } = useParams<{ id: string }>();
  const navigate = useNavigate();

  const { data: status } = useQuery({
    queryKey: ['lesson-status', id],
    queryFn: () => lessonService.getStatus(id!),
    enabled: !!id,
    refetchInterval: (query) => (query.state.data?.status === 'completed' ? false : 1000),
  });

  useEffect(() => {
    if (status?.status === 'completed' && id) {
      const timer = setTimeout(() => navigate(`/lesson/${id}`), 1500);
      return () => clearTimeout(timer);
    }
  }, [status?.status, id, navigate]);

  const progress = status?.progress ?? 0;

  return (
    <div className="mx-auto flex min-h-[80vh] max-w-4xl flex-col items-center justify-center">
      {/* AI Core */}
      <div className="relative mb-12">
        <motion.div
          animate={{ rotate: 360 }}
          transition={{ duration: 20, repeat: Infinity, ease: 'linear' }}
          className="absolute inset-0 h-48 w-48 rounded-full border border-dashed border-primary/30"
        />
        {[0, 60, 120, 180, 240, 300].map((deg, i) => (
          <motion.div
            key={deg}
            className="absolute h-3 w-3 rounded-full bg-accent"
            style={{
              top: '50%',
              left: '50%',
              transform: `rotate(${deg}deg) translateX(96px) translateY(-50%)`,
            }}
            animate={{ opacity: [0.4, 1, 0.4] }}
            transition={{ duration: 2, repeat: Infinity, delay: i * 0.3 }}
          />
        ))}
        <motion.div
          animate={{ scale: [1, 1.05, 1] }}
          transition={{ duration: 2, repeat: Infinity }}
          className="relative flex h-48 w-48 items-center justify-center rounded-full bg-gradient-to-br from-primary via-secondary to-accent glow-primary"
        >
          <span className="text-4xl font-bold text-white">{progress}%</span>
        </motion.div>
      </div>

      <h1 className="mb-2 text-2xl font-bold">
        Generating: <span className="gradient-text">{status?.topic ?? '...'}</span>
      </h1>
      <p className="mb-8 text-muted">Watch AI craft your personalized lesson</p>

      {/* Progress bar */}
      <div className="mb-8 h-2 w-full max-w-md overflow-hidden rounded-full bg-surface-elevated">
        <motion.div
          className="h-full rounded-full bg-gradient-to-r from-primary to-accent"
          animate={{ width: `${progress}%` }}
          transition={{ duration: 0.5 }}
        />
      </div>

      {/* Steps */}
      <Card className="w-full max-w-lg p-6">
        <div className="space-y-4">
          {GENERATION_STEPS.map((step) => {
            const stepStatus = status?.steps?.[step.key as keyof typeof status.steps] ?? 'pending';
            return (
              <div key={step.key} className="flex items-center gap-3">
                {stepStatus === 'completed' ? (
                  <Check className="h-5 w-5 text-emerald-400" />
                ) : stepStatus === 'processing' ? (
                  <Loader2 className="h-5 w-5 animate-spin text-primary" />
                ) : (
                  <Circle className="h-5 w-5 text-muted/40" />
                )}
                <span className={cn('text-sm', stepStatus === 'completed' ? 'text-text' : 'text-muted')}>
                  {step.label}
                </span>
              </div>
            );
          })}
        </div>
      </Card>

      {/* Terminal logs */}
      <Card className="mt-6 w-full max-w-lg p-4 font-mono text-xs">
        <div className="mb-2 text-muted">terminal — aether-ai-core</div>
        <div className="max-h-32 space-y-1 overflow-y-auto hide-scrollbar">
          {(status?.logs ?? ['Initializing...']).slice(-8).map((log, i) => (
            <motion.div
              key={i}
              initial={{ opacity: 0, x: -10 }}
              animate={{ opacity: 1, x: 0 }}
              className="text-accent/80"
            >
              {log}
            </motion.div>
          ))}
        </div>
      </Card>
    </div>
  );
}
