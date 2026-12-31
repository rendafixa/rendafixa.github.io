<template>
  <div>
    <h2 class="text-lg font-semibold text-slate-950 dark:text-slate-50 mb-2">
      Simulação
    </h2>
    <p class="text-slate-600 dark:text-slate-300 mb-4">
      Simulação da rentabilidade do seu investimento conforme o tipo de
      aplicação:
    </p>
    <p class="text-sm text-slate-600 dark:text-slate-400 mb-4">
      LCI/LCA: títulos emitidos ou integralizados a partir de 2027 pagam 5% de IR na fonte; os emitidos e integralizados até 31/12/2026 ficam isentos.
      Para LCI, há IOF regressivo nos primeiros 30 dias; marque "LCA (IOF zero)" para simular uma LCA.
    </p>
    <p
      v-if="hasIncompleteInput"
      role="status"
      class="mb-4 rounded-lg border border-amber-200 bg-amber-50 p-4 text-sm text-amber-900 dark:border-amber-900/70 dark:bg-amber-950/30 dark:text-amber-200"
    >
      Corrija os campos destacados para atualizar a simulação.
    </p>
    <template v-else>
      <NuxtErrorBoundary>
        <LazyInvestmentChart
          :hydrate-on-visible="{ rootMargin: '200px' }"
          class="mb-4"
        />
        <template #error>
          <p class="mb-4 rounded-xl border border-slate-200/80 bg-white p-6 text-sm text-slate-600 dark:border-slate-800 dark:bg-slate-900 dark:text-slate-300">
            Não foi possível carregar o gráfico.
          </p>
        </template>
      </NuxtErrorBoundary>
      <div
        v-if="products.length"
        class="mb-4 space-y-2"
      >
        <InvestmentResult
          v-for="product in products"
          :key="product.key"
          :result="product"
          :max-return-percentage="maxReturnPercentage"
        />
      </div>
    </template>
    <aside
      aria-label="Premissas da simulação prefixada"
      class="rounded-lg border border-amber-200 bg-amber-50 p-4 text-sm text-slate-700 dark:border-amber-900/70 dark:bg-amber-950/30 dark:text-slate-300"
    >
      <p class="font-semibold text-slate-950 dark:text-slate-50">
        Estimativa de investimentos prefixados
      </p>
      <p class="mt-1">
        A simulação usa a aproximação de 365 dias corridos adotada pela calculadora.
        Contratos podem usar bases de 252 dias úteis ou 360 dias corridos; confirme a
        convenção e as condições no contrato do emissor. Consulte os manuais da
        <a
          href="https://www.b3.com.br/data/files/E9/24/20/40/0D331610D1820216790D8AA8/Manual-do-Produto-Certificado-de-Deposito-Bancario-CDB.pdf"
          target="_blank"
          rel="noopener noreferrer"
          class="font-medium text-emerald-700 underline hover:text-emerald-800 dark:text-emerald-300 dark:hover:text-emerald-200"
        >B3 para CDB</a>
        e
        <a
          href="https://www.b3.com.br/data/files/1E/00/80/73/5E331610C2BD3316790D8AA8/Manual-do-Produto-Letra-de-Credito-Imobiliario-LCI.pdf"
          target="_blank"
          rel="noopener noreferrer"
          class="font-medium text-emerald-700 underline hover:text-emerald-800 dark:text-emerald-300 dark:hover:text-emerald-200"
        >B3 para LCI</a>.
      </p>
      <p class="mt-2">
        Para LCI/LCA, não validamos vencimento, liquidez nem condições de resgate. O
        prazo mínimo atual para títulos não indexados a índice de preços é de seis
        meses, conforme a
        <a
          href="https://www.bcb.gov.br/estabilidadefinanceira/exibenormativo?numero=5215&amp;tipo=Resolu%C3%A7%C3%A3o+CMN"
          target="_blank"
          rel="noopener noreferrer"
          class="font-medium text-emerald-700 underline hover:text-emerald-800 dark:text-emerald-300 dark:hover:text-emerald-200"
        >Resolução CMN nº 5.215</a>.
      </p>
    </aside>
  </div>
</template>

<script setup lang='ts'>
import InvestmentResult from '~/components/InvestmentResult.vue'

const { hasIncompleteInput, products, maxReturnPercentage } = useSimulation()
</script>
