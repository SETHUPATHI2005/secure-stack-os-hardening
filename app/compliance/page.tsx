'use client';

import { Sidebar } from '@/components/sidebar';
import { ProtectedLayout } from '@/components/protected-layout';
import { Card } from '@/components/ui/card';
import { Button } from '@/components/ui/button';
import { Input } from '@/components/ui/input';
import { useEffect, useState } from 'react';
import { Plus, Trash2 } from 'lucide-react';

interface ComplianceItem {
  id: string;
  framework: string;
  status: 'compliant' | 'non-compliant' | 'in-progress';
  description: string;
  created_at: string;
}

export default function CompliancePage() {
  const [items, setItems] = useState<ComplianceItem[]>([]);
  const [loading, setLoading] = useState(true);
  const [showForm, setShowForm] = useState(false);
  const [formData, setFormData] = useState({
    framework: '',
    status: 'in-progress' as const,
    description: '',
  });

  useEffect(() => {
    fetchCompliance();
  }, []);

  async function fetchCompliance() {
    try {
      const response = await fetch('/api/compliance');
      const data = await response.json();
       // Ensure we have an array (handle error responses)
       setItems(Array.isArray(data) ? data : []);
    } catch (error) {
      console.error('Failed to fetch compliance:', error);
    } finally {
      setLoading(false);
    }
  }

  async function handleSubmit(e: React.FormEvent) {
    e.preventDefault();
    try {
      const response = await fetch('/api/compliance', {
        method: 'POST',
        headers: { 'Content-Type': 'application/json' },
        credentials: 'include',
        body: JSON.stringify(formData),
      });

      if (response.ok) {
        setFormData({ framework: '', status: 'in-progress', description: '' });
        setShowForm(false);
        await fetchCompliance();
      }
    } catch (error) {
      console.error('Failed to create compliance record:', error);
    }
  }

  async function handleDelete(id: string) {
    try {
      await fetch(`/api/compliance/${id}`, {
        method: 'DELETE',
        credentials: 'include',
      });
      await fetchCompliance();
    } catch (error) {
      console.error('Failed to delete compliance record:', error);
    }
  }

  return (
    <ProtectedLayout>
      <div className="flex h-screen bg-slate-950">
        <Sidebar />
        
        <main className="flex-1 overflow-auto ml-0 lg:ml-64">
          <div className="p-6 lg:p-8">
            <div className="flex justify-between items-center mb-8">
              <h1 className="text-4xl font-bold text-white">Compliance</h1>
              <Button
                onClick={() => setShowForm(!showForm)}
                className="bg-blue-600 hover:bg-blue-700"
              >
                <Plus size={16} className="mr-2" />
                Add Framework
              </Button>
            </div>

            {/* New Compliance Form */}
            {showForm && (
              <Card className="bg-slate-800 border-slate-700 p-6 mb-6">
                <form onSubmit={handleSubmit} className="space-y-4">
                  <div>
                    <label className="block text-sm font-medium text-slate-300 mb-1">
                      Framework
                    </label>
                    <Input
                      type="text"
                      value={formData.framework}
                      onChange={(e) =>
                        setFormData({ ...formData, framework: e.target.value })
                      }
                      placeholder="e.g., ISO 27001, SOC 2, GDPR"
                      className="bg-slate-700 border-slate-600 text-white"
                      required
                    />
                  </div>
                  <div>
                    <label className="block text-sm font-medium text-slate-300 mb-1">
                      Status
                    </label>
                    <select
                      value={formData.status}
                      onChange={(e) =>
                        setFormData({
                          ...formData,
                          status: e.target.value as any,
                        })
                      }
                      className="bg-slate-700 border-slate-600 text-white border rounded px-3 py-2 w-full"
                    >
                      <option value="in-progress">In Progress</option>
                      <option value="compliant">Compliant</option>
                      <option value="non-compliant">Non-Compliant</option>
                    </select>
                  </div>
                  <div>
                    <label className="block text-sm font-medium text-slate-300 mb-1">
                      Description
                    </label>
                    <textarea
                      value={formData.description}
                      onChange={(e) =>
                        setFormData({ ...formData, description: e.target.value })
                      }
                      placeholder="Compliance details"
                      className="bg-slate-700 border-slate-600 text-white border rounded px-3 py-2 w-full"
                      rows={3}
                    />
                  </div>
                  <div className="flex gap-2">
                    <Button type="submit" className="bg-blue-600 hover:bg-blue-700">
                      Add Framework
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

            {/* Compliance List */}
            <Card className="bg-slate-800 border-slate-700">
              <div className="divide-y divide-slate-700">
                {items.length === 0 ? (
                  <div className="p-6 text-slate-400 text-center">
                    No compliance frameworks tracked
                  </div>
                ) : (
                  items.map((item) => (
                    <div
                      key={item.id}
                      className="p-6 hover:bg-slate-700/50 transition flex items-start justify-between"
                    >
                      <div className="flex-1">
                        <h3 className="font-semibold text-white text-lg">
                          {item.framework}
                        </h3>
                        <p className="text-slate-400 text-sm mt-1">
                          {item.description}
                        </p>
                        <span
                          className={`inline-block mt-3 px-3 py-1 rounded text-xs font-semibold ${
                            item.status === 'compliant'
                              ? 'bg-green-900 text-green-200'
                              : item.status === 'non-compliant'
                              ? 'bg-red-900 text-red-200'
                              : 'bg-yellow-900 text-yellow-200'
                          }`}
                        >
                          {item.status}
                        </span>
                      </div>
                      <button
                        onClick={() => handleDelete(item.id)}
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
