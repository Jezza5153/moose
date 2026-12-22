import { notFound } from 'next/navigation'
import { haalInstellingen, haalPagina, haalPaginas } from '../../../lib/inhoud'
import { Foto } from '../../../site/klein'
import { Paginakop } from '../../../site/Paginakop'
import { ReserveerKnop } from '../../../site/Reserveer'
import { Rijk } from '../../../site/Rijk'
import { meta } from '../../../site/seo'

type P = { params: Promise<{ slug: string }> }
export const generateStaticParams = async () => (await haalPaginas()).map(({ slug }) => ({ slug }))
export async function generateMetadata({ params }: P) {
  const p = await haalPagina((await params).slug)
  return p ? meta({ titel: p.seo.titel || `${p.titel} | Lazy Louis`, omschrijving: p.seo.omschrijving || p.intro || '' }, `/${p.slug}`) : {}
}
export default async function EigenPagina({ params }: P) {
  const [p, i] = await Promise.all([haalPagina((await params).slug), haalInstellingen()])
  if (!p) notFound()
  return (
    <>
      <Paginakop titel={p.titel} tekst={p.intro ?? undefined} />
      <div className="vlak eigen">
        {p.blokken.map((b, n) => {
          if (b.blockType === 'tekst') return <Rijk key={n} inhoud={b.tekst} />
          if (b.blockType === 'knop') return <p key={n} className="knoppen knoppen--midden">{b.link === '/reserveren' ? <ReserveerKnop id={i.boekeerlijkId}>{b.tekst}</ReserveerKnop> : <a className="knop knop--bordeaux" href={/^(https?:|mailto:|tel:|\/|#)/i.test(b.link) ? b.link : '/'}>{b.tekst}</a>}</p>
          if (b.blockType === 'fotostrook') return <div key={n} className="strook">{b.fotos.map((f) => <Foto key={f.url} foto={f} sizes="(max-width: 760px) 70vw, 300px" />)}</div>
          return <div key={n} className="tweeluik" data-omgekeerd={b.kant === 'rechts' ? undefined : true}><Rijk inhoud={b.tekst} />{b.foto ? <figure className="lijst"><Foto foto={b.foto} sizes="(max-width: 900px) 100vw, 520px" /></figure> : null}</div>
        })}
      </div>
    </>
  )
}
