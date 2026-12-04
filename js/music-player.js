/* Pemutar musik dari berkas milik pengguna. Lagu disimpan di browser (IndexedDB), tidak diunggah. */
(() => {
  'use strict';
  const KEY = 'academicHub.music.v1';
  const BANDS = [['Bass', 'lowshelf', 200], ['Mid', 'peaking', 1000], ['Treble', 'highshelf', 4000]];
  let prefs = { volume: .7, rate: 1, shuffle: false, repeat: 'all', eq: [0, 0, 0], current: '', time: 0 };
  try { prefs = { ...prefs, ...JSON.parse(localStorage.getItem(KEY) || '{}') }; } catch (_) {}
  const savePrefs = () => { try { localStorage.setItem(KEY, JSON.stringify(prefs)); } catch (_) {} };

  const dbReady = new Promise(resolve => {
    try {
      const open = indexedDB.open('academicHubMusic', 1);
      open.onupgradeneeded = () => open.result.createObjectStore('tracks', { keyPath: 'id' });
      open.onsuccess = () => resolve(open.result);
      open.onerror = () => resolve(null);
    } catch (_) { resolve(null); }
  });
  async function store(mode, run) {
    const db = await dbReady;
    if (!db) throw new Error('Penyimpanan browser tidak tersedia.');
    return new Promise((resolve, reject) => {
      const tx = db.transaction('tracks', mode);
      const request = run(tx.objectStore('tracks'));
      tx.oncomplete = () => resolve(request?.result);
      tx.onerror = tx.onabort = () => reject(tx.error);
    });
  }

  const make = (tag, props = {}) => Object.assign(document.createElement(tag), props);
  const ic = name => (window.AH_ICON ? window.AH_ICON.named(name) : '');
  const toggle = make('button', { type: 'button', className: 'mp-toggle' });
  toggle.innerHTML = ic('music');
  toggle.setAttribute('aria-label', 'Pemutar musik');
  toggle.setAttribute('aria-expanded', 'false');
  const panel = make('section', { className: 'mp-panel', hidden: true });
  panel.setAttribute('aria-label', 'Pemutar musik');
  panel.innerHTML = `<div class="mp-head"><div class="mp-tabs" role="group" aria-label="Tampilan pemutar"><button type="button" data-mp="view-now" aria-pressed="true">Sedang diputar</button><button type="button" data-mp="view-queue" aria-pressed="false">Antrean<span data-mp="count"></span></button></div><button type="button" class="mp-icon" data-mp="close" aria-label="Tutup pemutar">${ic('close')}</button></div>
    <div class="mp-view mp-view-now">
    <div class="mp-cover"><img alt="" hidden><span class="mp-cover-mark" aria-hidden="true">${ic('music')}</span><canvas width="600" height="150" aria-hidden="true"></canvas></div>
    <div class="mp-meta"><p class="mp-title">Belum ada lagu</p><p class="mp-artist">Tambahkan berkas atau seret ke sini.</p></div>
    <div class="mp-seek"><input type="range" data-mp="seek" min="0" max="1000" value="0" aria-label="Posisi lagu"><div class="mp-times"><span class="mp-time" data-mp="now">0:00</span><span class="mp-time" data-mp="total">0:00</span></div></div>
    <div class="mp-controls">
      <button type="button" class="mp-icon" data-mp="shuffle" aria-label="Acak" title="Acak">${ic('shuffle')}</button>
      <button type="button" class="mp-icon mp-skip" data-mp="prev" aria-label="Lagu sebelumnya" title="Sebelumnya">${ic('prev')}</button>
      <button type="button" class="mp-play" data-mp="play">${ic('play')}<span class="mp-sr">Putar</span></button>
      <button type="button" class="mp-icon mp-skip" data-mp="next" aria-label="Lagu berikutnya" title="Berikutnya">${ic('next')}</button>
      <button type="button" class="mp-icon" data-mp="repeat" aria-label="Ulang" title="Ulang">${ic('repeat')}</button></div>
    <div class="mp-volume"><button type="button" class="mp-icon" data-mp="mute" aria-label="Bisukan" title="Bisukan">${ic('volume')}</button><input type="range" data-mp="volume" min="0" max="1" step="0.01" aria-label="Volume"></div>
    <details class="mp-more"><summary>Pengaturan suara</summary>
      <div class="mp-field"><label for="mp-rate">Tempo</label><select id="mp-rate" data-mp="rate"><option value="0.75">0,75×</option><option value="1">1×</option><option value="1.25">1,25×</option><option value="1.5">1,5×</option></select></div>
      <div class="mp-field"><label for="mp-sleep">Timer tidur</label><select id="mp-sleep" data-mp="sleep"><option value="0">Mati</option><option value="15">15 menit</option><option value="30">30 menit</option><option value="60">60 menit</option></select></div>
      ${BANDS.map((band, i) => `<div class="mp-field"><label for="mp-eq${i}">${band[0]}</label><input id="mp-eq${i}" type="range" data-eq="${i}" min="-12" max="12" step="1"></div>`).join('')}
    </details>
    </div>
    <div class="mp-view mp-view-queue">
    <div class="mp-queue-head"><h3>Lagu di perangkat ini</h3><div class="mp-tools">
      <button type="button" class="mp-icon" data-mp="add" aria-label="Tambah lagu" title="Tambah lagu">${ic('plus')}</button>
      <button type="button" class="mp-icon" data-mp="folder" aria-label="Tambah folder" title="Tambah folder">${ic('folder')}</button>
      <button type="button" class="mp-icon" data-mp="clear" aria-label="Hapus semua lagu" title="Hapus semua">${ic('trash')}</button></div></div>
    <input type="file" data-mp="files" accept="audio/*" multiple hidden><input type="file" data-mp="dir" webkitdirectory hidden>
    <input type="search" class="mp-search" data-mp="search" placeholder="Cari lagu" aria-label="Cari lagu">
    <ul class="mp-list"></ul><p class="mp-status" role="status"></p>
    </div>`;
  panel.dataset.view = 'now';
  const $ = name => panel.querySelector(`[data-mp="${name}"]`);
  function view(name) {
    panel.dataset.view = name;
    panel.querySelectorAll('[data-mp^="view-"]').forEach(button => button.setAttribute('aria-pressed', String(button.dataset.mp === `view-${name}`)));
    panel.scrollTop = 0;
  }
  const status = text => { panel.querySelector('.mp-status').textContent = text; };

  const audio = new Audio();
  audio.preload = 'metadata';
  let tracks = [];
  let url = '';
  let context = null;
  let analyser = null;
  let filters = [];
  let sleepTimer = 0;
  let resumeAt = 0;
  const index = () => tracks.findIndex(track => track.id === prefs.current);
  const clock = seconds => Number.isFinite(seconds) ? `${Math.floor(seconds / 60)}:${String(Math.floor(seconds % 60)).padStart(2, '0')}` : '0:00';
  function names(file) {
    const base = file.replace(/\.[^.]+$/, '');
    const cut = base.indexOf(' - ');
    return cut > 0 ? { artist: base.slice(0, cut), title: base.slice(cut + 3) } : { artist: 'Artis tidak diketahui', title: base };
  }

  const hue = text => { let h = 7; for (const ch of text) h = (h * 31 + ch.charCodeAt(0)) % 360; return h; };
  const tint = text => { const h = hue(text); return `--c1:hsl(${h} 58% 46%);--c2:hsl(${(h + 48) % 360} 62% 22%)`; };
  const syncsafe = b => (b[0] << 21) | (b[1] << 14) | (b[2] << 7) | b[3];
  /* Sampul tertanam pada tag ID3v2 (MP3). Berkas lain memakai gradien. */
  async function embeddedCover(blob) {
    try {
      const head = new Uint8Array(await blob.slice(0, 10).arrayBuffer());
      if (head[0] !== 0x49 || head[1] !== 0x44 || head[2] !== 0x33) return null;
      const version = head[3];
      const total = Math.min(syncsafe(head.slice(6, 10)), 8 * 1024 * 1024);
      const tag = new Uint8Array(await blob.slice(10, 10 + total).arrayBuffer());
      const view = new DataView(tag.buffer);
      let pos = 0;
      if ((head[5] & 0x40) && version >= 3) pos = version === 4 ? syncsafe(tag.slice(0, 4)) : view.getUint32(0) + 4;
      const idLen = version === 2 ? 3 : 4;
      const hdr = version === 2 ? 6 : 10;
      while (pos + hdr <= tag.length) {
        const id = String.fromCharCode(...tag.slice(pos, pos + idLen));
        if (!/^[A-Z0-9]+$/.test(id)) break;
        const size = version === 2 ? (tag[pos + 3] << 16) | (tag[pos + 4] << 8) | tag[pos + 5]
          : version === 4 ? syncsafe(tag.slice(pos + 4, pos + 8)) : view.getUint32(pos + 4);
        const start = pos + hdr;
        const end = start + size;
        if (size <= 0 || end > tag.length) break;
        if (id === 'APIC' || id === 'PIC') {
          const encoding = tag[start];
          let p = start + 1;
          let mime = 'image/jpeg';
          if (id === 'PIC') { mime = String.fromCharCode(...tag.slice(p, p + 3)).toLowerCase() === 'png' ? 'image/png' : 'image/jpeg'; p += 3; }
          else { let q = p; while (q < end && tag[q] !== 0) q++; const found = String.fromCharCode(...tag.slice(p, q)); if (found.startsWith('image/')) mime = found; p = q + 1; }
          p += 1;
          if (encoding === 1 || encoding === 2) { while (p + 1 < end && !(tag[p] === 0 && tag[p + 1] === 0)) p += 2; p += 2; }
          else { while (p < end && tag[p] !== 0) p++; p += 1; }
          return p < end ? new Blob([tag.slice(p, end)], { type: mime }) : null;
        }
        pos = end;
      }
    } catch (_) { /* tanpa sampul */ }
    return null;
  }
  let coverUrl = '';
  let coverToken = 0;
  function setCover(track) {
    const token = ++coverToken;
    const box = panel.querySelector('.mp-cover');
    const img = box.querySelector('img');
    if (coverUrl) URL.revokeObjectURL(coverUrl);
    coverUrl = ''; img.hidden = true; img.removeAttribute('src'); box.classList.remove('has-art');
    box.style.cssText = track ? tint(track.name) : '';
    if (!track) return;
    embeddedCover(track.blob).then(blob => {
      if (!blob || token !== coverToken) return;
      coverUrl = URL.createObjectURL(blob);
      img.src = coverUrl; img.hidden = false; box.classList.add('has-art');
      if ('mediaSession' in navigator && navigator.mediaSession.metadata) navigator.mediaSession.metadata.artwork = [{ src: coverUrl }];
      list();
    });
  }

  function graph() {
    const Context = window.AudioContext || window.webkitAudioContext;
    if (context || !Context) { context?.resume(); return; }
    context = new Context();
    let node = context.createMediaElementSource(audio);
    filters = BANDS.map(([, type, frequency], i) => {
      const filter = context.createBiquadFilter();
      filter.type = type; filter.frequency.value = frequency; filter.gain.value = prefs.eq[i];
      node.connect(filter); node = filter;
      return filter;
    });
    analyser = context.createAnalyser();
    analyser.fftSize = 128;
    node.connect(analyser); analyser.connect(context.destination);
    context.resume();
  }
  function draw() {
    if (audio.paused || panel.hidden || !analyser) return;
    const canvas = panel.querySelector('canvas');
    const paint = canvas.getContext('2d');
    const data = new Uint8Array(analyser.frequencyBinCount);
    analyser.getByteFrequencyData(data);
    paint.clearRect(0, 0, canvas.width, canvas.height);
    paint.fillStyle = 'rgba(255,255,255,.88)';
    const width = canvas.width / 40;
    for (let i = 0; i < 40; i++) {
      const height = Math.max(4, data[i] / 255 * canvas.height);
      paint.beginPath();
      if (paint.roundRect) paint.roundRect(i * width + 3, canvas.height - height, width - 6, height, 4); else paint.rect(i * width + 3, canvas.height - height, width - 6, height);
      paint.fill();
    }
    if (document.documentElement.dataset.motionEffective !== 'off' && !document.documentElement.classList.contains('a11y-calm')) requestAnimationFrame(draw);
  }

  function load(id) {
    const track = tracks.find(item => item.id === id);
    if (!track) return false;
    if (url) URL.revokeObjectURL(url);
    url = URL.createObjectURL(track.blob);
    if (prefs.current !== id) prefs.time = 0;
    prefs.current = id;
    resumeAt = prefs.time;
    audio.src = url;
    audio.playbackRate = audio.defaultPlaybackRate = prefs.rate;
    const info = names(track.name);
    panel.querySelector('.mp-title').textContent = info.title;
    panel.querySelector('.mp-artist').textContent = info.artist;
    setCover(track);
    if ('mediaSession' in navigator && window.MediaMetadata) navigator.mediaSession.metadata = new MediaMetadata(info);
    savePrefs(); list();
    return true;
  }
  async function play() {
    if (!audio.src && !(tracks.length && load(prefs.current) ) && !(tracks.length && load(tracks[0].id))) { $('files').click(); return; }
    graph();
    try { await audio.play(); status(''); }
    catch (_) { status('Lagu ini tidak bisa diputar di browser.'); }
  }
  function step(direction, ended = false) {
    if (!tracks.length) return;
    let next = index() + direction;
    if (prefs.shuffle && tracks.length > 1) {
      do next = Math.floor(Math.random() * tracks.length); while (next === index());
    } else if (ended && prefs.repeat === 'off' && next >= tracks.length) return;
    load(tracks[(next + tracks.length) % tracks.length].id);
    play();
  }

  function list() {
    const query = $('search').value.trim().toLowerCase();
    $('count').textContent = tracks.length ? ` ${tracks.length}` : '';
    const items = tracks.filter(track => track.name.toLowerCase().includes(query)).map(track => {
      const info = names(track.name);
      const current = track.id === prefs.current;
      const row = make('li', { className: current ? 'is-current' : '' });
      const pick = make('button', { type: 'button', className: 'mp-item', title: track.name });
      const thumb = make('span', { className: 'mp-thumb' });
      thumb.style.cssText = tint(track.name);
      if (current && coverUrl) thumb.append(make('img', { src: coverUrl, alt: '' }));
      else thumb.innerHTML = current ? '<i class="mp-bars" aria-hidden="true"><b></b><b></b><b></b></i>' : ic('music');
      const text = make('span', { className: 'mp-item-text' });
      text.append(make('strong', { textContent: info.title }), make('small', { textContent: info.artist }));
      pick.append(thumb, text);
      if (current) pick.setAttribute('aria-current', 'true');
      pick.addEventListener('click', () => { load(track.id); play(); view('now'); });
      const remove = make('button', { type: 'button', className: 'mp-remove', innerHTML: ic('close') });
      remove.setAttribute('aria-label', `Hapus ${info.title}`);
      remove.addEventListener('click', () => drop(track.id));
      row.append(pick, remove);
      return row;
    });
    panel.querySelector('.mp-list').replaceChildren(...items);
    if (!items.length) panel.querySelector('.mp-list').append(make('li', { className: 'mp-empty', textContent: tracks.length ? 'Tidak ada lagu yang cocok.' : 'Belum ada lagu.' }));
  }
  function reset() {
    audio.pause(); audio.removeAttribute('src'); audio.load();
    prefs.current = ''; prefs.time = 0; savePrefs();
    panel.querySelector('.mp-title').textContent = 'Belum ada lagu';
    panel.querySelector('.mp-artist').textContent = 'Tambahkan berkas atau seret ke sini.';
    setCover(null);
    $('seek').value = 0; $('seek').style.setProperty('--p', '0%'); $('now').textContent = $('total').textContent = '0:00';
  }
  async function drop(id) {
    tracks = tracks.filter(track => track.id !== id);
    if (prefs.current === id) reset();
    list();
    try { await store('readwrite', db => db.delete(id)); } catch (_) { status('Lagu belum terhapus dari penyimpanan.'); }
  }
  async function add(files) {
    const audioFiles = Array.from(files).filter(file => file.type.startsWith('audio/') || /\.(mp3|m4a|aac|wav|ogg|opus|flac)$/i.test(file.name));
    if (!audioFiles.length) { status('Tidak ada berkas audio.'); return; }
    let added = 0;
    let unsaved = 0;
    for (const file of audioFiles) {
      const id = `${file.name}|${file.size}`;
      if (tracks.some(track => track.id === id)) continue;
      const track = { id, name: file.name, blob: file, added: Date.now() + added };
      tracks.push(track); added += 1;
      try { await store('readwrite', db => db.put(track)); } catch (_) { unsaved += 1; }
    }
    if (!prefs.current && tracks.length) load(tracks[0].id);
    list();
    status(`${added} lagu ditambahkan.${unsaved ? ` ${unsaved} hanya tersimpan sampai halaman ditutup.` : ''}`);
  }

  function sync() {
    const modes = { off: 'Ulang: mati', all: 'Ulang: semua lagu', one: 'Ulang: satu lagu' };
    const repeat = $('repeat');
    $('shuffle').setAttribute('aria-pressed', String(prefs.shuffle));
    repeat.setAttribute('aria-pressed', String(prefs.repeat !== 'off'));
    repeat.dataset.mode = prefs.repeat;
    repeat.setAttribute('aria-label', modes[prefs.repeat]); repeat.title = modes[prefs.repeat];
    const silent = audio.muted || prefs.volume === 0;
    const mute = $('mute');
    mute.setAttribute('aria-pressed', String(audio.muted));
    mute.innerHTML = ic(silent ? 'mute' : 'volume');
    mute.setAttribute('aria-label', audio.muted ? 'Aktifkan suara' : 'Bisukan'); mute.title = mute.getAttribute('aria-label');
    $('volume').value = prefs.volume; $('volume').style.setProperty('--p', `${prefs.volume * 100}%`);
    $('rate').value = String(prefs.rate);
    panel.querySelectorAll('[data-eq]').forEach(input => { input.value = prefs.eq[input.dataset.eq]; });
    audio.volume = prefs.volume;
  }
  const open = value => { panel.hidden = !value; toggle.setAttribute('aria-expanded', String(value)); if (value) draw(); };
  const seekBy = seconds => { if (Number.isFinite(audio.duration)) audio.currentTime = Math.min(audio.duration, Math.max(0, audio.currentTime + seconds)); };

  toggle.addEventListener('click', () => open(panel.hidden));
  panel.addEventListener('click', async event => {
    const act = event.target.closest('button[data-mp]')?.dataset.mp;
    if (act === 'view-now') view('now');
    if (act === 'view-queue') view('queue');
    if (act === 'close') { open(false); (getComputedStyle(toggle).display === 'none' ? document.getElementById('ahFloatingTrigger') : toggle)?.focus(); }
    if (act === 'play') audio.paused ? play() : audio.pause();
    if (act === 'prev') audio.currentTime > 3 ? (audio.currentTime = 0) : step(-1);
    if (act === 'next') step(1);
    if (act === 'shuffle') prefs.shuffle = !prefs.shuffle;
    if (act === 'repeat') prefs.repeat = { off: 'all', all: 'one', one: 'off' }[prefs.repeat];
    if (act === 'mute') audio.muted = !audio.muted;
    if (act === 'add') $('files').click();
    if (act === 'folder') $('dir').click();
    if (act === 'clear' && tracks.length && window.confirm('Hapus semua lagu dari pemutar? Berkas asli di laptop tetap ada.')) {
      tracks = []; reset(); list();
      try { await store('readwrite', db => db.clear()); } catch (_) { status('Penyimpanan belum bisa dikosongkan.'); }
    }
    sync(); savePrefs();
  });
  panel.addEventListener('input', event => {
    const target = event.target;
    if (target.dataset.mp === 'seek' && Number.isFinite(audio.duration)) audio.currentTime = target.value / 1000 * audio.duration;
    if (target.dataset.mp === 'seek') target.style.setProperty('--p', `${target.value / 10}%`);
    if (target.dataset.mp === 'volume') { prefs.volume = Number(target.value); audio.volume = prefs.volume; audio.muted = false; sync(); savePrefs(); }
    if (target.dataset.mp === 'search') list();
    if (target.dataset.eq !== undefined) {
      prefs.eq[target.dataset.eq] = Number(target.value);
      if (filters.length) filters[target.dataset.eq].gain.value = Number(target.value);
      savePrefs();
    }
  });
  panel.addEventListener('change', event => {
    const target = event.target;
    if (target.type === 'file') { add(target.files); target.value = ''; }
    if (target.dataset.mp === 'rate') { prefs.rate = Number(target.value); audio.playbackRate = audio.defaultPlaybackRate = prefs.rate; savePrefs(); }
    if (target.dataset.mp === 'sleep') {
      window.clearTimeout(sleepTimer);
      const minutes = Number(target.value);
      if (minutes) sleepTimer = window.setTimeout(() => { audio.pause(); target.value = '0'; status('Timer selesai, musik dijeda.'); }, minutes * 60000);
      status(minutes ? `Musik dijeda dalam ${minutes} menit.` : 'Timer dimatikan.');
    }
  });
  panel.addEventListener('dragover', event => { event.preventDefault(); panel.classList.add('is-drop'); });
  panel.addEventListener('dragleave', () => panel.classList.remove('is-drop'));
  panel.addEventListener('drop', event => { event.preventDefault(); panel.classList.remove('is-drop'); add(event.dataTransfer.files); });
  panel.addEventListener('keydown', event => {
    if (event.key === 'Escape') { open(false); (getComputedStyle(toggle).display === 'none' ? document.getElementById('ahFloatingTrigger') : toggle)?.focus(); return; }
    if (event.target.matches('input, select, button, summary')) return;
    if (event.key === ' ') { event.preventDefault(); audio.paused ? play() : audio.pause(); }
    if (event.key === 'ArrowRight') seekBy(5);
    if (event.key === 'ArrowLeft') seekBy(-5);
  });
  panel.tabIndex = -1;

  let lastSaved = 0;
  audio.addEventListener('loadedmetadata', () => {
    $('total').textContent = clock(audio.duration);
    if (resumeAt && resumeAt < audio.duration) audio.currentTime = resumeAt;
    resumeAt = 0;
  });
  audio.addEventListener('timeupdate', () => {
    $('now').textContent = clock(audio.currentTime);
    if (Number.isFinite(audio.duration)) { $('seek').value = audio.currentTime / audio.duration * 1000; $('seek').style.setProperty('--p', `${audio.currentTime / audio.duration * 100}%`); }
    if (audio.currentTime) prefs.time = audio.currentTime;
    if (Date.now() - lastSaved > 3000) { lastSaved = Date.now(); savePrefs(); }
  });
  const playing = () => { $('play').innerHTML = ic(audio.paused ? 'play' : 'pause') + `<span class="mp-sr">${audio.paused ? 'Putar' : 'Jeda'}</span>`; $('play').dataset.state = audio.paused ? 'paused' : 'playing'; panel.classList.toggle('is-playing', !audio.paused); toggle.classList.toggle('is-playing', !audio.paused); draw(); };
  audio.addEventListener('play', playing);
  audio.addEventListener('pause', playing);
  audio.addEventListener('ended', () => { prefs.time = 0; if (prefs.repeat === 'one') { audio.currentTime = 0; play(); } else step(1, true); });
  window.addEventListener('pagehide', savePrefs);
  if ('mediaSession' in navigator) {
    for (const [action, handler] of [['play', play], ['pause', () => audio.pause()], ['previoustrack', () => step(-1)], ['nexttrack', () => step(1)], ['seekbackward', () => seekBy(-10)], ['seekforward', () => seekBy(10)]]) {
      try { navigator.mediaSession.setActionHandler(action, handler); } catch (_) {}
    }
  }

  document.body.append(panel, toggle);
  sync();
  store('readonly', db => db.getAll()).then(saved => {
    tracks = (saved || []).sort((a, b) => a.added - b.added).concat(tracks);
    if (tracks.some(track => track.id === prefs.current)) load(prefs.current);
    list();
    if (!tracks.length) view('queue');
  }).catch(() => status('Lagu tidak bisa disimpan di browser ini.'));
})();
