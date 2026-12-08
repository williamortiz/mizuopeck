import type { Metadata } from 'next'
import { WorkClient } from './WorkClient'

export const metadata: Metadata = {
  title: 'Work',
  description:
    'Selected television appearances, short films, national commercial campaigns, documentary narration, and audiobooks by Mizuo Peck.',
}

export default function WorkPage() {
  return <WorkClient />
}
