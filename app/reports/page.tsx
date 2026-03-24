'use client';

import { Sidebar } from '@/components/sidebar';
import { ProtectedLayout } from '@/components/protected-layout';
import { Card } from '@/components/ui/card';
import { Button } from '@/components/ui/button';
import { useEffect, useState } from 'react';
import { Download, Loader, Upload, FileText } from 'lucide-react';

const sampleDocuments = [
  {
    label: 'Showcase Index (All Modules)',
    path: '/showcase-documents/showcase-samples-index.md',
  },
  {
    label: 'Incidents Sample (JSON)',
    path: '/showcase-documents/incidents-sample.json',
  },
  {
    label: 'Compliance Sample (JSON)',
    path: '/showcase-documents/compliance-sample.json',
  },
  {
    label: 'Vulnerabilities Sample (JSON)',
    path: '/showcase-documents/vulnerabilities-sample.json',
  },
  {
    label: 'Access Logs Sample (CSV)',
    path: '/showcase-documents/access-logs-sample.csv',
  },
  {
    label: 'Reports Sample (Markdown)',
    path: '/showcase-documents/reports-sample.md',
  },
  {
    label: 'Audit Trail Sample (JSON)',
    path: '/showcase-documents/audit-trail-sample.json',
  },
  {
    label: 'Security Policy Template (Markdown)',
    path: '/showcase-documents/security-policy-template.md',
  },
  {
    label: 'Incident Response Report (Text)',
    path: '/showcase-documents/incident-response-report.txt',
  },
  {
    label: 'Compliance Checklist (CSV)',
    path: '/showcase-documents/compliance-checklist.csv',
  },
  {
    label: 'Audit Trail Export (JSON)',
    path: '/showcase-documents/audit-trail-export.json',
  },
  {
    label: 'Risk Register (CSV)',
    path: '/showcase-documents/risk-register.csv',
  },
  {
    label: 'Vulnerability Assessment (Markdown)',
    path: '/showcase-documents/vulnerability-assessment.md',
  },
  {
    label: 'Executive Security Summary (HTML)',
    path: '/showcase-documents/executive-security-summary.html',
  },
];

interface UploadedFile {
  filename: string;
  originalName: string;
  size: number;
  uploadedAt: string;
}

