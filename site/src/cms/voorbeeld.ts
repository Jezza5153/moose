/**
 * Our own address, for links in mails, for Google and for the login.
 * On Vercel, VERCEL_URL is the address of one deployment and sits behind a Vercel login, so guests
 * must never get it: the production site uses the project's public address.
 */
export const siteUit = (env: Record<string, string | undefined>) => {
  const vercel = env.VERCEL_ENV === 'production' ? env.VERCEL_PROJECT_PRODUCTION_URL || env.VERCEL_URL : env.VERCEL_URL
  return (env.SITE_URL || (vercel ? `https://${vercel}` : 'http://localhost:3000')).replace(/\/$/, '')
}
export const site = () => siteUit(process.env)

/** Every address this same deployment answers to; logging in works on all of them. */
export const eigenAdressen = () => [...new Set([site(), ...[process.env.VERCEL_PROJECT_PRODUCTION_URL, process.env.VERCEL_BRANCH_URL, process.env.VERCEL_URL].filter(Boolean).map((a) => `https://${a}`)])]

/** Links the editor to the real page, so changes show up next to the form while typing. */
const adres = (pad: string) => `/voorbeeld?pad=${encodeURIComponent(pad)}`

export const voorbeeld = (pad: string) => ({
  preview: () => adres(pad),
  livePreview: { url: () => adres(pad) },
})
export const voorbeeldVan = (pad: (doc: Record<string, unknown>) => string) => ({
  preview: (doc: Record<string, unknown>) => adres(pad(doc)),
  livePreview: { url: ({ data }: { data: Record<string, unknown> }) => adres(pad(data)) },
})
