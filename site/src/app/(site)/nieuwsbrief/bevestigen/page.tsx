import { MailActie, verborgen } from '../../../../site/Bevestigen'

export const metadata = { ...verborgen, title: 'Bijna op de lijst | Lazy Louis' }
export default async function Bevestigen({ searchParams }: { searchParams: Promise<{ t?: string; stand?: string }> }) {
  const { t, stand } = await searchParams
  return <MailActie token={typeof t === 'string' ? t : undefined} stand={stand} naar="/nieuwsbrief/bevestigen/doen" t={{ titel: 'Bijna op de lijst', vraag: 'Wilt u de nieuwsbrief van Lazy Louis ontvangen?', knop: 'Ja, schrijf mij in', gelukt: 'Gelukt. U staat op de lijst. Tot de volgende brief.', mislukt: 'Deze link werkt niet meer. Meld u gerust opnieuw aan.' }} />
}
