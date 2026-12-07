import type { Metadata, Viewport } from "next"
import { Inter, Newsreader } from "next/font/google"
import { Toaster } from "@/components/ui/sonner"
import "./globals.css"

const inter = Inter({
  variable: "--font-inter",
  subsets: ["latin", "latin-ext"],
  display: "swap",
})

const newsreader = Newsreader({
  variable: "--font-newsreader",
  subsets: ["latin", "latin-ext"],
  display: "swap",
  axes: ["opsz"],
  style: ["normal"],
})

export const metadata: Metadata = {
  metadataBase: new URL(process.env.NEXT_PUBLIC_SITE_URL ?? "https://kairostranscultural.ifrim.tech"),
  title: "Kairos Transcultural 2027 | Uganda",
  description:
    "Două săptămâni în care poți să descoperi Misiunea lui Dumnezeu pentru Biserica Sa prin cursul Kairos și o experiență transculturală în triburile din Uganda.",
  keywords: [
    "Kairos",
    "misiune",
    "Uganda",
    "transcultural",
    "curs misionar",
    "Batwa",
  ],
  authors: [{ name: "Kairos Transcultural" }],
  icons: {
    icon: [
      { url: '/icon.png', type: 'image/png' },
      { url: '/favicon.ico', type: 'image/x-icon' },
    ],
  },
  openGraph: {
    title: "Kairos Transcultural 2027 | Uganda",
    description:
      "Două săptămâni în care poți să descoperi Misiunea lui Dumnezeu pentru Biserica Sa prin cursul Kairos și o experiență transculturală în triburile din Uganda.",
    url: "/",
    type: "website",
    locale: "ro_RO",
    images: [
      {
        url: '/images/og-image.jpg',
        width: 1200,
        height: 630,
        alt: 'Kairos Transcultural 2027 - Uganda Mission',
      },
    ],
    siteName: "Kairos Transcultural",
  },
  twitter: {
    card: 'summary_large_image',
    title: "Kairos Transcultural 2027 | Uganda",
    description:
      "Două săptămâni în care poți să descoperi Misiunea lui Dumnezeu pentru Biserica Sa prin cursul Kairos și o experiență transculturală în triburile din Uganda.",
    images: ['/images/og-image.jpg'],
  },
}

export const viewport: Viewport = {
  themeColor: "#ffffff",
}

export default function RootLayout({
  children,
}: Readonly<{
  children: React.ReactNode
}>) {
  return (
    <html lang="ro" className={`${inter.variable} ${newsreader.variable}`} suppressHydrationWarning>
      <body className="bg-background font-sans text-foreground antialiased" suppressHydrationWarning>
        <a
          href="#main"
          className="sr-only focus:not-sr-only focus:fixed focus:left-4 focus:top-3 focus:z-50 focus:rounded-md focus:bg-background focus:px-4 focus:py-2 focus:text-sm focus:font-medium focus:text-foreground focus:shadow-md"
        >
          Sari la conținutul principal
        </a>
        {children}
        <Toaster />
      </body>
    </html>
  )
}
