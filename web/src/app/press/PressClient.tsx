'use client'

import * as React from 'react'
import Image from 'next/image'
import { ExternalLink, FileText, ImageIcon, Play } from 'lucide-react'
import { PRESS_ITEMS, type PressCategory, type PressItem } from '@/data/portfolio'
import { MediaModal, type ModalMediaPayload } from '@/components/MediaModal'

const FILTERS: Array<'All' | PressCategory> = ['All', 'Live Interview', 'Written Press']

export function PressClient() {
  const [filter, setFilter] = React.useState<'All' | PressCategory>('All')
  const [activeMedia, setActiveMedia] = React.useState<ModalMediaPayload | null>(null)

  const items =
    filter === 'All' ? PRESS_ITEMS : PRESS_ITEMS.filter((item) => item.category === filter)

  const handleOpen = (item: PressItem) => {
    if (item.videoFile || item.embedUrl || item.imageUrl) {
      setActiveMedia({
        title: item.outlet,
        subtitle: item.subtitle,
        videoFile: item.videoFile,
        embedUrl: item.embedUrl,
        imageUrl: item.imageUrl,
        poster: item.thumbnail,
        externalUrl: item.externalUrl,
      })
    } else if (item.pdfUrl) {
      window.open(item.pdfUrl, '_blank', 'noopener,noreferrer')
    } else if (item.externalUrl) {
      window.open(item.externalUrl, '_blank', 'noopener,noreferrer')
    }
  }

  return (
    <div className="mx-auto max-w-6xl px-6 py-14 sm:px-8">
      <div className="flex flex-col justify-between gap-6 border-b border-hairline pb-8 md:flex-row md:items-end">
        <div>
          <p className="text-[11px] font-semibold tracking-[0.26em] text-vermilion uppercase">
            Media &amp; Editorial Archive
          </p>
          <h1 className="mt-2 font-serif text-4xl font-normal text-ink sm:text-5xl">
            Press
          </h1>
          <p className="mt-3 max-w-xl text-sm leading-relaxed text-slate">
            Broadcast interviews, print magazine profiles, and red-carpet press spanning film, television, and New York theater.
          </p>
        </div>

        <div className="flex flex-wrap gap-2">
          {FILTERS.map((f) => {
            const active = filter === f
            return (
              <button
                key={f}
                type="button"
                onClick={() => setFilter(f)}
                className={`border px-3.5 py-2 text-[11px] font-medium tracking-[0.16em] uppercase transition-colors ${
                  active
                    ? 'border-ink bg-ink text-alabaster'
                    : 'border-hairline bg-white text-slate hover:border-ink/40 hover:text-ink'
                }`}
              >
                {f}
              </button>
            )
          })}
        </div>
      </div>

      <div className="mt-10 grid gap-6 sm:grid-cols-2 lg:grid-cols-4">
        {items.map((item) => {
          const isVideo = Boolean(item.videoFile || item.embedUrl)
          const isPdf = Boolean(item.pdfUrl)
          const isScan = Boolean(item.imageUrl)
          const actionLabel = isVideo
            ? 'Watch Interview →'
            : isPdf
              ? 'Read PDF →'
              : isScan
                ? 'View Print Scan →'
                : 'Read Article →'

          return (
            <button
              key={item.id}
              type="button"
              onClick={() => handleOpen(item)}
              className="group flex flex-col overflow-hidden border border-hairline bg-white text-left transition-all hover:-translate-y-0.5 hover:border-ink/40 hover:shadow-lg"
            >
              <div className="relative aspect-square w-full overflow-hidden bg-paper">
                <Image
                  src={item.thumbnail}
                  alt={item.outlet}
                  fill
                  sizes="(max-width: 640px) 100vw, (max-width: 1024px) 50vw, 25vw"
                  className="object-cover transition-transform duration-500 group-hover:scale-105"
                />
                <div className="absolute inset-0 flex items-center justify-center bg-obsidian/0 transition-colors group-hover:bg-obsidian/35">
                  <span className="flex h-11 w-11 scale-90 items-center justify-center rounded-full border border-white/40 bg-obsidian/75 text-white opacity-0 backdrop-blur-sm transition-all group-hover:scale-100 group-hover:opacity-100">
                    {isVideo ? (
                      <Play className="ml-0.5 h-4 w-4 fill-current" />
                    ) : isPdf ? (
                      <FileText className="h-4 w-4" />
                    ) : isScan ? (
                      <ImageIcon className="h-4 w-4" />
                    ) : (
                      <ExternalLink className="h-4 w-4" />
                    )}
                  </span>
                </div>
              </div>
              <div className="flex flex-1 flex-col justify-between p-4">
                <div>
                  <p className="text-[10px] font-semibold tracking-[0.2em] text-vermilion uppercase">
                    {item.category}
                  </p>
                  <h2 className="mt-1 font-serif text-xl leading-snug text-ink">{item.outlet}</h2>
                  <p className="mt-0.5 text-xs text-slate">{item.subtitle}</p>
                </div>
                <p className="mt-3 text-[10px] font-medium tracking-[0.18em] text-slate uppercase group-hover:text-ink">
                  {actionLabel}
                </p>
              </div>
            </button>
          )
        })}
      </div>

      <MediaModal media={activeMedia} onClose={() => setActiveMedia(null)} />
    </div>
  )
}
