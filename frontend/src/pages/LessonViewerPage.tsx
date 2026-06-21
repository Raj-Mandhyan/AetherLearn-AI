import { useEffect, useRef, useState } from 'react';
import { useParams, Link } from 'react-router-dom';
import { useQuery } from '@tanstack/react-query';
import { motion } from 'framer-motion';
import {
  Target, BookOpen, Lightbulb, ListOrdered, Image, Volume2, Video,
  Shield, Link2, Star, Clock, ChevronRight, Play, Pause, Maximize2,
} from 'lucide-react';
import { Card, CardTitle } from '@/components/ui/card';
import { Badge } from '@/components/ui/badge';
import { Button } from '@/components/ui/button';
import { lessonService } from '@/services';
import { cn } from '@/utils/cn';
import mermaid from 'mermaid';

const sections = [
  { id: 'objectives', label: 'Objectives', icon: Target },
  { id: 'explanation', label: 'Explanation', icon: BookOpen },
  { id: 'examples', label: 'Examples', icon: Lightbulb },
  { id: 'solution', label: 'Solution', icon: ListOrdered },
  { id: 'diagram', label: 'Diagram', icon: Image },
  { id: 'audio', label: 'Audio', icon: Volume2 },
  { id: 'video', label: 'Video', icon: Video },
  { id: 'confidence', label: 'Confidence', icon: Shield },
  { id: 'takeaways', label: 'Takeaways', icon: Star },
];

function MermaidDiagram({ code }: { code: string }) {
  const ref = useRef<HTMLDivElement>(null);

  useEffect(() => {
    mermaid.initialize({ startOnLoad: false, theme: 'dark', securityLevel: 'loose' });
    if (ref.current) {
      mermaid.render(`mermaid-${Date.now()}`, code).then(({ svg }) => {
        if (ref.current) ref.current.innerHTML = svg;
      }).catch(() => {
        if (ref.current) ref.current.innerHTML = `<pre class="text-xs text-muted p-4">${code}</pre>`;
      });
    }
  }, [code]);

  return <div ref={ref} className="flex justify-center overflow-x-auto rounded-xl bg-surface/50 p-4" />;
}

