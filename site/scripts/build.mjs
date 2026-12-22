// Build for Vercel. With a database: first bring its tables up to date and fill it if it is empty.
// Without one: just build, and the site runs on its built-in starting content.
import { spawnSync } from 'node:child_process'

const doe = (...opdracht) => {
  console.log(`> ${opdracht.join(' ')}`)
  const { status } = spawnSync('npx', opdracht, { stdio: 'inherit' })
  if (status !== 0) process.exit(status ?? 1)
}
if (process.env.DATABASE_URL) {
  // Without photo storage every uploaded photo would vanish with the build machine.
  if (process.env.VERCEL && !process.env.BLOB_READ_WRITE_TOKEN) { console.error('Er is wel een database, maar geen fotoopslag. Koppel in Vercel onder Storage een Blob store (public) en deploy opnieuw.'); process.exit(1) }
  doe('payload', 'migrate')
  doe('payload', 'run', 'scripts/zaaien.ts')
} else console.log('Geen DATABASE_URL: de site gebruikt de ingebouwde begininhoud, het CMS staat uit.')
doe('next', 'build')
