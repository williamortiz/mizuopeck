export interface CreditRow {
  title: string
  role: string
  production: string
}

export interface TrainingRow {
  program: string
  instructor: string
}

export type WorkCategory = 'Television' | 'Short Film' | 'Commercial' | 'Voice Over & Audio'

export interface WorkItem {
  id: string
  title: string
  subtitle: string
  category: WorkCategory
  thumbnail: string
  videoFile?: string
  embedUrl?: string
  externalUrl?: string
}

export type PressCategory = 'Live Interview' | 'Written Press'

export interface PressItem {
  id: string
  outlet: string
  subtitle: string
  category: PressCategory
  thumbnail: string
  videoFile?: string
  embedUrl?: string
  pdfUrl?: string
  imageUrl?: string
  externalUrl?: string
}

export type PhotoCategory = 'Portraits' | 'On Screen & Commercial' | 'Editorial & Press'

export interface PhotoItem {
  id: string
  src: string
  title: string
  caption: string
  category: PhotoCategory
  aspect?: 'portrait' | 'landscape' | 'square'
}

export interface VideoClip {
  id: string
  title: string
  category: string
  videoFile: string
  poster: string
  description: string
}

const IS_GH_PREVIEW = process.env.NEXT_PUBLIC_GH_PREVIEW === 'true'

export const PORTRAIT_BASE = IS_GH_PREVIEW ? '/img/sizes/l' : '/media/portraits'
export const PRESS_BASE = IS_GH_PREVIEW ? '/img/press' : '/media/press'
export const RESUME_PDF_URL = IS_GH_PREVIEW ? '/Media/mp_resume.pdf' : '/media/mp_resume.pdf'

export function portraitUrl(file: string): string {
  return `${PORTRAIT_BASE}/${file}`
}

export function pressUrl(file: string): string {
  return `${PRESS_BASE}/${file}`
}

export function getVideoSrc(filename: string): string {
  const base = process.env.NEXT_PUBLIC_VIDEO_BASE_URL?.replace(/\/+$/, '')
  if (base) return `${base}/${encodeURIComponent(filename)}`
  if (IS_GH_PREVIEW) return `/video/${encodeURIComponent(filename)}`
  return `/api/video/${encodeURIComponent(filename)}`
}

export const BIO_PARAGRAPHS: string[] = [
  'Mizuo Peck was born and raised in New York City. She is internationally known for her role as Sacajawea in all three of the 20th Century Fox Night at the Museum movies alongside Ben Stiller, Robin Williams, and Rami Malek.',
  'Other Film credits include A Case of You opposite Justin Long and Evan Rachel Wood; Almost in Love with Alan Cumming; and Scenes of the Crime with Jeff Bridges.',
  'Her Television credits include Madam Secretary starring Téa Leoni; Law & Order: Criminal Intent opposite Chris Noth and Annabella Sciorra; a recurring role on All My Children; and the supernatural WB drama, Witchblade.',
  "Mizuo has done commercials and print campaigns for many brands including Chevy, Levi's, Suave, Verizon, and Oil of Olay. Her image has graced gallery walls across the globe in the work of visual artist Barbara Probst. She has also been shot by acclaimed photographer Bruce Weber for L’Uomo Vogue.",
  'Voice Over work includes commercials for KitchenAid and Glade Candles; narrating This is AI, a Discovery Channel documentary; as well as many audiobooks for Simon & Schuster. Her voice was also the soundtrack to an art installation at the Whitney Biennial.',
  "In Theater, Mizuo has performed at the NY International Fringe Festival; the Samuel French Play Festival; and the New Performance Series at the Incubator Arts Project. At the Public Theater, she was in Suzan-Lori Parks' 365 Days/365 Plays and All's Well That Ends Well as a company member of their exclusive Shakespeare Lab Program. Mizuo has a daughter and lives in lower Manhattan.",
]

export const CAREER_HIGHLIGHTS = [
  { label: 'Film', value: 'Night at the Museum I–III', note: '20th Century Fox · Sacajawea' },
  { label: 'Television', value: 'Madam Secretary & Law & Order', note: 'CBS · NBC · Comedy Central' },
  { label: 'Stage', value: 'The Public Theater', note: 'Shakespeare Lab · NYC' },
  { label: 'Editorial', value: 'L’Uomo Vogue & Whitney Biennial', note: 'Bruce Weber · Barbara Probst' },
]

