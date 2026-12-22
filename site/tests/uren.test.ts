import assert from 'node:assert/strict'
import { test } from 'node:test'
import { agenda, openingstijden as o } from '../src/content/standaard'
import { komendeAgenda, volgendeData } from '../src/lib/agenda'
import { nuInAmsterdam, offset } from '../src/lib/datum'
import { dagStand, isOpenZondag, komendeUitzonderingen, openZondagen, status, weekRijen } from '../src/lib/uren'

const om = (datum: string, tijd: string) => ({ datum, minuten: Number(tijd.split(':')[0]) * 60 + Number(tijd.split(':')[1]) })

test('gewone week: open en dicht op de minuut', () => {
  assert.equal(status(o, om('2027-02-02', '10:29')).tekst, 'Vandaag open vanaf 10.30 uur')
  assert.equal(status(o, om('2027-02-02', '10:30')).tekst, 'Nu open tot 22.00 uur')
  assert.equal(status(o, om('2027-02-02', '21:59')).open, true)
  assert.equal(status(o, om('2027-02-02', '22:00')).tekst, 'Nu gesloten, morgen open vanaf 10.30 uur')
  assert.equal(status(o, om('2027-02-01', '12:00')).open, false) // maandag
})

test('zondag: alleen de eerste en laatste van de maand', () => {
  assert.equal(isOpenZondag('2027-02-07'), true)
  assert.equal(isOpenZondag('2027-02-14'), false)
  assert.equal(isOpenZondag('2027-02-28'), true)
  assert.equal(isOpenZondag('2027-05-23'), false) // vierde van vijf
  assert.equal(isOpenZondag('2027-05-30'), true)
  assert.equal(status(o, om('2027-02-13', '23:30')).tekst, 'Nu gesloten, dinsdag open vanaf 10.30 uur')
})

test('feestdagen gaan voor de gewone week (de poster van Kim)', () => {
  const verwacht: Record<string, string | null> = {
    '2026-12-20': '12:00-17:00', '2026-12-21': '12:00-17:00', '2026-12-22': '10:30-22:00', '2026-12-23': '10:30-22:00',
    '2026-12-24': '10:30-17:00', '2026-12-25': null, '2026-12-26': null, '2026-12-27': '12:00-17:00', '2026-12-28': '12:00-17:00',
    '2026-12-29': '10:30-22:00', '2026-12-30': '10:30-22:00', '2026-12-31': null, '2027-01-01': null, '2027-01-02': '10:30-23:00',
    '2027-01-03': null, '2027-01-04': null, '2027-01-05': null, '2027-01-06': '10:30-22:00',
  }
  for (const [datum, uren] of Object.entries(verwacht)) {
    const { slot } = dagStand(o, datum)
    assert.equal(slot ? `${slot.van}-${slot.tot}` : null, uren, datum)
  }
  assert.match(status(o, om('2026-12-25', '12:00')).tekst, /^Nu gesloten \(kerst\), zondag open vanaf 12\.00 uur$/)
  assert.equal(komendeUitzonderingen(o, '2026-12-22').length, 10)
  assert.deepEqual(openZondagen(o, '2026-12-22', 3), ['2026-12-27', '2027-01-31', '2027-02-07'])
})

test('Lounge: tweede woensdag, niet in augustus en september, en voorbij is voorbij', () => {
  const [lounge] = agenda
  assert.deepEqual(volgendeData(lounge, 2, om('2026-12-22', '12:00')), ['2027-01-13', '2027-02-10'])
  assert.deepEqual(volgendeData(lounge, 1, om('2027-01-13', '23:59')), ['2027-01-13'])
  assert.deepEqual(volgendeData(lounge, 1, om('2027-01-14', '00:01')), ['2027-02-10'])
  assert.deepEqual(volgendeData(lounge, 1, om('2027-07-15', '12:00')), ['2027-10-13'])
  const dicht = { ...o, uitzonderingen: [{ van: '2027-01-10', tot: '2027-01-15', open: false }] }
  assert.equal(komendeAgenda([lounge], dicht, om('2027-01-05', '12:00'))[0].datum, '2027-02-10')
})

test('Amsterdamse tijd, ook rond zomertijd en middernacht', () => {
  assert.deepEqual(nuInAmsterdam(new Date('2026-12-22T23:30:00Z')), { datum: '2026-12-23', minuten: 30 })
  assert.deepEqual(nuInAmsterdam(new Date('2027-07-01T22:15:00Z')), { datum: '2027-07-02', minuten: 15 })
  assert.equal(offset('2027-01-13'), '+01:00')
  assert.equal(offset('2027-07-14'), '+02:00')
  assert.equal(weekRijen(o)[0].uren, 'Gesloten')
})
