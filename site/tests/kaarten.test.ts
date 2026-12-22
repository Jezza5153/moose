import assert from 'node:assert/strict'
import { test } from 'node:test'
import { diner, dranken, lunch } from '../src/content/kaarten'

test('de kaart klopt met wat Kim doorgaf', () => {
  const namen = (k: typeof diner) => k.secties.flatMap((s) => s.gerechten.map((g) => `${s.titel}/${g.naam}`))
  const alles = JSON.stringify([lunch, diner, dranken])
  assert.ok(!/jambalaya/i.test(alles), 'jambalaya is van de kaart')
  assert.ok(/Hertenstoofpot/.test(alles), 'de wildstoof blijft')
  assert.equal(alles.match(/Dame Blanche/g)?.length, 1, 'Dame Blanche staat er precies één keer op')
  for (const k of [lunch, diner, dranken]) assert.equal(new Set(namen(k)).size, namen(k).length, `dubbel gerecht op ${k.titel}`)
})

test('elke prijs is een echte prijs', () => {
  for (const k of [lunch, diner, dranken]) for (const s of k.secties) for (const g of s.gerechten) {
    assert.ok(g.prijs && g.prijs > 0 && g.prijs < 100, `${k.titel}: ${g.naam}`)
    for (const e of g.extras ?? []) assert.ok(e.prijs > g.prijs, `${g.naam}: ${e.label}`)
  }
})