export const HERO_PORTRAITS: PhotoItem[] = [
  {
    id: 'portrait-1',
    src: portraitUrl('image1.jpg'),
    title: 'Studio Portrait I',
    caption: 'Mizuo Peck — New York Studio Headshot',
    category: 'Portraits',
    aspect: 'portrait',
  },
  {
    id: 'portrait-5',
    src: portraitUrl('image5.jpg'),
    title: 'Studio Portrait II',
    caption: 'Mizuo Peck — Editorial Studio Portrait',
    category: 'Portraits',
    aspect: 'portrait',
  },
  {
    id: 'portrait-6',
    src: portraitUrl('image6.jpg'),
    title: 'Studio Portrait III',
    caption: 'Mizuo Peck — Close-Up Editorial',
    category: 'Portraits',
    aspect: 'portrait',
  },
  {
    id: 'portrait-7',
    src: portraitUrl('image7.jpg'),
    title: 'Studio Portrait IV',
    caption: 'Mizuo Peck — Full Editorial Portrait',
    category: 'Portraits',
    aspect: 'portrait',
  },
  {
    id: 'portrait-2',
    src: portraitUrl('image2.jpg'),
    title: 'Studio Portrait V',
    caption: 'Mizuo Peck — Classic Headshot',
    category: 'Portraits',
    aspect: 'portrait',
  },
  {
    id: 'portrait-3',
    src: portraitUrl('image3.jpg'),
    title: 'Studio Portrait VI',
    caption: 'Mizuo Peck — Monochrome Hat Editorial',
    category: 'Portraits',
    aspect: 'portrait',
  },
  {
    id: 'portrait-4',
    src: portraitUrl('image4.jpg'),
    title: 'Studio Portrait VII',
    caption: 'Mizuo Peck — Soft Daylight Portrait',
    category: 'Portraits',
    aspect: 'portrait',
  },
]

export const ARCHIVE_PHOTOS: PhotoItem[] = [
  ...HERO_PORTRAITS,
  {
    id: 'screen-ms',
    src: pressUrl('ms.jpg'),
    title: 'Madam Secretary (CBS)',
    caption: 'On-screen still from Madam Secretary — CBS',
    category: 'On Screen & Commercial',
    aspect: 'landscape',
  },
  {
    id: 'screen-ds',
    src: pressUrl('ds2.jpg'),
    title: 'The Daily Show',
    caption: 'Comedy Central — Co-Star appearance',
    category: 'On Screen & Commercial',
    aspect: 'landscape',
  },
  {
    id: 'screen-witchblade',
    src: pressUrl('witchblade.jpg'),
    title: 'Witchblade (WB)',
    caption: 'Guest Lead still — Witchblade',
    category: 'On Screen & Commercial',
    aspect: 'landscape',
  },
  {
    id: 'screen-chevy',
    src: pressUrl('Chevy.jpg'),
    title: 'Chevrolet EV Campaign',
    caption: 'National commercial campaign',
    category: 'On Screen & Commercial',
    aspect: 'landscape',
  },
  {
    id: 'screen-comcast',
    src: pressUrl('comcast.jpg'),
    title: 'Comcast Business',
    caption: 'National commercial spot',
    category: 'On Screen & Commercial',
    aspect: 'landscape',
  },
  {
    id: 'screen-mm1',
    src: pressUrl('mm1.png'),
    title: 'Meter Maid',
    caption: 'Short film production still',
    category: 'On Screen & Commercial',
    aspect: 'landscape',
  },
  {
    id: 'screen-pom',
    src: pressUrl('pom.jpg'),
    title: 'Peace of Mind',
    caption: 'Short film production still',
    category: 'On Screen & Commercial',
    aspect: 'landscape',
  },
  {
    id: 'screen-mm2',
    src: pressUrl('mm.jpg'),
    title: 'Magritte Moment',
    caption: 'Short film production still',
    category: 'On Screen & Commercial',
    aspect: 'landscape',
  },
  {
    id: 'screen-gr1',
    src: pressUrl('gr1.jpg'),
    title: 'Goddess Rocket',
    caption: 'Short film series — Part 1',
    category: 'On Screen & Commercial',
    aspect: 'landscape',
  },
  {
    id: 'editorial-citymag',
    src: pressUrl('citymag.jpg'),
    title: 'City Magazine Feature',
    caption: 'Editorial print feature & portrait',
    category: 'Editorial & Press',
    aspect: 'portrait',
  },
  {
    id: 'editorial-spreadart',
    src: pressUrl('spread-art.jpg'),
    title: 'Spread Art & Culture Magazine',
    caption: 'Editorial print feature',
    category: 'Editorial & Press',
    aspect: 'portrait',
  },
  {
    id: 'editorial-cliche',
    src: pressUrl('Cliche.jpg'),
    title: 'Cliché Magazine',
    caption: 'Entertainment feature & interview',
    category: 'Editorial & Press',
    aspect: 'square',
  },
  {
    id: 'editorial-sith',
    src: pressUrl('sith_1.jpg'),
    title: 'Stars in the House',
    caption: 'Live broadcast interview',
    category: 'Editorial & Press',
    aspect: 'landscape',
  },
  {
    id: 'editorial-nycarts',
    src: pressUrl('nycarts.jpg'),
    title: 'NYC-ARTS (PBS / WNET)',
    caption: 'Television arts spotlight',
    category: 'Editorial & Press',
    aspect: 'landscape',
  },
  {
    id: 'editorial-jt',
    src: pressUrl('jt.jpg'),
    title: 'The Japan Times',
    caption: 'Voices profile — "Stay curious, never stop learning"',
    category: 'Editorial & Press',
    aspect: 'landscape',
  },
]

