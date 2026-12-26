import { describe, expect, it } from 'vitest'
import { isPositiveRate, parseRate } from '../../../app/src/rate'

describe('parseRate', () => {
  it.each([
    ['', null],
    ['   ', null],
    ['abc', null],
    ['Infinity', null],
    ['1e999', null],
    ['14', 14],
    ['14.5', 14.5],
    [' 6.17 ', 6.17],
    ['0', 0],
    ['-3', -3],
  ])('parses %j as %j', (raw, expected) => {
    expect(parseRate(raw)).toBe(expected)
  })
})

describe('isPositiveRate', () => {
  it.each([null, undefined, Number.NaN, Number.POSITIVE_INFINITY, 0, -1])(
    'rejects %j',
    (value) => {
      expect(isPositiveRate(value)).toBe(false)
    },
  )

  it.each([0.01, 6.17, 14])('accepts %j', (value) => {
    expect(isPositiveRate(value)).toBe(true)
  })
})
