'use client'

import * as React from 'react'
import Image from 'next/image'
import { Download, Film, Play } from 'lucide-react'
import { REEL_CLIPS, RESUME_PDF_URL, getVideoSrc } from '@/data/portfolio'

export function ReelShowcaseClient() {
  const [selectedId, setSelectedId] = React.useState(REEL_CLIPS[0].id)
  const activeClip = REEL_CLIPS.find((c) => c.id === selectedId) ?? REEL_CLIPS[0]

  return (
    <div>
      {/* Dark Cinema Theater Stage */}
      <section className="bg-obsidian text-alabaster">
        <div className="mx-auto max-w-6xl px-6 py-12 sm:px-8 lg:py-16">
          <div className="flex flex-col justify-between gap-4 sm:flex-row sm:items-end">
            <div>
              <p className="text-[11px] font-semibold tracking-[0.26em] text-[#D89A8C] uppercase">
                {activeClip.category}
              </p>
              <h1 className="mt-2 font-serif text-3xl font-normal tracking-wide sm:text-5xl">
                {activeClip.title}
              </h1>
              <p className="mt-2 max-w-2xl text-sm text-alabaster/70">
                {activeClip.description}
              </p>
            </div>
            <a
              href={RESUME_PDF_URL}
              target="_blank"
              rel="noopener noreferrer"
              className="inline-flex shrink-0 items-center gap-2 border border-white/20 px-4 py-2.5 text-[11px] font-medium tracking-[0.2em] text-alabaster uppercase transition-colors hover:border-white hover:bg-white hover:text-obsidian"
            >
              <Download className="h-3.5 w-3.5" />
              Resume PDF
            </a>
          </div>

          <div className="mt-8 overflow-hidden border border-white/15 bg-black shadow-2xl">
            <video
              key={activeClip.videoFile}
              src={getVideoSrc(activeClip.videoFile)}
              poster={activeClip.poster}
              controls
              playsInline
              preload="metadata"
              className="aspect-video w-full bg-black object-contain"
            />
          </div>
        </div>
      </section>

      {/* Clip Archive Selector */}
      <section className="mx-auto max-w-6xl px-6 py-16 sm:px-8">
        <div className="flex items-center gap-2 text-xs font-semibold tracking-[0.22em] text-vermilion uppercase">
          <Film className="h-4 w-4" />
          <span>All Video Reels &amp; Appearances ({REEL_CLIPS.length})</span>
        </div>
        <h2 className="mt-2 font-serif text-3xl font-normal text-ink">
          Select a Clip to Play
        </h2>

        <div className="mt-8 grid gap-5 sm:grid-cols-2 lg:grid-cols-3">
          {REEL_CLIPS.map((clip) => {
            const isSelected = clip.id === activeClip.id
            return (
              <button
                key={clip.id}
                type="button"
                onClick={() => {
                  setSelectedId(clip.id)
                  window.scrollTo({ top: 0, behavior: 'smooth' })
                }}
                className={`group flex flex-col overflow-hidden border text-left transition-all ${
                  isSelected
                    ? 'border-vermilion bg-white shadow-md ring-1 ring-vermilion'
                    : 'border-hairline bg-white hover:border-ink/40 hover:shadow-md'
                }`}
              >
                <div className="relative aspect-video w-full overflow-hidden bg-obsidian">
                  <Image
                    src={clip.poster}
                    alt={clip.title}
                    fill
                    sizes="(max-width: 640px) 100vw, (max-width: 1024px) 50vw, 33vw"
                    className="object-cover transition-transform duration-500 group-hover:scale-105"
                  />
                  <div className="absolute inset-0 flex items-center justify-center bg-obsidian/30 transition-colors group-hover:bg-obsidian/15">
                    <span
                      className={`flex h-11 w-11 items-center justify-center rounded-full border border-white/40 backdrop-blur-sm transition-transform group-hover:scale-110 ${
                        isSelected ? 'bg-vermilion text-white' : 'bg-obsidian/65 text-white'
                      }`}
                    >
                      <Play className="ml-0.5 h-4 w-4 fill-current" />
                    </span>
                  </div>
                </div>
                <div className="p-4">
                  <p className="text-[10px] font-semibold tracking-[0.2em] text-vermilion uppercase">
                    {clip.category}
                  </p>
                  <p className="mt-1 font-serif text-xl text-ink">{clip.title}</p>
                  <p className="mt-1 line-clamp-2 text-xs leading-relaxed text-slate">
                    {clip.description}
                  </p>
                </div>
              </button>
            )
          })}
        </div>
      </section>
    </div>
  )
}
