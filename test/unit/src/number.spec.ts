import { describe, expect, it } from 'vitest'
import { barScaleMax, isPositiveNumber, parseNumber, relativeWidthPercentage } from '../../../app/src/number'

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

describe('relativeWidthPercentage', () => {
  it.each([
    [5, 10, 50],
    [10, 10, 100],
    [12, 10, 100],
    [0, 10, 0],
    [-3, 10, 0],
    [5, 0, 0],
    [5, -1, 0],
    [Number.NaN, 10, 0],
    [Number.POSITIVE_INFINITY, 10, 0],
    [5, Number.POSITIVE_INFINITY, 0],
  ])('scales %j against max %j to %j%', (value, max, expected) => {
    expect(relativeWidthPercentage(value, max)).toBe(expected)
  })
})

describe('barScaleMax', () => {
  it('adds 1% headroom over the largest value so the top bar stops short of full width', () => {
    expect(barScaleMax([4, 10, 7])).toBe(10.1)
    expect(relativeWidthPercentage(10, barScaleMax([4, 10, 7]))).toBeLessThan(100)
  })

  it.each([
    [[], 0],
    [[0, 0], 0],
    [[-5, -1], 0],
    [[Number.NaN, 10, Number.POSITIVE_INFINITY], 10.1],
  ])('scales %j to %j', (values, expected) => {
    expect(barScaleMax(values)).toBe(expected)
  })
})
