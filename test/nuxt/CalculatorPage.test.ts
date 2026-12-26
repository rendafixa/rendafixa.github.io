import { describe, it, expect, beforeEach } from 'vitest'
import { mountSuspended } from '@nuxt/test-utils/runtime'
import { flushPromises } from '@vue/test-utils'
import type { VueWrapper } from '@vue/test-utils'
import { nextTick } from 'vue'
import IndexPage from '~/pages/index.vue'
import { PeriodTypes } from '~/src/period'
import { useInvestmentStore } from '~/stores/investment'

function getResultCard(wrapper: VueWrapper, name: string) {
  return wrapper
    .findAll('[data-testid="result-card"]')
    .find(card => card.find('h3').text() === name)!
}

function getTotalAmount(card: VueWrapper) {
  return card.find('[data-testid="result-total-amount"]').text()
}

function getLiquidAmount(card: VueWrapper) {
  const text = card.find('[data-testid="result-liquid-amount"]').text()
  return Number(text.replace(/[^\d,-]/g, '').replace(/\./g, '').replace(',', '.'))
}

// Helper to ensure all reactivity has settled
async function waitForReactivity(_wrapper: VueWrapper) {
  await flushPromises()
  await nextTick()
  await flushPromises()
}

describe('Calculator Page — Smoke Tests', () => {
  let wrapper: VueWrapper
  let store: ReturnType<typeof useInvestmentStore>

  beforeEach(async () => {
    wrapper = await mountSuspended(IndexPage)
    store = useInvestmentStore()
    store.initializeStore()
    await flushPromises()
  })

  describe('Page Load', () => {
    it('renders all five result card headers', () => {
      const cards = wrapper.findAll('[data-testid="result-card"]')
      const headers = cards.map(card => card.find('h3').text())
      expect(headers).toContain('Poupança')
      expect(headers).toContain('CDB / RDB')
      expect(headers).toContain('CDB / RDB prefixado')
      expect(headers).toContain('LCI / LCA')
      expect(headers).toContain('LCI / LCA prefixado')
    })

    it('shows the prefixado assumptions and safe reference links', () => {
      const assumptions = wrapper.find('[aria-label="Premissas da simulação prefixada"]')
      const links = assumptions.findAll('a')

      expect(assumptions.text()).toContain('aproximação de 365 dias corridos')
      expect(assumptions.text()).toContain('não validamos vencimento, liquidez nem condições de resgate')
      expect(links).toHaveLength(3)
      expect(links.every(link => link.attributes('target') === '_blank')).toBe(true)
      expect(links.every(link => link.attributes('rel') === 'noopener noreferrer')).toBe(true)
    })

    it('displays a non-empty formatted total amount for Poupança', () => {
      const total = getTotalAmount(getResultCard(wrapper, 'Poupança'))
      expect(total).not.toBe('')
      expect(total).toMatch(/R\$/)
    })

    it('keeps result cards rendered while rates are still loading', async () => {
      store.di = null
      store.poupanca = null
      await waitForReactivity(wrapper)

      expect(wrapper.findAll('[data-testid="result-card"]')).toHaveLength(5)
    })

    it('keeps result cards rendered when DI is zero', async () => {
      store.di = 0
      await waitForReactivity(wrapper)

      expect(wrapper.findAll('[data-testid="result-card"]')).toHaveLength(5)
    })
  })

  describe('Result Card Toggle', () => {
    it('collapses details on header click while keeping content in the DOM', async () => {
      const card = getResultCard(wrapper, 'Poupança')
      const toggle = card.find('h3 button')
      const content = card.find(`[id="${toggle.attributes('aria-controls')}"]`)

      expect(toggle.attributes('aria-expanded')).toBe('true')
      expect(content.attributes('aria-hidden')).toBe('false')

      await toggle.trigger('click')
      await nextTick()

      expect(toggle.attributes('aria-expanded')).toBe('false')
      expect(content.attributes('aria-hidden')).toBe('true')
      expect(card.find('[data-testid="result-total-amount"]').exists()).toBe(true)
    })
  })

  describe('Amount Change', () => {
    it('updates CDB result when amount changes', async () => {
      const card = getResultCard(wrapper, 'CDB / RDB')
      const before = getTotalAmount(card)

      await wrapper.find('#amount-input').setValue(5000)
      await waitForReactivity(wrapper)

      const after = getTotalAmount(getResultCard(wrapper, 'CDB / RDB'))
      expect(after).not.toBe(before)
      expect(after).not.toBe('')
    })
  })

  describe('DI Rate Change', () => {
    it('updates CDB result when DI rate changes', async () => {
      const before = getTotalAmount(getResultCard(wrapper, 'CDB / RDB'))

      store.di = 10
      await waitForReactivity(wrapper)

      const after = getTotalAmount(getResultCard(wrapper, 'CDB / RDB'))
      expect(after).not.toBe(before)
      expect(after).not.toBe('')
    })
  })

  describe('CDB Percentage Change', () => {
    it('updates CDB result when CDB % changes', async () => {
      const before = getTotalAmount(getResultCard(wrapper, 'CDB / RDB'))

      await wrapper.find('#cdb-input').setValue(110)
      await waitForReactivity(wrapper)

      const after = getTotalAmount(getResultCard(wrapper, 'CDB / RDB'))
      expect(after).not.toBe(before)
      expect(after).not.toBe('')
    })
  })

  describe('LCI/LCA Percentage Change', () => {
    it('updates LCI/LCA result when LCX % changes', async () => {
      const before = getTotalAmount(getResultCard(wrapper, 'LCI / LCA'))

      await wrapper.find('#lcx-input').setValue(90)
      await waitForReactivity(wrapper)

      const after = getTotalAmount(getResultCard(wrapper, 'LCI / LCA'))
      expect(after).not.toBe(before)
      expect(after).not.toBe('')
    })

    it('toggles the exemption for titles issued and settled by 2026', async () => {
      const lcxBefore = getResultCard(wrapper, 'LCI / LCA')
      const lcxPreBefore = getResultCard(wrapper, 'LCI / LCA prefixado')
      const cdbBefore = getTotalAmount(getResultCard(wrapper, 'CDB / RDB'))
      const poupancaBefore = getTotalAmount(getResultCard(wrapper, 'Poupança'))
      const lcxTotalBefore = getTotalAmount(lcxBefore)
      const lcxLiquidBefore = getLiquidAmount(lcxBefore)
      const lcxPreTotalBefore = getTotalAmount(lcxPreBefore)
      const lcxPreLiquidBefore = getLiquidAmount(lcxPreBefore)
      const checkbox = wrapper.find('#lcx-tax-exempt')

      expect(checkbox.exists()).toBe(true)
      expect(checkbox.attributes('type')).toBe('checkbox')
      expect((checkbox.element as HTMLInputElement).checked).toBe(false)
      expect(lcxBefore.text()).toContain('Imposto de Renda')
      expect(lcxBefore.text()).toContain('5%')

      await checkbox.setValue(true)
      await waitForReactivity(wrapper)

      expect(store.lcxTaxExempt).toBe(true)
      const lcxAfter = getResultCard(wrapper, 'LCI / LCA')
      const lcxPreAfter = getResultCard(wrapper, 'LCI / LCA prefixado')
      expect(getTotalAmount(lcxAfter)).not.toBe(lcxTotalBefore)
      expect(getLiquidAmount(lcxAfter)).toBeGreaterThan(lcxLiquidBefore)
      expect(getTotalAmount(lcxPreAfter)).not.toBe(lcxPreTotalBefore)
      expect(getLiquidAmount(lcxPreAfter)).toBeGreaterThan(lcxPreLiquidBefore)
      expect(lcxAfter.text()).not.toContain('Imposto de Renda')
      expect(getTotalAmount(getResultCard(wrapper, 'CDB / RDB'))).toBe(cdbBefore)
      expect(getTotalAmount(getResultCard(wrapper, 'Poupança'))).toBe(poupancaBefore)
    })

    it('removes IOF from LCI/LCA when the title is an LCA', async () => {
      await wrapper.find('#period-input').setValue(15)
      await waitForReactivity(wrapper)
      const lciCard = getResultCard(wrapper, 'LCI / LCA')
      const lciAmount = getLiquidAmount(lciCard)
      const checkbox = wrapper.find('#lcx-is-lca')

      expect(checkbox.exists()).toBe(true)
      expect(checkbox.attributes('type')).toBe('checkbox')
      expect((checkbox.element as HTMLInputElement).checked).toBe(false)
      expect(lciCard.text()).toContain('IOF')

      await checkbox.setValue(true)
      await waitForReactivity(wrapper)

      expect(store.lcxIsLca).toBe(true)
      const lcaCard = getResultCard(wrapper, 'LCI / LCA')
      expect(getLiquidAmount(lcaCard)).toBeGreaterThan(lciAmount)
      expect(lcaCard.text()).not.toContain('IOF')
    })
  })

  describe('Prefixado Rate Change', () => {
    it('updates CDB prefixado result when its annual rate changes', async () => {
      const before = getTotalAmount(getResultCard(wrapper, 'CDB / RDB prefixado'))

      await wrapper.find('#cdb-pre-input').setValue(12.5)
      await waitForReactivity(wrapper)

      const after = getTotalAmount(getResultCard(wrapper, 'CDB / RDB prefixado'))
      expect(store.cdbPre).toBe(12.5)
      expect(after).not.toBe(before)
    })

    it('updates LCI/LCA prefixado result when its annual rate changes', async () => {
      const before = getTotalAmount(getResultCard(wrapper, 'LCI / LCA prefixado'))

      await wrapper.find('#lcx-pre-input').setValue(11.75)
      await waitForReactivity(wrapper)

      const after = getTotalAmount(getResultCard(wrapper, 'LCI / LCA prefixado'))
      expect(store.lcxPre).toBe(11.75)
      expect(after).not.toBe(before)
    })
  })

  describe('Prefixado Rate Validation', () => {
    it('suppresses the CDB prefixado result when its rate is cleared', async () => {
      const input = wrapper.find('#cdb-pre-input')

      await input.setValue('')
      await waitForReactivity(wrapper)

      expect(store.cdbPre).toBeNull()
      expect(input.attributes('aria-invalid')).toBe('true')
      expect(input.attributes('aria-describedby')).toBe('cdb-pre-error')
      expect(wrapper.find('#cdb-pre-error').text()).toBe('Obrigatório')
      expect(getResultCard(wrapper, 'CDB / RDB prefixado')).toBeUndefined()
      expect(wrapper.text()).not.toContain('NaN')
    })

    it('suppresses the LCI/LCA prefixado result for a non-positive rate', async () => {
      const input = wrapper.find('#lcx-pre-input')

      await input.setValue(-1)
      await waitForReactivity(wrapper)

      expect(store.lcxPre).toBe(-1)
      expect(input.attributes('min')).toBe('0.01')
      expect(input.attributes('step')).toBe('0.01')
      expect(wrapper.find('#lcx-pre-error').text()).toBe('Deve ser um número positivo')
      expect(getResultCard(wrapper, 'LCI / LCA prefixado')).toBeUndefined()
      expect(wrapper.text()).not.toContain('NaN')
    })
  })

  describe('Result Card Ordering', () => {
    it('orders result cards from the highest to the lowest Rendimento Líquido', async () => {
      store.$reset()
      store.initializeStore()
      await waitForReactivity(wrapper)

      const cards = wrapper.findAll('[data-testid="result-card"]')
      const liquidAmounts = cards.map(getLiquidAmount)

      expect(liquidAmounts).toHaveLength(5)
      expect(liquidAmounts).toEqual([...liquidAmounts].sort((a, b) => b - a))
    })
  })

  describe('Incomplete Required Inputs', () => {
    it('withholds results when the period is cleared before changing its unit', async () => {
      const period = wrapper.find('#period-input')

      await period.setValue('')
      await wrapper.find('#period-type-input').setValue(PeriodTypes.Months)
      await waitForReactivity(wrapper)

      expect(wrapper.find('[role="status"]').text()).toContain('Corrija os campos destacados')
      expect(wrapper.findAll('[data-testid="result-card"]')).toHaveLength(0)

      await wrapper.find('#period-input').setValue(12)
      await waitForReactivity(wrapper)

      expect(wrapper.find('[role="status"]').exists()).toBe(false)
      expect(wrapper.findAll('[data-testid="result-card"]').length).toBeGreaterThan(0)
    })
  })
})
