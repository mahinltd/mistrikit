---
name: mistrikit-frontend
description: Design, implement, or review user interfaces for web, desktop, or mobile products. Use for screens, components, interaction, or styling.
---

# Mistrikit Frontend

Build interfaces that fit the product, communicate state clearly, work across input methods, and remain usable at supported sizes. Reuse the repository's framework and design system.

## Discover before designing

- Find project instructions, brand assets, design tokens, components, fonts, routing, and the supported browser/device matrix.
- Identify the user, task, content hierarchy, and existing screen patterns before choosing a visual direction.
- If no design system exists, establish a small consistent set of tokens and explain significant assumptions.
- Do not add a UI dependency before checking existing components and platform APIs.

## Design and implementation

- Avoid generic visual defaults: do not add gradients, glow, glass effects, oversized empty heroes, or repeated cards unless they serve the brand and task.
- Use semantic elements and native platform behavior. Keep components focused; do not add abstractions that only pass props or calls through.
- Give controls clear names, labels, focus states, and appropriate disabled/selected states.
- Cover loading, empty, error, success, and partial-data states where applicable. Explain validation errors beside the affected input.
- Use a consistent type, spacing, color, radius, and elevation scale. Name colors by role rather than scattering raw values.
- Keep text readable and layout responsive. Start with a narrow viewport around 360 CSS pixels, then check intermediate and wide layouts against project support.
- Support keyboard interaction and visible focus. Use sufficiently large touch targets; never make hover the only way to discover an action.
- Respect safe areas, on-screen keyboards, zoom, reduced motion, and the product's localization and writing direction.

## Accessibility

Use semantic structure, accessible names, correct page language, keyboard navigation, visible focus, and sufficient contrast. Do not rely on color alone. Target WCAG 2.2 AA where appropriate, and use `mistrikit-accessibility` for a dedicated audit.

## Verify and report

- Run the app and inspect the changed experience at relevant sizes and states when tools are available.
- Test keyboard-only use and the project's supported browsers/devices. Use automated accessibility checks as a supplement, not proof of conformance.
- If visual inspection or a device/browser check was not possible, say so plainly.

Related: `mistrikit-accessibility`, `mistrikit-svg-icons`, `mistrikit-motion`, `mistrikit-testing`.
