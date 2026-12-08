import type { Metadata } from 'next'
import { Cormorant_Garamond, Plus_Jakarta_Sans } from 'next/font/google'
import { Navbar } from '@/components/Navbar'
import { Footer } from '@/components/Footer'
import { portraitUrl } from '@/data/portfolio'
import './globals.css'

const cormorant = Cormorant_Garamond({
  subsets: ['latin'],
  weight: ['400', '500', '600', '700'],
  style: ['normal', 'italic'],
  variable: '--font-cormorant',
  display: 'swap',
})

const jakarta = Plus_Jakarta_Sans({
  subsets: ['latin'],
  weight: ['300', '400', '500', '600', '700'],
  variable: '--font-jakarta',
  display: 'swap',
})

const isPreview = process.env.NEXT_PUBLIC_GH_PREVIEW === 'true'

export const metadata: Metadata = {
  metadataBase: new URL('https://mizuopeck.com'),
  robots: isPreview ? { index: false, follow: false } : { index: true, follow: true },
  title: {
    default: 'Mizuo Peck — Actress | Film, Television, Theater & Voiceover',
    template: '%s | Mizuo Peck',
  },
  description:
    'Official portfolio of New York actress Mizuo Peck — internationally known as Sacajawea in 20th Century Fox’s Night at the Museum trilogy, Madam Secretary, Law & Order: Criminal Intent, and The Public Theater.',
  openGraph: {
    type: 'website',
    siteName: 'Mizuo Peck',
    title: 'Mizuo Peck — Official Portfolio',
    description:
      'Film, television, theater, voiceover reel, press archive, and representation for New York actress Mizuo Peck.',
    images: [{ url: portraitUrl('image1.jpg'), width: 1200, height: 1600, alt: 'Mizuo Peck' }],
  },
  twitter: {
    card: 'summary_large_image',
    title: 'Mizuo Peck — Official Portfolio',
    description:
      'Film, television, theater, voiceover reel, press archive, and representation for New York actress Mizuo Peck.',
    images: [portraitUrl('image1.jpg')],
  },
}

const personJsonLd = {
  '@context': 'https://schema.org',
  '@type': 'Person',
  name: 'Mizuo Peck',
  jobTitle: 'Actress',
  url: 'https://mizuopeck.com',
  image: `https://mizuopeck.com${portraitUrl('image1.jpg')}`,
  homeLocation: {
    '@type': 'Place',
    name: 'New York, NY',
  },
  sameAs: [
    'https://instagram.com/mizuopeck/',
    'https://www.facebook.com/mizuopeckofficial',
    'https://www.youtube.com/user/mizuopeck',
  ],
}

export default function RootLayout({ children }: { children: React.ReactNode }) {
  return (
    <html lang="en" className={`${cormorant.variable} ${jakarta.variable}`}>
      <body className="flex min-h-screen flex-col bg-alabaster text-ink">
        <script
          type="application/ld+json"
          dangerouslySetInnerHTML={{ __html: JSON.stringify(personJsonLd) }}
        />
        <Navbar />
        <main className="flex-1">{children}</main>
        <Footer />
      </body>
    </html>
  )
}
