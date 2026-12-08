import type { Metadata } from 'next'
import { ReelShowcaseClient } from './ReelShowcaseClient'

export const metadata: Metadata = {
  title: 'Acting Reel & Clips',
  description:
    'Watch Mizuo Peck’s official acting reel alongside television, commercial, short film, and broadcast interview clips.',
}

export default function ReelPage() {
  return <ReelShowcaseClient />
}
