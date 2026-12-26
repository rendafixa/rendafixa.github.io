import * as finance from './finance'

export interface LcxOptions {
  taxExempt?: boolean
  iofExempt?: boolean
}

export interface LcxResult {
  interestAmount: number
  iofAmount: number
  taxAmount: number
  taxPercentage: number
}

export function getLcxResult(
  amount: number,
  di: number,
  yearlyIndex: number,
  periods: number,
  options: LcxOptions = {},
): LcxResult {
  const { taxExempt = false, iofExempt = false } = options
  const interestAmount = finance.compoundInterest(
    amount,
    getIndexLcx(yearlyIndex, di),
    periods,
  )
  const iofAmount = iofExempt ? 0 : finance.getIOFAmount(periods, interestAmount)
  const taxPercentage = taxExempt ? 0 : 5
  const taxAmount = (interestAmount - iofAmount) * (taxPercentage / 100)
  return { interestAmount, iofAmount, taxAmount, taxPercentage }
}

function getIndexLcx(yearlyInterest: number, di: number): number {
  const index = yearlyInterest / 100
  return Math.pow((index * di) / 100 + 1, 1 / 365)
}
