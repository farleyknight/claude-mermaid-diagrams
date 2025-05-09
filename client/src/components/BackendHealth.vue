<template>
  <div>
    <h2>Backend Health Status</h2>
    <div v-if="loading">Checking...</div>
    <div v-else-if="error" style="color: red;">Error: {{ error }}</div>
    <div v-else style="color: green;">Status: {{ status }}</div>
  </div>
</template>

<script setup>
import { ref, onMounted } from 'vue';

const status = ref('');
const error = ref('');
const loading = ref(true);

onMounted(async () => {
  try {
    const res = await fetch('http://localhost:3001/healthz');
    if (!res.ok) throw new Error('Backend unavailable');
    const data = await res.json();
    status.value = data.status;
  } catch (e) {
    error.value = e.message;
  } finally {
    loading.value = false;
  }
});
</script>

<style scoped>
h2 {
  margin-bottom: 0.5rem;
}
</style>
