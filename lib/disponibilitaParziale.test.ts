import { test } from 'node:test'
import assert from 'node:assert/strict'
import { periodiDisponibili } from './disponibilitaParziale.ts'

const nights = ['2026-09-20', '2026-09-21', '2026-09-22', '2026-09-23', '2026-09-24']

test('sceglie il tratto continuo più lungo e costruisce il check-out', () => {
  const result = periodiDisponibili(nights, night => ['2026-09-22', '2026-09-23'].includes(night))
  assert.deepEqual(result, [{ checkIn: '2026-09-22', checkOut: '2026-09-24', nights: 2 }])
})

test('non nasconde le altre notti e non unisce periodi separati da una notte occupata', () => {
  const result = periodiDisponibili(nights, night => night !== '2026-09-21')
  assert.deepEqual(result, [
    { checkIn: '2026-09-22', checkOut: '2026-09-25', nights: 3 },
    { checkIn: '2026-09-20', checkOut: '2026-09-21', nights: 1 },
  ])
})

test('nessuna notte disponibile e intervallo vuoto', () => {
  assert.deepEqual(periodiDisponibili(nights, () => false), [])
  assert.deepEqual(periodiDisponibili([], () => true), [])
})

test('a parità ordina per arrivo; non colma una data assente nell’elenco', () => {
  assert.deepEqual(periodiDisponibili(['2026-09-20', '2026-09-22'], () => true), [
    { checkIn: '2026-09-20', checkOut: '2026-09-21', nights: 1 },
    { checkIn: '2026-09-22', checkOut: '2026-09-23', nights: 1 },
  ])
})

test('cambio mese, anno e ora legale non cambiano il numero di notti', () => {
  for (const [dates, end] of [
    [['2026-12-31', '2027-01-01'], '2027-01-02'],
    [['2026-03-28', '2026-03-29'], '2026-03-30'],
    [['2026-10-24', '2026-10-25'], '2026-10-26'],
  ] as [string[], string][]) {
    assert.deepEqual(periodiDisponibili(dates, () => true), [{ checkIn: dates[0], checkOut: end, nights: 2 }])
  }
})
