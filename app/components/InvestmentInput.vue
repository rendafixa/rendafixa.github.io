<script setup lang='ts'>
import NumberField from '~/components/investment/NumberField.vue'
import PeriodTypeInput from './investment/PeriodTypeInput.vue'
import { useInvestmentStore } from '~/stores/investment'

const store = useInvestmentStore()

type RateKey = 'amount' | 'di' | 'selic' | 'cdb' | 'lcx' | 'cdbPre' | 'lcxPre'

interface RateField {
  key: RateKey
  id: string
  label: string
  icon: string
  unit?: string
  min?: number
  step?: number
  nullable?: boolean
  rejectInvalid?: boolean
  loading?: boolean
}

const rateFields = computed<RateField[]>(() => [
  { key: 'amount', id: 'amount-input', label: 'Valor da Aplicação', icon: 'cash-outline', unit: 'R$ ,00', min: 1, rejectInvalid: true },
  { key: 'di', id: 'di-input', label: 'Taxa DI', icon: 'calculator-outline', unit: '% ao ano', min: 0, step: 0.01, loading: store.di === null && store.selic === null },
  { key: 'selic', id: 'selic-input', label: 'Taxa SELIC', icon: 'calculator-outline', unit: '% ao ano', min: 0 },
  { key: 'cdb', id: 'cdb-input', label: 'CDB/RDB/LC', icon: 'calculator-outline', unit: '% DI', min: 0 },
  { key: 'lcx', id: 'lcx-input', label: 'LCI/LCA', icon: 'calculator-outline', unit: '% DI', min: 0 },
  { key: 'cdbPre', id: 'cdb-pre-input', label: 'CDB/RDB prefixado', icon: 'calculator-outline', unit: '% a.a.', min: 0.01, step: 0.01, nullable: true },
  { key: 'lcxPre', id: 'lcx-pre-input', label: 'LCI/LCA prefixado', icon: 'calculator-outline', unit: '% a.a.', min: 0.01, step: 0.01, nullable: true },
])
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
        <div class="period-container">
          <NumberField
            id="period-input"
            v-model="store.period"
            label="Vencimento"
            icon="calendar-outline"
            :min="1"
            class="flex-1"
            @incomplete="store.setFieldIncomplete('period-input', $event)"
          />
          <PeriodTypeInput />
        </div>
        <NumberField
          v-for="field in rateFields"
          :id="field.id"
          :key="field.id"
          v-model="store[field.key]"
          :label="field.label"
          :icon="field.icon"
          :unit="field.unit"
          :min="field.min"
          :step="field.step"
          :nullable="field.nullable"
          :reject-invalid="field.rejectInvalid"
          :loading="field.loading"
          @incomplete="store.setFieldIncomplete(field.id, $event)"
        />
        <label
          for="lcx-tax-exempt"
          class="mb-6 flex items-start gap-3 text-sm text-slate-700 dark:text-slate-300"
        >
          <input
            id="lcx-tax-exempt"
            v-model="store.lcxTaxExempt"
            type="checkbox"
            class="mt-1 h-4 w-4 rounded border-slate-300 text-emerald-600 focus:ring-emerald-500 dark:border-slate-700 dark:bg-slate-900"
          >
          <span>
            <span class="block font-medium text-slate-700 dark:text-slate-300">LCI/LCA emitido e integralizado até 31/12/2026</span>
            <span class="block text-slate-500 dark:text-slate-400">Somente títulos emitidos e integralizados até essa data seguem isentos; os demais pagam 5%.</span>
          </span>
        </label>
        <label
          for="lcx-is-lca"
          class="mb-6 flex items-start gap-3 text-sm text-slate-700 dark:text-slate-300"
        >
          <input
            id="lcx-is-lca"
            v-model="store.lcxIsLca"
            type="checkbox"
            class="mt-1 h-4 w-4 rounded border-slate-300 text-emerald-600 focus:ring-emerald-500 dark:border-slate-700 dark:bg-slate-900"
          >
          <span>
            <span class="block font-medium text-slate-700 dark:text-slate-300">LCA (IOF zero)</span>
            <span class="block text-slate-500 dark:text-slate-400">Desmarcado: LCI, com IOF regressivo nos primeiros 30 dias.</span>
          </span>
        </label>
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
