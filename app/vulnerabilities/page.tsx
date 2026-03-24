'use client';

import { Sidebar } from '@/components/sidebar';
import { ProtectedLayout } from '@/components/protected-layout';
import { Card } from '@/components/ui/card';
import { Button } from '@/components/ui/button';
import { Input } from '@/components/ui/input';
import { useEffect, useState } from 'react';
import { Plus, Trash2 } from 'lucide-react';

interface Vulnerability {
  id: string;
  title: string;
  cvss_score: number;
  severity: 'critical' | 'high' | 'medium' | 'low';
  status: 'open' | 'in-progress' | 'resolved';
  created_at: string;
}

export default function VulnerabilitiesPage() {
  const [vulnerabilities, setVulnerabilities] = useState<Vulnerability[]>([]);
  const [loading, setLoading] = useState(true);
  const [showForm, setShowForm] = useState(false);
  const [formData, setFormData] = useState({
    title: '',
    cvss_score: 5,
    severity: 'medium' as const,
  });

  useEffect(() => {
    fetchVulnerabilities();
  }, []);

  async function fetchVulnerabilities() {
    try {
      const response = await fetch('/api/vulnerabilities');
      const data = await response.json();
       // Ensure we have an array (handle error responses)
       setVulnerabilities(Array.isArray(data) ? data : []);
    } catch (error) {
      console.error('Failed to fetch vulnerabilities:', error);
    } finally {
      setLoading(false);
    }
  }

  async function handleSubmit(e: React.FormEvent) {
    e.preventDefault();
    try {
      const response = await fetch('/api/vulnerabilities', {
        method: 'POST',
        headers: { 'Content-Type': 'application/json' },
        credentials: 'include',
        body: JSON.stringify({
          ...formData,
          cvss_score: parseFloat(formData.cvss_score as any),
        }),
      });

      if (response.ok) {
        setFormData({ title: '', cvss_score: 5, severity: 'medium' });
        setShowForm(false);
        await fetchVulnerabilities();
      }
    } catch (error) {
      console.error('Failed to create vulnerability:', error);
    }
  }

  async function handleDelete(id: string) {
    try {
      await fetch(`/api/vulnerabilities/${id}`, {
        method: 'DELETE',
        credentials: 'include',
      });
      await fetchVulnerabilities();
    } catch (error) {
      console.error('Failed to delete vulnerability:', error);
    }
  }

  return (
    <ProtectedLayout>
      <div className="flex h-screen bg-slate-950">
        <Sidebar />
        
        <main className="flex-1 overflow-auto ml-0 lg:ml-64">
          <div className="p-6 lg:p-8">
            <div className="flex justify-between items-center mb-8">
              <h1 className="text-4xl font-bold text-white">Vulnerabilities</h1>
              <Button
                onClick={() => setShowForm(!showForm)}
                className="bg-blue-600 hover:bg-blue-700"
              >
                <Plus size={16} className="mr-2" />
                Add Vulnerability
              </Button>
            </div>

            {/* New Vulnerability Form */}
            {showForm && (
              <Card className="bg-slate-800 border-slate-700 p-6 mb-6">
                <form onSubmit={handleSubmit} className="space-y-4">
                  <div>
                    <label className="block text-sm font-medium text-slate-300 mb-1">
                      Title
                    </label>
                    <Input
                      type="text"
                      value={formData.title}
                      onChange={(e) =>
                        setFormData({ ...formData, title: e.target.value })
                      }
                      placeholder="Vulnerability title"
                      className="bg-slate-700 border-slate-600 text-white"
                      required
                    />
                  </div>
                  <div>
                    <label className="block text-sm font-medium text-slate-300 mb-1">
                      CVSS Score (0-10)
                    </label>
                    <Input
                      type="number"
                      min="0"
                      max="10"
                      step="0.1"
                      value={formData.cvss_score}
                      onChange={(e) =>
                        setFormData({
                          ...formData,
                          cvss_score: parseFloat(e.target.value) || 0,
                        })
                      }
                      className="bg-slate-700 border-slate-600 text-white"
                      required
                    />
                  </div>
                  <div>
                    <label className="block text-sm font-medium text-slate-300 mb-1">
                      Severity
                    </label>
                    <select
                      value={formData.severity}
                      onChange={(e) =>
                        setFormData({
                          ...formData,
                          severity: e.target.value as any,
                        })
                      }
                      className="bg-slate-700 border-slate-600 text-white border rounded px-3 py-2 w-full"
                    >
                      <option value="low">Low</option>
                      <option value="medium">Medium</option>
                      <option value="high">High</option>
                      <option value="critical">Critical</option>
                    </select>
                  </div>
                  <div className="flex gap-2">
                    <Button type="submit" className="bg-blue-600 hover:bg-blue-700">
                      Add Vulnerability
                    </Button>
                    <Button
                      type="button"
                      variant="outline"
                      onClick={() => setShowForm(false)}
                    >
                      Cancel
                    </Button>
                  </div>
                </form>
              </Card>
            )}

            {/* Vulnerabilities List */}
            <Card className="bg-slate-800 border-slate-700">
              <div className="divide-y divide-slate-700">
                {vulnerabilities.length === 0 ? (
                  <div className="p-6 text-slate-400 text-center">
                    No vulnerabilities found
                  </div>
                ) : (
                  vulnerabilities.map((vuln) => (
                    <div
                      key={vuln.id}
                      className="p-6 hover:bg-slate-700/50 transition flex items-start justify-between"
                    >
                      <div className="flex-1">
                        <div className="flex items-center gap-3">
                          <h3 className="font-semibold text-white text-lg">
                            {vuln.title}
                          </h3>
                          <span className="text-xl font-bold text-white">
                            {vuln.cvss_score}
                          </span>
                        </div>
                        <div className="flex gap-3 mt-3 text-xs">
                          <span
                            className={`px-2 py-1 rounded ${
                              vuln.severity === 'critical'
                                ? 'bg-red-900 text-red-200'
                                : vuln.severity === 'high'
                                ? 'bg-orange-900 text-orange-200'
                                : vuln.severity === 'medium'
                                ? 'bg-yellow-900 text-yellow-200'
                                : 'bg-green-900 text-green-200'
                            }`}
                          >
                            {vuln.severity}
                          </span>
                          <span className="bg-slate-700 text-slate-200 px-2 py-1 rounded">
                            {vuln.status}
                          </span>
                        </div>
                      </div>
                      <button
                        onClick={() => handleDelete(vuln.id)}
                        className="text-red-400 hover:text-red-300 ml-4"
                      >
                        <Trash2 size={18} />
                      </button>
                    </div>
                  ))
                )}
              </div>
            </Card>
          </div>
        </main>
      </div>
    </ProtectedLayout>
  );
}
