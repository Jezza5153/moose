import { withPayload } from '@payloadcms/next/withPayload'
import type { NextConfig } from 'next'
import { KORT, OMLEIDINGEN, WEG } from './src/omleidingen'

const config: NextConfig = {
  poweredByHeader: false,
  experimental: { agentUpgrade: false },
  images: {
    formats: ['image/avif', 'image/webp'],
    qualities: [60, 75, 82],
    localPatterns: [{ pathname: '/foto/**' }, { pathname: '/api/fotos/file/**' }],
    remotePatterns: [{ protocol: 'https', hostname: '*.public.blob.vercel-storage.com' }],
  },
  redirects: async () => [
    ...['p', 'page_id'].flatMap((key) => Object.entries(KORT).map(([value, naar]) => ({ source: '/', has: [{ type: 'query' as const, key, value }], destination: `${naar}?`, permanent: true }))),
    ...Object.entries(OMLEIDINGEN).flatMap(([destination, oud]) => oud.map((source) => ({ source, destination, permanent: true }))),
  ],
  rewrites: async () => ({ beforeFiles: WEG.flatMap((w) => [w, ...(w.includes('.') ? [] : [`${w}/:rest*`])]).map((source) => ({ source, destination: '/weg' })), afterFiles: [], fallback: [] }),
  headers: async () => [
    { source: '/:pad*', headers: [
      { key: 'X-Content-Type-Options', value: 'nosniff' },
      { key: 'Referrer-Policy', value: 'strict-origin-when-cross-origin' },
      { key: 'X-Frame-Options', value: 'SAMEORIGIN' }, // the CMS shows our own pages in a frame; nobody else may
      { key: 'Permissions-Policy', value: 'camera=(), microphone=(), geolocation=()' },
      { key: 'Strict-Transport-Security', value: 'max-age=31536000' },
    ] },
    { source: '/:map(merk|textuur|foto)/:bestand*', headers: [{ key: 'Cache-Control', value: 'public, max-age=604800, stale-while-revalidate=2592000' }] },
  ],
}

export default withPayload(config, { devBundleServerPackages: false })
