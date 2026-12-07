import type { Metadata } from 'next'
import {
  Navbar,
  Hero,
  VideoSection,
  KairosCourse,
  Experience,
  Impact,
  PracticalDetails,
  ImageCarousel,
  Organizers,
  FAQ,
  Footer,
} from '@/components/landing'
import { getActiveCohortStats } from '@/lib/actions'

export const revalidate = 60 // Revalidate every 60 seconds

export const metadata: Metadata = {
  alternates: { canonical: '/' },
}

export default async function Home() {
  const { confirmedCount, capacity, isFull } = await getActiveCohortStats()

  return (
    <>
      <Navbar />
      <main id="main" tabIndex={-1} className="outline-none">
        <Hero
          confirmedCount={confirmedCount}
          capacity={capacity}
          isFull={isFull}
        />
        <VideoSection />
        <KairosCourse />
        <Experience />
        <Impact />
        <PracticalDetails />
        <ImageCarousel />
        <Organizers />
        <FAQ />
      </main>
      <Footer />
    </>
  )
}
