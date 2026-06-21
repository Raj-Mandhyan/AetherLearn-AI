import { Link } from 'react-router-dom';
import { useQuery } from '@tanstack/react-query';
import { motion } from 'framer-motion';
import { PlusCircle, History, GraduationCap, Sparkles, ArrowRight, Clock } from 'lucide-react';
import { Button } from '@/components/ui/button';
import { Card, CardTitle } from '@/components/ui/card';
import { Badge } from '@/components/ui/badge';
import { HoverCard, FadeIn } from '@/components/effects/PageTransition';
import { lessonService } from '@/services';
import { useAuthStore } from '@/store';
import { formatRelativeTime } from '@/utils/cn';

const quickActions = [
  { to: '/create', icon: PlusCircle, label: 'Generate Lesson', desc: 'Create AI-powered content', gradient: 'from-primary to-secondary' },
  { to: '/history', icon: History, label: 'History', desc: 'View past lessons', gradient: 'from-accent/80 to-primary' },
  { to: '/teacher', icon: GraduationCap, label: 'Teacher Mode', desc: 'Edit & regenerate', gradient: 'from-secondary to-accent' },
];

export default function DashboardPage() {
  const { user } = useAuthStore();

  const { data: history = [] } = useQuery({
    queryKey: ['lesson-history'],
    queryFn: lessonService.getHistory,
  });

  const { data: recommended = [] } = useQuery({
    queryKey: ['recommended'],
    queryFn: lessonService.getRecommended,
  });

  return (
    <div className="mx-auto max-w-6xl space-y-10">
      <FadeIn>
        <div>
          <h1 className="text-3xl font-bold">
            Welcome back, <span className="gradient-text">{user?.name?.split(' ')[0]}</span>
          </h1>
          <p className="mt-2 text-muted">What would you like to learn today?</p>
        </div>
      </FadeIn>

      {/* Quick Actions */}
      <div className="grid gap-4 md:grid-cols-3">
        {quickActions.map((action, i) => (
          <FadeIn key={action.to} delay={i * 0.1}>
            <Link to={action.to}>
              <HoverCard>
                <div className={`relative overflow-hidden rounded-2xl bg-gradient-to-br ${action.gradient} p-6 glow-primary`}>
                  <action.icon className="mb-4 h-8 w-8 text-white" />
                  <h3 className="text-lg font-semibold text-white">{action.label}</h3>
                  <p className="mt-1 text-sm text-white/70">{action.desc}</p>
                  <ArrowRight className="absolute bottom-6 right-6 h-5 w-5 text-white/50" />
                </div>
              </HoverCard>
            </Link>
          </FadeIn>
        ))}
      </div>

      {/* Recent Lessons */}
      <FadeIn delay={0.2}>
        <Card>
          <div className="mb-6 flex items-center justify-between">
            <CardTitle>Recent Lessons</CardTitle>
            <Link to="/history"><Button variant="ghost" size="sm">View all</Button></Link>
          </div>
          {history.length === 0 ? (
            <div className="py-12 text-center">
              <Sparkles className="mx-auto mb-3 h-8 w-8 text-muted" />
              <p className="text-muted">No lessons yet. Create your first one!</p>
              <Link to="/create" className="mt-4 inline-block">
                <Button variant="accent" size="sm">Generate Lesson</Button>
              </Link>
            </div>
          ) : (
            <div className="grid gap-3 sm:grid-cols-2 lg:grid-cols-3">
              {history.slice(0, 3).map((lesson) => (
                <Link key={lesson._id} to={`/lesson/${lesson._id}`}>
                  <motion.div whileHover={{ y: -2 }} className="rounded-xl border border-border p-4 transition-colors hover:border-primary/30">
                    <h4 className="font-medium">{lesson.topic}</h4>
                    <div className="mt-2 flex items-center gap-2">
                      <Badge variant="primary">{lesson.subject}</Badge>
                      <span className="flex items-center gap-1 text-xs text-muted">
                        <Clock className="h-3 w-3" />
                        {formatRelativeTime(lesson.createdAt)}
                      </span>
                    </div>
                  </motion.div>
                </Link>
              ))}
            </div>
          )}
        </Card>
      </FadeIn>

      {/* Recommended */}
      <FadeIn delay={0.3}>
        <Card>
          <CardTitle className="mb-6">Recommended for You</CardTitle>
          <div className="space-y-3">
            {recommended.map((rec) => (
              <Link key={rec.topic} to="/create" state={{ topic: rec.topic, subject: rec.subject }}>
                <div className="flex items-center justify-between rounded-xl border border-border p-4 transition-colors hover:border-accent/30">
                  <div>
                    <p className="font-medium">{rec.topic}</p>
                    <p className="text-sm text-muted">{rec.reason}</p>
                  </div>
                  <Badge variant="accent">{rec.subject}</Badge>
                </div>
              </Link>
            ))}
          </div>
        </Card>
      </FadeIn>
    </div>
  );
}