export const REEL_CLIPS: VideoClip[] = [
  {
    id: 'main-reel',
    title: 'Official Acting Reel',
    category: 'Primary Showcase',
    videoFile: 'reel.mp4',
    poster: portraitUrl('image5.jpg'),
    description: 'Featured film, television, and dramatic/comedic highlights.',
  },
  {
    id: 'madam-secretary',
    title: 'Madam Secretary',
    category: 'Television · CBS',
    videoFile: 'ms.mp4',
    poster: pressUrl('ms.jpg'),
    description: 'CBS drama appearance directed by James Whitmore.',
  },
  {
    id: 'chevy-ev',
    title: 'Chevrolet EV',
    category: 'Commercial',
    videoFile: 'Chevrolet.mp4',
    poster: pressUrl('Chevy.jpg'),
    description: 'National Chevrolet Electric Vehicle broadcast commercial.',
  },
  {
    id: 'meter-maid',
    title: 'Meter Maid',
    category: 'Short Film',
    videoFile: 'mm.mp4',
    poster: pressUrl('mm1.png'),
    description: 'Independent comedic short film.',
  },
  {
    id: 'peace-of-mind',
    title: 'Peace of Mind',
    category: 'Short Film',
    videoFile: 'pom.mp4',
    poster: pressUrl('pom.jpg'),
    description: 'Independent dramatic short film.',
  },
  {
    id: 'magritte-moment',
    title: 'Magritte Moment',
    category: 'Short Film',
    videoFile: 'mm2.mp4',
    poster: pressUrl('mm.jpg'),
    description: 'Art-house visual short film.',
  },
  {
    id: 'nyc-arts',
    title: 'NYC-ARTS',
    category: 'Television · PBS',
    videoFile: 'nycarts.mp4',
    poster: pressUrl('nycarts.jpg'),
    description: 'Featured segment on NYC-ARTS.',
  },
  {
    id: 'stars-in-the-house',
    title: 'Stars in the House',
    category: 'Live Interview',
    videoFile: 'SITH.mp4',
    poster: pressUrl('sith_1.jpg'),
    description: 'Live broadcast conversation on Stars in the House.',
  },
  {
    id: 'good-day-ny',
    title: 'Good Day New York',
    category: 'Live Interview · FOX 5',
    videoFile: 'GDNY.mp4',
    poster: pressUrl('gdn.jpg'),
    description: 'FOX 5 New York morning television interview.',
  },
  {
    id: 'ct-style',
    title: 'CT Style',
    category: 'Live Interview',
    videoFile: 'ctstyle.mp4',
    poster: pressUrl('CT.jpg'),
    description: 'Television studio interview on CT Style.',
  },
]

