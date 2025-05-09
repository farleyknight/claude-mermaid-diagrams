# Project Plan: Claude-Powered Mermaid Diagram Generator

## Project Overview

This project is a web application that lets users upload Java files, sends them to the Claude LLM, and receives a Mermaid diagram in response, which is rendered live in the browser. The focus is on building a minimal viable product (MVP) quickly, with a simple and user-friendly interface.

---

## Project Structure and Implementation Details

### Directory Layout

```
claude-mermaid-diagrams/
├── client/                # Vue frontend
│   ├── public/
│   ├── src/
│   │   ├── assets/
│   │   ├── components/
│   │   │   ├── FileUpload.vue
│   │   │   ├── DiagramViewer.vue
│   │   │   ├── FileList.vue
│   │   │   └── ErrorAlert.vue
│   │   ├── views/
│   │   │   └── Home.vue
│   │   ├── App.vue
│   │   ├── main.ts
│   │   ├── api/
│   │   │   └── claude.ts
│   │   └── store/ (optional, for Pinia)
│   ├── package.json
│   └── vite.config.ts
├── server/                # Express backend
│   ├── src/
│   │   ├── routes/
│   │   │   └── claude.ts
│   │   ├── controllers/
│   │   │   └── claudeController.ts
│   │   ├── utils/
│   │   │   └── promptBuilder.ts
│   │   └── app.ts
│   ├── package.json
│   └── .env
```

### Client (Vue) File/Component Details

- **src/main.js (or main.ts)**

  - Entry point. Mounts the Vue app, sets up router and store.

- **src/App.vue**

  - Root component. Layout shell for the app. Includes header and main content area.

- **src/views/Home.vue**

  - Main page view. Hosts upload, diagram, and file list components.

- **src/components/FileUpload.vue**

  - Component for file selection (drag-and-drop and file picker).
  - Props: none. Emits: `files-selected`.
  - Methods: `handleFiles(files)`, `onDrop(event)`, `onFileInputChange(event)`.

- **src/components/FileList.vue**

  - Shows list of selected files (name, size).
  - Props: `files`. Emits: `remove-file(index)`.
  - Methods: `removeFile(index)`.

- **src/components/DiagramViewer.vue**

  - Renders Mermaid diagram from string.
  - Props: `diagramCode`. Uses Mermaid.js or vue-mermaid-string.
  - Methods: `renderMermaid()`, error handling for invalid diagrams.

- **src/components/ErrorAlert.vue**

  - Displays error messages.
  - Props: `message`.

- **src/api/claude.js (or claude.ts)**

  - API client for backend communication.
  - Functions:
    - `generateDiagram(files: File[]): Promise<{ diagram: string, raw: string }>`
      - Handles packaging files, sending POST request to backend, and parsing response/errors.

