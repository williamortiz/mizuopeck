'use client'

import * as React from 'react'
import Image from 'next/image'
import { ChevronLeft, ChevronRight, Expand, X } from 'lucide-react'
import { ARCHIVE_PHOTOS, type PhotoCategory } from '@/data/portfolio'

const TABS: Array<'All' | PhotoCategory> = [
  'All',
  'Portraits',
  'On Screen & Commercial',
  'Editorial & Press',
]

export function PhotosClient() {
  const [tab, setTab] = React.useState<'All' | PhotoCategory>('All')
  const [lightboxIdx, setLightboxIdx] = React.useState<number | null>(null)

  const photos =
    tab === 'All' ? ARCHIVE_PHOTOS : ARCHIVE_PHOTOS.filter((p) => p.category === tab)

  React.useEffect(() => {
    if (lightboxIdx === null) return
    const onKey = (e: KeyboardEvent) => {
      if (e.key === 'Escape') setLightboxIdx(null)
      if (e.key === 'ArrowRight') setLightboxIdx((i) => (i === null ? null : (i + 1) % photos.length))
      if (e.key === 'ArrowLeft')
        setLightboxIdx((i) => (i === null ? null : (i - 1 + photos.length) % photos.length))
    }
    const prevOverflow = document.body.style.overflow
    document.body.style.overflow = 'hidden'
    window.addEventListener('keydown', onKey)
    return () => {
      document.body.style.overflow = prevOverflow
      window.removeEventListener('keydown', onKey)
    }
  }, [lightboxIdx, photos.length])

  const activePhoto = lightboxIdx !== null ? photos[lightboxIdx] : null

  return (
    <div className="mx-auto max-w-6xl px-6 py-14 sm:px-8">
      <div className="flex flex-col justify-between gap-6 border-b border-hairline pb-8 md:flex-row md:items-end">
        <div>
          <p className="text-[11px] font-semibold tracking-[0.26em] text-vermilion uppercase">
            Gallery &amp; Headshots
          </p>
          <h1 className="mt-2 font-serif text-4xl font-normal text-ink sm:text-5xl">
            Photos
          </h1>
          <p className="mt-3 max-w-xl text-sm leading-relaxed text-slate">
            High-resolution studio portraits, television and film stills, and editorial magazine photography.
          </p>
        </div>

        <div className="flex flex-wrap gap-2">
          {TABS.map((t) => {
            const active = tab === t
            return (
              <button
                key={t}
                type="button"
                onClick={() => {
                  setTab(t)
                  setLightboxIdx(null)
                }}
                className={`border px-3.5 py-2 text-[11px] font-medium tracking-[0.16em] uppercase transition-colors ${
                  active
                    ? 'border-ink bg-ink text-alabaster'
                    : 'border-hairline bg-white text-slate hover:border-ink/40 hover:text-ink'
                }`}
              >
                {t}
              </button>
            )
          })}
        </div>
      </div>

      {/* Editorial Grid */}
      <div className="mt-10 columns-1 gap-6 space-y-6 sm:columns-2 lg:columns-3">
        {photos.map((photo, idx) => (
          <button
            key={photo.id}
            type="button"
            onClick={() => setLightboxIdx(idx)}
            className="group relative block w-full break-inside-avoid overflow-hidden border border-hairline bg-white text-left transition-all hover:border-ink/40 hover:shadow-lg"
          >
            <div
              className={`relative w-full overflow-hidden bg-paper ${
                photo.aspect === 'landscape'
                  ? 'aspect-[4/3]'
                  : photo.aspect === 'square'
                    ? 'aspect-square'
                    : 'aspect-[3/4]'
              }`}
            >
              <Image
                src={photo.src}
                alt={photo.caption}
                fill
                sizes="(max-width: 640px) 100vw, (max-width: 1024px) 50vw, 33vw"
                className="object-cover object-top transition-transform duration-500 group-hover:scale-105"
              />
              <div className="absolute right-3 bottom-3 flex h-9 w-9 items-center justify-center rounded-full border border-white/30 bg-obsidian/70 text-white opacity-0 backdrop-blur-sm transition-opacity group-hover:opacity-100">
                <Expand className="h-4 w-4" />
              </div>
            </div>
            <div className="px-4 py-3.5">
              <p className="text-[10px] font-semibold tracking-[0.2em] text-vermilion uppercase">
                {photo.category}
              </p>
              <p className="mt-0.5 font-serif text-lg text-ink">{photo.title}</p>
            </div>
          </button>
        ))}
      </div>

      {/* Keyboard-Navigable Lightbox */}
      {activePhoto && lightboxIdx !== null && (
        <div
          role="dialog"
          aria-modal="true"
          aria-label={activePhoto.title}
          onClick={() => setLightboxIdx(null)}
          className="fixed inset-0 z-50 flex items-center justify-center bg-obsidian/95 p-4 backdrop-blur-sm sm:p-8"
        >
          <div
            onClick={(e) => e.stopPropagation()}
            className="relative flex max-h-[92vh] w-full max-w-5xl flex-col overflow-hidden border border-white/15 bg-obsidian text-alabaster"
          >
            <div className="flex items-center justify-between border-b border-white/10 px-5 py-3.5">
              <div>
                <p className="text-[10px] tracking-[0.22em] text-alabaster/60 uppercase">
                  {activePhoto.category} · {lightboxIdx + 1} / {photos.length}
                </p>
                <p className="font-serif text-xl">{activePhoto.title}</p>
              </div>
              <button
                type="button"
                onClick={() => setLightboxIdx(null)}
                aria-label="Close lightbox"
                className="rounded-full border border-white/20 p-2 text-alabaster/80 hover:border-white hover:text-white"
              >
                <X className="h-4 w-4" />
              </button>
            </div>

            <div className="relative flex flex-1 items-center justify-center bg-black p-4">
              {/* eslint-disable-next-line @next/next/no-img-element */}
              <img
                src={activePhoto.src}
                alt={activePhoto.caption}
                className="max-h-[74vh] w-auto object-contain"
              />
              <button
                type="button"
                onClick={() => setLightboxIdx((lightboxIdx - 1 + photos.length) % photos.length)}
                aria-label="Previous photo"
                className="absolute left-3 rounded-full border border-white/25 bg-obsidian/70 p-2.5 text-white hover:bg-obsidian"
              >
                <ChevronLeft className="h-5 w-5" />
              </button>
              <button
                type="button"
                onClick={() => setLightboxIdx((lightboxIdx + 1) % photos.length)}
                aria-label="Next photo"
                className="absolute right-3 rounded-full border border-white/25 bg-obsidian/70 p-2.5 text-white hover:bg-obsidian"
              >
                <ChevronRight className="h-5 w-5" />
              </button>
            </div>

            <div className="border-t border-white/10 px-5 py-3 text-xs text-alabaster/70">
              {activePhoto.caption}
            </div>
          </div>
        </div>
      )}
    </div>
  )
}