export const WORK_ITEMS: WorkItem[] = [
  {
    id: 'daily-show',
    title: 'The Daily Show',
    subtitle: 'Television · Comedy Central',
    category: 'Television',
    thumbnail: pressUrl('ds2.jpg'),
    embedUrl: 'https://www.youtube.com/embed/s8aJmQCnXNw',
    externalUrl: 'https://www.youtube.com/watch?v=s8aJmQCnXNw',
  },
  {
    id: 'madam-secretary',
    title: 'Madam Secretary',
    subtitle: 'Television · CBS',
    category: 'Television',
    thumbnail: pressUrl('ms.jpg'),
    videoFile: 'ms.mp4',
  },
  {
    id: 'comcast',
    title: 'Comcast',
    subtitle: 'Commercial',
    category: 'Commercial',
    thumbnail: pressUrl('comcast.jpg'),
    externalUrl: 'https://www.ispot.tv/ad/7nFM/comcast-business-rolling-in-less',
  },
  {
    id: 'chevy-ev',
    title: 'Chevy EV',
    subtitle: 'Commercial',
    category: 'Commercial',
    thumbnail: pressUrl('Chevy.jpg'),
    videoFile: 'Chevrolet.mp4',
  },
  {
    id: 'kitchenaid',
    title: 'KitchenAid',
    subtitle: 'Voice Over Commercial',
    category: 'Voice Over & Audio',
    thumbnail: pressUrl('kitchenaid.jpg'),
    embedUrl: 'https://www.youtube.com/embed/Nmhc2wB8Bzs',
    externalUrl: 'https://www.youtube.com/watch?v=Nmhc2wB8Bzs',
  },
  {
    id: 'airwick',
    title: 'Airwick',
    subtitle: 'Voice Over Commercial',
    category: 'Voice Over & Audio',
    thumbnail: pressUrl('aw.jpg'),
    embedUrl: 'https://www.youtube.com/embed/RzY0ES4_TJI',
    externalUrl: 'https://www.youtube.com/watch?v=RzY0ES4_TJI',
  },
  {
    id: 'comedy-central',
    title: 'Comedy Central',
    subtitle: 'On-Camera Commercial',
    category: 'Commercial',
    thumbnail: pressUrl('cc.jpg'),
    embedUrl: 'https://www.youtube.com/embed/Fmhqu408uFQ',
    externalUrl: 'https://www.youtube.com/watch?v=Fmhqu408uFQ',
  },
  {
    id: 'meter-maid',
    title: 'Meter Maid',
    subtitle: 'Short Film',
    category: 'Short Film',
    thumbnail: pressUrl('mm1.png'),
    videoFile: 'mm.mp4',
  },
  {
    id: 'peace-of-mind',
    title: 'Peace of Mind',
    subtitle: 'Short Film',
    category: 'Short Film',
    thumbnail: pressUrl('pom.jpg'),
    videoFile: 'pom.mp4',
  },
  {
    id: 'goddess-rocket-1',
    title: 'Goddess Rocket: Part 1',
    subtitle: 'Short Film Series',
    category: 'Short Film',
    thumbnail: pressUrl('gr1.jpg'),
    embedUrl: 'https://player.vimeo.com/video/174138962',
    externalUrl: 'https://vimeo.com/174138962',
  },
  {
    id: 'goddess-rocket-2',
    title: 'Goddess Rocket: Part 2',
    subtitle: 'Short Film Series',
    category: 'Short Film',
    thumbnail: pressUrl('gr2.jpg'),
    embedUrl: 'https://player.vimeo.com/video/174044804',
    externalUrl: 'https://vimeo.com/174044804',
  },
  {
    id: 'goddess-rocket-3',
    title: 'Goddess Rocket: Part 3',
    subtitle: 'Short Film Series',
    category: 'Short Film',
    thumbnail: pressUrl('gr3.jpg'),
    embedUrl: 'https://player.vimeo.com/video/182011032',
    externalUrl: 'https://vimeo.com/182011032',
  },
  {
    id: 'magritte-moment',
    title: 'Magritte Moment',
    subtitle: 'Short Film',
    category: 'Short Film',
    thumbnail: pressUrl('mm.jpg'),
    videoFile: 'mm2.mp4',
  },
  {
    id: 'nyc-arts',
    title: 'NYC-ARTS',
    subtitle: 'Television',
    category: 'Television',
    thumbnail: pressUrl('nycarts.jpg'),
    videoFile: 'nycarts.mp4',
  },
  {
    id: 'this-is-ai',
    title: 'This is AI',
    subtitle: 'Documentary Narration · Discovery Channel',
    category: 'Voice Over & Audio',
    thumbnail: pressUrl('dc2.jpg'),
    embedUrl: 'https://www.youtube.com/embed/H3P87qCdqk4',
    externalUrl: 'https://www.youtube.com/watch?v=H3P87qCdqk4',
  },
  {
    id: 'genesis-wars',
    title: 'The Genesis Wars',
    subtitle: 'Audiobook Narration · Simon & Schuster',
    category: 'Voice Over & Audio',
    thumbnail: pressUrl('tgw.jpg'),
    externalUrl: 'https://www.simonandschuster.com/authors/Mizuo-Peck/163757156',
  },
]

