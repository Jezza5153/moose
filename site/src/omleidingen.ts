/**
 * Addresses of the old WordPress site (and the .html site before it) that people, Google and other websites
 * still link to. Collected on 22 December 2026 from the sitemap, search results and the web archive.
 */
export const OMLEIDINGEN: Record<string, string[]> = {
  '/': ['/index.html', '/index.php'],
  '/lunch': ['/lunchkaart', '/lunchkaart.html'],
  '/diner': ['/dinerkaart', '/dinerkaart.html', '/dinerkaart-2', '/dinerkaart-3', '/dinerkaart-4', '/menukaart.html', '/kerstmenu', '/take-away-menu'],
  '/dranken': ['/drankenkaart', '/drankenkaart.html'],
  '/verhaal': ['/impressie', '/fotos.html'],
  '/reserveren': ['/reserveren.html', '/bedankt-voor-uw-aanvraag'],
  '/agenda': ['/agenda.html', '/lazylouislounge', '/kerst-sing-along', '/smartlappen-festival-amersfoort-13-14-april-2019'],
  '/vacatures': ['/vacatures.html', '/vacature-chef-kok-fulltime'],
  '/contact': ['/contact.html'],
  '/nieuws': ['/feed', '/nieuws/feed', '/kerst', '/time-to-relax', '/time-to-relax-2', '/wij-zijn-weer-geopend', '/category/geen-categorie', '/author/lazylouis', '/author/remarkable'],
  '/nieuws/openingstijden-feestdagen': ['/openingstijden-feestdagen'],
}
/** Old WordPress short links: /?p=11 and /?page_id=11. */
export const KORT: Record<string, string> = {
  '11': '/', '5': '/lunch', '6': '/diner', '6970': '/diner', '7132': '/diner', '7174': '/diner', '1791': '/dranken', '7': '/nieuws',
  '84': '/verhaal', '61': '/vacatures', '90': '/reserveren', '68': '/reserveren', '7145': '/nieuws/openingstijden-feestdagen', '7199': '/agenda',
}
/** Gone for good: old menus as PDF, WordPress itself. "410 Gone" makes search engines drop them faster than a 404. */
export const WEG = ['/wp-content', '/wp-admin', '/wp-json', '/wp-login.php', '/wp-includes', '/xmlrpc.php']
