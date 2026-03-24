import { NextRequest, NextResponse } from 'next/server';
import { supabaseAdmin } from '@/lib/supabase';
import { verifyAccessToken } from '@/lib/auth.server';
import { extractTokenFromCookie } from '@/lib/auth';

interface SettingsPayload {
  fullName?: string;
  company?: string;
}

function getUserIdFromRequest(request: NextRequest): string | null {
  const token = extractTokenFromCookie(request.headers.get('cookie') ?? undefined);
  if (!token) return null;

  const decoded = verifyAccessToken(token);
  if (!decoded) return null;

  return decoded.userId;
}

export async function GET(request: NextRequest) {
  try {
    const userId = getUserIdFromRequest(request);
    if (!userId) {
      return NextResponse.json({ error: 'Unauthorized' }, { status: 401 });
    }

    const { data, error } = await supabaseAdmin
      .from('users')
      .select('id, email, full_name, company, role, created_at')
      .eq('id', userId)
      .single();

    if (error || !data) {
      return NextResponse.json({ error: 'Failed to load settings' }, { status: 500 });
    }

    return NextResponse.json({
      profile: {
        id: data.id,
        email: data.email,
        fullName: data.full_name || '',
        company: data.company || '',
        role: data.role || 'user',
        createdAt: data.created_at,
      },
    });
  } catch (error) {
    console.error('Get settings error:', error);
    const message =
      process.env.NODE_ENV === 'development' && error instanceof Error
        ? error.message
        : 'Internal server error';
    return NextResponse.json({ error: message }, { status: 500 });
  }
}

export async function PUT(request: NextRequest) {
  try {
    const userId = getUserIdFromRequest(request);
    if (!userId) {
      return NextResponse.json({ error: 'Unauthorized' }, { status: 401 });
    }

    const body = (await request.json()) as SettingsPayload;
    const fullName = (body.fullName || '').trim();
    const company = (body.company || '').trim();

    if (!fullName) {
      return NextResponse.json({ error: 'Full name is required' }, { status: 400 });
    }

    if (fullName.length > 120) {
      return NextResponse.json({ error: 'Full name is too long' }, { status: 400 });
    }

    if (company.length > 120) {
      return NextResponse.json({ error: 'Company is too long' }, { status: 400 });
    }

    const { data, error } = await supabaseAdmin
      .from('users')
      .update({
        full_name: fullName,
        company: company || null,
        updated_at: new Date().toISOString(),
      })
      .eq('id', userId)
      .select('id, email, full_name, company, role, created_at')
      .single();

    if (error || !data) {
      return NextResponse.json({ error: 'Failed to save settings' }, { status: 500 });
    }

    return NextResponse.json({
      profile: {
        id: data.id,
        email: data.email,
        fullName: data.full_name || '',
        company: data.company || '',
        role: data.role || 'user',
        createdAt: data.created_at,
      },
    });
  } catch (error) {
    console.error('Update settings error:', error);
    const message =
      process.env.NODE_ENV === 'development' && error instanceof Error
        ? error.message
        : 'Internal server error';
    return NextResponse.json({ error: message }, { status: 500 });
  }
}
