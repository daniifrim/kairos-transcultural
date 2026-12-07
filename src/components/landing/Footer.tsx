import Image from 'next/image'
import Link from 'next/link'

export function Footer() {
  return (
    <footer className="bg-sand py-14 md:py-16">
      <div className="container-page flex flex-col items-center gap-8 text-center">
        <p className="font-serif text-2xl font-medium text-primary">Kairos Transcultural</p>

        <div className="flex flex-wrap items-center justify-center gap-10">
          <Image
            src="/images/apme-logo.png"
            alt="APME"
            width={640}
            height={232}
            className="h-12 w-auto md:h-14"
          />
          <Image
            src="/images/tlf-logo.png"
            alt="TLF"
            width={480}
            height={372}
            className="h-12 w-auto md:h-14"
          />
        </div>

        <div>
          <p className="text-sm text-primary-ink">
            © {new Date().getFullYear()} Kairos Transcultural. Toate drepturile rezervate.
          </p>
          <Link
            href="/admin"
            className="mt-2 inline-block rounded-sm text-xs text-primary-ink underline-offset-4 hover:underline"
          >
            Admin
          </Link>
        </div>
      </div>
    </footer>
  )
}
