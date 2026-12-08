import type { Metadata } from 'next'
import { PressClient } from './PressClient'

export const metadata: Metadata = {
  title: 'Press & Interviews',
  description:
    'Live television interviews, magazine features, and press archive for Mizuo Peck including Good Day New York, Stars in the House, Entertainment Weekly, The Japan Times, and Backstage.',
}

export default function PressPage() {
  return <PressClient />
}
