---
name: mistrikit-database
description: Design, change, or review database schemas, queries, indexes, data access, and migrations.
---

# Mistrikit Database

Preserve data integrity and compatibility. Use the database engine and migration framework already present; do not assume SQL dialect, isolation level, or production topology.

## Discover the data model

- Read schema definitions, migrations, query/data-access code, fixtures, and repository instructions.
- Identify the database/version, existing constraints, transaction semantics, table size, important query patterns, and deployment order.
- Clarify retention, privacy, and consistency requirements before changing stored data.

## Design and query

- Enforce invariants with appropriate primary/foreign keys, unique constraints, checks, and nullability.
- Parameterize values. Select only required columns, paginate unbounded results, and prevent N+1 access.
- Add indexes for measured or well-understood query patterns; account for write cost and index size.
- Use transactions for coupled writes. Consider isolation, concurrent updates, deadlocks, retries, and idempotency.
- Represent money and timestamps according to the product's precision, timezone, and serialization requirements.
- Avoid storing secrets or unnecessary personal data. Apply the project's retention and deletion rules.

## Migrations and backfills

1. Identify affected data, schema consumers, and compatibility with old and new application versions.
2. Prefer staged changes that allow safe deploy ordering, such as add/backfill/switch/remove.
3. Estimate locks, table scans, batch size, duration, and rollback options for large data changes.
4. Make migrations reviewable and reversible where practical. Do not assume a rollback restores deleted or transformed data.
5. Never run a destructive, production, or irreversible migration without explicit user approval and a recovery plan.

## Verify

Test constraints, representative queries, migration forward/backward behavior, and failure handling using a local or isolated test database. Do not connect to production. Report which engine/version and migration paths were actually tested.

Related: `mistrikit-backend`, `mistrikit-security`, `mistrikit-testing`.
