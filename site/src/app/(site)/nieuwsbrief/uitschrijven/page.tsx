import { MailActie, verborgen } from '../../../../site/Bevestigen'

export const metadata = { ...verborgen, title: 'Uitschrijven | Lazy Louis' }
export default async function Uitschrijven({ searchParams }: { searchParams: Promise<{ t?: string; stand?: string }> }) {
  const { t, stand } = await searchParams
  return <MailActie token={typeof t === 'string' ? t : undefined} stand={stand} naar="/nieuwsbrief/uitschrijven/doen" t={{ titel: 'Uitschrijven', vraag: 'Wilt u geen nieuwsbrief van Lazy Louis meer ontvangen?', knop: 'Schrijf mij uit', gelukt: 'U bent uitgeschreven. U krijgt geen nieuwsbrief meer van ons. Langskomen mag altijd.', mislukt: 'Deze link klopt niet. Stuur ons een mail, dan halen wij u van de lijst.' }} />
}
