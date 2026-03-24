'use client';

import { useState } from 'react';
import { useRouter } from 'next/navigation';
import { useAuth } from '@/context/auth-context';
import { Button } from '@/components/ui/button';
import { Input } from '@/components/ui/input';
import { Card } from '@/components/ui/card';
import { ArrowRight, Shield, Sparkles } from 'lucide-react';

export default function LoginPage() {
  const router = useRouter();
  const { login } = useAuth();
  const [email, setEmail] = useState('');
  const [password, setPassword] = useState('');
  const [error, setError] = useState('');
  const [loading, setLoading] = useState(false);

  async function handleSubmit(e: React.FormEvent) {
    e.preventDefault();
    setError('');
    setLoading(true);

    try {
      await login(email, password);
      router.push('/dashboard');
    } catch (err: any) {
      setError(err.message || 'Login failed');
    } finally {
      setLoading(false);
    }
  }

  return (
    <div className="relative min-h-screen overflow-hidden bg-[#08131f]">
      <div className="pointer-events-none absolute -left-16 top-10 h-72 w-72 rounded-full bg-cyan-400/20 blur-3xl" />
      <div className="pointer-events-none absolute right-[-5rem] top-1/3 h-80 w-80 rounded-full bg-amber-300/15 blur-3xl" />

      <div className="relative mx-auto grid min-h-screen max-w-6xl items-center gap-8 px-6 py-12 md:grid-cols-2">
        <div className="hidden md:block">
          <div className="mb-5 inline-flex items-center gap-2 rounded-full border border-cyan-200/30 bg-cyan-300/10 px-4 py-1 text-xs font-semibold uppercase tracking-[0.15em] text-cyan-100">
            <Sparkles className="h-3.5 w-3.5" />
            Secure Access
          </div>
          <h1 className="text-5xl font-black leading-tight text-white">
            Welcome Back To
            <span className="block bg-gradient-to-r from-cyan-300 to-amber-200 bg-clip-text text-transparent">SecureStack</span>
          </h1>
          <p className="mt-4 max-w-md text-slate-300">
            Monitor incidents, enforce compliance, and keep your hardening program audit-ready from one place.
          </p>
        </div>

        <Card className="w-full border-white/15 bg-[#0f2235]/90 p-8 backdrop-blur">
          <div className="mb-6 flex items-center gap-3">
            <div className="grid h-11 w-11 place-items-center rounded-xl bg-cyan-300 text-[#0a1b2b]">
              <Shield className="h-5 w-5" />
            </div>
            <div>
              <h2 className="text-2xl font-black text-white">Sign In</h2>
              <p className="text-sm text-slate-300">Continue to your security dashboard</p>
            </div>
          </div>

          <form onSubmit={handleSubmit} className="space-y-4">
            {error && (
              <div className="rounded-lg border border-red-300/25 bg-red-500/15 p-3 text-sm text-red-100">
                {error}
              </div>
            )}

            <div>
              <label className="mb-1 block text-sm font-medium text-slate-300">Email</label>
              <Input
                type="email"
                value={email}
                onChange={(e) => setEmail(e.target.value)}
                placeholder="you@example.com"
                className="border-slate-500/40 bg-slate-800/70 text-white"
                required
              />
            </div>

            <div>
              <label className="mb-1 block text-sm font-medium text-slate-300">Password</label>
              <Input
                type="password"
                value={password}
                onChange={(e) => setPassword(e.target.value)}
                placeholder="••••••••"
                className="border-slate-500/40 bg-slate-800/70 text-white"
                required
              />
            </div>

            <Button
              type="submit"
              className="w-full bg-cyan-400 font-bold text-[#072032] hover:bg-cyan-300"
              disabled={loading}
            >
              {loading ? 'Signing in...' : 'Sign In'}
              {!loading && <ArrowRight size={16} className="ml-2" />}
            </Button>
          </form>

          <p className="mt-4 text-center text-sm text-slate-300">
            Don't have an account?{' '}
            <a href="/register" className="font-semibold text-cyan-200 hover:text-cyan-100">
              Register
            </a>
          </p>
        </Card>
      </div>
    </div>
  );
}
