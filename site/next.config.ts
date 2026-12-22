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
  // Until a database is connected there is nothing to log in to; say so instead of showing an error.
  rewrites: async () => ({ beforeFiles: [...(process.env.DATABASE_URL ? [] : ['/admin', '/admin/:rest*', '/api/:rest*'].map((source) => ({ source, destination: '/geen-cms' }))), ...WEG.flatMap((w) => [w, ...(w.includes('.') ? [] : [`${w}/:rest*`])]).map((source) => ({ source, destination: '/weg' }))], afterFiles: [], fallback: [] }),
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

const metCms = withPayload(config, { devBundleServerPackages: false })
/**
 * Payload sends `Critical-CH` with every page. Browsers answer that by asking for the page a second
 * time, which costs a first-time guest on a phone more than half a second. Only the admin needs it.
 */
const alleKoppen = metCms.headers!
metCms.headers = async () => (await alleKoppen()).map((regel) => (regel.headers.some((h) => h.key === 'Critical-CH') ? { ...regel, source: '/admin/:path*' } : regel))
export default metCms
