import { describe, expect, it } from 'vitest'
import { getLcxResult } from '../../../app/src/lcx'

describe('getLcxResult function', () => {
  it('calculates LCI/LCA interest correctly with typical values', () => {
    const result = getLcxResult(1000, 1.0003105377556554, 13.75, 365)

    expect(result.interestAmount).toBeCloseTo(1.38, 2)
  })

  it('calculates LCI/LCA interest for shorter period', () => {
    const result = getLcxResult(5000, 1.0003105377556554, 12.5, 180)

    expect(result.interestAmount).toBeCloseTo(3.08, 2)
  })

  it('returns zero interest for zero amount', () => {
    const result = getLcxResult(0, 1.0003105377556554, 13.75, 365)

    expect(result.interestAmount).toBe(0)
  })

  it('handles zero yearly index rate', () => {
    const result = getLcxResult(1000, 1.0003105377556554, 0, 365)

    expect(result.interestAmount).toBe(0)
  })

  it('calculates interest correctly for high yearly rate', () => {
    const result = getLcxResult(10000, 1.0003105377556554, 20, 365)

    expect(result.interestAmount).toBeCloseTo(20.01, 2)
  })

  it('applies 5% IR to LCI/LCA titles issued from 2027', () => {
    const result = getLcxResult(1000, 100, 5, 365)

    expect(result).toEqual({
      interestAmount: 50,
      iofAmount: 0,
      taxAmount: 2.5,
      taxPercentage: 5,
    })
  })

  it('keeps LCI/LCA titles issued and settled by 2026 exempt', () => {
    const result = getLcxResult(1000, 100, 5, 365, { taxExempt: true })

    expect(result).toEqual({
      interestAmount: 50,
      iofAmount: 0,
      taxAmount: 0,
      taxPercentage: 0,
    })
  })

  it('withholds IOF before 5% IR for LCI sold before 30 days', () => {
    const result = getLcxResult(1000, 100, 5, 15)

    expect(result).toMatchObject({
      interestAmount: 2.01,
      iofAmount: 1.005,
      taxPercentage: 5,
    })
    expect(result.taxAmount).toBeCloseTo(0.05025, 10)
  })

  it('keeps IOF at zero for LCA sold before 30 days', () => {
    const result = getLcxResult(1000, 100, 5, 15, { iofExempt: true })

    expect(result).toMatchObject({
      interestAmount: 2.01,
      iofAmount: 0,
      taxPercentage: 5,
    })
    expect(result.taxAmount).toBeCloseTo(0.1005, 10)
  })

  it('still applies IOF to an IR-exempt LCI sold before 30 days', () => {
    const result = getLcxResult(1000, 100, 5, 15, { taxExempt: true })

    expect(result.iofAmount).toBeCloseTo(1.005, 10)
    expect(result.taxAmount).toBe(0)
  })

  it('works with realistic DI index from BCB', () => {
    const result = getLcxResult(10000, 1.0003105377556554, 14.25, 730)
    expect(result.interestAmount).toBeCloseTo(28.53, 2)
  })

  it('calculates higher interest for longer periods', () => {
    const shortTerm = getLcxResult(1000, 1.0003105377556554, 13.75, 180)
    const longTerm = getLcxResult(1000, 1.0003105377556554, 13.75, 720)

    expect(longTerm.interestAmount).toBeGreaterThan(shortTerm.interestAmount)
  })

  it('scales proportionally with principal amount', () => {
    const small = getLcxResult(1000, 1.0003105377556554, 13.75, 365)
    const large = getLcxResult(10000, 1.0003105377556554, 13.75, 365)

    expect(large.interestAmount).toBeCloseTo(small.interestAmount * 10, 1)
  })
})
