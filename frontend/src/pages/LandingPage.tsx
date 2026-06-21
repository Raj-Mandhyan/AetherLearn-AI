import { Link } from 'react-router-dom';
import { motion } from 'framer-motion';
import {
  Sparkles,
  BookOpen,
  Brain,
  Globe,
  Zap,
  ArrowRight,
  Play,
  Shield,
  Languages,
  BarChart3,
} from 'lucide-react';
import { Logo } from '@/components/layout/Logo';
import { Button } from '@/components/ui/button';
import { FadeIn, HoverCard } from '@/components/effects/PageTransition';
import { APP_TAGLINE } from '@/constants';

const features = [
  { icon: Brain, title: 'AI-Powered Learning', desc: 'Generate structured lessons across Mathematics, CS, and Geography with pedagogical precision.' },
  { icon: Globe, title: 'Multimodal Output', desc: 'Text, diagrams, audio narration, and video explainers — all from a single prompt.' },
  { icon: Languages, title: 'Regional Languages', desc: 'Learn in English, Hindi, or Bengali with culturally adapted content.' },
  { icon: Shield, title: 'Confidence & Citations', desc: 'Every lesson includes confidence scores and verified source references.' },
  { icon: BarChart3, title: 'Adaptive Difficulty', desc: 'Beginner to Advanced — tailored to your age group and learning style.' },
  { icon: Zap, title: 'Instant Generation', desc: 'Watch AI think in real-time with our cinematic generation pipeline.' },
];

export default function LandingPage() {
  return (
    <div className="relative">
      {/* Nav */}
      <nav className="fixed top-0 z-50 w-full border-b border-border/50 glass">
        <div className="mx-auto flex h-16 max-w-7xl items-center justify-between px-6">
          <Logo />
          <div className="flex items-center gap-3">
            <Link to="/login">
              <Button variant="ghost" size="sm">Sign In</Button>
            </Link>
            <Link to="/signup">
              <Button variant="accent" size="sm">Get Started</Button>
            </Link>
          </div>
        </div>
      </nav>

      {/* Hero */}
      <section className="relative flex min-h-screen flex-col items-center justify-center px-6 pt-16 text-center">
        <motion.div
          initial={{ opacity: 0, scale: 0.9 }}
          animate={{ opacity: 1, scale: 1 }}
          transition={{ duration: 0.8 }}
          className="mb-6 inline-flex items-center gap-2 rounded-full border border-primary/30 bg-primary/10 px-4 py-1.5 text-sm text-primary"
        >
          <Sparkles className="h-4 w-4" />
          Universal Generative AI Teaching Agent
        </motion.div>

        <motion.h1
          initial={{ opacity: 0, y: 30 }}
          animate={{ opacity: 1, y: 0 }}
          transition={{ duration: 0.7, delay: 0.1 }}
          className="max-w-4xl text-5xl font-bold leading-tight tracking-tight md:text-7xl"
        >
          Learn anything.{' '}
          <span className="gradient-text">Teach everything.</span>
        </motion.h1>

        <motion.p
          initial={{ opacity: 0, y: 20 }}
          animate={{ opacity: 1, y: 0 }}
          transition={{ duration: 0.7, delay: 0.2 }}
          className="mt-6 max-w-2xl text-lg text-muted md:text-xl"
        >
          {APP_TAGLINE}. Generate multimodal lessons with AI — text, diagrams, audio, video, and quizzes in seconds.
        </motion.p>

        <motion.div
          initial={{ opacity: 0, y: 20 }}
          animate={{ opacity: 1, y: 0 }}
          transition={{ duration: 0.7, delay: 0.3 }}
          className="mt-10 flex flex-wrap items-center justify-center gap-4"
        >
          <Link to="/signup">
            <Button variant="accent" size="lg" className="group">
              Start Learning Free
              <ArrowRight className="h-4 w-4 transition-transform group-hover:translate-x-1" />
            </Button>
          </Link>
          <Link to="/login">
            <Button variant="secondary" size="lg">
              <Play className="h-4 w-4" />
              Watch Demo
            </Button>
          </Link>
        </motion.div>

        {/* Floating orbs */}
        <div className="pointer-events-none absolute inset-0 overflow-hidden" aria-hidden="true">
          {[...Array(6)].map((_, i) => (
            <motion.div
              key={i}
              className="absolute h-2 w-2 rounded-full bg-primary/40"
              style={{ left: `${15 + i * 15}%`, top: `${20 + (i % 3) * 25}%` }}
              animate={{ y: [0, -30, 0], opacity: [0.3, 0.8, 0.3] }}
              transition={{ duration: 4 + i, repeat: Infinity, ease: 'easeInOut' }}
            />
          ))}
        </div>
      </section>

      {/* Features */}
      <section className="mx-auto max-w-7xl px-6 py-24">
        <FadeIn className="mb-16 text-center">
          <h2 className="text-3xl font-bold md:text-4xl">
            Built for <span className="gradient-text">modern learners</span>
          </h2>
          <p className="mt-4 text-muted">Every feature designed to maximize educational impact.</p>
        </FadeIn>

        <div className="grid gap-6 md:grid-cols-2 lg:grid-cols-3">
          {features.map((f, i) => (
            <FadeIn key={f.title} delay={i * 0.08}>
              <HoverCard>
                <div className="glass group h-full rounded-2xl p-6 transition-colors hover:border-primary/20">
                  <div className="mb-4 flex h-12 w-12 items-center justify-center rounded-xl bg-primary/15 text-primary transition-colors group-hover:bg-primary/25">
                    <f.icon className="h-6 w-6" />
                  </div>
                  <h3 className="text-lg font-semibold">{f.title}</h3>
                  <p className="mt-2 text-sm leading-relaxed text-muted">{f.desc}</p>
                </div>
              </HoverCard>
            </FadeIn>
          ))}
        </div>
      </section>

      {/* CTA */}
      <section className="mx-auto max-w-4xl px-6 pb-24">
        <FadeIn>
          <div className="relative overflow-hidden rounded-3xl border border-primary/20 bg-gradient-to-br from-primary/20 via-surface to-secondary/10 p-12 text-center glow-primary">
            <BookOpen className="mx-auto mb-4 h-10 w-10 text-primary" />
            <h2 className="text-3xl font-bold">Ready to transform your learning?</h2>
            <p className="mt-3 text-muted">Join AetherLearn AI and experience the future of education.</p>
            <Link to="/signup" className="mt-8 inline-block">
              <Button variant="accent" size="lg">Create Free Account</Button>
            </Link>
          </div>
        </FadeIn>
      </section>

      <footer className="border-t border-border py-8 text-center text-sm text-muted">
        © 2026 AetherLearn AI — Hacksprint Kolkata Edition
      </footer>
    </div>
  );
}
