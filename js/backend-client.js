(() => {
  'use strict';
  let csrfToken = null;
  const json = async response => {
    const data = await response.json().catch(() => ({}));
    if (!response.ok) {
      const error = new Error(data.error || `Request gagal (${response.status}).`);
      error.status = response.status;
      error.detail = data.detail || '';
      if (Object.hasOwn(data, 'progress')) error.progress = data.progress;
      error.learnerId = data.learnerId;
      throw error;
    }
    if (data.csrf) csrfToken = data.csrf;
    return data;
  };
  async function request(path, options = {}) {
    const method = String(options.method || 'GET').toUpperCase();
    const headers = new Headers(options.headers || {});
    if (options.body !== undefined) headers.set('Content-Type', 'application/json');
    if (!['GET', 'HEAD', 'OPTIONS'].includes(method) && csrfToken && path !== '/api/auth/login') {
      headers.set('X-CSRF-Token', csrfToken);
    }
    const response = await fetch(path, {
      method,
      headers,
      credentials: 'same-origin',
      cache: 'no-store',
      signal: options.signal,
      body: options.body === undefined ? undefined : JSON.stringify(options.body)
    });
    return json(response);
  }
  const api = {
    request,
    login: (email, password) => request('/api/auth/login', { method: 'POST', body: { email, password } }),
    logout: () => request('/api/auth/logout', { method: 'POST', body: {} }),
    changePassword: (currentPassword, newPassword) => request('/api/auth/change-password', { method: 'POST', body: { currentPassword, newPassword } }),
    saveState: state => request('/api/state', { method: 'PUT', body: { state } }),
    readLearningProgress: learnerId => request('/api/learning-progress', {
      headers: { 'X-AH-Learner-Id': learnerId },
      signal: window.AbortSignal?.timeout?.(8000)
    }),
    saveLearningOperation: (operation, learnerId) => request('/api/learning-progress', {
      method: 'PUT',
      headers: { 'X-AH-Learner-Id': learnerId },
      signal: window.AbortSignal?.timeout?.(8000),
      body: { operation }
    }),
    saveLearnerSpace: space => request('/api/learner-space', { method: 'PUT', body: { space } }),
    createUser: payload => request('/api/admin/users', { method: 'POST', body: payload }),
    updateUser: (id, payload) => request(`/api/admin/users/${encodeURIComponent(id)}`, { method: 'PATCH', body: payload }),
    deleteUser: id => request(`/api/admin/users/${encodeURIComponent(id)}`, { method: 'DELETE' }),
    backup: () => request('/api/admin/backup'),
    importBackup: payload => request('/api/admin/import', { method: 'POST', body: payload }),
    resetDemo: () => request('/api/admin/reset-demo', { method: 'POST', body: {} }),
    health: () => request('/api/health'),
    phpStatus: () => request('/api/playground/php/status'),
    runPhp: payload => request('/api/playground/php/run', { method: 'POST', body: payload })
  };
  window.AH_API = api;
  window.AH_BACKEND_READY = request('/api/bootstrap').then(data => {
    try {
      if (data.authenticated && data.user?.role === 'learner') {
        if (data.learnerSpace) localStorage.setItem('jwlAcademicHub_state_v1', JSON.stringify(data.learnerSpace));
      } else {
        // Clear the old unscoped cache on sign-out. The current queue is per account.
        localStorage.removeItem('javaWebLabV2_meta_v1');
        localStorage.removeItem('jwlAcademicHub_state_v1');
      }
      localStorage.removeItem('jwlAcademicRoleState_v1');
      localStorage.removeItem('jwlAcademicRoleSession_v1');
    } catch {
      // Authentication can succeed even when browser storage is unavailable.
    }
    return data;
  }).catch(error => {
    console.error('Academic Hub backend bootstrap failed:', error);
    window.AH_BACKEND_ERROR = error;
    return { ok: false, authenticated: false, user: null, state: null, error: error.message };
  });
})();
