import { Card, CardContent, CardHeader, CardTitle } from '@/components/ui/card'
import { Users, UserCheck, FileCheck, TrendingUp } from 'lucide-react'

interface StatsCardsProps {
  confirmedCount: number
  expressedInterestCount: number
  formCompletedCount: number
  capacity: number
}

export function StatsCards({
  confirmedCount,
  expressedInterestCount,
  formCompletedCount,
  capacity,
}: StatsCardsProps) {
  const stats = [
    {
      title: 'Confirmați',
      value: confirmedCount,
      subtitle: `din ${capacity} locuri`,
      icon: UserCheck,
    },
    {
      title: 'Exprimat interes',
      value: expressedInterestCount,
      subtitle: 'în așteptare',
      icon: Users,
    },
    {
      title: 'Formular completat',
      value: formCompletedCount,
      subtitle: 'din toți participanții',
      icon: FileCheck,
    },
    {
      title: 'Rata de ocupare',
      value: `${capacity > 0 ? Math.round((confirmedCount / capacity) * 100) : 0}%`,
      subtitle: 'completat',
      icon: TrendingUp,
    },
  ]

  return (
    <div className="grid grid-cols-1 gap-4 sm:grid-cols-2 lg:grid-cols-4">
      {stats.map((stat) => (
        <Card key={stat.title}>
          <CardHeader className="flex flex-row items-center justify-between pb-2">
            <CardTitle className="text-sm font-medium text-muted-foreground">
              {stat.title}
            </CardTitle>
            <div className="grid size-9 place-items-center rounded-lg bg-accent">
              <stat.icon className="size-4 text-primary-ink" />
            </div>
          </CardHeader>
          <CardContent>
            <div className="text-3xl font-semibold tabular-nums">{stat.value}</div>
            <p className="mt-1 text-xs text-muted-foreground">{stat.subtitle}</p>
          </CardContent>
        </Card>
      ))}
    </div>
  )
}
