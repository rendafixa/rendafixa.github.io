import { describe, it, expect, vi, beforeEach, afterEach } from 'vitest'
import { h, nextTick } from 'vue'
import { mountSuspended } from '@nuxt/test-utils/runtime'
import { flushPromises } from '@vue/test-utils'
import InvestmentChart from '~/components/InvestmentChart.vue'
import { useInvestmentStore } from '~/stores/investment'

vi.mock('vue-chartjs', async () => {
  const { defineComponent } = await import('vue')
  return {
    Line: defineComponent({
      name: 'Line',
      props: ['data', 'options'],
      render() {
        return h('div')
      },
    }),
  }
})

describe('InvestmentChart', () => {
  beforeEach(() => {
    vi.useFakeTimers({ toFake: ['setTimeout', 'clearTimeout'] })
    vi.spyOn(HTMLCanvasElement.prototype, 'getContext').mockReturnValue({} as never)
  })

  afterEach(() => {
    vi.useRealTimers()
    vi.restoreAllMocks()
  })

  it('updates the plotted series only after the input settles', async () => {
    const store = useInvestmentStore()
    store.initializeStore()
    store.amount = 1000

    const wrapper = await mountSuspended(InvestmentChart)
    await flushPromises()
    const line = () => wrapper.findComponent({ name: 'Line' })
    const lastPlot = () => line().props('data').datasets[0].data.at(-1).y as number
    const initial = lastPlot()

    store.amount = 2000
    await flushPromises()
    expect(lastPlot()).toBe(initial)

    vi.advanceTimersByTime(149)
    await nextTick()
    expect(lastPlot()).toBe(initial)

    vi.advanceTimersByTime(1)
    await nextTick()
    expect(lastPlot()).toBeGreaterThan(initial)
  })

  it('plots the first data immediately without waiting for the debounce', async () => {
    const store = useInvestmentStore()
    store.$reset()

    const wrapper = await mountSuspended(InvestmentChart)
    await flushPromises()
    expect(wrapper.find('[data-testid="chart-loading"]').exists()).toBe(true)

    store.initializeStore()
    await flushPromises()
    expect(wrapper.findComponent({ name: 'Line' }).exists()).toBe(true)
  })
})
