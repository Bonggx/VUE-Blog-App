<script setup>
/* eslint-disable */
defineProps({
  post: {
    type: Object,
    required: true,
  },
})
</script>

<template>
  <div class="card">
    <h2>{{ post.title }}</h2>
    <p>{{ post.excerpt || (post.content ? post.content.slice(0, 100) + '...' : 'No content available.') }}</p>
    <router-link :to="`/post/${post.id}`">Read More</router-link>
  </div>
</template>

<style scoped>
.card {
  border: 3px solid #c3769f;
  padding: 1rem;
  margin-bottom: 1rem;
}
</style>