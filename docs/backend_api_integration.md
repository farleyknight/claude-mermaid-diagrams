# Backend API & Integration Subproject

## Purpose

All details for the Express + TypeScript backend, including API routing, controllers, utilities, and environment configuration.

## Main Files

- `server/src/app.ts`
- `server/src/routes/claude.ts`
- `server/src/controllers/claudeController.ts`
- `server/src/utils/promptBuilder.ts`
- `server/.env`
- `server/package.json`

## Route

- POST `/api/claude`
  - Expects: `multipart/form-data` with files (or JSON with base64 file content)
  - Controller: `claudeController.generateDiagram`

## Controller (`claudeController.ts`)

- `export async function generateDiagram(req: Request, res: Response): Promise<void>`
  - Validates input files
  - Uses `promptBuilder` to create prompt
  - Calls Claude API (using `axios`)
  - Handles errors, returns `{ diagram: string, raw: string }`

## Prompt Builder (`promptBuilder.ts`)

- `export function buildPrompt(files: Array<{name: string, content: string}>): string`
  - Concatenates file contents, formats prompt for LLM

## Environment

- `.env` keys: `CLAUDE_API_KEY`, `CLAUDE_API_URL`
- Uses `dotenv` to load env vars

## Error Handling

- 400 for invalid input, 500 for internal errors, 502 for upstream API errors
