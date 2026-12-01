# CLAUDE.md

This file provides guidance to Claude Code (claude.ai/code) when working with code in this repository.

## Project

Shared TypeScript library (`@ticketing-server/common`) consumed by the Ticketing Platform's Express microservices. Published to GitHub Packages (`npm.pkg.github.com`). ESM-only (`"type": "module"`), Node `>=24.21.0 <25` (see `.nvmrc`). `express` / `@types/express` v5 are **peer** dependencies; runtime deps are only `jose` and `zod` (v4).

## Commands

```sh
npm test                    # vitest run (tests/**/*.test.ts)
npx vitest run tests/unit/errors/bad-request-error.test.ts   # single file
npx vitest run -t "nombre del test"                          # single test by name
npm run test:watch
npm run test:coverage       # enforces thresholds: 85% statements/functions/lines, 80% branches
npm run typecheck           # tsc --noEmit (covers src, tests, *.config.ts)
npm run lint                # eslint, --max-warnings=0
npm run format:check        # prettier
npm run check               # typecheck + lint + format:check + test
npm run validate            # check + build
npm run build               # clean dist/ and compile with tsconfig.build.json (src only)
```

## Architecture

Public API is everything re-exported from `src/index.ts`, which aggregates barrel files in `src/errors`, `src/middlewares`, and `src/auth`. New exports must be added to the relevant `index.ts` barrel or they won't ship.

- **Errors (`src/errors`)**: every app error extends abstract `CustomError`, which requires a `statusCode` and `serializeErrors(): SerializedError[]` (`{ message, field? }`). This contract is what makes the error handler generic.
- **Middlewares (`src/middlewares`)**:
  - `errorHandler` — Express error middleware. `CustomError` → `res.status(statusCode).json({ errors: serializeErrors() })`; anything else is logged and returned as 500 with the same `{ errors: [...] }` shape. All services rely on this uniform response shape.
  - `validateRequest(schema)` — validates `req.body` with a Zod schema, maps Zod issues to `SerializedError` (path joined with `.` as `field`), passes `RequestValidationError` to `next`, and replaces `req.body` with parsed data on success.
- **Auth (`src/auth`)**: `JwtService` signs/verifies HS256 tokens with `jose` (secret must be ≥32 bytes, 1h expiry, issuer/audience enforced). The user id is stored in the `sub` claim and mapped back to `UserPayload.id`; the payload is re-validated with Zod on verify.

## Conventions

- Relative imports must use the `.js` extension (NodeNext resolution), e.g. `'./custom-error.js'`.
- `verbatimModuleSyntax` + ESLint `consistent-type-imports`: use `import type` for type-only imports (separate statements).
- Strict TS extras are on: `noUncheckedIndexedAccess`, `exactOptionalPropertyTypes` (don't assign `undefined` to optional props — spread conditionally, as in `validate-request.ts`).
- Prettier: no semicolons, single quotes, trailing commas, width 100. Unused args prefixed with `_`.
- Code comments/JSDoc, error messages, and test descriptions are written in Spanish.
- Tests live in `tests/` (not next to sources): `tests/unit/**` for classes, `tests/integration/**` for middleware exercised via `express` + `supertest`. Tests import from `../../src/index.js` and follow Arrange/Act/Assert comments.
