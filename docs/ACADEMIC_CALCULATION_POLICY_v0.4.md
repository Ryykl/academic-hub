# Academic Calculation and Data Policy — v0.4.0

## KRS

- A Learner can request only an offering whose status is `open`, whose term is `active`, and whose term registration window is open.
- Administrator approval revalidates course duplication, offering/room capacity, optional max SKS, and timetable conflict.
- Pending requests count toward capacity and optional max-SKS pre-checks.
- Prerequisite checking is not enabled because prerequisite relationships were not established by the supplied RPS sources.
- Existing v0.3 enrollments remain legacy rows and are not silently converted into new KRS approvals.

## Timetable

- Days use ISO-style numeric mapping: 1 Monday through 7 Sunday.
- Times use 24-hour `HH:MM`.
- Date range is optional; an empty date range is treated as an ongoing recurring schedule for conflict detection.
- A schedule conflicts if its day, time interval, and date range overlap in the same room or for the same Lecturer.
- Learner schedule conflicts are checked against active academic enrollments and pending KRS requests at submission/approval.
- Effective class capacity is the lower of the configured offering capacity and the smallest capacity among assigned rooms, where those limits exist.

## Assessment and final grade

- Lecturer defines assessment components and weights per offering.
- Component weights must total exactly 100% before final publication.
- For component `i`, normalized weighted contribution is `(score_i / max_score_i) × weight_i`.
- Final numeric score is the sum of all weighted contributions.
- Every required component score must exist for a Learner before a final grade is published.
- The numeric score is mapped to a grade letter and grade point using the Administrator-configured grade-scale range for that term.
- Overlapping grade-scale ranges are rejected. Gaps are permitted at configuration time but a final score that falls into a gap cannot be published for that Learner.
- A published grade is locked against Lecturer score edits until Administrator reopens it.

## IPS and IPK

- IPS = `Σ(grade_point × course_SKS) / Σ(course_SKS)` for published final grades in a term.
- Available-data IPK = `Σ(grade_point × course_SKS) / Σ(course_SKS)` across all published final grades present in the database.
- SKS lulus is derived from the `is_passing` flag in the grade scale row matched to each published final grade.
- The application does not claim that available-data IPK is a complete historical transcript when prior terms are missing.
- Repeated-course replacement / best-grade / latest-grade policies are institution-specific and are not implemented in this milestone. Confirm the policy before using IPK as an official value.

## No invented policy

The initial release does not prefill max SKS, letter-grade boundaries, grade points, pass thresholds, prerequisites, class capacities, rooms, or timetables. Administrator must enter institution-approved values.
