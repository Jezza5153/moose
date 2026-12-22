import { haalKaart } from '../../../lib/inhoud'
import { KaartPagina } from '../../../site/KaartPagina'
import { meta } from '../../../site/seo'

export const generateMetadata = async () => meta((await haalKaart('lunch')).seo, '/lunch')
export default function Lunch() {
  return <KaartPagina soort="lunch" kop="Lunchen in hartje Amersfoort" />
}
