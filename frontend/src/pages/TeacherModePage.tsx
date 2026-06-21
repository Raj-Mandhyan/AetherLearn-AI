import { useState } from 'react';
import { useParams, Link } from 'react-router-dom';
import { useQuery, useMutation, useQueryClient } from '@tanstack/react-query';
import { GraduationCap, RefreshCw, Save, Image, HelpCircle } from 'lucide-react';
import { Card, CardTitle } from '@/components/ui/card';
import { Button } from '@/components/ui/button';
import { Badge } from '@/components/ui/badge';
import { lessonService } from '@/services';
import { AGE_GROUPS } from '@/constants';

export default function TeacherModePage() {
  const { id } = useParams<{ id: string }>();
  const queryClient = useQueryClient();
  const [audience, setAudience] = useState('Grade 10');
  const [editIntro, setEditIntro] = useState('');
  const [saved, setSaved] = useState(false);

  const { data: lesson, isLoading } = useQuery({
    queryKey: ['lesson', id],
    queryFn: () => lessonService.getById(id!),
    enabled: !!id,
  });

  const updateMutation = useMutation({
    mutationFn: (data: Parameters<typeof lessonService.update>[1]) => lessonService.update(id!, data),
    onSuccess: () => { queryClient.invalidateQueries({ queryKey: ['lesson', id] }); setSaved(true); setTimeout(() => setSaved(false), 2000); },
  });

  const regenDiagram = useMutation({
    mutationFn: () => lessonService.regenerateDiagram(id!),
    onSuccess: () => queryClient.invalidateQueries({ queryKey: ['lesson', id] }),
  });

  const regenQuiz = useMutation({
    mutationFn: () => lessonService.regenerateQuiz(id!),
    onSuccess: () => queryClient.invalidateQueries({ queryKey: ['quiz', id] }),
  });

  if (isLoading) return <div className="flex min-h-[60vh] items-center justify-center"><div className="h-8 w-8 animate-spin rounded-full border-2 border-primary border-t-transparent" /></div>;

  if (!lesson) {
    return (
      <div className="mx-auto max-w-2xl py-20 text-center">
        <GraduationCap className="mx-auto mb-4 h-12 w-12 text-muted" />
        <h2 className="text-xl font-bold">Select a lesson for Teacher Mode</h2>
        <p className="mt-2 text-muted">Open a lesson from History to edit and regenerate content.</p>
        <Link to="/history"><Button variant="accent" className="mt-6">View History</Button></Link>
      </div>
    );
  }

  const intro = editIntro || lesson.conceptExplanation?.introduction || '';

  return (
    <div className="mx-auto max-w-4xl space-y-8">
      <div>
        <Badge variant="primary" className="mb-3">Teacher Mode</Badge>
        <h1 className="text-3xl font-bold">{lesson.generationRequest.topic}</h1>
        <p className="mt-2 text-muted">Edit, refine, and regenerate lesson sections</p>
      </div>

      <Card>
        <CardTitle className="mb-4">Audience Settings</CardTitle>
        <div className="flex flex-wrap gap-2">
          {AGE_GROUPS.map((g) => (
            <button key={g} onClick={() => setAudience(g)}
              className={`rounded-xl border px-4 py-2 text-sm transition-all ${audience === g ? 'border-primary bg-primary/15 text-primary' : 'border-border text-muted'}`}>
              {g}
            </button>
          ))}
        </div>
      </Card>

      <Card>
        <CardTitle className="mb-4">Edit Introduction</CardTitle>
        <textarea
          value={intro}
          onChange={(e) => setEditIntro(e.target.value)}
          rows={5}
          className="w-full rounded-xl border border-border bg-surface/50 p-4 text-sm text-text focus:border-primary/50 focus:outline-none"
        />
        <Button variant="accent" className="mt-4" onClick={() => updateMutation.mutate({ conceptExplanation: { ...lesson.conceptExplanation!, introduction: intro } })}>
          <Save className="h-4 w-4" /> {saved ? 'Saved!' : 'Save Changes'}
        </Button>
      </Card>

      <Card>
        <CardTitle className="mb-4">Regenerate Sections</CardTitle>
        <div className="grid gap-3 sm:grid-cols-3">
          <Button variant="secondary" onClick={() => regenDiagram.mutate()} disabled={regenDiagram.isPending}>
            <Image className="h-4 w-4" /> {regenDiagram.isPending ? 'Regenerating...' : 'Regenerate Diagram'}
          </Button>
          <Button variant="secondary" onClick={() => regenQuiz.mutate()} disabled={regenQuiz.isPending}>
            <HelpCircle className="h-4 w-4" /> {regenQuiz.isPending ? 'Regenerating...' : 'Regenerate Quiz'}
          </Button>
          <Link to={`/generate/${id}`}>
            <Button variant="secondary" className="w-full"><RefreshCw className="h-4 w-4" /> Regenerate All</Button>
          </Link>
        </div>
      </Card>

      <Link to={`/lesson/${id}`}><Button variant="ghost">← Back to Lesson Viewer</Button></Link>
    </div>
  );
}
