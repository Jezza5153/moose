const antwoord = () => new Response('<!doctype html><html lang="nl"><meta charset="utf-8"><title>Beheer</title><p>Het beheer is hier nog niet aangesloten. <a href="/">Naar de site</a></p></html>', { status: 503, headers: { 'Content-Type': 'text/html; charset=utf-8', 'X-Robots-Tag': 'noindex' } })
export const GET = antwoord
export const POST = antwoord
