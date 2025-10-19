// middleware.ts
import { NextResponse } from 'next/server';
import type { NextRequest } from 'next/server';

const protectedPaths = new Set([
  '/dashboard',
  '/transactions.html',
  '/cards.html',
  '/investing.html',
]);

export function middleware(req: NextRequest) {
  const { pathname } = req.nextUrl;
  if (!protectedPaths.has(pathname)) return NextResponse.next();

  const token = req.cookies.get('arkf_token')?.value;
  if (!token || token.length < 10) {
    const url = req.nextUrl.clone();
    url.pathname = '/login';
    url.searchParams.set('from', pathname);
    return NextResponse.redirect(url);
  }
  return NextResponse.next();
}

export const config = {
  matcher: [
    '/dashboard',
    '/transactions.html',
    '/cards.html',
    '/investing.html',
  ],
};
