<script setup lang="ts">
import HomeView from './views/Home.vue';
</script>

<template>
  <div class="app-container">
    <HomeView />
  </div>
</template>


<style scoped>
.app-container {
  min-height: 100vh;
  background: #f5f7fa;
  font-family: 'Inter', 'Segoe UI', Arial, sans-serif;
}
.logo:hover {
  filter: drop-shadow(0 0 2em #646cffaa);
}
.logo.vue:hover {
  filter: drop-shadow(0 0 2em #42b883aa);
}
</style>
