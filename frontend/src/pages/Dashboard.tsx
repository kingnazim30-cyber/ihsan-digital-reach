import { useState, useEffect } from 'react';
import { useNavigate } from 'react-router-dom';
import { Layout } from '@/components/layout/Layout';
import { Button } from '@/components/ui/button';
import { LogOut, User, Mail, Calendar, BookOpen, MessageSquare } from 'lucide-react';
import { clearToken, isAuthenticated } from '@/lib/auth';
import api from '@/lib/api';
import { toast } from '@/hooks/use-toast';

interface UserData {
  id: string;
  name: string;
  email: string;
  role: string;
}

export default function Dashboard() {
  const navigate = useNavigate();
  const [user, setUser] = useState<UserData | null>(null);
  const [loading, setLoading] = useState(true);

  useEffect(() => {
    if (!isAuthenticated()) {
      navigate('/signin');
      return;
    }

    // Fetch user data from token (you can decode JWT or call an API endpoint)
    fetchUserData();
  }, [navigate]);

  const fetchUserData = async () => {
    try {
      // Try to get user info from a protected endpoint
      // For now, we'll decode from token or use a simple approach
      const token = localStorage.getItem('auth_token');
      if (token) {
        // Decode JWT to get user info (simple base64 decode)
        try {
          const payload = JSON.parse(atob(token.split('.')[1]));
          setUser({
            id: payload.userId,
            email: payload.email,
            name: payload.name || payload.email,
            role: payload.role,
          });
        } catch (e) {
          // If decoding fails, use default
          setUser({
            id: 'unknown',
            email: 'user@example.com',
            name: 'User',
            role: 'CLIENT',
          });
        }
      }
    } catch (error) {
      console.error('Failed to fetch user data:', error);
    } finally {
      setLoading(false);
    }
  };

  const handleLogout = () => {
    clearToken();
    toast({
      title: 'Logged Out',
      description: 'You have been logged out successfully.',
    });
    navigate('/');
  };

  if (loading) {
    return (
      <Layout>
        <div className="min-h-screen flex items-center justify-center">
          <div className="text-center">
            <p className="text-muted-foreground">Loading...</p>
          </div>
        </div>
      </Layout>
    );
  }

  return (
    <Layout>
      <div className="min-h-screen bg-background">
        {/* Header */}
        <header className="bg-card border-b border-border">
          <div className="container mx-auto px-4 py-4">
            <div className="flex items-center justify-between">
              <h1 className="font-display text-2xl font-bold text-foreground">My Dashboard</h1>
              <Button variant="outline" size="sm" onClick={handleLogout}>
                <LogOut className="w-4 h-4 mr-2" />
                Logout
              </Button>
            </div>
          </div>
        </header>

        {/* Main Content */}
        <main className="container mx-auto px-4 py-8">
          {/* Welcome Section */}
          <div className="bg-card rounded-2xl shadow-soft p-8 mb-8">
            <div className="flex items-center gap-4 mb-6">
              <div className="w-16 h-16 bg-primary rounded-full flex items-center justify-center">
                <User className="w-8 h-8 text-primary-foreground" />
              </div>
              <div>
                <h2 className="font-display text-2xl font-bold text-foreground">
                  Welcome, {user?.name || 'User'}!
                </h2>
                <p className="text-muted-foreground">{user?.email}</p>
              </div>
            </div>
            <div className="flex gap-4">
              <Button variant="outline" asChild>
                <a href="/programs">
                  <BookOpen className="w-4 h-4 mr-2" />
                  View Programs
                </a>
              </Button>
              <Button variant="outline" asChild>
                <a href="/admissions">
                  <Calendar className="w-4 h-4 mr-2" />
                  Admissions Info
                </a>
              </Button>
              <Button variant="outline" asChild>
                <a href="/contact">
                  <MessageSquare className="w-4 h-4 mr-2" />
                  Contact Us
                </a>
              </Button>
            </div>
          </div>

          {/* Dashboard Cards */}
          <div className="grid md:grid-cols-2 lg:grid-cols-3 gap-6">
            {/* Programs Card */}
            <div className="bg-card rounded-2xl shadow-soft p-6">
              <div className="flex items-center gap-4 mb-4">
                <div className="w-12 h-12 bg-primary rounded-xl flex items-center justify-center">
                  <BookOpen className="w-6 h-6 text-primary-foreground" />
                </div>
                <h3 className="font-display text-xl font-bold text-foreground">Programs</h3>
              </div>
              <p className="text-muted-foreground mb-4">
                Explore our educational programs and courses.
              </p>
              <Button variant="outline" className="w-full" asChild>
                <a href="/programs">View Programs</a>
              </Button>
            </div>

            {/* Admissions Card */}
            <div className="bg-card rounded-2xl shadow-soft p-6">
              <div className="flex items-center gap-4 mb-4">
                <div className="w-12 h-12 bg-secondary rounded-xl flex items-center justify-center">
                  <Calendar className="w-6 h-6 text-secondary-foreground" />
                </div>
                <h3 className="font-display text-xl font-bold text-foreground">Admissions</h3>
              </div>
              <p className="text-muted-foreground mb-4">
                Learn about our admission process and requirements.
              </p>
              <Button variant="outline" className="w-full" asChild>
                <a href="/admissions">Admissions Info</a>
              </Button>
            </div>

            {/* Contact Card */}
            <div className="bg-card rounded-2xl shadow-soft p-6">
              <div className="flex items-center gap-4 mb-4">
                <div className="w-12 h-12 bg-primary rounded-xl flex items-center justify-center">
                  <MessageSquare className="w-6 h-6 text-primary-foreground" />
                </div>
                <h3 className="font-display text-xl font-bold text-foreground">Contact</h3>
              </div>
              <p className="text-muted-foreground mb-4">
                Get in touch with us for any questions or inquiries.
              </p>
              <Button variant="outline" className="w-full" asChild>
                <a href="/contact">Contact Us</a>
              </Button>
            </div>
          </div>

          {/* Account Info */}
          <div className="mt-8 bg-card rounded-2xl shadow-soft p-6">
            <h3 className="font-display text-xl font-bold text-foreground mb-4">Account Information</h3>
            <div className="space-y-3">
              <div className="flex items-center gap-3">
                <Mail className="w-5 h-5 text-muted-foreground" />
                <div>
                  <p className="text-sm text-muted-foreground">Email</p>
                  <p className="text-foreground font-medium">{user?.email}</p>
                </div>
              </div>
              <div className="flex items-center gap-3">
                <User className="w-5 h-5 text-muted-foreground" />
                <div>
                  <p className="text-sm text-muted-foreground">Name</p>
                  <p className="text-foreground font-medium">{user?.name}</p>
                </div>
              </div>
              <div className="flex items-center gap-3">
                <div className="w-5 h-5 flex items-center justify-center">
                  <span className="text-muted-foreground">👤</span>
                </div>
                <div>
                  <p className="text-sm text-muted-foreground">Account Type</p>
                  <p className="text-foreground font-medium capitalize">{user?.role || 'Client'}</p>
                </div>
              </div>
            </div>
          </div>
        </main>
      </div>
    </Layout>
  );
}
