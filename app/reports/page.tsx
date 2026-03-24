'use client';

import { Sidebar } from '@/components/sidebar';
import { ProtectedLayout } from '@/components/protected-layout';
import { Card } from '@/components/ui/card';
import { Button } from '@/components/ui/button';
import { useState } from 'react';
import { Download, Loader } from 'lucide-react';

export default function ReportsPage() {
  const [loading, setLoading] = useState(false);

  async function handleGenerateReport() {
    setLoading(true);
    try {
      const response = await fetch('/api/reports/generate', {
        method: 'POST',
        credentials: 'include',
      });

      if (response.ok) {
        // Create blob and download
        const blob = await response.blob();
        const url = window.URL.createObjectURL(blob);
        const a = document.createElement('a');
        a.href = url;
        a.download = `security-report-${new Date().getTime()}.pdf`;
        document.body.appendChild(a);
        a.click();
        window.URL.revokeObjectURL(url);
        document.body.removeChild(a);
      }
    } catch (error) {
      console.error('Failed to generate report:', error);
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
            <h1 className="text-4xl font-bold text-white mb-8">Reports</h1>

            <div className="grid grid-cols-1 md:grid-cols-2 gap-6">
              {/* Security Report */}
              <Card className="bg-slate-800 border-slate-700 p-6">
                <div className="flex items-start justify-between mb-4">
                  <div>
                    <h3 className="text-lg font-semibold text-white">
                      Security Report
                    </h3>
                    <p className="text-sm text-slate-400 mt-1">
                      Comprehensive security assessment with incidents, vulnerabilities, and compliance status
                    </p>
                  </div>
                </div>
                <Button
                  onClick={handleGenerateReport}
                  className="w-full bg-blue-600 hover:bg-blue-700 mt-4"
                  disabled={loading}
                >
                  {loading ? (
                    <>
                      <Loader size={16} className="mr-2 animate-spin" />
                      Generating...
                    </>
                  ) : (
                    <>
                      <Download size={16} className="mr-2" />
                      Generate PDF
                    </>
                  )}
                </Button>
              </Card>

              {/* Incident Report */}
              <Card className="bg-slate-800 border-slate-700 p-6">
                <div className="flex items-start justify-between mb-4">
                  <div>
                    <h3 className="text-lg font-semibold text-white">
                      Incident Report
                    </h3>
                    <p className="text-sm text-slate-400 mt-1">
                      Detailed analysis of all security incidents by severity and status
                    </p>
                  </div>
                </div>
                <Button
                  className="w-full bg-gray-600 hover:bg-gray-700 mt-4"
                  disabled
                >
                  <Download size={16} className="mr-2" />
                  Coming Soon
                </Button>
              </Card>

              {/* Compliance Report */}
              <Card className="bg-slate-800 border-slate-700 p-6">
                <div className="flex items-start justify-between mb-4">
                  <div>
                    <h3 className="text-lg font-semibold text-white">
                      Compliance Report
                    </h3>
                    <p className="text-sm text-slate-400 mt-1">
                      Framework compliance status and requirements tracking
                    </p>
                  </div>
                </div>
                <Button
                  className="w-full bg-gray-600 hover:bg-gray-700 mt-4"
                  disabled
                >
                  <Download size={16} className="mr-2" />
                  Coming Soon
                </Button>
              </Card>

              {/* Vulnerability Report */}
              <Card className="bg-slate-800 border-slate-700 p-6">
                <div className="flex items-start justify-between mb-4">
                  <div>
                    <h3 className="text-lg font-semibold text-white">
                      Vulnerability Report
                    </h3>
                    <p className="text-sm text-slate-400 mt-1">
                      Vulnerability assessment and remediation status
                    </p>
                  </div>
                </div>
                <Button
                  className="w-full bg-gray-600 hover:bg-gray-700 mt-4"
                  disabled
                >
                  <Download size={16} className="mr-2" />
                  Coming Soon
                </Button>
              </Card>
            </div>
          </div>
        </main>
      </div>
    </ProtectedLayout>
  );
}
