'use client'

import { useCallback, useEffect, useRef, useState, useSyncExternalStore } from 'react'
import type { FocusEvent } from 'react'
import Image from 'next/image'
import useEmblaCarousel from 'embla-carousel-react'
import { ChevronLeft, ChevronRight, Pause, Play } from 'lucide-react'

const images = [
  { src: '/images/gallery/5e9c8aba-a499-41a1-9071-f0a9d395839c.jpg', alt: 'Kairos Transcultural 2023' },
  { src: '/images/gallery/1a79bad6-ed3a-43b8-9038-55ce8c35d47c.jpg', alt: 'Kairos Transcultural 2023' },
  { src: '/images/gallery/c8ae913b-3dc7-4937-bb7b-24b88ea0c631.jpg', alt: 'Kairos Transcultural 2023' },
  { src: '/images/gallery/110ab4e3-b146-4c50-b190-349a8ccb12cd.jpg', alt: 'Kairos Transcultural 2023' },
  { src: '/images/gallery/3dd5b201-17e4-44c6-a526-ee5c4a791f5b.jpg', alt: 'Kairos Transcultural 2023' },
  { src: '/images/gallery/dd3f4be1-c91b-40c2-bdbc-2b22a6e7700c.jpg', alt: 'Kairos Transcultural 2023' },
  { src: '/images/gallery/260f6c05-8027-42a1-ab63-fec1236ceed0.jpg', alt: 'Kairos Transcultural 2023' },
  { src: '/images/gallery/3ce8e60b-07a7-458c-9442-b27c5b967ea4.jpg', alt: 'Kairos Transcultural 2023' },
  { src: '/images/gallery/b674e5f2-44cf-4ff2-a445-fb012012f212.jpg', alt: 'Kairos Transcultural 2023' },
  { src: '/images/gallery/eeb51b17-851b-4dab-85b8-d1060163241a.jpg', alt: 'Kairos Transcultural 2023' },
  { src: '/images/gallery/c4fb9722-81ee-4f9a-bc9e-b4e9a60e1d88.jpg', alt: 'Kairos Transcultural 2023' },
  { src: '/images/gallery/f5c74fa1-49af-4bb3-8766-af9542fb55b5.jpg', alt: 'Kairos Transcultural 2023' },
  { src: '/images/gallery/20240429_092500.jpg', alt: 'Kairos Transcultural 2023' },
  { src: '/images/gallery/IMG20251214154138.jpg', alt: 'Kairos Transcultural 2023' },
  { src: '/images/gallery/IMG20251214164539.jpg', alt: 'Kairos Transcultural 2023' },
  { src: '/images/gallery/IMG20251214164738.jpg', alt: 'Kairos Transcultural 2023' },
]

const AUTOPLAY_INTERVAL_MS = 6000

const controlClassName =
  'inline-grid size-11 place-items-center rounded-full border border-sand/25 text-sand transition-colors duration-150 hover:bg-sand/10 focus-visible:outline-2 focus-visible:outline-offset-2 focus-visible:outline-brand'

const reducedMotionQuery = '(prefers-reduced-motion: reduce)'

function subscribeToReducedMotion(onChange: () => void) {
  const mediaQuery = window.matchMedia(reducedMotionQuery)
  mediaQuery.addEventListener('change', onChange)
  return () => mediaQuery.removeEventListener('change', onChange)
}

function prefersReducedMotion() {
  return window.matchMedia(reducedMotionQuery).matches
}

function subscribeToDocumentVisibility(onChange: () => void) {
  document.addEventListener('visibilitychange', onChange)
  return () => document.removeEventListener('visibilitychange', onChange)
}

function isDocumentHidden() {
  return document.hidden
}

function returnFalse() {
  return false
}

