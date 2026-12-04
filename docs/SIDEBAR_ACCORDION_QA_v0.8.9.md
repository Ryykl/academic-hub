# Sidebar Accordion QA — v0.8.9

**Baseline:** v0.8.8 Focus Ring Cleanup  
**Scope:** Academic Hub role-based sidebar only

## Automated verification results

All 16 existing/new verification scripts passed in the build environment. Key reported suites:

| Suite | Result |
|---|---:|
| Sidebar Accordion | 15/15 |
| Role Portal | 91/91 |
| Navigation Hover Polish | 17/17 |
| Navigation UX | 22/22 |
| Navigation Preferences | 11/11 |
| Focus Ring Cleanup | 5/5 |
| Motion Controller | 26/26 |
| Guest Login Shell | 11/11 |
| Backend Integration | 44/44 |
| Academic Management | 34/34 |
| LMS | 34/34 |
| Hybrid AI | 8/8 |
| AI API | 9/9 |
| Package Verification | PASS |
| Living Dashboard | 0 failures |
| Integration Static Checks | PASS |

JavaScript syntax checks and CSS parsing also passed. ZIP integrity is checked separately during packaging.

## Manual browser checks recommended

1. Expanded mode: open and close several groups independently; verify the active route group stays open.
2. Compact mode: click each group icon; verify the flyout is not clipped by sidebar overflow.
3. Select a page from the flyout and verify navigation.
4. Pin/unpin an item from the flyout and verify the five-item cap.
5. Close flyout with outside click, Escape, and close button.
6. Keyboard: Tab to a group, Enter to open, Tab through links, Escape to close and restore focus.
7. Switch Motion Control to Follow Device with reduced motion enabled; transitions should be suppressed by the central policy.
8. Verify mobile drawer remains full-width and does not use the desktop flyout.
9. Repeat in all four themes.

A headless Chromium visual smoke test could not be completed in this build environment because browser navigation was blocked by the environment policy. Therefore, final visual confirmation in the user's Microsoft Edge installation remains required.
