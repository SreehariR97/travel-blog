'use client';

import { useState } from 'react';
import { signIn } from 'next-auth/react';
import { useRouter } from 'next/navigation';
import Link from 'next/link';
import { Mail, Lock, Loader2, ArrowRight, Eye, EyeOff } from 'lucide-react';

export default function SignIn() {
  const router = useRouter();
  const [formData, setFormData] = useState({
    email: '',
    password: '',
  });
  const [isLoading, setIsLoading] = useState(false);
  const [showPassword, setShowPassword] = useState(false);
  const [error, setError] = useState('');

  const handleSubmit = async (e: React.FormEvent) => {
    e.preventDefault();
    setIsLoading(true);
    setError('');

    try {
      const result = await signIn('credentials', {
        email: formData.email,
        password: formData.password,
        redirect: false,
      });

      if (result?.error) {
        setError('Invalid email or password');
      } else {
        router.push('/');
        router.refresh();
      }
    } catch (error) {
      setError('An error occurred. Please try again.');
    } finally {
      setIsLoading(false);
    }
  };

  return (
    <div className="min-h-screen relative flex items-center justify-center py-12 px-4 sm:px-6 lg:px-8 bg-[radial-gradient(ellipse_at_top,_var(--tw-gradient-stops))] from-gray-50 via-white to-gray-100 dark:from-gray-950 dark:via-gray-950 dark:to-black">
      {/* Glow orbs */}
      <div className="pointer-events-none absolute -top-32 -left-32 w-72 h-72 rounded-full bg-gray-200/60 blur-3xl dark:bg-gray-800/40" />
      <div className="pointer-events-none absolute -bottom-32 -right-32 w-72 h-72 rounded-full bg-gray-200/60 blur-3xl dark:bg-gray-800/40" />
      <div className="max-w-md w-full">
        {/* Header */}
        <div className="text-center mb-10">
          <h1 className="text-4xl sm:text-5xl font-bold text-gray-900 dark:text-white mb-4">
            Welcome back
          </h1>
          <p className="text-lg text-gray-600 dark:text-gray-300 font-light">
            Sign in to share your adventures and discover amazing destinations
          </p>
        </div>

        {/* Card */}
        <div className="rounded-3xl border border-gray-200 dark:border-gray-800 bg-white/70 dark:bg-gray-950/60 backdrop-blur p-8 sm:p-10 shadow-[0_20px_50px_rgba(0,0,0,0.05)] dark:shadow-[0_20px_50px_rgba(0,0,0,0.3)]">
          {/* Brand */}
          <div className="flex items-center justify-center gap-3 mb-6">
            <div className="w-10 h-10 rounded-2xl bg-gray-900 dark:bg-white flex items-center justify-center text-white dark:text-gray-900 font-bold">TS</div>
            <span className="text-xl font-semibold text-gray-900 dark:text-white">Travel Stories</span>
          </div>

          <form onSubmit={handleSubmit} className="space-y-8">
            {/* Email */}
            <div className="space-y-3">
              <label htmlFor="email" className="flex items-center text-lg font-semibold text-gray-900">
                <Mail className="w-5 h-5 mr-2 text-gray-600" />
                Email Address
              </label>
              <input
                type="email"
                id="email"
                required
                className="w-full px-6 py-5 text-lg border border-gray-200 dark:border-gray-800 rounded-2xl focus:ring-2 focus:ring-gray-900 dark:focus:ring-gray-200 focus:border-transparent transition-all bg-gray-50 dark:bg-gray-900 dark:text-white focus:bg-white dark:focus:bg-gray-900"
                placeholder="your@email.com"
                value={formData.email}
                onChange={(e) => setFormData(prev => ({ ...prev, email: e.target.value }))}
              />
            </div>

            {/* Password */}
            <div className="space-y-3">
              <label htmlFor="password" className="flex items-center text-lg font-semibold text-gray-900">
                <Lock className="w-5 h-5 mr-2 text-gray-600" />
                Password
              </label>
              <div className="relative">
                <input
                  type={showPassword ? 'text' : 'password'}
                  id="password"
                  required
                  className="w-full px-6 py-5 pr-14 text-lg border border-gray-200 dark:border-gray-800 rounded-2xl focus:ring-2 focus:ring-gray-900 dark:focus:ring-gray-200 focus:border-transparent transition-all bg-gray-50 dark:bg-gray-900 dark:text-white focus:bg-white dark:focus:bg-gray-900"
                  placeholder="Enter your password"
                  value={formData.password}
                  onChange={(e) => setFormData(prev => ({ ...prev, password: e.target.value }))}
                />
                <button
                  type="button"
                  onClick={() => setShowPassword(!showPassword)}
                  className="absolute right-5 top-1/2 transform -translate-y-1/2 text-gray-400 hover:text-gray-600 dark:text-gray-500 dark:hover:text-gray-300 transition-colors"
                >
                  {showPassword ? <EyeOff className="w-5 h-5" /> : <Eye className="w-5 h-5" />}
                </button>
              </div>
            </div>

            {/* Error Message */}
            {error && (
              <div className="bg-red-50 border border-red-200 rounded-xl p-4">
                <p className="text-red-700 text-center">{error}</p>
              </div>
            )}

            {/* Submit Button */}
            <button
              type="submit"
              disabled={isLoading}
              className="w-full bg-gray-900 text-white dark:bg-white dark:text-gray-900 px-8 py-5 rounded-2xl hover:bg-gray-800 dark:hover:bg-gray-200 transition-all font-semibold text-lg disabled:opacity-50 disabled:cursor-not-allowed flex items-center justify-center gap-3 shadow-sm"
            >
              {isLoading ? (
                <>
                  <Loader2 className="animate-spin w-5 h-5" />
                  Signing in...
                </>
              ) : (
                <>
                  Sign In
                  <ArrowRight className="w-5 h-5" />
                </>
              )}
            </button>
          </form>

          {/* Divider */}
          <div className="mt-10 pt-10 border-t border-gray-100 dark:border-gray-900 text-center">
            <p className="text-gray-600 dark:text-gray-300">
              Don't have an account?{' '}
              <Link 
                href="/auth/signup" 
                className="text-gray-900 dark:text-white font-semibold hover:text-gray-600 dark:hover:text-gray-300 transition-colors"
              >
                Create one here
              </Link>
            </p>
          </div>
        </div>
      </div>
    </div>
  );
}