<script setup lang='ts'>
import NumberField from '~/components/investment/NumberField.vue'
import PeriodTypeInput from './investment/PeriodTypeInput.vue'
import { useInvestmentStore } from '~/stores/investment'

const store = useInvestmentStore()
</script>

<template>
  <div class="sm:max-h-[calc(100vh-5rem)] sm:overflow-y-auto bg-white dark:bg-slate-900 rounded-xl border border-slate-200/80 dark:border-slate-800 shadow-sm dark:shadow-black/20 transition-colors">
    <div class="px-6 py-4 border-b border-slate-200 dark:border-slate-800">
      <h2 class="text-lg font-semibold text-slate-950 dark:text-slate-50">
        Investimento
      </h2>
    </div>
    <div class="px-6 py-4">
      <form @submit.prevent>
        <NumberField
          id="amount-input"
          v-model="store.amount"
          label="Valor da Aplicação"
          icon="cash-outline"
          unit="R$ ,00"
          :min="1"
          reject-invalid
        />
        <div class="period-container">
          <NumberField
            id="period-input"
            v-model="store.period"
            label="Vencimento"
            icon="calendar-outline"
            :min="1"
            class="flex-1"
          />
          <PeriodTypeInput />
        </div>
        <NumberField
          id="di-input"
          v-model="store.di"
          label="Taxa DI"
          icon="calculator-outline"
          unit="% ao ano"
          :min="0"
          :step="0.01"
          :loading="store.di === null"
        />
        <NumberField
          id="selic-input"
          v-model="store.selic"
          label="Taxa SELIC"
          icon="calculator-outline"
          unit="% ao ano"
          :min="0"
        />
        <NumberField
          id="cdb-input"
          v-model="store.cdb"
          label="CDB/RDB/LC"
          icon="calculator-outline"
          unit="% DI"
          :min="0"
        />
        <NumberField
          id="lcx-input"
          v-model="store.lcx"
          label="LCI/LCA"
          icon="calculator-outline"
          unit="% DI"
          :min="0"
        />
        <NumberField
          id="cdb-pre-input"
          v-model="store.cdbPre"
          label="CDB/RDB prefixado"
          icon="calculator-outline"
          unit="% a.a."
          :min="0.01"
          :step="0.01"
          nullable
        />
        <NumberField
          id="lcx-pre-input"
          v-model="store.lcxPre"
          label="LCI/LCA prefixado"
          icon="calculator-outline"
          unit="% a.a."
          :min="0.01"
          :step="0.01"
          nullable
        />
      </form>
    </div>
  </div>
</template>

<style scoped>
.period-container {
  display: flex;
  flex-direction: row;
  align-items: center;
  gap: 1rem;
}
</style>
