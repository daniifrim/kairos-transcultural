import { NextResponse } from 'next/server'

// The old auth provider used this route for the OAuth code exchange. Better Auth handles its own callbacks
// under /api/auth, so old links go straight to /admin. The admin page sends unauthenticated
// users to /login and unapproved users to /pending-approval.
export function GET(request: Request) {
  return NextResponse.redirect(new URL('/admin', request.url))
}
