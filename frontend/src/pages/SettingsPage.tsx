import { useAuthStore, useUIStore } from '@/store';
import { userService } from '@/services';
import { Card, CardTitle } from '@/components/ui/card';
import { cn } from '@/utils/cn';

export default function SettingsPage() {
  const { user, setUser } = useAuthStore();
  const { highContrast, setHighContrast } = useUIStore();

  const updateAccessibility = async (key: string, value: boolean) => {
    await userService.updateAccessibility({ [key]: value });
    if (user) {
      setUser({
        ...user,
        accessibility: { ...user.accessibility, [key]: value },
      });
    }
    if (key === 'highContrast') {
      setHighContrast(value);
      document.documentElement.classList.toggle('high-contrast', value);
    }
  };

  const toggles = [
    { key: 'subtitles', label: 'Subtitles ON', desc: 'Show subtitles on all video content', value: user?.accessibility.subtitles ?? true },
    { key: 'imageDescriptions', label: 'Image Descriptions ON', desc: 'Alt text for all generated diagrams', value: user?.accessibility.imageDescriptions ?? true },
    { key: 'highContrast', label: 'High Contrast Mode', desc: 'Enhanced contrast for accessibility', value: user?.accessibility.highContrast ?? highContrast },
  ];

  return (
    <div className="mx-auto max-w-2xl space-y-8">
      <div>
        <h1 className="text-3xl font-bold">Settings</h1>
        <p className="mt-2 text-muted">Accessibility and display preferences</p>
      </div>

      <Card className="p-8">
        <CardTitle className="mb-6">Accessibility</CardTitle>
        <div className="space-y-4">
          {toggles.map((t) => (
            <div key={t.key} className="flex items-center justify-between rounded-xl border border-border p-4">
              <div>
                <p className="font-medium text-sm">{t.label}</p>
                <p className="text-xs text-muted">{t.desc}</p>
              </div>
              <button
                onClick={() => updateAccessibility(t.key, !t.value)}
                className={cn(
                  'relative h-7 w-12 rounded-full transition-colors',
                  t.value ? 'bg-primary' : 'bg-surface-elevated'
                )}
                role="switch"
                aria-checked={t.value}
              >
                <span className={cn(
                  'absolute top-0.5 h-6 w-6 rounded-full bg-white transition-transform',
                  t.value ? 'translate-x-5' : 'translate-x-0.5'
                )} />
              </button>
            </div>
          ))}
        </div>
      </Card>
    </div>
  );
}
