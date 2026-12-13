---
name: mistrikit-svg-icons
description: Draw clean, accessible SVG icons and simple illustrations by hand. Use when an interface needs an icon, logo placeholder, or vector graphic that the project does not already have.
---

# Mistrikit SVG Icons

1. If the project already uses an icon set that has the icon, use it. One style per product.
2. Otherwise draw it yourself as inline SVG. Do not add a package for a few icons.

## Drawing rules

- `viewBox="0 0 24 24"`, whole or half units, 2 units of padding.
- Line style: `fill="none" stroke="currentColor" stroke-width="2"` with round caps and joins.
- Few simple shapes. It must still read at 16px.
- No embedded raster images, scripts, external links, or editor metadata.
- Never copy a trademarked logo or another product's artwork. Ask the user for official brand files.

```svg
<svg viewBox="0 0 24 24" width="24" height="24" fill="none" stroke="currentColor"
     stroke-width="2" stroke-linecap="round" stroke-linejoin="round" aria-hidden="true">
  <circle cx="11" cy="11" r="7"/>
  <path d="m20 20-4-4"/>
</svg>
```

## Accessibility

- Decorative: `aria-hidden="true"`.
- Meaningful on its own: `role="img"` with a `<title>` or `aria-label`.
- Icon-only button: put the accessible name on the button.

Render the icon and look at it before calling it done.
