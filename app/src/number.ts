export function parseNumber(raw: string): number | null {
  const trimmed = raw.trim()
  if (trimmed === '') return null
  const parsed = Number(trimmed)
  return Number.isFinite(parsed) ? parsed : null
}

export function isPositiveNumber(value: number | null | undefined): value is number {
  return typeof value === 'number' && Number.isFinite(value) && value > 0
}

export function relativeWidthPercentage(value: number, max: number): number {
  if (!isPositiveNumber(value) || !isPositiveNumber(max)) return 0
  return Math.min(100, (value / max) * 100)
}

// 1% headroom so the best product doesn't hit full width
export function barScaleMax(values: number[]): number {
  return Math.max(0, ...values.filter(Number.isFinite)) * 1.01
}
