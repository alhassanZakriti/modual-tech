import { NextResponse } from 'next/server'
import type { NextRequest } from 'next/server'

export function middleware(request: NextRequest) {
  // Clone the request headers
  const requestHeaders = new Headers(request.headers)
  
  // Add custom headers for security
  const response = NextResponse.next({
    request: {
      headers: requestHeaders,
    },
  })

  // Security headers are already set in next.config.js
  // This middleware can be used for additional logic like:
  // - Rate limiting
  // - Authentication checks
  // - Logging
  // - Redirects

  return response
}

export const config = {
  matcher: [
    /*
     * Match all request paths except for the ones starting with:
     * - api (API routes)
     * - _next/static (static files)
     * - _next/image (image optimization files)
     * - favicon.ico (favicon file)
     */
    '/((?!api|_next/static|_next/image|favicon.ico).*)',
  ],
}
