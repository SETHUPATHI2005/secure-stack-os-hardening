// Client-side auth utilities
// Server-side utilities are in auth.server.ts

export interface TokenPayload {
  userId: string;
  email: string;
  tokenVersion: number;
}

export function extractTokenFromCookie(cookieString: string | undefined): string | null {
  if (!cookieString) return null;
  const match = cookieString.match(/accessToken=([^;]*)/);
  return match ? match[1] : null;
}

