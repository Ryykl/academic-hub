"""Account-scoped formative assessment for the bundled Java Web curriculum."""
from __future__ import annotations

import json
import re
from datetime import datetime

from learning_progress import curriculum, get_step, jwp_chapter_ids
from lms_management import can_access_course


ATTEMPT_ID = re.compile(r'[a-zA-Z0-9_-]{1,100}')
STEP_KEY = re.compile(r'([1-9][0-9]{0,2}):([a-zA-Z0-9_-]{1,100})')

# Assigned to the actual question order in each module's formative check.
REVIEW_STEPS = {
    1: (3, 1),
    3: (2, 4, 3, 5),
    4: (2, 3, 5, 3),
    5: (2, 3, 3, 5),
    6: (2, 2, 3, 5),
    7: (2, 2, 3, 3),
    8: (2, 4, 4, 6, 5),
    9: ('m09-s05', 'm09-selector-declaration', 'm09-box-model', 'm09-s04'),
    10: ('m10-viewport-structure', 'm10-breakpoints', 'm10-s03', 'm10-s01'),
    11: ('m11-s01', 'm11-s03', 'm11-s04', 'm11-s06'),
    12: ('m12-s04', 'm12-s04', 'm12-operator-groups', 'm12-s04'),
    13: ('m13-text-radio', 'm13-text-radio', 'm13-textarea-select', 'm13-textarea-select'),
    14: ('m14-checkbox-multiple', 'm14-s06', 'm14-s05', 'm14-object-data-term'),
    15: ('m15-array-declaration-index', 'm15-array-length-loop', 'm15-date-methods', 'm15-math-methods'),
    16: ('m16-string-methods', 'm16-string-methods', 'm16-document-object', 'm16-window-object'),
    17: ('m17-click-event', 'm17-focus-blur-change', 'm17-load-hover-events', 'm17-load-hover-events'),
    18: ('m18-submit-event-flow', 'm18-submit-event-flow', 'm18-form-values-validation', 'm18-s04'),
    19: ('m19-s03', 'm19-s03', 'm19-s04', 'm19-s04'),
    20: ('m20-web-components-container', 'm20-mvc-responsibilities', 'm20-development-environment', 'm20-war-webxml'),
    21: ('m21-servlet-lifecycle', 'm21-httpservletrequest', 'm21-s07', 'm21-s05'),
}


def init(con):
    con.execute('''CREATE TABLE IF NOT EXISTS knowledge_check_attempts (
        sequence INTEGER PRIMARY KEY,
        user_id TEXT NOT NULL REFERENCES users(id) ON DELETE CASCADE,
        attempt_id TEXT NOT NULL,
        chapter_id INTEGER NOT NULL,
        step_key TEXT NOT NULL,
        block_index INTEGER NOT NULL,
        question_index INTEGER NOT NULL,
        choice INTEGER NOT NULL,
        choice_text TEXT NOT NULL,
        question TEXT NOT NULL,
        correct INTEGER NOT NULL CHECK(correct IN (0, 1)),
        explanation TEXT NOT NULL,
        review_json TEXT NOT NULL,
        created_at TEXT NOT NULL,
        UNIQUE(user_id, attempt_id)
    )''')
    con.execute('CREATE INDEX IF NOT EXISTS knowledge_check_history ON knowledge_check_attempts(user_id, sequence)')


def require_learner(con, user):
    if not user or user.get('role') != 'learner' or not can_access_course(con, user, 'JWP'):
        raise PermissionError('Knowledge Check tersimpan tersedia untuk peserta aktif Java Web Programming.')


def questions(block):
    return block.get('questions') or ([block] if block.get('question') else [])


