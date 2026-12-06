import { cache } from 'react'
import { headers } from 'next/headers'
import { getAuth } from '@/lib/auth'
import { getDb, normalizeEmail, toAdmin, type AdminRow } from '@/lib/db'
import type { Admin } from '@/types/database'

export interface SessionAdmin {
  user: { id: string; email: string; name: string } | null
  admin: Admin | null
}

// Reads the Better Auth session from the request cookies and finds the admins row by email.
// cache() runs it once for each request.
export const getSessionAdmin = cache(async (): Promise<SessionAdmin> => {
  const auth = await getAuth()
  const session = await auth.api.getSession({ headers: await headers() })
  if (!session?.user?.email) {
    return { user: null, admin: null }
  }

  const db = await getDb()
  const row = await db
    .prepare('SELECT * FROM admins WHERE lower(trim(email)) = ? LIMIT 1')
    .bind(normalizeEmail(session.user.email))
    .first<AdminRow>()

  return {
    user: { id: session.user.id, email: session.user.email, name: session.user.name },
    admin: row ? toAdmin(row) : null,
  }
})

export class AuthorizationError extends Error {}

// Replaces the RLS rule "approved admins can read and change participants".
export async function requireApprovedAdmin(): Promise<Admin> {
  const { admin } = await getSessionAdmin()
  if (!admin?.is_approved) {
    throw new AuthorizationError('Not authorized')
  }
  return admin
}

// Replaces the RLS rule "only the main admin can change cohorts and admins".
export async function requireMainAdmin(): Promise<Admin> {
  const admin = await requireApprovedAdmin()
  if (!admin.is_main_admin) {
    throw new AuthorizationError('Not authorized')
  }
  return admin
}
