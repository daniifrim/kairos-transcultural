import { betterAuth } from 'better-auth'
import { hashPassword, verifyPassword } from 'better-auth/crypto'
import bcrypt from 'bcryptjs'
import { getDb, getEnvVar, normalizeEmail, nowIso, type D1Database } from '@/lib/db'

// Users imported from the old auth database keep their bcrypt hashes ($2a$, $2b$ or $2y$) in account.password.
const BCRYPT_PREFIXES = ['$2a$', '$2b$', '$2y$']

function isBcryptHash(hash: string): boolean {
  return BCRYPT_PREFIXES.some((prefix) => hash.startsWith(prefix))
}

// After a correct bcrypt login, store the password again in Better Auth's scrypt format.
// Each bcrypt hash has its own salt, so the old hash finds exactly one account row.
async function rehashBcryptPassword(db: D1Database, bcryptHash: string, password: string) {
  try {
    const scryptHash = await hashPassword(password)
    await db
      .prepare(
        `UPDATE "account" SET "password" = ?, "updatedAt" = ?
         WHERE "providerId" = 'credential' AND "password" = ?`
      )
      .bind(scryptHash, nowIso(), bcryptHash)
      .run()
  } catch (error) {
    console.error('Could not rehash a bcrypt password:', error)
  }
}

// Every Better Auth user gets an unapproved admins row. The main admin approves it later.
// The link between the two tables is the email address.
export async function ensurePendingAdmin(db: D1Database, user: { id: string; email: string; name: string }) {
  await db
    .prepare(
      `INSERT INTO admins (id, email, name, is_approved, is_main_admin, created_at)
       SELECT ?, ?, ?, 0, 0, ?
       WHERE NOT EXISTS (SELECT 1 FROM admins WHERE lower(trim(email)) = ?)
         AND NOT EXISTS (SELECT 1 FROM admins WHERE id = ?)`
    )
    .bind(user.id, user.email, user.name || user.email, nowIso(), normalizeEmail(user.email), user.id)
    .run()
}

function createAuth(db: D1Database, secret: string | undefined, baseURL: string | undefined) {
  return betterAuth({
    database: db,
    secret,
    baseURL,
    advanced: {
      database: {
        // Same id format (UUID) as the imported rows.
        generateId: () => crypto.randomUUID(),
      },
    },
    emailAndPassword: {
      enabled: true,
      // The old auth provider allowed 6 characters, and the signup form uses minLength={6}.
      minPasswordLength: 6,
      password: {
        hash: (password) => hashPassword(password),
        verify: async ({ hash, password }) => {
          if (isBcryptHash(hash)) {
            const valid = await bcrypt.compare(password, hash)
            if (valid) await rehashBcryptPassword(db, hash, password)
            return valid
          }
          return verifyPassword({ hash, password })
        },
      },
      sendResetPassword: async ({ user, url }) => {
        // TODO: wire transactional email provider
        console.info('[TODO: send password reset email]', { email: user.email, url })
      },
    },
    databaseHooks: {
      user: {
        create: {
          after: async (user) => {
            try {
              await ensurePendingAdmin(db, user)
            } catch (error) {
              // The signup page calls registerPendingAdmin() as a second path.
              console.error('Could not create the admins row for a new user:', error)
            }
          },
        },
      },
    },
  })
}

type Auth = ReturnType<typeof createAuth>

// One Better Auth instance per D1 binding (the binding is stable inside a Worker isolate).
const authByDb = new WeakMap<D1Database, Auth>()

export async function getAuth(): Promise<Auth> {
  const db = await getDb()
  let auth = authByDb.get(db)
  if (!auth) {
    auth = createAuth(db, await getEnvVar('BETTER_AUTH_SECRET'), await getEnvVar('BETTER_AUTH_URL'))
    authByDb.set(db, auth)
  }
  return auth
}
