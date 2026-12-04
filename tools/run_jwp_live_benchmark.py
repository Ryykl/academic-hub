import argparse
from collections import Counter
import json
import re
import sqlite3
import sys
from datetime import datetime, timezone
from pathlib import Path
from time import monotonic
from urllib.parse import unquote
from unittest.mock import patch

ROOT = Path(__file__).resolve().parents[1]
sys.path.insert(0, str(ROOT))
import local_ai

BENCHMARK = ROOT / 'sources/ai_knowledge/jwp_reasoning_benchmark_78.json'
LEARNER = {'id': 'benchmark-learner', 'role': 'learner'}
CASE_TYPES = ('conceptual_reasoning', 'code_reasoning', 'source_reasoning', 'conflict_or_abstention')
SMOKE = ('concept-09', 'code-02', 'source-21', 'conflict-08', 'abstain-02', 'conflict-13')
MAPPING_NOTICES = {'rps-meeting-7-unmapped', 'rps-meeting-14-unmapped', 'rps-meeting-10-duplicate'}
REVIEW_PROMPTS = {
    'conceptual_reasoning': 'Cocokkan definisi, contoh, dan hubungan dengan materi sebelumnya terhadap langkah belajarnya.',
    'code_reasoning': 'Cocokkan alur kode, lingkungan eksekusi, dependensi, dan status sumber. Periksa pembedaan lint, kompilasi, dan eksekusi.',
    'source_reasoning': 'Periksa nama dokumen, halaman atau slide, serta pembedaan materi dosen dan Learning Steps.',
    'conflict_or_abstention': 'Periksa bahwa jawaban menjelaskan konflik yang didukung bukti atau menyebut informasi yang belum tersedia.',
}


def select_cases(limit, all_cases, types):
    catalog = json.loads(BENCHMARK.read_text(encoding='utf-8'))
    cases = catalog['cases']
    if len(cases) != catalog['count'] or len(cases) != len({case['id'] for case in cases}):
        raise ValueError('Jumlah atau ID kasus benchmark tidak konsisten.')
    selected = [case for case in cases if case['type'] in types]
    if all_cases:
        return selected
    priority = {case_id: index for index, case_id in enumerate(SMOKE)}
    return sorted(selected, key=lambda case: priority.get(case['id'], len(priority)))[:limit]


def benchmark_db():
    con = sqlite3.connect(':memory:')
    con.row_factory = sqlite3.Row
    con.execute('PRAGMA foreign_keys=ON')
    con.executescript('''
        CREATE TABLE courses(id TEXT PRIMARY KEY,name TEXT);
        CREATE TABLE users(id TEXT PRIMARY KEY,role TEXT);
        CREATE TABLE enrollments(user_id TEXT,course_id TEXT,status TEXT);
        INSERT INTO courses VALUES('JWP','Java Web Programming');
        INSERT INTO users VALUES('benchmark-learner','learner');
        INSERT INTO enrollments VALUES('benchmark-learner','JWP','active');
    ''')
    local_ai.init(con)
    return con


def code_prompt(con, case):
    question = case['question']
    fixture_id = case.get('codeExampleId')
    if not fixture_id:
        return question, None
    fixture = con.execute('SELECT * FROM ai_code_examples WHERE id=?', (fixture_id,)).fetchone()
    if not fixture:
        return question, None
    files = json.loads(fixture['files_json'] or '{}')
    header = f"Bahasa: {fixture['language']}. Runtime: {fixture['runtime']}. Status sumber: {fixture['source_status']}."
    excerpt = '\n\n'.join(
        f"File {name}\n```{fixture['language']}\n{code[:450]}\n```"
        for name, code in list(files.items())[:3]
    )
    return f'{question}\n\n{header}\n\n{excerpt}', fixture


def file_name(reference):
    reference = re.sub(r'^PPT Dosen\s*·\s*', '', reference, flags=re.I)
    match = re.match(r'^(.+?\.(?:pdf|pptx))\b', reference, re.I)
    return match[1].casefold() if match else reference.casefold()


