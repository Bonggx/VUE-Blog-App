<template>
  <ErrorBoundary>
    <Suspense>
      <template #default>
        <router-view />
      </template>

      <template #fallback>
        <h2>Loading page...</h2>
      </template>
    </Suspense>
  </ErrorBoundary>
</template>

<script setup>
import ErrorBoundary from './components/ErrorBoundary.vue'
</script>