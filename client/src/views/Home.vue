<template>
  <div class="home-view">
    <h1>Claude-Powered Mermaid Diagram Generator</h1>
    <p>Select your Java files and generate a Mermaid diagram using Claude LLM.</p>
    <ErrorAlert v-if="error" :message="error" @close="error = ''" />
    <FileUpload @files-selected="onFilesSelected" />
    <FileList :files="files" @remove="removeFile" />
    <DiagramViewer :diagram="diagram" :error="diagramError" />
    <div v-if="files.length" class="instructions-block">
      <label for="instructions"><strong>Optional instructions for Claude:</strong></label>
      <textarea
        id="instructions"
        v-model="instructions"
        placeholder="e.g. Only show class relationships, focus on interfaces, etc."
        rows="3"
        class="instructions-textarea"
      ></textarea>
    </div>
    <button v-if="files.length" @click="generateDiagram" class="generate-btn" :disabled="loading">
      <span v-if="loading">Generating...</span>
      <span v-else>Generate Diagram</span>
    </button>
  </div>
</template>

<script setup lang="ts">
import { ref } from 'vue';
import axios from 'axios';
import FileUpload from '../components/FileUpload.vue';
import FileList from '../components/FileList.vue';
import DiagramViewer from '../components/DiagramViewer.vue';
import ErrorAlert from '../components/ErrorAlert.vue';

const files = ref<File[]>([]);
const error = ref('');
const diagram = ref('');
const diagramError = ref('');
const loading = ref(false);
const instructions = ref('');

function onFilesSelected(selected: File[]) {
  files.value = selected;
}
function removeFile(idx: number) {
  files.value.splice(idx, 1);
}
async function generateDiagram() {
  error.value = '';
  diagramError.value = '';
  diagram.value = '';
  loading.value = true;
  try {
    const formData = new FormData();
    files.value.forEach((file, i) => {
      formData.append('files', file, file.name);
    });
    // Optionally add user instructions here
    if (instructions.value.trim()) {
      formData.append('instructions', instructions.value.trim());
    }
    const response = await axios.post('/claude', formData, {
      headers: { 'Content-Type': 'multipart/form-data' },
    });
    if (response.data && response.data.diagram) {
      diagram.value = response.data.diagram;
    } else {
      diagramError.value = response.data?.error || 'No diagram returned.';
    }
  } catch (err: any) {
    if (err.response && err.response.data && err.response.data.error) {
      diagramError.value = err.response.data.error;
    } else {
      diagramError.value = err.message || 'An error occurred.';
    }
  } finally {
    loading.value = false;
  }
}
</script>

<style scoped>
.home-view {
  max-width: 700px;
  margin: 2rem auto;
  padding: 2rem;
  background: #fff;
  border-radius: 12px;
  box-shadow: 0 2px 16px rgba(0,0,0,0.08);
}
.generate-btn {
  background: #3eaf7c;
  color: #fff;
  border: none;
  border-radius: 6px;
  padding: 0.7em 2em;
  font-size: 1.1em;
  margin-top: 1.5em;
  cursor: pointer;
  transition: background 0.2s;
}
.generate-btn:hover {
  background: #329e67;
}
.instructions-block {
  margin: 1.5em 0 0.5em 0;
}
.instructions-textarea {
  width: 100%;
  border-radius: 6px;
  border: 1px solid #ccc;
  font-size: 1em;
  padding: 0.5em;
  margin-top: 0.3em;
  resize: vertical;
}
</style>
