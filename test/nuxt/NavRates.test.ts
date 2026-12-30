import { mountSuspended } from '@nuxt/test-utils/runtime'
import type { VueWrapper } from '@vue/test-utils'
import { describe, it, expect, beforeEach } from 'vitest'
import NavRates from '~/components/NavRates.vue'

describe('NavRates', () => {
  let wrapper: VueWrapper

  beforeEach(async () => {
    wrapper = await mountSuspended(NavRates)
  })

  it('links to the rates page', () => {
    expect(wrapper.find('a').attributes('href')).toBe('/taxas-de-juros-hoje/')
  })

  it('shows the three latest indicators and the update time', () => {
    const text = wrapper.text().replace(/\s+/g, ' ')
    expect(text).toMatch(/Hoje/)
    expect(text).toMatch(/SELIC \d+,\d{2}% a\.a\./)
    expect(text).toMatch(/CDI \d+,\d{2}% a\.a\./)
    expect(text).toMatch(/Poupança \d+,\d{2}% a\.m\./)
    expect(text).toMatch(/· \d{2}:\d{2}h/)
  })

  it('is only displayed on wide screens', () => {
    expect(wrapper.classes()).toContain('hidden')
    expect(wrapper.classes()).toContain('lg:flex')
  })
})
