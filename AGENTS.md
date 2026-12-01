# Repository Guidelines

## Project Structure

`@ticketing-server/common` is a shared TypeScript library for the Ticketing Platform's Express 5 microservices. Source lives in `src/`, with shared error classes in `src/errors/`, Express middleware in `src/middlewares/`, and JWT helpers in `src/auth/`. Add public exports through the relevant module's `index.ts` and the package entry point at `src/index.ts`. Preserve the shared `{ errors: [...] }` response shape when changing error handling or request validation.

## Build, Test, and Development

Use Node.js `>=24.21.0 <25` and run `npm ci` to install dependencies from the lockfile.

- `npm run build` cleans `dist/` and emits JavaScript and TypeScript declarations. Use `npm run build:watch` to recompile during development.
- `npm test` runs Vitest once. Use `npm run test:watch` for interactive development.
- `npm run check` runs TypeScript checks, ESLint, Prettier, and tests.
- `npm run validate` runs those checks and builds the package. Run it before opening a pull request.

## Coding Style and Naming

Use two spaces, LF line endings, single quotes, trailing commas, and no semicolons. Prettier uses a 100-column print width. Use ESLint and Prettier to check changes. Follow existing filenames such as `bad-request-error.ts` and `jwt.service.ts`. Use `.js` extensions in relative imports for NodeNext ESM and `import type` for type-only imports. Write comments, error messages, and test descriptions in Spanish.

## Testing

Name test files `*.test.ts`. Put isolated tests under `tests/unit/` and Express middleware tests under `tests/integration/`. Use Supertest to assert HTTP status and response bodies. Run `npm run test:coverage` to enforce V8 thresholds of 85% for statements, functions, and lines, and 80% for branches.

## Commits and Pull Requests

Follow Git history with short, descriptive Spanish commit subjects such as “Añadir pruebas para el middleware de manejo de errores”. In pull requests, summarize the change, link any relevant issue, and report the checks you ran. Call out public API or response-shape changes so downstream services can assess compatibility.
