/** Links the editor to the real page, so changes show up next to the form while typing. */
export const site = () =>
  (process.env.SITE_URL || (process.env.VERCEL_URL ? `https://${process.env.VERCEL_URL}` : 'http://localhost:3000')).replace(/\/$/, '')

const adres = (pad: string) => `/voorbeeld?pad=${encodeURIComponent(pad)}`

export const voorbeeld = (pad: string) => ({
  preview: () => adres(pad),
  livePreview: { url: () => adres(pad) },
})
export const voorbeeldVan = (pad: (doc: Record<string, unknown>) => string) => ({
  preview: (doc: Record<string, unknown>) => adres(pad(doc)),
  livePreview: { url: ({ data }: { data: Record<string, unknown> }) => adres(pad(data)) },
})