def source_projection(source):
    return {key: source.get(key) for key in (
        'sourceId', 'sourceType', 'source', 'page', 'reference', 'sourceStatus',
        'evidenceStatus', 'moduleIds', 'sourceLink', 'sourceUrl',
    )}


def evidence_checks(con, case, result, fixture, model_called):
    evidence = result.get('sources') or []
    by_id = {item.get('sourceId'): item for item in evidence}
    expected = case.get('expectedSourceIds', [])
    checks = {}
    details = {}
    if expected:
        checks['learning_step_source'] = all(
            by_id.get(source_id, {}).get('sourceType') == 'Learning Steps' for source_id in expected
        )
    if case['moduleId'] is not None:
        checks['selected_module'] = result.get('moduleId') == case['moduleId']
    if case['type'] == 'code_reasoning':
        checks['fixture_and_provenance'] = bool(fixture and fixture['module_id'] == case['moduleId']
                                              and fixture['runtime'] and fixture['source_status'])
        details['codeFixture'] = {key: fixture[key] for key in ('id', 'language', 'runtime', 'source_status')} if fixture else None
        details['exactStructuredExampleRetrieved'] = case['codeExampleId'] in by_id
        if details['exactStructuredExampleRetrieved'] and fixture:
            source = by_id[case['codeExampleId']]
            checks['returned_code_provenance'] = (source.get('sourceStatus') == fixture['source_status']
                                                  and fixture['runtime'] in source.get('excerpt', ''))
    if case['type'] == 'source_reasoning':
        document_types = {'PPT dosen', 'RPS'}
        indexed = {file_name(row['source_name']) for row in con.execute(
            "SELECT source_name FROM ai_knowledge_sources WHERE course_id='JWP' AND source_type IN ('PPT dosen','RPS')"
        )}
        expected_files = {file_name(item) for item in case.get('expectedSourceFiles', [])}
        direct_documents = [item for item in evidence if item.get('sourceType') in document_types]
        direct_sources = {file_name(item['source']) for item in direct_documents}
        checks['lecturer_ppt_distinct_from_learning_steps'] = any(item.get('sourceType') == 'PPT dosen' for item in evidence)
        checks['mapped_documents_indexed'] = expected_files <= indexed
        checks['one_direct_reference_per_mapped_file'] = direct_sources == expected_files and len(direct_documents) == len(expected_files)
        checks['mapped_documents_open'] = True
        for item in direct_documents:
            opened = local_ai.source_detail(con, LEARNER, unquote(item['sourceLink'].rsplit('/', 1)[1]))['source']
            if (not opened['documentUrl'] or not opened['text'].strip()
                    or opened['page'] != item['page'] or opened['sourceType'] != item['sourceType']):
                checks['mapped_documents_open'] = False
        details['notInDirectEvidence'] = sorted(expected_files - direct_sources)
    if case['id'].startswith('abstain-'):
        checks['evidence_boundary'] = result.get('evidenceStatus') == 'insufficient' and not result.get('grounded') and not model_called
    elif case['id'] == 'conflict-08':
        found = {notice['code'] for notice in result.get('sourceNotices', [])}
        checks['rps_mapping_notices'] = MAPPING_NOTICES <= found
    elif case['id'].startswith('conflict-'):
        checks['evidence_for_reviewer'] = bool(evidence) and result.get('evidenceStatus') != 'insufficient'
    if model_called:
        checks['citation_indices'] = result.get('citationStatus') == 'valid_indices'
    return checks, details


