// App types. D1 stores booleans as 0/1 and tally_data as a JSON string;
// src/lib/db.ts converts rows to these shapes.

export type ParticipantStatus = 'expressed_interest' | 'confirmed' | 'denied'

export interface Cohort {
  id: string
  name: string
  is_active: boolean
  capacity: number
  created_at: string
}

export interface Participant {
  id: string
  cohort_id: string
  name: string
  contact: string
  status: ParticipantStatus
  form_completed: boolean
  tally_data: TallyFormData | null
  // NULL for rows that the Tally webhook created or whose admin was deleted.
  added_by: string | null
  created_at: string
  updated_at: string
}

export interface Admin {
  id: string
  email: string
  name: string
  is_approved: boolean
  is_main_admin: boolean
  created_at: string
}

export interface TallyFormData {
  name: string
  age: string
  gender: string
  phone: string
  email: string
  passport: string
  plane_ticket_url?: string
  church: string
  country: string
  previous_kairos: boolean
  allergies?: string
  other_info?: string
  submitted_at: string
}
