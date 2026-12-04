# Navigation UX Fix Report — Academic Hub v0.8.4

**Baseline:** v0.8.3 Personalized Navigation
**Release:** 27 November 2026
**Scope:** Sidebar overflow, sidebar mode control, and initial guest login shell (superseded by v0.8.5 for guest visibility)

## Issues reported

1. The compact sidebar displayed inner vertical and horizontal scrollbars that consumed visual space and made the navigation rail look cramped.
2. Switching between Expanded and Compact required opening Navigation Preferences.
3. The Guest login page displayed a workspace sidebar, including navigation-related content, even though the user had not authenticated.

## Changes implemented

### Sidebar overflow

- Academic Hub and Java Web Lab navigation containers now constrain horizontal overflow.
- Native scrollbar tracks are visually hidden while vertical wheel/touch scrolling remains available when content exceeds the viewport.
- Compact mode hides empty-state copy and section counts that do not fit the icon rail.
- Sidebar remains a bounded flex container; its navigation region owns scrolling.

### Direct sidebar mode control

- Added a control adjacent to the AH brand mark.
- In Expanded mode it appears beside the logo.
- In Compact mode it docks over the logo edge and remains directly clickable.
- The control toggles Expanded / Compact in one click and updates its accessible name, title, pressed state, and direction indicator.
- The setting is saved in the existing per-user, per-role, per-workspace navigation preferences store.
- Navigation Preferences no longer contains the Expanded / Compact selector; it retains only the secondary reset action.
- On mobile, the desktop width toggle is hidden because mobile navigation remains a drawer.

### Guest login gateway

- The complete sidebar is hidden for the Guest role.
- Workspace left offset is reset to zero so the login gateway occupies the full available width.
- The unused Guest sidebar hint is no longer generated.
- Global theme and Motion controls remain available in the header.

## Preservation guarantees

- No backend endpoint or database schema changed.
- No database file is included in the release archive.
- Theme preferences and Motion Controller storage are unchanged.
- Java Web Lab progress (`javaWebLabV2_meta_v1`) is untouched.
- Existing route IDs, role permissions, course data, chapter data, and learning engine are unchanged.
- Reset Navigation Preferences still affects only the selected user's selected workspace preferences.

## Verification

- Navigation UX static regression checks: 12/12 PASS.
- Navigation preference storage checks: 11 assertions PASS.
- Role portal checks: 66/66 PASS.
- Motion Controller checks: 26/26 PASS.
- Backend integration checks: 44/44 PASS.
- Academic Management checks: 34/34 PASS.
- LMS checks: 34/34 PASS.
- Hybrid AI checks: 8/8 PASS.
- Living Dashboard checks: 0 failures.
- Package checks: PASS.

A browser-based visual acceptance test on the user's Windows/Edge environment remains necessary. The implementation is statically and automatically verified, but the final appearance should be confirmed in the user's local browser after extracting this release.


## Follow-up finding (v0.8.5)

The user's Edge screenshot showed that the guest login page still displayed the sidebar after v0.8.4. The v0.8.4 check verified the presence of a CSS selector but did not verify the runtime DOM visibility state. This report is retained as the historical v0.8.4 record; the corrective implementation is documented in `GUEST_SIDEBAR_FIX_v0.8.5.md`.
