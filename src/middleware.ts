import { NextResponse } from 'next/server'
import type { NextRequest } from 'next/server'

export function middleware(request: NextRequest) {
  const { pathname } = request.nextUrl

  // Protect admin routes
  if (pathname.startsWith('/admin')) {
    // Basic protection: Check for a session cookie or similar
    // For now, we'll just check if there's any cookie (simplified)
    // In a real app, you'd verify the JWT or session here.
    const hasSession = request.cookies.has('auth_token')
    
    if (!hasSession && pathname !== '/admin/login') {
      return NextResponse.redirect(new URL('/admin/login', request.url))
    }
  }

  return NextResponse.next()
}

export const config = {
  matcher: ['/admin/:path*'],
}
