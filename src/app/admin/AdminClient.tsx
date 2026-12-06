'use client'

import { useState } from 'react'
import { AdminDashboard } from '@/components/admin/AdminDashboard'
import { Admin, Cohort, Participant } from '@/types/database'

interface AdminClientProps {
  admin: Admin
  activeCohort: Cohort | null
  initialCohorts: Cohort[]
  initialParticipants: Participant[]
  allAdmins: Admin[]
}

// Holds the cohorts and participants that AdminDashboard edits in place.
// When router.refresh() brings new server data, the state takes the new data.
export function AdminClient({
  admin,
  activeCohort,
  initialCohorts,
  initialParticipants,
  allAdmins,
}: AdminClientProps) {
  const [cohorts, setCohorts] = useState(initialCohorts)
  const [participants, setParticipants] = useState(initialParticipants)
  const [serverCohorts, setServerCohorts] = useState(initialCohorts)
  const [serverParticipants, setServerParticipants] = useState(initialParticipants)

  if (initialCohorts !== serverCohorts) {
    setServerCohorts(initialCohorts)
    setCohorts(initialCohorts)
  }
  if (initialParticipants !== serverParticipants) {
    setServerParticipants(initialParticipants)
    setParticipants(initialParticipants)
  }

  return (
    <AdminDashboard
      admin={admin}
      activeCohort={activeCohort}
      cohorts={cohorts}
      setCohorts={setCohorts}
      participants={participants}
      setParticipants={setParticipants}
      allAdmins={allAdmins}
    />
  )
}