export const PRESS_ITEMS: PressItem[] = [
  {
    id: 'stars-in-the-house',
    outlet: 'Stars in the House',
    subtitle: 'Live Interview',
    category: 'Live Interview',
    thumbnail: pressUrl('sith_1.jpg'),
    videoFile: 'SITH.mp4',
  },
  {
    id: 'good-day-ny-1',
    outlet: 'Good Day New York',
    subtitle: 'Live Interview · FOX 5',
    category: 'Live Interview',
    thumbnail: pressUrl('gdn.jpg'),
    videoFile: 'GDNY.mp4',
  },
  {
    id: 'better-show',
    outlet: 'The Better Show',
    subtitle: 'Live Interview',
    category: 'Live Interview',
    thumbnail: pressUrl('bts.jpg'),
    externalUrl: 'https://www.dailymotion.com/video/x2fukqu',
  },
  {
    id: 'screen-slam',
    outlet: 'Screen Slam',
    subtitle: 'Live Interview',
    category: 'Live Interview',
    thumbnail: pressUrl('SS.jpg'),
    embedUrl: 'https://www.youtube.com/embed/IefeeQU1yes',
    externalUrl: 'https://www.youtube.com/watch?v=IefeeQU1yes',
  },
  {
    id: 'ny-resident',
    outlet: 'New York Resident Magazine',
    subtitle: 'Written Interview · PDF Archive',
    category: 'Written Press',
    thumbnail: pressUrl('nyr.jpg'),
    pdfUrl: pressUrl('newyork_resident.pdf'),
  },
  {
    id: 'alloy-mag',
    outlet: 'Alloy Magazine',
    subtitle: 'Written Interview · PDF Archive',
    category: 'Written Press',
    thumbnail: pressUrl('am.jpg'),
    pdfUrl: pressUrl('alloy.pdf'),
  },
  {
    id: 'city-mag',
    outlet: 'City Magazine',
    subtitle: 'Written Interview · Print Scan',
    category: 'Written Press',
    thumbnail: pressUrl('cm.png'),
    imageUrl: pressUrl('citymag.jpg'),
  },
  {
    id: 'zink-mag',
    outlet: 'Zink Magazine',
    subtitle: 'Written Interview · PDF Archive',
    category: 'Written Press',
    thumbnail: pressUrl('zl.jpg'),
    pdfUrl: pressUrl('ZINK_SUM09_US.pdf'),
  },
  {
    id: 'spread-art',
    outlet: 'Spread Art & Culture Magazine',
    subtitle: 'Written Interview · Print Scan',
    category: 'Written Press',
    thumbnail: pressUrl('sp.jpg'),
    imageUrl: pressUrl('spread-art.jpg'),
  },
  {
    id: 'wwhl',
    outlet: 'Watch What Happens Live',
    subtitle: 'Live Interview · Bravo',
    category: 'Live Interview',
    thumbnail: pressUrl('bv.jpg'),
    externalUrl: 'https://www.facebook.com/video.php?v=10152909513747748',
  },
  {
    id: 'loesch-twins',
    outlet: 'Loesch Twins',
    subtitle: 'Live Interview',
    category: 'Live Interview',
    thumbnail: pressUrl('TLT.jpg'),
    embedUrl: 'https://www.youtube.com/embed/VnbEJTzDfSc?start=110',
    externalUrl: 'https://www.youtube.com/watch?v=VnbEJTzDfSc&t=1m50s',
  },
  {
    id: 'japan-times',
    outlet: 'The Japan Times',
    subtitle: 'Written Interview · Voices',
    category: 'Written Press',
    thumbnail: pressUrl('jt.jpg'),
    externalUrl: 'https://www.japantimes.co.jp/community/2015/03/21/voices/mizuo-peck-stay-curious-never-stop-learning/',
  },
  {
    id: 'backstage-1',
    outlet: 'Backstage',
    subtitle: 'Live Interview Pt. 1',
    category: 'Live Interview',
    thumbnail: pressUrl('bs.jpg'),
    embedUrl: 'https://www.youtube.com/embed/qql1_U8JJIU',
    externalUrl: 'https://www.youtube.com/watch?v=qql1_U8JJIU',
  },
  {
    id: 'backstage-2',
    outlet: 'Backstage',
    subtitle: 'Live Interview Pt. 2',
    category: 'Live Interview',
    thumbnail: pressUrl('bs.jpg'),
    embedUrl: 'https://www.youtube.com/embed/JpePFLJXnzA',
    externalUrl: 'https://www.youtube.com/watch?v=JpePFLJXnzA',
  },
  {
    id: 'backstage-3',
    outlet: 'Backstage',
    subtitle: 'Live Interview Pt. 3',
    category: 'Live Interview',
    thumbnail: pressUrl('bs.jpg'),
    embedUrl: 'https://www.youtube.com/embed/et9OB5XSxB0',
    externalUrl: 'https://www.youtube.com/watch?v=et9OB5XSxB0',
  },
  {
    id: 'cliche-mag',
    outlet: 'Cliché Magazine',
    subtitle: 'Written Interview',
    category: 'Written Press',
    thumbnail: pressUrl('Cliche.jpg'),
    externalUrl: 'https://www.clichemag.com/entertainment-interview/mizuo-peck-interview/',
  },
  {
    id: 'ct-style',
    outlet: 'CT Style',
    subtitle: 'Live Interview',
    category: 'Live Interview',
    thumbnail: pressUrl('CT.jpg'),
    videoFile: 'ctstyle.mp4',
  },
  {
    id: 'good-day-ny-2',
    outlet: 'Good Day New York',
    subtitle: 'Live Interview · Archive',
    category: 'Live Interview',
    thumbnail: pressUrl('gdn.jpg'),
    embedUrl: 'https://www.youtube.com/embed/aloggJ6yp-c',
    externalUrl: 'https://www.youtube.com/watch?v=aloggJ6yp-c',
  },
  {
    id: 'pop-entertainment',
    outlet: 'Pop Entertainment',
    subtitle: 'Written Interview',
    category: 'Written Press',
    thumbnail: pressUrl('pe.jpg'),
    externalUrl: 'https://www.popentertainment.com/mizuopeck.htm',
  },
  {
    id: 'hollywood-com',
    outlet: 'Hollywood.com',
    subtitle: 'Written Article',
    category: 'Written Press',
    thumbnail: pressUrl('hw.jpg'),
    externalUrl: 'https://www.hollywood.com/celebrities/mizuo-peck-night-at-the-museum-interview-60234427/',
  },
  {
    id: 'getty-images',
    outlet: 'Getty Images',
    subtitle: 'Live Interview · Gen Art Film Festival',
    category: 'Live Interview',
    thumbnail: pressUrl('GA.jpg'),
    externalUrl: 'https://www.gettyimages.com/detail/video/14th-annual-gen-art-film-festival-launch-party-new-york-news-footage/85613245',
  },
  {
    id: 'unlocking-ct',
    outlet: 'Unlocking Connecticut',
    subtitle: 'Written Interview',
    category: 'Written Press',
    thumbnail: pressUrl('uc.jpg'),
    externalUrl: 'https://www.unlockingconnecticut.com/2015/04/exclusive-interview-with-actress-mizuo-peck/',
  },
  {
    id: 'refinery29',
    outlet: 'Refinery29',
    subtitle: 'Written Interview',
    category: 'Written Press',
    thumbnail: pressUrl('r29.jpg'),
    externalUrl: 'https://www.refinery29.com/dream-job#slide-1',
  },
  {
    id: 'ew',
    outlet: 'Entertainment Weekly',
    subtitle: 'Written Interview · My Favorite Scene',
    category: 'Written Press',
    thumbnail: pressUrl('ew.jpg'),
    externalUrl: 'https://ew.com/article/2007/01/12/my-favorite-scene-mizuo-peck',
  },
]

