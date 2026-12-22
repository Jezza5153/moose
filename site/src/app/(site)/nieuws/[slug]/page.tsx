import Link from 'next/link'
import { notFound } from 'next/navigation'
import { schrijfDatum } from '../../../../lib/datum'
import { haalBericht, haalNieuws } from '../../../../lib/inhoud'
import { Foto, JsonLd } from '../../../../site/klein'
import { Paginakop } from '../../../../site/Paginakop'
import { Rijk } from '../../../../site/Rijk'
import { berichtGegevens, meta } from '../../../../site/seo'

type P = { params: Promise<{ slug: string }> }
export const generateStaticParams = async () => (await haalNieuws()).map(({ slug }) => ({ slug }))
export async function generateMetadata({ params }: P) {
  const n = await haalBericht((await params).slug)
  return n ? meta({ titel: `${n.titel} | Lazy Louis`, omschrijving: n.samenvatting }, `/nieuws/${n.slug}`, n.foto?.url) : {}
}
export default async function Bericht({ params }: P) {
  const n = await haalBericht((await params).slug)
  if (!n) notFound()
  return (
    <>
      <Paginakop titel={n.titel} boven={schrijfDatum(n.datum, { day: 'numeric', month: 'long', year: 'numeric' })} />
      <article className="vlak artikel">
        <nav className="kruimels" aria-label="U bent hier"><Link href="/nieuws">Nieuws</Link> <span aria-hidden="true">/</span> <span aria-current="page">{n.titel}</span></nav>
        {n.foto ? <Foto foto={n.foto} sizes="(max-width: 760px) 100vw, 720px" className="artikel__foto" eerst /> : null}
        <Rijk inhoud={n.inhoud} />
      </article>
      <JsonLd data={berichtGegevens(n)} />
    </>
  )
}
