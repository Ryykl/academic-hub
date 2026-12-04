# Sample Data & Placeholder Cleanup — Academic Hub v0.9.7

## Purpose

This release continues the v0.9.5 UI copy audit and v0.9.6 dashboard cleanup. It addresses the remaining sample/default values and data-like visual placeholders identified in `docs/UI_COPY_AUDIT_v0.9.5.md`.

The goal is to prevent examples or decorative values from being mistaken for real academic records without removing useful guidance or changing the underlying academic data model.

## Changes

### 1. Academic Intelligence — Functional Dependency Lab

- Attribute and functional-dependency fields now start empty.
- Example content remains available through placeholders, not prefilled values.
- Added an explicit **Muat contoh relasi** action to load the worked example.
- Added a **Kosongkan** action to clear the fields and result.
- Running the analysis with empty attributes or dependencies now produces a clear validation message rather than sending an empty request.

### 2. Academic Management — Create Academic Term

- Removed the prefilled `Semester IV · Sistem Informasi`, `2026/2027`, `IV`, and `Sistem Informasi` values.
- Kept equivalent guidance as `Contoh:` placeholders.
- Added a blank required option to the period selector so `Ganjil`, `Genap`, or `Antara` must be selected deliberately.
- Existing academic-term records are not changed.

### 3. Academic Management — Course Offering

- Removed the silent default `A` from the Section / class field.
- Kept `Contoh: A` as a placeholder to explain the expected format.

### 4. Learner and Lecturer dashboard visuals

- Replaced the fixed hero bar-height sequence with data-derived per-course values.
  - Learner: recorded learning-progress percentage per enrolled course.
  - Lecturer: recorded grading-completion percentage per assigned course.
- The chart now states what it represents and exposes a text alternative for assistive technology.
- The chart stops animating bar heights so the displayed values remain faithful to the underlying records.
- Removed fixed bar-height sequences from individual course-card artwork. The surrounding editorial artwork remains.

### 5. First Steps achievement

- Removed the unconditional `true` award.
- The achievement now unlocks after the Learner has a recorded visit to an Academic Hub workspace page.
- Visiting the Achievement page alone does not unlock it.

## Explicitly preserved

- Intentional demo accounts remain available and remain identifiable as demo accounts.
- Functional empty states remain in place.
- Helpful input examples remain as placeholders.
- The 21 Java Web Lab chapter records remain intact: 2 chapters contain complete lesson steps and 19 remain outline records.
- RPS PDFs, extracted source text, course data, and source-backed learning content are unchanged.
- No SQLite database, WAL, SHM, schema, migration, user record, enrollment, learning progress, or AI knowledge-base data is modified.
- No navigation, route, role-permission, sidebar, theme, or workspace ownership behavior is changed.
- Preview port remains `8903`.

## Verification

See `docs/RELEASE_QA_REPORT_v0.9.7.md` for automated test results, database/file preservation checks, package integrity, and the remaining manual browser acceptance note.