export const RESUME = {
  film: [
    { title: 'Night at the Museum: Secret of the Tomb', role: 'Sacajawea', production: 'FOX / Dir. Shawn Levy' },
    { title: 'A Case of You', role: 'Jemily', production: 'IFC / Dir. Kat Coiro' },
    { title: 'Almost in Love', role: 'Kiko', production: 'Dir. Sam Neave' },
    { title: 'Night at the Museum: Battle of the Smithsonian', role: 'Sacajawea', production: 'FOX / Dir. Shawn Levy' },
    { title: 'Night at the Museum', role: 'Sacajawea', production: 'FOX / Dir. Shawn Levy' },
    { title: 'Scenes of the Crime', role: 'Supporting', production: 'Dir. Dominique Forma' },
  ] as CreditRow[],
  television: [
    { title: 'The Daily Show', role: 'Co-Star', production: 'Comedy Central / Dir. Zach Golden' },
    { title: 'Madam Secretary', role: 'Co-Star', production: 'CBS / Dir. James Whitmore' },
    { title: 'Law & Order: Criminal Intent', role: 'Guest Star', production: 'NBC / Dir. Christopher Swartout' },
    { title: 'All My Children', role: 'Recurring', production: 'ABC / Dir. Various' },
    { title: 'Witchblade', role: 'Guest Lead', production: 'WB / Dir. Rick Rosenthal' },
    { title: 'The Party (Pilot)', role: 'Lead', production: 'MTV / Dir. Pamela Thomas' },
  ] as CreditRow[],
  theater: [
    { title: 'Bridesburg', role: 'Lead', production: 'Gene Frankel Theater' },
    { title: 'The Model', role: 'Lead', production: 'Incubator Arts Project' },
    { title: 'All’s Well That Ends Well', role: 'Diana', production: 'Public Theater / Dir. Barry Edelstein' },
    { title: '365 Days / 365 Plays', role: 'Ensemble', production: 'Public Theater / Suzan-Lori Parks' },
    { title: 'What’s My Cue?', role: 'Supporting', production: 'Samuel French Play Festival' },
    { title: 'Burning Botticelli', role: 'Lead', production: 'NY International Fringe Festival' },
  ] as CreditRow[],
  training: [
    { program: 'Voice Over Technique', instructor: 'Lisa Fischoff / Elizabeth Bunnell' },
    { program: 'Public Theater Shakespeare Lab', instructor: 'Oskar Eustis / Barry Edelstein' },
    { program: 'On Camera Audition Technique Intensive', instructor: 'One on One / Bob Krakower' },
    { program: 'On Camera Technique', instructor: 'One on One / Maribeth Fox' },
    { program: 'SUNY Purchase Theatre Conservatory, B.F.A.', instructor: 'Dean Israel Hicks' },
  ] as TrainingRow[],
  skills: [
    'Yoga',
    'Pilates',
    'HIIT / CrossFit',
    'Freestyle / Modern Dance',
    'Pop / Rock Alto',
    'Karaoke',
    'Long Form Narration',
  ],
}

export const REPRESENTATION = [
  {
    division: 'Theater · Film · Television',
    agency: 'Wolf Talent Group',
    phone: '(212) 840-6787',
    phoneHref: 'tel:+12128406787',
    websiteLabel: 'wolftalentgroup.net',
    websiteHref: 'https://www.wolftalentgroup.net',
  },
  {
    division: 'Commercial · Print · Voiceover',
    agency: 'CESD Talent Agency',
    phone: '(212) 477-1666',
    phoneHref: 'tel:+12124771666',
    websiteLabel: 'cesdtalent.com',
    websiteHref: 'https://www.cesdtalent.com',
  },
]

export const SOCIAL_LINKS = [
  { label: 'Instagram', href: 'https://instagram.com/mizuopeck/', handle: '@mizuopeck' },
  { label: 'Facebook', href: 'https://www.facebook.com/mizuopeckofficial', handle: 'mizuopeckofficial' },
  { label: 'YouTube', href: 'https://www.youtube.com/user/mizuopeck', handle: 'Mizuo Peck' },
  { label: 'Cameo', href: 'https://v.cameo.com/e/cvrRuG5xEXb', handle: 'Personalized Videos' },
]
