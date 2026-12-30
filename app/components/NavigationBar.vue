<template>
  <div class="flex gap-2 items-center">
    <NavIconLink
      to="/"
      label="Calculator"
      icon="calculator-outline"
    />
    <NavIconLink
      to="/taxas-de-juros-hoje/"
      label="Taxas de Juros Hoje"
      icon="stats-chart-outline"
    />
    <NavIconLink
      to="/como-calcular-juros-da-poupanca/"
      label="Savings Account Calculator Guide"
      icon="today-outline"
    />
    <NavIconLink
      to="/como-calcular-imposto-de-renda/"
      label="Income Tax Calculation Guide"
      icon="card-outline"
    />
    <NavIconLink
      to="/sobre/"
      label="Information"
      icon="information-circle-outline"
    />
    <ThemeToggle />
  </div>
</template>
