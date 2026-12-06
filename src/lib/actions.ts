'use server'

import { revalidatePath } from 'next/cache'
import { ensurePendingAdmin } from '@/lib/auth'
import {
  getDb,
  nowIso,
  toAdmin,
  toCohort,
  toParticipant,
  type AdminRow,
  type CohortRow,
  type ParticipantRow,
} from '@/lib/db'
import { AuthorizationError, getSessionAdmin, requireApprovedAdmin, requireMainAdmin } from '@/lib/session'
import { Admin, Cohort, Participant, ParticipantStatus } from '@/types/database'

// Every action except getActiveCohortStats() checks the Better Auth session and the admins row
// on the server. These checks replace the old Row Level Security policies.

type ActionResult<T = undefined> =
  | { success: false; error: string }
  | (T extends undefined ? { success: true } : { success: true; data: T })

function failure(error: unknown): { success: false; error: string } {
  if (error instanceof AuthorizationError) {
    return { success: false, error: error.message }
  }
  console.error('Admin action failed:', error)
  return { success: false, error: error instanceof Error ? error.message : 'Unknown error' }
}

function revalidateAdminAndHome() {
  revalidatePath('/admin')
  revalidatePath('/')
}

const DEFAULT_STATS = {
  cohort: null,
  confirmedCount: 0,
  capacity: 30,
  isFull: false,
}

// Public: the homepage counter. Replaces the get_confirmed_count() SQL function.
export async function getActiveCohortStats(): Promise<{
  cohort: Cohort | null
  confirmedCount: number
  capacity: number
  isFull: boolean
}> {
  try {
    const db = await getDb()
    const row = await db.prepare('SELECT * FROM cohorts WHERE is_active = 1 LIMIT 1').first<CohortRow>()
    if (!row) {
      return DEFAULT_STATS
    }

    const cohort = toCohort(row)
    const countRow = await db
      .prepare("SELECT COUNT(*) AS count FROM participants WHERE cohort_id = ? AND status = 'confirmed'")
      .bind(cohort.id)
      .first<{ count: number }>()

    const confirmedCount = countRow?.count ?? 0
    const isFull = confirmedCount >= cohort.capacity

    return {
      cohort,
      confirmedCount,
      capacity: cohort.capacity,
      isFull,
    }
  } catch (error) {
    // No D1 binding or no tables yet (for example during a static build).
    console.error('Could not load the active cohort stats:', error)
    return DEFAULT_STATS
  }
}

// Data for src/app/admin/page.tsx. Only approved admins can read it.
export async function getAdminDashboardData(): Promise<{
  admin: Admin
  activeCohort: Cohort | null
  cohorts: Cohort[]
  participants: Participant[]
  allAdmins: Admin[]
}> {
  const admin = await requireApprovedAdmin()
  const db = await getDb()

  const [cohortRows, participantRows] = await Promise.all([
    db.prepare('SELECT * FROM cohorts ORDER BY created_at DESC').all<CohortRow>(),
    db.prepare('SELECT * FROM participants ORDER BY created_at DESC').all<ParticipantRow>(),
  ])
  const cohorts = cohortRows.results.map(toCohort)

  let allAdmins: Admin[] = []
  if (admin.is_main_admin) {
    const adminRows = await db.prepare('SELECT * FROM admins ORDER BY created_at DESC').all<AdminRow>()
    allAdmins = adminRows.results.map(toAdmin)
  }

  return {
    admin,
    activeCohort: cohorts.find((cohort) => cohort.is_active) ?? null,
    cohorts,
    participants: participantRows.results.map(toParticipant),
    allAdmins,
  }
}

// Makes sure that the signed-in user has an unapproved admins row.
// The Better Auth user.create hook does the same; this is the second path for the signup page.
export async function registerPendingAdmin(name: string): Promise<ActionResult> {
  try {
    const { user } = await getSessionAdmin()
    if (!user) {
      throw new AuthorizationError('Not authorized')
    }
    const db = await getDb()
    await ensurePendingAdmin(db, { id: user.id, email: user.email, name: name.trim() || user.name })
    return { success: true }
  } catch (error) {
    return failure(error)
  }
}

export async function updateParticipantStatus(participantId: string, status: ParticipantStatus): Promise<ActionResult> {
  try {
    await requireApprovedAdmin()
    const db = await getDb()
    await db
      .prepare('UPDATE participants SET status = ?, updated_at = ? WHERE id = ?')
      .bind(status, nowIso(), participantId)
      .run()

    // Revalidate both admin and home pages to update counters
    revalidateAdminAndHome()
    return { success: true }
  } catch (error) {
    return failure(error)
  }
}

export async function toggleParticipantFormCompleted(participantId: string, formCompleted: boolean): Promise<ActionResult> {
  try {
    await requireApprovedAdmin()
    const db = await getDb()
    await db
      .prepare('UPDATE participants SET form_completed = ?, updated_at = ? WHERE id = ?')
      .bind(formCompleted ? 1 : 0, nowIso(), participantId)
      .run()

    revalidateAdminAndHome()
    return { success: true }
  } catch (error) {
    return failure(error)
  }
}

