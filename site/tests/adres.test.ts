import assert from 'node:assert/strict'
import { test } from 'node:test'
import { siteUit } from '../src/cms/voorbeeld'

test('het eigen adres: gasten krijgen nooit het adres van één deploy', () => {
  const vercel = { VERCEL_URL: 'lazy-louis-abc123.vercel.app', VERCEL_PROJECT_PRODUCTION_URL: 'lazy-louis.vercel.app' }
  assert.equal(siteUit({ ...vercel, VERCEL_ENV: 'production' }), 'https://lazy-louis.vercel.app')
  assert.equal(siteUit({ ...vercel, VERCEL_ENV: 'preview' }), 'https://lazy-louis-abc123.vercel.app')
  assert.equal(siteUit({ ...vercel, VERCEL_ENV: 'production', SITE_URL: 'https://lazylouis.nl/' }), 'https://lazylouis.nl')
  assert.equal(siteUit({}), 'http://localhost:3000')
})
