# Security Policy

## Reporting a vulnerability

Do not publish exploitable details in a public issue. Until a private security contact is configured, report suspected vulnerabilities privately to the repository maintainers through GitHub's security advisory/reporting feature.

Include:
- affected version or commit;
- impact and affected component;
- a minimal, non-destructive reproduction;
- suggested mitigation, if known.

Do not include real credentials, personal data, or third-party data.

## Security commitments

Mistrikit's guidance is not a substitute for secure implementation, professional review, or runtime controls. Projects using it must independently validate their threat model and controls.

We aim to:
- keep dependencies minimal and maintained;
- ship no dependencies or install scripts;
- avoid collecting or transmitting project contents;
- never request or store secrets in Mistrikit configuration;
- validate paths before writing files;
- preserve existing files and require explicit overwrite approval;
- test security-sensitive CLI behavior.

## Supported security baseline

Use the relevant OWASP ASVS and OWASP Top 10 controls. Publish a disclosure contact before a stable release.
