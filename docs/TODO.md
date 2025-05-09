# Project TODO

## ✅ Recently Completed
- [x] Backend API: file upload, Claude integration, error handling
- [x] Frontend: FileUpload, FileList, DiagramViewer, ErrorAlert components
- [x] User instructions field (frontend/backend)
- [x] Copy and Download diagram features with feedback
- [x] Linting and TypeScript compliance (backend)
- [x] Documentation split into multiple files in `docs/` and minimal README linking to them

## 🟡 In Progress / Next Steps
- [ ] Write Playwright E2E tests for user flows (file upload, diagram generation, error handling, diagram display, copy/download actions)
    - Cover all major user journeys and edge cases for a robust UI
- [ ] Add accessibility improvements (ARIA, keyboard navigation)
- [ ] Polish mobile/responsive UI
- [ ] Finalize deployment (Netlify/Vercel for frontend, Render/Heroku/etc for backend)
- [ ] Update and expand usage examples in documentation

## 📝 Notes
- See `docs/` for detailed documentation on setup, usage, development, and deployment.
- Manual QA and bug fixes ongoing as features are tested.


---

## 1. Package.json Management (from package_json_management.md)

- [x] Create root-level `package.json` with monorepo/workspace configuration and shared scripts/devDependencies  
       _Status: code complete_  
       _Source: package_json_management.md_
- [x] Create `client/package.json` with all frontend dependencies and scripts  
       _Status: code complete_  
       _Source: package_json_management.md_
- [x] Create `server/package.json` with all backend dependencies and scripts  
       _Status: code complete_  
       _Source: package_json_management.md_
- [x] Add `private: true` to root and sub-packages to prevent accidental publishing  
       _Status: code complete_  
       _Source: package_json_management.md_
- [x] Set up `engines` field for Node version compatibility  
       _Status: code complete_  
       _Source: package_json_management.md_
- [x] Document all scripts and workspace structure in the root README  
       _Status: code complete_  
       _Source: package_json_management.md_

---

## 2. DevOps & Project Tooling (from devops_project_tooling.md)

- [x] Set up version control (git) and create `.gitignore` files for all relevant technologies  
       _Status: code complete_  
       _Source: devops_project_tooling.md_
- [x] Add root-level `LICENSE`, `CONTRIBUTING.md`, `CODE_OF_CONDUCT.md`, `CHANGELOG.md`  
       _Status: code complete_  
       _Source: devops_project_tooling.md_
- [x] Set up npm/yarn/pnpm workspaces for monorepo management  
       _Status: code complete_  
       _Source: devops_project_tooling.md_
- [x] Add `.editorconfig` and shared VSCode settings  
       _Status: pending_  
       _Source: devops_project_tooling.md_
- [x] Set up Husky pre-commit hooks for linting, formatting, and tests  
       _Status: code complete (2025-05-08)_  
       _Source: devops_project_tooling.md_
- [x] Configure commit linting (commitizen, commitlint)  
       _Status: code complete (2025-05-08)_  
       _Source: devops_project_tooling.md_
- [x] Add example `.env.example` files for both client and server  
       _Status: code complete (2025-05-08)_  
       _Source: devops_project_tooling.md_
- [x] Set up CI/CD (GitHub Actions workflow for lint, build, test, E2E)  
       _Status: code complete (2025-05-08)_  
       _Source: devops_project_tooling.md_
- [x] Add Dependabot for dependency updates  
       _Status: code complete (2025-05-08)_  
       _Source: devops_project_tooling.md_
- [x] Add project badges to README  
       _Status: code complete (2025-05-08)_  
       _Source: devops_project_tooling.md_
- [x] Add initial issue and PR templates in `.github/`  
       _Status: code complete (2025-05-08)_  
       _Source: devops_project_tooling.md_
- [ ] Create `docs/` directory for extended documentation  
       _Status: code complete_  
       _Source: devops_project_tooling.md_

---

## 3. Backend API & Integration (from backend_api_integration.md)

- [x] Scaffold backend directory and TypeScript config  
       _Status: code complete (2025-05-08)_  
       _Source: backend_api_integration.md_
