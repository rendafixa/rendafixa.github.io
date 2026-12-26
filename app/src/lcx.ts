import * as finance from './finance'

export function getLcxResult(
  amount: number,
  di: number,
  yearlyIndex: number,
  periods: number,
  taxExempt = false,
): { interestAmount: number, taxAmount: number, taxPercentage: number } {
  const interestAmount = finance.compoundInterest(
    amount,
    getIndexLcx(yearlyIndex, di),
    periods,
  )
  const taxPercentage = taxExempt ? 0 : 5
  const taxAmount = interestAmount * (taxPercentage / 100)
  return { interestAmount, taxAmount, taxPercentage }
}

function getIndexLcx(yearlyInterest: number, di: number): number {
  const index = yearlyInterest / 100
  return Math.pow((index * di) / 100 + 1, 1 / 365)
}
