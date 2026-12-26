import { beforeEach, describe, expect, it } from 'vitest'
import { createPinia, setActivePinia } from 'pinia'
import indicadores from '~/assets/indicadores.json'
import { PeriodTypes } from '~/src/period'
import { useInvestmentStore } from '~/stores/investment'

describe('Investment Store', () => {
  let store: ReturnType<typeof useInvestmentStore>

  beforeEach(() => {
    setActivePinia(createPinia())
    store = useInvestmentStore()
  })

  it('exposes the initial investment state', () => {
    expect(store.$state).toEqual({
      amount: 1000,
      cdb: 100,
      di: null,
      period: 360,
      periodType: PeriodTypes.Days,
      lcx: 100,
      cdbPre: 14,
      lcxPre: 14,
      lcxTaxExempt: false,
      lcxIsLca: false,
      poupanca: null,
      selic: null,
      incompleteFields: [],
    })
  })

  it('updates state through direct assignment and setPeriodType', () => {
    store.amount = 2500
    store.cdb = 110
    store.di = 12
    store.period = 18
    store.setPeriodType(PeriodTypes.Months)
    store.lcx = 95
    store.cdbPre = 13.25
    store.lcxPre = null
    store.lcxTaxExempt = true
    store.lcxIsLca = true
    store.selic = 10

    expect(store.amount).toBe(2500)
    expect(store.cdb).toBe(110)
    expect(store.di).toBe(12)
    expect(store.period).toBe(18)
    expect(store.periodType).toBe(PeriodTypes.Months)
    expect(store.lcx).toBe(95)
    expect(store.cdbPre).toBe(13.25)
    expect(store.lcxPre).toBeNull()
    expect(store.lcxTaxExempt).toBe(true)
    expect(store.lcxIsLca).toBe(true)
    expect(store.selic).toBe(10)
  })

  it('initializes the bundled market indexes', () => {
    store.initializeStore()

    expect(store.di).toBe(indicadores.cdi.value)
    expect(store.poupanca).toBe(indicadores.poupanca.value)
    expect(store.selic).toBe(indicadores.selic.value)
  })

  it('resets all state to its initial values', () => {
    store.amount = 2500
    store.cdb = 110
    store.di = 12
    store.period = 18
    store.setPeriodType(PeriodTypes.Years)
    store.lcx = 95
    store.cdbPre = null
    store.lcxPre = 12
    store.lcxTaxExempt = true
    store.lcxIsLca = true
    store.poupanca = 8
    store.selic = 10

    store.$reset()

    expect(store.$state).toEqual({
      amount: 1000,
      cdb: 100,
      di: null,
      period: 360,
      periodType: PeriodTypes.Days,
      lcx: 100,
      cdbPre: 14,
      lcxPre: 14,
      lcxTaxExempt: false,
      lcxIsLca: false,
      poupanca: null,
      selic: null,
      incompleteFields: [],
    })
  })
})
