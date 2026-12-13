---
name: mistrikit-backend
description: Design APIs, database schemas, migrations, and background jobs that are correct and maintainable. Use for server endpoints, data models, queries, or integrations.
---

# Mistrikit Backend

- Follow the existing framework, layering, and error format.
- Keep HTTP handling, business rules, and data access separate, without layers that only pass calls through.
- Validate requests at the boundary. Return correct status codes and safe messages.
- Put integrity in the database: keys, foreign keys, unique and check constraints.
- Use transactions for multi-step writes; guard stock, balances, and counters against races.
- Paginate lists, index real query patterns, and avoid N+1 queries.
- Store money as integers in the smallest unit or as decimals, and time in UTC.
- Set timeouts on outbound calls. Make webhooks and retries idempotent.
- Migrations must be reviewable and reversible where possible. Back up and ask before destructive ones.
- Log useful events without passwords, tokens, or personal data.

Related: `mistrikit-security`, `mistrikit-testing`.
