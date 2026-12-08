import type { Metadata } from 'next'
import { PhotosClient } from './PhotosClient'

export const metadata: Metadata = {
  title: 'Photos',
  description:
    'Studio headshots, on-screen stills, commercial photography, and editorial press portraits of Mizuo Peck.',
}

export default function PhotosPage() {
  return <PhotosClient />
}
