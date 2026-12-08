#!/usr/bin/env node
/**
 * Builds a lightweight static export of the Mizuo Peck Next.js redesign
 * targeting GitHub Pages at /v2/, referencing the existing root /img, /Media,
 * and /video assets so zero media files are duplicated.
 */
import fs from 'node:fs'
import path from 'node:path'
import { execFileSync } from 'node:child_process'
import { fileURLToPath } from 'node:url'

const __filename = fileURLToPath(import.meta.url)
const __dirname = path.dirname(__filename)
const WEB_DIR = path.resolve(__dirname, '..')
const API_DIR = path.join(WEB_DIR, 'src', 'app', 'api')
const API_BAK = path.join(WEB_DIR, '.tmp_api_backup')
const PUBLIC_MEDIA = path.join(WEB_DIR, 'public', 'media')
const PUBLIC_MEDIA_BAK = path.join(WEB_DIR, '.tmp_public_media_backup')
const OUT_DIR = path.join(WEB_DIR, 'out')
const NEXT_DIR = path.join(WEB_DIR, '.next')

function moveIfExists(src, dst) {
  if (fs.existsSync(src)) {
    fs.renameSync(src, dst)
    return true
  }
  return false
}

let movedApi = false
let movedMedia = false

try {
  fs.rmSync(OUT_DIR, { recursive: true, force: true })
  fs.rmSync(NEXT_DIR, { recursive: true, force: true })
  movedApi = moveIfExists(API_DIR, API_BAK)
  movedMedia = moveIfExists(PUBLIC_MEDIA, PUBLIC_MEDIA_BAK)

  execFileSync('npx', ['next', 'build'], {
    cwd: WEB_DIR,
    stdio: 'inherit',
    env: {
      ...process.env,
      STATIC_EXPORT: 'true',
      NEXT_PUBLIC_GH_PREVIEW: 'true',
    },
  })
} finally {
  if (movedApi) moveIfExists(API_BAK, API_DIR)
  if (movedMedia) moveIfExists(PUBLIC_MEDIA_BAK, PUBLIC_MEDIA)
}

// Verify static output references existing root media cleanly
const indexHtml = fs.readFileSync(path.join(OUT_DIR, 'index.html'), 'utf8')
const hasV2Next = indexHtml.includes('/v2/_next/')
const hasRootImg = indexHtml.includes('/img/sizes/l/image1.jpg')
const hasNoIndex = indexHtml.includes('noindex')
const hasLeftoverMedia = /"\/media\/(portraits|press|mp_resume)/.test(indexHtml)
console.log(
  JSON.stringify(
    {
      ok: hasV2Next && hasRootImg && hasNoIndex && !hasLeftoverMedia,
      hasV2Next,
      hasRootImg,
      hasNoIndex,
      hasLeftoverMedia,
    },
    null,
    2
  )
)
if (!hasV2Next || !hasRootImg || !hasNoIndex || hasLeftoverMedia) {
  process.exit(1)
}
