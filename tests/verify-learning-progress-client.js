'use strict';

const assert = require('node:assert/strict');
const { webcrypto } = require('node:crypto');
const fs = require('node:fs');
const path = require('node:path');
const vm = require('node:vm');

const code = fs.readFileSync(path.join(__dirname, '..', 'js', 'learning-progress.js'), 'utf8');
const clone = value => JSON.parse(JSON.stringify(value));

function createProgress() {
  return { version: 2, completed: [], lastActive: null,
    lastActiveStepId: null, chapterLastStep: {}, chapterLastStepIds: {}, revision: 0,
    stepRevisions: {}, positionRevision: 0 };
}

function createServer() {
  const accounts = new Map();
  const writes = [];
  const dropAcknowledgement = new Set();
  const failReads = new Set();

  function snapshot(userId) {
    return clone(accounts.get(userId)?.progress ?? null);
  }

  async function send(op, userId) {
    writes.push({ userId, ...clone(op) });
    if (!accounts.has(userId)) accounts.set(userId, { progress: createProgress(), applied: new Map() });
    const { progress, applied } = accounts.get(userId);
    if (!applied.has(op.id)) {
      const isCompletion = op.kind === 'completion';
      const previousRevision = isCompletion ? progress.stepRevisions[op.key] ?? 0 : progress.positionRevision;
      const currentValue = isCompletion ? progress.completed.includes(op.key) :
        progress.lastActive?.chapterId === op.chapterId && progress.lastActive.stepIndex === op.stepIndex;
      const requestedValue = isCompletion ? op.completed : true;
      if (previousRevision > op.baseRevision && currentValue !== requestedValue) {
        throw Object.assign(new Error('Revisi berubah'), { status: 409, progress: clone(progress), learnerId: userId });
      }
      if (currentValue !== requestedValue) {
        progress.revision += 1;
        if (isCompletion) {
          progress.completed = op.completed ? [...progress.completed, op.key] :
            progress.completed.filter(key => key !== op.key);
          progress.stepRevisions[op.key] = progress.revision;
        } else {
          progress.lastActive = { chapterId: op.chapterId, stepIndex: op.stepIndex };
          progress.lastActiveStepId = op.stepId ?? null;
          progress.chapterLastStep[op.chapterId] = op.stepIndex;
          if (op.stepId) progress.chapterLastStepIds[op.chapterId] = op.stepId;
          progress.positionRevision = progress.revision;
        }
      }
      applied.set(op.id, isCompletion ? progress.stepRevisions[op.key] ?? 0 : progress.positionRevision);
    }
    if (dropAcknowledgement.delete(userId)) throw new TypeError('Connection dropped after commit');
    return { ok: true, learnerId: userId, progress: clone(progress), operationRevision: applied.get(op.id) };
  }

  async function read(userId) {
    if (failReads.has(userId)) throw Object.assign(new Error('Server unavailable'), { status: 503 });
    return { ok: true, learnerId: userId, progress: snapshot(userId) };
  }

  return { snapshot, send, read, writes, dropAcknowledgement, failReads };
}

function createProfile() {
  return { values: new Map(), tabs: new Set() };
}

