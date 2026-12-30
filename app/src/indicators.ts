import indicadores from '../assets/indicadores.json'

export const indicators = [
  { key: 'poupanca', ...indicadores.poupanca },
  { key: 'selic', ...indicadores.selic },
  { key: 'cdi', ...indicadores.cdi },
] as const

export function formatRate(value: number) {
  return value.toLocaleString('pt-BR', { minimumFractionDigits: 2, maximumFractionDigits: 2 })
}

export function latestUpdatedAt(items: readonly { updatedAt: string }[]) {
  return items.map(item => item.updatedAt).sort().at(-1) ?? ''
}

export function formatUpdatedAt(isoDate: string) {
  return new Date(isoDate).toLocaleString('pt-BR', {
    dateStyle: 'short',
    timeStyle: 'short',
    timeZone: 'America/Sao_Paulo',
  })
}

export function formatUpdatedTime(isoDate: string) {
  return new Date(isoDate).toLocaleTimeString('pt-BR', {
    hour: '2-digit',
    minute: '2-digit',
    timeZone: 'America/Sao_Paulo',
  })
}
