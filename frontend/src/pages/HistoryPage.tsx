import { Link } from 'react-router-dom';
import { useQuery, useMutation, useQueryClient } from '@tanstack/react-query';
import { motion } from 'framer-motion';
import { Clock, Trash2, Copy, ExternalLink, History } from 'lucide-react';
import { Card } from '@/components/ui/card';
import { Badge } from '@/components/ui/badge';
import { Button } from '@/components/ui/button';
import { HoverCard } from '@/components/effects/PageTransition';
import { lessonService } from '@/services';
import { formatRelativeTime } from '@/utils/cn';

export default function HistoryPage() {
  const queryClient = useQueryClient();

  const { data: history = [], isLoading } = useQuery({
    queryKey: ['lesson-history'],
    queryFn: lessonService.getHistory,
  });

  const deleteMutation = useMutation({
    mutationFn: lessonService.delete,
    onSuccess: () => queryClient.invalidateQueries({ queryKey: ['lesson-history'] }),
  });

  const duplicateMutation = useMutation({
    mutationFn: lessonService.duplicate,
    onSuccess: () => queryClient.invalidateQueries({ queryKey: ['lesson-history'] }),
  });

  return (
    <div className="mx-auto max-w-4xl space-y-8">
      <div>
        <h1 className="text-3xl font-bold">Lesson <span className="gradient-text">History</span></h1>
        <p className="mt-2 text-muted">All your AI-generated lessons</p>
      </div>

      {isLoading ? (
        <div className="flex justify-center py-20"><div className="h-8 w-8 animate-spin rounded-full border-2 border-primary border-t-transparent" /></div>
      ) : history.length === 0 ? (
        <Card className="py-16 text-center">
          <History className="mx-auto mb-4 h-10 w-10 text-muted" />
          <p className="text-muted">No lessons generated yet</p>
          <Link to="/create"><Button variant="accent" className="mt-4">Create First Lesson</Button></Link>
        </Card>
      ) : (
        <div className="space-y-4">
          {history.map((lesson, i) => (
            <HoverCard key={lesson._id}>
              <motion.div initial={{ opacity: 0, y: 10 }} animate={{ opacity: 1, y: 0 }} transition={{ delay: i * 0.05 }}>
                <Card className="flex flex-col gap-4 sm:flex-row sm:items-center sm:justify-between">
                  <div>
                    <h3 className="font-semibold">{lesson.topic}</h3>
                    <div className="mt-2 flex flex-wrap items-center gap-2">
                      <Badge variant="primary">{lesson.subject}</Badge>
                      <Badge>{lesson.difficulty}</Badge>
                      <Badge variant={lesson.status === 'completed' ? 'success' : 'warning'}>{lesson.status}</Badge>
                      <span className="flex items-center gap-1 text-xs text-muted"><Clock className="h-3 w-3" />{formatRelativeTime(lesson.createdAt)}</span>
                    </div>
                  </div>
                  <div className="flex gap-2">
                    <Link to={`/lesson/${lesson._id}`}><Button variant="accent" size="sm"><ExternalLink className="h-4 w-4" /> Open</Button></Link>
                    <Button variant="secondary" size="sm" onClick={() => duplicateMutation.mutate(lesson._id)}><Copy className="h-4 w-4" /></Button>
                    <Button variant="destructive" size="sm" onClick={() => deleteMutation.mutate(lesson._id)}><Trash2 className="h-4 w-4" /></Button>
                  </div>
                </Card>
              </motion.div>
            </HoverCard>
          ))}
        </div>
      )}
    </div>
  );
}
