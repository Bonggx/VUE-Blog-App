<!-- eslint-disable vue/multi-word-component-names -->
<script setup>
import { ref, onMounted } from 'vue'
import BlogCard from '../components/BlogCard.vue'

const posts = ref([])
const error = ref(null)
const loading = ref(true)

onMounted(async () => {
  try {
    const response = await fetch('https://api.oluwasetemi.dev/posts')

    if (!response.ok) {
      throw new Error(`Failed to fetch posts: ${response.status}`)
    }

    const data = await response.json()
    console.log('Posts data:', data)
    posts.value = Array.isArray(data) ? data : data.data ?? []
  } catch (err) {
    console.error(err)
    error.value = err.message
  } finally {
    loading.value = false
  }
})
</script>

<template>
  <div style="padding: 2rem;">
    <h1>Blog Posts</h1>

    <div v-if="loading">Loading posts...</div>

    <div v-else-if="error" style="color: red;">
      <p>Error: {{ error }}</p>
    </div>

    <div v-else-if="posts.length === 0">
      <p>No posts found.</p>
    </div>

    <div v-else class="posts-grid">
      <BlogCard
        v-for="post in posts"
        :key="post.id"
        :post="post"
      />
    </div>
  </div>
</template>