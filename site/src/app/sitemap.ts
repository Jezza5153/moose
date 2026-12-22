import type { MetadataRoute } from 'next'
import { site } from '../cms/voorbeeld'
import { haalKaart, haalNieuws, haalPaginas } from '../lib/inhoud'

export const revalidate = 3600
export default async function sitemap(): Promise<MetadataRoute.Sitemap> {
  const s = site()
  const [kaarten, nieuws, paginas] = await Promise.all([Promise.all((['lunch', 'diner', 'dranken'] as const).map(haalKaart)), haalNieuws(), haalPaginas()])
  return [
    ...['', '/verhaal', '/reserveren', '/agenda', '/nieuws', '/vacatures', '/contact', '/nieuwsbrief', '/privacy', '/en'].map((p) => ({ url: s + p })),
    // A date only where we really know when it changed.
    ...kaarten.map((k) => ({ url: `${s}/${k.soort}`, ...(k.gewijzigdOp ? { lastModified: k.gewijzigdOp } : {}) })),
    ...nieuws.map((n) => ({ url: `${s}/nieuws/${n.slug}`, lastModified: n.datum })),
    ...paginas.map((p) => ({ url: `${s}/${p.slug}`, lastModified: p.gewijzigdOp })),
  ]
}
