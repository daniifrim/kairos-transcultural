'use client'

import { useState } from 'react'
import Link from 'next/link'
import { Button } from '@/components/ui/button'
import { Card, CardContent, CardDescription, CardHeader, CardTitle } from '@/components/ui/card'
import { Input } from '@/components/ui/input'
import { Label } from '@/components/ui/label'
import { authClient } from '@/lib/auth-client'
import { registerPendingAdmin } from '@/lib/actions'
import { useRouter } from 'next/navigation'
import { toast } from 'sonner'

export default function SignupPage() {
  const router = useRouter()
  const [email, setEmail] = useState('')
  const [password, setPassword] = useState('')
  const [name, setName] = useState('')
  const [loading, setLoading] = useState(false)
  const [error, setError] = useState<string | null>(null)

  const showError = (message: string) => {
    toast.error(message)
    setError(message)
  }

  const handleSignup = async (e: React.FormEvent) => {
    e.preventDefault()
    if (!email || !password || !name) return

    setError(null)
    setLoading(true)

    // Create auth user. Better Auth signs the user in and its user.create hook adds the admins row.
    const { data: authData, error: authError } = await authClient.signUp.email({
      email,
      password,
      name,
    })

    if (authError) {
      setLoading(false)
      showError(authError.message || 'Eroare la crearea utilizatorului')
      return
    }

    if (!authData?.user) {
      setLoading(false)
      showError('Eroare la crearea utilizatorului')
      return
    }

    // Make sure the admin record exists (pending approval by the main admin)
    const adminResult = await registerPendingAdmin(name)

    setLoading(false)

    if (!adminResult.success) {
      showError('Eroare la crearea înregistrării de admin')
      return
    }

    toast.success('Cont creat! Așteaptă aprobarea administratorului principal.')
    router.push('/pending-approval')
  }

  return (
    <main id="main" tabIndex={-1} className="grid min-h-dvh place-items-center bg-sand px-4 py-12 outline-none">
      <Card className="w-full max-w-md">
        <CardHeader className="text-center">
          <CardTitle className="text-xl font-semibold"><h1>Creează Cont Admin</h1></CardTitle>
          <CardDescription>
            Înregistrează-te pentru a deveni administrator
          </CardDescription>
        </CardHeader>
        <CardContent>
          <form onSubmit={handleSignup} className="space-y-4">
            <div className="space-y-2">
              <Label htmlFor="name">Nume</Label>
              <Input
                id="name"
                type="text"
                autoComplete="name"
                placeholder="Numele tău"
                value={name}
                onChange={(e) => setName(e.target.value)}
                required
              />
            </div>
            <div className="space-y-2">
              <Label htmlFor="email">Email</Label>
              <Input
                id="email"
                type="email"
                autoComplete="email"
                placeholder="nume@exemplu.com"
                value={email}
                onChange={(e) => setEmail(e.target.value)}
                required
              />
            </div>
            <div className="space-y-2">
              <Label htmlFor="password">Parolă</Label>
              <Input
                id="password"
                type="password"
                autoComplete="new-password"
                placeholder="••••••••"
                value={password}
                onChange={(e) => setPassword(e.target.value)}
                required
                minLength={6}
              />
            </div>
            {error && (
              <p role="alert" className="text-sm text-destructive">
                {error}
              </p>
            )}
            <Button type="submit" size="lg" className="w-full" disabled={loading}>
              {loading ? 'Se creează...' : 'Creează Cont'}
            </Button>
          </form>

          <p className="text-sm text-muted-foreground text-center mt-4">
            Contul va necesita aprobarea administratorului principal.
          </p>
          
          <div className="text-center mt-4">
            <Link href="/login" className="text-sm text-primary-ink underline-offset-4 hover:underline">
              Ai deja cont? Conectează-te
            </Link>
          </div>
        </CardContent>
      </Card>
    </main>
  )
}
