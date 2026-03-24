import { NextResponse } from 'next/server';
import type { NextRequest } from 'next/server';

export function middleware(request: NextRequest) {
  const { pathname } = request.nextUrl;
  
  // Skip middleware for auth routes and public assets
  if (pathname.startsWith('/api/auth/') || 
      pathname.startsWith('/_next') || 
      pathname.startsWith('/icon') ||
      pathname === '/login' ||
      pathname === '/register') {
    return NextResponse.next();
  }

  // For protected routes, we'll verify in the client component
  return NextResponse.next();
}

export const config = {
  matcher: ['/((?!_next/static|_next/image|.*\\.png|.*\\.jpg|.*\\.jpeg|.*\\.gif|.*\\.svg).*)'],
};
