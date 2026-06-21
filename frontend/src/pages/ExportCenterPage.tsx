import { useState } from 'react';
import { useQuery } from '@tanstack/react-query';
import { Download, FileText, Volume2, Video, Link2, QrCode, Check } from 'lucide-react';
import { Card, CardTitle } from '@/components/ui/card';
import { Button } from '@/components/ui/button';
import { lessonService, exportService } from '@/services';

export default function ExportCenterPage() {
  const [copied, setCopied] = useState(false);
  const [selectedLesson, setSelectedLesson] = useState('');

  const { data: history = [] } = useQuery({
    queryKey: ['lesson-history'],
    queryFn: lessonService.getHistory,
  });

  const completedLessons = history.filter((l) => l.status === 'completed');

  const handleCopyLink = () => {
    if (!selectedLesson) return;
    navigator.clipboard.writeText(`${window.location.origin}/lesson/${selectedLesson}`);
    setCopied(true);
    setTimeout(() => setCopied(false), 2000);
  };

  return (
    <div className="mx-auto max-w-4xl space-y-8">
      <div>
        <h1 className="text-3xl font-bold">Export <span className="gradient-text">Center</span></h1>
        <p className="mt-2 text-muted">Download and share your lessons</p>
      </div>

      <Card>
        <CardTitle className="mb-4">Select Lesson</CardTitle>
        <select
          value={selectedLesson}
          onChange={(e) => setSelectedLesson(e.target.value)}
          className="w-full rounded-xl border border-border bg-surface/50 p-3 text-sm text-text focus:border-primary/50 focus:outline-none"
        >
          <option value="">Choose a lesson...</option>
          {completedLessons.map((l) => (
            <option key={l._id} value={l._id}>{l.topic}</option>
          ))}
        </select>
      </Card>

      <div className="grid gap-4 sm:grid-cols-2">
        {[
          { icon: FileText, label: 'Export PDF', desc: 'Download lesson as text/PDF', action: () => { const l = completedLessons.find((x) => x._id === selectedLesson); if (l) exportService.downloadPdf(selectedLesson, l.topic); } },
          { icon: Volume2, label: 'Export Audio', desc: 'Download MP3 narration', action: () => exportService.getAudio(selectedLesson) },
          { icon: Video, label: 'Export Video', desc: 'Download MP4 explainer', action: () => exportService.getVideo(selectedLesson) },
          { icon: Link2, label: 'Copy Link', desc: 'Share lesson URL', action: handleCopyLink },
        ].map((item) => (
          <Card key={item.label} className="p-6">
            <item.icon className="mb-3 h-8 w-8 text-primary" />
            <h3 className="font-semibold">{item.label}</h3>
            <p className="mt-1 text-sm text-muted">{item.desc}</p>
            <Button variant="secondary" className="mt-4" disabled={!selectedLesson} onClick={item.action}>
              {item.label === 'Copy Link' && copied ? <><Check className="h-4 w-4" /> Copied!</> : <><Download className="h-4 w-4" /> {item.label}</>}
            </Button>
          </Card>
        ))}
      </div>

      <Card className="p-8 text-center">
        <QrCode className="mx-auto mb-4 h-16 w-16 text-muted" />
        <h3 className="font-semibold">QR Code Sharing</h3>
        <p className="mt-2 text-sm text-muted">Select a lesson above to generate a shareable QR code</p>
        {selectedLesson && (
          <div className="mt-4 inline-block rounded-xl bg-white p-4">
            <img src={`https://api.qrserver.com/v1/create-qr-code/?size=150x150&data=${encodeURIComponent(`${window.location.origin}/lesson/${selectedLesson}`)}`} alt="QR Code" width={150} height={150} />
          </div>
        )}
      </Card>
    </div>
  );
}
