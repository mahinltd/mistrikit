---
name: mistrikit-svg-icons
description: Create or review accessible SVG icons and simple illustrations when an existing project asset does not fit.
---

# Mistrikit SVG Icons

Use this skill for a small, specific vector asset. First search the repository's official brand files and existing icon set; do not redraw an asset that already exists.

## Design

- Use the project's icon family for size, stroke/fill, optical weight, and naming. Keep related icons visually consistent.
- If a new icon is needed, keep its silhouette recognizable at the smallest size it will be displayed. Use a simple `viewBox`, aligned shapes, and adequate internal padding.
- Prefer `currentColor` for interface icons where the design system expects theme-aware color.
- Do not copy another product's trademarked logo or artwork. Ask for official brand assets when a requested logo is missing.

## SVG safety and accessibility

- Keep SVG self-contained. Do not include scripts, event handlers, external references, embedded raster data, or editor metadata.
- Mark decorative icons `aria-hidden="true"`. Give meaningful standalone graphics an accessible name with a title or label.
- Put the accessible name on the button or control containing an icon-only action; an SVG label alone may not name the control.
- Do not use an icon as the sole explanation for an unfamiliar or destructive action.

## Verify

Render the asset in its actual context, at intended sizes and themes. Check alignment, clipping, contrast, and accessible naming before reporting it complete. If rendering was not possible, say so.

Related: `mistrikit-frontend`, `mistrikit-accessibility`.
