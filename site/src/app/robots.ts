import type { MetadataRoute } from 'next'
import { site } from '../cms/voorbeeld'
import { isLive } from '../site/seo'

export const revalidate = 3600
export default function robots(): MetadataRoute.Robots {
  // While the site is waiting for approval nothing may end up in Google next to the old one.
  if (!isLive()) return { rules: { userAgent: '*', disallow: '/' } }
  return { rules: { userAgent: '*', allow: '/', disallow: ['/admin', '/api/', '/voorbeeld', '/nieuwsbrief/'] }, sitemap: `${site()}/sitemap.xml` }
}
