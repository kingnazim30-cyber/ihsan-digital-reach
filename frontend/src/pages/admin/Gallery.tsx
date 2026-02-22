import { useState, useEffect } from 'react';
import { Plus, Trash2 } from 'lucide-react';
import { Button } from '@/components/ui/button';
import { toast } from '@/hooks/use-toast';
import api from '@/lib/api';

const API_BASE = import.meta.env.VITE_API_URL || 'http://localhost:5000/api';

interface GalleryItem {
  id: string;
  imageUrl: string;
  caption?: string | null;
}

export default function AdminGallery() {
  const [gallery, setGallery] = useState<GalleryItem[]>([]);
  const [loading, setLoading] = useState(true);
  const [showForm, setShowForm] = useState(false);
  const [uploading, setUploading] = useState(false);
  const [formData, setFormData] = useState({
    caption: '',
    image: null as File | null,
  });

  useEffect(() => {
    fetchGallery();
  }, []);

  const fetchGallery = async () => {
    try {
      const response = await api.get('/gallery');
      setGallery(response.data);
    } catch (error) {
      toast({
        title: 'Error',
        description: 'Failed to fetch gallery',
        variant: 'destructive',
      });
    } finally {
      setLoading(false);
    }
  };

  const handleSubmit = async (e: React.FormEvent) => {
    e.preventDefault();
    if (!formData.image) {
      toast({
        title: 'Error',
        description: 'Please select an image',
        variant: 'destructive',
      });
      return;
    }

    setUploading(true);
    try {
      const uploadFormData = new FormData();
      uploadFormData.append('image', formData.image);
      if (formData.caption) {
        uploadFormData.append('caption', formData.caption);
      }

      await api.post('/gallery', uploadFormData, {
        headers: {
          'Content-Type': 'multipart/form-data',
        },
      });

      toast({ title: 'Success', description: 'Image uploaded successfully' });
      setShowForm(false);
      setFormData({ caption: '', image: null });
      fetchGallery();
    } catch (error: any) {
      toast({
        title: 'Error',
        description: error.response?.data?.error || 'Failed to upload image',
        variant: 'destructive',
      });
    } finally {
      setUploading(false);
    }
  };

  const handleDelete = async (id: string) => {
    if (!confirm('Are you sure you want to delete this image?')) return;

    try {
      await api.delete(`/gallery/${id}`);
      toast({ title: 'Success', description: 'Image deleted successfully' });
      fetchGallery();
    } catch (error: any) {
      toast({
        title: 'Error',
        description: error.response?.data?.error || 'Failed to delete image',
        variant: 'destructive',
      });
    }
  };

  const getImageUrl = (imageUrl: string) => {
    return imageUrl.startsWith('http') ? imageUrl : `${API_BASE.replace('/api', '')}${imageUrl}`;
  };

  if (loading) {
    return <div className="text-center py-20">Loading...</div>;
  }

  return (
    <div>
      <div className="flex items-center justify-between mb-8">
        <h1 className="font-display text-3xl font-bold text-foreground">Gallery</h1>
        <Button onClick={() => setShowForm(true)}>
          <Plus className="w-5 h-5" />
          Upload Image
        </Button>
      </div>

      {showForm && (
        <div className="bg-card rounded-2xl p-6 shadow-soft mb-8">
          <h2 className="font-display text-xl font-bold text-foreground mb-6">Upload Image</h2>
          <form onSubmit={handleSubmit} className="space-y-4">
            <div>
              <label className="block text-sm font-medium text-foreground mb-2">Image</label>
              <input
                type="file"
                accept="image/*"
                onChange={(e) => setFormData({ ...formData, image: e.target.files?.[0] || null })}
                required
                className="w-full px-4 py-2 rounded-xl border border-border bg-background text-foreground"
              />
            </div>
            <div>
              <label className="block text-sm font-medium text-foreground mb-2">Caption (optional)</label>
              <input
                type="text"
                value={formData.caption}
                onChange={(e) => setFormData({ ...formData, caption: e.target.value })}
                className="w-full px-4 py-2 rounded-xl border border-border bg-background text-foreground"
              />
            </div>
            <div className="flex gap-4">
              <Button type="submit" variant="gold" disabled={uploading}>
                {uploading ? 'Uploading...' : 'Upload'}
              </Button>
              <Button type="button" variant="outline" onClick={() => { setShowForm(false); setFormData({ caption: '', image: null }); }}>
                Cancel
              </Button>
            </div>
          </form>
        </div>
      )}

      <div className="grid grid-cols-1 sm:grid-cols-2 lg:grid-cols-3 gap-6">
        {gallery.length === 0 ? (
          <div className="col-span-full text-center py-20 text-muted-foreground">No images found</div>
        ) : (
          gallery.map((item) => (
            <div key={item.id} className="bg-card rounded-2xl overflow-hidden shadow-soft">
              <div className="aspect-square relative">
                <img
                  src={getImageUrl(item.imageUrl)}
                  alt={item.caption || 'Gallery image'}
                  className="w-full h-full object-cover"
                />
                <Button
                  variant="destructive"
                  size="sm"
                  className="absolute top-2 right-2"
                  onClick={() => handleDelete(item.id)}
                >
                  <Trash2 className="w-4 h-4" />
                </Button>
              </div>
              {item.caption && (
                <div className="p-4">
                  <p className="text-sm text-muted-foreground">{item.caption}</p>
                </div>
              )}
            </div>
          ))
        )}
      </div>
    </div>
  );
}

