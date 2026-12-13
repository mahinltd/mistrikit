---
name: mistrikit-devops
description: Configure or review CI, build, deployment, infrastructure, and release automation for a software project.
---

# Mistrikit DevOps

Make delivery repeatable, observable, and recoverable. Follow the repository's current CI provider, hosting platform, and release process instead of introducing a new platform by default.

## Discover

- Read repository instructions, workflow files, build scripts, deployment manifests, and release docs.
- Identify where code runs, how environments differ, what secrets are required, and how the service is monitored and rolled back.
- Treat workflow inputs, pull-request code, artifacts, and external actions as trust boundaries.

## Design safe automation

- Grant CI and deployment jobs only the permissions they need. Do not expose secrets to untrusted pull requests or print them in logs.
- Pin third-party actions or images to reviewed immutable references when supported by the project; keep updates reviewable.
- Keep builds reproducible. Cache only safe derived data, and do not let untrusted cache contents replace trusted release artifacts.
- Separate test, staging, and production credentials and permissions. Never add real secrets to source or example files.
- Make deployments observable with health checks and a documented rollback or recovery path.
- Coordinate schema changes with application deployment; do not run destructive migrations automatically without explicit approval.

## Release boundaries

- Validate version, changelog, package contents, provenance/signing configuration, and release permissions before a release.
- Do not publish packages, create tags/releases, deploy, or modify live infrastructure unless the user explicitly authorizes that exact action.
- Prefer dry-run or validation modes. If the provider cannot safely simulate an action, explain that before proceeding.

## Verify and report

Run the repository's syntax/configuration validation and relevant CI checks. Distinguish local checks from a real provider run. Report permissions, secrets or environments required (never their values), deployment impact, recovery steps, and anything not tested.

Related: `mistrikit-security`, `mistrikit-dependencies`, `mistrikit-testing`.