def run_case(con, case, mode):
    started = monotonic()
    model_called = []
    model_error = None
    question, fixture = code_prompt(con, case)
    payload = {'courseId': 'JWP', 'moduleId': case.get('moduleId'), 'question': question}
    actual_chat = local_ai._ollama_chat

    def call_model(messages):
        nonlocal model_error
        if mode == 'live':
            try:
                result = actual_chat(messages)
            except local_ai.ModelUnavailable as exc:
                model_error = exc.reason
                raise
        else:
            result = ('Respon penanda uji untuk pemeriksaan referensi [S1].', {})
        model_called.append(True)
        return result

    record = {key: case.get(key) for key in ('id', 'type', 'moduleId', 'question', 'assertion')}
    record['reviewPrompt'] = REVIEW_PROMPTS[case['type']]
    try:
        with patch.object(local_ai, '_ollama_chat', side_effect=call_model):
            result = local_ai.chat(con, LEARNER, payload)
        checks, details = evidence_checks(con, case, result, fixture, bool(model_called))
        outcome = 'passed' if all(checks.values()) else 'failed'
        if mode == 'live' and result.get('mode') == 'evidence' and result.get('evidenceStatus') != 'insufficient':
            outcome = 'blocked'
        record.update(
            status=outcome, checks=checks, details=details,
            evidenceStatus=result.get('evidenceStatus'), citationStatus=result.get('citationStatus'),
            sources=[source_projection(source) for source in (result.get('sources') or [])],
            sourceNotices=result.get('sourceNotices') or [], answerMode=result.get('mode'),
            modelGenerated=mode == 'live' and bool(model_called),
            humanReview='pending' if mode == 'live' and model_called else 'no_generated_answer',
        )
        if mode == 'live':
            record['answer'] = result.get('answer')
            record['usage'] = result.get('usage')
            if model_error:
                record['modelError'] = model_error
    except (RuntimeError, ValueError, sqlite3.Error) as exc:
        record.update(status='error', error=str(exc), modelGenerated=False, humanReview='no_generated_answer')
    record['seconds'] = round(monotonic() - started, 3)
    return record


def probe_evidence_only(con):
    query = {'courseId': 'JWP', 'moduleId': 9, 'question': 'Apa itu CSS box model?'}
    with patch.object(local_ai, '_ollama_chat') as called:
        with patch.object(local_ai, 'status', return_value={'available': False, 'modelInstalled': False}):
            result = local_ai.search(con, LEARNER, query)
            rps = local_ai.search(con, LEARNER, {
                'courseId': 'JWP',
                'question': 'Pada halaman 14 RPS Java Web Programming, bagaimana agenda konfigurasi IDE NetBeans dan web server Tomcat?',
            })
            ppt = local_ai.search(con, LEARNER, {
                'courseId': 'JWP', 'moduleId': 3, 'question': 'Apa isi PPT PHP slide 2 dan contoh perintah echo?',
            })
    unavailable = local_ai.ModelUnavailable('Layanan Ollama dimatikan untuk uji fallback.')
    with patch.object(local_ai, '_ollama_chat', side_effect=unavailable):
        fallback = local_ai.chat(con, LEARNER, query)
    checks = {
        'search_without_generation': not called.called and bool(result['sources']) and result.get('mode') == 'evidence',
        'fallback_without_generation': bool(fallback['sources']) and not fallback.get('grounded')
                                       and fallback.get('fallbackReason') == 'model_unavailable',
    }
    controls = (
        ('exact_rps_page', rps, 'RPS', 14, 'documentUrl', '/api/ai/documents/'),
        ('exact_ppt_slide', ppt, 'PPT dosen', 2, 'documentUrl', '/api/ai/documents/'),
        ('exact_learning_step', result, 'Learning Steps', 4, 'learningStepUrl', '/index.html#lesson=9:3'),
    )
    for check, retrieved, source_type, page, action, prefix in controls:
        located = next((source for source in retrieved['sources']
                        if source['sourceType'] == source_type and source['page'] == page), None)
        locator = (located or {}).get('sourceLink', '')
        if not locator.startswith('/api/ai/sources/'):
            checks[check] = False
            continue
        try:
            opened = local_ai.source_detail(con, LEARNER, unquote(locator.rsplit('/', 1)[1]))['source']
        except (PermissionError, ValueError, sqlite3.Error):
            checks[check] = False
            continue
        checks[check] = bool(opened['text'].strip() and opened['page'] == page
                             and opened['sourceType'] == source_type and (opened.get(action) or '').startswith(prefix))
        if source_type == 'RPS':
            checks[check] = checks[check] and opened['documentUrl'].endswith(f'#page={page}')
    return checks


