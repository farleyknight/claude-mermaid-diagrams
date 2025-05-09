# Package.json Management Subproject

## Purpose

Centralize and standardize dependency, script, and metadata management for the monorepo, client, and server.

## Main Files

- `package.json` (root)
- `client/package.json`
- `server/package.json`

## Details

### Root `package.json`

- Contains monorepo/workspace configuration (`workspaces` field for npm/yarn/pnpm)
- Scripts for bootstrapping, linting, formatting, and running tests across all packages
- Shared devDependencies (e.g., prettier, eslint, husky, commitlint, lerna/turbo if used)
- Metadata: project name, license, repository, author, engines, etc.

### Client `package.json`

- All frontend dependencies (vue, pinia, axios, mermaid, jest, playwright, etc.)
- Scripts: `dev`, `build`, `test`, `test:e2e`, `lint`, `format`
- Browserslist configuration

### Server `package.json`

- All backend dependencies (express, cors, dotenv, axios, body-parser, jest, supertest, ts-node-dev, etc.)
- Scripts: `dev`, `build`, `start`, `test`, `test:integration`, `lint`, `format`

### Best Practices

- Keep dependencies up to date (use Dependabot or similar)
- Use consistent versions for shared dependencies
- Document all scripts in the README
- Use `engines` field to specify Node version compatibility
- Use `private: true` in root to avoid accidental publishing
