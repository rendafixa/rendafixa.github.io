import { getCDBResult } from './cdb'
import { getLcxResult } from './lcx'
import { getPoupancaResult } from './poupanca'
import { getPrefixadoCdbResult, getPrefixadoLcxResult } from './prefixado'
import { isPositiveNumber } from './number'
import { periodToDays, type PeriodTypes } from './period'

export type ProductKey = 'poupanca' | 'cdb' | 'cdbPre' | 'lcx' | 'lcxPre'

export const productLabels: Record<ProductKey, string> = {
  poupanca: 'Poupança',
  cdb: 'CDB / RDB',
  cdbPre: 'CDB / RDB prefixado',
  lcx: 'LCI / LCA',
  lcxPre: 'LCI / LCA prefixado',
}

export interface SimulationInput {
  amount: number
  di: number
  period: number
  periodType: PeriodTypes
  cdbIndex: number
  lcxIndex: number
  poupancaIndex: number
  cdbPreIndex?: number | null
  lcxPreIndex?: number | null
  lcxTaxExempt?: boolean
  lcxIsLca?: boolean
}

export interface SimulationProduct {
  key: ProductKey
  label: string
  amount: number
  interestAmount: number
  taxAmount?: number
  taxPercentage?: number
  iofAmount?: number
  netProfit: number
  netProfitPercentage: number
  netAmount: number
}

export interface SimulationDay {
  day: number
  products: SimulationProduct[]
}

export interface Simulation {
  days: number
  progression: SimulationDay[]
}

interface RawProductResult {
  interestAmount: number
  taxAmount?: number
  taxPercentage?: number
  iofAmount?: number
}

const MAX_SAMPLE_POINTS = 40
const DAYS_PER_MONTH = 30

/**
 * Samples the net value of each simulated investment over time.
 *
 * Each day snapshot carries the full result of every applicable product,
 * so the result cards and the chart read the same numbers: cards use the
 * last sampled day, which is always the end of the period.
 */
export function getSimulation(input: SimulationInput): Simulation {
  const days = Math.max(0, periodToDays(input.period, input.periodType))

  const progression = buildSampleDays(days).map(day => ({
    day,
    products: evaluateDay(input, day),
  }))

  return { days, progression }
}

export function getPoupancaProduct(amount: number, poupancaIndex: number, days: number): SimulationProduct {
  return buildProduct('poupanca', amount, getPoupancaResult(amount, poupancaIndex, days))
}

function evaluateDay(input: SimulationInput, day: number): SimulationProduct[] {
  const products = [
    getPoupancaProduct(input.amount, input.poupancaIndex, day),
    buildProduct('cdb', input.amount, getCDBResult(input.amount, input.di, input.cdbIndex, day)),
  ]

  if (isPositiveNumber(input.cdbPreIndex)) {
    products.push(buildProduct(
      'cdbPre',
      input.amount,
      getPrefixadoCdbResult(input.amount, input.cdbPreIndex, day),
    ))
  }

  products.push(buildProduct(
    'lcx',
    input.amount,
    getLcxResult(input.amount, input.di, input.lcxIndex, day, {
      taxExempt: input.lcxTaxExempt,
      iofExempt: input.lcxIsLca,
    }),
  ))

  if (isPositiveNumber(input.lcxPreIndex)) {
    products.push(buildProduct(
      'lcxPre',
      input.amount,
      getPrefixadoLcxResult(input.amount, input.lcxPreIndex, day, {
        taxExempt: input.lcxTaxExempt,
        iofExempt: input.lcxIsLca,
      }),
    ))
  }

  return products
}

function buildProduct(key: ProductKey, amount: number, result: RawProductResult): SimulationProduct {
  const iofAmount = result.iofAmount ?? 0
  const taxAmount = result.taxAmount ?? 0
  const netProfit = result.interestAmount - iofAmount - taxAmount

  return {
    key,
    label: productLabels[key],
    amount,
    interestAmount: result.interestAmount,
    ...(result.taxAmount !== undefined && { taxAmount: result.taxAmount }),
    ...(result.taxPercentage !== undefined && { taxPercentage: result.taxPercentage }),
    ...(result.iofAmount !== undefined && { iofAmount: result.iofAmount }),
    netProfit,
    netProfitPercentage: amount === 0 ? 0 : (netProfit / amount) * 100,
    netAmount: amount + netProfit,
  }
}

function buildSampleDays(days: number): number[] {
  if (days === 0) {
    return [0]
  }

  // Monthly marks for typical durations; step grows in whole months so longer
  // periods stay within the point cap while keeping the axis readable.
  const stepMonths = Math.max(1, Math.ceil(days / (MAX_SAMPLE_POINTS - 1) / DAYS_PER_MONTH))
  const step = stepMonths * DAYS_PER_MONTH
  const samples: number[] = []

  for (let day = 0; day < days; day += step) {
    samples.push(day)
  }

  samples.push(days)

  return samples
}
