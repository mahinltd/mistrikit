# Mistrikit — Product Blueprint

## Product definition

Mistrikit is a universal AI engineering toolkit. It provides a shared set of engineering instructions and standards for AI coding agents, with adapters for each agent's documented integration format.

**Positioning:** Craft Better. Code Smarter.  
**Category:** AI Engineering Toolkit  
**Primary users:** developers and teams using AI coding agents.

## Product goals

1. Improve code clarity and maintainability.
2. Produce distinctive, brand-appropriate product interfaces.
3. Keep design patterns consistent across routes and screen sizes.
4. Encourage secure architecture and threat-aware implementation.
5. Make agent behavior more predictable through explicit workflows.
6. Support multiple agents without pretending their capabilities are identical.

## Non-goals

- Replacing developers, code review, security specialists, or QA.
- Guaranteeing vulnerability-free software.
- Automatically rewriting a project without inspection or approval.
- Forcing a specific framework, component library, color palette, or architecture.
- Drawing custom SVG where the project's existing icon set already has a suitable icon.
- Claiming native mobile support where the selected agent/runtime cannot implement or test it.

## Core workflow

1. **Discover:** inspect repository, framework, package manager, conventions, tests, and deployment model.
2. **Clarify:** identify missing requirements and ask only blocking questions.
3. **Plan:** propose scoped changes, risks, files, and acceptance criteria.
4. **Design:** define or reuse design tokens, components, responsive behavior, and motion rules.
5. **Implement:** make focused changes that fit existing architecture.
6. **Verify:** run relevant tests, type checks, lint, build, and security checks where available.
7. **Review:** inspect diff, accessibility, regressions, secrets, and error handling.
8. **Report:** state exactly what changed, what was tested, and what remains unverified.

## Design philosophy

Design must be based on product context, audience, brand, content, and platform—not generic AI templates.

Avoid defaulting to purple gradients, blue-purple glow, random green accents, excessive glassmorphism, identical rounded cards, oversized hero headings, and decorative elements without purpose.

Do not ban colors categorically. Use any color—including purple, green, or gradients—when justified by the brand and information architecture.

Define semantic tokens for:
- brand / primary / secondary / accent;
- background / surface / elevated surface;
- text / muted text / border;
- success / warning / danger / information;
- focus ring and disabled states.

Use a consistent spacing scale, typography scale, radius scale, elevation rules, and component states. Validate contrast and keyboard focus.

## Platform consistency

Maintain one product identity across web, desktop, tablet, and native mobile:
- reuse semantic tokens and component intent;
- adapt layout and interaction to platform conventions;
- use touch targets appropriate to mobile;
- respect safe areas, keyboard behavior, and system navigation;
- do not simply shrink desktop layouts to mobile widths;
- use platform-native patterns where they improve usability.

## Motion

Animation must communicate state, hierarchy, or cause-and-effect. Keep it purposeful, brief, and performant. Respect `prefers-reduced-motion`; avoid motion that blocks tasks or causes discomfort. Provide loading, empty, error, success, and disabled states.

## Engineering philosophy

- Prefer readable code over clever code.
- Avoid both needless one-liners and needless verbosity.
- Use meaningful names and cohesive functions/components.
- Reuse established project conventions.
- Avoid premature abstraction and unnecessary dependencies.
- Keep business logic, presentation, and data access appropriately separated.
- Preserve backwards compatibility unless a breaking change is intentional and documented.

## Security philosophy

Use defense in depth. Validate and authorize on the server. Treat all client input as untrusted. Use parameterized database access, safe output encoding, least privilege, secure session handling, rate limits, safe file handling, and secret management. Review OWASP guidance relevant to the stack.

Never claim an application is secure merely because a checklist was followed. Record tests and limitations.
