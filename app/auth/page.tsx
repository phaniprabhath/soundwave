'use client';

import { useState } from 'react';
import Link from 'next/link';
import { useRouter } from 'next/navigation';
import { Button } from '@/components/ui/button';
import { Input } from '@/components/ui/input';
import { Card } from '@/components/ui/card';
import { Music } from 'lucide-react';

export default function AuthPage() {
  const router = useRouter();
  const [mode, setMode] = useState<'login' | 'register'>('login');
  const [formData, setFormData] = useState({
    name: '',
    email: '',
    password: '',
    confirmPassword: '',
  });

  const handleLogin = (e: React.FormEvent) => {
    e.preventDefault();
    // Simulate login
    router.push('/');
  };

  const handleRegister = (e: React.FormEvent) => {
    e.preventDefault();
    if (formData.password !== formData.confirmPassword) {
      alert('Passwords do not match');
      return;
    }
    // Simulate registration
    router.push('/');
  };

  return (
    <div className="min-h-screen bg-gradient-to-br from-black via-purple-900 to-black flex items-center justify-center p-4">
      {/* Background Elements */}
      <div className="absolute inset-0 overflow-hidden">
        <div className="absolute top-1/4 left-1/4 w-96 h-96 bg-purple-900/30 rounded-full blur-3xl" />
        <div className="absolute bottom-1/4 right-1/4 w-96 h-96 bg-pink-900/20 rounded-full blur-3xl" />
      </div>

      <Card className="relative w-full max-w-md bg-card/95 backdrop-blur border-purple-800 p-8 shadow-2xl">
        {/* Logo */}
        <div className="flex items-center justify-center gap-3 mb-8">
          <div className="h-10 w-10 rounded-lg bg-gradient-to-br from-purple-500 to-pink-500 flex items-center justify-center">
            <Music className="h-6 w-6 text-white" />
          </div>
          <span className="text-2xl font-bold bg-gradient-to-r from-purple-400 to-pink-400 bg-clip-text text-transparent">
            SoundWave
          </span>
        </div>

        {/* Auth Form */}
        <form onSubmit={mode === 'login' ? handleLogin : handleRegister} className="space-y-4">
          <h1 className="text-2xl font-bold text-white text-center mb-6">
            {mode === 'login' ? 'Welcome Back' : 'Create Account'}
          </h1>

          {mode === 'register' && (
            <div>
              <label className="text-sm font-medium text-white mb-2 block">Full Name</label>
              <Input
                placeholder="Enter your full name"
                value={formData.name}
                onChange={(e) => setFormData({ ...formData, name: e.target.value })}
                required
                className="bg-primary/20 border-purple-700 text-white placeholder:text-muted-foreground focus:border-purple-500"
              />
            </div>
          )}

          <div>
            <label className="text-sm font-medium text-white mb-2 block">Email Address</label>
            <Input
              type="email"
              placeholder="Enter your email"
              value={formData.email}
              onChange={(e) => setFormData({ ...formData, email: e.target.value })}
              required
              className="bg-primary/20 border-purple-700 text-white placeholder:text-muted-foreground focus:border-purple-500"
            />
          </div>

          <div>
            <label className="text-sm font-medium text-white mb-2 block">Password</label>
            <Input
              type="password"
              placeholder="Enter your password"
              value={formData.password}
              onChange={(e) => setFormData({ ...formData, password: e.target.value })}
              required
              className="bg-primary/20 border-purple-700 text-white placeholder:text-muted-foreground focus:border-purple-500"
            />
          </div>

          {mode === 'register' && (
            <div>
              <label className="text-sm font-medium text-white mb-2 block">Confirm Password</label>
              <Input
                type="password"
                placeholder="Confirm your password"
                value={formData.confirmPassword}
                onChange={(e) => setFormData({ ...formData, confirmPassword: e.target.value })}
                required
                className="bg-primary/20 border-purple-700 text-white placeholder:text-muted-foreground focus:border-purple-500"
              />
            </div>
          )}

          <Button
            type="submit"
            className="w-full bg-gradient-to-r from-purple-600 to-pink-600 hover:from-purple-700 hover:to-pink-700 text-white font-semibold py-2 h-10"
          >
            {mode === 'login' ? 'Sign In' : 'Create Account'}
          </Button>
        </form>

        {/* Mode Toggle */}
        <div className="mt-6 text-center">
          <p className="text-muted-foreground text-sm">
            {mode === 'login' ? "Don't have an account? " : 'Already have an account? '}
            <button
              onClick={() => {
                setMode(mode === 'login' ? 'register' : 'login');
                setFormData({ name: '', email: '', password: '', confirmPassword: '' });
              }}
              className="text-purple-400 hover:text-purple-300 font-semibold transition-colors"
            >
              {mode === 'login' ? 'Sign up' : 'Sign in'}
            </button>
          </p>
        </div>

        {/* Footer Links */}
        <div className="mt-8 pt-6 border-t border-purple-800 flex justify-between text-xs text-muted-foreground">
          <Link href="#" className="hover:text-purple-400 transition-colors">
            Terms of Service
          </Link>
          <Link href="#" className="hover:text-purple-400 transition-colors">
            Privacy Policy
          </Link>
          <Link href="#" className="hover:text-purple-400 transition-colors">
            Contact Us
          </Link>
        </div>
      </Card>

      {/* Demo Link */}
      <div className="absolute bottom-4 right-4 text-sm text-muted-foreground">
        <p>Demo account: demo@example.com / password</p>
      </div>
    </div>
  );
}
