import { describe, it, expect } from 'vitest'
import { nextTick } from 'vue'
import { useSimulation } from '~/composables/useSimulation'
import { useInvestmentStore } from '~/stores/investment'

describe('useSimulation', () => {
  it('shares one simulation between callers for the same store', async () => {
    const store = useInvestmentStore()
    store.initializeStore()
    store.amount = 1000

    const cards = useSimulation()
    const chart = useSimulation()
    expect(chart.progression).toBe(cards.progression)
    expect(chart.products).toBe(cards.products)

    const before = chart.progression.value.at(-1)?.products[0]?.netAmount
    store.amount = 2000
    await nextTick()
    expect(chart.progression.value.at(-1)?.products[0]?.netAmount)
      .toBeGreaterThan(before ?? Number.POSITIVE_INFINITY - 1)
  })
})
