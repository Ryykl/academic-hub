# Workspace Navigation Ownership Fix — Academic Hub v0.9.4

## Summary

The Academic Hub and Java Web Lab use one physical sidebar element (`#sidebar`) but keep separate user-scoped navigation preferences (`academic` and `jwl`). In v0.9.3, the Java Web Lab mode-toggle event wrote the correct `jwl` preference, then continued through the Academic Hub refresh path. That refresh reapplied the Academic preference and rewrote shared sidebar/header identity from stale Academic route state.

This caused the compact/expanded class, toggle glyph/tooltip, sidebar brand copy, Continue Learning label, and masthead context to disagree with the active Java Web Lab route. The user-visible result was an alternating Academic Hub / Java Web Lab sidebar identity and unstable expand/collapse behavior.

## Root cause

1. `role-portal.js` delegated the click on `#sidebarModeToggle` from the shared sidebar.
2. The handler correctly determined `workspace === 'jwl'` and wrote the JWL preference scope.
3. It then called `applySidebarMode()` followed by `refreshAcademicNavigation()` for both workspaces.
4. `refreshAcademicNavigation()` called `syncShell(user.role, lastRenderedRoute)`. `lastRenderedRoute` belongs to the Academic Hub role portal and can remain on the last Academic page while the independent JWL router is active.
5. `syncShell()` reapplied the `academic` sidebar preference and rewrote the shared `.brand-copy`, `.brand-symbol`, header navigation, Continue Learning label, and masthead context.
6. Separately, `app.js::syncWorkspaceChrome()` correctly reads the active route's workspace preference and sets the JWL identity. The two modules therefore competed for ownership of the same DOM.

## Changes in v0.9.4

### 1. Workspace-specific toggle path

- JWL toggle writes the `jwl` preference and refreshes through `window.JWL_APP_API.refreshNavigation()` only.
- Academic toggle retains the existing Academic apply/refresh path.
- The two paths no longer call each other's renderer.

### 2. Defensive cross-workspace guard

- `refreshAcademicNavigation()` detects `route-jwl` and delegates to the JWL bridge rather than invoking `syncShell()` with stale Academic route state.
- `syncShell()` still synchronizes shared authentication/session controls, but skips Academic-only navigation, mode, brand, Continue Learning label, and masthead context changes while JWL is active.
- The Navigation Preferences reset action now applies the mode only through the active workspace owner.

### 3. Explicit active-workspace marker

- `app.js::syncWorkspaceChrome()` sets `#appShell.dataset.activeWorkspace` to `academic` or `jwl` before applying the matching saved mode.
- The shared sidebar click handler uses this active workspace marker, with the route class as a defensive fallback.
- The toggle label, tooltip, glyph, pressed state, and compact class are synchronized from the active workspace's preference.

### 4. Identity hierarchy

- In Academic Hub routes, the sidebar brand remains Academic Hub (AH).
- In Java Web Lab routes, the sidebar brand remains Java Web Lab (JWL).
- The top masthead retains the platform identity Academic Hub with the Java Web Lab context tag.
- The role portal cannot rewrite the JWL sidebar identity during a compact/expanded transition.

## State ownership matrix

| Concern | Academic Hub route | Java Web Lab route |
|---|---|---|
| Preference key | `ah.nav.v1:<user>:<role>:academic` | `ah.nav.v1:<user>:<role>:jwl` |
| Mode renderer | `role-portal.js` / `syncShell()` | `app.js` / `syncWorkspaceChrome()` |
| Toggle refresh | `refreshAcademicNavigation()` | `JWL_APP_API.refreshNavigation()` |
| Sidebar brand | Academic Hub / AH | Java Web Lab / JWL |
| Chapter navigation | Hidden | Owned by JWL app |
| Role navigation | Owned by role portal | Hidden |

## Preservation boundary

- No database schema or database content changes.
- No course, RPS, chapter, lesson, quiz, coding exercise, or learning-progress changes.
- No change to authentication rules, role permissions, LMS workflows, themes, or Motion Controller policy.
- Academic Hub and JWL preferences remain separate and persistent per user and role.

## Manual acceptance steps

1. Sign in as Learner and open My Learning.
2. Open Java Web Programming and select Continue Learning.
3. Toggle the JWL sidebar compact → expanded → compact → expanded at least four times.
4. Confirm the expanded sidebar always shows Java Web Lab / Interactive Learning Workspace, never Academic Hub / Personal Learning Space.
5. Confirm the arrow, accessible label, tooltip, and actual width always agree.
6. Return to Academic Hub and confirm its own saved sidebar mode and Academic Hub brand remain unchanged.
7. Re-enter Java Web Lab and confirm its saved JWL mode is restored independently.
8. Reset navigation preferences in each workspace separately and verify only the active workspace is reset.