export default function LessonViewerPage() {
  const { id } = useParams<{ id: string }>();
  const [activeSection, setActiveSection] = useState('objectives');
  const [audioPlaying, setAudioPlaying] = useState(false);

  const { data: lesson, isLoading } = useQuery({
    queryKey: ['lesson', id],
    queryFn: () => lessonService.getById(id!),
    enabled: !!id,
  });

  const scrollTo = (sectionId: string) => {
    setActiveSection(sectionId);
    document.getElementById(sectionId)?.scrollIntoView({ behavior: 'smooth', block: 'start' });
  };

  if (isLoading) {
    return (
      <div className="flex min-h-[60vh] items-center justify-center">
        <div className="h-8 w-8 animate-spin rounded-full border-2 border-primary border-t-transparent" />
      </div>
    );
  }

  if (!lesson) {
    return <div className="text-center text-muted">Lesson not found</div>;
  }

  const req = lesson.generationRequest;

  return (
    <div className="mx-auto max-w-7xl">
      {/* Header */}
      <motion.div initial={{ opacity: 0, y: 20 }} animate={{ opacity: 1, y: 0 }} className="mb-8">
        <div className="flex flex-wrap items-center gap-3 mb-4">
          <Badge variant="primary">{req.subject}</Badge>
          <Badge variant="accent">{req.difficulty}</Badge>
          <Badge>{req.language}</Badge>
          {lesson.estimatedTime && (
            <span className="flex items-center gap-1 text-sm text-muted">
              <Clock className="h-4 w-4" /> {lesson.estimatedTime}
            </span>
          )}
        </div>
        <h1 className="text-4xl font-bold">{req.topic}</h1>
        <div className="mt-4 flex gap-3">
          <Link to={`/quiz/${id}`}><Button variant="accent">Take Quiz</Button></Link>
          <Link to={`/teacher/${id}`}><Button variant="secondary">Teacher Mode</Button></Link>
        </div>
      </motion.div>

      <div className="flex gap-8">
        {/* Sticky TOC */}
        <nav className="sticky top-24 hidden h-fit w-56 shrink-0 lg:block">
          <Card className="p-4">
            <p className="mb-3 text-xs font-semibold uppercase tracking-wider text-muted">Contents</p>
            {sections.map((s) => (
              <button
                key={s.id}
                onClick={() => scrollTo(s.id)}
                className={cn(
                  'flex w-full items-center gap-2 rounded-lg px-3 py-2 text-sm transition-all',
                  activeSection === s.id ? 'bg-primary/15 text-primary' : 'text-muted hover:text-text'
                )}
              >
                <s.icon className="h-4 w-4" />
                {s.label}
                {activeSection === s.id && <ChevronRight className="ml-auto h-3 w-3" />}
              </button>
            ))}
          </Card>
        </nav>

        {/* Content */}
        <div className="flex-1 space-y-8 pb-16">
          {/* Objectives */}
          <section id="objectives">
            <Card>
              <CardTitle className="mb-4 flex items-center gap-2"><Target className="h-5 w-5 text-primary" /> Learning Objectives</CardTitle>
              <ul className="space-y-2">
                {lesson.learningObjectives.map((obj, i) => (
                  <li key={i} className="flex items-start gap-3 text-sm">
                    <span className="flex h-6 w-6 shrink-0 items-center justify-center rounded-full bg-primary/20 text-xs font-semibold text-primary">{i + 1}</span>
                    {obj}
                  </li>
                ))}
              </ul>
            </Card>
          </section>

          {/* Explanation */}
          {lesson.conceptExplanation && (
            <section id="explanation">
              <Card>
                <CardTitle className="mb-6 flex items-center gap-2"><BookOpen className="h-5 w-5 text-primary" /> Concept Explanation</CardTitle>
                <div className="space-y-6">
                  {(['introduction', 'coreIdea', 'whyItWorks', 'realWorldUsage'] as const).map((key) => (
                    <div key={key}>
                      <h4 className="mb-2 text-sm font-semibold capitalize text-accent">{key.replace(/([A-Z])/g, ' $1')}</h4>
                      <p className="text-sm leading-relaxed text-muted">{lesson.conceptExplanation![key]}</p>
                    </div>
                  ))}
                </div>
              </Card>
            </section>
          )}

          {/* Examples */}
          {lesson.examples.length > 0 && (
            <section id="examples">
              <Card>
                <CardTitle className="mb-4 flex items-center gap-2"><Lightbulb className="h-5 w-5 text-primary" /> Examples</CardTitle>
                <div className="space-y-4">
                  {lesson.examples.map((ex, i) => (
                    <div key={i} className="rounded-xl border border-border p-4">
                      <h4 className="font-medium">{ex.title}</h4>
                      <p className="mt-2 text-sm text-muted">{ex.content}</p>
                    </div>
                  ))}
                </div>
              </Card>
            </section>
          )}

          {/* Step-by-step */}
          {lesson.stepByStepSolution.length > 0 && (
            <section id="solution">
              <Card>
                <CardTitle className="mb-4 flex items-center gap-2"><ListOrdered className="h-5 w-5 text-primary" /> Step-by-Step Solution</CardTitle>
                <div className="space-y-3">
                  {lesson.stepByStepSolution.map((step, i) => (
                    <div key={i} className="flex items-start gap-4 rounded-xl bg-surface-elevated/50 p-4">
                      <span className="flex h-8 w-8 shrink-0 items-center justify-center rounded-lg bg-primary/20 text-sm font-bold text-primary">{i + 1}</span>
                      <p className="text-sm leading-relaxed">{step}</p>
                    </div>
                  ))}
                </div>
              </Card>
            </section>
          )}

          {/* Diagram */}
          {lesson.diagram?.code && (
            <section id="diagram">
              <Card>
                <div className="mb-4 flex items-center justify-between">
                  <CardTitle className="flex items-center gap-2"><Image className="h-5 w-5 text-primary" /> Diagram Viewer</CardTitle>
                  <Button variant="ghost" size="icon"><Maximize2 className="h-4 w-4" /></Button>
                </div>
                <MermaidDiagram code={lesson.diagram.code} />
              </Card>
            </section>
          )}

          {/* Audio */}
          {lesson.audio && (
            <section id="audio">
              <Card>
                <CardTitle className="mb-4 flex items-center gap-2"><Volume2 className="h-5 w-5 text-primary" /> Audio Player</CardTitle>
                <div className="flex items-center gap-4 rounded-xl bg-surface-elevated/50 p-4">
                  <button onClick={() => setAudioPlaying(!audioPlaying)} className="flex h-12 w-12 items-center justify-center rounded-full bg-primary text-white">
                    {audioPlaying ? <Pause className="h-5 w-5" /> : <Play className="h-5 w-5 ml-0.5" />}
                  </button>
                  <div className="flex-1">
                    <div className="h-2 rounded-full bg-border">
                      <div className="h-full w-1/3 rounded-full bg-gradient-to-r from-primary to-accent" />
                    </div>
                    <p className="mt-2 text-xs text-muted">Narrated lesson audio • {lesson.audio.duration ?? 120}s</p>
                  </div>
                </div>
              </Card>
            </section>
          )}

          {/* Video */}
          {lesson.video && (
            <section id="video">
              <Card>
                <CardTitle className="mb-4 flex items-center gap-2"><Video className="h-5 w-5 text-primary" /> Video Player</CardTitle>
                <div className="overflow-hidden rounded-xl bg-black">
                  <video controls className="w-full" poster="">
                    <source src={lesson.video.url} type="video/mp4" />
                    {lesson.video.subtitles && <track kind="subtitles" src={lesson.video.subtitles} label="English" />}
                  </video>
                </div>
              </Card>
            </section>
          )}

          {/* Confidence & Sources */}
          <section id="confidence">
            <Card>
              <CardTitle className="mb-4 flex items-center gap-2"><Shield className="h-5 w-5 text-primary" /> Confidence & Sources</CardTitle>
              {lesson.confidence && (
                <div className="mb-6 flex items-center gap-6">
                  <div className="relative flex h-24 w-24 items-center justify-center">
                    <svg className="absolute h-full w-full -rotate-90" viewBox="0 0 100 100">
                      <circle cx="50" cy="50" r="42" fill="none" stroke="currentColor" strokeWidth="8" className="text-border" />
                      <circle cx="50" cy="50" r="42" fill="none" stroke="url(#grad)" strokeWidth="8"
                        strokeDasharray={`${lesson.confidence.score * 2.64} 264`} strokeLinecap="round" />
                      <defs>
                        <linearGradient id="grad"><stop offset="0%" stopColor="#7C3AED" /><stop offset="100%" stopColor="#22D3EE" /></linearGradient>
                      </defs>
                    </svg>
                    <span className="text-2xl font-bold">{lesson.confidence.score}%</span>
                  </div>
                  <div>
                    <p className="font-medium">Confidence Score</p>
                    <p className="text-sm text-muted">Hallucination risk: {lesson.confidence.hallucinationRisk}</p>
                  </div>
                </div>
              )}
              {lesson.sources.length > 0 && (
                <div>
                  <h4 className="mb-3 text-sm font-semibold flex items-center gap-2"><Link2 className="h-4 w-4" /> Sources</h4>
                  <div className="flex flex-wrap gap-2">
                    {lesson.sources.map((s, i) => (
                      <a key={i} href={s.url ?? '#'} target="_blank" rel="noopener noreferrer"
                        className="rounded-full border border-border px-4 py-2 text-sm text-muted transition-colors hover:border-primary/30 hover:text-primary">
                        {s.title}
                      </a>
                    ))}
                  </div>
                </div>
              )}
            </Card>
          </section>

          {/* Takeaways */}
          {lesson.keyTakeaways.length > 0 && (
            <section id="takeaways">
              <Card>
                <CardTitle className="mb-4 flex items-center gap-2"><Star className="h-5 w-5 text-primary" /> Key Takeaways</CardTitle>
                <ul className="space-y-2">
                  {lesson.keyTakeaways.map((t, i) => (
                    <li key={i} className="flex items-start gap-2 text-sm">
                      <span className="text-accent">→</span> {t}
                    </li>
                  ))}
                </ul>
              </Card>
            </section>
          )}
        </div>
      </div>
    </div>
  );
}
