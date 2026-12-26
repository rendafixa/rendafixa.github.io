import { describe, expect, it } from 'vitest'
import { isPositiveNumber, parseNumber } from '../../../app/src/number'

describe('parseNumber', () => {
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
    expect(parseNumber(raw)).toBe(expected)
  })
})

describe('isPositiveNumber', () => {
  it.each([null, undefined, Number.NaN, Number.POSITIVE_INFINITY, 0, -1])(
    'rejects %j',
    (value) => {
      expect(isPositiveNumber(value)).toBe(false)
    },
  )

  it.each([0.01, 6.17, 14])('accepts %j', (value) => {
    expect(isPositiveNumber(value)).toBe(true)
  })
})