function openTab(profile, server, userId, online = true) {
  const events = new Map();
  const documentEvents = new Map();
  const on = (map, name, fn) => {
    if (!map.has(name)) map.set(name, new Set());
    map.get(name).add(fn);
  };
  const emit = (map, name, event) => map.get(name)?.forEach(fn => fn(event));
  const tab = { notify: event => emit(events, 'storage', { ...event, storageArea: browser.localStorage }) };
  const notifyOtherTabs = (key, oldValue, newValue) => {
    if (oldValue === newValue) return;
    for (const other of profile.tabs) {
      if (other !== tab) queueMicrotask(() => other.notify({ key, oldValue, newValue }));
    }
  };
  const browser = {
    console, crypto: webcrypto, navigator: { onLine: online },
    setTimeout: (...args) => setTimeout(...args).unref(), clearTimeout, queueMicrotask,
    localStorage: {
      get length() { return profile.values.size; },
      key(index) { return [...profile.values.keys()][index] ?? null; },
      getItem(key) { return profile.values.get(String(key)) ?? null; },
      setItem(key, value) {
        const oldValue = this.getItem(key);
        profile.values.set(String(key), String(value));
        notifyOtherTabs(String(key), oldValue, String(value));
      },
      removeItem(key) {
        const oldValue = this.getItem(key);
        profile.values.delete(String(key));
        notifyOtherTabs(String(key), oldValue, null);
      },
    },
    addEventListener: (name, fn) => on(events, name, fn),
    removeEventListener: (name, fn) => events.get(name)?.delete(fn),
    document: {
      visibilityState: 'visible',
      addEventListener: (name, fn) => on(documentEvents, name, fn),
      removeEventListener: (name, fn) => documentEvents.get(name)?.delete(fn),
    },
  };
  browser.window = browser;
  profile.tabs.add(tab);
  vm.runInNewContext(code, browser, { filename: 'learning-progress.js' });
  const network = action => (...args) => {
    if (!browser.navigator.onLine) return Promise.reject(new TypeError('Offline'));
    return action(...args);
  };
  const statuses = [];
  let savedCompletions = 0;
  const store = browser.AH_LEARNING_PROGRESS.create({
    userId, initialProgress: server.snapshot(userId),
    normalizeKey: key => key === '9:4' ? '9:m09-s05' : key,
    readProgress: network(account => server.read(account)),
    sendOperation: network((operation, account) => server.send(operation, account)),
    onChange: (state, savedCompletion) => {
      statuses.push(state.status);
      if (savedCompletion) savedCompletions += 1;
    },
  });
  return {
    store, statuses,
    get savedCompletions() { return savedCompletions; },
    setOnline(value) {
      browser.navigator.onLine = value;
      emit(events, value ? 'online' : 'offline', {});
    },
    focus() { emit(events, 'focus', {}); },
    close() {
      store.destroy?.();
      browser.navigator.onLine = false;
      events.clear();
      documentEvents.clear();
      profile.tabs.delete(tab);
    },
  };
}

const state = tab => tab.store.getState();
const done = tab => Array.from(state(tab).progress.completed).sort();
const userId = 'learner-test';

async function waitFor(description, predicate) {
  for (let attempt = 0; attempt < 220; attempt += 1) {
    if (predicate()) return;
    await new Promise(resolve => setTimeout(resolve, 10));
  }
  throw new Error(`Timed out: ${description}`);
}

async function testOfflineReloadAndAccounts() {
  const server = createServer();
  const profile = createProfile();
  const offline = openTab(profile, server, userId, false);
  offline.store.setCompletion('1:1', true);
  await waitFor('offline change becomes local', () => state(offline).status === 'local');
  assert.deepEqual(done(offline), ['1:1']);
  assert.equal(server.snapshot(userId), null);

  offline.close();
  const replacement = openTab(profile, server, userId, false);
  assert.deepEqual(done(replacement), ['1:1']);
  assert.equal(state(replacement).pending, 1);
  const otherUser = openTab(profile, server, 'another-learner');
  assert.deepEqual(done(otherUser), []);
  assert.equal(state(otherUser).pending, 0);
  otherUser.close();
  replacement.setOnline(true);
  await waitFor('reconnect confirms offline operation', () => state(replacement).status === 'account');
  assert.deepEqual(server.snapshot(userId).completed, ['1:1']);
  assert.equal(server.writes.length, 1);
  assert.equal(state(replacement).pending, 0);
  replacement.close();
  console.log('PASS offline state, reload, automatic reconnect, account separation');
}

async function testTwoTabsAndPendingChain() {
  const server = createServer();
  const profile = createProfile();
  const left = openTab(profile, server, userId, false);
  const right = openTab(profile, server, userId, false);
  left.store.setCompletion('1:1', true);
  right.store.setCompletion('2:0', true);
  left.store.setCompletion('1:2', true);
  left.store.setCompletion('1:2', false);
  await waitFor('both tabs see both queued changes', () => done(left).join() === '1:1,2:0' &&
    done(right).join() === '1:1,2:0');
  left.setOnline(true);
  right.setOnline(true);
  await waitFor('same-origin tabs both confirm sync', () => state(left).status === 'account' &&
    state(right).status === 'account');
  assert.deepEqual(server.snapshot(userId).completed.sort(), ['1:1', '2:0']);
  assert.deepEqual(done(left), done(right));
  left.close();
  right.close();
  console.log('PASS shared-browser tabs merge queues and retain the last local change for a step');
}

