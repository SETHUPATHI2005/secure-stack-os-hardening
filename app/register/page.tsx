'use client';

import { useState } from 'react';
import { useRouter } from 'next/navigation';
import { useAuth } from '@/context/auth-context';
import { Button } from '@/components/ui/button';
import { Input } from '@/components/ui/input';
import { Card } from '@/components/ui/card';
import { ArrowRight, ShieldCheck, Sparkles } from 'lucide-react';

export default function RegisterPage() {
  const router = useRouter();
  const { register } = useAuth();
  const [name, setName] = useState('');
  const [email, setEmail] = useState('');
  const [password, setPassword] = useState('');
  const [error, setError] = useState('');
  const [loading, setLoading] = useState(false);

  async function handleSubmit(e: React.FormEvent) {
    e.preventDefault();
    setError('');
    setLoading(true);

    try {
      await register(email, password, name);
      router.push('/dashboard');
    } catch (err: any) {
      setError(err.message || 'Registration failed');
    } finally {
      setLoading(false);
    }
  }

  return (
    <div className="relative min-h-screen overflow-hidden bg-[#08131f]">
      <div className="pointer-events-none absolute left-[-4rem] top-1/3 h-72 w-72 rounded-full bg-lime-300/15 blur-3xl" />
      <div className="pointer-events-none absolute right-[-5rem] top-10 h-80 w-80 rounded-full bg-cyan-400/20 blur-3xl" />

      <div className="relative mx-auto grid min-h-screen max-w-6xl items-center gap-8 px-6 py-12 md:grid-cols-2">
        <div className="hidden md:block">
          <div className="mb-5 inline-flex items-center gap-2 rounded-full border border-lime-200/30 bg-lime-300/10 px-4 py-1 text-xs font-semibold uppercase tracking-[0.15em] text-lime-100">
            <Sparkles className="h-3.5 w-3.5" />
            Onboard In Minutes
          </div>
          <h1 className="text-5xl font-black leading-tight text-white">
            Build Your
            <span className="block bg-gradient-to-r from-lime-200 to-cyan-300 bg-clip-text text-transparent">Security Command Center</span>
          </h1>
          <p className="mt-4 max-w-md text-slate-300">
            Create your workspace to centralize incidents, vulnerabilities, audit evidence, and reporting.
          </p>
        </div>

        <Card className="w-full border-white/15 bg-[#0f2235]/90 p-8 backdrop-blur">
          <div className="mb-6 flex items-center gap-3">
            <div className="grid h-11 w-11 place-items-center rounded-xl bg-lime-300 text-[#0a1b2b]">
              <ShieldCheck className="h-5 w-5" />
            </div>
            <div>
              <h2 className="text-2xl font-black text-white">Create Account</h2>
              <p className="text-sm text-slate-300">Set up your SecureStack workspace</p>
            </div>
          </div>

          <form onSubmit={handleSubmit} className="space-y-4">
            {error && (
              <div className="rounded-lg border border-red-300/25 bg-red-500/15 p-3 text-sm text-red-100">
                {error}
              </div>
            )}

            <div>
              <label className="mb-1 block text-sm font-medium text-slate-300">Full Name</label>
              <Input
                type="text"
                value={name}
                onChange={(e) => setName(e.target.value)}
                placeholder="John Doe"
                className="border-slate-500/40 bg-slate-800/70 text-white"
                required
              />
            </div>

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
              className="w-full bg-lime-300 font-bold text-[#072032] hover:bg-lime-200"
              disabled={loading}
            >
              {loading ? 'Creating account...' : 'Create Account'}
              {!loading && <ArrowRight size={16} className="ml-2" />}
            </Button>
          </form>

          <p className="mt-4 text-center text-sm text-slate-300">
            Already have an account?{' '}
            <a href="/login" className="font-semibold text-lime-200 hover:text-lime-100">
              Sign in
            </a>
          </p>
        </Card>
      </div>
    </div>
  );
}
