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

1. **Add New > Project**, kies deze repository, zet **Root Directory** op `site`.
2. **Settings > Git > Production Branch**: `lazy-louis-site`, zolang de site niet in `main` staat.
3. Alleen bekijken? Dan is dit genoeg. Zoekmachines worden geweerd tot `SITE_LIVE=1`.
4. Voor het beheer: koppel onder **Storage** een Neon-database en een Blob-opslag, en zet de overige variabelen uit `.env.example`. De eerstvolgende deploy maakt de tabellen en vult de begininhoud. Bestaande inhoud wordt nooit overschreven.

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
