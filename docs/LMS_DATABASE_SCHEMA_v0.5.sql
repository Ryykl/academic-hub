-- Academic Hub v0.5.0 LMS schema. Additive to the v0.4.0 Academic Management schema.
PRAGMA foreign_keys = ON;

CREATE TABLE lms_assignments (
      id TEXT PRIMARY KEY, course_id TEXT NOT NULL REFERENCES courses(id) ON DELETE CASCADE,
      lecturer_id TEXT NOT NULL REFERENCES users(id) ON DELETE CASCADE, title TEXT NOT NULL,
      instructions TEXT NOT NULL DEFAULT '', due_at TEXT NOT NULL DEFAULT '', max_score REAL NOT NULL DEFAULT 100,
      attachment_file_id TEXT REFERENCES lms_files(id) ON DELETE SET NULL,
      status TEXT NOT NULL DEFAULT 'draft' CHECK(status IN ('draft','published','closed')),
      allow_late INTEGER NOT NULL DEFAULT 0 CHECK(allow_late IN (0,1)), created_at TEXT NOT NULL, updated_at TEXT NOT NULL
    );

CREATE TABLE lms_discussion_posts (
      id TEXT PRIMARY KEY, discussion_id TEXT NOT NULL REFERENCES lms_discussions(id) ON DELETE CASCADE,
      author_id TEXT NOT NULL REFERENCES users(id) ON DELETE CASCADE, body TEXT NOT NULL,
      parent_id TEXT REFERENCES lms_discussion_posts(id) ON DELETE SET NULL, created_at TEXT NOT NULL, edited_at TEXT NOT NULL DEFAULT ''
    );

CREATE TABLE lms_discussions (
      id TEXT PRIMARY KEY, course_id TEXT NOT NULL REFERENCES courses(id) ON DELETE CASCADE,
      author_id TEXT NOT NULL REFERENCES users(id) ON DELETE CASCADE, title TEXT NOT NULL,
      body TEXT NOT NULL, is_pinned INTEGER NOT NULL DEFAULT 0 CHECK(is_pinned IN (0,1)),
      is_locked INTEGER NOT NULL DEFAULT 0 CHECK(is_locked IN (0,1)), created_at TEXT NOT NULL, updated_at TEXT NOT NULL
    );

CREATE TABLE lms_files (
      id TEXT PRIMARY KEY, uploader_id TEXT NOT NULL REFERENCES users(id) ON DELETE CASCADE,
      course_id TEXT REFERENCES courses(id) ON DELETE CASCADE, original_name TEXT NOT NULL,
      stored_name TEXT NOT NULL UNIQUE, mime_type TEXT NOT NULL, size_bytes INTEGER NOT NULL,
      sha256 TEXT NOT NULL, visibility TEXT NOT NULL DEFAULT 'course' CHECK(visibility IN ('course','private','submission')),
      created_at TEXT NOT NULL
    );

CREATE TABLE lms_materials (
      id TEXT PRIMARY KEY, course_id TEXT NOT NULL REFERENCES courses(id) ON DELETE CASCADE,
      lecturer_id TEXT NOT NULL REFERENCES users(id) ON DELETE CASCADE, title TEXT NOT NULL,
      description TEXT NOT NULL DEFAULT '', week_label TEXT NOT NULL DEFAULT '', file_id TEXT REFERENCES lms_files(id) ON DELETE SET NULL,
      external_url TEXT NOT NULL DEFAULT '', status TEXT NOT NULL DEFAULT 'draft' CHECK(status IN ('draft','published')),
      created_at TEXT NOT NULL, updated_at TEXT NOT NULL
    );

CREATE TABLE lms_notifications (
      id TEXT PRIMARY KEY, user_id TEXT NOT NULL REFERENCES users(id) ON DELETE CASCADE,
      notification_type TEXT NOT NULL, title TEXT NOT NULL, body TEXT NOT NULL,
      target_page TEXT NOT NULL DEFAULT 'lms-notifications', target_id TEXT NOT NULL DEFAULT '',
      read_at TEXT NOT NULL DEFAULT '', created_at TEXT NOT NULL
    );

