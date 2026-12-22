# Lazy Louis, website en beheer

Next.js met Payload CMS (Postgres). Gasten zien snelle statische pagina's; wie op **Publiceren** klikt, ververst ze.

## Lokaal draaien

```sh
npm install
cp .env.example .env     # vul DATABASE_URL, PAYLOAD_SECRET en de eerste beheerder in
npx payload migrate && npx tsx scripts/zaaien.ts
npm run dev              # site: localhost:3000, beheer: localhost:3000/admin
```

Zonder `DATABASE_URL` draait de site op de ingebouwde begininhoud (`src/content`). Het beheer en de nieuwsbrief staan dan uit. Dat is genoeg om het ontwerp te laten zien.

## Online zetten (Vercel)

[Zet Lazy Louis online](https://vercel.com/new/clone?repository-url=https%3A%2F%2Fgithub.com%2FJezza5153%2Fmoose%2Ftree%2Flazy-louis-site%2Fsite&project-name=lazy-louis&repository-name=lazy-louis&env=PAYLOAD_SECRET%2CEERSTE_BEHEERDER_EMAIL%2CEERSTE_BEHEERDER_WACHTWOORD&envDescription=PAYLOAD_SECRET%3A%20verzin%20minstens%2032%20willekeurige%20tekens.%20De%20andere%20twee%20zijn%20jouw%20eigen%20login%20voor%20het%20beheer.&stores=%5B%7B%22type%22%3A%22integration%22%2C%22integrationSlug%22%3A%22neon%22%2C%22productSlug%22%3A%22neon%22%2C%22protocol%22%3A%22storage%22%7D%2C%7B%22type%22%3A%22blob%22%2C%22access%22%3A%22public%22%7D%5D)

Die link maakt een eigen repository van deze map en een Vercel-project, met een Neon-database en fotoopslag (Blob, public) erbij. Vul drie dingen in: een `PAYLOAD_SECRET` van minstens 32 willekeurige tekens, en het mailadres en wachtwoord voor de eerste beheerder. De eerste deploy maakt de tabellen en vult de begininhoud. Bestaande inhoud wordt daarna nooit overschreven.

Zoekmachines worden geweerd tot `SITE_LIVE=1`. De nieuwsbrief werkt zodra de `RESEND_`- en `NIEUWSBRIEF_`-variabelen uit `.env.example` zijn gezet.

## Live gaan op lazylouis.nl

- `SITE_URL=https://lazylouis.nl` en `SITE_LIVE=1`, daarna opnieuw deployen.
- DNS: alleen de A- en www-records aanpassen. **MX en de bestaande SPF-regel laten staan**, daar loopt de mail op.
- Oude adressen staan in `src/omleidingen.ts` en gaan met een 301 (of 410) naar de goede plek.
- Openingstijden in BoekEerlijk gelijk trekken met die in het beheer.

## Controleren

```sh
npm run typecheck && npm test
TEST_DATABASE_URL=postgres://postgres@localhost:5432/lazylouis_test npm run test:integratie   # lege, lokale database
```
