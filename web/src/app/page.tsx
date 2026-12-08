import Link from 'next/link'
import Image from 'next/image'
import { ArrowRight, ArrowUpRight, Download, Play } from 'lucide-react'
import { PortraitShowcase } from '@/components/PortraitShowcase'
import {
  BIO_PARAGRAPHS,
  CAREER_HIGHLIGHTS,
  HERO_PORTRAITS,
  REPRESENTATION,
  RESUME_PDF_URL,
  WORK_ITEMS,
} from '@/data/portfolio'

export default function HomePage() {
  const featuredWork = WORK_ITEMS.slice(0, 4)

  return (
    <div>
      {/* Editorial Split Hero & Biography */}
      <section className="mx-auto max-w-6xl px-6 pt-10 pb-20 sm:px-8 lg:pt-16 lg:pb-24">
        <div className="grid items-start gap-12 lg:grid-cols-12 lg:gap-16">
          {/* Portrait Showcase */}
          <div className="lg:col-span-5">
            <PortraitShowcase portraits={HERO_PORTRAITS} />
          </div>

          {/* Editorial Bio Column */}
          <div className="flex flex-col lg:col-span-7 lg:pt-2">
            <p className="text-[11px] font-semibold tracking-[0.26em] text-vermilion uppercase">
              Biography · New York City
            </p>
            <h1 className="mt-3 font-serif text-4xl leading-[1.08] font-normal tracking-tight text-ink sm:text-5xl lg:text-[3.5rem]">
              Mizuo Peck
            </h1>
            <p className="mt-4 font-serif text-xl italic text-slate sm:text-2xl">
              Film, Television, Theater, Print &amp; Voiceover
            </p>

            {/* Primary CTAs */}
            <div className="mt-7 flex flex-wrap items-center gap-3">
              <Link
                href="/reel"
                className="inline-flex items-center gap-2 bg-ink px-6 py-3 text-xs font-medium tracking-[0.2em] text-alabaster uppercase transition-colors hover:bg-vermilion"
              >
                <Play className="h-3.5 w-3.5 fill-current" />
                Watch Acting Reel
              </Link>
              <a
                href={RESUME_PDF_URL}
                target="_blank"
                rel="noopener noreferrer"
                className="inline-flex items-center gap-2 border border-ink/25 bg-white px-5 py-3 text-xs font-medium tracking-[0.18em] text-ink uppercase transition-colors hover:border-ink hover:bg-paper"
              >
                <Download className="h-3.5 w-3.5" />
                Download Resume
              </a>
              <Link
                href="/contact"
                className="inline-flex items-center gap-1.5 px-3 py-3 text-xs font-medium tracking-[0.18em] text-slate uppercase transition-colors hover:text-ink"
              >
                Representation <ArrowRight className="h-3.5 w-3.5" />
              </Link>
            </div>

            <div className="my-8 h-px w-full bg-hairline" />

            {/* Full Preserved Biography */}
            <div className="space-y-4 text-[15.5px] leading-[1.82] text-ink/88">
              {BIO_PARAGRAPHS.map((para, idx) => (
                <p key={idx}>{para}</p>
              ))}
            </div>
          </div>
        </div>
      </section>

      {/* Career Highlights Ribbon */}
      <section className="border-y border-hairline bg-white">
        <div className="mx-auto grid max-w-6xl divide-y divide-hairline px-6 sm:grid-cols-2 sm:divide-y-0 sm:px-8 lg:grid-cols-4 lg:divide-x">
          {CAREER_HIGHLIGHTS.map((item) => (
            <div key={item.label} className="py-7 sm:px-6 first:sm:pl-0 last:lg:pr-0">
              <p className="text-[10px] font-semibold tracking-[0.24em] text-vermilion uppercase">
                {item.label}
              </p>
              <p className="mt-2 font-serif text-xl font-medium text-ink">{item.value}</p>
              <p className="mt-1 text-xs tracking-wide text-slate">{item.note}</p>
            </div>
          ))}
        </div>
      </section>

      {/* Selected Work Teaser */}
      <section className="mx-auto max-w-6xl px-6 py-20 sm:px-8">
        <div className="flex flex-col justify-between gap-4 sm:flex-row sm:items-end">
          <div>
            <p className="text-[11px] font-semibold tracking-[0.24em] text-vermilion uppercase">
              Selected Credits
            </p>
            <h2 className="mt-2 font-serif text-3xl font-normal text-ink sm:text-4xl">
              Screen, Commercial &amp; Voice
            </h2>
          </div>
          <Link
            href="/work"
            className="inline-flex items-center gap-1.5 text-xs font-medium tracking-[0.2em] text-ink uppercase transition-colors hover:text-vermilion"
          >
            View All 16 Credits <ArrowRight className="h-3.5 w-3.5" />
          </Link>
        </div>

        <div className="mt-10 grid gap-6 sm:grid-cols-2 lg:grid-cols-4">
          {featuredWork.map((item) => (
            <Link
              key={item.id}
              href="/work"
              className="group flex flex-col overflow-hidden border border-hairline bg-white transition-all hover:-translate-y-0.5 hover:border-ink/40 hover:shadow-lg"
            >
              <div className="relative aspect-[4/3] overflow-hidden bg-paper">
                <Image
                  src={item.thumbnail}
                  alt={item.title}
                  fill
                  sizes="(max-width: 640px) 100vw, (max-width: 1024px) 50vw, 25vw"
                  className="object-cover transition-transform duration-500 group-hover:scale-105"
                />
              </div>
              <div className="p-4">
                <p className="text-[10px] font-semibold tracking-[0.2em] text-vermilion uppercase">
                  {item.category}
                </p>
                <h3 className="mt-1 font-serif text-xl text-ink">{item.title}</h3>
                <p className="mt-0.5 text-xs text-slate">{item.subtitle}</p>
              </div>
            </Link>
          ))}
        </div>
      </section>

      {/* Representation Banner */}
      <section className="border-t border-hairline bg-obsidian text-alabaster">
        <div className="mx-auto max-w-6xl px-6 py-16 sm:px-8">
          <div className="grid items-center gap-10 lg:grid-cols-12">
            <div className="lg:col-span-5">
              <p className="text-[11px] font-semibold tracking-[0.24em] text-[#D89A8C] uppercase">
                Booking &amp; Press Inquiries
              </p>
              <h2 className="mt-2 font-serif text-3xl font-normal sm:text-4xl">
                Representation
              </h2>
              <p className="mt-3 text-sm leading-relaxed text-alabaster/70">
                For film, television, stage, commercial, print, voiceover bookings, or autographed portrait requests.
              </p>
            </div>
            <div className="grid gap-6 sm:grid-cols-2 lg:col-span-7">
              {REPRESENTATION.map((rep) => (
                <div key={rep.agency} className="border border-white/15 bg-white/[0.03] p-6">
                  <p className="text-[10px] font-semibold tracking-[0.22em] text-[#D89A8C] uppercase">
                    {rep.division}
                  </p>
                  <p className="mt-2 font-serif text-2xl">{rep.agency}</p>
                  <p className="mt-2 text-sm text-alabaster/80">
                    <a href={rep.phoneHref} className="hover:text-white hover:underline">
                      {rep.phone}
                    </a>
                  </p>
                  <a
                    href={rep.websiteHref}
                    target="_blank"
                    rel="noopener noreferrer"
                    className="mt-3 inline-flex items-center gap-1 text-xs tracking-[0.16em] text-alabaster/70 uppercase hover:text-white"
                  >
                    {rep.websiteLabel} <ArrowUpRight className="h-3.5 w-3.5" />
                  </a>
                </div>
              ))}
            </div>
          </div>
        </div>
      </section>
    </div>
  )
}
