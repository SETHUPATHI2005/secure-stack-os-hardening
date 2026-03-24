'use client';

import { Sidebar } from '@/components/sidebar';
import { ProtectedLayout } from '@/components/protected-layout';
import { Card } from '@/components/ui/card';
import { Button } from '@/components/ui/button';
import { Input } from '@/components/ui/input';
import { useAuth } from '@/context/auth-context';
import { useRouter } from 'next/navigation';
import { useEffect, useState } from 'react';
import { Bell, Loader, LogOut, Save, Shield, UserCog } from 'lucide-react';

interface ProfileData {
  email: string;
  fullName: string;
  company: string;
  role: string;
  createdAt: string;
}

interface NotificationPrefs {
  criticalIncidents: boolean;
  weeklySummary: boolean;
  complianceAlerts: boolean;
}

const NOTIFICATION_PREFS_KEY = 'securestack.notificationPrefs';

export default function SettingsPage() {
  const { user, logout } = useAuth();
  const router = useRouter();
  const [profile, setProfile] = useState<ProfileData>({
    email: user?.email || '',
    fullName: user?.name || '',
    company: '',
    role: 'user',
    createdAt: '',
  });
  const [notificationPrefs, setNotificationPrefs] = useState<NotificationPrefs>({
    criticalIncidents: true,
    weeklySummary: true,
    complianceAlerts: false,
  });
  const [loadingProfile, setLoadingProfile] = useState(true);
  const [savingProfile, setSavingProfile] = useState(false);
  const [refreshingSession, setRefreshingSession] = useState(false);
  const [message, setMessage] = useState<string | null>(null);

  useEffect(() => {
    loadSettings();
    loadNotificationPrefs();
  }, []);

  async function loadSettings() {
    try {
      const response = await fetch('/api/settings', {
        credentials: 'include',
      });

      const data = await response.json();

      if (!response.ok) {
        setMessage(data?.error || 'Failed to load settings');
        return;
      }

      if (data?.profile) {
        setProfile(data.profile);
      }
    } catch {
      setMessage('Failed to load settings');
    } finally {
      setLoadingProfile(false);
    }
  }

  function loadNotificationPrefs() {
    try {
      const rawPrefs = localStorage.getItem(NOTIFICATION_PREFS_KEY);
      if (!rawPrefs) return;

      const parsed = JSON.parse(rawPrefs) as Partial<NotificationPrefs>;
      setNotificationPrefs((prev) => ({ ...prev, ...parsed }));
    } catch {
      // Ignore malformed local preferences.
    }
  }

  function updateNotificationPref(key: keyof NotificationPrefs, value: boolean) {
    const next = { ...notificationPrefs, [key]: value };
    setNotificationPrefs(next);
    localStorage.setItem(NOTIFICATION_PREFS_KEY, JSON.stringify(next));
    setMessage('Notification preferences saved');
  }

  async function handleSaveProfile(e: React.FormEvent) {
    e.preventDefault();
    setSavingProfile(true);
    setMessage(null);

    try {
      const response = await fetch('/api/settings', {
        method: 'PUT',
        credentials: 'include',
        headers: { 'Content-Type': 'application/json' },
        body: JSON.stringify({
          fullName: profile.fullName,
          company: profile.company,
        }),
      });

      const data = await response.json();

      if (!response.ok) {
        setMessage(data?.error || 'Failed to save profile');
        return;
      }

      setProfile(data.profile);
      setMessage('Profile updated successfully');
    } catch {
      setMessage('Failed to save profile');
    } finally {
      setSavingProfile(false);
    }
  }

  async function handleRefreshSession() {
    setRefreshingSession(true);
    setMessage(null);

    try {
      const response = await fetch('/api/auth/refresh', {
        method: 'POST',
        credentials: 'include',
      });

      if (!response.ok) {
        setMessage('Failed to refresh session');
        return;
      }

      setMessage('Session refreshed successfully');
    } catch {
      setMessage('Failed to refresh session');
    } finally {
      setRefreshingSession(false);
    }
  }

  async function handleLogout() {
    await logout();
    router.push('/login');
  }

  return (
    <ProtectedLayout>
      <div className="flex h-screen bg-slate-950">
        <Sidebar />
        
        <main className="flex-1 overflow-auto ml-0 lg:ml-64">
          <div className="mx-auto max-w-4xl p-6 lg:p-8">
            <h1 className="text-4xl font-bold text-white mb-8">Settings</h1>

            {message && (
              <Card className="bg-blue-900/20 border-blue-800 p-4 mb-6">
                <p className="text-blue-200 text-sm">{message}</p>
              </Card>
            )}

            {/* Account Settings */}
            <Card className="bg-slate-800 border-slate-700 p-6 mb-6">
              <div className="flex items-center gap-3 mb-4">
                <UserCog className="w-5 h-5 text-blue-400" />
                <h2 className="text-xl font-semibold text-white">
                  Account Information
                </h2>
              </div>

              {loadingProfile ? (
                <div className="flex items-center gap-2 text-slate-300">
                  <Loader className="w-4 h-4 animate-spin" />
                  Loading profile...
                </div>
              ) : (
                <form className="space-y-4" onSubmit={handleSaveProfile}>
                  <div>
                    <label className="block text-sm font-medium text-slate-400 mb-2">
                      Email Address
                    </label>
                    <Input
                      value={profile.email}
                      disabled
                      className="bg-slate-700 border-slate-600 text-slate-300"
                    />
                  </div>

                  <div>
                    <label className="block text-sm font-medium text-slate-400 mb-2">
                      Full Name
                    </label>
                    <Input
                      value={profile.fullName}
                      onChange={(e) =>
                        setProfile((prev) => ({ ...prev, fullName: e.target.value }))
                      }
                      className="bg-slate-700 border-slate-600 text-white"
                      placeholder="Enter your full name"
                    />
                  </div>

                  <div>
                    <label className="block text-sm font-medium text-slate-400 mb-2">
                      Company
                    </label>
                    <Input
                      value={profile.company}
                      onChange={(e) =>
                        setProfile((prev) => ({ ...prev, company: e.target.value }))
                      }
                      className="bg-slate-700 border-slate-600 text-white"
                      placeholder="Enter your company"
                    />
                  </div>

                  <div className="grid grid-cols-1 md:grid-cols-2 gap-4 text-sm">
                    <div className="bg-slate-700 rounded px-3 py-2">
                      <span className="text-slate-400">Role:</span>{' '}
                      <span className="text-slate-200 capitalize">{profile.role}</span>
                    </div>
                    <div className="bg-slate-700 rounded px-3 py-2">
                      <span className="text-slate-400">Member Since:</span>{' '}
                      <span className="text-slate-200">
                        {profile.createdAt
                          ? new Date(profile.createdAt).toLocaleDateString()
                          : 'N/A'}
                      </span>
                    </div>
                  </div>

                  <Button
                    type="submit"
                    className="bg-blue-600 hover:bg-blue-700"
                    disabled={savingProfile}
                  >
                    {savingProfile ? (
                      <>
                        <Loader size={16} className="mr-2 animate-spin" />
                        Saving...
                      </>
                    ) : (
                      <>
                        <Save size={16} className="mr-2" />
                        Save Profile
                      </>
                    )}
                  </Button>
                </form>
              )}
            </Card>

            {/* Security Settings */}
            <Card className="bg-slate-800 border-slate-700 p-6 mb-6">
              <div className="flex items-center gap-3 mb-4">
                <Shield className="w-5 h-5 text-green-400" />
                <h2 className="text-xl font-semibold text-white">
                  Security
                </h2>
              </div>
              <div className="space-y-4">
                <p className="text-slate-300 text-sm">
                  Refresh your session token and review account security status.
                </p>
                <Button
                  onClick={handleRefreshSession}
                  className="bg-emerald-600 hover:bg-emerald-700"
                  disabled={refreshingSession}
                >
                  {refreshingSession ? (
                    <>
                      <Loader size={16} className="mr-2 animate-spin" />
                      Refreshing...
                    </>
                  ) : (
                    'Refresh Session'
                  )}
                </Button>
                <div className="pt-4 border-t border-slate-700">
                  <p className="text-slate-300 text-sm mb-2">
                    Password reset and two-factor authentication will be available in a future release.
                  </p>
                  <Button
                    className="bg-gray-600 hover:bg-gray-700"
                    disabled
                  >
                    Change Password (Coming Soon)
                  </Button>
                </div>
              </div>
            </Card>

            {/* Notification Settings */}
            <Card className="bg-slate-800 border-slate-700 p-6 mb-6">
              <div className="flex items-center gap-3 mb-4">
                <Bell className="w-5 h-5 text-yellow-400" />
                <h2 className="text-xl font-semibold text-white">
                  Notifications
                </h2>
              </div>
              <div className="space-y-4">
                <label className="flex items-center cursor-pointer">
                  <input
                    type="checkbox"
                    checked={notificationPrefs.criticalIncidents}
                    onChange={(e) =>
                      updateNotificationPref('criticalIncidents', e.target.checked)
                    }
                    className="rounded border-slate-600"
                  />
                  <span className="ml-3 text-slate-300">
                    Email notifications for critical incidents
                  </span>
                </label>
                <label className="flex items-center cursor-pointer">
                  <input
                    type="checkbox"
                    checked={notificationPrefs.weeklySummary}
                    onChange={(e) =>
                      updateNotificationPref('weeklySummary', e.target.checked)
                    }
                    className="rounded border-slate-600"
                  />
                  <span className="ml-3 text-slate-300">
                    Weekly security summary
                  </span>
                </label>
                <label className="flex items-center cursor-pointer">
                  <input
                    type="checkbox"
                    checked={notificationPrefs.complianceAlerts}
                    onChange={(e) =>
                      updateNotificationPref('complianceAlerts', e.target.checked)
                    }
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
