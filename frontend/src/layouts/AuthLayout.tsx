import { Outlet } from 'react-router-dom';
import { AuroraBackground } from '@/components/effects/AuroraBackground';

export function AuthLayout() {
  return (
    <div className="relative flex min-h-screen items-center justify-center p-4">
      <AuroraBackground />
      <Outlet />
    </div>
  );
}

export function PublicLayout() {
  return (
    <div className="relative min-h-screen">
      <AuroraBackground />
      <Outlet />
    </div>
  );
}
