import { notFound } from 'next/navigation'

/** Unknown deeper addresses get our own "not here" page instead of the framework's English one. */
export const generateMetadata = () => ({ title: 'Pagina niet gevonden | Lazy Louis' })
export default function Onbekend() { notFound() }
