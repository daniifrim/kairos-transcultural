'use client'

import { useEffect, useRef, useState } from 'react'
import { Menu, X } from 'lucide-react'
import { Button } from '@/components/ui/button'

const navItems = [
  { name: 'Cursul', href: '#course' },
  { name: 'Experiența', href: '#experience' },
  { name: 'Impact', href: '#impact' },
  { name: 'Informații', href: '#details' },
  { name: 'Înscrie-te', href: '#signup' },
  { name: 'Galerie', href: '#gallery' },
  { name: 'FAQ', href: '#faq' },
]

export function Navbar() {
  const [isMobileMenuOpen, setIsMobileMenuOpen] = useState(false)
  const menuButtonRef = useRef<HTMLButtonElement>(null)

  useEffect(() => {
    if (!isMobileMenuOpen) return

    const handleKeyDown = (event: KeyboardEvent) => {
      if (event.key !== 'Escape') return
      setIsMobileMenuOpen(false)
      menuButtonRef.current?.focus()
    }

    document.addEventListener('keydown', handleKeyDown)
    return () => document.removeEventListener('keydown', handleKeyDown)
  }, [isMobileMenuOpen])

  const closeMobileMenu = () => setIsMobileMenuOpen(false)

  return (
    <header className="sticky top-0 z-40 border-b border-border bg-background/90 backdrop-blur-md">
      <nav
        aria-label="Navigare principală"
        className="container-page flex h-16 items-center justify-between"
      >
        <a href="#hero" className="rounded-md font-serif text-xl font-semibold text-foreground">
          Kairos 2027
        </a>

        <div className="hidden items-center gap-1 lg:flex">
          {navItems.map((item) => (
            <a
              key={item.name}
              href={item.href}
              className="rounded-md px-3 py-2 text-sm font-medium text-muted-foreground transition-colors duration-150 ease-out hover:text-foreground"
            >
              {item.name}
            </a>
          ))}
        </div>

        <div className="lg:hidden">
          <Button
            ref={menuButtonRef}
            variant="ghost"
            size="icon"
            className="size-11"
            aria-expanded={isMobileMenuOpen}
            aria-controls="mobile-menu"
            aria-label={isMobileMenuOpen ? 'Închide meniul' : 'Deschide meniul'}
            onClick={() => setIsMobileMenuOpen((open) => !open)}
          >
            {isMobileMenuOpen ? <X className="size-6" /> : <Menu className="size-6" />}
          </Button>
        </div>
      </nav>

      <div
        id="mobile-menu"
        hidden={!isMobileMenuOpen}
        className="absolute inset-x-0 top-full border-b border-border bg-background shadow-md animate-in fade-in slide-in-from-top-1 duration-200 ease-out lg:hidden"
      >
        <div className="container-page py-2">
          {navItems.map((item) => (
            <a
              key={item.name}
              href={item.href}
              onClick={closeMobileMenu}
              className="block rounded-md px-4 py-3 text-base font-medium text-foreground transition-colors duration-150 ease-out hover:bg-accent"
            >
              {item.name}
            </a>
          ))}
        </div>
      </div>
    </header>
  )
}
