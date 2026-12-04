'use strict';
const assert = require('node:assert/strict');
const fs = require('node:fs');
const vm = require('node:vm');
const path = require('node:path');
const source = fs.readFileSync(path.join(__dirname, '..', 'js', 'motion-controller.js'), 'utf8');

function environment({ stored = null, legacy = null, osReduced = false } = {}) {
  const values = new Map();
  if (stored !== null) values.set('academicHub.motionControl.v2', stored);
  if (legacy !== null) values.set('academicHub.motionMode.v1', legacy);
  const listeners = new Map();
  const documentListeners = new Map();
  const mediaListeners = [];
  const root = { dataset: {} };
  const document = {
    documentElement: root,
    addEventListener(name, fn) {
      if (!documentListeners.has(name)) documentListeners.set(name, []);
      documentListeners.get(name).push(fn);
    },
    removeEventListener(name, fn) {
      documentListeners.set(name, (documentListeners.get(name) || []).filter(item => item !== fn));
    },
    dispatchEvent(event) {
      (documentListeners.get(event.type) || []).forEach(fn => fn(event));
      return true;
    }
  };
  const media = {
    matches: osReduced,
    addEventListener(name, fn) { if (name === 'change') mediaListeners.push(fn); },
    change(next) {
      this.matches = next;
      mediaListeners.forEach(fn => fn({ matches: next }));
    }
  };
  const localStorage = {
    getItem(key) { return values.has(key) ? values.get(key) : null; },
    setItem(key, value) { values.set(key, String(value)); },
    removeItem(key) { values.delete(key); }
  };
  const window = {
    matchMedia(query) {
      assert.equal(query, '(prefers-reduced-motion: reduce)');
      return media;
    },
    addEventListener(name, fn) {
      if (!listeners.has(name)) listeners.set(name, []);
      listeners.get(name).push(fn);
    },
    dispatchStorage(key, newValue) {
      (listeners.get('storage') || []).forEach(fn => fn({ key, newValue }));
    }
  };
  class CustomEvent {
    constructor(type, options = {}) { this.type = type; this.detail = options.detail; }
  }
  const context = { window, document, localStorage, CustomEvent, console, Object, Set };
  vm.runInNewContext(source, context, { filename: 'motion-controller.js' });
  return { api: window.AH_MOTION, root, values, media, window };
}

let env = environment({ osReduced: true });
assert.equal(env.api.getMode(), 'force', 'Force Motion is the default');
assert.equal(env.api.isEnabled(), true, 'Force Motion overrides OS reduced preference');
assert.equal(env.root.dataset.motionEffective, 'on');
assert.equal(env.api.setMode('device'), true);
assert.equal(env.api.isEnabled(), false, 'Follow Device disables motion when OS requests it');
assert.equal(env.root.dataset.motionEffective, 'off');
env.media.change(false);
assert.equal(env.api.isEnabled(), true, 'Follow Device enables motion when OS preference changes');
env.media.change(true);
assert.equal(env.api.isEnabled(), false, 'Follow Device reacts to live OS changes');
env.api.setMode('force');
assert.equal(env.api.isEnabled(), true, 'Force Motion remains enabled after OS changes');
assert.equal(env.values.get('academicHub.motionControl.v2'), 'force');
assert.equal(env.api.setMode('reduced'), false, 'Removed mode is rejected');

// Legacy preference migration: Auto maps to Follow Device; Full and Reduced map to Force.
env = environment({ legacy: 'auto', osReduced: true });
assert.equal(env.api.getMode(), 'device');
assert.equal(env.api.isEnabled(), false);
assert.equal(env.values.get('academicHub.motionControl.v2'), 'device');
assert.equal(env.values.has('academicHub.motionMode.v1'), false);
env = environment({ legacy: 'full', osReduced: true });
assert.equal(env.api.getMode(), 'force');
assert.equal(env.api.isEnabled(), true);
env = environment({ legacy: 'reduced', osReduced: true });
assert.equal(env.api.getMode(), 'force');
assert.equal(env.api.isEnabled(), true);

// Storage changes from another tab are applied; key removal returns to Force default.
env = environment({ stored: 'force', osReduced: true });
env.window.dispatchStorage('academicHub.motionControl.v2', 'device');
assert.equal(env.api.getMode(), 'device');
assert.equal(env.api.isEnabled(), false);
env.window.dispatchStorage('academicHub.motionControl.v2', null);
assert.equal(env.api.getMode(), 'force');
assert.equal(env.api.isEnabled(), true);
env.window.dispatchStorage('academicHub.motionControl.v2', 'device');
assert.equal(env.api.isEnabled(), false);
env.window.dispatchStorage(null, null);
assert.equal(env.api.getMode(), 'force', 'Clearing storage in another tab returns to the Force default');
assert.equal(env.api.isEnabled(), true);

console.log('Motion controller verification: 26/26 assertions passed.');
