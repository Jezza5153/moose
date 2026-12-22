import { haalKaart } from '../../../lib/inhoud'
import { KaartPagina } from '../../../site/KaartPagina'
import { meta } from '../../../site/seo'

export const generateMetadata = async () => meta((await haalKaart('dranken')).seo, '/dranken')
export default function Dranken() {
  return <KaartPagina soort="dranken" kop="Borrelen aan de lange bar" />
}
