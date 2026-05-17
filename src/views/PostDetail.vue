<!-- eslint-disable vue/multi-word-component-names -->
<script setup>
import { ref, onMounted } from 'vue'
import { useRoute, useRouter } from 'vue-router'

const route = useRoute()
const router = useRouter()

const post = ref(null)
const error = ref(null)
const loading = ref(true)

onMounted(async () => {
  try {
    const response = await fetch(
      `https://api.oluwasetemi.dev/posts/${route.params.id}`
    )

    if (!response.ok) {
      throw new Error(`Post not found: ${response.status}`)
    }

    const data = await response.json()
    post.value = data.data ?? data
  } catch (err) {
    console.error(err)
    error.value = err.message
  } finally {
    loading.value = false
  }
})
</script>

<template>
  <div style="padding: 1rem;">
    <div style="margin-bottom: 1rem;">
      <button @click="router.back()">← Go Back</button>
      <router-link to="/" style="margin-left: 1rem;">Home</router-link>
    </div>

    <div v-if="loading">Loading post...</div>

    <div v-else-if="error" style="color: red;">
      <p>Error: {{ error }}</p>
    </div>

    <div v-else-if="post">
      <h1>{{ post.title }}</h1>
      <p>{{ post.content }}</p>
    </div>

    <div v-else>
      <p>Post not found.</p>
    </div>
  </div>
</template>