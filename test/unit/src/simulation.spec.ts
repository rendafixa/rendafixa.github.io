import { describe, it, expect } from 'vitest'
import { getPoupancaProduct, getSimulation } from '../../../app/src/simulation'
import type { ProductKey, Simulation, SimulationDay, SimulationInput, SimulationProduct } from '../../../app/src/simulation'
import { getCDBResult } from '../../../app/src/cdb'
import { getPoupancaResult } from '../../../app/src/poupanca'
import { getLcxResult } from '../../../app/src/lcx'
import { getPrefixadoCdbResult, getPrefixadoLcxResult } from '../../../app/src/prefixado'
import { getIndexIR, getIOFAmount, getIOFPercentage } from '../../../app/src/finance'
import { PeriodTypes } from '../../../app/src/period'

const baseInput: SimulationInput = {
  amount: 1000,
  di: 100,
  period: 360,
  periodType: PeriodTypes.Days,
  cdbIndex: 100,
  lcxIndex: 90,
  poupancaIndex: 6.17,
}

function productAt(day: SimulationDay, key: ProductKey): SimulationProduct | undefined {
  return day.products.find(product => product.key === key)
}

function lastDay(simulation: Simulation): SimulationDay {
  return simulation.progression[simulation.progression.length - 1]
}

describe('getSimulation - single pass over sampled days', () => {
  it('starts every series at the invested amount on day 0', () => {
    const simulation = getSimulation(baseInput)
    const first = simulation.progression[0]

    expect(first.day).toBe(0)
    expect(productAt(first, 'poupanca')!.netAmount).toBe(1000)
    expect(productAt(first, 'cdb')!.netAmount).toBe(1000)
    expect(productAt(first, 'lcx')!.netAmount).toBe(1000)
  })

  it('starts and ends on the requested period boundaries', () => {
    const simulation = getSimulation(baseInput)

    expect(simulation.days).toBe(360)
    expect(simulation.progression[0].day).toBe(0)
    expect(lastDay(simulation).day).toBe(360)
  })

  it('returns a single day for a zero-day period', () => {
    const simulation = getSimulation({ ...baseInput, period: 0 })

    expect(simulation.days).toBe(0)
    expect(simulation.progression).toHaveLength(1)
    expect(simulation.progression[0].day).toBe(0)
    expect(productAt(simulation.progression[0], 'poupanca')!.netAmount).toBe(1000)
    expect(productAt(simulation.progression[0], 'cdb')!.netAmount).toBe(1000)
    expect(productAt(simulation.progression[0], 'lcx')!.netAmount).toBe(1000)
  })

  it('caps long periods at 40 points while keeping both boundaries', () => {
    const simulation = getSimulation({ ...baseInput, period: 3650 })

    expect(simulation.progression.length).toBeLessThanOrEqual(40)
    expect(simulation.progression[0].day).toBe(0)
    expect(lastDay(simulation).day).toBe(3650)
  })

  it('samples typical periods at monthly marks', () => {
    const simulation = getSimulation(baseInput)
    const days = simulation.progression.map(day => day.day)

    expect(days).toEqual([0, 30, 60, 90, 120, 150, 180, 210, 240, 270, 300, 330, 360])
  })

  it('converts months and years to days', () => {
    expect(getSimulation({ ...baseInput, period: 12, periodType: PeriodTypes.Months }).days).toBe(365)
    expect(getSimulation({ ...baseInput, period: 1, periodType: PeriodTypes.Years }).days).toBe(365)
  })
})

