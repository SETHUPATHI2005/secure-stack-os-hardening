'use client';

import { Sidebar } from '@/components/sidebar';
import { ProtectedLayout } from '@/components/protected-layout';
import { Card } from '@/components/ui/card';
import { useEffect, useState } from 'react';
import { Clock, AlertCircle } from 'lucide-react';

interface AuditEntry {
  id: string;
  user_id: string;
  action: string;
  entity_type: string;
  entity_id: string;
  changes: Record<string, any>;
  timestamp: string;
  ip_address?: string;
}

export default function AuditTrailPage() {
  const [entries, setEntries] = useState<AuditEntry[]>([]);
  const [loading, setLoading] = useState(true);
  const [error, setError] = useState<string | null>(null);

  useEffect(() => {
    async function fetchAuditTrail() {
      try {
        let response = await fetch('/api/audit-trail', {
          credentials: 'include',
        });

        if (response.status === 401) {
          const refreshResponse = await fetch('/api/auth/refresh', {
            method: 'POST',
            credentials: 'include',
          });

          if (refreshResponse.ok) {
            response = await fetch('/api/audit-trail', {
              credentials: 'include',
            });
          }
        }

        const data = await response.json();

        if (!response.ok) {
          throw new Error(data?.error || 'Failed to fetch audit trail');
        }

        setEntries(data.entries || []);
      } catch (err) {
        setError(err instanceof Error ? err.message : 'An error occurred');
      } finally {
        setLoading(false);
      }
    }

    fetchAuditTrail();
  }, []);

  const getActionColor = (action: string) => {
    switch (action.toLowerCase()) {
      case 'create':
        return 'text-green-400';
      case 'update':
        return 'text-blue-400';
      case 'delete':
        return 'text-red-400';
      case 'login':
        return 'text-blue-400';
      case 'logout':
        return 'text-yellow-400';
      default:
        return 'text-slate-300';
    }
  };

  return (
    <ProtectedLayout>
      <div className="flex h-screen bg-slate-950">
        <Sidebar />

        <main className="flex-1 overflow-auto ml-0 lg:ml-64">
          <div className="p-6 lg:p-8">
            <div className="flex items-center gap-3 mb-8">
              <Clock className="w-8 h-8 text-blue-500" />
              <h1 className="text-4xl font-bold text-white">Audit Trail</h1>
            </div>

            {error && (
              <Card className="bg-red-900/20 border-red-800 p-4 mb-6">
                <div className="flex items-center gap-3">
                  <AlertCircle className="w-5 h-5 text-red-400" />
                  <p className="text-red-300">{error}</p>
                </div>
              </Card>
            )}

            {loading ? (
              <div className="flex items-center justify-center py-12">
                <p className="text-slate-400">Loading audit trail...</p>
              </div>
            ) : entries.length === 0 ? (
              <Card className="bg-slate-800 border-slate-700 p-8 text-center">
                <p className="text-slate-400">No audit entries found</p>
              </Card>
            ) : (
              <div className="space-y-3">
                {entries.map((entry) => (
                  <Card
                    key={entry.id}
                    className="bg-slate-800 border-slate-700 p-4"
                  >
                    <div className="flex flex-col lg:flex-row lg:items-center lg:justify-between gap-4">
                      <div className="flex-1">
                        <div className="flex items-center gap-3 mb-2">
                          <span
                            className={`font-semibold ${getActionColor(
                              entry.action
                            )}`}
                          >
                            {entry.action.toUpperCase()}
                          </span>
                          <span className="text-slate-400">
                            {entry.entity_type}
                          </span>
                          {entry.entity_id && (
                            <span className="text-xs text-slate-500 bg-slate-900 px-2 py-1 rounded">
                              ID: {entry.entity_id}
                            </span>
                          )}
                        </div>
                        <p className="text-sm text-slate-400">
                          User: <span className="text-slate-300">{entry.user_id}</span>
                        </p>
                        {entry.ip_address && (
                          <p className="text-sm text-slate-400 mt-1">
                            IP: <span className="text-slate-300">{entry.ip_address}</span>
                          </p>
                        )}
                      </div>
                      <div className="text-right">
                        <p className="text-sm text-slate-400">
                          {new Date(entry.timestamp).toLocaleDateString()}
                        </p>
                        <p className="text-xs text-slate-500">
                          {new Date(entry.timestamp).toLocaleTimeString()}
                        </p>
                      </div>
                    </div>

                    {Object.keys(entry.changes).length > 0 && (
                      <div className="mt-3 pt-3 border-t border-slate-700">
                        <p className="text-xs text-slate-400 mb-2">Changes:</p>
                        <pre className="text-xs text-slate-300 bg-slate-900 p-2 rounded overflow-x-auto">
                          {JSON.stringify(entry.changes, null, 2)}
                        </pre>
                      </div>
                    )}
                  </Card>
                ))}
              </div>
            )}
          </div>
        </main>
      </div>
    </ProtectedLayout>
  );
}
