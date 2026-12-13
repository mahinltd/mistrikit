---
name: mistrikit-accessibility
description: Audit or improve the accessibility of a web, desktop, or mobile interface. Use for accessibility reviews, keyboard support, semantics, or inclusive interaction.
---

# Mistrikit Accessibility

Aim for WCAG 2.2 AA where applicable, while following the platform's native accessibility APIs. Automated checks help find issues but cannot establish conformance.

## Audit the real experience

1. Identify the interface, supported platforms, user task, and existing accessibility conventions.
2. Inspect structure and accessible names: headings, landmarks, labels, descriptions, control roles, page language, and meaningful image alternatives.
3. Complete the task using keyboard only. Check logical focus order, visible focus, no keyboard traps, and correct focus return after dialogs or menus.
4. Check contrast and non-color cues, zoom/reflow, text spacing, target size, error identification, and status announcements.
5. Test reduced motion and relevant screen-reader behavior using available platform tools. Do not claim a screen-reader test if it was not run.

## Fix without changing the user task

- Prefer semantic HTML or the platform's native controls over custom ARIA widgets.
- Give every control a clear accessible name and every input an associated label and useful error message.
- Keep dynamic updates understandable to assistive technology without announcing excessive content.
- Preserve visible focus, keyboard operation, touch access, and sufficient contrast across themes and states.
- Avoid redundant ARIA or ARIA roles that contradict native semantics.

## Report

For each issue, state the affected control/state, how a user encounters it, the relevant criterion or platform principle when known, and a practical fix. Separate automated scan results from manual checks and list what could not be tested.

Related: `mistrikit-frontend`, `mistrikit-motion`, `mistrikit-testing`.