describe('getSimulation - product snapshots', () => {
  it('includes products in fixed series order with labels', () => {
    const last = lastDay(getSimulation(baseInput))

    expect(last.products.map(product => product.key)).toEqual(['poupanca', 'cdb', 'lcx'])
    expect(last.products.map(product => product.label)).toEqual(['Poupança', 'CDB / RDB', 'LCI / LCA'])
  })

  it('includes prefixado products in the same series order when provided', () => {
    const last = lastDay(getSimulation({ ...baseInput, cdbPreIndex: 14, lcxPreIndex: 14 }))

    expect(last.products.map(product => product.key)).toEqual(['poupanca', 'cdb', 'cdbPre', 'lcx', 'lcxPre'])
    expect(last.products.map(product => product.label)).toEqual([
      'Poupança',
      'CDB / RDB',
      'CDB / RDB prefixado',
      'LCI / LCA',
      'LCI / LCA prefixado',
    ])
  })

  it('computes the net breakdown once from the product result', () => {
    const simulation = getSimulation(baseInput)
    const last = lastDay(simulation)
    const cdb = getCDBResult(baseInput.amount, baseInput.di, baseInput.cdbIndex, baseInput.period)
    const poupanca = getPoupancaResult(baseInput.amount, baseInput.poupancaIndex, baseInput.period)
    const lcx = getLcxResult(baseInput.amount, baseInput.di, baseInput.lcxIndex, baseInput.period)

    expect(productAt(last, 'cdb')).toMatchObject({
      amount: baseInput.amount,
      interestAmount: cdb.interestAmount,
      taxAmount: cdb.taxAmount,
      taxPercentage: cdb.taxPercentage,
      iofAmount: cdb.iofAmount,
      netProfit: cdb.interestAmount - cdb.iofAmount - cdb.taxAmount,
      netProfitPercentage: ((cdb.interestAmount - cdb.iofAmount - cdb.taxAmount) / baseInput.amount) * 100,
    })
    expect(productAt(last, 'cdb')!.netAmount).toBeCloseTo(
      baseInput.amount + cdb.interestAmount - cdb.iofAmount - cdb.taxAmount,
      10,
    )
    expect(productAt(last, 'poupanca')).toMatchObject({
      interestAmount: poupanca.interestAmount,
      netProfit: poupanca.interestAmount,
      netAmount: baseInput.amount + poupanca.interestAmount,
    })
    expect(productAt(last, 'poupanca')).not.toHaveProperty('taxAmount')
    expect(productAt(last, 'poupanca')).not.toHaveProperty('iofAmount')
    expect(productAt(last, 'lcx')).toMatchObject({
      interestAmount: lcx.interestAmount,
      taxAmount: lcx.taxAmount,
      taxPercentage: 5,
      netProfit: lcx.interestAmount - lcx.taxAmount,
    })
    expect(productAt(last, 'lcx')!.netAmount)
      .toBeCloseTo(baseInput.amount + lcx.interestAmount - lcx.taxAmount, 10)
  })

  it('keeps LCI/LCA issued and settled by 2026 tax-exempt', () => {
    const simulation = getSimulation({ ...baseInput, lcxTaxExempt: true })
    const last = lastDay(simulation)
    const lcx = getLcxResult(baseInput.amount, baseInput.di, baseInput.lcxIndex, baseInput.period, { taxExempt: true })

    expect(productAt(last, 'lcx')).toMatchObject({
      interestAmount: lcx.interestAmount,
      taxAmount: 0,
      taxPercentage: 0,
      netProfit: lcx.interestAmount,
      netAmount: baseInput.amount + lcx.interestAmount,
    })
  })

  it('matches the result-card values at the final day from the same snapshot', () => {
    const simulation = getSimulation(baseInput)
    const last = lastDay(simulation)
    const cdbResult = getCDBResult(baseInput.amount, baseInput.di, baseInput.cdbIndex, baseInput.period)

    expect(productAt(last, 'cdb')!.netAmount).toBeCloseTo(
      baseInput.amount + cdbResult.interestAmount - cdbResult.iofAmount - cdbResult.taxAmount,
      10,
    )
  })

  it('returns the same shape from the standalone Poupança helper', () => {
    const product = getPoupancaProduct(10000, 6.17, 180)
    const fromSimulation = productAt(
      lastDay(getSimulation({
        ...baseInput,
        amount: 10000,
        period: 180,
        poupancaIndex: 6.17,
      })),
      'poupanca',
    )

    expect(product).toEqual(fromSimulation)
  })
})

describe('getSimulation - net value semantics', () => {
  it('never decreases over time for any series', () => {
    const simulation = getSimulation(baseInput)

    for (let i = 1; i < simulation.progression.length; i++) {
      const previous = simulation.progression[i - 1]
      const current = simulation.progression[i]

      for (const key of ['poupanca', 'cdb', 'lcx'] as ProductKey[]) {
        expect(productAt(current, key)!.netAmount).toBeGreaterThanOrEqual(productAt(previous, key)!.netAmount)
      }
    }
  })

  it('credits poupança interest only on full 30-day anniversaries', () => {
    const beforeAnniversary = getSimulation({ ...baseInput, period: 29 })
    const onAnniversary = getSimulation({ ...baseInput, period: 30 })

    expect(productAt(lastDay(beforeAnniversary), 'poupanca')!.netAmount).toBe(1000)
    expect(productAt(lastDay(onAnniversary), 'poupanca')!.netAmount).toBeGreaterThan(1000)
  })
})

