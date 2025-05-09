<template>
  <div class="file-upload">
    <label for="file-input" class="file-label">
      <span>Upload Java Files</span>
      <input id="file-input" type="file" multiple accept=".java" @change="onFilesSelected" style="display: none;" />
    </label>
    <div v-if="error" class="error">{{ error }}</div>
  </div>
</template>

<script lang="ts">
import { defineComponent, ref } from 'vue';

export default defineComponent({
  name: 'FileUpload',
  emits: ['files-selected'],
  setup(_, { emit }) {
    const error = ref('');
    function onFilesSelected(event: Event) {
      const input = event.target as HTMLInputElement;
      if (!input.files) return;
      const files = Array.from(input.files);
      if (files.some(f => !f.name.endsWith('.java'))) {
        error.value = 'Only .java files are allowed.';
        return;
      }
      error.value = '';
      emit('files-selected', files);
    }
    return { error, onFilesSelected };
  },
});
</script>

<style scoped>
.file-label {
  display: inline-block;
  padding: 0.5em 1em;
  background: #3eaf7c;
  color: #fff;
  border-radius: 6px;
  cursor: pointer;
  margin-bottom: 1em;
}
.error {
  color: #e74c3c;
  margin-top: 0.5em;
}
</style>
