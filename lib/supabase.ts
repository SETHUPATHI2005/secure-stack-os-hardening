import { createClient } from '@supabase/supabase-js';

const supabaseUrl = process.env.NEXT_PUBLIC_SUPABASE_URL || '';
const supabaseKey = process.env.NEXT_PUBLIC_SUPABASE_ANON_KEY || '';
const supabaseServiceKey = process.env.SUPABASE_SERVICE_ROLE_KEY || '';

export const isSupabaseConfigured =
	!!supabaseUrl && !!supabaseKey && !!supabaseServiceKey;

// Use safe placeholders in development so missing env vars do not crash route imports.
const fallbackUrl = 'https://placeholder.supabase.co';
const fallbackAnonKey = 'placeholder-anon-key';
const fallbackServiceKey = 'placeholder-service-role-key';

if (
	process.env.NODE_ENV !== 'production' &&
	!isSupabaseConfigured
) {
	console.warn(
		'Supabase environment variables are missing. API routes will return JSON errors until .env.local is configured.'
	);
}

export const supabase = createClient(
	supabaseUrl || fallbackUrl,
	supabaseKey || fallbackAnonKey
);

export const supabaseAdmin = createClient(
	supabaseUrl || fallbackUrl,
	supabaseServiceKey || fallbackServiceKey
);
