'use client'

import { Printer } from 'lucide-react'

export function PrintResumeButton() {
  return (
    <button
      type="button"
      onClick={() => window.print()}
      className="no-print inline-flex items-center gap-2 border border-hairline bg-white px-5 py-2.5 text-xs font-medium tracking-[0.18em] text-ink uppercase transition-colors hover:border-ink hover:bg-paper"
    >
      <Printer className="h-3.5 w-3.5" />
      Print
    </button>
  )
}
