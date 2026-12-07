import Image from 'next/image'
import Link from 'next/link'
import { Info } from 'lucide-react'
import { Button } from '@/components/ui/button'

interface HeroProps {
  confirmedCount: number
  capacity: number
  isFull: boolean
}

export function Hero({ confirmedCount, capacity, isFull }: HeroProps) {
  const ratio = capacity > 0 ? Math.min(confirmedCount / capacity, 1) : 0

  return (
    <section id="hero" className="grid bg-background lg:min-h-[calc(100svh-4rem)] lg:grid-cols-2">
      {/* Photo: first on mobile, right half on desktop. It is the LCP element, so it never animates. */}
      <div className="relative h-[40svh] min-h-64 bg-muted lg:order-last lg:h-auto">
        <Image
          src="/images/hero-boat.webp"
          alt=""
          fill
          preload
          sizes="(min-width: 1024px) 50vw, 100vw"
          className="object-cover"
        />
      </div>

      {/* Text: the left padding (100% = this grid cell, half the viewport) puts the H1 on the container edge, in line with the navbar wordmark. */}
      <div className="flex items-center px-4 py-12 sm:px-6 md:py-16 lg:py-20 lg:pr-16 lg:pl-[max(2rem,calc(100%-34rem))]">
        <div className="w-full max-w-xl motion-safe:animate-in motion-safe:fade-in motion-safe:slide-in-from-bottom-2 motion-safe:duration-500 motion-safe:ease-out">
          <h1 className="font-serif text-display text-foreground">
            Kairos Transcultural 2027
          </h1>

          <p className="mt-6 text-lead text-muted-foreground">
            Două săptămâni în care poți{' '}
            <span className="font-medium text-primary-ink">
              să descoperi Misiunea lui Dumnezeu pentru Biserica Sa
            </span>{' '}
            prin cursul Kairos și o experiență transculturală în triburile din Uganda.
          </p>

          <div className="mt-8 max-w-xs">
            <p className="text-lg font-medium text-foreground">
              Locuri ocupate:{' '}
              <span
                className={`tabular-nums font-semibold ${isFull ? 'text-destructive' : 'text-primary-ink'}`}
              >
                {confirmedCount}
              </span>
              <span className="tabular-nums text-muted-foreground"> / {capacity}</span>
            </p>
            <div aria-hidden="true" className="mt-3 h-1 overflow-hidden rounded-full bg-sand">
              <div
                className="h-full origin-left rounded-full bg-brand"
                style={{ transform: `scaleX(${ratio})` }}
              />
            </div>
          </div>

          {isFull ? (
            <div className="mt-10 inline-block rounded-xl bg-destructive px-6 py-4 text-white">
              <p className="text-xl font-semibold">Locuri epuizate</p>
              <p className="mt-1 text-sm">Toate locurile au fost ocupate</p>
            </div>
          ) : (
            <div className="mt-10 flex flex-col gap-3 sm:flex-row">
              <Button size="lg" asChild>
                <Link href="#signup">Înscrie-te acum</Link>
              </Button>
              <Button size="lg" variant="outline" asChild>
                <a
                  href="https://docs.google.com/document/d/1HEFN-WL13Zfssj022pHLFh-V_ogp6T0SWgFdlMthHw8/edit?usp=sharing"
                  target="_blank"
                  rel="noopener noreferrer"
                >
                  <Info />
                  Mai multe informații
                  <span className="sr-only"> (se deschide într-o filă nouă)</span>
                </a>
              </Button>
            </div>
          )}
        </div>
      </div>
    </section>
  )
}
