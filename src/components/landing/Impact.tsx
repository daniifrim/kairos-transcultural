import { Heart, Target, Users, Compass } from 'lucide-react'

const impacts = [
  {
    icon: Heart,
    title: 'Transformare personală',
    description: 'O schimbare profundă în perspectiva ta asupra misiunii',
  },
  {
    icon: Target,
    title: 'Claritate în chemarea',
    description: 'Înțelege locul tău în planul lui Dumnezeu',
  },
  {
    icon: Users,
    title: 'Comunitate',
    description: 'Conectează-te cu alți creștini pasionați de misiune',
  },
  {
    icon: Compass,
    title: 'Direcție',
    description: 'Pași concreți pentru implicare în misiune',
  },
]

export function Impact() {
  return (
    <section id="impact" className="section-y bg-background">
      <div className="container-page">
        <div className="max-w-2xl">
          <p className="text-eyebrow uppercase text-primary-ink">
            Alinează-ți viața cu Dumnezeu și misiunea Sa
          </p>
          <h2 className="mt-3 font-serif text-title text-foreground">
            Impactul cursului Kairos
          </h2>

          <p className="mt-5 text-lead text-muted-foreground [&_strong]:font-semibold [&_strong]:text-foreground">
            Kairos este un curs interactiv ce cuprinde{' '}
            <strong>nouă sesiuni despre misiunea creștină mondială și locală</strong>. 
            Este conceput pentru a educa, inspira și provoca creștinii la o participare 
            activă și semnificativă la viziunea lui Dumnezeu de răscumpărare a întregii omeniri.
          </p>
        </div>

        <div className="relative mt-12 aspect-video overflow-hidden rounded-2xl bg-muted md:mt-16">
          <iframe
            className="absolute inset-0 size-full"
            src="https://www.youtube-nocookie.com/embed/AWqUW11QDco"
            title="Impactul cursului Kairos"
            loading="lazy"
            allow="accelerometer; autoplay; clipboard-write; encrypted-media; gyroscope; picture-in-picture"
            allowFullScreen
          />
        </div>

        <div className="mt-12 grid gap-x-8 gap-y-10 sm:grid-cols-2 md:mt-16 lg:grid-cols-4">
          {impacts.map((item) => (
            <div key={item.title} className="border-t border-border pt-5">
              <div className="flex items-center gap-3">
                <item.icon className="size-5 text-brand" />
                <h3 className="text-base font-semibold text-foreground">{item.title}</h3>
              </div>
              <p className="mt-2 text-sm leading-relaxed text-muted-foreground">{item.description}</p>
            </div>
          ))}
        </div>
      </div>
    </section>
  )
}
