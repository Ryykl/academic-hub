(() => {
  'use strict';

  function create({ userId, initialProgress, normalizeKey, readProgress, sendOperation, onChange }) {
    const prefix = `academicHub.learningProgress.v1.${encodeURIComponent(userId)}.`;
    const volatile = new Map();
    let storageReadable = true;
    let progress = normalize(initialProgress);
    let draining = null;
    let refreshing = null;
    let refreshQueued = false;
    let failure = null;
    let refreshFailure = null;
    let confirmedRequests = 0;
    let retryTimer = null;
    let retryDelay = 1000;

    function normalize(value) {
      const input = value || {};
      const stepRevisions = {};
      for (const [key, revision] of Object.entries(input.stepRevisions || {})) {
        const normalized = normalizeKey(key);
        if (normalized) stepRevisions[normalized] = Math.max(stepRevisions[normalized] || 0, revision);
      }
      return {
        version: 2,
        revision: input.revision || 0,
        stepRevisions,
        positionRevision: input.positionRevision || 0,
        completed: [...new Set((input.completed || []).map(normalizeKey).filter(Boolean))],
        lastActive: input.lastActive || null,
        lastActiveStepId: input.lastActiveStepId || null,
        chapterLastStep: input.chapterLastStep || {},
        chapterLastStepIds: input.chapterLastStepIds || {}
      };
    }

    function entries() {
      const result = new Map();
      try {
        const storage = window.localStorage;
        for (let index = 0; index < storage.length; index += 1) {
          const key = storage.key(index);
          if (!key?.startsWith(prefix)) continue;
          const id = key.slice(prefix.length);
          try {
            const record = JSON.parse(storage.getItem(key));
            const operation = record?.operation;
            if (operation?.id === id && ['completion', 'position'].includes(operation.kind)) result.set(id, record);
          } catch {
            // A malformed record must not hide other queued edits.
          }
        }
        storageReadable = true;
      } catch {
        storageReadable = false;
      }
      for (const [id, record] of volatile) {
        if (record) result.set(id, record);
        else result.delete(id);
      }
      return [...result.values()].sort((a, b) => a.createdAt - b.createdAt || a.operation.id.localeCompare(b.operation.id));
    }

    function write(id, record) {
      try {
        if (record) window.localStorage.setItem(prefix + id, JSON.stringify(record));
        else window.localStorage.removeItem(prefix + id);
        volatile.delete(id);
      } catch {
        volatile.set(id, record);
      }
    }

    function save(entry) {
      write(entry.operation.id, entry);
    }

    function field({ kind, key }) {
      return kind === 'position' ? kind : key;
    }

    function chain(entry, queue) {
      const descendants = [entry];
      const ids = new Set([entry.operation.id]);
      for (const candidate of queue) {
        if (!ids.has(candidate.after)) continue;
        descendants.push(candidate);
        ids.add(candidate.operation.id);
      }
      return descendants;
    }

    function nextEntry(queue) {
      const ids = new Set(queue.map(entry => entry.operation.id));
      return queue.find(entry => !entry.conflict && !ids.has(entry.after));
    }

    function getState() {
      const queue = entries();
      const completed = new Set(progress.completed);
      const ignored = new Set();
      const conflicts = queue.filter(entry => entry.conflict).map(entry => {
        const affected = chain(entry, queue);
        for (const record of affected) ignored.add(record.operation.id);
        const { id, key } = entry.operation;
        return {
          id,
          key,
          completed: affected.at(-1).operation.completed,
          currentCompleted: completed.has(key)
        };
      });
      const projected = {
        ...progress,
        chapterLastStep: { ...progress.chapterLastStep },
        chapterLastStepIds: { ...progress.chapterLastStepIds }
      };
      for (const { operation } of queue) {
        if (ignored.has(operation.id)) continue;
        if (operation.kind === 'completion') {
          if (operation.completed) completed.add(operation.key);
          else completed.delete(operation.key);
        } else {
          const { chapterId, stepIndex, stepId } = operation;
          projected.lastActive = { chapterId, stepIndex };
          projected.lastActiveStepId = stepId;
          projected.chapterLastStep[chapterId] = stepIndex;
          if (stepId) projected.chapterLastStepIds[chapterId] = stepId;
          else delete projected.chapterLastStepIds[chapterId];
        }
      }
      projected.completed = [...completed];
      const storageAvailable = storageReadable && volatile.size === 0;
      const offline = window.navigator.onLine === false;
      const error = (queue.length && failure) || refreshFailure;
      let status = 'account';
      if (conflicts.length) status = 'conflict';
      else if (queue.length) {
        if (!storageAvailable || (failure && !offline)) status = 'error';
        else if (draining && !offline) status = 'saving';
        else if (refreshFailure && !offline) status = 'error';
        else status = 'local';
      } else if (refreshFailure && !offline) {
        status = 'error';
      }
      return { progress: projected, status, pending: queue.length, conflicts, storageAvailable, offline, errorStatus: error?.status || null };
    }

    function notify(savedCompletion = false) {
      const state = getState();
      if (onChange) onChange(state, savedCompletion);
      return state;
    }

    function enqueue(operation, previous = null) {
      const id = window.crypto.randomUUID?.() || Array.from(
        window.crypto.getRandomValues(new Uint8Array(16)),
        value => value.toString(16).padStart(2, '0')
      ).join('');
      save({
        operation: { ...operation, id, baseRevision: progress.revision },
        after: previous?.operation.id || null,
        createdAt: Math.max(Date.now(), previous ? previous.createdAt + 1 : 0)
      });
      return id;
    }

    function setCompletion(key, completed) {
      const canonical = normalizeKey(key);
      if (!canonical) return false;
      const previous = entries().findLast(entry => field(entry.operation) === canonical);
      enqueue({ kind: 'completion', key: canonical, completed: Boolean(completed) }, previous);
      const saved = notify().storageAvailable;
      void drain();
      return saved;
    }

    function setPosition(chapterId, stepIndex, stepId = null) {
      const { progress: current, storageAvailable } = getState();
      if (current.lastActive?.chapterId === chapterId && current.lastActive.stepIndex === stepIndex &&
          current.lastActiveStepId === stepId && current.chapterLastStep[chapterId] === stepIndex) return storageAvailable;
      const previous = entries().findLast(entry => entry.operation.kind === 'position');
      enqueue({ kind: 'position', chapterId, stepIndex, stepId }, previous);
      const saved = notify().storageAvailable;
      void drain();
      return saved;
    }

    function accept(value, learnerId) {
      if (learnerId !== undefined && learnerId !== userId) {
        const error = new Error('Akun progres telah berubah.');
        error.status = 403;
        throw error;
      }
      if (value !== null && (!value || typeof value !== 'object' || !Array.isArray(value.completed))) {
        throw new Error('Data progres dari server tidak dapat dibaca.');
      }
      const next = normalize(value);
      if (next.revision >= progress.revision) progress = next;
    }

    function settle(id, operationRevision) {
      for (const entry of entries()) {
        if (entry.after !== id) continue;
        const operation = { ...entry.operation };
        if (Number.isSafeInteger(operationRevision)) {
          // Rebase onto the parent's receipt, even if a later edit is already on the server.
          operation.baseRevision = Math.max(operation.baseRevision, operationRevision);
        }
        save({ ...entry, operation, after: null });
      }
      write(id, null);
    }

    function stopRetry() {
      if (retryTimer !== null) window.clearTimeout(retryTimer);
      retryTimer = null;
    }

    function scheduleRetry(error) {
      if (retryTimer !== null || window.navigator.onLine === false || !window.setTimeout) return;
      if (error.status && error.status !== 408 && error.status !== 429 && error.status < 500) return;
      retryTimer = window.setTimeout(() => {
        retryTimer = null;
        void drain();
      }, retryDelay);
      retryDelay = Math.min(retryDelay * 2, 30000);
    }

    async function drainQueue() {
      while (window.navigator.onLine !== false) {
        const entry = nextEntry(entries());
        if (!entry) return;
        const { operation } = entry;
        let savedCompletion = false;
        try {
          const result = await sendOperation(operation, userId);
          if (!result?.ok || !Number.isSafeInteger(result.operationRevision) || result.progress === null) {
            throw new Error('Konfirmasi penyimpanan progres tidak dapat dibaca.');
          }
          accept(result.progress, result.learnerId);
          confirmedRequests += 1;
          refreshFailure = null;
          settle(operation.id, result.operationRevision);
          failure = null;
          retryDelay = 1000;
          stopRetry();
          savedCompletion = operation.kind === 'completion';
        } catch (error) {
          if (error.status !== 409 || !Object.hasOwn(error, 'progress')) throw error;
          accept(error.progress, error.learnerId);
          confirmedRequests += 1;
          refreshFailure = null;
          if (operation.kind === 'position') {
            settle(operation.id);
          } else {
            const affected = chain(entry, entries());
            if (affected.at(-1).operation.completed === progress.completed.includes(operation.key)) {
              for (const record of affected.reverse()) write(record.operation.id, null);
            } else {
              save({ ...entry, conflict: true });
            }
          }
        }
        notify(savedCompletion);
      }
    }

    function drain() {
      if (draining || window.navigator.onLine === false) return draining;
      if (!nextEntry(entries())) return null;
      failure = null;
      draining = Promise.resolve().then(() => {
        const locks = window.navigator.locks;
        return locks ? locks.request(`${prefix}send`, drainQueue) : drainQueue();
      }).catch(error => {
        failure = error;
        scheduleRetry(error);
      }).finally(() => {
        draining = null;
        notify();
      });
      notify();
      return draining;
    }

    function refresh() {
      if (window.navigator.onLine === false) return null;
      if (refreshing) {
        refreshQueued = true;
        return refreshing;
      }
      const startedAfter = confirmedRequests;
      refreshing = Promise.resolve().then(() => readProgress(userId)).then(result => {
        if (!result?.ok) throw new Error('Status progres tidak dapat dibaca.');
        accept(result.progress, result.learnerId);
        confirmedRequests += 1;
        refreshFailure = null;
        return notify();
      }).catch(error => {
        if (startedAfter === confirmedRequests) refreshFailure = error;
        return notify();
      }).finally(() => {
        refreshing = null;
        if (refreshQueued) {
          refreshQueued = false;
          void refresh();
        }
      });
      return refreshing;
    }

    function retry() {
      stopRetry();
      failure = null;
      for (const [id, record] of [...volatile]) write(id, record);
      const next = drain();
      const read = refresh();
      if (!next) notify();
      return next || read;
    }

    function resolveConflict(id, useLocal) {
      const queue = entries();
      const entry = queue.find(record => record.operation.id === id && record.conflict);
      if (!entry) return false;
      const affected = chain(entry, queue);
      if (useLocal) {
        const { key, completed } = affected.at(-1).operation;
        enqueue({ kind: 'completion', key, completed });
      }
      for (const record of affected.reverse()) write(record.operation.id, null);
      notify();
      void retry();
      return true;
    }

    window.addEventListener('online', retry);
    window.addEventListener('offline', () => notify());
    window.addEventListener('focus', retry);
    window.addEventListener('storage', event => {
      if (event.key !== null && !event.key.startsWith(prefix)) return;
      notify();
      if (event.key === null || event.oldValue !== null) void refresh();
      if (!failure && retryTimer === null) void drain();
    });
    window.document.addEventListener('visibilitychange', () => {
      if (!window.document.hidden) void retry();
    });
    void Promise.resolve().then(drain);

    return { getState, setCompletion, setPosition, retry, resolveConflict, refresh };
  }

  window.AH_LEARNING_PROGRESS = Object.freeze({ create });
})();
