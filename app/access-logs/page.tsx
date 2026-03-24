'use client';

import { Sidebar } from '@/components/sidebar';
import { ProtectedLayout } from '@/components/protected-layout';
import { Card } from '@/components/ui/card';
import { useEffect, useState } from 'react';

interface AccessLog {
  id: string;
  action: string;
  resource: string;
  status: 'success' | 'failure';
  details: string;
  created_at: string;
}

export default function AccessLogsPage() {
  const [logs, setLogs] = useState<AccessLog[]>([]);
  const [loading, setLoading] = useState(true);

  useEffect(() => {
    fetchAccessLogs();
  }, []);

  async function fetchAccessLogs() {
    try {
      const response = await fetch('/api/access-logs');
      const data = await response.json();
      // Ensure we have an array (handle error responses)
      setLogs(Array.isArray(data) ? data : []);
    } catch (error) {
      console.error('Failed to fetch access logs:', error);
    } finally {
      setLoading(false);
    }
  }

  return (
    <ProtectedLayout>
      <div className="flex h-screen bg-slate-950">
        <Sidebar />
        
        <main className="flex-1 overflow-auto ml-0 lg:ml-64">
          <div className="p-6 lg:p-8">
            <h1 className="text-4xl font-bold text-white mb-8">Access Logs</h1>

            {/* Access Logs Table */}
            <Card className="bg-slate-800 border-slate-700 overflow-hidden">
              <div className="overflow-x-auto">
                <table className="w-full text-sm">
                  <thead className="bg-slate-700 border-b border-slate-600">
                    <tr>
                      <th className="px-6 py-3 text-left font-semibold text-slate-300">
                        Action
                      </th>
                      <th className="px-6 py-3 text-left font-semibold text-slate-300">
                        Resource
                      </th>
                      <th className="px-6 py-3 text-left font-semibold text-slate-300">
                        Status
                      </th>
                      <th className="px-6 py-3 text-left font-semibold text-slate-300">
                        Details
                      </th>
                      <th className="px-6 py-3 text-left font-semibold text-slate-300">
                        Time
                      </th>
                    </tr>
                  </thead>
                  <tbody className="divide-y divide-slate-700">
                    {logs.length === 0 ? (
                      <tr>
                        <td colSpan={5} className="px-6 py-6 text-center text-slate-400">
                          No access logs found
                        </td>
                      </tr>
                    ) : (
                      logs.map((log) => (
                        <tr
                          key={log.id}
                          className="hover:bg-slate-700/50 transition"
                        >
                          <td className="px-6 py-4 text-white font-medium">
                            {log.action}
                          </td>
                          <td className="px-6 py-4 text-slate-300">
                            {log.resource}
                          </td>
                          <td className="px-6 py-4">
                            <span
                              className={`px-2 py-1 rounded text-xs font-semibold ${
                                log.status === 'success'
                                  ? 'bg-green-900 text-green-200'
                                  : 'bg-red-900 text-red-200'
                              }`}
                            >
                              {log.status}
                            </span>
                          </td>
                          <td className="px-6 py-4 text-slate-400 text-xs">
                            {log.details || 'N/A'}
                          </td>
                          <td className="px-6 py-4 text-slate-400 text-xs">
                            {new Date(log.created_at).toLocaleString()}
                          </td>
                        </tr>
                      ))
                    )}
                  </tbody>
                </table>
              </div>
            </Card>
          </div>
        </main>
      </div>
    </ProtectedLayout>
  );
}
