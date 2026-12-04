# Floating Action Dock — v0.9.16

## Purpose

Provide persistent, low-friction access to the local AI Tutor and shared interface preferences from the Academic Hub portal and the Academic Intelligence workspace. The dock is hidden until an authenticated session is confirmed.

## Placement and behavior

- Fixed to the bottom-right corner of the viewport.
- The primary button reveals quick actions upward on pointer hover, keyboard focus, or click.
- Touch devices use click to expand/collapse the menu.
- Escape closes an open panel or collapses the quick-action menu.
- The menu collapses while a panel is active to avoid competing controls.

## Quick actions

1. **AI Tutor** — opens a compact assistant without navigating away from the current workspace.
2. **Preferensi** — opens the shared theme and motion settings.
3. **Kembali ke atas** — scrolls the current page to its beginning.

## Floating AI Tutor

- Uses the existing authenticated `/api/ai/chat` endpoint and `AH_API` request client.
- Course options are limited to the courses returned by the authenticated `/api/intelligence/overview` response.
- Java Web Programming supports optional focus on Modules 01–21.
- Existing conversation ownership, course authorization, CSRF, evidence retrieval, and model boundaries remain enforced by the backend.
- Answers display source type, source reference, provenance status, trust level, evidence status, and citation status.
- Parse/lint/compile results are labelled parse-only and are not presented as program execution.
- The complete Academic Intelligence workspace remains available through the panel's deep link.

## Preferences

- Themes: Light, Ember Night, Midnight Mint, Deep Forest.
- Motion: Always active or Follow Device.
- Theme persistence uses the existing `academicHub.editorialTheme.v1` key.
- Motion persistence remains owned by `motion-controller.js` and its `academicHub.motionControl.v2` key.
- No duplicate preference storage or controller is introduced.

## Accessibility and responsive behavior

- Native buttons, accessible labels, dialog labels, focus-visible interaction, keyboard activation, and Escape handling.
- Mobile panels use viewport-bounded width and height with internal scrolling.
- Reduced-motion styles disable panel and menu transitions when requested by CSS policy.

## Security and data boundaries

- The dock is hidden while signed out and only becomes visible after the backend bootstrap confirms authentication.
- It does not bypass course permissions; the server remains authoritative.
- No model inference is performed in the browser and no cloud AI service is added.
- Existing user data and SQLite schema are unchanged.
