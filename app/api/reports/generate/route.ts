import { NextRequest, NextResponse } from 'next/server';
import { supabaseAdmin } from '@/lib/supabase';
import { verifyAccessToken } from '@/lib/auth.server';
import { extractTokenFromCookie } from '@/lib/auth';
import PDFDocument from 'pdfkit';

export async function POST(request: NextRequest) {
  try {
    const token = extractTokenFromCookie(request.headers.get('cookie'));
    if (!token) {
      return NextResponse.json({ error: 'Unauthorized' }, { status: 401 });
    }

    const payload = verifyAccessToken(token);
    if (!payload) {
      return NextResponse.json({ error: 'Unauthorized' }, { status: 401 });
    }

    // Fetch user data and statistics
    const { data: user } = await supabaseAdmin
      .from('users')
      .select('*')
      .eq('id', payload.userId)
      .single();

    const { data: incidents } = await supabaseAdmin
      .from('incidents')
      .select('*')
      .eq('user_id', payload.userId);

    const { data: compliance } = await supabaseAdmin
      .from('compliance')
      .select('*')
      .eq('user_id', payload.userId);

    const { data: vulnerabilities } = await supabaseAdmin
      .from('vulnerabilities')
      .select('*')
      .eq('user_id', payload.userId);

    // Create PDF document
    const doc = new PDFDocument();
    const buffers: Buffer[] = [];

    doc.on('data', (chunk: Buffer) => buffers.push(chunk));

    // Header
    doc.fontSize(24).font('Helvetica-Bold').text('Security Report', 50, 50);
    doc.fontSize(12).font('Helvetica').text(`Generated: ${new Date().toLocaleDateString()}`, 50, 80);
    doc.fontSize(10).text(`Organization: ${user?.name || 'N/A'}`, 50, 100);

    // Executive Summary
    doc.moveDown();
    doc.fontSize(16).font('Helvetica-Bold').text('Executive Summary', 50);
    doc.fontSize(11).font('Helvetica');
    doc.text(`Total Incidents: ${incidents?.length || 0}`, 50);
    doc.text(`Open Incidents: ${incidents?.filter((i: any) => i.status === 'open').length || 0}`, 50);
    doc.text(`Critical Vulnerabilities: ${vulnerabilities?.filter((v: any) => v.cvss_score >= 9).length || 0}`, 50);
    doc.text(`Compliance Frameworks: ${compliance?.length || 0}`, 50);

    // Incidents Section
    if (incidents && incidents.length > 0) {
      doc.moveDown();
      doc.fontSize(14).font('Helvetica-Bold').text('Recent Incidents');
      
      incidents.slice(0, 10).forEach((incident: any, idx: number) => {
        doc.fontSize(10).font('Helvetica-Bold').text(`${idx + 1}. ${incident.title}`);
        doc.fontSize(9).font('Helvetica')
          .text(`Severity: ${incident.severity}`, { indent: 20 })
          .text(`Status: ${incident.status}`, { indent: 20 })
          .text(`Description: ${incident.description || 'N/A'}`, { indent: 20 });
      });
    }

    // Vulnerabilities Section
    if (vulnerabilities && vulnerabilities.length > 0) {
      doc.moveDown();
      doc.fontSize(14).font('Helvetica-Bold').text('Top Vulnerabilities');
      
      vulnerabilities.slice(0, 5).forEach((vuln: any, idx: number) => {
        doc.fontSize(10).font('Helvetica-Bold').text(`${idx + 1}. ${vuln.title}`);
        doc.fontSize(9).font('Helvetica')
          .text(`CVSS Score: ${vuln.cvss_score}`, { indent: 20 })
          .text(`Severity: ${vuln.severity}`, { indent: 20 })
          .text(`Status: ${vuln.status}`, { indent: 20 });
      });
    }

    // Compliance Section
    if (compliance && compliance.length > 0) {
      doc.moveDown();
      doc.fontSize(14).font('Helvetica-Bold').text('Compliance Status');
      
      compliance.forEach((comp: any) => {
        doc.fontSize(10).font('Helvetica-Bold').text(`${comp.framework}`);
        doc.fontSize(9).font('Helvetica')
          .text(`Status: ${comp.status}`, { indent: 20 })
          .text(`Description: ${comp.description || 'N/A'}`, { indent: 20 });
      });
    }

    doc.end();

    const pdf = Buffer.concat(buffers);

    return new NextResponse(pdf, {
      headers: {
        'Content-Type': 'application/pdf',
        'Content-Disposition': 'attachment; filename="security-report.pdf"',
      },
    });
  } catch (error) {
    console.error('Generate report error:', error);
    return NextResponse.json(
      { error: 'Failed to generate report' },
      { status: 500 }
    );
  }
}
