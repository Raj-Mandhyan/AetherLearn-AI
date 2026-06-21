import { Sparkles } from 'lucide-react';
import { Link } from 'react-router-dom';
import { APP_NAME } from '@/constants';
import { cn } from '@/utils/cn';

interface LogoProps {
  className?: string;
  showText?: boolean;
}

export function Logo({ className, showText = true }: LogoProps) {
  return (
    <Link to="/" className={cn('flex items-center gap-2.5 group', className)}>
      <div className="relative flex h-9 w-9 items-center justify-center rounded-xl bg-gradient-to-br from-primary to-secondary glow-primary transition-transform group-hover:scale-105">
        <Sparkles className="h-4.5 w-4.5 text-white" />
      </div>
      {showText && (
        <span className="text-lg font-semibold tracking-tight">
          <span className="gradient-text">{APP_NAME.split(' ')[0]}</span>
          <span className="text-text ml-1">{APP_NAME.split(' ').slice(1).join(' ')}</span>
        </span>
      )}
    </Link>
  );
}
