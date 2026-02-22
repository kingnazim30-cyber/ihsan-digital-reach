import { useState, useEffect } from 'react';
import { Mail, Trash2, Check, Eye } from 'lucide-react';
import { Button } from '@/components/ui/button';
import { toast } from '@/hooks/use-toast';
import api from '@/lib/api';

interface Feedback {
  id: string;
  name: string;
  email: string;
  subject?: string | null;
  message: string;
  isRead: boolean;
  createdAt: string;
}

export default function AdminFeedback() {
  const [feedback, setFeedback] = useState<Feedback[]>([]);
  const [loading, setLoading] = useState(true);
  const [selectedFeedback, setSelectedFeedback] = useState<Feedback | null>(null);

  useEffect(() => {
    fetchFeedback();
  }, []);

  const fetchFeedback = async () => {
    try {
      const response = await api.get('/feedback');
      setFeedback(response.data);
    } catch (error) {
      toast({
        title: 'Error',
        description: 'Failed to fetch feedback',
        variant: 'destructive',
      });
    } finally {
      setLoading(false);
    }
  };

  const handleMarkRead = async (id: string) => {
    try {
      await api.patch(`/feedback/${id}/read`);
      toast({ title: 'Success', description: 'Feedback marked as read' });
      fetchFeedback();
    } catch (error: any) {
      toast({
        title: 'Error',
        description: error.response?.data?.error || 'Failed to mark feedback as read',
        variant: 'destructive',
      });
    }
  };

  const handleDelete = async (id: string) => {
    if (!confirm('Are you sure you want to delete this feedback?')) return;
    
    try {
      await api.delete(`/feedback/${id}`);
      toast({ title: 'Success', description: 'Feedback deleted successfully' });
      if (selectedFeedback?.id === id) {
        setSelectedFeedback(null);
      }
      fetchFeedback();
    } catch (error: any) {
      toast({
        title: 'Error',
        description: error.response?.data?.error || 'Failed to delete feedback',
        variant: 'destructive',
      });
    }
  };

  const unreadCount = feedback.filter((f) => !f.isRead).length;

  if (loading) {
    return <div className="text-center py-20">Loading...</div>;
  }

  return (
    <div>
      <div className="flex items-center justify-between mb-8">
        <div>
          <h1 className="font-display text-3xl font-bold text-foreground">Feedback</h1>
          <p className="text-muted-foreground mt-1">
            {feedback.length} total • {unreadCount} unread
          </p>
        </div>
      </div>

      <div className="grid lg:grid-cols-2 gap-6">
        <div className="space-y-4">
          {feedback.length === 0 ? (
            <div className="text-center py-20 text-muted-foreground bg-card rounded-2xl p-8">
              No feedback found
            </div>
          ) : (
            feedback.map((item) => (
              <div
                key={item.id}
                onClick={() => setSelectedFeedback(item)}
                className={`bg-card rounded-2xl p-6 shadow-soft cursor-pointer transition-all ${
                  selectedFeedback?.id === item.id
                    ? 'ring-2 ring-primary'
                    : 'hover:shadow-md'
                } ${!item.isRead ? 'border-l-4 border-primary' : ''}`}
              >
                <div className="flex items-start gap-4">
                  <div className="w-12 h-12 bg-primary rounded-xl flex items-center justify-center shrink-0">
                    <Mail className="w-6 h-6 text-primary-foreground" />
                  </div>
                  <div className="flex-1 min-w-0">
                    <div className="flex items-center gap-2 mb-1">
                      <h3 className="font-display font-bold text-foreground truncate">
                        {item.name}
                      </h3>
                      {!item.isRead && (
                        <span className="px-2 py-0.5 text-xs bg-primary text-primary-foreground rounded">
                          New
                        </span>
                      )}
                    </div>
                    <p className="text-sm text-muted-foreground truncate">{item.email}</p>
                    {item.subject && (
                      <p className="text-sm font-medium text-foreground mt-1 truncate">
                        {item.subject}
                      </p>
                    )}
                    <p className="text-xs text-muted-foreground mt-2">
                      {new Date(item.createdAt).toLocaleString()}
                    </p>
                  </div>
                </div>
              </div>
            ))
          )}
        </div>

        {selectedFeedback && (
          <div className="bg-card rounded-2xl p-6 shadow-soft">
            <div className="flex items-start justify-between mb-4">
              <h2 className="font-display text-xl font-bold text-foreground">Feedback Details</h2>
              <button
                onClick={() => setSelectedFeedback(null)}
                className="text-muted-foreground hover:text-foreground"
              >
                ×
              </button>
            </div>

            <div className="space-y-4">
              <div>
                <label className="text-sm font-medium text-muted-foreground">Name</label>
                <p className="text-foreground font-medium">{selectedFeedback.name}</p>
              </div>

              <div>
                <label className="text-sm font-medium text-muted-foreground">Email</label>
                <p className="text-foreground">
                  <a
                    href={`mailto:${selectedFeedback.email}`}
                    className="text-secondary hover:underline"
                  >
                    {selectedFeedback.email}
                  </a>
                </p>
              </div>

              {selectedFeedback.subject && (
                <div>
                  <label className="text-sm font-medium text-muted-foreground">Subject</label>
                  <p className="text-foreground">{selectedFeedback.subject}</p>
                </div>
              )}

              <div>
                <label className="text-sm font-medium text-muted-foreground">Message</label>
                <div className="mt-2 p-4 bg-muted rounded-xl">
                  <p className="text-foreground whitespace-pre-line">{selectedFeedback.message}</p>
                </div>
              </div>

              <div>
                <label className="text-sm font-medium text-muted-foreground">Date</label>
                <p className="text-foreground">
                  {new Date(selectedFeedback.createdAt).toLocaleString()}
                </p>
              </div>

              <div className="flex gap-2 pt-4 border-t border-border">
                {!selectedFeedback.isRead && (
                  <Button
                    variant="outline"
                    size="sm"
                    onClick={() => handleMarkRead(selectedFeedback.id)}
                  >
                    <Check className="w-4 h-4" />
                    Mark as Read
                  </Button>
                )}
                <Button
                  variant="outline"
                  size="sm"
                  onClick={() => handleDelete(selectedFeedback.id)}
                >
                  <Trash2 className="w-4 h-4" />
                  Delete
                </Button>
              </div>
            </div>
          </div>
        )}
      </div>
    </div>
  );
}