export default function ReportsPage() {
  const [loading, setLoading] = useState(false);
  const [reportError, setReportError] = useState<string | null>(null);
  const [uploading, setUploading] = useState(false);
  const [selectedFiles, setSelectedFiles] = useState<File[]>([]);
  const [uploadedFiles, setUploadedFiles] = useState<UploadedFile[]>([]);
  const [uploadMessage, setUploadMessage] = useState<string | null>(null);

  useEffect(() => {
    fetchUploadedFiles();
  }, []);

  async function fetchUploadedFiles() {
    try {
      const response = await fetch('/api/uploads', {
        credentials: 'include',
      });

      const data = await response.json();
      setUploadedFiles(Array.isArray(data.files) ? data.files : []);
    } catch (error) {
      console.error('Failed to fetch uploaded files:', error);
    }
  }

  function handleFileSelection(e: React.ChangeEvent<HTMLInputElement>) {
    const files = Array.from(e.target.files || []);
    setSelectedFiles(files);
    setUploadMessage(null);
  }

  async function handleUploadFiles() {
    if (selectedFiles.length === 0) {
      setUploadMessage('Please select at least one file to upload.');
      return;
    }

    setUploading(true);
    setUploadMessage(null);

    try {
      const formData = new FormData();
      selectedFiles.forEach((file) => formData.append('files', file));

      const response = await fetch('/api/uploads', {
        method: 'POST',
        body: formData,
        credentials: 'include',
      });

      const data = await response.json();

      if (!response.ok) {
        setUploadMessage(data.error || 'Failed to upload files.');
        return;
      }

      setUploadMessage(`Uploaded ${data.count || selectedFiles.length} file(s) successfully.`);
      setSelectedFiles([]);
      const input = document.getElementById('report-file-upload') as HTMLInputElement | null;
      if (input) input.value = '';
      fetchUploadedFiles();
    } catch (error) {
      console.error('Failed to upload files:', error);
      setUploadMessage('Upload failed. Please try again.');
    } finally {
      setUploading(false);
    }
  }

  async function handleGenerateReport() {
    setLoading(true);
    setReportError(null);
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
      } else {
        const errorData = await response.json().catch(() => ({}));
        setReportError(errorData?.error || 'Failed to generate report');
      }
    } catch (error) {
      console.error('Failed to generate report:', error);
      setReportError('Failed to generate report');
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

            {reportError && (
              <Card className="bg-red-900/20 border-red-800 p-4 mb-6">
                <p className="text-sm text-red-200">{reportError}</p>
              </Card>
            )}

            <Card className="bg-slate-800 border-slate-700 p-6 mb-6">
              <div className="flex items-center gap-3 mb-4">
                <Upload className="w-5 h-5 text-blue-400" />
                <h2 className="text-xl font-semibold text-white">Upload Documents and Files</h2>
              </div>
              <p className="text-sm text-slate-400 mb-4">
                Upload evidence, policies, audit artifacts, and other supporting files.
              </p>

              <div className="space-y-4">
                <input
                  id="report-file-upload"
                  type="file"
                  multiple
                  onChange={handleFileSelection}
                  className="w-full text-sm text-slate-300 file:mr-4 file:rounded file:border-0 file:bg-blue-600 file:px-4 file:py-2 file:text-sm file:font-semibold file:text-white hover:file:bg-blue-700"
                />

                {selectedFiles.length > 0 && (
                  <div className="bg-slate-900 rounded p-3 border border-slate-700">
                    <p className="text-sm text-slate-300 mb-2">Selected files:</p>
                    <ul className="space-y-1">
                      {selectedFiles.map((file) => (
                        <li key={`${file.name}-${file.size}`} className="text-xs text-slate-400">
                          {file.name} ({(file.size / 1024).toFixed(1)} KB)
                        </li>
                      ))}
                    </ul>
                  </div>
                )}

                <Button
                  onClick={handleUploadFiles}
                  disabled={uploading || selectedFiles.length === 0}
                  className="bg-blue-600 hover:bg-blue-700"
                >
                  {uploading ? (
                    <>
                      <Loader size={16} className="mr-2 animate-spin" />
                      Uploading...
                    </>
                  ) : (
                    <>
                      <Upload size={16} className="mr-2" />
                      Upload Files
                    </>
                  )}
                </Button>

                {uploadMessage && (
                  <p className="text-sm text-slate-300">{uploadMessage}</p>
                )}
              </div>

              <div className="mt-6 pt-4 border-t border-slate-700">
                <h3 className="text-sm font-semibold text-white mb-3">Uploaded Files</h3>
                {uploadedFiles.length === 0 ? (
                  <p className="text-sm text-slate-400">No files uploaded yet.</p>
                ) : (
                  <div className="space-y-2">
                    {uploadedFiles.map((file) => (
                      <div
                        key={file.filename}
                        className="flex items-center justify-between bg-slate-900 border border-slate-700 rounded px-3 py-2"
                      >
                        <div className="flex items-center gap-2 min-w-0">
                          <FileText className="w-4 h-4 text-blue-400 shrink-0" />
                          <p className="text-sm text-slate-200 truncate">{file.originalName}</p>
                        </div>
                        <div className="text-xs text-slate-400 text-right">
                          <p>{(file.size / 1024).toFixed(1)} KB</p>
                          <p>{new Date(file.uploadedAt).toLocaleString()}</p>
                        </div>
                      </div>
                    ))}
                  </div>
                )}
              </div>

              <div className="mt-6 pt-4 border-t border-slate-700">
                <h3 className="text-sm font-semibold text-white mb-3">Showcase Sample Documents</h3>
                <p className="text-xs text-slate-400 mb-3">
                  Use these sample files for demos, uploads, and stakeholder walkthroughs.
                </p>
                <div className="space-y-2">
                  {sampleDocuments.map((doc) => (
                    <a
                      key={doc.path}
                      href={doc.path}
                      target="_blank"
                      rel="noreferrer"
                      className="flex items-center justify-between rounded border border-slate-700 bg-slate-900 px-3 py-2 text-sm text-slate-200 transition hover:border-blue-400 hover:text-white"
                    >
                      <span>{doc.label}</span>
                      <Download size={14} className="text-blue-400" />
                    </a>
                  ))}
                </div>
              </div>
            </Card>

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
