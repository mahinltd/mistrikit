---
name: mistrikit-motion
description: Add purposeful, fast, accessible animation and transitions to web or native interfaces. Use when building or fixing animation, transitions, loading indicators, or micro-interactions.
---

# Mistrikit Motion

- Motion must explain something: feedback, hierarchy, continuity, or a state change.
- Animate `transform` and `opacity`; avoid properties that trigger layout.
- Keep feedback around 100-200ms and larger transitions around 200-400ms, with one easing set.
- Use CSS or the platform's animation API before adding a library.
- Never block input, autoplay distracting loops, or hide essential information behind animation.
- Honor `prefers-reduced-motion` or the native equivalent:

```css
@media (prefers-reduced-motion: reduce) {
  *, *::before, *::after {
    animation-duration: 0.01ms !important;
    animation-iteration-count: 1 !important;
    transition-duration: 0.01ms !important;
    scroll-behavior: auto !important;
  }
}
```

Test with keyboard, touch, and a slower device.