describe('getSimulation - early redemption tax semantics', () => {
  // Independent re-derivation of the net value, mirroring the financial math.
  function expectedNetAt(amount: number, di: number, yearlyIndex: number, days: number) {
    const dailyFactor = Math.pow(((yearlyIndex / 100) * di) / 100 + 1, 1 / 365)
    const interest = Number.parseFloat((amount * Math.pow(dailyFactor, days) - amount).toFixed(2))
    const iof = getIOFAmount(days, interest)
    const tax = (interest - iof) * (getIndexIR(days) / 100)

    return amount + interest - iof - tax
  }

  it('applies IOF inside the 30-day window and none at day 30', () => {
    const day15 = getSimulation({ ...baseInput, period: 15 })
    const day30 = getSimulation({ ...baseInput, period: 30 })

    expect(getIOFPercentage(15)).toBeGreaterThan(0)
    expect(getIOFPercentage(30)).toBe(0)

    expect(productAt(lastDay(day15), 'cdb')!.netAmount).toBeCloseTo(
      expectedNetAt(baseInput.amount, baseInput.di, baseInput.cdbIndex, 15),
      2,
    )
    expect(productAt(lastDay(day30), 'cdb')!.netAmount).toBeCloseTo(
      expectedNetAt(baseInput.amount, baseInput.di, baseInput.cdbIndex, 30),
      2,
    )
  })

  it('uses the IR bracket of each sampled day, not the final bracket', () => {
    const simulation = getSimulation({ ...baseInput, period: 181 })
    const day180 = simulation.progression.find(day => day.day === 180)!
    const day181 = simulation.progression.find(day => day.day === 181)!

    expect(getIndexIR(180)).toBe(22.5)
    expect(getIndexIR(181)).toBe(20)

    expect(productAt(day180, 'cdb')!.netAmount).toBeCloseTo(
      expectedNetAt(baseInput.amount, baseInput.di, baseInput.cdbIndex, 180),
      2,
    )
    expect(productAt(day181, 'cdb')!.netAmount).toBeCloseTo(
      expectedNetAt(baseInput.amount, baseInput.di, baseInput.cdbIndex, 181),
      2,
    )
  })

  it('applies IOF to LCI before 30 days but not to LCA', () => {
    const lci = productAt(lastDay(getSimulation({ ...baseInput, period: 15 })), 'lcx')!
    const lca = productAt(lastDay(getSimulation({ ...baseInput, period: 15, lcxIsLca: true })), 'lcx')!

    expect(lci.iofAmount).toBeGreaterThan(0)
    expect(lca.iofAmount).toBe(0)
    expect(lci.taxAmount).toBeLessThan(lca.taxAmount)
    expect(lca.netAmount).toBeGreaterThan(lci.netAmount)
  })
})

describe('getSimulation - prefixado series', () => {
  it('omits prefixado products when no rate is provided', () => {
    const simulation = getSimulation(baseInput)

    for (const day of simulation.progression) {
      expect(productAt(day, 'cdbPre')).toBeUndefined()
      expect(productAt(day, 'lcxPre')).toBeUndefined()
    }
  })

  it('includes prefixado products, ending at the prefixado card values, when rates are positive', () => {
    const simulation = getSimulation({ ...baseInput, cdbPreIndex: 14, lcxPreIndex: 14 })
    const last = lastDay(simulation)

    const cdbPre = getPrefixadoCdbResult(baseInput.amount, 14, baseInput.period)
    const lcxPre = getPrefixadoLcxResult(baseInput.amount, 14, baseInput.period)

    expect(productAt(last, 'cdbPre')!.netAmount)
      .toBe(baseInput.amount + cdbPre.interestAmount - cdbPre.iofAmount - cdbPre.taxAmount)
    expect(productAt(last, 'lcxPre')!.netAmount)
      .toBeCloseTo(baseInput.amount + lcxPre.interestAmount - lcxPre.taxAmount, 10)
  })

  it('keeps prefixado LCI/LCA issued and settled by 2026 tax-exempt', () => {
    const simulation = getSimulation({ ...baseInput, lcxPreIndex: 14, lcxTaxExempt: true })
    const last = lastDay(simulation)
    const lcxPre = getPrefixadoLcxResult(baseInput.amount, 14, baseInput.period, { taxExempt: true })
    expect(productAt(last, 'lcxPre')!.netAmount).toBe(baseInput.amount + lcxPre.interestAmount)
  })

  it('ignores non-positive or non-finite prefixado rates', () => {
    const simulation = getSimulation({
      ...baseInput,
      cdbPreIndex: 0,
      lcxPreIndex: Number.POSITIVE_INFINITY,
    })
    const last = lastDay(simulation)

    expect(productAt(last, 'cdbPre')).toBeUndefined()
    expect(productAt(last, 'lcxPre')).toBeUndefined()
  })
})
