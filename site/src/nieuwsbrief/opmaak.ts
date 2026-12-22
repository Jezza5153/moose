import type { Instellingen } from '../lib/types'

/** Turns a letter into e-mail HTML that Outlook, Gmail and phones all understand: tables, inline styles, no tricks. */
const K = { bordeaux: '#5a1220', goud: '#b88d3e', ivoor: '#fbf6ec', creme: '#f3e9d7', inkt: '#2a1417', zacht: '#654a47' }
const SERIF = "Georgia, 'Times New Roman', serif"
const veilig = (s: unknown) => String(s ?? '').replace(/[&<>"']/g, (c) => `&#${c.charCodeAt(0)};`)

export const absoluut = (link: string, site: string): string | null => {
  const l = link.trim()
  if (/^(https?:\/\/|mailto:|tel:)/i.test(l)) return l
  if (l.startsWith('/') && !l.startsWith('//')) return site + l
  return null
}

type Knoop = { type?: string; text?: string; format?: number | string; tag?: string; listType?: string; children?: Knoop[]; fields?: { url?: string }; url?: string; value?: { url?: string; alt?: string } | number }

const regel = (k: Knoop[] | undefined, site: string): string =>
  (k ?? []).map((n) => {
    if (n.type === 'text') {
      let t = veilig(n.text)
      const f = Number(n.format) || 0
      if (f & 1) t = `<strong>${t}</strong>`
      if (f & 2) t = `<em>${t}</em>`
      if (f & 8) t = `<u>${t}</u>`
      return t
    }
    if (n.type === 'linebreak') return '<br>'
    if (n.type === 'link' || n.type === 'autolink') {
      const url = absoluut(n.fields?.url ?? n.url ?? '', site)
      return url ? `<a href="${veilig(url)}" style="color:${K.bordeaux};text-decoration:underline">${regel(n.children, site)}</a>` : regel(n.children, site)
    }
    return regel(n.children, site)
  }).join('')

export function rijkNaarHtml(inhoud: unknown, site: string): string {
  const root = (inhoud as { root?: Knoop } | null)?.root
  return (root?.children ?? []).map((n) => {
    const p = `margin:0 0 18px;font:18px/1.6 ${SERIF};color:${K.inkt}`
    if (n.type === 'heading') return `<h2 style="margin:28px 0 10px;font:700 23px/1.25 ${SERIF};color:${K.bordeaux}">${regel(n.children, site)}</h2>`
    if (n.type === 'list') {
      const tag = n.listType === 'number' ? 'ol' : 'ul'
      return `<${tag} style="margin:0 0 18px;padding-left:22px;font:18px/1.6 ${SERIF};color:${K.inkt}">${(n.children ?? []).map((li) => `<li style="margin:0 0 6px">${regel(li.children, site)}</li>`).join('')}</${tag}>`
    }
    if (n.type === 'quote') return `<blockquote style="margin:0 0 18px;padding:0 0 0 18px;border-left:2px solid ${K.goud};font:italic 20px/1.5 ${SERIF};color:${K.bordeaux}">${regel(n.children, site)}</blockquote>`
    if (n.type === 'horizontalrule') return `<hr style="border:0;border-top:1px solid ${K.goud};margin:26px 0">`
    if (n.type === 'upload' && typeof n.value === 'object') {
      const url = absoluut(n.value?.url ?? '', site)
      return url ? `<img src="${veilig(url)}" alt="${veilig(n.value?.alt)}" width="536" style="display:block;width:100%;height:auto;margin:0 0 18px">` : ''
    }
    const t = regel(n.children, site)
    return t ? `<p style="${p}">${t}</p>` : ''
  }).join('\n')
}

const kaal = (html: string) =>
  html.replace(/<a href="([^"]+)"[^>]*>([\s\S]*?)<\/a>/g, '$2 ($1)').replace(/<li[^>]*>/g, '- ').replace(/<br>|<\/(p|h2|li|ul|ol|blockquote)>/g, '\n')
    .replace(/<[^>]+>/g, '').replace(/&#(\d+);/g, (_, c) => String.fromCharCode(Number(c))).replace(/[ \t]+\n/g, '\n').replace(/\n{3,}/g, '\n\n').trim()

const knop = (tekst: string, url: string) =>
  `<table role="presentation" cellpadding="0" cellspacing="0" style="margin:8px 0 26px"><tr><td style="background:${K.bordeaux};border-radius:3px"><a href="${veilig(url)}" style="display:inline-block;padding:15px 26px;font:700 16px/1 ${SERIF};color:#f6e3b4;text-decoration:none">${veilig(tekst)}</a></td></tr></table>`

function omslag(o: { i: Instellingen; site: string; voorregel?: string; foto?: { url: string; alt: string } | null; midden: string; voet: string }) {
  const { i, site } = o
  return `<!doctype html><html lang="nl"><head><meta charset="utf-8"><meta name="viewport" content="width=device-width"><meta name="color-scheme" content="light"><title>${veilig(i.naam)}</title></head>
<body style="margin:0;background:${K.creme}">${o.voorregel ? `<div style="display:none;max-height:0;overflow:hidden">${veilig(o.voorregel)}</div>` : ''}
<table role="presentation" width="100%" cellpadding="0" cellspacing="0" style="background:${K.creme}"><tr><td align="center" style="padding:24px 12px">
<table role="presentation" width="600" cellpadding="0" cellspacing="0" style="width:100%;max-width:600px;background:${K.ivoor}">
<tr><td align="center" style="background:${K.bordeaux};padding:30px 24px 26px;border-bottom:3px solid ${K.goud}"><a href="${veilig(site)}" style="text-decoration:none"><span style="display:block;font:700 34px/1.1 ${SERIF};letter-spacing:1px;color:#ecd08a">${veilig(i.naam)}</span><span style="display:block;margin-top:8px;font:13px/1.3 ${SERIF};letter-spacing:3px;text-transform:uppercase;color:#f3e3bd">${veilig(i.ondertitel)}</span></a></td></tr>
${o.foto ? `<tr><td><img src="${veilig(o.foto.url)}" alt="${veilig(o.foto.alt)}" width="600" style="display:block;width:100%;height:auto"></td></tr>` : ''}
<tr><td style="padding:34px 32px 18px">${o.midden}</td></tr>
<tr><td style="padding:22px 32px 30px;border-top:1px solid #e2d3b6;font:14px/1.6 ${SERIF};color:${K.zacht}">${veilig(i.naam)}, ${veilig(i.straat)}, ${veilig(i.postcode)} ${veilig(i.plaats)}<br>${veilig(i.telefoon)} · <a href="mailto:${veilig(i.email)}" style="color:${K.zacht}">${veilig(i.email)}</a><br><br>${o.voet}</td></tr>
</table></td></tr></table></body></html>`
}

export type Avond = { titel: string; wanneer: string; samenvatting: string }
export type Brief = { onderwerp: string; voorregel?: string | null; foto?: { url: string; alt: string } | null; inhoud: unknown; knopTekst?: string | null; knopLink?: string | null; avonden: Avond[] }

export function maakBrief(b: Brief, i: Instellingen, site: string, uitschrijfLink: string) {
  let midden = rijkNaarHtml(b.inhoud, site)
  const link = b.knopLink ? absoluut(b.knopLink, site) : null
  if (b.knopTekst && link) midden += knop(b.knopTekst, link)
  if (b.avonden.length)
    midden += `<h2 style="margin:28px 0 14px;padding-top:24px;border-top:1px solid #e2d3b6;font:700 23px/1.25 ${SERIF};color:${K.bordeaux}">Binnenkort bij ons</h2>` +
      b.avonden.map((a) => `<p style="margin:0 0 16px;font:17px/1.55 ${SERIF};color:${K.inkt}"><strong>${veilig(a.titel)}</strong><br><em>${veilig(a.wanneer)}</em><br>${veilig(a.samenvatting)}</p>`).join('')
  const voet = `U krijgt deze mail omdat u zich heeft aangemeld voor onze nieuwsbrief. <a href="${veilig(uitschrijfLink)}" style="color:${K.zacht}">Uitschrijven</a> kan altijd.`
  const foto = b.foto ? { url: absoluut(b.foto.url, site) ?? '', alt: b.foto.alt } : null
  return {
    html: omslag({ i, site, voorregel: b.voorregel ?? undefined, foto: foto?.url ? foto : null, midden, voet }),
    tekst: `${kaal(midden)}\n\n--\n${i.naam}, ${i.straat}, ${i.postcode} ${i.plaats}\n${i.telefoon}\n\nUitschrijven: ${uitschrijfLink}`,
  }
}

export function maakBevestiging(i: Instellingen, site: string, link: string, voornaam?: string | null) {
  const midden = `<p style="margin:0 0 18px;font:18px/1.6 ${SERIF};color:${K.inkt}">${voornaam ? `Dag ${veilig(voornaam)},` : 'Goedendag,'}</p>
<p style="margin:0 0 18px;font:18px/1.6 ${SERIF};color:${K.inkt}">Leuk dat u op de hoogte wilt blijven. Nog één klik en u staat op de lijst.</p>${knop('Ja, schrijf mij in', link)}
<p style="margin:0 0 18px;font:16px/1.6 ${SERIF};color:${K.zacht}">Heeft u zich niet aangemeld? Dan hoeft u niets te doen. U hoort verder niets van ons.</p>`
  return {
    onderwerp: `Bevestig uw aanmelding bij ${i.naam}`,
    html: omslag({ i, site, voorregel: 'Nog één klik en u staat op de lijst.', midden, voet: 'De link werkt 14 dagen.' }),
    tekst: `${voornaam ? `Dag ${voornaam},` : 'Goedendag,'}\n\nLeuk dat u op de hoogte wilt blijven. Bevestig uw aanmelding via deze link:\n${link}\n\nHeeft u zich niet aangemeld? Dan hoeft u niets te doen.\n\n${i.naam}`,
  }
}
