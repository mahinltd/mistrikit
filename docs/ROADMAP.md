# Roadmap

## Initial project baseline
- Nine initial skills and six initial agents
- Safe install, update, dry run, remove, export
- Tests and a CI workflow for Linux, macOS, Windows

## Current toolkit
- Twelve skills, including accessibility, database, and DevOps
- Seven agents, including the test engineer
- Skills describe project-aware workflows, verification, safety boundaries, and reporting

## Release follow-up
- [ ] Check the name for trademarks, GitHub, and domain conflicts
- [x] Set the GitHub owner and repository metadata in both READMEs and package.json
- [x] Add npm global-install smoke test to the Windows, macOS, and Linux CI matrix
- [ ] Confirm the updated CI matrix passes on all three systems
- [ ] Load the skills inside each tool you advertise
- [ ] Enable GitHub private vulnerability reporting
- [x] Publish `@mahinltd/mistrikit@0.1.0` and verify the registry package metadata
- [ ] Create the matching `v0.1.0` Git tag and GitHub release notes after maintainer review
- [x] Prepare corrected npm README and metadata in local `0.1.1` patch candidate
- [ ] Publish `0.1.1` only after explicit maintainer approval; published `0.1.0` cannot be edited in place
- Do not publish a later version without explicit maintainer approval

## Distribution status
- [x] npm global installation and one-time `npx` / `pnpm dlx` usage
- [x] GitHub one-shot installation via npx and pnpm dlx
- [x] Git clone plus global npm installation
- [ ] Verify Yarn and Bun workflows before claiming support
- [ ] Evaluate Homebrew, Scoop, Winget, and native Linux packages if demand warrants
- Docker is not planned; the CLI needs direct access to the project or user profile.

## Later
- [ ] Trials on a web app, a public website, and an API change (see PROJECT_TRIAL_TEMPLATE.md)
- [ ] Before and after examples
- [ ] Native mobile skill
- [ ] Antigravity agents once a documented format is verified
