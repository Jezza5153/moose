import type { Metadata, Viewport } from 'next'
import { EB_Garamond, Pinyon_Script, Playfair_Display_SC } from 'next/font/google'
import { draftMode } from 'next/headers'
import type { ReactNode } from 'react'
import { site } from '../../cms/voorbeeld'
import { haalInstellingen, haalOpeningstijden, haalPaginas } from '../../lib/inhoud'
import { JsonLd } from '../../site/klein'
import { Duimbalk, KopVanDeSite, VoetVanDeSite } from '../../site/Omlijsting'
import { isLive, websiteGegevens, zaakGegevens } from '../../site/seo'
import { Voorbeeldbalk } from '../../site/Voorbeeldbalk'
import './site.css'

// Served from our own domain: no visitor data goes to Google Fonts. Only the heading font loads ahead of the photo.
const titel = Playfair_Display_SC({ subsets: ['latin'], weight: ['400', '700'], style: ['normal'], variable: '--f-titel', display: 'swap' })
const lees = EB_Garamond({ subsets: ['latin'], weight: ['400', '500', '600'], style: ['normal', 'italic'], variable: '--f-lees', display: 'swap', preload: false })
const zwier = Pinyon_Script({ subsets: ['latin'], weight: '400', variable: '--f-zwier', display: 'swap', preload: false })

export const revalidate = 3600

export function generateMetadata(): Metadata {
  return {
    metadataBase: new URL(site()), icons: { icon: [{ url: '/icoon.svg', type: 'image/svg+xml' }], apple: '/icoon-180.png' }, manifest: undefined,
    robots: isLive() ? { index: true, follow: true, 'max-image-preview': 'large' } : { index: false, follow: false },
    formatDetection: { telephone: false },
  }
}
export const viewport: Viewport = { themeColor: '#4a0f1b', colorScheme: 'light', viewportFit: 'cover' }

export default async function Layout({ children }: { children: ReactNode }) {
  const [i, uren, paginas, { isEnabled }] = await Promise.all([haalInstellingen(), haalOpeningstijden(), haalPaginas(), draftMode()])
  return (
    <html lang="nl" className={`${titel.variable} ${lees.variable} ${zwier.variable}`}>
      <body>
        {isEnabled ? <Voorbeeldbalk server={site()} /> : null}
        <KopVanDeSite i={i} />
        <main id="inhoud">{children}</main>
        <VoetVanDeSite i={i} uren={uren} paginas={paginas} />
        <Duimbalk i={i} />
        <JsonLd data={zaakGegevens(i, uren)} />
        <JsonLd data={websiteGegevens(i)} />
      </body>
    </html>
  )
}
