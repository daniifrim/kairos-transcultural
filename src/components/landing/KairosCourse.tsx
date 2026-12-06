import Image from 'next/image'
import { BookOpen, Globe, History, Users } from 'lucide-react'

const dimensions = [
  {
    icon: BookOpen,
    title: 'Biblică',
    description: 'Fundamentul scriptural al misiunii lui Dumnezeu',
  },
  {
    icon: History,
    title: 'Istorică',
    description: 'Evoluția mișcării misionare de-a lungul secolelor',
  },
  {
    icon: Globe,
    title: 'Strategică',
    description: 'Abordări eficiente pentru împlinirea Marii Trimiteri',
  },
  {
    icon: Users,
    title: 'Culturală',
    description: 'Înțelegerea și comunicarea între culturi diferite',
  },
]

export function KairosCourse() {
  return (
    <section id="course" className="section-y bg-background">
      <div className="container-page grid items-center gap-12 lg:grid-cols-2 lg:gap-16">
        {/* Content */}
        <div>
          <div className="max-w-2xl">
            <p className="text-eyebrow uppercase text-primary-ink">
              Teoria
            </p>
            <h2 className="mt-3 font-serif text-title text-foreground">
              Cursul Kairos
            </h2>
            <p className="mt-5 text-lead text-muted-foreground [&_strong]:font-semibold [&_strong]:text-foreground">
              Concentrându-se pe dimensiunea{' '}
              <strong>biblică</strong>, <strong>istorică</strong>,{' '}
              <strong>strategică</strong> și <strong>culturală</strong>{' '}
              a misiunii, Kairos este un curs interactiv care cuprinde nouă sesiuni.
            </p>
          </div>

          <div className="mt-10 grid gap-x-8 gap-y-6 sm:grid-cols-2">
            {dimensions.map((dim) => (
              <div key={dim.title} className="border-t border-border pt-5">
                <div className="flex items-center gap-3">
                  <dim.icon className="size-5 text-brand" />
                  <h3 className="text-base font-semibold text-foreground">{dim.title}</h3>
                </div>
                <p className="mt-2 text-sm leading-relaxed text-muted-foreground">{dim.description}</p>
              </div>
            ))}
          </div>
        </div>

        {/* Image */}
        <div className="relative aspect-[4/3] overflow-hidden rounded-2xl bg-muted">
          <Image
            src="/images/kairos-course.webp"
            alt="Studiu Kairos"
            fill
            sizes="(min-width: 1024px) 544px, 100vw"
            className="object-cover"
          />
        </div>
      </div>
    </section>
  )
}
