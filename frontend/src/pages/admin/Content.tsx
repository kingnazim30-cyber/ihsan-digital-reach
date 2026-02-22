import { useState, useEffect } from 'react';
import { Save } from 'lucide-react';
import { Button } from '@/components/ui/button';
import { toast } from '@/hooks/use-toast';
import api from '@/lib/api';

interface SiteContent {
  key: string;
  value: string;
}

const contentKeys = [
  { key: 'home.heroTitle', label: 'Home Hero Title' },
  { key: 'home.heroSubtitle', label: 'Home Hero Subtitle' },
  { key: 'home.aboutTitle', label: 'Home About Title' },
  { key: 'home.aboutDescription', label: 'Home About Description' },
  { key: 'about.historyTitle', label: 'About History Title' },
  { key: 'about.description', label: 'About Description' },
  { key: 'about.history', label: 'About History' },
  { key: 'about.missionDetail', label: 'About Mission Detail' },
];

export default function AdminContent() {
  const [content, setContent] = useState<Record<string, string>>({});
  const [loading, setLoading] = useState(true);
  const [saving, setSaving] = useState<string | null>(null);

  useEffect(() => {
    fetchContent();
  }, []);

  const fetchContent = async () => {
    try {
      const response = await api.get('/content');
      const contentMap: Record<string, string> = {};
      response.data.forEach((item: SiteContent) => {
        contentMap[item.key] = item.value;
      });
      setContent(contentMap);
    } catch (error) {
      toast({
        title: 'Error',
        description: 'Failed to fetch content',
        variant: 'destructive',
      });
    } finally {
      setLoading(false);
    }
  };

  const handleSave = async (key: string) => {
    setSaving(key);
    try {
      await api.put(`/content/${key}`, { value: content[key] || '' });
      toast({ title: 'Success', description: 'Content saved successfully' });
    } catch (error: any) {
      toast({
        title: 'Error',
        description: error.response?.data?.error || 'Failed to save content',
        variant: 'destructive',
      });
    } finally {
      setSaving(null);
    }
  };

  if (loading) {
    return <div className="text-center py-20">Loading...</div>;
  }

  return (
    <div>
      <h1 className="font-display text-3xl font-bold text-foreground mb-8">Site Content</h1>

      <div className="space-y-6">
        {contentKeys.map((item) => (
          <div key={item.key} className="bg-card rounded-2xl p-6 shadow-soft">
            <label className="block text-sm font-medium text-foreground mb-2">
              {item.label}
            </label>
            <textarea
              value={content[item.key] || ''}
              onChange={(e) => setContent({ ...content, [item.key]: e.target.value })}
              rows={4}
              className="w-full px-4 py-2 rounded-xl border border-border bg-background text-foreground mb-4"
            />
            <Button
              onClick={() => handleSave(item.key)}
              disabled={saving === item.key}
              variant="gold"
              size="sm"
            >
              <Save className="w-4 h-4" />
              {saving === item.key ? 'Saving...' : 'Save'}
            </Button>
          </div>
        ))}
      </div>
    </div>
  );
}

