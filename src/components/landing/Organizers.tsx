import Image from 'next/image'
import { Button } from '@/components/ui/button'
import { MessageCircle } from 'lucide-react'

const organizers = [
  {
    name: 'Florin Bucur',
    title: 'Coordonator bază misionară, Uganda',
    description:
      'Misionar responsabil de baza misionară din Uganda, cu peste 12 ani de experiență pe teren.',
    phone: '+447463913927',
    image: '/images/florin.webp',
  },
  {
    name: 'Ionuț Bălan',
    title: 'Mobilizare APME & facilitator Kairos',
    description:
      'Lider în echipa de mobilizare APME, inițiator și principal facilitator al cursului Kairos în Uganda.',
    phone: '+40755673079',
    image: '/images/ionut.webp',
  },
]

export function Organizers() {
  return (
    <section id="organizers" className="section-y bg-sand">
      <div id="signup"></div>
      <div className="container-page">
        <div className="max-w-2xl">
          <p className="text-eyebrow uppercase text-primary-ink">
            Contact
          </p>
          <h2 className="mt-3 font-serif text-title text-foreground">
            Organizatorii principali
          </h2>
          <p className="mt-5 text-lead text-muted-foreground">
            Ia legătura cu persoanele cheie pentru a-ți exprima interesul pentru curs și călătoria în Uganda.
          </p>
        </div>

        <div className="mt-12 grid gap-6 md:mt-16 md:grid-cols-2">
          {organizers.map((person) => (
            <div
              key={person.name}
              className="flex flex-col overflow-hidden rounded-xl border border-border bg-card"
            >
              <div className="relative aspect-[4/3] overflow-hidden bg-muted">
                <Image
                  src={person.image}
                  alt={`Portret ${person.name}`}
                  fill
                  sizes="(min-width: 768px) 544px, 100vw"
                  className="object-cover object-[50%_30%]"
                />
              </div>

              <div className="flex flex-1 flex-col p-6 md:p-8">
                <h3 className="font-serif text-2xl font-medium text-foreground">{person.name}</h3>
                <p className="mt-1 text-sm font-medium text-primary-ink">{person.title}</p>
                <p className="mt-4 text-muted-foreground">{person.description}</p>

                <div className="mt-auto pt-6">
                  <Button
                    size="lg"
                    className="bg-green-700 text-white hover:bg-green-800"
                    asChild
                  >
                    <a
                      href={`https://wa.me/${person.phone.replace(/[^0-9]/g, '')}`}
                      target="_blank"
                      rel="noopener noreferrer"
                    >
                      <MessageCircle className="size-4" />
                      Contactează {person.name}
                      <span className="sr-only"> (se deschide într-o filă nouă)</span>
                    </a>
                  </Button>
                </div>
              </div>
            </div>
          ))}
        </div>
      </div>
    </section>
  )
}
