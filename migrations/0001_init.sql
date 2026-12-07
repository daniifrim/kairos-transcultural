-- App tables, ported from supabase/migrations/001_initial_schema.sql and
-- 002_add_single_active_cohort_constraint.sql.
-- SQLite has no uuid, boolean, enum, timestamptz or jsonb types:
--   uuid        -> TEXT (the app generates ids with crypto.randomUUID())
--   boolean     -> INTEGER 0/1
--   enum        -> TEXT with a CHECK constraint
--   timestamptz -> TEXT, ISO-8601 UTC
--   jsonb       -> TEXT (JSON string)
-- Row Level Security has no D1 equivalent. src/lib/actions.ts checks every rule on the server.

CREATE TABLE cohorts (
  id TEXT PRIMARY KEY,
  name TEXT NOT NULL,
  is_active INTEGER NOT NULL DEFAULT 0 CHECK (is_active IN (0, 1)),
  capacity INTEGER NOT NULL DEFAULT 30,
  created_at TEXT NOT NULL DEFAULT (strftime('%Y-%m-%dT%H:%M:%fZ', 'now'))
);

CREATE TABLE admins (
  id TEXT PRIMARY KEY,
  email TEXT UNIQUE NOT NULL,
  name TEXT NOT NULL,
  is_approved INTEGER NOT NULL DEFAULT 0 CHECK (is_approved IN (0, 1)),
  is_main_admin INTEGER NOT NULL DEFAULT 0 CHECK (is_main_admin IN (0, 1)),
  created_at TEXT NOT NULL DEFAULT (strftime('%Y-%m-%dT%H:%M:%fZ', 'now'))
);

CREATE TABLE participants (
  id TEXT PRIMARY KEY,
  cohort_id TEXT REFERENCES cohorts(id) ON DELETE CASCADE,
  name TEXT NOT NULL,
  contact TEXT NOT NULL,
  status TEXT NOT NULL DEFAULT 'expressed_interest'
    CHECK (status IN ('expressed_interest', 'confirmed', 'denied')),
  form_completed INTEGER NOT NULL DEFAULT 0 CHECK (form_completed IN (0, 1)),
  tally_data TEXT,
  added_by TEXT REFERENCES admins(id) ON DELETE SET NULL,
  created_at TEXT NOT NULL DEFAULT (strftime('%Y-%m-%dT%H:%M:%fZ', 'now')),
  updated_at TEXT NOT NULL DEFAULT (strftime('%Y-%m-%dT%H:%M:%fZ', 'now'))
);

CREATE INDEX idx_participants_cohort ON participants(cohort_id);
CREATE INDEX idx_participants_status ON participants(status);
CREATE INDEX idx_cohorts_active ON cohorts(is_active);
CREATE INDEX idx_admins_email ON admins(email);

-- Only one cohort can be active at a time.
CREATE UNIQUE INDEX idx_cohorts_single_active ON cohorts (is_active) WHERE is_active = 1;
