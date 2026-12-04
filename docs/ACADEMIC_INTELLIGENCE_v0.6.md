# Academic Intelligence v0.6

## Modules
- Student performance overview: active courses, assignment submissions, graded submissions, quiz attempts where LMS data exists.
- Early warning: overdue published assignments without submission; submissions left ungraded for more than seven days.
- CPL/CPMK/Sub-CPMK mapping: manually entered only from validated RPS; target and parent mapping stored.
- Outcome evidence: manual score records restricted to active learners on an accessible course.
- Lecturer activity analytics: enrollments, assignments, submissions, grading completion.
- Program analytics: learner counts by program and active enrollment aggregates.
- Reporting: JSON report and CSV course activity export.
- Academic assistant: keyword retrieval over accessible course metadata and published learning materials.

## Data integrity and interpretation
- Missing records are shown as zero/empty; they are not imputed.
- Early-warning indicators are descriptive and not a prediction of student failure.
- Lecturer metrics describe recorded activity, not teaching quality.
- Program aggregates are not accreditation or program-quality scores.
- CPL/CPMK mappings are not inferred or fabricated from incomplete RPS.
- Evidence scores are manually recorded and require institutional review.

## Assistant status
The assistant is a retrieval prototype, not a generative model and not an external AI API integration. It returns matching material snippets only and reports when no relevant source is found. Do not treat it as an authoritative academic source without checking the original course material.
