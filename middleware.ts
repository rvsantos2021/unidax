import { NextRequest, NextResponse } from 'next/server';

export function middleware(request: NextRequest) {
  const { pathname } = request.nextUrl;

  // Only intercept the root path.
  if (pathname !== '/') return NextResponse.next();

  const pref = request.cookies.get('unidax-lang')?.value;
  if (pref === 'en-US') {
    return NextResponse.redirect(new URL('/en', request.url));
  }

  return NextResponse.next();
}

export const config = { matcher: ['/'] };
