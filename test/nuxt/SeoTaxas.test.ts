import { mountPageAndSettleHead } from './seo-head'
import { describe, it, expect } from 'vitest'
import TaxasPage from '~/pages/taxas.vue'

describe('SEO head — taxas', () => {
  it('describes the latest indexes and their source', async () => {
    await mountPageAndSettleHead(TaxasPage)

    const description = document.head.querySelector('meta[name="description"]')
    expect(description?.getAttribute('content')).toContain('Banco Central')
  })

  it('shares an open graph title with a property attribute', async () => {
    await mountPageAndSettleHead(TaxasPage)

    const ogTitle = document.head.querySelector('meta[property="og:title"]')
    expect(ogTitle?.getAttribute('content')).toContain('Taxas e Índices Hoje')
  })
})

describe('Taxas page', () => {
  it('shows one card per indicator with its Banco Central source link', async () => {
    const wrapper = await mountPageAndSettleHead(TaxasPage)

    expect(wrapper.find('h1').text()).toBe('Taxas e índices hoje')

    const text = wrapper.text()
    expect(text).toContain('Poupança')
    expect(text).toContain('SELIC')
    expect(text).toContain('CDI')

    const hrefs = wrapper.findAll('a').map(link => link.attributes('href') ?? '')
    expect(hrefs).toContain('https://www.bcb.gov.br/estatisticas/remuneradepositospoupanca')
    expect(hrefs).toContain('https://www.bcb.gov.br/controleinflacao/taxaselic')
    expect(hrefs).toContain('https://www.bcb.gov.br/estatisticas/txjuros')
  })

  it('shows when the indexes were last updated', async () => {
    const wrapper = await mountPageAndSettleHead(TaxasPage)

    expect(wrapper.text()).toMatch(/Atualizado em \d{2}\/\d{2}\/\d{4}/)
  })
})
