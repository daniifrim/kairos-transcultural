'use client'

import { useEffect, useRef, useState } from 'react'

interface YouTubeEmbedProps {
  src: string
  title: string
}

// Native loading="lazy" lets Chromium fetch iframes up to ~3000px below the fold, which pulls
// about 1MB of YouTube JS on first paint. Mount the iframe only when it is close to the viewport.
const NEAR_VIEWPORT_MARGIN = '400px 0px'

export function YouTubeEmbed({ src, title }: YouTubeEmbedProps) {
  const containerRef = useRef<HTMLDivElement>(null)
  const [isNearViewport, setIsNearViewport] = useState(false)

  useEffect(() => {
    const container = containerRef.current
    if (!container) return

    const observer = new IntersectionObserver(
      ([entry]) => {
        if (!entry.isIntersecting) return
        setIsNearViewport(true)
        observer.disconnect()
      },
      { rootMargin: NEAR_VIEWPORT_MARGIN }
    )

    observer.observe(container)
    return () => observer.disconnect()
  }, [])

  return (
    <div ref={containerRef} className="absolute inset-0">
      {isNearViewport && (
        <iframe
          className="size-full"
          src={src}
          title={title}
          loading="lazy"
          allow="accelerometer; autoplay; clipboard-write; encrypted-media; gyroscope; picture-in-picture"
          allowFullScreen
        />
      )}
    </div>
  )
}
