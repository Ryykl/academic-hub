/* Academic Hub v0.9.15 — RPS agenda normalization.
   The user-approved planning rule is 7 agenda slots per SKS (3 SKS = 21; 2 SKS = 14).
   Source rows remain untouched; missing and duplicate meeting numbers are surfaced explicitly.
*/
(function (global) {
  'use strict';

  function expectedCount(course) {
    const sks = Number(course && course.sks);
    if (Number.isFinite(sks) && sks > 0) return Math.round(sks * 7);
    return Array.isArray(course && course.meetings) ? course.meetings.length : 0;
  }

  function meetingNumber(row) {
    const value = Number(Array.isArray(row) ? row[1] : NaN);
    return Number.isInteger(value) && value > 0 ? value : null;
  }

  function slots(course) {
    const total = expectedCount(course);
    const grouped = new Map();
    const sourceRows = Array.isArray(course && course.meetings) ? course.meetings : [];
    sourceRows.forEach(row => {
      const number = meetingNumber(row);
      if (!number || number > total) return;
      if (!grouped.has(number)) grouped.set(number, []);
      grouped.get(number).push(row);
    });

    return Array.from({ length: total }, (_, index) => {
      const number = index + 1;
      const entries = grouped.get(number) || [];
      const weeks = [...new Set(entries.map(row => row[0]).filter(value => value !== null && value !== undefined && value !== ''))];
      return {
        courseId: course && course.id,
        meetingNo: number,
        entries,
        mapped: entries.length > 0,
        duplicate: entries.length > 1,
        week: weeks.length === 1 ? weeks[0] : (weeks.length > 1 ? weeks.join(' / ') : null),
        weeks,
        topic: entries.length ? entries.map(row => String(row[3] || '').trim()).filter(Boolean) : [],
        sourceRowCount: entries.length
      };
    });
  }

  function summary(course) {
    const agenda = slots(course);
    const mapped = agenda.filter(slot => slot.mapped).length;
    const duplicate = agenda.filter(slot => slot.duplicate).map(slot => slot.meetingNo);
    const missing = agenda.filter(slot => !slot.mapped).map(slot => slot.meetingNo);
    return {
      expected: agenda.length,
      mapped,
      missing,
      duplicate,
      sourceRows: Array.isArray(course && course.meetings) ? course.meetings.length : 0
    };
  }

  global.AH_RPS_AGENDA = Object.freeze({ expectedCount, meetingNumber, slots, summary });
})(window);
