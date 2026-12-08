import type { Metadata } from 'next'
import { ArrowUpRight, Download, Mail } from 'lucide-react'
import { PortraitShowcase } from '@/components/PortraitShowcase'
import { AutographPayPalCard } from '@/components/AutographPayPalCard'
import { HERO_PORTRAITS, REPRESENTATION, RESUME_PDF_URL, SOCIAL_LINKS } from '@/data/portfolio'
import { ContactForm } from './ContactForm'

export const metadata: Metadata = {
  title: 'Contact & Representation',
  description:
    'Contact Mizuo Peck’s theatrical, commercial, print, and voiceover representation at Wolf Talent Group and CESD Talent Agency, or request an autographed photo.',
}

export default function ContactPage() {
  // Feature portraits 5, 6, 7 first (matching the legacy contact slideshow) followed by the rest
  const contactPortraits = [
    ...HERO_PORTRAITS.slice(1, 4),
    HERO_PORTRAITS[0],
    ...HERO_PORTRAITS.slice(4),
  ]

  return (
    <div className="mx-auto max-w-6xl px-6 py-14 sm:px-8">
      <div className="grid items-start gap-12 lg:grid-cols-12 lg:gap-16">
        <div className="lg:col-span-5">
          <PortraitShowcase portraits={contactPortraits} />
        </div>

        <div className="lg:col-span-7">
          <p className="text-[11px] font-semibold tracking-[0.26em] text-vermilion uppercase">
            Booking · Press · Fan Mail
          </p>
          <h1 className="mt-2 font-serif text-4xl font-normal text-ink sm:text-5xl">
            Contact &amp; Representation
          </h1>

          {/* Talent Agencies */}
          <div className="mt-8 grid gap-5 sm:grid-cols-2">
            {REPRESENTATION.map((rep) => (
              <div key={rep.agency} className="border border-hairline bg-white p-6">
                <p className="text-[10px] font-semibold tracking-[0.22em] text-vermilion uppercase">
                  {rep.division}
                </p>
                <h2 className="mt-2 font-serif text-2xl text-ink">{rep.agency}</h2>
                <p className="mt-2 text-sm text-ink/85">
                  <a href={rep.phoneHref} className="hover:underline">
                    {rep.phone}
                  </a>
                </p>
                <a
                  href={rep.websiteHref}
                  target="_blank"
                  rel="noopener noreferrer"
                  className="mt-2 inline-flex items-center gap-1 text-xs tracking-[0.14em] text-slate uppercase hover:text-ink"
                >
                  {rep.websiteLabel} <ArrowUpRight className="h-3.5 w-3.5" />
                </a>
              </div>
            ))}
          </div>

          {/* Resume & Social */}
          <div className="mt-6 flex flex-wrap items-center justify-between gap-4 border border-hairline bg-paper/70 px-6 py-4">
            <div className="flex flex-wrap items-center gap-4">
              {SOCIAL_LINKS.map((s) => (
                <a
                  key={s.label}
                  href={s.href}
                  target="_blank"
                  rel="noopener noreferrer"
                  className="inline-flex items-center gap-1 text-xs font-medium tracking-[0.16em] text-ink uppercase transition-colors hover:text-vermilion"
                >
                  {s.label} <ArrowUpRight className="h-3.5 w-3.5 opacity-60" />
                </a>
              ))}
            </div>
            <a
              href={RESUME_PDF_URL}
              download="Mizuo_Peck_Resume.pdf"
              target="_blank"
              rel="noopener noreferrer"
              className="inline-flex items-center gap-1.5 text-xs font-semibold tracking-[0.18em] text-vermilion uppercase hover:underline"
            >
              <Download className="h-3.5 w-3.5" />
              Download Resume PDF
            </a>
          </div>

          {/* Autographed Photo — PayPal Hosted Checkout */}
          <AutographPayPalCard />

          {/* Direct Message & Autograph Requests */}
          <div className="mt-10 border-t border-hairline pt-8">
            <div className="flex items-center gap-2 text-xs font-semibold tracking-[0.22em] text-vermilion uppercase">
              <Mail className="h-4 w-4" />
              <span>Direct Message &amp; Inquiries</span>
            </div>
            <p className="mt-2 text-sm leading-relaxed text-slate">
              Have a question, press inquiry, or personalization details for an autographed photo order? Send a message below with your full name and mailing address.
            </p>
            <div className="mt-6">
              <ContactForm />
            </div>
          </div>
        </div>
      </div>
    </div>
  )
}
