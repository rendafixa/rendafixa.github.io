import { mountPageAndSettleHead } from './seo-head'
import type { VueWrapper } from '@vue/test-utils'
import { describe, it, expect, beforeEach } from 'vitest'
import TaxasDeJurosHojePage from '~/pages/taxas-de-juros-hoje.vue'

describe('Taxas de Juros Hoje page', () => {
  let wrapper: VueWrapper

  beforeEach(async () => {
    wrapper = await mountPageAndSettleHead(TaxasDeJurosHojePage)
  })

  // NOTE: full title composition is verified by `pnpm verify:seo`. See
  // SeoHome.test.ts for why document.title is unreliable in the vitest
  // nuxt environment (ssr: false harness).

  it('describes the latest indexes and their source', () => {
    const description = document.head.querySelector('meta[name="description"]')
    expect(description?.getAttribute('content')).toContain('Banco Central')
  })

  it('shares an open graph title with a property attribute', () => {
    const ogTitle = document.head.querySelector('meta[property="og:title"]')
    expect(ogTitle?.getAttribute('content')).toContain('Taxas de Juros Hoje')
  })

  it('shows one card per indicator with its Banco Central source link', () => {
    expect(wrapper.find('h1').text()).toBe('Taxas de juros hoje')

    const text = wrapper.text()
    expect(text).toContain('Poupança')
    expect(text).toContain('SELIC')
    expect(text).toContain('CDI')

    const hrefs = wrapper.findAll('a').map(link => link.attributes('href') ?? '')
    expect(hrefs).toContain('https://www.bcb.gov.br/estatisticas/remuneradepositospoupanca')
    expect(hrefs).toContain('https://www.bcb.gov.br/controleinflacao/taxaselic')
    expect(hrefs).toContain('https://www.bcb.gov.br/estatisticas/txjuros')
  })

  it('shows when the indexes were last updated', () => {
    expect(wrapper.text()).toMatch(/Atualizado em \d{2}\/\d{2}\/\d{4}/)
  })

  it('does not repeat the update label on each card when all indexes share the same timestamp', () => {
    expect(wrapper.text().match(/Atualizado em/g) ?? []).toHaveLength(1)
  })
})