- **src/store/** (optional)
  - Pinia/Vuex store for global state (uploaded files, diagram code, loading/error state).

### Server (Express) File Details

- **src/app.js (or app.ts)**

  - Main Express app entry.
  - Sets up middleware, routes, error handling.
  - Functions:
    - `startServer()`

- **src/routes/claude.js (or claude.ts)**

  - Express router for `/api/claude` endpoint.
  - Functions:
    - `router.post('/', claudeController.generateDiagram)`

- **src/controllers/claudeController.js (or claudeController.ts)**

  - Controller logic for handling diagram generation requests.
  - Functions:
    - `generateDiagram(req, res)`
      - Receives files/prompt from frontend, builds prompt, calls Claude API, returns Mermaid code.

- **src/utils/promptBuilder.js (or promptBuilder.ts)**

  - Helper for constructing Claude prompt from Java file contents.
  - Functions:
    - `buildPrompt(files: Array<{name: string, content: string}>): string`

- **.env**
  - Stores secrets (Claude API key, endpoint, etc.)

---

## Testing Strategy (Unit & End-to-End)

### Frontend (Vue + TypeScript)

- **Unit Tests**
  - Framework: `vitest` (preferred for Vite projects) or `jest`
  - Location: `/client/tests/unit/`
  - Naming: `*.spec.ts` or `*.test.ts`
  - Coverage: Vue components, composables, utility functions
  - Tools: `@testing-library/vue` for component testing, Vitest/Jest mocks
- **End-to-End (E2E) Tests**
  - Framework: `cypress` or `playwright`
  - Location: `/client/tests/e2e/`
  - Coverage: Full user flows (file upload, diagram generation, error handling)
  - Scripts: `npm run test:e2e`

### Backend (Express + TypeScript)

- **Unit Tests**
  - Framework: `jest` (with `ts-jest`) or `vitest`
  - Location: `/server/tests/unit/`
  - Naming: `*.spec.ts` or `*.test.ts`
  - Coverage: Utility functions, prompt builder, controller logic
- **Integration/API Tests**
  - Framework: `supertest` (with `jest`)
  - Location: `/server/tests/integration/`
  - Coverage: API endpoints, error handling, request/response validation
  - Scripts: `npm run test:integration`

### Example Test Scripts (in package.json)

- `test:unit`: Runs unit tests (Vitest or Jest)
- `test:e2e`: Runs end-to-end tests (Cypress or Playwright)
- `test:integration`: Runs backend API/integration tests
- `test`: Runs all tests
- `coverage`: Generates coverage reports

---

## Phase 1: MVP Implementation (Vue + Express)

### 1. Claude LLM API Integration (Express Backend)

- Research and obtain API access credentials (key, endpoint, usage limits)
- Implement Express.js backend route to proxy requests to Claude API (manage API key securely, avoid CORS issues)
- Define API endpoint for frontend to send Java files and receive Mermaid output
- Implement error handling for network, authentication, and API-level errors in Express
- Store API key in environment variable (dotenv)

### 2. File Upload and Handling (Vue Frontend)

- Design Vue component for file upload (drag-and-drop and file picker)
- Allow multiple file selection (restrict to .java extension)
- Use FileReader API to read file contents as text in browser
- Store uploaded files in Vue component state (Composition API or Vuex if needed)
- Display list of selected files with names and sizes
- Provide option to remove a file from the selection before sending

### 3. Prompt Construction & Sending (Vue <-> Express)

- Combine contents of all selected Java files into a single prompt string in frontend
- Add prompt instructions/context for Claude (e.g., "Generate a Mermaid diagram for the following Java code:")
- Send POST request from Vue to Express backend with prompt and file contents
- Show loading state in frontend while awaiting response
- Handle and display API errors (invalid file, rate limit, etc.) in frontend

### 4. Rendering Mermaid Diagrams (Vue Frontend)

- Integrate Mermaid.js (or vue-mermaid-string) for client-side rendering
- Parse and render Mermaid diagram from Express/Claude response
- Display the diagram in a dedicated UI section
- Show raw Mermaid code in a code block (with copy-to-clipboard option)
- Handle and display Mermaid rendering errors (invalid syntax, etc.)

### 5. Basic UI/UX (Vue Frontend)

- Design clean, minimal layout (header, upload area, diagram area, code area)
- Add clear step-by-step instructions for users
- Show progress/loading indicators for file upload and API calls
- Display error messages and recovery options (e.g., retry, clear files)
- Ensure responsive design for desktop and mobile
- Add basic accessibility (labels, focus, keyboard navigation)

### 6. Project Setup & Tooling

- Initialize monorepo or structured folders: `/client` (Vue), `/server` (Express)
- Set up code formatting (Prettier), linting (ESLint), and type checking (TypeScript for both front and back)
- Add README instructions for setup and running locally (npm scripts for both client and server)
- Version control with sensible .gitignore (Node, Vue, env, logs)

### 7. Testing (MVP level)

- Manual test plan for all user flows (upload, generate, errors)
- (Optional) Add basic automated tests: Jest/Vitest for Vue, Supertest for Express

---

## Planned Dependencies for package.json

### Client (Vue)

- `vue` (core framework)
- `@vue/cli` or `vite` (project scaffolding/build tool)
- `vue-router` (routing, if needed)
- `pinia` or `vuex` (state management, if needed)
- `axios` or `fetch` (HTTP client)
- `mermaid` or `vue-mermaid-string` (diagram rendering)
- `@vueuse/core` (composables, optional)
- `prettier`, `eslint`, `eslint-plugin-vue`, `@typescript-eslint/eslint-plugin` (linting/formatting)
- `typescript` (if using TypeScript)
- `jest` or `vitest` (testing)
- `@testing-library/vue` (component testing)

### Server (Express)

- `express` (core framework)
- `cors` (CORS middleware)
- `dotenv` (env variable management)
- `axios` or `node-fetch` (HTTP client for Claude API)
- `body-parser` (parsing JSON requests)
- `nodemon` (dev server auto-reload)
- `prettier`, `eslint`, `@typescript-eslint/eslint-plugin` (linting/formatting)
- `typescript` (if using TypeScript)
- `jest` or `mocha`/`chai`/`supertest` (testing)

### Dev Tools (Root or Both)

- `concurrently` (run client and server together in dev mode)
- `cross-env` (set env vars in npm scripts)

---

Add or adjust dependencies as needed based on feature growth. Consider splitting `package.json` into `/client/package.json` and `/server/package.json` for clarity and independent installs/scripts.

## Phase 2: Polishing & User Experience

- Improve error handling and user feedback
- Add loading/progress indicators for API calls
- Refine UI for clarity and usability
- Add code comments and clean up codebase
- Write basic usage documentation

---

## Phase 3: Stretch/Future Features

- Add file size warnings or upload limits
- Allow users to preview file contents before sending
- Support other LLMs or diagram formats (e.g., PlantUML)
- Add basic prompt customization options for users
- Support additional file types or languages if needed

---

## Next Steps

- Review this plan and adjust as needed
- Break down each phase into GitHub issues or TODOs for tracking progress
- Begin implementation with Phase 1: MVP