async function testLostAcknowledgement() {
  const server = createServer();
  const tab = openTab(createProfile(), server, userId);
  server.dropAcknowledgement.add(userId);
  tab.store.setCompletion('2:0', true);
  await waitFor('post-commit network error is visible', () => state(tab).status === 'error' || state(tab).status === 'local');
  const afterCommit = server.snapshot(userId);
  assert.deepEqual(afterCommit.completed, ['2:0']);
  assert.equal(state(tab).pending, 1);
  assert.equal(tab.savedCompletions, 0);
  tab.store.retry();
  await waitFor('manual retry confirms operation', () => state(tab).status === 'account');
  const attempts = server.writes.filter(write => write.key === '2:0');
  assert.equal(attempts.length, 2);
  assert.equal(attempts[0].id, attempts[1].id);
  assert.equal(tab.savedCompletions, 1);
  assert.deepEqual(server.snapshot(userId), afterCommit);
  tab.close();
  console.log('PASS a lost acknowledgement is retried with the original operation ID');
}

async function testConflictAndPosition() {
  const server = createServer();
  const first = openTab(createProfile(), server, userId);
  first.store.setCompletion('9:4', true);
  await waitFor('baseline completion is synchronized', () => state(first).status === 'account' && done(first).length === 1);
  assert.deepEqual(done(first), ['9:m09-s05']);
  const second = openTab(createProfile(), server, userId, false);
  second.store.setCompletion('9:m09-s05', false);
  second.store.setPosition(1, 2, null);
  first.store.setCompletion('9:m09-s05', false);
  await waitFor('remote unmark arrives', () => state(first).status === 'account' && !done(first).length);
  first.store.setCompletion('9:m09-s05', true);
  first.store.setPosition(20, 10, 'm20-war-webxml');
  await waitFor('newer read position and mark arrive', () => state(first).status === 'account' &&
    server.snapshot(userId).lastActiveStepId === 'm20-war-webxml');
  assert.equal(first.savedCompletions, 3);
  second.setOnline(true);
  await waitFor('same-step conflict remains available to the learner', () => state(second).status === 'conflict');
  assert.equal(second.savedCompletions, 0);
  const [conflict] = state(second).conflicts;
  assert.equal(conflict.key, '9:m09-s05');
  assert.equal(conflict.completed, false);
  assert.equal(conflict.currentCompleted, true);
  assert.deepEqual(done(second), ['9:m09-s05']);

  second.store.resolveConflict(conflict.id, true);
  await waitFor('explicit local conflict resolution is acknowledged', () => state(second).status === 'account');
  assert.deepEqual(server.snapshot(userId).completed, []);
  assert.equal(server.snapshot(userId).lastActiveStepId, 'm20-war-webxml');
  assert.equal(state(second).progress.lastActiveStepId, 'm20-war-webxml');
  first.focus();
  await waitFor('focus refreshes progress saved from another device', () => !done(first).length);
  first.close();
  second.close();
  console.log('PASS stable legacy alias, explicit same-step conflict resolution, and independent read position');
}

async function testReadFailure() {
  const server = createServer();
  const first = openTab(createProfile(), server, userId);
  first.store.setCompletion('1:1', true);
  await waitFor('initial completion reaches the server', () => state(first).status === 'account' &&
    server.snapshot(userId)?.completed.includes('1:1'));
  server.failReads.add(userId);
  await first.store.refresh();
  assert.equal(state(first).status, 'error');
  assert.equal(state(first).errorStatus, 503);
  assert.deepEqual(done(first), ['1:1']);
  server.failReads.delete(userId);
  first.store.retry();
  await waitFor('manual refresh recovers without a queued write', () => state(first).status === 'account');
  assert.equal(server.writes.length, 1);
  first.close();
  console.log('PASS a read failure preserves confirmed progress and recovers on retry');
}

(async () => {
  await testOfflineReloadAndAccounts();
  await testTwoTabsAndPendingChain();
  await testLostAcknowledgement();
  await testConflictAndPosition();
  await testReadFailure();
})().catch(error => {
  console.error(error);
  process.exitCode = 1;
});
