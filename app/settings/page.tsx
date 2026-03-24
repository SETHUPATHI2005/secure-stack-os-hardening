'use client';

import { Sidebar } from '@/components/sidebar';
import { ProtectedLayout } from '@/components/protected-layout';
import { Card } from '@/components/ui/card';
import { Button } from '@/components/ui/button';
import { useAuth } from '@/context/auth-context';
import { useRouter } from 'next/navigation';
import { useState } from 'react';
import { LogOut } from 'lucide-react';

export default function SettingsPage() {
  const { user, logout } = useAuth();
  const router = useRouter();
  const [showPasswordForm, setShowPasswordForm] = useState(false);

  async function handleLogout() {
    await logout();
    router.push('/login');
  }

  return (
    <ProtectedLayout>
      <div className="flex h-screen bg-slate-950">
        <Sidebar />
        
        <main className="flex-1 overflow-auto ml-0 lg:ml-64">
          <div className="p-6 lg:p-8 max-w-4xl">
            <h1 className="text-4xl font-bold text-white mb-8">Settings</h1>

            {/* Account Settings */}
            <Card className="bg-slate-800 border-slate-700 p-6 mb-6">
              <h2 className="text-xl font-semibold text-white mb-4">
                Account Information
              </h2>
              <div className="space-y-4">
                <div>
                  <label className="block text-sm font-medium text-slate-400 mb-2">
                    Email Address
                  </label>
                  <div className="bg-slate-700 px-4 py-3 rounded text-white">
                    {user?.email}
                  </div>
                </div>
                <div>
                  <label className="block text-sm font-medium text-slate-400 mb-2">
                    Full Name
                  </label>
                  <div className="bg-slate-700 px-4 py-3 rounded text-white">
                    {user?.name || 'N/A'}
                  </div>
                </div>
              </div>
            </Card>

            {/* Security Settings */}
            <Card className="bg-slate-800 border-slate-700 p-6 mb-6">
              <h2 className="text-xl font-semibold text-white mb-4">
                Security
              </h2>
              <div className="space-y-4">
                <div>
                  <p className="text-slate-300 text-sm mb-4">
                    Manage your password and security preferences
                  </p>
                  <Button
                    className="bg-gray-600 hover:bg-gray-700"
                    disabled
                  >
                    Change Password
                  </Button>
                </div>
                <div className="pt-4 border-t border-slate-700">
                  <p className="text-slate-300 text-sm mb-4">
                    Two-factor authentication is not yet available
                  </p>
                  <Button
                    className="bg-gray-600 hover:bg-gray-700"
                    disabled
                  >
                    Enable 2FA
                  </Button>
                </div>
              </div>
            </Card>

            {/* Notification Settings */}
            <Card className="bg-slate-800 border-slate-700 p-6 mb-6">
              <h2 className="text-xl font-semibold text-white mb-4">
                Notifications
              </h2>
              <div className="space-y-4">
                <label className="flex items-center cursor-pointer">
                  <input
                    type="checkbox"
                    defaultChecked
                    className="rounded border-slate-600"
                  />
                  <span className="ml-3 text-slate-300">
                    Email notifications for critical incidents
                  </span>
                </label>
                <label className="flex items-center cursor-pointer">
                  <input
                    type="checkbox"
                    defaultChecked
                    className="rounded border-slate-600"
                  />
                  <span className="ml-3 text-slate-300">
                    Weekly security summary
                  </span>
                </label>
                <label className="flex items-center cursor-pointer">
                  <input
                    type="checkbox"
                    className="rounded border-slate-600"
                  />
                  <span className="ml-3 text-slate-300">
                    Compliance alerts
                  </span>
                </label>
              </div>
            </Card>

            {/* Session Management */}
            <Card className="bg-slate-800 border-slate-700 p-6 mb-6">
              <h2 className="text-xl font-semibold text-white mb-4">
                Session
              </h2>
              <p className="text-slate-300 text-sm mb-4">
                You are currently logged in. Click below to sign out of your account.
              </p>
              <Button
                onClick={handleLogout}
                className="bg-red-600 hover:bg-red-700 w-full"
              >
                <LogOut size={16} className="mr-2" />
                Sign Out
              </Button>
            </Card>

            {/* About */}
            <Card className="bg-slate-800 border-slate-700 p-6">
              <h2 className="text-xl font-semibold text-white mb-4">
                About SecureStack
              </h2>
              <div className="space-y-2 text-slate-400 text-sm">
                <p>
                  <strong>Version:</strong> 1.0.0
                </p>
                <p>
                  <strong>Platform:</strong> Cloud-based Security Management
                </p>
                <p>
                  <strong>Last Updated:</strong> {new Date().toLocaleDateString()}
                </p>
              </div>
            </Card>
          </div>
        </main>
      </div>
    </ProtectedLayout>
  );
}
