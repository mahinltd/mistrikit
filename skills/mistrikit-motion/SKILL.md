---
name: mistrikit-motion
description: Design, implement, or review purposeful animation and transitions in web or native interfaces.
---

# Mistrikit Motion

Motion should communicate feedback, hierarchy, continuity, or a state change. It must not delay interaction, hide information, or distract from the task.

## Choose motion deliberately

- Inspect the existing design system and platform animation conventions first.
- Prefer CSS or the platform API before adding a library. Animate `transform` and `opacity` where appropriate to avoid layout work.
- Keep small feedback transitions roughly 100–200 ms and larger transitions roughly 200–400 ms, adjusting for the task and platform.
- Avoid autoplay loops, parallax that harms readability, and animation that blocks input or essential content.
- Preserve meaningful state changes when animation is disabled or unsupported.

## Accessibility and performance

- Honor `prefers-reduced-motion` on the web or the platform equivalent. Reduce or remove nonessential movement; do not make required information depend on animation.
- Check focus, keyboard use, touch interaction, and interruption while motion is running.
- Avoid animating large areas or triggering repeated layout and paint. Profile on a representative slower device if performance is in question.

## Verify

Inspect the transition in context, including its start/end states and reduced-motion behavior. If you cannot run or view the interface, state that limitation.

Related: `mistrikit-frontend`, `mistrikit-accessibility`, `mistrikit-testing`.
