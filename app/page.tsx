'use client';

import { useAuth } from '@/context/auth-context';
import { useRouter } from 'next/navigation';
import {
  ArrowRight,
  CheckCircle2,
  FileText,
  Radar,
  Shield,
  Sparkles,
  TriangleAlert,
} from 'lucide-react';

export default function Home() {
  const router = useRouter();
  const { isAuthenticated, loading } = useAuth();

  const primaryCtaLabel = isAuthenticated ? 'Open Dashboard' : 'Start Free Secure Stack';
  const primaryCtaAction = () => {
    if (isAuthenticated) {
      router.push('/dashboard');
      return;
    }
    router.push('/register');
  };

  const secondaryCtaAction = () => {
    if (isAuthenticated) {
      router.push('/reports');
      return;
    }
    router.push('/login');
  };

  return (
    <main className="relative min-h-screen overflow-hidden bg-[#08131f] text-white">
      <div className="pointer-events-none absolute -left-24 top-12 h-72 w-72 rounded-full bg-cyan-500/25 blur-3xl [animation:floatY_9s_ease-in-out_infinite]" />
      <div className="pointer-events-none absolute right-[-6rem] top-44 h-80 w-80 rounded-full bg-amber-400/20 blur-3xl [animation:floatY_11s_ease-in-out_infinite]" />
      <div className="pointer-events-none absolute bottom-[-8rem] left-1/3 h-80 w-80 rounded-full bg-lime-400/20 blur-3xl [animation:floatY_13s_ease-in-out_infinite]" />

      <section className="relative mx-auto max-w-7xl px-6 pb-14 pt-8 md:px-10 md:pt-12">
        <nav className="mb-16 flex items-center justify-between rounded-2xl border border-white/10 bg-white/5 px-4 py-3 backdrop-blur md:px-6">
          <div className="flex items-center gap-2">
            <div className="grid h-9 w-9 place-items-center rounded-xl bg-cyan-400 text-[#08131f]">
              <Shield className="h-5 w-5" />
            </div>
            <div>
              <p className="text-sm font-bold tracking-widest text-cyan-200">SECURESTACK</p>
              <p className="text-xs text-slate-300">Operations Hardening Hub</p>
            </div>
          </div>

          <div className="hidden items-center gap-2 md:flex">
            <button
              onClick={() => router.push('/login')}
              className="rounded-lg border border-white/15 px-4 py-2 text-sm font-medium text-slate-100 transition hover:border-cyan-300 hover:bg-cyan-400/15"
              type="button"
            >
              Sign In
            </button>
            <button
              onClick={() => router.push('/register')}
              className="rounded-lg bg-amber-300 px-4 py-2 text-sm font-semibold text-[#1a2533] transition hover:bg-amber-200"
              type="button"
            >
              Create Account
            </button>
          </div>
        </nav>

        <div className="grid items-center gap-10 lg:grid-cols-[1.12fr_.88fr]">
          <div>
            <p className="mb-4 inline-flex items-center gap-2 rounded-full border border-cyan-300/35 bg-cyan-300/10 px-4 py-1 text-xs font-semibold uppercase tracking-[0.16em] text-cyan-100">
              <Sparkles className="h-3.5 w-3.5" />
              Built For Security Teams
            </p>

            <h1 className="max-w-3xl text-balance text-4xl font-black leading-tight text-white md:text-6xl">
              Make Your Security Program
              <span className="block bg-gradient-to-r from-cyan-300 via-white to-amber-200 bg-clip-text text-transparent">
                Auditable, Actionable, And Fast
              </span>
            </h1>

            <p className="mt-6 max-w-2xl text-pretty text-lg leading-relaxed text-slate-200/90">
              SecureStack turns incidents, vulnerabilities, access logs, and compliance into one operational command center.
              Stop context switching and respond with confidence.
            </p>

            <div className="mt-8 flex flex-wrap gap-3">
              <button
                onClick={primaryCtaAction}
                type="button"
                className="inline-flex items-center gap-2 rounded-xl bg-cyan-400 px-6 py-3 text-sm font-bold text-[#071523] transition hover:bg-cyan-300"
                disabled={loading}
              >
                {primaryCtaLabel}
                <ArrowRight className="h-4 w-4" />
              </button>

              <button
                onClick={secondaryCtaAction}
                type="button"
                className="inline-flex items-center gap-2 rounded-xl border border-white/20 bg-white/5 px-6 py-3 text-sm font-semibold text-slate-100 transition hover:border-amber-200 hover:bg-amber-100/10"
                disabled={loading}
              >
                {isAuthenticated ? 'View Reports' : 'Sign In'}
              </button>
            </div>

            <div className="mt-8 grid gap-3 text-sm text-slate-100 sm:grid-cols-3">
              <div className="rounded-xl border border-white/10 bg-white/5 p-3">
                <p className="text-2xl font-black text-cyan-200">99.9%</p>
                <p className="text-slate-300">Operational uptime</p>
              </div>
              <div className="rounded-xl border border-white/10 bg-white/5 p-3">
                <p className="text-2xl font-black text-amber-200">4x</p>
                <p className="text-slate-300">Faster incident triage</p>
              </div>
              <div className="rounded-xl border border-white/10 bg-white/5 p-3">
                <p className="text-2xl font-black text-lime-200">24/7</p>
                <p className="text-slate-300">Compliance visibility</p>
              </div>
            </div>
          </div>

          <div className="relative rounded-3xl border border-white/15 bg-[#0e2234]/85 p-5 shadow-2xl shadow-cyan-900/40 backdrop-blur">
            <div className="mb-4 flex items-center justify-between">
              <p className="text-sm font-semibold tracking-wide text-cyan-100">Security Pulse</p>
              <span className="rounded-full border border-lime-300/40 bg-lime-300/15 px-2 py-1 text-xs font-semibold text-lime-100">
                Live
              </span>
            </div>

            <div className="space-y-3">
              <div className="rounded-2xl border border-white/10 bg-[#132b42] p-4">
                <div className="mb-2 flex items-center gap-2 text-amber-200">
                  <TriangleAlert className="h-4 w-4" />
                  <p className="text-xs font-semibold uppercase tracking-wider">Critical Incident</p>
                </div>
                <p className="text-sm text-slate-100">Suspicious SSH burst detected on hardened node cluster.</p>
              </div>

              <div className="grid grid-cols-2 gap-3">
                <div className="rounded-2xl border border-white/10 bg-[#132b42] p-4">
                  <div className="mb-1 flex items-center gap-2 text-cyan-200">
                    <Radar className="h-4 w-4" />
                    <p className="text-xs font-semibold uppercase tracking-wider">Threat Feed</p>
                  </div>
                  <p className="text-2xl font-black">38</p>
                  <p className="text-xs text-slate-300">New indicators today</p>
                </div>
                <div className="rounded-2xl border border-white/10 bg-[#132b42] p-4">
                  <div className="mb-1 flex items-center gap-2 text-lime-200">
                    <CheckCircle2 className="h-4 w-4" />
                    <p className="text-xs font-semibold uppercase tracking-wider">Controls</p>
                  </div>
                  <p className="text-2xl font-black">92%</p>
                  <p className="text-xs text-slate-300">Coverage complete</p>
                </div>
              </div>

              <div className="rounded-2xl border border-white/10 bg-[#132b42] p-4">
                <div className="mb-2 flex items-center gap-2 text-cyan-200">
                  <FileText className="h-4 w-4" />
                  <p className="text-xs font-semibold uppercase tracking-wider">Audit Ready</p>
                </div>
                <p className="text-sm text-slate-100">Generate board-ready and auditor-ready reports in one click.</p>
              </div>
            </div>
          </div>
        </div>
      </section>

      <section className="mx-auto max-w-7xl px-6 pb-12 md:px-10">
        <div className="grid gap-4 md:grid-cols-3">
          {[
            {
              title: 'Unified Operations',
              text: 'Track incidents, vulnerabilities, and compliance from one surface.',
            },
            {
              title: 'Evidence Included',
              text: 'Upload documents and proof artifacts directly into your workflow.',
            },
            {
              title: 'Executive Clarity',
              text: 'Convert technical risk into summaries leadership can use immediately.',
            },
          ].map((item) => (
            <article
              key={item.title}
              className="rounded-2xl border border-white/10 bg-white/5 p-5 transition hover:-translate-y-1 hover:border-cyan-300/50"
            >
              <h3 className="mb-2 text-lg font-bold text-white">{item.title}</h3>
              <p className="text-sm leading-relaxed text-slate-200">{item.text}</p>
            </article>
          ))}
        </div>
      </section>

      <section className="mx-auto max-w-7xl px-6 pb-20 md:px-10">
        <div className="rounded-3xl border border-amber-200/25 bg-gradient-to-r from-[#14293d] via-[#173753] to-[#143149] px-6 py-8 md:px-10">
          <div className="flex flex-col items-start justify-between gap-6 md:flex-row md:items-center">
            <div>
              <p className="text-sm font-semibold uppercase tracking-[0.16em] text-amber-200">Launch In Minutes</p>
              <h2 className="mt-2 text-3xl font-black text-white md:text-4xl">Start Securing Your Stack Today</h2>
              <p className="mt-2 max-w-2xl text-slate-200">
                Go from scattered logs to a dependable security operations rhythm.
              </p>
            </div>
            <button
              onClick={primaryCtaAction}
              type="button"
              className="rounded-xl bg-amber-300 px-6 py-3 text-sm font-bold text-[#1a2533] transition hover:bg-amber-200"
              disabled={loading}
            >
              {primaryCtaLabel}
            </button>
          </div>
        </div>
      </section>

      <style jsx>{`
        @keyframes floatY {
          0%,
          100% {
            transform: translateY(0);
          }
          50% {
            transform: translateY(-18px);
          }
        }
      `}</style>
    </main>
  );
}
