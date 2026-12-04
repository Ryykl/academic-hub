/* Keep the Module 5 exercise mounted across lessons and pause it when closed. */
(() => {
  'use strict';

  const host = document.getElementById('httpSimulation');
  const dialog = document.getElementById('httpSimulationDialog');
  if (!host || !dialog) return;

  const chapter = window.JWL_COURSE_DATA?.find(item => item.id === 5);
  const steps = [
    ['connection', 'Buka halaman daftar sesi praktik. Lihat bagaimana browser terhubung ke server.'],
    ['connection', 'Ikuti pendaftaran sampai browser menampilkan jawaban server.'],
    ['form', 'Kolom nama dan pilihan sesi menjadi parameter yang dikirim oleh browser.'],
    ['request', 'Coba GET dan POST dengan isian yang sama. Perhatikan letak nama dan sesinya.'],
    ['response', 'Server memeriksa nama sebelum mengirim hasil pendaftaran.'],
    ['request', 'Kirim form dengan GET dan POST, lalu bandingkan kedua request.'],
    ['form', 'Pilih sesi lain. Coba kirim form dengan nama kosong dan baca pesannya.'],
    ['form', 'Coba jadi peserta berikutnya. Isi nama dan pilih sesi yang ingin kamu ikuti.'],
    ['request', 'Tebak letak pilihan sesi, lalu cocokkan jawabanmu dengan cuplikan request.'],
    ['response', 'Putar ulang perjalanan form sampai browser menampilkan hasil pendaftaran.']
  ];
  const requestMs = 1350;
  const processingMs = 1100;
  const responseMs = 1350;
  const totalMs = requestMs + processingMs + responseMs;
  const responseStart = requestMs + processingMs;
  const checkpoints = [
    ['form', 0, 'Form'],
    ['request', Math.round(requestMs / 2), 'Request'],
    ['server', requestMs + Math.round(processingMs / 2), 'PHP'],
    ['response', totalMs, 'Respons']
  ];
  const phaseLabels = { ready: 'Siap', request: 'Dikirim', server: 'Diperiksa', response: 'Dibalas', done: 'Selesai' };
  const receiptTitles = { ready: 'Form siap diisi', request: 'Data sedang dikirim', server: 'Server memeriksa form', response: 'Balasan menuju browser' };
  const inspectorForPhase = { ready: 'request', request: 'request', server: 'php', response: 'response', done: 'response' };
  const seconds = ms => (ms / 1000).toFixed(1).replace('.', ',');
  const easePacket = progress => progress * progress * (3 - 2 * progress);
  const motionEnabled = () => window.AH_MOTION?.isEnabled?.() !== false;
  let elements;
  let currentStep = -1;
  let returnFocus = null;
  let lastRequest = null;
  let phase = '';
  let paused = false;
  let elapsed = 0;
  let animationFrame = null;
  let previousTime = null;
  let activeCodeLine = '';

  const running = () => phase === 'request' || phase === 'server' || phase === 'response';

  function mount() {
    host.innerHTML = `
      <header class="http-simulation-heading">
        <div>
          <h2 id="httpSimulationTitle">Daftar sesi praktik</h2>
          <p data-http-step></p>
        </div>
        <button class="http-dialog-close" type="button" aria-label="Tutup simulasi" data-http-close autofocus>Tutup</button>
      </header>
      <p class="http-story-intro">Kamu mau ikut sesi praktik sore. Kirim form untuk melihat jawaban server.</p>
      <div class="http-route" aria-hidden="true">
        <div class="http-node http-browser">
          <span class="http-device http-browser-icon"><i></i><i></i><i></i></span>
          <strong>Browser</strong>
          <small>Halaman daftar</small>
        </div>
        <div class="http-connection">
          <div class="http-lane http-request-lane"><span>Request</span></div>
          <div class="http-lane http-response-lane"><span>Respons</span></div>
          <span class="http-packet" data-http-packet hidden></span>
        </div>
        <div class="http-node http-server">
          <span class="http-device http-server-icon"><i></i><i></i></span>
          <strong>Server</strong>
          <small>proses.php</small>
        </div>
      </div>
      <div class="http-receipt" role="status" aria-atomic="true">
        <span class="http-receipt-mark" aria-hidden="true" data-http-receipt-mark>↗</span>
        <div class="http-receipt-copy">
          <strong data-http-receipt-title>Form siap diisi</strong>
          <p class="http-run-status" data-http-status>Isi nama, pilih sesi, lalu kirim.</p>
        </div>
        <span class="http-receipt-code" data-http-receipt-code hidden></span>
        <button class="http-repair" type="button" data-http-repair hidden>Isi nama</button>
      </div>
      <div class="http-timeline">
        <div class="http-timeline-labels">
          <label for="httpTimeline">Posisi simulasi</label>
          <span data-http-time>0,0 / ${seconds(totalMs)} detik</span>
        </div>
        <input type="range" id="httpTimeline" data-http-timeline min="0" max="${totalMs}" value="0" step="25">
        <div class="http-checkpoints" role="group" aria-label="Tahap simulasi">
          ${checkpoints.map(([stage, time, label]) => `<button type="button" data-http-seek="${time}" data-http-stage="${stage}">${label}</button>`).join('')}
        </div>
        <div class="http-playback">
          <button class="http-send" type="submit" form="httpSimulationForm" data-http-send>Kirim form</button>
          <button type="button" data-http-pause>Jeda</button>
          <button type="button" data-http-replay>Ulangi</button>
        </div>
      </div>
      <details class="http-simulation-details" data-http-details>
        <summary>Form dan rincian pengiriman</summary>
        <p class="http-step-tip" data-http-tip></p>
        <div class="http-detail-grid">
        <form class="http-form" id="httpSimulationForm" data-http-form>
          <fieldset class="http-form-inputs" data-http-inputs>
            <legend class="http-visually-hidden">Data pengiriman</legend>
            <div class="http-field-grid">
              <label>Nama <input name="nama" data-http-name value="Peserta Demo" maxlength="60"></label>
              <label>Sesi praktik
                <select name="sesi" data-http-session>
                  <option value="Praktik pagi">Praktik pagi</option>
                  <option value="Praktik sore" selected>Praktik sore</option>
                </select>
              </label>
            </div>
            <div class="http-method" role="group" aria-label="Metode pengiriman">
              <label><input type="radio" name="metodeSimulasiHttp" value="GET" checked> GET</label>
              <label><input type="radio" name="metodeSimulasiHttp" value="POST"> POST</label>
            </div>
            <button class="http-empty" type="button" data-http-empty>Coba nama kosong</button>
          </fieldset>
        </form>
        <div class="http-inspector">
          <div class="http-inspector-controls" role="group" aria-label="Rincian yang ditampilkan">
            <button type="button" data-http-inspect="request" aria-pressed="true">Request</button>
            <button type="button" data-http-inspect="php" aria-pressed="false">Kode PHP</button>
            <button type="button" data-http-inspect="response" aria-pressed="false">Respons</button>
          </div>
          <section data-http-view="request" aria-label="Request">
            <p data-http-placement></p>
            <pre data-http-request tabindex="0" aria-label="Cuplikan request HTTP"></pre>
          </section>
          <section data-http-view="php" aria-label="Kode PHP" hidden>
            <pre class="http-php" tabindex="0" aria-label="Cuplikan PHP untuk simulasi"><code><span data-http-line="source" data-http-php-source></span><span data-http-line="name">$nama = trim($data['nama'] ?? '');</span><span data-http-line="session">$sesi = $data['sesi'] ?? '';</span><span data-http-line="condition">if ($nama === '') {</span><span data-http-line="reject">    http_response_code(422);</span><span data-http-line="reject">    echo 'Isi nama, lalu kirim lagi.';</span><span>    return;</span><span>}</span><span data-http-line="accept">echo 'Pendaftaran diterima.' . PHP_EOL;</span><span data-http-line="accept">echo "Nama $nama" . PHP_EOL;</span><span data-http-line="accept">echo "Sesi $sesi";</span></code></pre>
          </section>
          <section data-http-view="response" aria-label="Respons" hidden>
            <pre data-http-response tabindex="0" aria-label="Respons simulasi HTTP">Kirim data untuk melihat respons.</pre>
          </section>
        </div>
        </div>
        <p class="http-source-note">Rujukan materi Form dan HTTP Server · PPT Pertemuan 5, slide 1–5 dan 7–9</p>
      </details>`;

    elements = Object.fromEntries(
      ['step', 'close', 'packet', 'status', 'receipt-mark', 'receipt-title', 'receipt-code',
        'timeline', 'time', 'details', 'tip', 'form', 'inputs', 'name', 'session', 'send', 'empty',
        'pause', 'replay', 'repair', 'placement', 'request', 'php-source', 'response']
        .map(name => [name, host.querySelector(`[data-http-${name}]`)])
    );
    elements.checkpoints = [...host.querySelectorAll('[data-http-seek]')];
    elements.inspectors = [...host.querySelectorAll('[data-http-inspect]')];
    elements.views = [...host.querySelectorAll('[data-http-view]')];
    elements.lines = [...host.querySelectorAll('[data-http-line]')];
    elements.close.addEventListener('click', () => dialog.close());
    elements.form.addEventListener('input', () => {
      if (!running()) writeDraft();
    });
    elements.form.addEventListener('submit', event => {
      event.preventDefault();
      start(readDraft());
    });
    elements.empty.addEventListener('click', () => {
      elements.name.value = '';
      start(readDraft());
    });
    elements.repair.addEventListener('click', () => {
      elements.details.open = true;
      elements.name.focus();
    });
    elements.timeline.addEventListener('input', () => seek(Number(elements.timeline.value)));
    elements.checkpoints.forEach(button => button.addEventListener('click', () => seek(Number(button.dataset.httpSeek))));
    elements.inspectors.forEach(button => button.addEventListener('click', () => showInspector(button.dataset.httpInspect)));
    elements.pause.addEventListener('click', () => {
      if (!motionEnabled()) return;
      paused = !paused;
      if (paused) cancelFrame();
      else scheduleFrame();
      updatePlayback();
    });
    elements.replay.addEventListener('click', () => {
      if (!lastRequest) return;
      elements.name.value = lastRequest.name;
      elements.session.value = lastRequest.session;
      elements.form.elements.metodeSimulasiHttp.value = lastRequest.method;
      start(lastRequest);
    });
    document.addEventListener('academic-hub:motionchange', () => {
      if (!motionEnabled() && running()) {
        cancelFrame();
        elapsed = totalMs;
        paint();
      }
      updatePlayback();
    });
    writeDraft();
  }

  function readDraft() {
    return {
      name: elements.name.value.trim(),
      session: elements.session.value,
      method: elements.form.elements.metodeSimulasiHttp.value === 'POST' ? 'POST' : 'GET'
    };
  }

  function writeRequest(draft) {
    const params = new URLSearchParams({ nama: draft.name, sesi: draft.session }).toString();
    const hostLine = 'Host: javaweb.example';
    const isGet = draft.method === 'GET';
    elements.placement.textContent = isGet ? 'Parameter dikirim lewat URL.' : 'Parameter dikirim lewat isi request.';
    elements.request.textContent = isGet
      ? `GET /proses.php?${params} HTTP/1.1\n${hostLine}`
      : `POST /proses.php HTTP/1.1\n${hostLine}\nContent-Type: application/x-www-form-urlencoded\nContent-Length: ${params.length}\n\n${params}`;
    elements['php-source'].textContent = `$data = $_${draft.method};`;
  }

  function writeDraft() {
    writeRequest(readDraft());
    elapsed = 0;
    delete host.dataset.outcome;
    setCodeLine('');
    elements.response.textContent = 'Kirim form untuk melihat hasil pendaftaran.';
    setPhase('ready', 'Isi nama, pilih sesi, lalu kirim.');
    showInspector('request');
    updateTimeline();
  }

  function setPhase(next, message) {
    if (phase === next && elements.status.textContent === message) return;
    const phaseChanged = phase !== next;
    phase = next;
    host.dataset.phase = next;
    if (elements.status.textContent !== message) elements.status.textContent = message;
    elements.packet.hidden = !running();
    elements.inputs.disabled = running();
    elements.send.disabled = running();
    const complete = next === 'done';
    const accepted = complete && lastRequest.status === 200;
    elements['receipt-title'].textContent = complete
      ? (accepted ? 'Pendaftaran diterima' : 'Nama masih kosong')
      : receiptTitles[next];
    elements['receipt-mark'].textContent = complete ? (accepted ? '✓' : '!') : '↗';
    elements['receipt-code'].hidden = !complete;
    if (complete) elements['receipt-code'].textContent = String(lastRequest.status);
    elements.repair.hidden = !complete || accepted;
    if (phaseChanged) showInspector(inspectorForPhase[next]);
    updatePlayback();
  }

  function showInspector(name) {
    elements.inspectors.forEach(button => button.setAttribute('aria-pressed', String(button.dataset.httpInspect === name)));
    elements.views.forEach(view => { view.hidden = view.dataset.httpView !== name; });
  }

  function setCodeLine(name) {
    if (activeCodeLine === name) return;
    activeCodeLine = name;
    elements.lines.forEach(line => line.toggleAttribute('data-active', line.dataset.httpLine === name));
  }

  function writeResponse(text) {
    if (elements.response.textContent !== text) elements.response.textContent = text;
  }

  function updateTimeline() {
    const position = Math.min(elapsed, totalMs);
    const marker = position === 0 ? 'form' : phase === 'done' ? 'response' : phase;
    const label = `${seconds(position)} / ${seconds(totalMs)} detik`;
    elements.timeline.value = String(Math.round(position));
    if (elements.time.textContent !== label) {
      elements.time.textContent = label;
      elements.timeline.setAttribute('aria-valuetext', `${label}, ${phaseLabels[phase]}`);
    }
    elements.checkpoints.forEach(button => {
      if (button.dataset.httpStage === marker) {
        if (!button.hasAttribute('aria-current')) button.setAttribute('aria-current', 'step');
      } else if (button.hasAttribute('aria-current')) button.removeAttribute('aria-current');
    });
  }

  function updatePlayback() {
    host.dataset.paused = String(paused);
    elements.pause.textContent = paused ? 'Lanjutkan' : 'Jeda';
    elements.pause.disabled = !motionEnabled();
    elements.replay.disabled = !lastRequest;
  }

  function start(draft) {
    cancelFrame();
    prepare(draft);
    paused = false;
    elapsed = motionEnabled() ? 0 : totalMs;
    updatePlayback();
    showInspector(inspectorForPhase[elapsed === 0 ? 'request' : 'done']);
    paint();
    scheduleFrame();
  }

  function prepare(draft) {
    lastRequest = { ...draft, status: draft.name ? 200 : 422 };
    host.dataset.outcome = draft.name ? 'success' : 'error';
    writeRequest(draft);
    elements.response.textContent = 'Server sedang menyiapkan hasil pendaftaran.';
  }

  function seek(position) {
    if (!Number.isFinite(position)) return;
    cancelFrame();
    if (!lastRequest || phase === 'ready') prepare(readDraft());
    paused = true;
    elapsed = Math.max(0, Math.min(position, totalMs));
    paint();
    updatePlayback();
    showInspector(inspectorForPhase[phase]);
  }

  function paint() {
    if (elapsed < requestMs) {
      setPhase('request', `Browser mengirim form dengan ${lastRequest.method}.`);
      setCodeLine('');
      writeResponse('Request sedang dikirim.');
      movePacket(elapsed / requestMs, lastRequest.method);
    } else if (elapsed < responseStart) {
      setPhase('server', `Server memeriksa nama dari $_${lastRequest.method}.`);
      const processing = elapsed - requestMs;
      const lineIndex = Math.floor(processing / (processingMs / 5));
      const branch = lastRequest.name ? 'accept' : 'reject';
      setCodeLine(['source', 'name', 'session', 'condition', branch][lineIndex]);
      writeResponse('Server sedang menyiapkan hasil pendaftaran.');
      movePacket(1, lastRequest.method, processing / processingMs);
    } else {
      const { name, session, status } = lastRequest;
      const inTransit = elapsed < totalMs;
      const receipt = name ? `${name} · ${session}` : 'Isi nama, lalu kirim lagi.';
      setPhase(inTransit ? 'response' : 'done', inTransit ? `Balasan ${status} sedang menuju browser.` : receipt);
      setCodeLine(name ? 'accept' : 'reject');
      const statusDescription = name ? '200 OK' : '422 Unprocessable Content';
      const body = name ? `Pendaftaran diterima.\nNama ${name}\nSesi ${session}` : 'Isi nama, lalu kirim lagi.';
      writeResponse(`HTTP/1.1 ${statusDescription}\nContent-Type: text/plain; charset=UTF-8\nConnection: close\n\n${body}`);
      if (inTransit) movePacket(1 - (elapsed - responseStart) / responseMs, String(status), 1);
    }
    updateTimeline();
  }

  function movePacket(position, label, turn = 0) {
    elements.packet.style.setProperty('--packet-position', `${easePacket(position) * 100}%`);
    elements.packet.style.setProperty('--packet-lane', `${28 + 44 * easePacket(turn)}%`);
    if (elements.packet.textContent !== label) elements.packet.textContent = label;
  }

  function frame(now) {
    animationFrame = null;
    if (!dialog.open || paused || !running()) return;
    if (previousTime !== null) elapsed += now - previousTime;
    previousTime = now;
    paint();
    scheduleFrame();
  }

  function scheduleFrame() {
    if (dialog.open && !paused && running() && motionEnabled() && animationFrame === null) {
      animationFrame = requestAnimationFrame(frame);
    }
  }

  function cancelFrame() {
    if (animationFrame !== null) cancelAnimationFrame(animationFrame);
    animationFrame = null;
    previousTime = null;
  }

  function updateLessonStep() {
    const [stage, tip] = steps[currentStep] || steps[0];
    host.dataset.lessonStage = stage;
    elements.step.textContent = `Latihan tambahan · Langkah ${currentStep + 1} dari ${chapter.steps.length}`;
    elements.tip.textContent = tip;
  }

  function open(trigger) {
    if (currentStep < 0 || dialog.open) return;
    if (!elements) mount();
    updateLessonStep();
    returnFocus = trigger;
    dialog.showModal();
    scheduleFrame();
  }

  function sync(route) {
    const stepIndex = route.stepIndex;
    if (route.type !== 'lesson' || route.chapterId !== 5 || !chapter?.steps?.[stepIndex]) {
      currentStep = -1;
      if (dialog.open) dialog.close();
      cancelFrame();
      return;
    }
    if (currentStep === stepIndex) return;
    currentStep = stepIndex;
    if (elements) updateLessonStep();
  }

  dialog.addEventListener('close', () => {
    if (dialog.open) return;
    cancelFrame();
    if (returnFocus?.isConnected) returnFocus.focus({ preventScroll: true });
    returnFocus = null;
  });

  window.AH_HTTP_SIMULATION = Object.freeze({ sync, open });
})();
