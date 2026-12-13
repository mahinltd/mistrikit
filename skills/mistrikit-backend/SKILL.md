---
name: mistrikit-backend
description: Design, implement, or review server-side APIs, data models, queries, and background jobs. Use for backend behavior or service integrations.
---

# Mistrikit Backend

Keep server behavior correct under invalid input, failures, retries, and concurrent requests. Follow the repository's framework and layering rather than imposing a new architecture.

## Discover

- Locate the route/handler, business logic, persistence layer, schema, tests, and project-specific instructions.
- Identify the API contract, authentication and authorization model, database engine, transaction behavior, and error conventions.
- Check existing validation, logging, migration, and test helpers before adding new ones.

## Build or change a backend feature

1. Validate request shape, size, and allowed values at the trust boundary. Treat client-supplied identity, roles, prices, and permissions as untrusted.
2. Keep transport handling, business rules, and persistence responsibilities clear. Avoid layers that only forward calls.
3. Enforce invariants in the database where possible: keys, foreign keys, uniqueness, checks, and appropriate nullability.
4. Use parameterized queries or safe ORM APIs. Paginate list endpoints, index measured query patterns, and avoid N+1 access.
5. Use transactions for related writes. Consider concurrent updates, duplicate requests, and idempotency before implementing counters, balances, or webhooks.
6. Set timeouts for outbound calls. Define which errors can be retried, and avoid retrying non-idempotent operations blindly.
7. Return stable status codes and safe, consistent error bodies. Keep internal stack traces and sensitive values out of client responses and logs.

## Data and migrations

- Store money as integer minor units or an appropriate decimal type; do not use binary floating-point for financial arithmetic.
- Store and compare timestamps consistently, normally in UTC, while preserving the product's display-time requirements.
- Make migrations reviewable, compatible with the deployment order, and reversible where practical.
- Assess table size, locks, backfills, and old application versions before a migration. Back up data and obtain explicit approval before running destructive or production migrations.

## Verify

- Test success, validation failure, authorization failure, persistence failure, and relevant concurrency or retry behavior.
- Use the project's test database and fixtures; do not contact production services or use real credentials.
- Check API compatibility and run the repository's relevant tests and checks.

Related: `mistrikit-security`, `mistrikit-database`, `mistrikit-testing`.
