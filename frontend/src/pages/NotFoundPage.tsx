import { Link } from 'react-router-dom';
import { motion } from 'framer-motion';
import { Home, ArrowLeft } from 'lucide-react';
import { Button } from '@/components/ui/button';

export default function NotFoundPage() {
  return (
    <div className="flex min-h-screen flex-col items-center justify-center px-6 text-center">
      <motion.div initial={{ opacity: 0, scale: 0.9 }} animate={{ opacity: 1, scale: 1 }}>
        <h1 className="text-8xl font-bold gradient-text">404</h1>
        <p className="mt-4 text-xl text-muted">Page not found</p>
        <p className="mt-2 text-sm text-muted">The page you&apos;re looking for doesn&apos;t exist or has been moved.</p>
        <div className="mt-8 flex gap-4 justify-center">
          <Link to="/"><Button variant="accent"><Home className="h-4 w-4" /> Go Home</Button></Link>
          <Button variant="secondary" onClick={() => window.history.back()}><ArrowLeft className="h-4 w-4" /> Go Back</Button>
        </div>
      </motion.div>
    </div>
  );
}
