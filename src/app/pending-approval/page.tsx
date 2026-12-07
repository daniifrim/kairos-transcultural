'use client'

import { Button } from '@/components/ui/button'
import { Card, CardContent, CardDescription, CardHeader, CardTitle } from '@/components/ui/card'
import { authClient } from '@/lib/auth-client'
import { useRouter } from 'next/navigation'
import { Clock } from 'lucide-react'

export default function PendingApprovalPage() {
  const router = useRouter()

  const handleLogout = async () => {
    await authClient.signOut()
    router.push('/login')
  }

  return (
    <main id="main" tabIndex={-1} className="grid min-h-dvh place-items-center bg-sand px-4 py-12 outline-none">
      <Card className="w-full max-w-md">
        <CardHeader className="text-center">
          <div className="mx-auto mb-4 grid size-12 place-items-center rounded-full bg-accent">
            <Clock className="size-6 text-primary-ink" />
          </div>
          <CardTitle className="text-xl font-semibold"><h1>În așteptare</h1></CardTitle>
          <CardDescription>
            Contul tău așteaptă aprobarea administratorului principal.
          </CardDescription>
        </CardHeader>
        <CardContent className="text-center">
          <p className="text-sm text-muted-foreground mb-6">
            Vei primi acces după ce un administrator îți aprobă contul. 
            Te rugăm să revii mai târziu sau să contactezi administratorul.
          </p>
          <Button variant="outline" onClick={handleLogout}>
            Deconectare
          </Button>
        </CardContent>
      </Card>
    </main>
  )
}
