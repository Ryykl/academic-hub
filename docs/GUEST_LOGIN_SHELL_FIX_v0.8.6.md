# Guest Login Shell Fix — Academic Hub v0.8.6

**Baseline:** user-supplied `Academic_Hub_v0.8.5_GUEST_SIDEBAR_FIX.zip`  
**Release:** 27 November 2026  
**Scope:** unauthenticated login shell only, plus preview-server identity isolation.

## Recheck findings

The user's latest screenshot still displayed the full sidebar, including the brand block, Recently Opened, and More navigation options, while the login form was visible.

The supplied v0.8.5 archive contains an initial `hidden` attribute on the sidebar and a guest-specific CSS rule. However, the v0.8.5 Windows launcher still printed the v0.8.4 banner, and the backend default remained on port 8896, the same preview port used by the preceding release. This made it possible for an older preview process to continue serving stale frontend files at `127.0.0.1:8896`.

The screenshot alone cannot prove which server process served the page. The release therefore removes this ambiguity by using a new port and makes the Guest visibility rule independent of stylesheet ordering.

## Corrective changes

1. The v0.8.6 Windows launcher identifies itself correctly and explicitly uses port 8897.
2. The macOS/Linux launcher also defaults to port 8897 while allowing an explicit `ACADEMIC_HUB_PORT` override.
3. `backend_server.py` defaults to port 8897 when no environment override is supplied.
4. The initial HTML sidebar and mobile opener start with both `hidden` and inline `display:none!important`, preventing an unauthenticated flash before scripts run.
5. `syncShell('guest')` applies a `guest-login-active` body class, sets the sidebar/backdrop/opener hidden and inert as appropriate, and applies an inline important display lock.
6. Authenticated role resolution removes the temporary inline display lock, clears the Guest body state, and restores the role-specific sidebar.
7. The Guest login renderer repeats the defensive hide operation so the login view itself cannot accidentally render with navigation exposed.
8. Guest workspace width and left offset are explicitly reset to use the available viewport.
9. Cache-busting identifiers are updated to v0.8.6.
10. Package verification now checks the new port and the stronger Guest-state implementation.

## Preservation

- No database schema or migration changes.
- No backend API route or authentication policy changes.
- No role permission changes.
- No changes to the four themes or Motion Controller.
- No changes to Java Web Lab curriculum, learning engine, or progress storage.
- No changes to authenticated role navigation beyond restoring the existing sidebar after login.

## Verification

- Role portal checks: 91/91 PASS.
- Navigation UX checks: 17/17 PASS.
- Navigation preferences checks: 11/11 PASS.
- Motion Controller checks: 26/26 PASS.
- Browser visual acceptance in the user's Edge environment remains pending.

## Expected behavior

Before authentication, the user sees the login gateway and global header controls only. The sidebar, Recently Opened, More navigation options, sidebar mode toggle, mobile opener, and backdrop are not displayed or focusable.

After successful authentication, the correct Learner, Lecturer, or Administrator sidebar is restored. Logging out returns to the navigation-free Guest login shell.
