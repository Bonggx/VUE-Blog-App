<script setup>
import { ref, onErrorCaptured } from 'vue'

const error = ref(null)

onErrorCaptured((err) => {
  error.value = err
  return false
})
</script>

<template>
  <div v-if="error">
    <h2>Something went wrong.</h2>
    <p>{{ error.message }}</p>
  </div>
  <slot v-else />
</template>