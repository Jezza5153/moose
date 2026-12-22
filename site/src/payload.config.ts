import path from 'node:path'
import { fileURLToPath } from 'node:url'
import { postgresAdapter } from '@payloadcms/db-postgres'
import { resendAdapter } from '@payloadcms/email-resend'
import {
  AlignFeature, BlockquoteFeature, BoldFeature, FixedToolbarFeature, HeadingFeature, HorizontalRuleFeature, InlineToolbarFeature, ItalicFeature,
  LinkFeature, OrderedListFeature, ParagraphFeature, UnderlineFeature, UnorderedListFeature, UploadFeature, lexicalEditor,
} from '@payloadcms/richtext-lexical'
import { vercelBlobStorage } from '@payloadcms/storage-vercel-blob'
import { nl } from '@payloadcms/translations/languages/nl'
import { buildConfig } from 'payload'
import sharp from 'sharp'
import { Gebruikers } from './cms/collecties/gebruikers'
import { Agenda, Fotos, Nieuws, Paginas, Vacatures } from './cms/collecties/inhoud'
import { Abonnees, Nieuwsbrieven, Verzendingen } from './cms/collecties/nieuwsbrief'
import { Instellingen, Openingstijden } from './cms/onderdelen/instellingen'
import { kaarten } from './cms/onderdelen/kaarten'
import { Startpagina, VacaturesPagina, Verhaal, Vragen } from './cms/onderdelen/paginas'
import { eigenAdressen, site } from './cms/voorbeeld'

const hier = path.dirname(fileURLToPath(import.meta.url))
const secret = process.env.PAYLOAD_SECRET ?? ''
// A guessable secret would let anyone forge a login or an unsubscribe link, so a live database needs a real one.
if (process.env.DATABASE_URL && secret.length < 32) throw new Error('PAYLOAD_SECRET ontbreekt of is korter dan 32 tekens.')

export default buildConfig({
  secret: secret || 'geen-database-dus-geen-login',
  serverURL: site(),
  csrf: eigenAdressen(),
  admin: {
    user: Gebruikers.slug,
    importMap: { baseDir: hier, importMapFile: path.resolve(hier, 'app/(cms)/admin/importMap.js') },
    theme: 'light',
    dateFormat: 'd MMMM yyyy, HH:mm',
    meta: { titleSuffix: ' · Lazy Louis', robots: 'noindex, nofollow', icons: [{ rel: 'icon', type: 'image/svg+xml', url: '/icoon.svg' }] },
    components: {
      graphics: { Logo: '/cms/componenten/Merk#Logo', Icon: '/cms/componenten/Merk#Icoon' },
      beforeDashboard: ['/cms/componenten/Welkom#Welkom'],
      beforeNavLinks: ['/cms/componenten/Merk#NaarDeSite'],
      views: { prijzen: { Component: '/cms/componenten/Prijzen#PrijzenPagina', path: '/prijzen', meta: { title: 'Prijzen aanpassen' } } },
    },
    livePreview: { breakpoints: [{ name: 'telefoon', label: 'Telefoon', width: 390, height: 780 }, { name: 'tablet', label: 'Tablet', width: 820, height: 1100 }, { name: 'computer', label: 'Computer', width: 1440, height: 900 }] },
  },
  i18n: { supportedLanguages: { nl }, fallbackLanguage: 'nl' },
  collections: [Nieuws, Agenda, Vacatures, Fotos, Paginas, Nieuwsbrieven, Abonnees, Verzendingen, Gebruikers],
  globals: [...kaarten, Startpagina, Verhaal, Vragen, VacaturesPagina, Openingstijden, Instellingen],
  editor: lexicalEditor({
    features: [
      FixedToolbarFeature(), InlineToolbarFeature(), ParagraphFeature(), HeadingFeature({ enabledHeadingSizes: ['h2', 'h3'] }), BoldFeature(), ItalicFeature(), UnderlineFeature(),
      LinkFeature({ enabledCollections: [] }), UnorderedListFeature(), OrderedListFeature(), BlockquoteFeature(), HorizontalRuleFeature(), AlignFeature(),
      UploadFeature({ enabledCollections: ['fotos'] }),
    ],
  }),
  db: postgresAdapter({
    pool: { connectionString: process.env.DATABASE_URL || 'postgres://geen-database', max: process.env.VERCEL ? 3 : 10 },
    push: false,
    migrationDir: path.resolve(hier, 'migraties'),
  }),
  email: process.env.RESEND_API_KEY
    ? resendAdapter({ apiKey: process.env.RESEND_API_KEY, defaultFromAddress: (process.env.NIEUWSBRIEF_VAN ?? '').replace(/^.*<|>$/g, '') || 'website@lazylouis.nl', defaultFromName: 'Lazy Louis' })
    : undefined,
  plugins: [
    vercelBlobStorage({
      enabled: Boolean(process.env.BLOB_READ_WRITE_TOKEN),
      collections: { fotos: { disablePayloadAccessControl: true } },
      token: process.env.BLOB_READ_WRITE_TOKEN,
      clientUploads: true, // phone photos are bigger than a server function may receive
    }),
  ],
  graphQL: { disable: true },
  telemetry: false,
  sharp,
  typescript: { outputFile: path.resolve(hier, 'payload-types.ts') },
  upload: { limits: { fileSize: 25_000_000 } },
})
