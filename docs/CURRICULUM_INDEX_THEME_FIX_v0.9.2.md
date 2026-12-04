# Curriculum Index Theme Compatibility Fix — v0.9.2

## Root cause

The dedicated curriculum index route (`.app-shell.route-index`) inherited the dark-theme ink tokens from Editorial Motion, while the chapter hover state in `css/visual-polish-01.css` retained a fixed light background (`#f0f4ef`). The hovered chapter therefore combined a pale surface with near-white text. This is a CSS cascade/theme-token conflict, not a chapter-data, route, or progress-storage defect.

The same route also inherited several fixed light-theme text and separator colors from the original visual-polish layer. On Ember, Mint, and Forest, the description paragraph (`#596963`) and status labels (`#77847e`) had insufficient contrast against the dark canvas.

## Changes

A final, route-scoped stylesheet `css/index-theme-compat.css` maps the curriculum index route to the shared Editorial Motion tokens:

- `--ed-surface-2` for non-selected chapter hover and search surface.
- `--ed-ink` for chapter labels and headings.
- `--index-muted` (a theme-aware blend of `--ed-muted` and `--ed-ink`) for chapter status, descriptions, placeholders, and supporting copy, improving small-text contrast in Light as well as dark themes.
- `--ed-accent` / `--ed-accent-soft` for hover indicator, selected chapter, focus, and progress emphasis.
- `--ed-line` for separators and footer borders.

The selected chapter remains visually distinct from hover. Keyboard `:focus-visible` remains visible. Reduced-motion preference disables only the new chapter transition; it does not change the central Motion Controller settings.

## Preserved

- `js/course-data.js` and all chapter/lesson content.
- Lesson navigation and route state.
- Continue Learning and last-active behavior.
- Progress persistence and completion tracking.
- Database schema and records.
- Existing four themes and the central Motion Controller.

No database migration is required.

## Preview

- Release: v0.9.2
- Port: 8901
- URL: `http://127.0.0.1:8901/index.html`
