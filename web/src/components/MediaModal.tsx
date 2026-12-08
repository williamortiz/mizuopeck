'use client'

import * as React from 'react'
import { ExternalLink, X } from 'lucide-react'
import { getVideoSrc } from '@/data/portfolio'

export interface ModalMediaPayload {
  title: string
  subtitle?: string
  videoFile?: string
  embedUrl?: string
  imageUrl?: string
  poster?: string
  externalUrl?: string
}

export function MediaModal({
  media,
  onClose,
}: {
  media: ModalMediaPayload | null
  onClose: () => void
}) {
  React.useEffect(() => {
    if (!media) return
    const onKey = (e: KeyboardEvent) => {
      if (e.key === 'Escape') onClose()
    }
    const prevOverflow = document.body.style.overflow
    document.body.style.overflow = 'hidden'
    window.addEventListener('keydown', onKey)
    return () => {
      document.body.style.overflow = prevOverflow
      window.removeEventListener('keydown', onKey)
    }
  }, [media, onClose])

  if (!media) return null

  return (
    <div
      role="dialog"
      aria-modal="true"
      aria-label={media.title}
      onClick={onClose}
      className="fixed inset-0 z-50 flex items-center justify-center bg-obsidian/92 p-4 backdrop-blur-sm sm:p-8"
    >
      <div
        onClick={(e) => e.stopPropagation()}
        className="relative flex max-h-[92vh] w-full max-w-5xl flex-col overflow-hidden border border-white/15 bg-obsidian text-alabaster shadow-2xl"
      >
        <div className="flex items-center justify-between border-b border-white/10 px-5 py-4">
          <div className="min-w-0 pr-4">
            <h2 className="truncate font-serif text-xl tracking-wide text-alabaster sm:text-2xl">
              {media.title}
            </h2>
            {media.subtitle && (
              <p className="mt-0.5 text-xs tracking-[0.16em] text-alabaster/65 uppercase">
                {media.subtitle}
              </p>
            )}
          </div>
          <div className="flex items-center gap-3">
            {media.externalUrl && (
              <a
                href={media.externalUrl}
                target="_blank"
                rel="noopener noreferrer"
                className="hidden items-center gap-1.5 border border-white/20 px-3 py-1.5 text-[11px] tracking-[0.16em] text-alabaster/85 uppercase transition-colors hover:border-white hover:text-white sm:inline-flex"
              >
                Open Source <ExternalLink className="h-3.5 w-3.5" />
              </a>
            )}
            <button
              type="button"
              onClick={onClose}
              aria-label="Close media viewer"
              className="rounded-full border border-white/20 p-2 text-alabaster/80 transition-colors hover:border-white hover:text-white"
            >
              <X className="h-4 w-4" />
            </button>
          </div>
        </div>

        <div className="flex flex-1 items-center justify-center overflow-auto bg-black">
          {media.videoFile ? (
            <video
              key={media.videoFile}
              src={getVideoSrc(media.videoFile)}
              poster={media.poster}
              controls
              autoPlay
              playsInline
              className="max-h-[76vh] w-full bg-black object-contain"
            />
          ) : media.embedUrl ? (
            <div className="aspect-video w-full">
              <iframe
                src={media.embedUrl}
                title={media.title}
                allow="accelerometer; autoplay; clipboard-write; encrypted-media; gyroscope; picture-in-picture"
                allowFullScreen
                className="h-full w-full border-0"
              />
            </div>
          ) : media.imageUrl ? (
            // eslint-disable-next-line @next/next/no-img-element
            <img
              src={media.imageUrl}
              alt={media.title}
              className="max-h-[78vh] w-auto object-contain p-2"
            />
          ) : null}
        </div>
      </div>
    </div>
  )
}
