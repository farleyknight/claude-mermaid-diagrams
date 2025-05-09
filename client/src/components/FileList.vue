<template>
  <div class="file-list" v-if="files.length">
    <h3>Selected Files</h3>
    <ul>
      <li v-for="(file, idx) in files" :key="file.name">
        {{ file.name }} ({{ formatSize(file.size) }})
        <button @click="$emit('remove', idx)">Remove</button>
      </li>
    </ul>
  </div>
</template>

<script lang="ts">
import { defineComponent } from 'vue';

export default defineComponent({
  name: 'FileList',
  props: {
    files: {
      type: Array,
      required: true,
      default: () => [],
    },
  },
  methods: {
    formatSize(size: number) {
      if (size > 1024 * 1024) return (size / 1024 / 1024).toFixed(2) + ' MB';
      if (size > 1024) return (size / 1024).toFixed(2) + ' KB';
      return size + ' B';
    },
  },
});
</script>

<style scoped>
.file-list {
  margin-bottom: 1em;
}
.file-list ul {
  list-style: none;
  padding: 0;
}
.file-list li {
  margin-bottom: 0.5em;
  display: flex;
  align-items: center;
  gap: 0.5em;
}
.file-list button {
  background: #e74c3c;
  color: #fff;
  border: none;
  border-radius: 4px;
  padding: 0.2em 0.7em;
  cursor: pointer;
}
</style>
