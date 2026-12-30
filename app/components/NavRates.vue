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
      v-for="(entry, index) in indicators"
      :key="entry.key"
    >
      <span
        v-if="index > 0"
        class="text-slate-300 dark:text-slate-700"
        aria-hidden="true"
      >|</span>
      <span>
        {{ entry.title }}
        <strong class="font-semibold tabular-nums text-slate-900 dark:text-slate-50 group-hover:text-emerald-700 dark:group-hover:text-emerald-400">{{ formatRate(entry.value) }}</strong>
        <span class="hidden xl:inline ml-1 text-[10px] text-slate-500 dark:text-slate-400">{{ entry.unitDisplay }}</span>
      </span>
    </template>
    <span class="text-slate-400 dark:text-slate-500">· {{ updatedTime }}h</span>
  </NuxtLink>
</template>

<script setup lang="ts">
import { formatRate, formatUpdatedTime, indicators, latestUpdatedAt } from '~/src/indicators'

const updatedTime = formatUpdatedTime(latestUpdatedAt(indicators))
</script>
