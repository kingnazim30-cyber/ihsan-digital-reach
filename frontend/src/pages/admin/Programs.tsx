import { useState, useEffect } from 'react';
import { Plus, Edit, Trash2 } from 'lucide-react';
import { Button } from '@/components/ui/button';
import { toast } from '@/hooks/use-toast';
import api from '@/lib/api';

interface Program {
  id: string;
  title: string;
  description: string;
  imageUrl?: string | null;
  isActive: boolean;
}

export default function AdminPrograms() {
  const [programs, setPrograms] = useState<Program[]>([]);
  const [loading, setLoading] = useState(true);
  const [showForm, setShowForm] = useState(false);
  const [editingId, setEditingId] = useState<string | null>(null);
  const [formData, setFormData] = useState({
    title: '',
    description: '',
    imageUrl: '',
    isActive: true,
  });

  useEffect(() => {
    fetchPrograms();
  }, []);

  const fetchPrograms = async () => {
    try {
      const response = await api.get('/programs/all');
      setPrograms(response.data);
    } catch (error) {
      // Fallback to public endpoint if admin endpoint doesn't exist
      try {
        const response = await api.get('/programs');
        setPrograms(response.data);
      } catch (err) {
        toast({
          title: 'Error',
          description: 'Failed to fetch programs',
          variant: 'destructive',
        });
      }
    } finally {
      setLoading(false);
    }
  };

  const handleSubmit = async (e: React.FormEvent) => {
    e.preventDefault();
    try {
      if (editingId) {
        // Only update existing program - do not create duplicate
        await api.put(`/programs/${editingId}`, formData);
        toast({ title: 'Success', description: 'Program updated successfully' });
      } else {
        // Only create new program if not editing
        await api.post('/programs', formData);
        toast({ title: 'Success', description: 'Program created successfully' });
      }
      setShowForm(false);
      setEditingId(null);
      setFormData({ title: '', description: '', imageUrl: '', isActive: true });
      fetchPrograms();
    } catch (error: any) {
      toast({
        title: 'Error',
        description: error.response?.data?.error || 'Failed to save program',
        variant: 'destructive',
      });
    }
  };

  const handleEdit = (program: Program) => {
    setEditingId(program.id);
    setFormData({
      title: program.title,
      description: program.description,
      imageUrl: program.imageUrl || '',
      isActive: program.isActive ?? true,
    });
    setShowForm(true);
  };

  const handleDelete = async (id: string) => {
    const program = programs.find(p => p.id === id);
    const programTitle = program?.title || 'this program';
    
    if (!confirm(`Are you sure you want to delete "${programTitle}"? This action cannot be undone.`)) return;
    
    try {
      await api.delete(`/programs/${id}`);
      toast({ title: 'Success', description: 'Program deleted successfully' });
      // Clear form if deleting the program being edited
      if (editingId === id) {
        setShowForm(false);
        setEditingId(null);
        setFormData({ title: '', description: '', imageUrl: '', isActive: true });
      }
      fetchPrograms();
    } catch (error: any) {
      // If regular delete fails, try to delete first program
      if (error.response?.status === 500 || error.response?.status === 404) {
        try {
          await api.delete('/programs/first/delete');
          toast({ title: 'Success', description: 'First program deleted successfully' });
          fetchPrograms();
        } catch (secondError: any) {
          toast({
            title: 'Error',
            description: secondError.response?.data?.error || 'Failed to delete program',
            variant: 'destructive',
          });
        }
      } else {
        toast({
          title: 'Error',
          description: error.response?.data?.error || 'Failed to delete program',
          variant: 'destructive',
        });
      }
    }
  };

  const handleDeleteFirstProgram = async () => {
    const firstProgram = programs.length > 0 ? programs[programs.length - 1] : null;
    const programTitle = firstProgram?.title || 'first program';
    
    if (!confirm(`Are you sure you want to delete the first program "${programTitle}"? This action cannot be undone.`)) return;
    
    try {
      await api.delete('/programs/first/delete');
      toast({ title: 'Success', description: 'First program deleted successfully' });
      // Clear form if deleting the program being edited
      if (editingId === firstProgram?.id) {
        setShowForm(false);
        setEditingId(null);
        setFormData({ title: '', description: '', imageUrl: '', isActive: true });
      }
      fetchPrograms();
    } catch (error: any) {
      toast({
        title: 'Error',
        description: error.response?.data?.error || 'Failed to delete first program',
        variant: 'destructive',
      });
    }
  };

  if (loading) {
    return <div className="text-center py-20">Loading...</div>;
  }

  return (
    <div>
      <div className="flex items-center justify-between mb-8">
        <h1 className="font-display text-3xl font-bold text-foreground">Programs</h1>
        <div className="flex gap-2">
          {programs.length > 0 && (
            <Button 
              variant="destructive" 
              onClick={handleDeleteFirstProgram}
              title="Delete first program (oldest)"
            >
              <Trash2 className="w-5 h-5" />
              Delete First Program
            </Button>
          )}
          <Button onClick={() => { 
            setEditingId(null); // Ensure editingId is null when adding new
            setFormData({ title: '', description: '', imageUrl: '', isActive: true });
            setShowForm(true);
          }}>
            <Plus className="w-5 h-5" />
            Add Program
          </Button>
        </div>
      </div>

      {showForm && (
        <div className="bg-card rounded-2xl p-6 shadow-soft mb-8">
          <h2 className="font-display text-xl font-bold text-foreground mb-6">
            {editingId ? 'Edit Program' : 'New Program'}
          </h2>
          <form onSubmit={handleSubmit} className="space-y-4">
            <div>
              <label className="block text-sm font-medium text-foreground mb-2">Title</label>
              <input
                type="text"
                value={formData.title}
                onChange={(e) => setFormData({ ...formData, title: e.target.value })}
                required
                className="w-full px-4 py-2 rounded-xl border border-border bg-background text-foreground"
              />
            </div>
            <div>
              <label className="block text-sm font-medium text-foreground mb-2">Description</label>
              <textarea
                value={formData.description}
                onChange={(e) => setFormData({ ...formData, description: e.target.value })}
                required
                rows={5}
                className="w-full px-4 py-2 rounded-xl border border-border bg-background text-foreground"
              />
            </div>
            <div>
              <label className="block text-sm font-medium text-foreground mb-2">Image URL (optional)</label>
              <input
                type="text"
                value={formData.imageUrl}
                onChange={(e) => setFormData({ ...formData, imageUrl: e.target.value })}
                className="w-full px-4 py-2 rounded-xl border border-border bg-background text-foreground"
                placeholder="/uploads/image.jpg"
              />
            </div>
            <div>
              <label className="flex items-center gap-2">
                <input
                  type="checkbox"
                  checked={formData.isActive}
                  onChange={(e) => setFormData({ ...formData, isActive: e.target.checked })}
                  className="w-4 h-4"
                />
                <span className="text-sm font-medium text-foreground">Active</span>
              </label>
            </div>
            <div className="flex gap-4">
              <Button type="submit" variant="gold">Save</Button>
              <Button type="button" variant="outline" onClick={() => { setShowForm(false); setEditingId(null); }}>
                Cancel
              </Button>
            </div>
          </form>
        </div>
      )}

      <div className="grid gap-4">
        {programs.length === 0 ? (
          <div className="text-center py-20 text-muted-foreground">No programs found</div>
        ) : (
          programs.map((program) => (
            <div key={program.id} className="bg-card rounded-2xl p-6 shadow-soft">
              <div className="flex items-start justify-between">
                <div className="flex-1">
                  <div className="flex items-center gap-2 mb-2">
                    <h3 className="font-display text-xl font-bold text-foreground">{program.title}</h3>
                    {program.isActive ? (
                      <span className="px-2 py-1 text-xs bg-green-100 text-green-800 rounded">Active</span>
                    ) : (
                      <span className="px-2 py-1 text-xs bg-gray-100 text-gray-800 rounded">Inactive</span>
                    )}
                  </div>
                  <p className="text-muted-foreground whitespace-pre-line">{program.description}</p>
                  {program.imageUrl && (
                    <p className="text-sm text-muted-foreground mt-2">Image: {program.imageUrl}</p>
                  )}
                </div>
                <div className="flex gap-2 ml-4">
                  <Button variant="outline" size="sm" onClick={() => handleEdit(program)}>
                    <Edit className="w-4 h-4" />
                  </Button>
                  <Button variant="outline" size="sm" onClick={() => handleDelete(program.id)}>
                    <Trash2 className="w-4 h-4" />
                  </Button>
                </div>
              </div>
            </div>
          ))
        )}
      </div>
    </div>
  );
}

