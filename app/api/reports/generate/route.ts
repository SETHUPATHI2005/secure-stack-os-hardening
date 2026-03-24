import { NextRequest, NextResponse } from 'next/server';
import { supabaseAdmin } from '@/lib/supabase';
import { verifyAccessToken } from '@/lib/auth.server';
import { extractTokenFromCookie } from '@/lib/auth';
import { PDFDocument, rgb, StandardFonts } from 'pdf-lib';

export const runtime = 'nodejs';

export async function POST(request: NextRequest) {
  try {
    const token = extractTokenFromCookie(request.headers.get('cookie') ?? undefined);
    if (!token) {
      return NextResponse.json({ error: 'Unauthorized' }, { status: 401 });
    }

    const payload = verifyAccessToken(token);
    if (!payload) {
      return NextResponse.json({ error: 'Unauthorized' }, { status: 401 });
    }

    // Fetch user data and statistics
    const { data: user, error: userError } = await supabaseAdmin
      .from('users')
      .select('*')
      .eq('id', payload.userId)
      .single();

    const { data: incidents, error: incidentsError } = await supabaseAdmin
      .from('incidents')
      .select('*')
      .eq('user_id', payload.userId);

    const { data: compliance, error: complianceError } = await supabaseAdmin
      .from('compliance')
      .select('*')
      .eq('user_id', payload.userId);

    const { data: vulnerabilities, error: vulnerabilitiesError } = await supabaseAdmin
      .from('vulnerabilities')
      .select('*')
      .eq('user_id', payload.userId);

    if (userError || incidentsError || complianceError || vulnerabilitiesError) {
      console.error('Report data fetch error:', {
        userError,
        incidentsError,
        complianceError,
        vulnerabilitiesError,
      });
      return NextResponse.json(
        { error: 'Failed to load report data. Verify database tables and permissions.' },
        { status: 500 }
      );
    }

    // Build PDF with pdf-lib to avoid pdfkit/fontkit ESM build issues.
    const pdfDoc = await PDFDocument.create();
    const page = pdfDoc.addPage([595.28, 841.89]); // A4
    const { height } = page.getSize();
    const font = await pdfDoc.embedFont(StandardFonts.Helvetica);
    const bold = await pdfDoc.embedFont(StandardFonts.HelveticaBold);

    const toPdfText = (value: unknown): string => {
      // pdf-lib's standard fonts use WinAnsi encoding; normalize unsupported chars.
      return String(value ?? '')
        .replace(/[\r\n\t]+/g, ' ')
        .replace(/[^\x20-\x7E]/g, '?')
        .slice(0, 180);
    };

    let y = height - 50;
    const drawLine = (text: string, size = 11, isBold = false, color = rgb(0.11, 0.14, 0.2)) => {
      if (y < 40) {
        return;
      }
      page.drawText(text, {
        x: 50,
        y,
        size,
        font: isBold ? bold : font,
        color,
      });
      y -= size + 6;
    };

    drawLine('Security Report', 22, true, rgb(0.04, 0.35, 0.53));
    drawLine(toPdfText(`Generated: ${new Date().toLocaleDateString()}`), 10);
    drawLine(toPdfText(`Organization: ${user?.full_name || user?.name || 'N/A'}`), 10);
    y -= 8;

    drawLine('Executive Summary', 15, true);
    drawLine(toPdfText(`Total Incidents: ${incidents?.length || 0}`));
    drawLine(toPdfText(`Open Incidents: ${incidents?.filter((i: any) => i.status === 'open').length || 0}`));
    drawLine(toPdfText(`Critical Vulnerabilities: ${vulnerabilities?.filter((v: any) => v.cvss_score >= 9).length || 0}`));
    drawLine(toPdfText(`Compliance Frameworks: ${compliance?.length || 0}`));
    y -= 8;

    drawLine('Recent Incidents', 14, true);
    (incidents || []).slice(0, 5).forEach((incident: any, idx: number) => {
      drawLine(toPdfText(`${idx + 1}. ${incident.title || 'Untitled Incident'}`), 10, true);
      drawLine(toPdfText(`   Severity: ${incident.severity || 'n/a'} | Status: ${incident.status || 'n/a'}`), 9);
    });
    y -= 8;

    drawLine('Top Vulnerabilities', 14, true);
    (vulnerabilities || []).slice(0, 5).forEach((vuln: any, idx: number) => {
      drawLine(toPdfText(`${idx + 1}. ${vuln.title || 'Untitled Vulnerability'}`), 10, true);
      drawLine(toPdfText(`   CVSS: ${vuln.cvss_score ?? 'n/a'} | Severity: ${vuln.severity || 'n/a'} | Status: ${vuln.status || 'n/a'}`), 9);
    });

    const pdf = Buffer.from(await pdfDoc.save());

    return new NextResponse(pdf, {
      headers: {
        'Content-Type': 'application/pdf',
        'Content-Disposition': 'attachment; filename="security-report.pdf"',
      },
    });
  } catch (error) {
    console.error('Generate report error:', error);
    const message =
      process.env.NODE_ENV === 'development' && error instanceof Error
        ? error.message
        : 'Failed to generate report';
    return NextResponse.json(
      { error: message },
      { status: 500 }
    );
  }
}
