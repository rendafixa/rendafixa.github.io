import { describe, it, expect, vi } from 'vitest'
import { nextTick } from 'vue'
import { mountSuspended } from '@nuxt/test-utils/runtime'
import { flushPromises } from '@vue/test-utils'
import InvestmentSimulation from '~/components/InvestmentSimulation.vue'
import { useInvestmentStore } from '~/stores/investment'

vi.mock('~/components/InvestmentChart.vue', async () => {
  const { defineComponent, h } = await import('vue')
  return {
    default: defineComponent({
      name: 'InvestmentChart',
      setup() {
        throw new Error('Failed to fetch dynamically imported module')
      },
      render: () => h('div'),
    }),
  }
})

describe('InvestmentSimulation', () => {
  it('shows a fallback when the chart fails to load or render', async () => {
    const store = useInvestmentStore()
    store.initializeStore()

    const wrapper = await mountSuspended(InvestmentSimulation)
    await flushPromises()
    await nextTick()
    await flushPromises()
    expect(wrapper.text()).toContain('Não foi possível carregar o gráfico')
  })
})
