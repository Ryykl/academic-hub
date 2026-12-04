# Workspace Sidebar State Controller — v0.9.5

## Scope

This change addresses only the shared sidebar used by Academic Hub and Java Web Lab. It does not add application features, migrate database tables, or change course/lesson content.

## Findings in v0.9.4

The application had two separate UI paths that applied the same physical sidebar mode:

- `js/role-portal.js` contained `applySidebarMode()` and a delegated click handler for `#sidebarModeToggle`.
- `js/app.js` contained another sidebar-mode application block inside `syncWorkspaceChrome()`.
- Both modules also inferred the active workspace from shell state. A stale `route-jwl` class or workspace marker could cause the wrong preference scope to be read during a route transition.

The preferences themselves were already stored separately by user, role, and workspace (`academic` versus `jwl`). The weakness was the duplicated DOM-application path and the lack of one authoritative activation sequence.

## v0.9.5 changes

### 1. Single visual-mode controller

`js/navigation-preferences.js` now owns:

- `resolveActiveWorkspace(shell)` — resolves the active workspace, preferring the explicit `data-active-workspace` marker.
- `applySidebarMode(mode, shell)` — updates the `nav-compact` class, accessible label, tooltip, pressed state, and glyph in one place; it also closes an open compact flyout when expanding.
- `activate(workspace, userId, role)` — selects the correct preference record and applies it to the shared sidebar.
- `toggleSidebarMode(userId, role, workspace)` — updates only the selected workspace preference, persists it, and applies the resulting mode.

### 2. Route activation order

`js/app.js` sets `data-active-workspace` and the route classes before rendering the destination view. This ensures the role portal can identify the destination workspace during its own render pass.

After rendering, `syncWorkspaceChrome()` activates the matching preference record. It no longer contains a second copy of the DOM toggle implementation.

### 3. Role portal responsibilities

`js/role-portal.js` now:

- resolves the active workspace through `AH_NAV_PREFERENCES`;
- calls the shared toggle controller;
- refreshes only the active renderer (Academic Hub or Java Web Lab);
- reads Academic Hub navigation preferences for group/pin/recent rendering without applying the sidebar mode itself.

The role portal no longer directly toggles the `nav-compact` class. It exposes only the flyout-close operation required by the shared controller.

### 4. Preference isolation

Preference keys remain user- and role-scoped, with a distinct final workspace segment:

- `academic`
- `jwl`

Switching or resetting one workspace does not overwrite the other workspace's saved sidebar mode.

## Regression coverage

`tests/verify-workspace-sidebar-ownership.js` runs the shared controller in a mocked DOM and verifies:

- separate preference keys;
- active workspace resolution;
- repeated compact/expanded toggles;
- accessible label, tooltip, `aria-pressed`, and glyph synchronization;
- switching between Academic Hub and Java Web Lab;
- reset isolation;
- route activation before rendering.

This is automated controller coverage. Final browser acceptance still needs to be performed in the user's Edge environment because the build environment does not provide an interactive Edge session.