CREATE TABLE lms_questions (
      id TEXT PRIMARY KEY, course_id TEXT NOT NULL REFERENCES courses(id) ON DELETE CASCADE,
      lecturer_id TEXT NOT NULL REFERENCES users(id) ON DELETE CASCADE, prompt TEXT NOT NULL,
      question_type TEXT NOT NULL CHECK(question_type IN ('single_choice','true_false','short_answer')),
      options_json TEXT NOT NULL DEFAULT '[]', answer_key_json TEXT NOT NULL,
      explanation TEXT NOT NULL DEFAULT '', points REAL NOT NULL DEFAULT 1,
      created_at TEXT NOT NULL, updated_at TEXT NOT NULL
    );

CREATE TABLE lms_quiz_answers (
      attempt_id TEXT NOT NULL REFERENCES lms_quiz_attempts(id) ON DELETE CASCADE,
      question_id TEXT NOT NULL REFERENCES lms_questions(id) ON DELETE RESTRICT,
      answer_json TEXT NOT NULL DEFAULT 'null', is_correct INTEGER, awarded_points REAL,
      feedback TEXT NOT NULL DEFAULT '', graded_by TEXT REFERENCES users(id) ON DELETE SET NULL,
      PRIMARY KEY(attempt_id,question_id)
    );

CREATE TABLE lms_quiz_attempts (
      id TEXT PRIMARY KEY, quiz_id TEXT NOT NULL REFERENCES lms_quizzes(id) ON DELETE CASCADE,
      learner_id TEXT NOT NULL REFERENCES users(id) ON DELETE CASCADE, attempt_no INTEGER NOT NULL,
      started_at TEXT NOT NULL, submitted_at TEXT NOT NULL DEFAULT '', status TEXT NOT NULL DEFAULT 'in_progress' CHECK(status IN ('in_progress','needs_review','graded','expired')),
      score REAL, max_score REAL NOT NULL, auto_score REAL NOT NULL DEFAULT 0, manual_score REAL NOT NULL DEFAULT 0,
      UNIQUE(quiz_id,learner_id,attempt_no)
    );

CREATE TABLE lms_quiz_questions (
      quiz_id TEXT NOT NULL REFERENCES lms_quizzes(id) ON DELETE CASCADE,
      question_id TEXT NOT NULL REFERENCES lms_questions(id) ON DELETE RESTRICT,
      position INTEGER NOT NULL DEFAULT 0, points REAL NOT NULL DEFAULT 1,
      PRIMARY KEY(quiz_id,question_id)
    );

CREATE TABLE lms_quizzes (
      id TEXT PRIMARY KEY, course_id TEXT NOT NULL REFERENCES courses(id) ON DELETE CASCADE,
      lecturer_id TEXT NOT NULL REFERENCES users(id) ON DELETE CASCADE, title TEXT NOT NULL,
      instructions TEXT NOT NULL DEFAULT '', duration_minutes INTEGER NOT NULL DEFAULT 20,
      available_from TEXT NOT NULL DEFAULT '', due_at TEXT NOT NULL DEFAULT '', attempts_allowed INTEGER NOT NULL DEFAULT 1,
      shuffle_questions INTEGER NOT NULL DEFAULT 0 CHECK(shuffle_questions IN (0,1)),
      status TEXT NOT NULL DEFAULT 'draft' CHECK(status IN ('draft','published','closed')),
      created_at TEXT NOT NULL, updated_at TEXT NOT NULL
    );

CREATE TABLE lms_resource_bookmarks (
      id TEXT PRIMARY KEY, user_id TEXT NOT NULL REFERENCES users(id) ON DELETE CASCADE,
      material_id TEXT NOT NULL REFERENCES lms_materials(id) ON DELETE CASCADE, created_at TEXT NOT NULL,
      UNIQUE(user_id,material_id)
    );

CREATE TABLE lms_submissions (
      id TEXT PRIMARY KEY, assignment_id TEXT NOT NULL REFERENCES lms_assignments(id) ON DELETE CASCADE,
      learner_id TEXT NOT NULL REFERENCES users(id) ON DELETE CASCADE, text_content TEXT NOT NULL DEFAULT '',
      file_id TEXT REFERENCES lms_files(id) ON DELETE SET NULL, status TEXT NOT NULL DEFAULT 'submitted' CHECK(status IN ('submitted','resubmitted','graded')),
      submitted_at TEXT NOT NULL, updated_at TEXT NOT NULL, score REAL, feedback TEXT NOT NULL DEFAULT '',
      graded_by TEXT REFERENCES users(id) ON DELETE SET NULL, graded_at TEXT NOT NULL DEFAULT '',
      UNIQUE(assignment_id,learner_id)
    );
