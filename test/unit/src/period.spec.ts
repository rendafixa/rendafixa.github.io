import { describe, expect, it } from 'vitest'
import { PeriodTypes, periodToDays } from '../../../app/src/period'

describe('periodToDays', () => {
  it('keeps days unchanged', () => {
    expect(periodToDays(30, PeriodTypes.Days)).toBe(30)
  })

  it('converts months using the 365/12 convention', () => {
    expect(periodToDays(12, PeriodTypes.Months)).toBe(365)
  })

  it('converts years using 365 days', () => {
    expect(periodToDays(1, PeriodTypes.Years)).toBe(365)
  })

  it('floors fractional days after conversion', () => {
    expect(periodToDays(1, PeriodTypes.Months)).toBe(30)
    expect(periodToDays(1.5, PeriodTypes.Days)).toBe(1)
  })
})
