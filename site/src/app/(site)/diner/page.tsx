import { haalKaart } from '../../../lib/inhoud'
import { KaartPagina } from '../../../site/KaartPagina'
import { meta } from '../../../site/seo'

export const generateMetadata = async () => meta((await haalKaart('diner')).seo, '/diner')
export default function Diner() {
  return <KaartPagina soort="diner" kop="Dineren in hartje Amersfoort" />
}
