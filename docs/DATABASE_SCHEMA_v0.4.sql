-- Academic Hub v0.4.0 additive schema.
-- Base v0.3 tables (users, courses, enrollments, sessions, audit_events, etc.) remain unchanged.
PRAGMA foreign_keys = ON;

CREATE TABLE IF NOT EXISTS academic_terms (
  id TEXT PRIMARY KEY, name TEXT NOT NULL, academic_year TEXT NOT NULL,
  term TEXT NOT NULL CHECK(term IN ('Ganjil','Genap','Antara')),
  semester_label TEXT NOT NULL DEFAULT '', program TEXT NOT NULL DEFAULT '',
  status TEXT NOT NULL DEFAULT 'draft' CHECK(status IN ('draft','active','archived')),
  registration_open INTEGER NOT NULL DEFAULT 0 CHECK(registration_open IN (0,1)),
  max_sks INTEGER, start_date TEXT NOT NULL DEFAULT '', end_date TEXT NOT NULL DEFAULT '', created_at TEXT NOT NULL,
  UNIQUE(academic_year,term,semester_label,program)
);
CREATE TABLE IF NOT EXISTS course_offerings (
  id TEXT PRIMARY KEY, term_id TEXT NOT NULL REFERENCES academic_terms(id) ON DELETE CASCADE,
  course_id TEXT NOT NULL REFERENCES courses(id) ON DELETE RESTRICT,
  lecturer_id TEXT REFERENCES users(id) ON DELETE SET NULL,
  section TEXT NOT NULL DEFAULT 'A', capacity INTEGER,
  status TEXT NOT NULL DEFAULT 'draft' CHECK(status IN ('draft','open','closed')),
  created_at TEXT NOT NULL, updated_at TEXT NOT NULL,
  UNIQUE(term_id,course_id,section)
);
CREATE TABLE IF NOT EXISTS rooms (
  id TEXT PRIMARY KEY, code TEXT NOT NULL UNIQUE COLLATE NOCASE, name TEXT NOT NULL,
  capacity INTEGER, location TEXT NOT NULL DEFAULT '', room_type TEXT NOT NULL DEFAULT 'Classroom',
  status TEXT NOT NULL DEFAULT 'active' CHECK(status IN ('active','inactive')), created_at TEXT NOT NULL
);
CREATE TABLE IF NOT EXISTS class_schedules (
  id TEXT PRIMARY KEY, offering_id TEXT NOT NULL REFERENCES course_offerings(id) ON DELETE CASCADE,
  day_of_week INTEGER NOT NULL CHECK(day_of_week BETWEEN 1 AND 7), start_time TEXT NOT NULL, end_time TEXT NOT NULL,
  room_id TEXT NOT NULL REFERENCES rooms(id) ON DELETE RESTRICT,
  start_date TEXT NOT NULL DEFAULT '', end_date TEXT NOT NULL DEFAULT '', notes TEXT NOT NULL DEFAULT '', created_at TEXT NOT NULL
);
CREATE TABLE IF NOT EXISTS academic_enrollments (
  id TEXT PRIMARY KEY, learner_id TEXT NOT NULL REFERENCES users(id) ON DELETE CASCADE,
  term_id TEXT NOT NULL REFERENCES academic_terms(id) ON DELETE CASCADE,
  offering_id TEXT NOT NULL REFERENCES course_offerings(id) ON DELETE RESTRICT,
  course_id TEXT NOT NULL REFERENCES courses(id) ON DELETE RESTRICT,
  status TEXT NOT NULL DEFAULT 'active' CHECK(status IN ('active','withdrawn','completed')),
  source TEXT NOT NULL DEFAULT 'krs', enrolled_at TEXT NOT NULL,
  UNIQUE(learner_id,offering_id)
);
CREATE TABLE IF NOT EXISTS registration_requests (
  id TEXT PRIMARY KEY, learner_id TEXT NOT NULL REFERENCES users(id) ON DELETE CASCADE,
  offering_id TEXT NOT NULL REFERENCES course_offerings(id) ON DELETE CASCADE,
  status TEXT NOT NULL DEFAULT 'pending' CHECK(status IN ('pending','approved','rejected','cancelled')),
  requested_at TEXT NOT NULL, decided_by TEXT REFERENCES users(id) ON DELETE SET NULL,
  decided_at TEXT NOT NULL DEFAULT '', decision_note TEXT NOT NULL DEFAULT '', UNIQUE(learner_id,offering_id)
);
CREATE TABLE IF NOT EXISTS grade_scales (
  id TEXT PRIMARY KEY, term_id TEXT NOT NULL REFERENCES academic_terms(id) ON DELETE CASCADE,
  letter TEXT NOT NULL, min_score REAL NOT NULL, max_score REAL NOT NULL, grade_point REAL NOT NULL,
  is_passing INTEGER NOT NULL DEFAULT 1 CHECK(is_passing IN (0,1)), sort_order INTEGER NOT NULL DEFAULT 0,
  UNIQUE(term_id,letter)
);
CREATE TABLE IF NOT EXISTS grade_components (
  id TEXT PRIMARY KEY, offering_id TEXT NOT NULL REFERENCES course_offerings(id) ON DELETE CASCADE,
  name TEXT NOT NULL, weight REAL NOT NULL, max_score REAL NOT NULL,
  created_by TEXT NOT NULL REFERENCES users(id), created_at TEXT NOT NULL, UNIQUE(offering_id,name)
);
CREATE TABLE IF NOT EXISTS grade_entries (
  id TEXT PRIMARY KEY, component_id TEXT NOT NULL REFERENCES grade_components(id) ON DELETE CASCADE,
  learner_id TEXT NOT NULL REFERENCES users(id) ON DELETE CASCADE,
  score REAL NOT NULL, feedback TEXT NOT NULL DEFAULT '', updated_by TEXT NOT NULL REFERENCES users(id),
  updated_at TEXT NOT NULL, UNIQUE(component_id,learner_id)
);
CREATE TABLE IF NOT EXISTS final_grades (
  id TEXT PRIMARY KEY, learner_id TEXT NOT NULL REFERENCES users(id) ON DELETE CASCADE,
  offering_id TEXT NOT NULL REFERENCES course_offerings(id) ON DELETE CASCADE,
  numeric_score REAL NOT NULL, letter_grade TEXT NOT NULL, grade_point REAL NOT NULL,
  status TEXT NOT NULL DEFAULT 'draft' CHECK(status IN ('draft','published')),
  calculated_at TEXT NOT NULL, published_at TEXT NOT NULL DEFAULT '', UNIQUE(learner_id,offering_id)
);
CREATE TABLE IF NOT EXISTS advisor_assignments (
  id TEXT PRIMARY KEY, term_id TEXT NOT NULL REFERENCES academic_terms(id) ON DELETE CASCADE,
  lecturer_id TEXT NOT NULL REFERENCES users(id) ON DELETE CASCADE,
  learner_id TEXT NOT NULL REFERENCES users(id) ON DELETE CASCADE,
  assigned_at TEXT NOT NULL, UNIQUE(term_id,learner_id)
);
