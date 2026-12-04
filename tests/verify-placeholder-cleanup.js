#!/usr/bin/env node
'use strict';
const fs = require('node:fs');
const path = require('node:path');
const root = path.resolve(__dirname, '..');
const read = file => fs.readFileSync(path.join(root, file), 'utf8');
const intelligenceHtml = read('intelligence.html');
const intelligenceJs = read('js/intelligence.js');
const academicManagement = read('js/academic-management.js');
const role = read('js/role-portal.js');
const motionCss = read('css/editorial-motion.css');
const seed = read('js/course-data.js');
const courseDataMatch = seed.match(/window\.JWL_COURSE_DATA\s*=\s*(\[[\s\S]*\])\s*;/);
const courseChapters = courseDataMatch ? JSON.parse(courseDataMatch[1]) : [];
const checks = [
  ['Functional Dependency attributes start empty', /id="fd-attributes"[^>]*><\/textarea>/.test(intelligenceHtml)],
  ['Functional Dependency dependencies start empty', /id="fd-dependencies"[^>]*><\/textarea>/.test(intelligenceHtml)],
  ['FD examples are visible as placeholders, not entered values', intelligenceHtml.includes('placeholder="Contoh: NIM, Nama_Mahasiswa') && !intelligenceHtml.includes('id="fd-attributes" rows="2">NIM')],
  ['FD sample is explicitly labeled and manually loaded', intelligenceHtml.includes('id="fd-load-example"') && intelligenceHtml.includes('Muat contoh relasi') && intelligenceJs.includes("$('#fd-load-example').onclick=")],
  ['FD sample can be cleared explicitly', intelligenceHtml.includes('id="fd-clear"') && intelligenceJs.includes("$('#fd-clear').onclick=")],
  ['FD analysis rejects empty inputs instead of silently using a sample', intelligenceJs.includes('if(!attrs.length||!fdLines.length)') && intelligenceJs.includes('Masukkan atribut dan functional dependencies')],
  ['Academic Term form no longer pre-fills Semester IV', !academicManagement.includes('value="Semester IV · Sistem Informasi"')],
  ['Academic Term form no longer pre-fills academic year', !academicManagement.includes('value="2026/2027"')],
  ['Academic Term form no longer pre-fills semester label IV', !academicManagement.includes('value="IV"')],
  ['Academic Term form no longer pre-fills program study', !academicManagement.includes('value="Sistem Informasi"')],
  ['Academic Term examples remain as placeholders', academicManagement.includes('placeholder="Contoh: Semester Ganjil Sistem Informasi"') && academicManagement.includes('placeholder="Contoh: 2026/2027"') && academicManagement.includes('placeholder="Contoh: III"') && academicManagement.includes('placeholder="Contoh: Sistem Informasi"')],
  ['Academic Term period selection requires an explicit choice', academicManagement.includes("option('','Pilih periode')") && academicManagement.includes("option('Antara','Antara'),'required')")],
  ['Course Offering section no longer defaults to A', !academicManagement.includes('value="A"') && academicManagement.includes('placeholder="Contoh: A"')],
  ['Hero chart uses caller-supplied data values', role.includes('Array.isArray(options.visualBars)') && role.includes('visualBars.map((item,index)')],
  ['Learner course meters are derived from recorded per-course progress', role.includes('const tracked = progress.byCourse[course.id]') && /<progress[^>]*value="\$\{tracked\.pct\}"/.test(role) && role.includes('Progres belum tersedia')],
  ['Lecturer hero chart is derived from per-course grading completion', role.includes('const courseReviewBars=list.map(course=>') && role.includes('visualBars:courseReviewBars')],
  ['Fixed sample hero bar heights are removed', !role.includes('[34,58,43,83,66,100,74]')],
  ['Fixed sample course-art bar heights are removed', !role.includes('[28,55,75,45,95]') && !role.includes('ed-course-art-bars')],
  ['Data-derived hero bars do not animate away from their actual values', /\.ed-mini-bars\[data-data-chart="true"\] i\s*\{\s*animation:\s*none;\s*transform:\s*none\s*;?\s*\}/.test(motionCss)],
  ['Hero chart exposes a semantic label and empty-data state', role.includes('role="img" aria-label="${visualBars.length') && role.includes('ed-mini-bars-empty')],
  ['First Steps achievement depends on a recorded workspace visit', role.includes("state.history.some(item=>item.userId===user.id&&item.page!=='achievements')") && role.includes("['First Steps','Mengunjungi ruang akademik','✓',visitedWorkspace]") && !role.includes("['First Steps','Membuka ruang akademik','✓',true]")],
  ['Intentional demo accounts remain available with the chosen names', role.includes("name:'Ibnu Fajril Huda'") && role.includes("name:'Angga Pramadjaya, S.Kom., M.M., M.Kom.'") && role.includes("email:'admin@academichub.local'")],
  ['Functional empty states remain in the Learner portal', role.includes("empty('Belum ada materi yang dipublikasikan'") && role.includes("empty('Belum ada tugas aktif'") && role.includes('Belum ada agenda mendatang.')],
  ['RPS course structure remains intact: 21 chapters, all 21 with active Learning Steps', courseChapters.length===21 && courseChapters.filter(chapter=>Array.isArray(chapter.steps)&&chapter.steps.length>0).length===21 && courseChapters.filter(chapter=>(!Array.isArray(chapter.steps)||chapter.steps.length===0)&&Array.isArray(chapter.topics)&&chapter.summary).length===0]
];
let failed = 0;
for (const [name, ok] of checks) {
  console.log(`${ok ? 'PASS' : 'FAIL'} ${name}`);
  if (!ok) failed++;
}
console.log(`Placeholder cleanup verification: ${checks.length - failed}/${checks.length} PASS`);
if (failed) process.exit(1);
