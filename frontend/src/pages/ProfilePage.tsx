import { useState } from 'react';
import { useAuthStore } from '@/store';
import { userService } from '@/services';
import { Card, CardTitle } from '@/components/ui/card';
import { Input } from '@/components/ui/input';
import { Button } from '@/components/ui/button';
import { Badge } from '@/components/ui/badge';

export default function ProfilePage() {
  const { user, setUser } = useAuthStore();
  const [name, setName] = useState(user?.name ?? '');
  const [saved, setSaved] = useState(false);

  const handleSave = async () => {
    const res = await userService.updateProfile({ name });
    setUser(res.user);
    setSaved(true);
    setTimeout(() => setSaved(false), 2000);
  };

  return (
    <div className="mx-auto max-w-2xl space-y-8">
      <div>
        <h1 className="text-3xl font-bold">Profile</h1>
        <p className="mt-2 text-muted">Manage your account information</p>
      </div>

      <Card className="p-8">
        <div className="mb-8 flex items-center gap-4">
          <div className="flex h-16 w-16 items-center justify-center rounded-2xl bg-gradient-to-br from-primary to-secondary text-2xl font-bold text-white">
            {user?.name?.charAt(0).toUpperCase()}
          </div>
          <div>
            <h2 className="text-xl font-semibold">{user?.name}</h2>
            <p className="text-sm text-muted">{user?.email}</p>
            <Badge variant="primary" className="mt-1">{user?.role}</Badge>
          </div>
        </div>

        <div className="space-y-4">
          <Input id="name" label="Display Name" value={name} onChange={(e) => setName(e.target.value)} />
          <Input id="email" label="Email" value={user?.email ?? ''} disabled />
        </div>

        <Button variant="accent" className="mt-6" onClick={handleSave}>{saved ? 'Saved!' : 'Save Profile'}</Button>
      </Card>

      <Card className="p-8">
        <CardTitle className="mb-4">Learning Preferences</CardTitle>
        <div className="grid gap-3 sm:grid-cols-2">
          <div><p className="text-xs text-muted">Age Group</p><p className="font-medium">{user?.preferences.ageGroup}</p></div>
          <div><p className="text-xs text-muted">Language</p><p className="font-medium">{user?.preferences.language}</p></div>
          <div><p className="text-xs text-muted">Learning Style</p><p className="font-medium">{user?.preferences.learningStyle}</p></div>
          <div><p className="text-xs text-muted">Interests</p><p className="font-medium">{user?.preferences.interests.join(', ') || 'None'}</p></div>
        </div>
      </Card>
    </div>
  );
}
