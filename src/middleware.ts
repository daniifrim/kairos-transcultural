import { getSessionCookie } from 'better-auth/cookies'
import { NextResponse, type NextRequest } from 'next/server'

// Fast check only: a request to /admin without a Better Auth session cookie goes to /login.
// src/app/admin/page.tsx verifies the session and admins.is_approved on the server
// before it renders anything.
export function middleware(request: NextRequest) {
  if (request.nextUrl.pathname.startsWith('/admin') && !getSessionCookie(request)) {
    const url = request.nextUrl.clone()
    url.pathname = '/login'
    url.search = ''
    return NextResponse.redirect(url)
  }

  return NextResponse.next()
}

export const config = {
  matcher: [
    '/((?!api/auth|api/webhooks|_next/static|_next/image|favicon.ico|.*\\.(?:svg|png|jpg|jpeg|gif|webp|avif|ico|woff2)$).*)',
  ],
}
