# Diagram Rendering Engine Subproject

## Purpose

Technical details for the diagram rendering logic, including integration with Mermaid and error handling.

## Frontend

- Uses `mermaid` or `vue-mermaid-string` in `DiagramViewer.vue`
- `renderMermaid()` method:
  - Calls `mermaid.init()` or equivalent
  - Handles syntax errors, displays fallback message if rendering fails

## Backend

- No rendering, only passes Mermaid code as string

## Testing

- Jest unit tests for `DiagramViewer.vue`
- Test for valid/invalid Mermaid code

## Important Values

- Mermaid theme: `default` (configurable)
- Diagram container: `<div id="mermaid-diagram"></div>`