def locate_question(chapter_id, step_key, block_index, question_index):
    if type(chapter_id) is not int or not isinstance(step_key, str):
        raise ValueError('Langkah Knowledge Check tidak valid.')
    if chapter_id not in jwp_chapter_ids():
        # Knowledge Check tersimpan hanya berlaku untuk kurikulum Java Web.
        raise ValueError('Langkah Knowledge Check tidak valid.')
    match = STEP_KEY.fullmatch(step_key)
    if not match or int(match[1]) != chapter_id:
        raise ValueError('Langkah Knowledge Check tidak valid.')
    reference = match[2]
    found = get_step(chapter_id, int(reference), legacy=True) if reference.isdecimal() else get_step(chapter_id, None, reference)
    if not found or type(block_index) is not int or type(question_index) is not int:
        raise ValueError('Soal Knowledge Check tidak tersedia.')
    _, step_index, step_id = found
    blocks = curriculum()[chapter_id][step_index].get('blocks', [])
    if not 0 <= block_index < len(blocks) or blocks[block_index].get('type') != 'quiz':
        raise ValueError('Soal Knowledge Check tidak tersedia.')
    quiz = questions(blocks[block_index])
    if not 0 <= question_index < len(quiz):
        raise ValueError('Soal Knowledge Check tidak tersedia.')
    position = sum(len(questions(b)) for b in blocks[:block_index] if b.get('type') == 'quiz') + question_index
    return f'{chapter_id}:{step_id or step_index}', quiz[question_index], position


def followup(chapter_id, position):
    assigned = REVIEW_STEPS.get(chapter_id, ())
    if position >= len(assigned):
        return []
    reference = assigned[position]
    found = get_step(chapter_id, reference) if isinstance(reference, int) else get_step(chapter_id, None, reference)
    if not found:
        return []
    _, index, step_id = found
    step = curriculum()[chapter_id][index]
    return [{
        'chapterId': chapter_id, 'stepIndex': index, 'stepKey': f'{chapter_id}:{step_id or index}',
        'title': step['title'], 'kind': 'practice' if step['type'] in ('GUIDED', 'CHALLENGE') else 'lesson',
    }]


def public_attempt(row, position=None):
    attempt = {
        'id': row['attempt_id'], 'chapterId': row['chapter_id'], 'stepKey': row['step_key'],
        'blockIndex': row['block_index'], 'questionIndex': row['question_index'], 'choice': row['choice'],
        'choiceText': row['choice_text'], 'question': row['question'], 'correct': bool(row['correct']),
        'explanation': row['explanation'], 'createdAt': row['created_at'], 'review': json.loads(row['review_json']),
    }
    if position is not None:
        attempt['sequence'] = position
    return attempt


def history(con, user):
    require_learner(con, user)
    items = con.execute('SELECT * FROM knowledge_check_attempts WHERE user_id=? ORDER BY sequence', (user['id'],))
    return {'ok': True, 'items': [public_attempt(row, position) for position, row in enumerate(items, start=1)]}


def persisted_attempt(con, user_id, attempt_id):
    return con.execute('SELECT * FROM knowledge_check_attempts WHERE user_id=? AND attempt_id=?', (user_id, attempt_id)).fetchone()


def attempt_position(con, user_id, sequence):
    return con.execute('SELECT COUNT(*) FROM knowledge_check_attempts WHERE user_id=? AND sequence <= ?', (user_id, sequence)).fetchone()[0]


def insert_attempt(con, user_id, attempt):
    return con.execute('''INSERT INTO knowledge_check_attempts
        (user_id, attempt_id, chapter_id, step_key, block_index, question_index, choice, choice_text, question,
         correct, explanation, review_json, created_at) VALUES (?, ?, ?, ?, ?, ?, ?, ?, ?, ?, ?, ?, ?)''', (
        user_id, attempt['id'], attempt['chapterId'], attempt['stepKey'], attempt['blockIndex'],
        attempt['questionIndex'], attempt['choice'], attempt['choiceText'], attempt['question'],
        int(attempt['correct']), attempt['explanation'], json.dumps(attempt['review'], ensure_ascii=False), attempt['createdAt'],
    )).lastrowid


