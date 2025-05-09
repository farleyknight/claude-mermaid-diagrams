<template>
  <div class="diagram-viewer">
    <div v-if="error" class="error">{{ error }}</div>
    <div v-else>
      <div v-if="diagram">
        <vue-mermaid-string :value="diagram" />
        <div class="diagram-actions">
          <button @click="copyDiagram" class="diagram-btn">Copy Diagram</button>
          <button @click="downloadDiagram" class="diagram-btn">Download .mmd</button>
        </div>
        <div v-if="feedback" class="diagram-feedback">{{ feedback }}</div>
        <pre class="raw-code">{{ diagram }}</pre>
      </div>
      <div v-else class="placeholder">No diagram to display.</div>
    </div>
  </div>
</template>

<script setup lang="ts">
import { defineProps, ref } from 'vue';
// @ts-ignore
import VueMermaidString from 'vue-mermaid-string';

const props = defineProps<{ diagram?: string; error?: string }>();
const feedback = ref('');
let feedbackTimeout: ReturnType<typeof setTimeout> | null = null;

function showFeedback(msg: string) {
  feedback.value = msg;
  if (feedbackTimeout) clearTimeout(feedbackTimeout);
  feedbackTimeout = setTimeout(() => {
    feedback.value = '';
  }, 1500);
}

function copyDiagram() {
  if (props.diagram) {
    navigator.clipboard.writeText(props.diagram);
    showFeedback('Copied!');
  }
}

function downloadDiagram() {
  if (props.diagram) {
    const blob = new Blob([props.diagram], { type: 'text/plain' });
    const url = URL.createObjectURL(blob);
    const a = document.createElement('a');
    a.href = url;
    a.download = 'diagram.mmd';
    document.body.appendChild(a);
    a.click();
    document.body.removeChild(a);
    URL.revokeObjectURL(url);
    showFeedback('Downloaded!');
  }
}
</script>

<style scoped>
.diagram-viewer {
  margin-top: 2em;
  background: #f7f7f7;
  border-radius: 8px;
  padding: 1.5em;
}
.diagram-actions {
  display: flex;
  gap: 1em;
  margin-bottom: 1em;
}
.diagram-feedback {
  margin-bottom: 0.7em;
  color: #3eaf7c;
  font-weight: bold;
  font-size: 1em;
  transition: opacity 0.2s;
}

.diagram-btn {
  background: #3eaf7c;
  color: #fff;
  border: none;
  border-radius: 5px;
  padding: 0.4em 1.2em;
  font-size: 1em;
  cursor: pointer;
  transition: background 0.2s;
}
.diagram-btn:hover {
  background: #329e67;
}
.raw-code {
  background: #222;
  color: #eee;
  padding: 1em;
  border-radius: 6px;
  margin-top: 1em;
  font-size: 0.95em;
  overflow-x: auto;
}
.error {
  color: #e74c3c;
  font-weight: bold;
}
.placeholder {
  color: #888;
  text-align: center;
  padding: 2em 0;
}
</style>
