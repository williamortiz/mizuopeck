import type { NextConfig } from 'next'

const isStaticExport = process.env.STATIC_EXPORT === 'true'

const nextConfig: NextConfig = {
  ...(isStaticExport
    ? {
        output: 'export',
        basePath: '/v2',
        trailingSlash: true,
        images: { unoptimized: true },
      }
    : {
        images: {
          formats: ['image/avif', 'image/webp'],
        },
        async redirects() {
          return [
            { source: '/index.html', destination: '/', permanent: true },
            { source: '/reel.html', destination: '/reel', permanent: true },
            { source: '/resume.html', destination: '/resume', permanent: true },
            { source: '/press.html', destination: '/press', permanent: true },
            { source: '/work.html', destination: '/work', permanent: true },
            { source: '/photos.html', destination: '/photos', permanent: true },
            { source: '/photo1.html', destination: '/photos', permanent: true },
            { source: '/photo2.html', destination: '/photos', permanent: true },
            { source: '/photo3.html', destination: '/photos', permanent: true },
            { source: '/photo4.html', destination: '/photos', permanent: true },
            { source: '/contact.html', destination: '/contact', permanent: true },
          ]
        },
      }),
}

export default nextConfig
