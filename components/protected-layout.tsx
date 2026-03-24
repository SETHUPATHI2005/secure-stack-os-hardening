'use client';

import { useAuth } from '@/context/auth-context';
import { useRouter } from 'next/navigation';
import { useEffect } from 'react';

export function ProtectedLayout({
  children,
}: {
  children: React.ReactNode;
}) {
  const { isAuthenticated, loading } = useAuth();
  const router = useRouter();

  useEffect(() => {
    if (!loading && !isAuthenticated) {
      router.push('/login');
    }
  }, [isAuthenticated, loading, router]);

  if (loading) {
    return (
      <div className="relative flex min-h-screen items-center justify-center overflow-hidden bg-[#08131f]">
        <div className="absolute left-1/3 top-1/3 h-48 w-48 rounded-full bg-cyan-400/20 blur-3xl" />
        <div className="rounded-2xl border border-white/15 bg-white/5 px-6 py-4 text-slate-200 backdrop-blur">
          Loading secure workspace...
        </div>
      </div>
    );
  }

  if (!isAuthenticated) {
    return null;
  }

  return (
    <div className="relative min-h-screen overflow-hidden bg-[#08131f]">
      <div className="pointer-events-none absolute -left-24 top-8 h-72 w-72 rounded-full bg-cyan-400/12 blur-3xl" />
      <div className="pointer-events-none absolute right-[-6rem] top-1/4 h-80 w-80 rounded-full bg-amber-300/10 blur-3xl" />
      {children}
    </div>
  );
}
