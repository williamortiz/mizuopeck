import Link from 'next/link'
import { ArrowUpRight } from 'lucide-react'
import { REPRESENTATION, RESUME_PDF_URL, SOCIAL_LINKS } from '@/data/portfolio'

export function Footer() {
  return (
    <footer className="border-t border-hairline bg-paper/60">
      <div className="mx-auto max-w-6xl px-6 py-14 sm:px-8">
        <div className="grid gap-10 md:grid-cols-12">
          <div className="md:col-span-4">
            <p className="font-serif text-2xl tracking-[0.16em] text-ink">MIZUO PECK</p>
            <p className="mt-3 max-w-xs text-sm leading-relaxed text-slate">
              New York actress across feature film, network television, Off-Broadway theater, commercial print, and voiceover narration.
            </p>
            <div className="mt-5 flex flex-wrap gap-3">
              <a
                href={RESUME_PDF_URL}
                target="_blank"
                rel="noopener noreferrer"
                className="inline-flex items-center gap-1.5 border border-ink/20 bg-white px-4 py-2 text-[11px] font-medium tracking-[0.18em] text-ink uppercase transition-colors hover:border-ink hover:bg-ink hover:text-alabaster"
              >
                Resume PDF <ArrowUpRight className="h-3.5 w-3.5" />
              </a>
              <Link
                href="/contact"
                className="inline-flex items-center gap-1.5 border border-transparent bg-ink px-4 py-2 text-[11px] font-medium tracking-[0.18em] text-alabaster uppercase transition-colors hover:bg-vermilion"
              >
                Inquiries
              </Link>
            </div>
          </div>

          <div className="grid gap-8 sm:grid-cols-2 md:col-span-5">
            {REPRESENTATION.map((rep) => (
              <div key={rep.agency}>
                <p className="text-[10px] font-semibold tracking-[0.22em] text-vermilion uppercase">
                  {rep.division}
                </p>
                <p className="mt-2 font-serif text-xl text-ink">{rep.agency}</p>
                <p className="mt-1 text-sm text-slate">
                  <a href={rep.phoneHref} className="hover:text-ink hover:underline">
                    {rep.phone}
                  </a>
                </p>
                <p className="mt-0.5 text-sm text-slate">
                  <a
                    href={rep.websiteHref}
                    target="_blank"
                    rel="noopener noreferrer"
                    className="inline-flex items-center gap-1 hover:text-ink hover:underline"
                  >
                    {rep.websiteLabel}
                    <ArrowUpRight className="h-3 w-3" />
                  </a>
                </p>
              </div>
            ))}
          </div>

          <div className="md:col-span-3">
            <p className="text-[10px] font-semibold tracking-[0.22em] text-vermilion uppercase">
              Connect
            </p>
            <ul className="mt-3 space-y-2 text-sm">
              {SOCIAL_LINKS.map((s) => (
                <li key={s.label}>
                  <a
                    href={s.href}
                    target="_blank"
                    rel="noopener noreferrer"
                    className="inline-flex items-center gap-1.5 text-slate transition-colors hover:text-ink"
                  >
                    <span>{s.label}</span>
                    <ArrowUpRight className="h-3.5 w-3.5 opacity-60" />
                  </a>
                </li>
              ))}
            </ul>
          </div>
        </div>

        <div className="mt-12 flex flex-col items-start justify-between gap-3 border-t border-hairline pt-6 text-xs text-slate sm:flex-row sm:items-center">
          <p>© {new Date().getFullYear()} Mizuo Peck. All rights reserved.</p>
          <p>All trademarks and registered trademarks are the property of their respective owners.</p>
        </div>
      </div>
    </footer>
  )
}
