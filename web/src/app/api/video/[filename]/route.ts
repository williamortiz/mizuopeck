import { NextRequest, NextResponse } from 'next/server'
import fs from 'node:fs'
import path from 'node:path'

const ALLOWED_VIDEOS = new Set([
  'reel.mp4',
  'ms.mp4',
  'Chevrolet.mp4',
  'mm.mp4',
  'pom.mp4',
  'mm2.mp4',
  'nycarts.mp4',
  'SITH.mp4',
  'GDNY.mp4',
  'ctstyle.mp4',
])

export async function GET(
  request: NextRequest,
  context: { params: Promise<{ filename: string }> }
) {
  const { filename } = await context.params
  if (!ALLOWED_VIDEOS.has(filename)) {
    return NextResponse.json({ error: 'Video not found' }, { status: 404 })
  }

  const videoDir = path.resolve(process.cwd(), '..', 'video')
  const filePath = path.join(videoDir, filename)
  if (!fs.existsSync(filePath)) {
    return NextResponse.json(
      { error: 'Video file not available locally — set NEXT_PUBLIC_VIDEO_BASE_URL for production CDN.' },
      { status: 404 }
    )
  }

  const stat = fs.statSync(filePath)
  const fileSize = stat.size
  const range = request.headers.get('range')

  if (range) {
    const parts = range.replace(/bytes=/, '').split('-')
    const start = Math.max(0, parseInt(parts[0], 10) || 0)
    const end = parts[1] ? Math.min(fileSize - 1, parseInt(parts[1], 10)) : Math.min(start + 2 * 1024 * 1024 - 1, fileSize - 1)
    if (start >= fileSize || end < start) {
      return new NextResponse(null, {
        status: 416,
        headers: { 'Content-Range': `bytes */${fileSize}` },
      })
    }
    const chunkSize = end - start + 1
    const stream = fs.createReadStream(filePath, { start, end })
    const webStream = new ReadableStream({
      start(controller) {
        stream.on('data', (chunk) => controller.enqueue(chunk))
        stream.on('end', () => controller.close())
        stream.on('error', (err) => controller.error(err))
      },
      cancel() {
        stream.destroy()
      },
    })

    return new NextResponse(webStream, {
      status: 206,
      headers: {
        'Content-Range': `bytes ${start}-${end}/${fileSize}`,
        'Accept-Ranges': 'bytes',
        'Content-Length': String(chunkSize),
        'Content-Type': 'video/mp4',
        'Cache-Control': 'public, max-age=3600',
      },
    })
  }

  const stream = fs.createReadStream(filePath)
  const webStream = new ReadableStream({
    start(controller) {
      stream.on('data', (chunk) => controller.enqueue(chunk))
      stream.on('end', () => controller.close())
      stream.on('error', (err) => controller.error(err))
    },
    cancel() {
      stream.destroy()
    },
  })

  return new NextResponse(webStream, {
    status: 200,
    headers: {
      'Accept-Ranges': 'bytes',
      'Content-Length': String(fileSize),
      'Content-Type': 'video/mp4',
      'Cache-Control': 'public, max-age=3600',
    },
  })
}
