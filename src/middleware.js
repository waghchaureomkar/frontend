/**
 * Next.js Middleware for Route Protection
 * Runs on Edge Runtime before page renders
 */

import { NextResponse } from 'next/server';

// Define protected and public routes
const PROTECTED_ROUTES = [
  '/dashboard',
  '/admin',
  '/profile',
  '/settings',
];

const AUTH_ROUTES = [
  '/login',
  '/register',
  '/forgot-password',
];

const PUBLIC_ROUTES = [
  '/',
  '/demo',
  '/test',
];

export function middleware(request) {
  const { pathname } = request.nextUrl;

  // Get auth token from cookies
  const token = request.cookies.get('auth_token')?.value;
  const isAuthenticated = !!token;

  // Check if route is protected
  const isProtectedRoute = PROTECTED_ROUTES.some(route =>
    pathname.startsWith(route)
  );

  // Check if route is auth route (login, register, etc.)
  const isAuthRoute = AUTH_ROUTES.some(route =>
    pathname.startsWith(route)
  );

  // Check if route is public
  const isPublicRoute = PUBLIC_ROUTES.includes(pathname);

  // Redirect logic
  if (isProtectedRoute && !isAuthenticated) {
    // Redirect to login if accessing protected route without token
    const loginUrl = new URL('/login', request.url);
    loginUrl.searchParams.set('redirect', pathname); // Save redirect path
    return NextResponse.redirect(loginUrl);
  }

  if (isAuthRoute && isAuthenticated) {
    // Redirect to dashboard if accessing auth routes with token
    return NextResponse.redirect(new URL('/dashboard', request.url));
  }

  // Allow request to continue
  return NextResponse.next();
}

// Configure which routes middleware should run on
export const config = {
  matcher: [
    /*
     * Match all request paths except:
     * - api (API routes)
     * - _next/static (static files)
     * - _next/image (image optimization)
     * - favicon.ico (favicon file)
     * - public folder files
     */
    '/((?!api|_next/static|_next/image|favicon.ico|.*\\.(?:svg|png|jpg|jpeg|gif|webp)$).*)',
  ],
};
