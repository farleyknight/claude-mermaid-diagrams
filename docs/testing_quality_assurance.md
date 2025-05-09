# Testing & Quality Assurance Subproject

## Purpose

All details for unit, integration, and E2E testing, including tools, scripts, and coverage.

## Unit Testing

- Frontend: Jest + @testing-library/vue
  - Test files in `client/tests/unit/`
  - Coverage: Components, API client, store
- Backend: Jest + ts-jest
  - Test files in `server/tests/unit/`
  - Coverage: Controllers, utilities

## Integration Testing

- Backend: Supertest + Jest
  - Test files in `server/tests/integration/`
  - Tests API endpoints, error handling

## End-to-End (E2E) Testing

- Tool: Playwright
- Test files in `client/tests/e2e/`
- Tests: File upload, diagram generation, error cases, UI flows

## Coverage

- Use Jest coverage reports
- Add badge to README

## Scripts

- `npm run test:unit`
- `npm run test:integration`
- `npm run test:e2e`
- `npm run coverage`
