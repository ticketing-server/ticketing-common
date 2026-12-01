# Copilot Instructions

## Project Overview

`@ticketing-server/common` is an ESM-only TypeScript library shared by the Ticketing Platform's Express 5 microservices and published to GitHub Packages. Its runtime dependencies are `jose` and Zod; Express and `@types/express` are peer dependencies.

The public package API is assembled through `src/index.ts`, which re-exports the `errors`, `middlewares`, and `auth` module barrels. Add new public exports to the appropriate module `index.ts` and to the package entry point, or downstream services will not be able to import them. `npm run build` compiles `src/` to `dist/` and emits JavaScript and declaration files.

- **Errors:** Application errors extend `CustomError` and provide an HTTP `statusCode` and `serializeErrors(): SerializedError[]`. Keep the shared `{ errors: [...] }` response shape stable for downstream services.
- **Middleware:** `errorHandler` serializes `CustomError` instances and logs unexpected errors before returning a 500 with the same response shape. `validateRequest(schema)` asynchronously validates `req.body`, maps Zod issues to serialized errors (dot-joined paths become `field`), and replaces the body with parsed data on success.
- **Authentication:** `JwtService` signs and verifies HS256 tokens with issuer and audience checks, a one-hour expiry, and a secret of at least 32 bytes. The JWT `sub` claim maps to `UserPayload.id`; verified payload fields are validated with Zod.

## Commands

Use Node.js `>=24.21.0 <25` (version pinned in `.nvmrc`) and install dependencies with `npm ci`.

| Command                                                      | Purpose                                                                                    |
| ------------------------------------------------------------ | ------------------------------------------------------------------------------------------ |
| `npm test`                                                   | Run the full Vitest suite once.                                                            |
| `npx vitest run tests/unit/errors/bad-request-error.test.ts` | Run one test file.                                                                         |
| `npx vitest run -t "nombre del test"`                        | Run tests matching a name.                                                                 |
| `npm run test:watch`                                         | Run Vitest in watch mode.                                                                  |
| `npm run test:coverage`                                      | Run tests with V8 coverage thresholds: 85% statements, functions, and lines; 80% branches. |
| `npm run typecheck`                                          | Type-check source, tests, and TypeScript config files.                                     |
| `npm run lint`                                               | Run ESLint with warnings treated as errors.                                                |
| `npm run format:check`                                       | Check Prettier formatting.                                                                 |
| `npm run check`                                              | Run typecheck, lint, formatting check, and tests.                                          |
| `npm run build`                                              | Clean `dist/` and compile the package.                                                     |
| `npm run validate`                                           | Run all checks and build the package.                                                      |

## Code and Test Conventions

- Use relative `.js` import extensions for NodeNext ESM, including imports that resolve to `.ts` source files.
- Use separate `import type` statements for type-only imports.
- TypeScript is strict, including `noUncheckedIndexedAccess` and `exactOptionalPropertyTypes`; conditionally spread optional properties rather than assigning `undefined`.
- Follow Prettier: two spaces, LF, single quotes, no semicolons, trailing commas, and a 100-character print width. ESLint requires unused parameters to use a leading underscore and disallows `any`, non-null assertions, and floating promises.
- Tests use `*.test.ts` under `tests/unit/` for isolated behavior and `tests/integration/` for Express middleware integration. Middleware tests use Express and Supertest; coverage excludes barrel `index.ts` files.
- Keep code comments, JSDoc, error messages, and test descriptions in Spanish, consistent with the existing codebase.
