---
name: mistrikit-security
description: Defensive security rules for code that handles users, input, data, files, payments, secrets, or networks. Use when building or reviewing authentication, APIs, database queries, uploads, or deployment settings.
---

# Mistrikit Security

A defensive baseline, not a certification. Never call software secure because a checklist passed.

## Threat model first

Name the assets, who can reach them, where trust changes, and how each entry point could be abused.

## Access

- Enforce authorization on the server for every protected object and action. Deny by default.
- Check ownership on every record lookup (IDOR). Client role flags and hidden URLs are not protection.
- Hash passwords with Argon2id or the framework's current recommendation.
- Sessions: rotate on login, expire, and set `HttpOnly`, `Secure`, `SameSite` cookies.
- Rate-limit login, reset, OTP, and costly actions. Require stronger checks for admin actions.

## Input and output

- Validate type, size, and shape on the server. Use parameterized queries or a safe ORM.
- Encode output for its context. Avoid raw HTML injection and `eval`.
- Add CSRF protection to cookie-authenticated changes. Keep CORS narrow; it is not authentication.
- Uploads: allowlist types, verify content, limit size, rename, store outside executable paths.
- Server-side URL fetching: block internal and metadata addresses (SSRF).

## Money and state

Calculate prices and permissions on the server. Make payment callbacks verified and idempotent.

## Secrets, data, supply chain

- Secrets live in environment variables or a secret manager, never in code, logs, or client bundles.
- Collect only needed data. Return safe errors without stack traces.
- Commit the lockfile, run the ecosystem's audit tool, and review new dependencies.

## Verify

Run safe, authorized tests only, including "another user tries this". Use OWASP ASVS and the OWASP Top 10
as references. Report what was tested and what was not. Do not produce offensive exploit instructions.
