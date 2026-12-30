<template>
  <section class="max-w-5xl mx-auto my-8 px-4 sm:px-8">
    <BreadcrumbNav current="Taxas de Juros" />

    <div class="flex flex-wrap items-end justify-between gap-3 mb-6">
      <h1 class="text-2xl sm:text-3xl font-bold text-slate-900 dark:text-slate-50">
        Taxas de juros hoje
      </h1>
      <p class="text-sm text-slate-500 dark:text-slate-400">
        {{ isPartialUpdate ? 'Atualização parcial' : 'Atualizado' }} em {{ latestUpdatedAtLabel }} · Fonte:
        <a
          href="https://www.bcb.gov.br/"
          target="_blank"
          rel="noopener noreferrer"
          class="underline hover:text-emerald-700 dark:hover:text-emerald-400"
        >Banco Central do Brasil</a>
      </p>
    </div>

    <div class="grid gap-4 md:grid-cols-3">
      <article
        v-for="entry in entries"
        :key="entry.key"
        class="rounded-2xl border border-slate-200 dark:border-slate-800 bg-white dark:bg-slate-900 p-6 flex flex-col"
      >
        <h2 class="text-lg font-semibold text-slate-900 dark:text-slate-50">
          {{ entry.title }}
        </h2>
        <p class="mt-2 text-4xl font-bold tabular-nums text-emerald-700 dark:text-emerald-400">
          {{ formatValue(entry.value) }}
          <span class="text-base font-medium text-slate-500 dark:text-slate-400">{{ entry.unitDisplay }}</span>
        </p>
        <p class="mt-3 text-sm text-slate-600 dark:text-slate-300 flex-1">
          {{ entry.description }}
        </p>
        <a
          :href="entry.sourceHref"
          target="_blank"
          rel="noopener noreferrer"
          class="mt-4 text-xs text-slate-500 dark:text-slate-400 underline hover:text-emerald-700 dark:hover:text-emerald-400"
        >Fonte: {{ entry.sourceLabel }}</a>
        <p
          v-if="entry.updatedAt !== latestUpdatedAt"
          class="mt-1 text-xs text-slate-500 dark:text-slate-400"
        >
          Atualizado em {{ formatUpdatedAt(entry.updatedAt) }}
        </p>
      </article>
    </div>

    <div class="mt-8 flex flex-wrap items-center justify-between gap-4 rounded-2xl bg-slate-100 dark:bg-slate-900 px-6 py-4">
      <p class="text-sm text-slate-600 dark:text-slate-300">
        Os índices são obtidos da API de dados abertos do Banco Central e atualizados periodicamente neste site.
      </p>
      <NuxtLink
        to="/"
        class="inline-flex items-center rounded-lg bg-emerald-700 px-4 py-2 text-sm font-medium text-white hover:bg-emerald-800"
      >Simular na calculadora</NuxtLink>
    </div>
  </section>
</template>

<script setup lang="ts">
import indicadores from '~/assets/indicadores.json'

const entries = [
  {
    key: 'poupanca',
    ...indicadores.poupanca,
    sourceLabel: 'BCB – Remuneração dos Depósitos de Poupança',
    sourceHref: 'https://www.bcb.gov.br/estatisticas/remuneradepositospoupanca',
  },
  {
    key: 'selic',
    ...indicadores.selic,
    sourceLabel: 'BCB – Taxa Selic',
    sourceHref: 'https://www.bcb.gov.br/controleinflacao/taxaselic',
  },
  {
    key: 'cdi',
    ...indicadores.cdi,
    sourceLabel: 'BCB – Taxas de juros (DI/CDI)',
    sourceHref: 'https://www.bcb.gov.br/estatisticas/txjuros',
  },
]

const updatedDates = entries.map(entry => entry.updatedAt).sort()
const latestUpdatedAt = updatedDates.at(-1) ?? ''
const isPartialUpdate = updatedDates.some(date => date !== latestUpdatedAt)
const latestUpdatedAtLabel = formatUpdatedAt(latestUpdatedAt)

function formatUpdatedAt(isoDate: string) {
  return new Date(isoDate).toLocaleString('pt-BR', {
    dateStyle: 'short',
    timeStyle: 'short',
    timeZone: 'America/Sao_Paulo',
  })
}

function formatValue(value: number) {
  return value.toLocaleString('pt-BR', { minimumFractionDigits: 2, maximumFractionDigits: 2 })
}

useSeoMeta({
  title: 'Taxas de Juros Hoje: Selic, CDI e Poupança',
  description: 'Veja as taxas de juros de hoje: Selic, CDI e Poupança com os valores mais recentes do Banco Central do Brasil e a fonte oficial de cada índice',
  twitterCard: 'summary_large_image',
  ogImageAlt: 'Cartão de compartilhamento da página Taxas de Juros Hoje com Selic, CDI e Poupança.',
})

useSchemaOrg([
  defineBreadcrumb({
    itemListElement: [
      { name: 'Início', item: '/' },
      { name: 'Taxas de Juros', item: '/taxas-de-juros-hoje/' },
    ],
  }),
])
</script>
