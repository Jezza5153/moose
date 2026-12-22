/** Pages of the old site that are gone on purpose. */
const antwoord = () => new Response('<!doctype html><html lang="nl"><meta charset="utf-8"><title>Deze pagina bestaat niet meer</title><p>Deze pagina bestaat niet meer. <a href="/">Naar Lazy Louis</a></p></html>', { status: 410, headers: { 'Content-Type': 'text/html; charset=utf-8', 'X-Robots-Tag': 'noindex' } })
export const GET = antwoord
export const POST = antwoord
