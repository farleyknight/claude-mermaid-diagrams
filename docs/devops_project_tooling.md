# DevOps & Project Tooling Subproject

## Purpose

All details for automation, CI/CD, linting, formatting, and workspace management.

## CI/CD

- GitHub Actions workflows:
  - Lint, build, and test on PRs
  - Example: `.github/workflows/ci.yml`
- E2E tests in CI (using Playwright)

## Linting & Formatting

- ESLint + Prettier for both client and server
- Husky pre-commit hooks for linting, formatting, and tests

## Versioning & Releases

- Conventional commits, commitlint, and semantic-release (optional)
- `CHANGELOG.md` auto-updated

## Environment Management

- `.env.example` files for both client and server
- dotenv for loading environment variables

## Dependency Management

- Use npm/yarn/pnpm workspaces for monorepo
- Dependabot for automated dependency updates

## Documentation

- Contributing guide, code of conduct, architecture docs in `docs/`
