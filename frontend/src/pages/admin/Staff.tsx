import { useState, useEffect } from 'react';
import { Plus, Edit, Trash2, Upload } from 'lucide-react';
import { Button } from '@/components/ui/button';
import { toast } from '@/hooks/use-toast';
import api from '@/lib/api';

const API_BASE = import.meta.env.VITE_API_URL || 'http://localhost:5000/api';

interface Staff {
  id: string;
  name: string;
  roleTitle: string;
  shortBio?: string | null;
  fullBio?: string | null;
  whatsapp?: string | null;
  photoUrl?: string | null;
  sortOrder: number;
  isActive: boolean;
}

export default function AdminStaff() {
  const [staff, setStaff] = useState<Staff[]>([]);
  const [loading, setLoading] = useState(true);
  const [showForm, setShowForm] = useState(false);
  const [editingId, setEditingId] = useState<string | null>(null);
  const [formData, setFormData] = useState({
    name: '',
    roleTitle: '',
    shortBio: '',
    fullBio: '',
    whatsapp: '',
    photoUrl: '',
    sortOrder: 0,
    isActive: true,
  });
  const [photoFile, setPhotoFile] = useState<File | null>(null);

  useEffect(() => {
    fetchStaff();
  }, []);

  const fetchStaff = async () => {
    try {
      const response = await api.get('/staff/all');
      setStaff(response.data);
    } catch (error) {
      toast({
        title: 'Error',
        description: 'Failed to fetch staff',
        variant: 'destructive',
      });
    } finally {
      setLoading(false);
    }
  };

  const handleSubmit = async (e: React.FormEvent) => {
    e.preventDefault();
    try {
      const formDataToSend = new FormData();
      formDataToSend.append('name', formData.name);
      formDataToSend.append('roleTitle', formData.roleTitle);
      formDataToSend.append('shortBio', formData.shortBio);
      formDataToSend.append('fullBio', formData.fullBio);
      formDataToSend.append('whatsapp', formData.whatsapp);
      formDataToSend.append('sortOrder', formData.sortOrder.toString());
      formDataToSend.append('isActive', formData.isActive.toString());
      
      if (photoFile) {
        formDataToSend.append('photo', photoFile);
      } else if (formData.photoUrl) {
        formDataToSend.append('photoUrl', formData.photoUrl);
      }

      if (editingId) {
        await api.put(`/staff/${editingId}`, formDataToSend, {
          headers: { 'Content-Type': 'multipart/form-data' },
        });
        toast({ title: 'Success', description: 'Staff member updated successfully' });
      } else {
        await api.post('/staff', formDataToSend, {
          headers: { 'Content-Type': 'multipart/form-data' },
        });
        toast({ title: 'Success', description: 'Staff member created successfully' });
      }
      setShowForm(false);
      setEditingId(null);
      setFormData({ name: '', roleTitle: '', shortBio: '', fullBio: '', whatsapp: '', photoUrl: '', sortOrder: 0, isActive: true });
      setPhotoFile(null);
      fetchStaff();
    } catch (error: any) {
      toast({
        title: 'Error',
        description: error.response?.data?.error || 'Failed to save staff member',
        variant: 'destructive',
      });
    }
  };

  const handleEdit = (staffMember: Staff) => {
    setEditingId(staffMember.id);
    setFormData({
      name: staffMember.name,
      roleTitle: staffMember.roleTitle,
      shortBio: staffMember.shortBio || '',
      fullBio: staffMember.fullBio || '',
      whatsapp: staffMember.whatsapp || '',
      photoUrl: staffMember.photoUrl || '',
      sortOrder: staffMember.sortOrder,
      isActive: staffMember.isActive,
    });
    setPhotoFile(null);
    setShowForm(true);
  };

  const handleDelete = async (id: string) => {
    if (!confirm('Are you sure you want to delete this staff member?')) return;
    
    try {
      await api.delete(`/staff/${id}`);
      toast({ title: 'Success', description: 'Staff member deleted successfully' });
      fetchStaff();
    } catch (error: any) {
      toast({
        title: 'Error',
        description: error.response?.data?.error || 'Failed to delete staff member',
        variant: 'destructive',
      });
    }
  };

  const getImageUrl = (photoUrl: string | null | undefined) => {
    if (!photoUrl) return null;
    if (photoUrl.startsWith('http')) return photoUrl;
    return `${API_BASE.replace('/api', '')}${photoUrl}`;
  };

  if (loading) {
    return <div className="text-center py-20">Loading...</div>;
  }

  return (
    <div>
      <div className="flex items-center justify-between mb-8">
        <h1 className="font-display text-3xl font-bold text-foreground">Staff</h1>
        <Button onClick={() => { setShowForm(true); setEditingId(null); setFormData({ name: '', roleTitle: '', shortBio: '', fullBio: '', whatsapp: '', photoUrl: '', sortOrder: 0, isActive: true }); setPhotoFile(null); }}>
          <Plus className="w-5 h-5" />
          Add Staff
        </Button>
      </div>

      {showForm && (
        <div className="bg-card rounded-2xl p-6 shadow-soft mb-8">
          <h2 className="font-display text-xl font-bold text-foreground mb-6">
            {editingId ? 'Edit Staff Member' : 'New Staff Member'}
          </h2>
          <form onSubmit={handleSubmit} className="space-y-4">
            <div className="grid grid-cols-2 gap-4">
              <div>
                <label className="block text-sm font-medium text-foreground mb-2">Name *</label>
                <input
                  type="text"
                  value={formData.name}
                  onChange={(e) => setFormData({ ...formData, name: e.target.value })}
                  required
                  className="w-full px-4 py-2 rounded-xl border border-border bg-background text-foreground"
                />
              </div>
              <div>
                <label className="block text-sm font-medium text-foreground mb-2">Role Title *</label>
                <input
                  type="text"
                  value={formData.roleTitle}
                  onChange={(e) => setFormData({ ...formData, roleTitle: e.target.value })}
                  required
                  className="w-full px-4 py-2 rounded-xl border border-border bg-background text-foreground"
                />
              </div>
            </div>
            <div>
              <label className="block text-sm font-medium text-foreground mb-2">Short Bio</label>
              <textarea
                value={formData.shortBio}
                onChange={(e) => setFormData({ ...formData, shortBio: e.target.value })}
                rows={3}
                className="w-full px-4 py-2 rounded-xl border border-border bg-background text-foreground"
              />
            </div>
            <div>
              <label className="block text-sm font-medium text-foreground mb-2">Full Bio</label>
              <textarea
                value={formData.fullBio}
                onChange={(e) => setFormData({ ...formData, fullBio: e.target.value })}
                rows={5}
                className="w-full px-4 py-2 rounded-xl border border-border bg-background text-foreground"
              />
            </div>
            <div className="grid grid-cols-2 gap-4">
              <div>
                <label className="block text-sm font-medium text-foreground mb-2">WhatsApp</label>
                <input
                  type="text"
                  value={formData.whatsapp}
                  onChange={(e) => setFormData({ ...formData, whatsapp: e.target.value })}
                  className="w-full px-4 py-2 rounded-xl border border-border bg-background text-foreground"
                  placeholder="+60123456789"
                />
              </div>
              <div>
                <label className="block text-sm font-medium text-foreground mb-2">Sort Order</label>
                <input
                  type="number"
                  value={formData.sortOrder}
                  onChange={(e) => setFormData({ ...formData, sortOrder: parseInt(e.target.value) || 0 })}
                  className="w-full px-4 py-2 rounded-xl border border-border bg-background text-foreground"
                />
              </div>
            </div>
            <div>
              <label className="block text-sm font-medium text-foreground mb-2">Photo</label>
              <input
                type="file"
                accept="image/*"
                onChange={(e) => {
                  const file = e.target.files?.[0];
                  if (file) {
                    setPhotoFile(file);
                    setFormData({ ...formData, photoUrl: '' });
                  }
                }}
                className="w-full px-4 py-2 rounded-xl border border-border bg-background text-foreground"
              />
              {!photoFile && formData.photoUrl && (
                <p className="text-sm text-muted-foreground mt-2">Current: {formData.photoUrl}</p>
              )}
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
        {staff.length === 0 ? (
          <div className="text-center py-20 text-muted-foreground">No staff members found</div>
        ) : (
          staff.map((member) => {
            const imageUrl = getImageUrl(member.photoUrl);
            return (
              <div key={member.id} className="bg-card rounded-2xl p-6 shadow-soft">
                <div className="flex items-start gap-4">
                  {imageUrl && (
                    <img
                      src={imageUrl}
                      alt={member.name}
                      className="w-24 h-24 object-cover rounded-xl"
                    />
                  )}
                  <div className="flex-1">
                    <div className="flex items-center gap-2 mb-2">
                      <h3 className="font-display text-xl font-bold text-foreground">{member.name}</h3>
                      <span className="text-secondary font-semibold">{member.roleTitle}</span>
                      {member.isActive ? (
                        <span className="px-2 py-1 text-xs bg-green-100 text-green-800 rounded">Active</span>
                      ) : (
                        <span className="px-2 py-1 text-xs bg-gray-100 text-gray-800 rounded">Inactive</span>
                      )}
                      <span className="text-xs text-muted-foreground">Order: {member.sortOrder}</span>
                    </div>
                    {member.shortBio && (
                      <p className="text-muted-foreground text-sm mb-2">{member.shortBio}</p>
                    )}
                    {member.whatsapp && (
                      <p className="text-sm text-muted-foreground">WhatsApp: {member.whatsapp}</p>
                    )}
                  </div>
                  <div className="flex gap-2">
                    <Button variant="outline" size="sm" onClick={() => handleEdit(member)}>
                      <Edit className="w-4 h-4" />
                    </Button>
                    <Button variant="outline" size="sm" onClick={() => handleDelete(member.id)}>
                      <Trash2 className="w-4 h-4" />
                    </Button>
                  </div>
                </div>
              </div>
            );
          })
        )}
      </div>
    </div>
  );
}
