'use client';

import { Sidebar } from '@/components/sidebar';
import { ProtectedLayout } from '@/components/protected-layout';
import { Card } from '@/components/ui/card';
import { useEffect, useState } from 'react';
import { AlertCircle, CheckCircle, TrendingUp, Shield } from 'lucide-react';

interface DashboardStats {
  openIncidents: number;
  criticalVulnerabilities: number;
  complianceFrameworks: number;
  recentIncidents: any[];
}

export default function DashboardPage() {
  const [stats, setStats] = useState<DashboardStats>({
    openIncidents: 0,
    criticalVulnerabilities: 0,
    complianceFrameworks: 0,
    recentIncidents: [],
  });
  const [loading, setLoading] = useState(true);

  useEffect(() => {
    async function fetchStats() {
      try {
        const [incidents, vulnerabilities, compliance] = await Promise.all([
          fetch('/api/incidents').then((r) => r.json()),
          fetch('/api/vulnerabilities').then((r) => r.json()),
          fetch('/api/compliance').then((r) => r.json()),
        ]);

        // Ensure we have arrays (handle error responses)
        const incidentsArray = Array.isArray(incidents) ? incidents : [];
        const vulnerabilitiesArray = Array.isArray(vulnerabilities) ? vulnerabilities : [];
        const complianceArray = Array.isArray(compliance) ? compliance : [];

        setStats({
          openIncidents: incidentsArray.filter((i: any) => i.status === 'open').length,
          criticalVulnerabilities: vulnerabilitiesArray.filter(
            (v: any) => v.cvss_score >= 9
          ).length,
          complianceFrameworks: complianceArray.length,
          recentIncidents: incidentsArray.slice(0, 5),
        });
      } catch (error) {
        console.error('Failed to fetch stats:', error);
      } finally {
        setLoading(false);
      }
    }

    fetchStats();
  }, []);

  return (
    <ProtectedLayout>
      <div className="flex h-screen bg-slate-950">
        <Sidebar />
        
        <main className="flex-1 overflow-auto ml-0 lg:ml-64">
          <div className="p-6 lg:p-8">
            <h1 className="text-4xl font-bold text-white mb-8">Security Dashboard</h1>

            {/* Stats Grid */}
            <div className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-4 gap-6 mb-8">
              <Card className="bg-slate-800 border-slate-700 p-6">
                <div className="flex items-center justify-between">
                  <div>
                    <p className="text-slate-400 text-sm">Open Incidents</p>
                    <p className="text-3xl font-bold text-white mt-2">
                      {stats.openIncidents}
                    </p>
                  </div>
                  <AlertCircle className="w-12 h-12 text-red-500 opacity-50" />
                </div>
              </Card>

              <Card className="bg-slate-800 border-slate-700 p-6">
                <div className="flex items-center justify-between">
                  <div>
                    <p className="text-slate-400 text-sm">Critical Vulnerabilities</p>
                    <p className="text-3xl font-bold text-white mt-2">
                      {stats.criticalVulnerabilities}
                    </p>
                  </div>
                  <TrendingUp className="w-12 h-12 text-orange-500 opacity-50" />
                </div>
              </Card>

              <Card className="bg-slate-800 border-slate-700 p-6">
                <div className="flex items-center justify-between">
                  <div>
                    <p className="text-slate-400 text-sm">Compliance Frameworks</p>
                    <p className="text-3xl font-bold text-white mt-2">
                      {stats.complianceFrameworks}
                    </p>
                  </div>
                  <CheckCircle className="w-12 h-12 text-green-500 opacity-50" />
                </div>
              </Card>

              <Card className="bg-slate-800 border-slate-700 p-6">
                <div className="flex items-center justify-between">
                  <div>
                    <p className="text-slate-400 text-sm">Security Score</p>
                    <p className="text-3xl font-bold text-white mt-2">
                      {Math.max(0, 100 - stats.openIncidents * 5 - stats.criticalVulnerabilities * 10)}
                    </p>
                  </div>
                  <Shield className="w-12 h-12 text-blue-500 opacity-50" />
                </div>
              </Card>
            </div>

            {/* Recent Incidents */}
            <Card className="bg-slate-800 border-slate-700">
              <div className="p-6 border-b border-slate-700">
                <h2 className="text-xl font-bold text-white">Recent Incidents</h2>
              </div>
              <div className="divide-y divide-slate-700">
                {stats.recentIncidents.length === 0 ? (
                  <div className="p-6 text-slate-400 text-center">
                    No incidents found
                  </div>
                ) : (
                  stats.recentIncidents.map((incident) => (
                    <div key={incident.id} className="p-6 hover:bg-slate-700/50 transition">
                      <div className="flex items-start justify-between">
                        <div>
                          <h3 className="font-semibold text-white">{incident.title}</h3>
                          <p className="text-sm text-slate-400 mt-1">
                            {incident.description}
                          </p>
                        </div>
                        <span
                          className={`px-3 py-1 rounded-full text-xs font-semibold ${
                            incident.severity === 'critical'
                              ? 'bg-red-900 text-red-200'
                              : incident.severity === 'high'
                              ? 'bg-orange-900 text-orange-200'
                              : incident.severity === 'medium'
                              ? 'bg-yellow-900 text-yellow-200'
                              : 'bg-green-900 text-green-200'
                          }`}
                        >
                          {incident.severity}
                        </span>
                      </div>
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
