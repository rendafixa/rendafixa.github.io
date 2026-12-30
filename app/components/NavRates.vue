<template>
  <NuxtLink
    to="/taxas-de-juros-hoje/"
    class="group hidden lg:flex items-center gap-2 mr-4 text-xs text-slate-600 dark:text-slate-300 whitespace-nowrap"
  >
    <span class="flex items-center gap-1 text-emerald-700 dark:text-emerald-400">
      <span
        class="h-1.5 w-1.5 rounded-full bg-emerald-500"
        aria-hidden="true"
      />
      Hoje
    </span>
    <template
      v-for="(entry, index) in entries"
      :key="entry.key"
    >
      <span
        v-if="index > 0"
        class="text-slate-300 dark:text-slate-700"
        aria-hidden="true"
      >|</span>
      <span>
        {{ entry.title }}
        <strong class="font-semibold tabular-nums text-slate-900 dark:text-slate-50 group-hover:text-emerald-700 dark:group-hover:text-emerald-400">{{ formatValue(entry.value) }}</strong>
      </span>
    </template>
    <span class="text-slate-400 dark:text-slate-500">· {{ updatedTime }}h</span>
  </NuxtLink>
</template>

<script setup lang="ts">
import indicadores from '~/assets/indicadores.json'

const entries = [
  { key: 'poupanca', ...indicadores.poupanca },
  { key: 'selic', ...indicadores.selic },
  { key: 'cdi', ...indicadores.cdi },
]

const updatedTime = computed(() => {
  const latest = entries.map(entry => entry.updatedAt).sort().at(-1) ?? ''
  return new Date(latest).toLocaleTimeString('pt-BR', {
    hour: '2-digit',
    minute: '2-digit',
    timeZone: 'America/Sao_Paulo',
  })
})

function formatValue(value: number) {
  return value.toLocaleString('pt-BR', { minimumFractionDigits: 2, maximumFractionDigits: 2 })
}
</script>
