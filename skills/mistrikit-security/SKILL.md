---
name: mistrikit-security
description: Design or defensively review code that handles identity, permissions, user input, sensitive data, files, payments, or networks.
---

# Mistrikit Security

Use this as a defensive engineering baseline, not a certification. Never call software secure merely because a checklist or scanner passed.

## Scope and trust boundaries

Before changing or reviewing code, identify the assets, actors, entry points, trust boundaries, and sensitive actions. Trace untrusted data to the operation that uses it. Stay within systems and tests the user is authorized to assess; do not probe live third-party targets.

## Identity and authorization

- Enforce authorization on the server for every protected object and action. Deny by default and check ownership on each object lookup; client roles and hidden URLs are not controls.
- Use the framework's current password hashing and session guidance. Protect session cookies with appropriate `HttpOnly`, `Secure`, and `SameSite` settings; rotate or invalidate sessions at privilege changes.
- Rate-limit authentication, recovery, OTP, and costly actions. Require stronger checks for sensitive administrative operations.

## Input, output, and state

- Validate type, size, structure, and allowed values at the server boundary. Use parameterized queries or safe data APIs.
- Encode output for its context. Avoid raw HTML insertion, shell interpolation, `eval`, and unsafe deserialization.
- For cookie-authenticated changes, use the framework's CSRF protections. Keep CORS origins narrow; CORS is not authentication.
- For uploads, allowlist formats, inspect actual content, enforce size limits, generate safe names, and store outside executable locations.
- For server-side URL fetching, defend against SSRF, including redirects, DNS resolution, private and metadata addresses, and scheme confusion.
- Consider race conditions, replay, and idempotency around money, permissions, inventory, and callbacks. Calculate prices and access decisions on the server.

## Secrets, privacy, and supply chain

- Never place secrets in source, logs, client bundles, examples, or test output. Use the project's approved secret manager or environment configuration.
- Collect and retain only necessary data. Return safe errors without stack traces or sensitive identifiers.
- Review dependency provenance, lifecycle scripts, licenses, and advisories using the project's ecosystem tools. Do not add a package merely to avoid a small, safe implementation.

## Verify and report

- Prefer focused tests for the trust boundary and relevant negative cases. Use safe local fixtures; do not use real accounts, secrets, or production data.
- Report each finding with affected file/location, concrete impact, a plausible scenario, and a practical fix. Separate confirmed findings from hypotheses.
- State the scope, commands, and important areas not checked. Never claim certification or complete security.

Related: `mistrikit-testing`, `mistrikit-backend`, `mistrikit-database`, `mistrikit-dependencies`.
