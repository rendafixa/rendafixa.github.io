import { defineStore } from 'pinia'
import { ref } from 'vue'
import indicadores from '~/assets/indicadores.json'
import { PeriodTypes } from '~/src/period'

export const useInvestmentStore = defineStore('investment', () => {
  const amount = ref(1000)
  const cdb = ref(100)
  const di = ref<number | null>(null)
  const period = ref(360)
  const periodType = ref<PeriodTypes>(PeriodTypes.Days)
  const lcx = ref(100)
  const cdbPre = ref<number | null>(14)
  const lcxPre = ref<number | null>(14)
  const lcxTaxExempt = ref(false)
  const lcxIsLca = ref(false)
  const poupanca = ref<number | null>(null)
  const selic = ref<number | null>(null)
  const incompleteFields = ref<string[]>([])

  function setPeriodType(newType: PeriodTypes) {
    periodType.value = newType
  }

  function setFieldIncomplete(id: string, incomplete: boolean) {
    const next = incompleteFields.value.filter(fieldId => fieldId !== id)
    if (incomplete) {
      next.push(id)
    }
    incompleteFields.value = next
  }

  function initializeStore() {
    loadIndexes()
  }

  function loadIndexes() {
    di.value = indicadores.cdi.value
    selic.value = indicadores.selic.value
    poupanca.value = indicadores.poupanca.value
  }

  function $reset() {
    amount.value = 1000
    cdb.value = 100
    di.value = null
    period.value = 360
    periodType.value = PeriodTypes.Days
    lcx.value = 100
    cdbPre.value = 14
    lcxPre.value = 14
    lcxTaxExempt.value = false
    lcxIsLca.value = false
    poupanca.value = null
    selic.value = null
    incompleteFields.value = []
  }

  return {
    amount,
    cdb,
    di,
    period,
    periodType,
    lcx,
    cdbPre,
    lcxPre,
    lcxTaxExempt,
    lcxIsLca,
    poupanca,
    selic,
    incompleteFields,
    setPeriodType,
    setFieldIncomplete,
    initializeStore,
    loadIndexes,
    $reset,
  }
})