// adminId is kept for compatibility. added_by always comes from the verified session.
export async function addParticipant(
  cohortId: string,
  name: string,
  contact: string,
  // eslint-disable-next-line @typescript-eslint/no-unused-vars
  adminId?: string
): Promise<ActionResult<Participant>> {
  try {
    const admin = await requireApprovedAdmin()
    const db = await getDb()
    const now = nowIso()
    const row = await db
      .prepare(
        `INSERT INTO participants
           (id, cohort_id, name, contact, status, form_completed, tally_data, added_by, created_at, updated_at)
         VALUES (?, ?, ?, ?, 'expressed_interest', 0, NULL, ?, ?, ?)
         RETURNING *`
      )
      .bind(crypto.randomUUID(), cohortId, name.trim(), contact.trim(), admin.id, now, now)
      .first<ParticipantRow>()

    if (!row) {
      throw new Error('Insert returned no row')
    }

    revalidateAdminAndHome()
    return { success: true, data: toParticipant(row) }
  } catch (error) {
    return failure(error)
  }
}

export async function deleteParticipant(participantId: string): Promise<ActionResult> {
  try {
    await requireApprovedAdmin()
    const db = await getDb()
    await db.prepare('DELETE FROM participants WHERE id = ?').bind(participantId).run()

    revalidateAdminAndHome()
    return { success: true }
  } catch (error) {
    return failure(error)
  }
}

// Cohort actions (main admin only)
export async function createCohort(name: string): Promise<ActionResult<Cohort>> {
  try {
    await requireMainAdmin()
    const db = await getDb()

    // Deactivate the current active cohort and insert the new active cohort in one transaction.
    const [, inserted] = await db.batch<CohortRow>([
      db.prepare('UPDATE cohorts SET is_active = 0 WHERE is_active = 1'),
      db
        .prepare('INSERT INTO cohorts (id, name, is_active, capacity, created_at) VALUES (?, ?, 1, 30, ?) RETURNING *')
        .bind(crypto.randomUUID(), name.trim(), nowIso()),
    ])

    const row = inserted.results[0]
    if (!row) {
      throw new Error('Insert returned no row')
    }

    revalidateAdminAndHome()
    return { success: true, data: toCohort(row) }
  } catch (error) {
    return failure(error)
  }
}

export async function updateCohort(cohortId: string, name: string, capacity: number): Promise<ActionResult> {
  try {
    await requireMainAdmin()
    const db = await getDb()
    await db
      .prepare('UPDATE cohorts SET name = ?, capacity = ? WHERE id = ?')
      .bind(name.trim(), capacity, cohortId)
      .run()

    revalidateAdminAndHome()
    return { success: true }
  } catch (error) {
    return failure(error)
  }
}

export async function deleteCohort(cohortId: string): Promise<ActionResult> {
  try {
    await requireMainAdmin()
    const db = await getDb()
    // ON DELETE CASCADE removes the cohort's participants.
    await db.prepare('DELETE FROM cohorts WHERE id = ?').bind(cohortId).run()

    revalidateAdminAndHome()
    return { success: true }
  } catch (error) {
    return failure(error)
  }
}

export async function setActiveCohort(cohortId: string): Promise<ActionResult> {
  try {
    await requireMainAdmin()
    const db = await getDb()

    const exists = await db.prepare('SELECT id FROM cohorts WHERE id = ?').bind(cohortId).first()
    if (!exists) {
      throw new Error('Cohort not found')
    }

    // Deactivate the current active cohort and activate the selected one in one transaction.
    await db.batch([
      db.prepare('UPDATE cohorts SET is_active = 0 WHERE is_active = 1'),
      db.prepare('UPDATE cohorts SET is_active = 1 WHERE id = ?').bind(cohortId),
    ])

    revalidateAdminAndHome()
    return { success: true }
  } catch (error) {
    return failure(error)
  }
}

// Admin actions (main admin only)
export async function updateAdminApproval(adminId: string, isApproved: boolean): Promise<ActionResult> {
  try {
    const currentAdmin = await requireMainAdmin()
    if (adminId === currentAdmin.id) {
      throw new AuthorizationError('Cannot change your own approval')
    }

    const db = await getDb()
    const target = await db.prepare('SELECT * FROM admins WHERE id = ?').bind(adminId).first<AdminRow>()
    if (!target) {
      throw new Error('Admin not found')
    }
    if (target.is_main_admin) {
      throw new AuthorizationError('Cannot change the approval of a main admin')
    }

    await db
      .prepare('UPDATE admins SET is_approved = ? WHERE id = ?')
      .bind(isApproved ? 1 : 0, adminId)
      .run()

    revalidatePath('/admin')
    return { success: true }
  } catch (error) {
    return failure(error)
  }
}
