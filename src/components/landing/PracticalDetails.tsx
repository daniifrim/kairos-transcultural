import { FileText, Calendar, Euro, Clock } from 'lucide-react'
import { Button } from '@/components/ui/button'

const details = [
  {
    icon: Calendar,
    title: 'Perioada',
    description: 'Două săptămâni intensive în Uganda',
  },
  {
    icon: Clock,
    title: 'Program',
    description: 'Cursul Kairos + Experiență practică în triburile Batwa',
  },
  {
    icon: Euro,
    title: 'Investiție',
    description: 'Detalii complete despre costuri în documentul de informații',
  },
]

export function PracticalDetails() {
  return (
    <section id="details" className="section-y bg-sand">
      <div className="container-page">
        <div className="max-w-2xl">
          <p className="text-eyebrow uppercase text-primary-ink">
            Logistică
          </p>
          <h2 className="mt-3 font-serif text-title text-foreground">
            Detalii Practice
          </h2>
          <p className="mt-5 text-lead text-muted-foreground">
            Toate informațiile importante despre costuri, program și pregătire
          </p>
        </div>

        {/* Details Grid */}
        <div className="mt-12 grid gap-4 md:mt-16 md:grid-cols-3 md:gap-6">
          {details.map((detail) => (
            <div
              key={detail.title}
              className="rounded-xl border border-border bg-card p-6 md:p-8"
            >
              <detail.icon className="size-6 text-brand" />
              <h3 className="mt-5 text-base font-semibold text-foreground">
                {detail.title}
              </h3>
              <p className="mt-2 text-muted-foreground">{detail.description}</p>
            </div>
          ))}
        </div>

        {/* CTA */}
        <div className="mt-10">
          <Button size="lg" asChild>
            <a
              href="https://docs.google.com/document/d/1HEFN-WL13Zfssj022pHLFh-V_ogp6T0SWgFdlMthHw8/edit?usp=sharing"
              target="_blank"
              rel="noopener noreferrer"
            >
              <FileText className="size-4" />
              Document cu Informații Complete
              <span className="sr-only"> (se deschide într-o filă nouă)</span>
            </a>
          </Button>
        </div>
      </div>
    </section>
  )
}
