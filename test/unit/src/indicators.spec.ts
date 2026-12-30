import { describe, expect, it } from 'vitest'
import { latestUpdatedAt } from '../../../app/src/indicators'

describe('latestUpdatedAt', () => {
  it('returns the newest timestamp when indicators were updated at different times', () => {
    const items = [
      { updatedAt: '2026-12-30T12:00:00.000Z' },
      { updatedAt: '2026-12-30T19:25:00.000Z' },
      { updatedAt: '2026-12-30T15:00:00.000Z' },
    ]

    expect(latestUpdatedAt(items)).toBe('2026-12-30T19:25:00.000Z')
  })

  it('returns the shared timestamp when all indicators updated together', () => {
    const items = [
      { updatedAt: '2026-12-30T19:25:00.000Z' },
      { updatedAt: '2026-12-30T19:25:00.000Z' },
      { updatedAt: '2026-12-30T19:25:00.000Z' },
    ]

    expect(latestUpdatedAt(items)).toBe('2026-12-30T19:25:00.000Z')
  })
})
