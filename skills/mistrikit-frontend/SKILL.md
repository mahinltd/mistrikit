---
name: mistrikit-frontend
description: Design and build user interfaces for web, desktop, and mobile with a consistent design system, responsive layout, and accessibility. Use when creating or changing any screen, page, component, or style.
---

# Mistrikit Frontend

## Discover before designing

Find the brand assets, design tokens, components, fonts, and framework already in use, and reuse them.
If there is no system, propose one from the product, audience, content density, and platform.

## Avoid the generic AI look

Do not default to purple-blue gradients, glow, random accent colors, heavy glassmorphism,
identical rounded cards, or huge empty hero sections. Any of these is fine when the brand asks for it.

## Tokens

Name colors by role, never scatter raw hex values:
`brand.primary|secondary|accent`, `surface.canvas|default|raised`, `text.primary|secondary|inverse`,
`border.default|strong`, `focus.ring`, `status.success|warning|danger|info`.
Keep one scale each for spacing, type, radius, and elevation. Support light and dark when the product needs it.

## Components and states

Buttons, inputs, navigation, cards, tables, dialogs, menus, and alerts each need:
default, hover, active, focus-visible, disabled, and selected.
Every data view needs loading, empty, error, and success states.

## Responsive and cross-platform

- Start from a narrow screen (360px), then tablet, then desktop. No horizontal page scroll.
- Touch targets at least 44px. Never make hover the only way to reach something.
- Respect safe areas, on-screen keyboards, and each platform's navigation conventions.
- Prefer platform features (semantic HTML, `<dialog>`, CSS grid, container queries) over libraries,
  after checking they work in the browsers the project supports.
- A web page is not a native app; do not call it one.

## Accessibility (WCAG 2.2 AA)

Semantic structure, labels on every control, full keyboard use, visible focus, 4.5:1 text contrast,
zoom to 200% without loss, and never color as the only signal. Set the page language.
Choose fonts that cover the script being displayed (for Bangla, a font with full conjunct support).

## Check before reporting

Open the UI and look at it at narrow and wide sizes, with keyboard only. If you cannot run it, say so.

Related: `mistrikit-svg-icons`, `mistrikit-motion`.
