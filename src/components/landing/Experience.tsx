import Image from 'next/image'

export function Experience() {
  return (
    <section id="experience" className="section-y bg-sand">
      <div className="container-page grid items-center gap-12 lg:grid-cols-2 lg:gap-16">
        {/* Image */}
        <div className="relative order-2 aspect-[4/3] overflow-hidden rounded-2xl bg-muted lg:order-1">
          <Image
            src="/images/batwa-tribe.avif"
            alt="Experiență transculturală în tribul Batwa"
            fill
            sizes="(min-width: 1024px) 544px, 100vw"
            className="object-cover"
          />
        </div>

        {/* Content */}
        <div className="order-1 max-w-2xl lg:order-2">
          <p className="text-eyebrow uppercase text-primary-ink">
            Practica
          </p>
          <h2 className="mt-3 font-serif text-title text-foreground">
            Experiență transculturală în tribul Batwa
          </h2>
          <p className="mt-6 font-serif text-2xl leading-snug text-foreground">
            Cum poți înțelege o lume pe care nu ai văzut-o?
          </p>
          <p className="mt-4 text-lead text-muted-foreground">
            Experiența transculturală în triburile Batwa din Uganda te va ajuta 
            să aprofundezi toate cele învățate în cursul Kairos. Vei avea 
            oportunitatea de a te conecta cu o comunitate unică, de a învăța 
            despre cultura lor și de a experimenta misiunea în mod practic.
          </p>
        </div>
      </div>
    </section>
  )
}