def submit(con, user, body, timestamp):
    require_learner(con, user)
    attempt_id = body.get('attemptId')
    if not isinstance(attempt_id, str) or not ATTEMPT_ID.fullmatch(attempt_id):
        raise ValueError('ID percobaan tidak valid.')
    chapter_id = body.get('chapterId')
    block_index = body.get('blockIndex')
    question_index = body.get('questionIndex')
    choice = body.get('choice')
    step_key, question, position = locate_question(chapter_id, body.get('stepKey'), block_index, question_index)
    if type(choice) is not int or not 0 <= choice < len(question['options']):
        raise ValueError('Pilihan jawaban tidak tersedia.')
    uid = user['id']
    saved = persisted_attempt(con, uid, attempt_id)
    if saved:
        if (saved['step_key'], saved['block_index'], saved['question_index'], saved['choice']) != (step_key, block_index, question_index, choice):
            raise ValueError('ID percobaan sudah dipakai untuk jawaban lain. Muat ulang pelajaran dan coba lagi.')
        return {'ok': True, 'attempt': public_attempt(saved, attempt_position(con, uid, saved['sequence']))}
    correct = choice == question['answer']
    attempt = {
        'id': attempt_id, 'chapterId': chapter_id, 'stepKey': step_key, 'blockIndex': block_index,
        'questionIndex': question_index, 'choice': choice, 'choiceText': question['options'][choice],
        'question': question['question'], 'correct': correct, 'explanation': question.get('explanation', ''),
        'createdAt': timestamp, 'review': [] if correct else followup(chapter_id, position),
    }
    sequence = insert_attempt(con, uid, attempt)
    attempt['sequence'] = attempt_position(con, uid, sequence)
    return {'ok': True, 'attempt': attempt}


def export_data(con):
    rows = con.execute('SELECT * FROM knowledge_check_attempts ORDER BY sequence')
    return [{'userId': row['user_id'], **public_attempt(row)} for row in rows]


def import_data(con, items):
    if not isinstance(items, list):
        raise ValueError('Format cadangan Knowledge Check tidak valid.')
    learners = {row[0] for row in con.execute("SELECT id FROM users WHERE role='learner'")}
    valid = []
    seen = set()
    for item in items:
        if not isinstance(item, dict):
            raise ValueError('Riwayat Knowledge Check dalam cadangan tidak valid.')
        uid = item.get('userId')
        attempt_id = item.get('id')
        if not isinstance(uid, str) or uid not in learners:
            continue
        if not isinstance(attempt_id, str) or not ATTEMPT_ID.fullmatch(attempt_id) or (uid, attempt_id) in seen:
            raise ValueError('ID percobaan pada cadangan Knowledge Check tidak valid.')
        chapter_id = item.get('chapterId')
        step_key = item.get('stepKey')
        match = STEP_KEY.fullmatch(step_key) if isinstance(step_key, str) else None
        if type(chapter_id) is not int or not match or int(match[1]) != chapter_id:
            raise ValueError('Langkah Knowledge Check dalam cadangan tidak valid.')
        for key in ('blockIndex', 'questionIndex', 'choice'):
            if type(item.get(key)) is not int or not 0 <= item[key] <= 100:
                raise ValueError('Pilihan atau indeks soal cadangan Knowledge Check tidak valid.')
        if type(item.get('correct')) is not bool or any(not isinstance(item.get(key), str) or len(item[key]) > 10000 for key in ('question','choiceText','explanation','createdAt')):
            raise ValueError('Jawaban pada cadangan Knowledge Check tidak valid.')
        try:
            timestamp = datetime.fromisoformat(item['createdAt'].replace('Z', '+00:00'))
        except ValueError as exc:
            raise ValueError('Waktu pada cadangan Knowledge Check tidak valid.') from exc
        if not timestamp.tzinfo:
            raise ValueError('Waktu pada cadangan Knowledge Check memerlukan zona waktu.')
        review = []
        try:
            _, _, position = locate_question(chapter_id, step_key, item['blockIndex'], item['questionIndex'])
        except ValueError:
            pass
        else:
            if not item['correct']:
                review = followup(chapter_id, position)
        seen.add((uid, attempt_id))
        valid.append((uid, {**item, 'review': review}))
    reset(con)
    for uid, item in valid:
        insert_attempt(con, uid, item)


def reset(con):
    con.execute('DELETE FROM knowledge_check_attempts')