- [x] Install backend dependencies: express, cors, dotenv, axios, body-parser, jest, supertest, ts-node-dev, @types/*  
       _Status: code complete (2025-05-09)_  
       _Source: backend_api_integration.md_
- [x] Set up Express server in `server/src/app.ts` (middleware, error handling, listen)  
       _Status: code complete (2025-05-09)_  
       _Source: backend_api_integration.md_
- [x] Create Claude API route in `server/src/routes/claude.ts`  
       _Status: code complete (2025-05-09)_  
       _Source: backend_api_integration.md_
- [x] Implement Claude controller in `server/src/controllers/claudeController.ts`  
       _Status: code complete (2025-05-09)_  
       _Source: backend_api_integration.md_
- [x] Write prompt builder utility in `server/src/utils/promptBuilder.ts`  
       _Status: code complete (2025-05-09)_  
       _Source: backend_api_integration.md_
- [x] Load Claude API key and endpoint from `.env` using dotenv  
       _Status: code complete (2025-05-09)_  
       _Source: backend_api_integration.md_
- [ ] Implement error handling for network, authentication, and API errors  
       _Status: pending_  
       _Source: backend_api_integration.md_
- [x] Write Jest unit tests for utilities and controller logic (`server/tests/unit/`)  
       _Status: code complete (2025-05-09)_  
       _Source: backend_api_integration.md_
- [x] Write Jest + Supertest integration tests for API endpoint (`server/tests/integration/`)  
       _Status: code complete (2025-05-09)_  
       _Source: backend_api_integration.md_
- [ ] Add npm scripts for `dev`, `build`, `start`, `test`, and `test:integration`  
       _Status: pending_  
       _Source: backend_api_integration.md_

---

## 4. Frontend UI/UX (from frontend_ui_ux.md)

- [ ] Scaffold frontend directory and TypeScript config  
       _Status: pending_  
       _Source: frontend_ui_ux.md_
- [ ] Install frontend dependencies: vue, pinia, axios, mermaid/vue-mermaid-string, jest, @testing-library/vue, playwright, @types/\*  
       _Status: pending_  
       _Source: frontend_ui_ux.md_
- [ ] Set up main entry (`client/src/main.ts`) and root component (`client/src/App.vue`)  
       _Status: pending_  
       _Source: frontend_ui_ux.md_
- [ ] Create Home view (`client/src/views/Home.vue`)  
       _Status: pending_  
       _Source: frontend_ui_ux.md_
- [ ] Implement FileUpload component (`client/src/components/FileUpload.vue`)  
       _Status: pending_  
       _Source: frontend_ui_ux.md_
- [ ] Implement FileList component (`client/src/components/FileList.vue`)  
       _Status: pending_  
       _Source: frontend_ui_ux.md_
- [ ] Implement DiagramViewer component (`client/src/components/DiagramViewer.vue`)  
       _Status: pending_  
       _Source: frontend_ui_ux.md_
- [ ] Implement ErrorAlert component (`client/src/components/ErrorAlert.vue`)  
       _Status: pending_  
       _Source: frontend_ui_ux.md_
- [ ] Create API client for backend communication (`client/src/api/claude.ts`)  
       _Status: pending_  
       _Source: frontend_ui_ux.md_
- [ ] Set up Pinia store for state management (if needed)  
       _Status: pending_  
       _Source: frontend_ui_ux.md_
- [ ] Add styling and responsive layout  
       _Status: pending_  
       _Source: frontend_ui_ux.md_
- [ ] Write Jest unit tests for components and API client (`client/tests/unit/`)  
       _Status: pending_  
       _Source: frontend_ui_ux.md_
- [ ] Add npm scripts for `dev`, `build`, `test`, and `test:e2e`  
       _Status: pending_  
       _Source: frontend_ui_ux.md_

---

## 5. Diagram Rendering Engine (from diagram_rendering_engine.md)

- [ ] Integrate Mermaid or vue-mermaid-string in `DiagramViewer.vue`  
       _Status: pending_  
       _Source: diagram_rendering_engine.md_
- [ ] Implement `renderMermaid()` method  
       _Status: pending_  
       _Source: diagram_rendering_engine.md_
- [ ] Handle syntax errors and fallback rendering  
       _Status: pending_  
       _Source: diagram_rendering_engine.md_
- [ ] Configure Mermaid theme and diagram container  
       _Status: pending_  
       _Source: diagram_rendering_engine.md_
- [ ] Write Jest unit tests for rendering logic  
       _Status: pending_  
       _Source: diagram_rendering_engine.md_

---

## 6. Integration & User Flows (from TODO_in_order.md)

- [ ] Connect frontend file upload to backend API  
       _Status: pending_  
       _Source: TODO_in_order.md_
- [ ] Implement prompt construction in frontend before sending to backend  
       _Status: pending_  
       _Source: TODO_in_order.md_
- [ ] Handle loading and error states in UI (spinners, error alerts, retry)  
       _Status: pending_  
       _Source: TODO_in_order.md_
- [ ] Render Mermaid diagram and show raw code in UI  
       _Status: pending_  
       _Source: TODO_in_order.md_
- [ ] Provide option to remove files before sending (update state, UI)  
       _Status: pending_  
       _Source: TODO_in_order.md_

---

## 7. Testing & Quality Assurance (from testing_quality_assurance.md)

- [ ] Set up Playwright config and scripts in `/client`  
       _Status: pending_  
       _Source: testing_quality_assurance.md_
- [ ] Write E2E tests for user flows: upload, generate diagram, error handling, diagram display in `client/tests/e2e/`  
       _Status: pending_  
       _Source: testing_quality_assurance.md_
- [ ] Add E2E tests to CI pipeline  
       _Status: pending_  
       _Source: testing_quality_assurance.md_
- [ ] Generate and review code/test coverage reports for both frontend and backend  
       _Status: pending_  
       _Source: testing_quality_assurance.md_
- [ ] Add coverage badge to README  
       _Status: pending_  
       _Source: testing_quality_assurance.md_

---

## 8. Final Polish

- [ ] Ensure accessibility: add ARIA labels, keyboard navigation, focus management  
       _Status: pending_
- [ ] Complete and update documentation (README, code comments, usage examples, architecture docs)  
       _Status: pending_
- [ ] Perform manual QA and fix any outstanding bugs  
       _Status: pending_
- [ ] Prepare for deployment if desired  
       _Status: pending_

## 2. Backend (Express + TypeScript)

- [ ] Install backend dependencies: express, cors, dotenv, axios/node-fetch, body-parser, typescript, jest, supertest, ts-node-dev, @types/\*
- [ ] Scaffold Express server in `server/src/app.ts` (setup middleware, error handling, listen on port)
- [ ] Create Claude API route in `server/src/routes/claude.ts` (define POST endpoint)
- [ ] Implement Claude controller in `server/src/controllers/claudeController.ts` (handle request, validate input, call Claude API, send response)
- [ ] Write prompt builder utility in `server/src/utils/promptBuilder.ts` (combine file contents, format prompt)
- [ ] Load Claude API key and endpoint from `.env` using dotenv
- [ ] Implement error handling for network, authentication, and API errors (with clear error messages)
- [ ] Write Jest unit tests for utilities and controller logic in `server/tests/unit/`
- [ ] Write Jest + Supertest integration tests for API endpoint in `server/tests/integration/`
- [ ] Add npm scripts for `dev`, `build`, `start`, `test`, and `test:integration`

## 3. Frontend (Vue + TypeScript)

- [ ] Scaffold Vue 3 project with TypeScript using Vite
- [ ] Install frontend dependencies: vue, pinia, axios, mermaid/vue-mermaid-string, jest, @testing-library/vue, playwright, @types/\*
- [ ] Set up main entry (`client/src/main.ts`) and root component (`client/src/App.vue`)
- [ ] Create Home view (`client/src/views/Home.vue`) to host all main UI components
- [ ] Implement FileUpload component (`client/src/components/FileUpload.vue`): drag-and-drop, file picker, restrict to `.java`, emits `files-selected`
- [ ] Implement FileList component (`client/src/components/FileList.vue`): shows file names/sizes, allows removal
- [ ] Implement DiagramViewer component (`client/src/components/DiagramViewer.vue`): renders Mermaid diagram, shows raw code, handles errors
- [ ] Implement ErrorAlert component (`client/src/components/ErrorAlert.vue`): displays error messages
- [ ] Create API client for backend communication (`client/src/api/claude.ts`): handles file upload, receives Mermaid code
- [ ] Set up Pinia store for global state (uploaded files, diagram code, loading/error state) if needed
- [ ] Add basic styling and responsive layout
- [ ] Write Jest unit tests for components and API client in `client/tests/unit/`
- [ ] Add npm scripts for `dev`, `build`, `test`, and `test:e2e`

## 4. Integration & User Flows

- [ ] Connect frontend file upload to backend API (wire up API client)
- [ ] Implement prompt construction in frontend before sending to backend
- [ ] Handle loading and error states in UI (spinners, error alerts, retry)
- [ ] Render Mermaid diagram and show raw code in UI
- [ ] Provide option to remove files before sending (update state, UI)

## 5. End-to-End Testing (Playwright)

- [ ] Set up Playwright config and scripts in `/client`
- [ ] Write E2E tests for user flows: upload, generate diagram, error handling, diagram display in `client/tests/e2e/`
- [ ] Add E2E tests to CI pipeline (if applicable)

## 6. Final Polish

- [ ] Ensure accessibility: add ARIA labels, keyboard navigation, focus management
- [ ] Complete and update documentation (README, code comments, usage examples)
- [ ] Perform manual QA and fix any outstanding bugs
- [ ] Generate and review code/test coverage reports for both frontend and backend
- [ ] Prepare for deployment if desired
