'use client'

import * as React from 'react'
import Image from 'next/image'
import { ChevronLeft, ChevronRight, Expand } from 'lucide-react'
import type { PhotoItem } from '@/data/portfolio'
import { MediaModal } from './MediaModal'

export function PortraitShowcase({ portraits }: { portraits: PhotoItem[] }) {
  const [index, setIndex] = React.useState(0)
  const [paused, setPaused] = React.useState(false)
  const [lightboxOpen, setLightboxOpen] = React.useState(false)

  const current = portraits[index] ?? portraits[0]

  React.useEffect(() => {
    if (paused || lightboxOpen || portraits.length <= 1) return
    const timer = setInterval(() => {
      setIndex((i) => (i + 1) % portraits.length)
    }, 5500)
    return () => clearInterval(timer)
  }, [paused, lightboxOpen, portraits.length])

  const prev = () => setIndex((i) => (i - 1 + portraits.length) % portraits.length)
  const next = () => setIndex((i) => (i + 1) % portraits.length)

  return (
    <div
      onMouseEnter={() => setPaused(true)}
      onMouseLeave={() => setPaused(false)}
      className="flex flex-col gap-4"
    >
      <div className="group relative aspect-[3/4] w-full overflow-hidden border border-hairline bg-white shadow-[0_24px_60px_-28px_rgba(20,19,18,0.28)]">
        <Image
          key={current.src}
          src={current.src}
          alt={current.caption}
          fill
          priority={index === 0}
          sizes="(max-width: 1024px) 100vw, 46vw"
          className="object-cover object-top transition-transform duration-700 group-hover:scale-[1.015]"
        />

        {/* Subtle editorial caption & controls */}
        <div className="absolute inset-x-0 bottom-0 flex items-center justify-between bg-gradient-to-t from-obsidian/70 via-obsidian/20 to-transparent px-4 pt-12 pb-4 text-alabaster">
          <div>
            <p className="text-[10px] font-medium tracking-[0.22em] text-alabaster/80 uppercase">
              {String(index + 1).padStart(2, '0')} / {String(portraits.length).padStart(2, '0')}
            </p>
            <p className="font-serif text-base tracking-wide">{current.title}</p>
          </div>
          <div className="flex items-center gap-1.5">
            <button
              type="button"
              onClick={prev}
              aria-label="Previous portrait"
              className="rounded-full border border-white/25 bg-obsidian/40 p-2 text-white backdrop-blur-sm transition-colors hover:bg-obsidian/80"
            >
              <ChevronLeft className="h-4 w-4" />
            </button>
            <button
              type="button"
              onClick={next}
              aria-label="Next portrait"
              className="rounded-full border border-white/25 bg-obsidian/40 p-2 text-white backdrop-blur-sm transition-colors hover:bg-obsidian/80"
            >
              <ChevronRight className="h-4 w-4" />
            </button>
            <button
              type="button"
              onClick={() => setLightboxOpen(true)}
              aria-label="Expand portrait"
              className="rounded-full border border-white/25 bg-obsidian/40 p-2 text-white backdrop-blur-sm transition-colors hover:bg-obsidian/80"
            >
              <Expand className="h-4 w-4" />
            </button>
          </div>
        </div>
      </div>

      {/* Filmstrip thumbnails */}
      <div className="grid grid-cols-7 gap-2">
        {portraits.map((p, i) => (
          <button
            key={p.id}
            type="button"
            onClick={() => setIndex(i)}
            aria-label={`View ${p.title}`}
            className={`relative aspect-[3/4] overflow-hidden border transition-all ${
              i === index
                ? 'border-vermilion opacity-100 ring-1 ring-vermilion'
                : 'border-hairline opacity-60 hover:opacity-100'
            }`}
          >
            <Image
              src={p.src}
              alt={p.title}
              fill
              sizes="80px"
              className="object-cover object-top"
            />
          </button>
        ))}
      </div>

      <MediaModal
        media={
          lightboxOpen
            ? {
                title: current.title,
                subtitle: current.caption,
                imageUrl: current.src,
              }
            : null
        }
        onClose={() => setLightboxOpen(false)}
      />
    </div>
  )
}
