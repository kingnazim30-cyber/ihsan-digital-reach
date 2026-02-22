import { useState, useEffect } from 'react';
import { Mail } from 'lucide-react';
import api from '@/lib/api';
import { toast } from '@/hooks/use-toast';

interface ContactMessage {
  id: string;
  name: string;
  email: string;
  subject?: string | null;
  message: string;
  createdAt: string;
}

export default function AdminMessages() {
  const [messages, setMessages] = useState<ContactMessage[]>([]);
  const [loading, setLoading] = useState(true);

  useEffect(() => {
    fetchMessages();
  }, []);

  const fetchMessages = async () => {
    try {
      const response = await api.get('/contact');
      setMessages(response.data);
    } catch (error) {
      toast({
        title: 'Error',
        description: 'Failed to fetch messages',
        variant: 'destructive',
      });
    } finally {
      setLoading(false);
    }
  };

  if (loading) {
    return <div className="text-center py-20">Loading...</div>;
  }

  return (
    <div>
      <div className="flex items-center justify-between mb-8">
        <h1 className="font-display text-3xl font-bold text-foreground">Contact Messages</h1>
        <div className="text-sm text-muted-foreground">
          Total: {messages.length}
        </div>
      </div>

      <div className="space-y-4">
        {messages.length === 0 ? (
          <div className="text-center py-20 text-muted-foreground">No messages found</div>
        ) : (
          messages.map((message) => (
            <div key={message.id} className="bg-card rounded-2xl p-6 shadow-soft">
              <div className="flex items-start gap-4">
                <div className="w-12 h-12 bg-primary rounded-xl flex items-center justify-center shrink-0">
                  <Mail className="w-6 h-6 text-primary-foreground" />
                </div>
                <div className="flex-1">
                  <div className="flex items-start justify-between mb-2">
                    <h3 className="font-display text-lg font-bold text-foreground">
                      {message.name}
                    </h3>
                    <span className="text-xs text-muted-foreground">
                      {new Date(message.createdAt).toLocaleDateString()}
                    </span>
                  </div>
                  <div className="text-sm text-muted-foreground mb-3">
                    <div>
                      <strong>Email:</strong> {message.email}
                    </div>
                    {message.subject && (
                      <div className="mt-1">
                        <strong>Subject:</strong> {message.subject}
                      </div>
                    )}
                  </div>
                  <div className="p-3 bg-muted rounded-xl">
                    <p className="text-sm text-foreground whitespace-pre-line">{message.message}</p>
                  </div>
                </div>
              </div>
            </div>
          ))
        )}
      </div>
    </div>
  );
}

