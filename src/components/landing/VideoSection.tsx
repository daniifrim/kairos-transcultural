export function VideoSection() {
  return (
    <section id="video" className="section-y bg-sand">
      <div className="container-page">
        <div className="max-w-2xl">
          <p className="text-eyebrow uppercase text-primary-ink">
            Experimentează Misiunea în Mod Practic
          </p>
          <h2 className="mt-3 font-serif text-title text-foreground">
            Kairos Transcultural
          </h2>

          <p className="mt-5 text-lead text-muted-foreground">
            Experimentează frumusețea și profunzimea misiunii creștine. Apropie-te de o
            cultură diferită, câștigă o înțelegere mai profundă a aspectelor teoretice și
            practice ale muncii de misiune și conectează-te cu oameni care se închină în
            moduri unice și inspiratoare.
          </p>
        </div>

        {/* YouTube Video Embed */}
        <div className="relative mt-12 aspect-video overflow-hidden rounded-2xl bg-foreground/5 md:mt-16">
          <iframe
            className="absolute inset-0 size-full"
            src="https://www.youtube-nocookie.com/embed/MX4TwS69Rxk?rel=0"
            title="Kairos Transcultural Promo"
            loading="lazy"
            allow="accelerometer; autoplay; clipboard-write; encrypted-media; gyroscope; picture-in-picture"
            allowFullScreen
          />
        </div>
      </div>
    </section>
  )
}
