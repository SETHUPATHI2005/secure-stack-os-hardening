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
        className="lg:hidden fixed top-4 left-4 z-50 p-2 bg-slate-800 text-white rounded"
      >
        <Menu size={24} />
      </button>

      {/* Sidebar */}
      <aside
        className={`fixed left-0 top-0 h-screen bg-slate-900 border-r border-slate-800 w-64 overflow-y-auto transition-transform ${
          isOpen ? 'translate-x-0' : '-translate-x-full'
        } lg:translate-x-0 z-40`}
      >
        <div className="p-6">
          <Link href="/dashboard" className="flex items-center gap-2 mb-8">
            <Shield className="w-8 h-8 text-blue-500" />
            <span className="text-xl font-bold text-white">SecureStack</span>
          </Link>

          <nav className="space-y-2">
            {menuItems.map((item) => {
              const Icon = item.icon;
              const isActive = pathname === item.href;
              return (
                <Link
                  key={item.href}
                  href={item.href}
                  className={`flex items-center gap-3 px-4 py-2 rounded transition ${
                    isActive
                      ? 'bg-blue-600 text-white'
                      : 'text-slate-300 hover:bg-slate-800'
                  }`}
                  onClick={() => setIsOpen(false)}
                >
                  <Icon size={20} />
                  <span>{item.label}</span>
                </Link>
              );
            })}
          </nav>

          <div className="mt-8 pt-8 border-t border-slate-700">
            <p className="text-sm text-slate-400 mb-4">
              Logged in as<br />
              <span className="text-white font-semibold">{user?.email}</span>
            </p>
            <Button
              onClick={handleLogout}
              variant="outline"
              className="w-full"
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
          className="fixed inset-0 bg-black/50 lg:hidden z-30"
          onClick={() => setIsOpen(false)}
        />
      )}
    </>
  );
}