export function ImageCarousel() {
  const sectionRef = useRef<HTMLElement>(null)
  const [emblaRef, emblaApi] = useEmblaCarousel({ loop: true, align: 'center' })
  const [selectedIndex, setSelectedIndex] = useState(0)

  // Autoplay state (WCAG 2.2.2): the user's own choice wins over the reduced-motion default.
  const [userPaused, setUserPaused] = useState<boolean | null>(null)
  const [pointerInside, setPointerInside] = useState(false)
  const [focusInside, setFocusInside] = useState(false)
  const [onScreen, setOnScreen] = useState(false)
  const reducedMotion = useSyncExternalStore(subscribeToReducedMotion, prefersReducedMotion, returnFalse)
  const documentHidden = useSyncExternalStore(subscribeToDocumentVisibility, isDocumentHidden, returnFalse)

  const paused = userPaused ?? reducedMotion
  const playing = !paused && !pointerInside && !focusInside && onScreen && !documentHidden

  const scrollPrev = useCallback(() => emblaApi?.scrollPrev(), [emblaApi])
  const scrollNext = useCallback(() => emblaApi?.scrollNext(), [emblaApi])

  useEffect(() => {
    if (!emblaApi) return

    const onSelect = () => setSelectedIndex(emblaApi.selectedScrollSnap())
    emblaApi.on('select', onSelect)
    return () => {
      emblaApi.off('select', onSelect)
    }
  }, [emblaApi])

  useEffect(() => {
    const section = sectionRef.current
    if (!section) return

    const observer = new IntersectionObserver(([entry]) => setOnScreen(entry.isIntersecting))
    observer.observe(section)
    return () => observer.disconnect()
  }, [])

  useEffect(() => {
    if (!emblaApi || !playing) return

    const interval = setInterval(() => emblaApi.scrollNext(), AUTOPLAY_INTERVAL_MS)
    return () => clearInterval(interval)
  }, [emblaApi, playing])

  // Only keyboard focus pauses autoplay; a mouse click on a control already counts as pointer inside.
  const handleFocus = (event: FocusEvent<HTMLDivElement>) => {
    if (event.target.matches(':focus-visible')) setFocusInside(true)
  }

  const handleBlur = (event: FocusEvent<HTMLDivElement>) => {
    if (!event.currentTarget.contains(event.relatedTarget)) setFocusInside(false)
  }

  return (
    <section
      ref={sectionRef}
      id="gallery"
      aria-labelledby="gallery-title"
      className="section-y bg-foreground text-sand"
    >
      <div className="container-page">
        <div className="max-w-2xl">
          <p className="text-eyebrow uppercase text-brand">
            Galerie
          </p>
          <h2 id="gallery-title" className="mt-3 font-serif text-title text-sand">
            Imagini din edițiile anterioare
          </h2>
          <p className="mt-5 text-lead text-sand/70">
            Imagini din Kairos Transcultural 2023, 2024 și 2025
          </p>
        </div>

        <div
          onPointerEnter={() => setPointerInside(true)}
          onPointerLeave={() => setPointerInside(false)}
          onFocus={handleFocus}
          onBlur={handleBlur}
        >
          {/* Carousel */}
          <div className="mt-12 overflow-hidden md:mt-16" ref={emblaRef}>
            <div className="flex touch-pan-y gap-4 md:gap-6">
              {images.map((image, index) => (
                <div
                  key={index}
                  className="min-w-0 flex-[0_0_88%] md:flex-[0_0_80%] lg:flex-[0_0_72%]"
                >
                  <div className="relative aspect-[3/2] overflow-hidden rounded-2xl bg-sand/5">
                    <Image
                      src={image.src}
                      alt={image.alt}
                      fill
                      sizes="(min-width: 1024px) 830px, 88vw"
                      className="object-cover"
                    />
                  </div>
                </div>
              ))}
            </div>
          </div>

          {/* Controls */}
          <div className="mt-6 flex items-center justify-between">
            <p aria-hidden="true" className="text-sm tabular-nums text-sand/70">
              {selectedIndex + 1} / {images.length}
            </p>

            <div className="flex gap-2">
              <button
                type="button"
                className={controlClassName}
                onClick={() => setUserPaused(!paused)}
                aria-label={paused ? 'Pornește derularea automată' : 'Oprește derularea automată'}
              >
                {paused ? <Play className="size-5" /> : <Pause className="size-5" />}
              </button>
              <button
                type="button"
                className={controlClassName}
                onClick={scrollPrev}
                aria-label="Imaginea anterioară"
              >
                <ChevronLeft className="size-5" />
              </button>
              <button
                type="button"
                className={controlClassName}
                onClick={scrollNext}
                aria-label="Imaginea următoare"
              >
                <ChevronRight className="size-5" />
              </button>
            </div>
          </div>
        </div>
      </div>
    </section>
  )
}
