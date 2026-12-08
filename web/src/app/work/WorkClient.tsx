'use client'

import * as React from 'react'
import Image from 'next/image'
import { ExternalLink, Play } from 'lucide-react'
import { WORK_ITEMS, type WorkCategory, type WorkItem } from '@/data/portfolio'
import { MediaModal, type ModalMediaPayload } from '@/components/MediaModal'

const CATEGORIES: Array<'All' | WorkCategory> = [
  'All',
  'Television',
  'Short Film',
  'Commercial',
  'Voice Over & Audio',
]

export function WorkClient() {
  const [filter, setFilter] = React.useState<'All' | WorkCategory>('All')
  const [activeMedia, setActiveMedia] = React.useState<ModalMediaPayload | null>(null)

  const filtered =
    filter === 'All' ? WORK_ITEMS : WORK_ITEMS.filter((item) => item.category === filter)

  const openItem = (item: WorkItem) => {
    if (item.videoFile || item.embedUrl) {
      setActiveMedia({
        title: item.title,
        subtitle: item.subtitle,
        videoFile: item.videoFile,
        embedUrl: item.embedUrl,
        poster: item.thumbnail,
        externalUrl: item.externalUrl,
      })
    } else if (item.externalUrl) {
      window.open(item.externalUrl, '_blank', 'noopener,noreferrer')
    }
  }

  return (
    <div className="mx-auto max-w-6xl px-6 py-14 sm:px-8">
      <div className="flex flex-col justify-between gap-6 border-b border-hairline pb-8 md:flex-row md:items-end">
        <div>
          <p className="text-[11px] font-semibold tracking-[0.26em] text-vermilion uppercase">
            Selected Portfolio
          </p>
          <h1 className="mt-2 font-serif text-4xl font-normal text-ink sm:text-5xl">
            Work
          </h1>
          <p className="mt-3 max-w-xl text-sm leading-relaxed text-slate">
            Television, independent cinema, national commercials, documentary narration, and Simon &amp; Schuster audiobooks.
          </p>
        </div>

        {/* Category Filter Bar */}
        <div className="flex flex-wrap gap-2">
          {CATEGORIES.map((cat) => {
            const active = filter === cat
            return (
              <button
                key={cat}
                type="button"
                onClick={() => setFilter(cat)}
                className={`border px-3.5 py-2 text-[11px] font-medium tracking-[0.16em] uppercase transition-colors ${
                  active
                    ? 'border-ink bg-ink text-alabaster'
                    : 'border-hairline bg-white text-slate hover:border-ink/40 hover:text-ink'
                }`}
              >
                {cat}
              </button>
            )
          })}
        </div>
      </div>

      <div className="mt-10 grid gap-6 sm:grid-cols-2 lg:grid-cols-4">
        {filtered.map((item) => {
          const isPlayable = Boolean(item.videoFile || item.embedUrl)
          return (
            <button
              key={item.id}
              type="button"
              onClick={() => openItem(item)}
              className="group flex flex-col overflow-hidden border border-hairline bg-white text-left transition-all hover:-translate-y-0.5 hover:border-ink/40 hover:shadow-lg"
            >
              <div className="relative aspect-square w-full overflow-hidden bg-paper">
                <Image
                  src={item.thumbnail}
                  alt={item.title}
                  fill
                  sizes="(max-width: 640px) 100vw, (max-width: 1024px) 50vw, 25vw"
                  className="object-cover transition-transform duration-500 group-hover:scale-105"
                />
                <div className="absolute inset-0 flex items-center justify-center bg-obsidian/0 transition-colors group-hover:bg-obsidian/35">
                  <span className="flex h-11 w-11 scale-90 items-center justify-center rounded-full border border-white/40 bg-obsidian/75 text-white opacity-0 backdrop-blur-sm transition-all group-hover:scale-100 group-hover:opacity-100">
                    {isPlayable ? (
                      <Play className="ml-0.5 h-4 w-4 fill-current" />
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
                  <h2 className="mt-1 font-serif text-xl text-ink">{item.title}</h2>
                  <p className="mt-0.5 text-xs text-slate">{item.subtitle}</p>
                </div>
                <p className="mt-3 text-[10px] font-medium tracking-[0.18em] text-slate uppercase group-hover:text-ink">
                  {isPlayable ? 'Watch Clip →' : 'View Feature →'}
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
