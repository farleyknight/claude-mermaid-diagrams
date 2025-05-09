[![CI](https://github.com/farleyknight/claude-mermaid-diagrams/actions/workflows/ci.yml/badge.svg)](https://github.com/farleyknight/claude-mermaid-diagrams/actions/workflows/ci.yml)
[![Dependencies](https://img.shields.io/librariesio/release/npm/claude-mermaid-diagrams)](https://libraries.io/npm/claude-mermaid-diagrams)
[![License](https://img.shields.io/github/license/farleyknight/claude-mermaid-diagrams)](LICENSE)

# Next Project: Claude-Powered Mermaid Diagram Generator

## Overview

This project is a simple web application that leverages the Claude LLM to generate Mermaid diagrams from Java source files. The app allows users to select Java files to include in the context for the LLM, which then produces a Mermaid diagram based on the provided code. There is no preprocessing or analysis of the Java files—they are included in their entirety, regardless of size.

## Components

1. **Claude LLM Integration**

   - The app sends prompts and Java source file contents directly to the Claude LLM API.
   - Claude returns a Mermaid diagram (in text format) based on the provided context.

2. **Mermaid Diagram Output**

   - The response from Claude is rendered as a live Mermaid diagram in the web interface.

3. **Web Interface**

   - Users can upload or select Java files to include in the prompt context.
   - Users can view the generated Mermaid diagram and the raw Mermaid code.
   - Simple, user-friendly UI.

4. **Java File Context**
   - Users can add Java files from their local system.
   - Files are sent as-is to the Claude LLM (no size checks, no parsing, no filtering).

## Goals

- Minimal viable product for rapid prototyping.
- No dependency on VSCode or any editor.
- Focus on end-to-end flow: Java file(s) → Claude → Mermaid diagram → User.

## Stretch Ideas (Future)

- Add file size warnings or limits.
- Allow basic file preview before sending.
- Support other LLMs or diagram formats.
- Add basic prompt customization.

## Why This Approach?

- Fast to build and iterate.
- No complex adapters or abstractions.
- Focused on user value and rapid feedback.

---

This document supersedes previous project directions. All effort should be directed toward this new Claude-powered Mermaid diagram generator web app.

---

## Monorepo Structure

```
claude-mermaid-diagrams/
├── client/    # Vue 3 + TypeScript frontend
├── server/    # Express + TypeScript backend
├── docs/      # Project documentation
├── package.json  # Monorepo root config (workspaces, shared scripts)
```

## Workspace Configuration

- Uses npm workspaces for managing dependencies and scripts across `client` and `server`.
- Each subproject has its own `package.json` for project-specific dependencies and scripts.
- The root `package.json` contains shared devDependencies and scripts.

## Scripts

### Root Scripts (run from project root)

- `npm run bootstrap` — Install all dependencies for root, client, and server
- `npm run lint` — Lint all code (client & server)
- `npm run format` — Format all code with Prettier
- `npm run test` — Run all tests (client & server)
- `npm run test:unit` — Run all unit tests
- `npm run test:e2e` — Run all end-to-end tests

### Client Scripts (run from `client/`)

- `npm run dev` — Start Vite dev server
- `npm run build` — Build frontend
- `npm run preview` — Preview production build
- `npm run lint` — Lint frontend code
- `npm run format` — Format frontend code
- `npm run test` — Run Jest unit tests
- `npm run test:e2e` — Run Playwright E2E tests

### Server Scripts (run from `server/`)

- `npm run dev` — Start backend in watch mode (ts-node-dev)
- `npm run build` — Build backend (TypeScript)
- `npm start` — Run built backend
- `npm run lint` — Lint backend code
- `npm run format` — Format backend code
- `npm run test` — Run Jest tests
- `npm run test:integration` — Run integration tests

## Dependency Management

- Run `npm install` or `npm run bootstrap` at the root to install all dependencies for every workspace.
- Add shared devDependencies to the root `package.json`.
- Add project-specific dependencies in `client/package.json` or `server/package.json` as needed.

---

For more details, see the `docs/` folder.
