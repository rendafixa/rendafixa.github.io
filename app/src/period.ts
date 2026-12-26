export enum PeriodTypes {
  Days = 'dias',
  Months = 'meses',
  Years = 'anos',
}

const DAYS_PER_MONTH = 365 / 12

const daysPerUnit: Record<PeriodTypes, number> = {
  [PeriodTypes.Days]: 1,
  [PeriodTypes.Months]: DAYS_PER_MONTH,
  [PeriodTypes.Years]: 365,
}

export function periodToDays(period: number, type: PeriodTypes): number {
  return Math.floor(period * daysPerUnit[type])
}
