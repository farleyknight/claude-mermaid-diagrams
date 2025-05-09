<template>
  <div v-if="message" class="error-alert">
    <span>{{ message }}</span>
    <button @click="$emit('close')">&times;</button>
  </div>
</template>

<script lang="ts">
import { defineComponent } from 'vue';
export default defineComponent({
  name: 'ErrorAlert',
  props: {
    message: String,
  },
  emits: ['close'],
});
</script>

<style scoped>
.error-alert {
  background: #ffeaea;
  color: #c0392b;
  border: 1px solid #e74c3c;
  border-radius: 6px;
  padding: 0.75em 1em;
  margin-bottom: 1em;
  display: flex;
  align-items: center;
  justify-content: space-between;
  gap: 1em;
}
.error-alert button {
  background: none;
  border: none;
  color: #c0392b;
  font-size: 1.2em;
  cursor: pointer;
}
</style>
