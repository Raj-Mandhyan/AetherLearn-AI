import { Outlet, Link, useLocation, useNavigate } from 'react-router-dom';
import { motion } from 'framer-motion';
import {
  LayoutDashboard,
  PlusCircle,
  History,
  GraduationCap,
  Download,
  Settings,
  User,
  LogOut,
  Menu,
  X,
  Bell,
  Search,
} from 'lucide-react';
import { useState } from 'react';
import { Logo } from '@/components/layout/Logo';
import { AuroraBackground } from '@/components/effects/AuroraBackground';
import { useAuthStore } from '@/store';
import { cn } from '@/utils/cn';

const navItems = [
  { to: '/dashboard', icon: LayoutDashboard, label: 'Dashboard' },
  { to: '/create', icon: PlusCircle, label: 'Create Lesson' },
  { to: '/history', icon: History, label: 'History' },
  { to: '/teacher', icon: GraduationCap, label: 'Teacher Mode' },
  { to: '/export', icon: Download, label: 'Export Center' },
  { to: '/profile', icon: User, label: 'Profile' },
  { to: '/settings', icon: Settings, label: 'Settings' },
];

export function AppLayout() {
  const location = useLocation();
  const navigate = useNavigate();
  const { user, logout } = useAuthStore();
  const [mobileOpen, setMobileOpen] = useState(false);

  const handleLogout = () => {
    logout();
    navigate('/login');
  };

  return (
    <div className="relative min-h-screen">
      <AuroraBackground />

      {/* Desktop Sidebar */}
      <aside className="fixed left-0 top-0 z-40 hidden h-screen w-64 flex-col border-r border-border glass-strong lg:flex">
        <div className="p-6">
          <Logo />
        </div>
        <nav className="flex-1 space-y-1 px-3">
          {navItems.map((item) => {
            const active = location.pathname.startsWith(item.to);
            return (
              <Link
                key={item.to}
                to={item.to}
                className={cn(
                  'flex items-center gap-3 rounded-xl px-4 py-3 text-sm font-medium transition-all duration-300',
                  active
                    ? 'bg-primary/15 text-primary border border-primary/20'
                    : 'text-muted hover:bg-surface-elevated/50 hover:text-text'
                )}
              >
                <item.icon className="h-4.5 w-4.5" />
                {item.label}
              </Link>
            );
          })}
        </nav>
        <div className="border-t border-border p-4">
          <div className="mb-3 px-2">
            <p className="text-sm font-medium text-text truncate">{user?.name}</p>
            <p className="text-xs text-muted truncate">{user?.email}</p>
          </div>
          <button
            onClick={handleLogout}
            className="flex w-full items-center gap-3 rounded-xl px-4 py-2.5 text-sm text-muted transition-colors hover:bg-red-500/10 hover:text-red-400"
          >
            <LogOut className="h-4 w-4" />
            Logout
          </button>
        </div>
      </aside>

      {/* Mobile header */}
      <header className="fixed left-0 right-0 top-0 z-40 flex h-16 items-center justify-between border-b border-border glass-strong px-4 lg:hidden">
        <Logo showText={false} />
        <button onClick={() => setMobileOpen(!mobileOpen)} className="rounded-lg p-2 text-muted hover:text-text">
          {mobileOpen ? <X className="h-5 w-5" /> : <Menu className="h-5 w-5" />}
        </button>
      </header>

      {mobileOpen && (
        <motion.div
          initial={{ opacity: 0, x: -20 }}
          animate={{ opacity: 1, x: 0 }}
          className="fixed inset-0 z-30 bg-background/95 pt-16 lg:hidden"
        >
          <nav className="space-y-1 p-4">
            {navItems.map((item) => (
              <Link
                key={item.to}
                to={item.to}
                onClick={() => setMobileOpen(false)}
                className="flex items-center gap-3 rounded-xl px-4 py-3 text-muted hover:bg-surface-elevated/50 hover:text-text"
              >
                <item.icon className="h-5 w-5" />
                {item.label}
              </Link>
            ))}
          </nav>
        </motion.div>
      )}

      {/* Main content */}
      <div className="lg:pl-64">
        <div className="hidden h-16 items-center justify-between border-b border-border glass px-8 lg:flex">
          <div className="relative max-w-md flex-1">
            <Search className="absolute left-3 top-1/2 h-4 w-4 -translate-y-1/2 text-muted" />
            <input
              placeholder="Search lessons..."
              className="h-10 w-full rounded-xl border border-border bg-surface/50 pl-10 pr-4 text-sm text-text placeholder:text-muted/60 focus:border-primary/50 focus:outline-none"
            />
          </div>
          <div className="flex items-center gap-4">
            <button className="relative rounded-xl p-2 text-muted hover:bg-surface-elevated/50 hover:text-text">
              <Bell className="h-5 w-5" />
              <span className="absolute right-1.5 top-1.5 h-2 w-2 rounded-full bg-accent" />
            </button>
            <Link to="/profile" className="flex h-9 w-9 items-center justify-center rounded-full bg-gradient-to-br from-primary to-secondary text-sm font-semibold text-white">
              {user?.name?.charAt(0).toUpperCase()}
            </Link>
          </div>
        </div>

        <main className="min-h-screen px-4 pb-8 pt-20 lg:px-8 lg:pt-8">
          <Outlet />
        </main>
      </div>
    </div>
  );
}
