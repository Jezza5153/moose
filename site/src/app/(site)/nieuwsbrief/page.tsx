import { NieuwsbriefFormulier } from '../../../site/NieuwsbriefFormulier'
import { Paginakop } from '../../../site/Paginakop'
import { meta } from '../../../site/seo'

export const generateMetadata = () => meta({ titel: 'Nieuwsbrief: één mail per maand | Lazy Louis Amersfoort', omschrijving: 'Eén keer per maand het nieuws van Lazy Louis in uw mail: de nieuwe kaart, seizoensbieren, open zondagen en avonden. Afmelden kan altijd.' }, '/nieuwsbrief')

export default async function Nieuwsbrief({ searchParams }: { searchParams: Promise<{ stand?: string }> }) {
  const { stand } = await searchParams
  return (
    <>
      <Paginakop titel="Post van Lazy Louis" boven="Blijf op de hoogte" tekst="Een nieuwe kaart, een bijzonder bier of een avond die u niet wilt missen. Ongeveer één keer per maand in uw mailbox." />
      <section className="vlak"><div className="briefvak"><NieuwsbriefFormulier bron="nieuwsbriefpagina" begin={typeof stand === 'string' ? stand : undefined} /></div></section>
    </>
  )
}
