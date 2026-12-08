'use client'

import * as React from 'react'
import Link from 'next/link'
import { usePathname } from 'next/navigation'
import { Menu, X } from 'lucide-react'

const NAV_ITEMS = [
  { href: '/', label: 'Bio' },
  { href: '/reel', label: 'Reel' },
  { href: '/work', label: 'Work' },
  { href: '/photos', label: 'Photos' },
  { href: '/press', label: 'Press' },
  { href: '/resume', label: 'Resume' },
  { href: '/contact', label: 'Contact' },
]

export function Navbar() {
  const pathname = usePathname()
  const [open, setOpen] = React.useState(false)

  return (
    <header className="sticky top-0 z-40 border-b border-hairline/90 bg-alabaster/90 backdrop-blur-md">
      <div className="mx-auto flex h-20 max-w-6xl items-center justify-between px-6 sm:px-8">
        <Link
          href="/"
          onClick={() => setOpen(false)}
          className="group flex flex-col leading-none"
        >
          <span className="font-serif text-2xl font-medium tracking-[0.18em] text-ink sm:text-[1.7rem]">
            MIZUO PECK
          </span>
          <span className="mt-1 text-[10px] font-medium tracking-[0.26em] text-slate uppercase">
            New York · Film · Stage · Voice
          </span>
        </Link>

        {/* Desktop navigation */}
        <nav aria-label="Main navigation" className="hidden items-center gap-7 md:flex">
          {NAV_ITEMS.map((item) => {
            const active = item.href === '/' ? pathname === '/' : pathname.startsWith(item.href)
            return (
              <Link
                key={item.href}
                href={item.href}
                className={`relative py-1 text-xs font-medium tracking-[0.2em] uppercase transition-colors ${
                  active ? 'text-ink' : 'text-slate hover:text-ink'
                }`}
              >
                {item.label}
                {active && (
                  <span className="absolute right-0 -bottom-1 left-0 h-[1.5px] bg-vermilion" />
                )}
              </Link>
            )
          })}
        </nav>

        {/* Mobile menu trigger */}
        <button
          type="button"
          onClick={() => setOpen((v) => !v)}
          aria-label={open ? 'Close menu' : 'Open menu'}
          aria-expanded={open}
          className="inline-flex items-center justify-center rounded-full border border-hairline p-2.5 text-ink transition-colors hover:bg-paper md:hidden"
        >
          {open ? <X className="h-5 w-5" /> : <Menu className="h-5 w-5" />}
        </button>
      </div>

      {/* Mobile drawer */}
      {open && (
        <nav
          aria-label="Mobile navigation"
          className="border-t border-hairline bg-alabaster px-6 py-5 md:hidden"
        >
          <ul className="flex flex-col gap-3">
            {NAV_ITEMS.map((item) => {
              const active = item.href === '/' ? pathname === '/' : pathname.startsWith(item.href)
              return (
                <li key={item.href}>
                  <Link
                    href={item.href}
                    onClick={() => setOpen(false)}
                    className={`block py-1.5 text-sm tracking-[0.2em] uppercase ${
                      active ? 'font-semibold text-vermilion' : 'text-ink/80 hover:text-ink'
                    }`}
                  >
                    {item.label}
                  </Link>
                </li>
              )
            })}
          </ul>
        </nav>
      )}
    </header>
  )
}
