<template>
  <div class="mb-6">
    <label
      :for="id"
      class="block text-sm font-medium text-slate-700 dark:text-slate-300 mb-1"
    >
      {{ label }}
    </label>
    <div class="relative">
      <div class="absolute inset-y-0 left-0 pl-3 flex items-center pointer-events-none">
        <ion-icon
          :name="icon"
          size="small"
          class="text-slate-400 dark:text-slate-500"
          aria-hidden="true"
        />
      </div>
      <div
        v-if="loading"
        class="block w-full pl-10 pr-20 py-2 border-b-2 border-slate-300 dark:border-slate-700 dark:bg-transparent"
      >
        <span
          class="sr-only"
          aria-live="polite"
        >Carregando</span>
        <div class="h-5 bg-slate-200 dark:bg-slate-800 rounded animate-pulse" />
      </div>
      <input
        v-else
        :id="id"
        :value="draft"
        type="number"
        :min="min"
        :step="step"
        :aria-invalid="!isValid"
        :aria-describedby="showError ? errorId : null"
        class="block w-full pl-10 py-2 border-b-2 border-slate-300 dark:border-slate-700 dark:bg-transparent text-slate-950 dark:text-slate-50 focus:border-emerald-600 dark:focus:border-emerald-400 focus:outline-hidden focus-visible:ring-2 focus-visible:ring-emerald-500/20 dark:focus-visible:ring-emerald-400/30 transition-colors"
        :class="[unit ? 'pr-20' : 'pr-3', { 'border-rose-600 dark:border-rose-400': !isValid }]"
        @input="onInput"
      >
      <div
        v-if="unit"
        class="absolute inset-y-0 right-0 pr-3 flex items-center pointer-events-none"
      >
        <span class="text-slate-500 dark:text-slate-400 text-sm">{{ unit }}</span>
      </div>
    </div>
    <p
      v-if="showError"
      :id="errorId"
      role="alert"
      class="mt-1 text-sm text-rose-700 dark:text-rose-300"
    >
      {{ errorMessage }}
    </p>
  </div>
</template>

<script setup lang='ts'>
const model = defineModel<number | null>()
const emit = defineEmits<{
  incomplete: [boolean]
}>()

const props = withDefaults(defineProps<{
  id: string
  label: string
  icon: string
  unit?: string
  min?: number
  step?: number
  loading?: boolean
  rejectInvalid?: boolean
  nullable?: boolean
}>(), {
  unit: undefined,
  min: undefined,
  step: undefined,
})

// A cleared or rejected required field keeps its old model value; track the
// displayed draft here so the input does not restore it or emit null (which
// would re-trigger the DI loading skeleton).
const draft = ref(props.modelValue == null ? '' : String(props.modelValue))
const emptyInput = ref(false)
const rejectedInput = ref(false)

watch(() => props.modelValue, (value) => {
  const parsed = draft.value.trim() === '' ? null : Number(draft.value)
  if (parsed !== value || emptyInput.value || rejectedInput.value) {
    draft.value = value == null ? '' : String(value)
  }
  emptyInput.value = false
  rejectedInput.value = false
})

watch([emptyInput, rejectedInput], ([empty, rejected]) => {
  emit('incomplete', empty || rejected)
}, { immediate: true })

const isValid = computed(() => !emptyInput.value && !rejectedInput.value && isPositive(props.modelValue))
const showError = computed(() => {
  return !props.loading
    && !isValid.value
    && (props.nullable || props.modelValue !== null || emptyInput.value || rejectedInput.value)
})
const errorId = computed(() => `${props.id.replace(/-input$/, '')}-error`)

const errorMessage = computed(() => {
  if (rejectedInput.value) {
    return 'Deve ser um número positivo'
  }
  const empty = emptyInput.value || props.modelValue === null || props.modelValue === undefined
  if (empty || (!props.nullable && !props.modelValue)) {
    return 'Obrigatório'
  }
  if (props.modelValue <= 0) {
    return 'Deve ser um número positivo'
  }
  return ''
})

function onInput(event: Event) {
  const raw = (event.target as HTMLInputElement).value
  const parsed = raw.trim() === '' ? null : Number(raw)
  const value = parsed !== null && Number.isFinite(parsed) ? parsed : null
  draft.value = raw

  if (value === null && !props.nullable) {
    emptyInput.value = true
    rejectedInput.value = false
    return
  }
  emptyInput.value = false
  if (props.rejectInvalid && !isPositive(value)) {
    rejectedInput.value = true
    return
  }
  rejectedInput.value = false

  model.value = value
}

function isPositive(value: number | null | undefined): value is number {
  return typeof value === 'number' && Number.isFinite(value) && value > 0
}
</script>
