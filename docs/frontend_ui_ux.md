# Frontend UI/UX Subproject

## Purpose

All details for the Vue 3 + TypeScript frontend, focusing on user experience, state management, and component structure.

## Main Files

- `client/src/main.ts`
- `client/src/App.vue`
- `client/src/views/Home.vue`
- `client/src/components/FileUpload.vue`
- `client/src/components/FileList.vue`
- `client/src/components/DiagramViewer.vue`
- `client/src/components/ErrorAlert.vue`
- `client/src/api/claude.ts`
- `client/src/store/` (Pinia)

## Component Details

### FileUpload.vue

- Emits: `files-selected: File[]`
- Methods: `onDrop(event: DragEvent)`, `onFileInputChange(event: Event)`
- Props: none
- Accepts only `.java` files

### FileList.vue

- Props: `files: File[]`
- Emits: `remove-file(index: number)`
- Methods: `removeFile(index: number)`

### DiagramViewer.vue

- Props: `diagramCode: string`
- Methods: `renderMermaid()`
- Uses: `mermaid` or `vue-mermaid-string`

### ErrorAlert.vue

- Props: `message: string`
- Shows dismissible alert

## Store (Pinia)

- State: `files: File[]`, `diagramCode: string`, `loading: boolean`, `error: string | null`
- Actions: `addFiles(files: File[])`, `removeFile(index: number)`, `setDiagramCode(code: string)`, `setLoading(val: boolean)`, `setError(msg: string | null)`

## API Client (`api/claude.ts`)

- `export async function generateDiagram(files: File[]): Promise<{diagram: string, raw: string}>`
- Uses `axios` to POST to `/api/claude`

## Styling

- Responsive layout, drag-and-drop area, file list, diagram display area
- Accessibility: ARIA labels, keyboard navigation
