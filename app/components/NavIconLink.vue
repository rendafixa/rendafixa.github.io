<template>
  <NuxtLink
    :to="to"
    exact-active-class="bg-emerald-50 text-emerald-700! dark:bg-emerald-950/60 dark:text-emerald-300!"
    class="group inline-flex items-center justify-center w-10 h-10 rounded-full text-slate-600 dark:text-slate-300 transition-colors hover:bg-slate-100 dark:hover:bg-slate-800 focus-visible:outline-none focus-visible:ring-2 focus-visible:ring-emerald-500 dark:focus-visible:ring-emerald-400"
    :aria-label="label"
  >
    <ion-icon
      :name="icon"
      size="large"
      class="text-current opacity-70 group-hover:opacity-100 transition-opacity"
      aria-hidden="true"
    />
  </NuxtLink>
</template>

<script setup lang="ts">
defineProps<{
  to: string
  label: string
  icon: string
}>()
</script>