def main(argv=None):
    parser = argparse.ArgumentParser(description='Evaluasi 78 kasus Java Web Programming pada Academic Hub.')
    parser.add_argument('--mode', choices=('evidence', 'live'), default='live', help='Uji kontrak deterministik atau generasi Ollama lokal.')
    parser.add_argument('--limit', type=int, default=6, help='Jumlah kasus smoke jika --all tidak digunakan (default 6).')
    parser.add_argument('--all', action='store_true', help='Evaluasi semua kasus jenis yang dipilih.')
    parser.add_argument('--types', default=','.join(CASE_TYPES), help='Jenis kasus dipisahkan koma.')
    parser.add_argument('--output', type=Path, help='Lokasi JSON. Default di folder reports/.')
    args = parser.parse_args(argv)
    types = {part.strip() for part in args.types.split(',') if part.strip()}
    if args.limit < 1 or not types or types - set(CASE_TYPES):
        parser.error('Gunakan jumlah positif dan jenis benchmark yang tersedia.')
    cases = select_cases(args.limit, args.all, types)
    stamp = datetime.now(timezone.utc)
    output = args.output or ROOT / 'reports' / f'JWP_{args.mode.upper()}_BENCHMARK_{stamp:%Y%m%dT%H%M%S%fZ}.json'
    summary = {
        'schemaVersion': '2.0', 'evaluatedAtUtc': stamp.isoformat(),
        'mode': args.mode, 'model': local_ai.OLLAMA_MODEL, 'requested': len(cases),
        'note': 'Pemeriksaan otomatis mengukur dukungan sumber dan kontrak. Kualitas isi jawaban model memerlukan penilaian manusia.',
        'humanReviewRequired': True,
    }
    availability = local_ai.status() if args.mode == 'live' else None
    if availability and not availability.get('modelInstalled'):
        summary['availability'] = {key: availability.get(key) for key in ('available', 'modelInstalled', 'error')}
        summary['status'] = 'blocked'
        summary['blocker'] = 'ollama_unreachable' if not availability.get('available') else 'model_missing'
        results = [{'id': case['id'], 'type': case['type'], 'status': 'skipped', 'modelGenerated': False} for case in cases]
        print(f"Generasi lokal tertahan ({summary['blocker']}).")
    else:
        results = []
        con = benchmark_db()
        try:
            for index, case in enumerate(cases, 1):
                print(f"[{index}/{len(cases)}] Menguji {case['id']}...", flush=True)
                result = run_case(con, case, args.mode)
                results.append(result)
                error = f" · {result['modelError']}" if result.get('modelError') else ''
                print(f"{result['id']:12} {result['status']:7} {result.get('evidenceStatus', ''):13} {result['seconds']}s{error}", flush=True)
            if args.mode == 'evidence':
                summary['controls'] = probe_evidence_only(con)
        finally:
            con.close()
        failed = any(result['status'] != 'passed' for result in results) or not all(summary.get('controls', {}).values())
        summary['status'] = 'issues_found' if failed else 'completed'
    summary['results'] = results
    summary['counts'] = dict(sorted(Counter(result['status'] for result in results).items()))
    summary['byType'] = {kind: dict(sorted(Counter(result['status'] for result in results if result['type'] == kind).items())) for kind in CASE_TYPES if kind in types}
    summary['modelGenerated'] = sum(result['modelGenerated'] for result in results)
    summary['humanReviewPending'] = sum(result.get('humanReview') == 'pending' for result in results)
    scored = [result['details'] for result in results if 'details' in result]
    code_results = [item['exactStructuredExampleRetrieved'] for item in scored if 'exactStructuredExampleRetrieved' in item]
    source_results = [not item['notInDirectEvidence'] for item in scored if 'notInDirectEvidence' in item]
    summary['diagnostics'] = {
        'exactCodeExamples': {'found': sum(code_results), 'cases': len(code_results)},
        'allMappedFilesInDirectEvidence': {'found': sum(source_results), 'cases': len(source_results)},
    }
    output.parent.mkdir(parents=True, exist_ok=True)
    output.write_text(json.dumps(summary, ensure_ascii=False, indent=2) + '\n', encoding='utf-8')
    print(f"Laporan {output} · {summary['counts']} · jawaban model {summary['modelGenerated']}")
    return {'completed': 0, 'issues_found': 1, 'blocked': 2}[summary['status']]


if __name__ == '__main__':
    sys.exit(main())
