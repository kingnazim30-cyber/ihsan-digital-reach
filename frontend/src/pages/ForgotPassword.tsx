import { useState } from 'react';
import { Link, useSearchParams } from 'react-router-dom';
import { Mail, ArrowLeft, Lock } from 'lucide-react';
import { Button } from '@/components/ui/button';
import { toast } from '@/hooks/use-toast';
import { Layout } from '@/components/layout/Layout';
import api from '@/lib/api';

export default function ForgotPassword() {
  const [searchParams] = useSearchParams();
  const token = searchParams.get('token');
  const [email, setEmail] = useState('');
  const [password, setPassword] = useState('');
  const [confirmPassword, setConfirmPassword] = useState('');
  const [loading, setLoading] = useState(false);
  const [submitted, setSubmitted] = useState(false);

  const handleForgotPassword = async (e: React.FormEvent) => {
    e.preventDefault();
    setLoading(true);

    try {
      await api.post('/auth/forgot-password', { email });
      setSubmitted(true);
      toast({
        title: 'Email Sent',
        description: 'If an account exists, a password reset link has been sent to your email.',
      });
    } catch (error: any) {
      toast({
        title: 'Error',
        description: error.response?.data?.error || 'Failed to send reset email',
        variant: 'destructive',
      });
    } finally {
      setLoading(false);
    }
  };

  const handleResetPassword = async (e: React.FormEvent) => {
    e.preventDefault();

    if (password !== confirmPassword) {
      toast({
        title: 'Password Mismatch',
        description: 'Passwords do not match',
        variant: 'destructive',
      });
      return;
    }

    if (password.length < 6) {
      toast({
        title: 'Password Too Short',
        description: 'Password must be at least 6 characters',
        variant: 'destructive',
      });
      return;
    }

    setLoading(true);

    try {
      await api.post('/auth/reset-password', {
        token,
        password,
      });
      toast({
        title: 'Password Reset',
        description: 'Your password has been reset successfully. You can now sign in.',
      });
      setTimeout(() => {
        window.location.href = '/signin';
      }, 2000);
    } catch (error: any) {
      toast({
        title: 'Reset Failed',
        description: error.response?.data?.error || 'Failed to reset password',
        variant: 'destructive',
      });
    } finally {
      setLoading(false);
    }
  };

  if (token) {
    // Reset password form
    return (
      <Layout>
        <section className="py-20 bg-background min-h-screen flex items-center">
          <div className="container mx-auto px-4">
            <div className="max-w-md mx-auto">
              <div className="bg-card rounded-2xl shadow-soft p-8">
                <div className="text-center mb-8">
                  <div className="w-16 h-16 bg-primary rounded-2xl flex items-center justify-center mx-auto mb-4">
                    <Lock className="w-8 h-8 text-primary-foreground" />
                  </div>
                  <h1 className="font-display text-3xl font-bold text-foreground mb-2">
                    Reset Password
                  </h1>
                  <p className="text-muted-foreground">Enter your new password</p>
                </div>

                <form onSubmit={handleResetPassword} className="space-y-6">
                  <div>
                    <label htmlFor="password" className="block text-sm font-medium text-foreground mb-2">
                      New Password
                    </label>
                    <input
                      type="password"
                      id="password"
                      value={password}
                      onChange={(e) => setPassword(e.target.value)}
                      required
                      minLength={6}
                      className="w-full px-4 py-3 rounded-xl border border-border bg-background text-foreground focus:ring-2 focus:ring-secondary focus:border-transparent transition-all outline-none"
                      placeholder="••••••••"
                    />
                    <p className="text-xs text-muted-foreground mt-1">Must be at least 6 characters</p>
                  </div>

                  <div>
                    <label htmlFor="confirmPassword" className="block text-sm font-medium text-foreground mb-2">
                      Confirm Password
                    </label>
                    <input
                      type="password"
                      id="confirmPassword"
                      value={confirmPassword}
                      onChange={(e) => setConfirmPassword(e.target.value)}
                      required
                      minLength={6}
                      className="w-full px-4 py-3 rounded-xl border border-border bg-background text-foreground focus:ring-2 focus:ring-secondary focus:border-transparent transition-all outline-none"
                      placeholder="••••••••"
                    />
                  </div>

                  <Button type="submit" variant="gold" size="lg" className="w-full" disabled={loading}>
                    <Lock className="w-5 h-5" />
                    {loading ? 'Resetting...' : 'Reset Password'}
                  </Button>
                </form>

                <div className="mt-6 pt-6 border-t border-border">
                  <Button variant="outline" size="sm" className="w-full" asChild>
                    <Link to="/signin">
                      <ArrowLeft className="w-4 h-4" />
                      Back to Sign In
                    </Link>
                  </Button>
                </div>
              </div>
            </div>
          </div>
        </section>
      </Layout>
    );
  }

  // Forgot password form
  return (
    <Layout>
      <section className="py-20 bg-background min-h-screen flex items-center">
        <div className="container mx-auto px-4">
          <div className="max-w-md mx-auto">
            <div className="bg-card rounded-2xl shadow-soft p-8">
              <div className="text-center mb-8">
                <div className="w-16 h-16 bg-primary rounded-2xl flex items-center justify-center mx-auto mb-4">
                  <Mail className="w-8 h-8 text-primary-foreground" />
                </div>
                <h1 className="font-display text-3xl font-bold text-foreground mb-2">
                  Forgot Password
                </h1>
                <p className="text-muted-foreground">
                  {submitted
                    ? 'Check your email for reset instructions'
                    : 'Enter your email to receive a password reset link'}
                </p>
              </div>

              {!submitted ? (
                <form onSubmit={handleForgotPassword} className="space-y-6">
                  <div>
                    <label htmlFor="email" className="block text-sm font-medium text-foreground mb-2">
                      Email
                    </label>
                    <input
                      type="email"
                      id="email"
                      value={email}
                      onChange={(e) => setEmail(e.target.value)}
                      required
                      className="w-full px-4 py-3 rounded-xl border border-border bg-background text-foreground focus:ring-2 focus:ring-secondary focus:border-transparent transition-all outline-none"
                      placeholder="your@email.com"
                    />
                  </div>

                  <Button type="submit" variant="gold" size="lg" className="w-full" disabled={loading}>
                    <Mail className="w-5 h-5" />
                    {loading ? 'Sending...' : 'Send Reset Link'}
                  </Button>
                </form>
              ) : (
                <div className="text-center space-y-4">
                  <p className="text-muted-foreground">
                    If an account exists with that email, you will receive a password reset link shortly.
                  </p>
                  <Button
                    variant="outline"
                    onClick={() => {
                      setSubmitted(false);
                      setEmail('');
                    }}
                  >
                    Send Another Email
                  </Button>
                </div>
              )}

              <div className="mt-6 pt-6 border-t border-border">
                <Button variant="outline" size="sm" className="w-full" asChild>
                  <Link to="/signin">
                    <ArrowLeft className="w-4 h-4" />
                    Back to Sign In
                  </Link>
                </Button>
              </div>
            </div>
          </div>
        </div>
      </section>
    </Layout>
  );
}
