import { getCloudflareContext } from '@opennextjs/cloudflare'
import type { Admin, Cohort, Participant, ParticipantStatus, TallyFormData } from '@/types/database'

// The subset of the Cloudflare D1 API that this app uses.
export interface D1Result<T = Record<string, unknown>> {
  results: T[]
  success: boolean
  meta: { changes: number; last_row_id: number }
}

export interface D1PreparedStatement {
  bind(...values: unknown[]): D1PreparedStatement
  first<T = Record<string, unknown>>(): Promise<T | null>
  all<T = Record<string, unknown>>(): Promise<D1Result<T>>
  run<T = Record<string, unknown>>(): Promise<D1Result<T>>
}

export interface D1Database {
  prepare(query: string): D1PreparedStatement
  batch<T = unknown>(statements: D1PreparedStatement[]): Promise<D1Result<T>[]>
  exec(query: string): Promise<unknown>
}

type EnvVarName = 'BETTER_AUTH_SECRET' | 'BETTER_AUTH_URL' | 'OPENROUTER_API_KEY' | 'NEXT_PUBLIC_SITE_URL'

type AppEnv = Partial<Record<EnvVarName, string>> & { DB?: D1Database }

async function getAppEnv(): Promise<AppEnv> {
  const { env } = await getCloudflareContext({ async: true })
  return env as unknown as AppEnv
}

export async function getDb(): Promise<D1Database> {
  const env = await getAppEnv()
  if (!env.DB) {
    throw new Error('The D1 binding "DB" is missing. Check wrangler.jsonc.')
  }
  return env.DB
}

// Reads a secret or variable from the Worker env first, then from process.env (next dev, next build).
export async function getEnvVar(name: EnvVarName): Promise<string | undefined> {
  try {
    const value = (await getAppEnv())[name]
    if (value) return value
  } catch {
    // No Cloudflare context (for example during a plain Node.js build).
  }
  return process.env[name] || undefined
}

export function nowIso(): string {
  return new Date().toISOString()
}

export function normalizeEmail(email: string): string {
  return email.trim().toLowerCase()
}

// Raw rows as SQLite returns them: booleans are 0/1 and tally_data is a JSON string.
export interface CohortRow {
  id: string
  name: string
  is_active: number
  capacity: number
  created_at: string
}

export interface AdminRow {
  id: string
  email: string
  name: string
  is_approved: number
  is_main_admin: number
  created_at: string
}

export interface ParticipantRow {
  id: string
  cohort_id: string
  name: string
  contact: string
  status: ParticipantStatus
  form_completed: number
  tally_data: string | null
  added_by: string | null
  created_at: string
  updated_at: string
}

export function toCohort(row: CohortRow): Cohort {
  return {
    id: row.id,
    name: row.name,
    is_active: Boolean(row.is_active),
    capacity: row.capacity,
    created_at: row.created_at,
  }
}

export function toAdmin(row: AdminRow): Admin {
  return {
    id: row.id,
    email: row.email,
    name: row.name,
    is_approved: Boolean(row.is_approved),
    is_main_admin: Boolean(row.is_main_admin),
    created_at: row.created_at,
  }
}

function parseTallyData(value: string | null): TallyFormData | null {
  if (!value) return null
  try {
    return JSON.parse(value) as TallyFormData
  } catch {
    return null
  }
}

export function toParticipant(row: ParticipantRow): Participant {
  return {
    id: row.id,
    cohort_id: row.cohort_id,
    name: row.name,
    contact: row.contact,
    status: row.status,
    form_completed: Boolean(row.form_completed),
    tally_data: parseTallyData(row.tally_data),
    added_by: row.added_by,
    created_at: row.created_at,
    updated_at: row.updated_at,
  }
}
