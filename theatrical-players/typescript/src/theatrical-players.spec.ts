// Adapted from https://github.com/emilybache/Theatrical-Players-Refactoring-Kata
// MIT License, see LICENSES/theatrical-players-MIT.txt

import { expect, it } from 'vitest'

import { statement } from './theatrical-players.ts'

it('prints a statement', () => {
  const plays = {
    'as-like': { name: 'As You Like It', type: 'comedy' },
    hamlet: { name: 'Hamlet', type: 'tragedy' },
    othello: { name: 'Othello', type: 'tragedy' },
  }
  const invoice = {
    customer: 'BigCo',
    performances: [
      { audience: 55, playId: 'hamlet' },
      { audience: 35, playId: 'as-like' },
      { audience: 40, playId: 'othello' },
    ],
  }

  expect(statement(invoice, plays)).toBe(
    [
      'Statement for BigCo',
      ' Hamlet: $650.00 (55 seats)',
      ' As You Like It: $580.00 (35 seats)',
      ' Othello: $500.00 (40 seats)',
      'Amount owed is $1,730.00',
      'You earned 47 credits',
      '',
    ].join('\n')
  )
})

it('rejects unknown play types', () => {
  const plays = { 'henry-v': { name: 'Henry V', type: 'history' } }
  const invoice = {
    customer: 'BigCo',
    performances: [{ audience: 53, playId: 'henry-v' }],
  }

  expect(() => statement(invoice, plays)).toThrow('unknown type: history')
})
