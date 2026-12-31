import { computed } from 'vue'
import { getSimulation } from '~/src/simulation'
import { barScaleMax, isPositiveNumber } from '~/src/number'
import { useInvestmentStore } from '~/stores/investment'

const cache = new WeakMap<object, ReturnType<typeof createSimulation>>()

export function useSimulation() {
  const investment = useInvestmentStore()
  let state = cache.get(investment)

  if (!state) {
    state = createSimulation(investment)
    cache.set(investment, state)
  }

  return state
}

function createSimulation(investment: ReturnType<typeof useInvestmentStore>) {
  const hasIncompleteInput = computed(() => investment.incompleteFields.length > 0)

  const ready = computed(() => isPositiveNumber(investment.poupanca) && isPositiveNumber(investment.di))

  const simulation = computed(() => {
    if (hasIncompleteInput.value) {
      return null
    }

    return getSimulation({
      amount: investment.amount,
      di: investment.di ?? 0,
      period: investment.period,
      periodType: investment.periodType,
      cdbIndex: investment.cdb,
      lcxIndex: investment.lcx,
      poupancaIndex: investment.poupanca ?? 0,
      cdbPreIndex: investment.cdbPre,
      lcxPreIndex: investment.lcxPre,
      lcxTaxExempt: investment.lcxTaxExempt,
      lcxIsLca: investment.lcxIsLca,
    })
  })

  const progression = computed(() => ready.value ? simulation.value?.progression ?? [] : [])

  // cards read best-first; the chart keeps the fixed series order from the progression
  const products = computed(() =>
    [...simulation.value?.progression.at(-1)?.products ?? []].sort((a, b) => b.netProfit - a.netProfit))

  // 1% headroom so the best product doesn't hit full width
  const maxReturnPercentage = computed(() => barScaleMax(products.value.map(product => product.netProfitPercentage)))

  return { hasIncompleteInput, progression, products, maxReturnPercentage }
}
