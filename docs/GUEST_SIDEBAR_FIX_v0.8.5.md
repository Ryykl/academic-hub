# Guest Sidebar Fix — Academic Hub v0.8.5

**Baseline:** v0.8.4 Navigation UX Fix  
**Release:** 27 November 2026  
**Scope:** Guest login shell only; no authenticated workspace redesign.

## Reported issue

The user's screenshot showed the full sidebar still visible on the unauthenticated login page, including the brand block, Recently Opened section, and Navigation Preferences. This made navigation controls appear before the user had authenticated.

## Root cause and verification gap

The v0.8.4 implementation relied on a role-scoped CSS rule to hide the sidebar. Its automated UX test only checked that the selector existed in the stylesheet; it did not assert that the sidebar element was actually hidden in the Guest runtime state. The screenshot demonstrated that this was insufficient.

## Corrective changes

1. The sidebar is marked `hidden` in the initial HTML, preventing it from flashing or appearing while authentication is being resolved.
2. `syncShell()` now sets `sidebar.hidden`, `aria-hidden`, and `inert` according to the resolved role. Guest users receive a hidden sidebar; authenticated Learner, Lecturer, and Administrator users have it restored.
3. The mobile `openIndex` control and sidebar backdrop are also hidden for Guest users and restored after authentication.
4. Guest workspace margin is explicitly reset to zero, and the workspace is set to full width.
5. CSS enforces the hidden state with ID-level selectors.
6. CSS and role-portal JavaScript references include `?v=0.8.5` to avoid stale local browser cache for the affected assets.
7. Runtime role tests now check Guest DOM visibility and authenticated restoration.

## Preservation

- No backend API or database schema changes.
- No changes to account authentication or role permissions.
- No changes to Academic Hub navigation for authenticated users.
- No changes to Theme, Motion Controller, Java Web Lab learning engine, or progress storage.
- The authenticated sidebar is restored by the same role resolution path.

## Verification

- Navigation UX checks: 17/17 PASS.
- Role portal checks: 83/83 PASS.
- Navigation preference checks: 11 assertions PASS.
- Motion Controller checks: 26/26 PASS.
- Backend integration: 44/44 PASS.
- Academic Management: 34/34 PASS.
- LMS: 34/34 PASS.
- AI API: 9/9 PASS.
- Hybrid AI: 8/8 PASS.
- Living Dashboard and motion: 0 failures.
- Package verification: all checks PASS.
- Browser visual acceptance: not performed in this build environment; user Edge confirmation remains required.

## Expected behavior

Before login, the user sees only the login workspace and global header controls. The sidebar, Recently Opened, Navigation Preferences, and mobile sidebar opener are not displayed or focusable. After successful authentication, the correct role-based sidebar is restored.
