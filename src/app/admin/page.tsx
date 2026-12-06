import { redirect } from 'next/navigation'
import { getAdminDashboardData } from '@/lib/actions'
import { getSessionAdmin } from '@/lib/session'
import { AdminClient } from './AdminClient'

export const dynamic = 'force-dynamic'

export default async function AdminPage() {
  // Verify the Better Auth session and the approval on the server, before anything renders.
  const { user, admin } = await getSessionAdmin()
  if (!user) {
    redirect('/login')
  }
  if (!admin?.is_approved) {
    redirect('/pending-approval')
  }

  const data = await getAdminDashboardData()

  return (
    <AdminClient
      admin={data.admin}
      activeCohort={data.activeCohort}
      initialCohorts={data.cohorts}
      initialParticipants={data.participants}
      allAdmins={data.allAdmins}
    />
  )
}
