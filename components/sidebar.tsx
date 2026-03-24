'use client';

import { useAuth } from '@/context/auth-context';
import { useRouter, usePathname } from 'next/navigation';
import { Button } from '@/components/ui/button';
import Link from 'next/link';
import {
  Shield,
  AlertCircle,
  CheckCircle,
  FileText,
  Settings,
  LogOut,
  Menu,
  Clock,
} from 'lucide-react';
import { useState } from 'react';

export function Sidebar() {
  const { user, logout, isAuthenticated } = useAuth();
  const router = useRouter();
  const pathname = usePathname();
  const [isOpen, setIsOpen] = useState(false);

  async function handleLogout() {
    await logout();
    router.push('/login');
  }

  if (!isAuthenticated) return null;

  const menuItems = [
    { href: '/dashboard', label: 'Dashboard', icon: Shield },
    { href: '/incidents', label: 'Incidents', icon: AlertCircle },
    { href: '/compliance', label: 'Compliance', icon: CheckCircle },
    { href: '/vulnerabilities', label: 'Vulnerabilities', icon: AlertCircle },
    { href: '/access-logs', label: 'Access Logs', icon: FileText },
    { href: '/reports', label: 'Reports', icon: FileText },
    { href: '/audit-trail', label: 'Audit Trail', icon: Clock },
    { href: '/settings', label: 'Settings', icon: Settings },
  ];

  return (
    <>
      {/* Mobile menu button */}
      <button
        onClick={() => setIsOpen(!isOpen)}
        className="lg:hidden fixed top-4 left-4 z-50 rounded-xl border border-white/20 bg-[#0d2032]/90 p-2 text-cyan-100 shadow-lg shadow-cyan-900/40 backdrop-blur"
      >
        <Menu size={24} />
      </button>

      {/* Sidebar */}
      <aside
        className={`fixed left-0 top-0 h-screen w-64 overflow-y-auto border-r border-cyan-200/15 bg-[#0b1c2d]/90 shadow-2xl shadow-cyan-950/40 backdrop-blur transition-transform ${
          isOpen ? 'translate-x-0' : '-translate-x-full'
        } lg:translate-x-0 z-40`}
      >
        <div className="relative p-6">
          <div className="pointer-events-none absolute right-[-3rem] top-[-2rem] h-24 w-24 rounded-full bg-cyan-400/25 blur-2xl" />

          <Link href="/dashboard" className="mb-8 flex items-center gap-3 rounded-2xl border border-white/10 bg-white/5 p-3">
            <div className="grid h-10 w-10 place-items-center rounded-xl bg-gradient-to-br from-cyan-300 to-lime-200 text-[#0a1a2a]">
              <Shield className="h-5 w-5" />
            </div>
            <div>
              <span className="block text-lg font-black tracking-wide text-white">SecureStack</span>
              <span className="text-xs uppercase tracking-[0.18em] text-cyan-200">Control Center</span>
            </div>
          </Link>

          <p className="mb-2 px-2 text-[11px] font-semibold uppercase tracking-[0.18em] text-slate-400">
            Workspace
          </p>
          <nav className="space-y-2">
            {menuItems.map((item) => {
              const Icon = item.icon;
              const isActive = pathname === item.href;
              return (
                <Link
                  key={item.href}
                  href={item.href}
                  className={`group flex items-center gap-3 rounded-xl px-4 py-2.5 transition ${
                    isActive
                      ? 'border border-cyan-200/30 bg-gradient-to-r from-cyan-400/25 to-lime-300/10 text-white'
                      : 'text-slate-300 hover:bg-white/7 hover:text-white'
                  }`}
                  onClick={() => setIsOpen(false)}
                >
                  <Icon size={18} className={`${isActive ? 'text-cyan-200' : 'text-slate-400 group-hover:text-cyan-200'}`} />
                  <span className="text-sm font-medium">{item.label}</span>
                </Link>
              );
            })}
          </nav>

          <div className="mt-8 rounded-2xl border border-white/10 bg-white/5 p-4">
            <p className="mb-4 text-sm text-slate-400">
              Logged in as<br />
              <span className="font-semibold text-white break-all">{user?.email}</span>
            </p>
            <Button
              onClick={handleLogout}
              variant="outline"
              className="w-full border-white/20 bg-transparent text-slate-100 hover:bg-red-500/20 hover:text-red-100"
            >
              <LogOut size={16} className="mr-2" />
              Sign Out
            </Button>
          </div>
        </div>
      </aside>

      {/* Mobile overlay */}
      {isOpen && (
        <div
          className="fixed inset-0 z-30 bg-black/60 backdrop-blur-[1px] lg:hidden"
          onClick={() => setIsOpen(false)}
        />
      )}
    </>
  );
}
