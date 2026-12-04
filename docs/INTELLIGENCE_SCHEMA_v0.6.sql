-- Academic Hub v0.6.0 intelligence schema
CREATE TABLE IF NOT EXISTS outcome_mappings (
 id TEXT PRIMARY KEY, course_id TEXT NOT NULL REFERENCES courses(id) ON DELETE CASCADE,
 code TEXT NOT NULL, title TEXT NOT NULL, kind TEXT NOT NULL CHECK(kind IN ('CPL','CPMK','SUB_CPMK')),
 parent_code TEXT NOT NULL DEFAULT '', description TEXT NOT NULL DEFAULT '',
 target REAL NOT NULL DEFAULT 70 CHECK(target BETWEEN 0 AND 100),
 created_by TEXT REFERENCES users(id), created_at TEXT NOT NULL, UNIQUE(course_id,code)
);
CREATE TABLE IF NOT EXISTS outcome_evidence (
 id TEXT PRIMARY KEY, mapping_id TEXT NOT NULL REFERENCES outcome_mappings(id) ON DELETE CASCADE,
 learner_id TEXT NOT NULL REFERENCES users(id) ON DELETE CASCADE,
 source_type TEXT NOT NULL, source_id TEXT NOT NULL, score REAL NOT NULL CHECK(score BETWEEN 0 AND 100),
 recorded_at TEXT NOT NULL, UNIQUE(mapping_id,learner_id,source_type,source_id)
);
CREATE TABLE IF NOT EXISTS ai_assistant_logs (
 id TEXT PRIMARY KEY, user_id TEXT NOT NULL REFERENCES users(id) ON DELETE CASCADE,
 course_id TEXT, question TEXT NOT NULL, answer TEXT NOT NULL, created_at TEXT NOT NULL
);
