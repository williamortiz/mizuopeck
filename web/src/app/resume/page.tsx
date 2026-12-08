import type { Metadata } from 'next'
import { Download } from 'lucide-react'
import { REPRESENTATION, RESUME, RESUME_PDF_URL, type CreditRow } from '@/data/portfolio'
import { PrintResumeButton } from './PrintResumeButton'

export const metadata: Metadata = {
  title: 'Resume',
  description:
    'Complete film, television, theater, training, and skills resume for actress Mizuo Peck.',
}

function CreditSection({ title, rows }: { title: string; rows: CreditRow[] }) {
  return (
    <section className="mt-12">
      <h2 className="border-b border-ink pb-2.5 text-xs font-semibold tracking-[0.26em] text-vermilion uppercase">
        {title}
      </h2>
      <div className="divide-y divide-hairline">
        {rows.map((row) => (
          <div
            key={`${row.title}-${row.role}`}
            className="grid gap-1 py-4 sm:grid-cols-12 sm:items-baseline sm:gap-4"
          >
            <p className="font-serif text-xl font-medium text-ink sm:col-span-5">{row.title}</p>
            <p className="text-sm font-medium text-ink/80 sm:col-span-3">{row.role}</p>
            <p className="text-sm text-slate sm:col-span-4 sm:text-right">{row.production}</p>
          </div>
        ))}
      </div>
    </section>
  )
}

export default function ResumePage() {
  return (
    <div className="mx-auto max-w-4xl px-6 py-14 sm:px-8">
      <div className="flex flex-col justify-between gap-6 border-b border-hairline pb-8 sm:flex-row sm:items-end">
        <div>
          <p className="text-[11px] font-semibold tracking-[0.26em] text-vermilion uppercase">
            Curriculum Vitae · SAG-AFTRA / AEA
          </p>
          <h1 className="mt-2 font-serif text-4xl font-normal text-ink sm:text-5xl">
            Mizuo Peck
          </h1>
          <p className="mt-2 flex flex-wrap items-center gap-x-2 gap-y-1 text-sm text-slate">
            <span>New York City</span>
            <span aria-hidden="true">·</span>
            <span className="whitespace-nowrap">
              {REPRESENTATION[0].agency} {REPRESENTATION[0].phone}
            </span>
            <span aria-hidden="true">·</span>
            <span className="whitespace-nowrap">
              {REPRESENTATION[1].agency} {REPRESENTATION[1].phone}
            </span>
          </p>
        </div>

        <div className="no-print flex flex-wrap gap-2.5">
          <a
            href={RESUME_PDF_URL}
            download="Mizuo_Peck_Resume.pdf"
            target="_blank"
            rel="noopener noreferrer"
            className="inline-flex items-center gap-2 bg-ink px-5 py-2.5 text-xs font-medium tracking-[0.18em] text-alabaster uppercase transition-colors hover:bg-vermilion"
          >
            <Download className="h-3.5 w-3.5" />
            Download PDF
          </a>
          <PrintResumeButton />
        </div>
      </div>

      <CreditSection title="Film" rows={RESUME.film} />
      <CreditSection title="Television" rows={RESUME.television} />
      <CreditSection title="Theater" rows={RESUME.theater} />

      {/* Training */}
      <section className="mt-12">
        <h2 className="border-b border-ink pb-2.5 text-xs font-semibold tracking-[0.26em] text-vermilion uppercase">
          Training
        </h2>
        <div className="divide-y divide-hairline">
          {RESUME.training.map((t) => (
            <div
              key={t.program}
              className="grid gap-1 py-4 sm:grid-cols-12 sm:items-baseline sm:gap-4"
            >
              <p className="font-serif text-xl font-medium text-ink sm:col-span-7">{t.program}</p>
              <p className="text-sm text-slate sm:col-span-5 sm:text-right">{t.instructor}</p>
            </div>
          ))}
        </div>
      </section>

      {/* Skills */}
      <section className="mt-12">
        <h2 className="border-b border-ink pb-2.5 text-xs font-semibold tracking-[0.26em] text-vermilion uppercase">
          Special Skills
        </h2>
        <div className="mt-5 flex flex-wrap gap-2.5">
          {RESUME.skills.map((skill) => (
            <span
              key={skill}
              className="border border-hairline bg-white px-4 py-2 text-xs font-medium tracking-wide text-ink"
            >
              {skill}
            </span>
          ))}
        </div>
      </section>
    </div>
  )
}
