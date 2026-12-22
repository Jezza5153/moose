import Link from 'next/link'
import { Paginakop } from '../../site/Paginakop'

export const metadata = { title: 'Pagina niet gevonden | Lazy Louis' }

export default function NietGevonden() {
  return (
    <>
      <Paginakop titel="Deze tafel is er niet" boven="Oeps" tekst="De pagina die u zoekt bestaat niet (meer). De kaart wel." />
      <section className="vlak"><p className="knoppen knoppen--midden"><Link className="knop knop--bordeaux" href="/lunch">Bekijk de kaart</Link><Link className="knop knop--lijn-donker" href="/">Naar de startpagina</Link></p></section>
    </>
  )
}
