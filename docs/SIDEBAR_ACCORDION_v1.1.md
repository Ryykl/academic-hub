# Sidebar Accordion v1.1 — Design & Implementation

**Release:** Academic Hub v0.8.9
**Baseline:** v0.8.8 Focus Ring Cleanup

## Expanded mode
- Role navigation groups use independent animated accordion panels.
- Group headers include a compact editorial glyph, uppercase label, and rotating chevron.
- Panels transition with CSS grid-row, opacity, and a small vertical slide; submenu rows use a restrained stagger.
- Expanded state remains persisted per user, role, and group.
- The group containing the active route is automatically expanded.
- Closed panels receive `aria-hidden` and `inert`; the group trigger exposes `aria-expanded` and `aria-controls`.

## Compact mode
- Role groups become an icon rail.
- Clicking a group opens a floating panel mounted directly under `document.body`, outside the sidebar scroll/overflow context.
- The panel includes the original role-authorized menu items and pin controls.
- The panel closes using its close control, outside pointer interaction, Escape, viewport resize, or route selection.
- Position is clamped to the visible viewport.
- Keyboard activation moves focus into the panel; Escape restores focus to the group trigger.

## Motion and accessibility
- All transitions use CSS and are suppressed by the existing `html[data-motion-effective="off"]` policy.
- No second motion controller, setting, or storage key was introduced.
- The floating panel is a labeled region; links, pin controls, close control, and focus indicators remain keyboard accessible.
- Tooltip delegation now includes the body-level compact panel.

## Scope protection
- No database, backend API, authentication, theme, or learning-progress changes.
- Java Web Lab chapter grouping and learning engine are unchanged.
- Pinned limit and existing keyboard move controls remain unchanged.
