// The PMPS 2.5.1 section of the demo page: a wall of covers, the style explorer and a player docked at the bottom that
// plays on through the songs shown (SoundCloud's widget; its API script loads with the first song played).
(() => {
  const data = window.PMPS251;
  const root = document.getElementById('pmps-251');
  if (!data || !root) return;
  // only the songs already on SoundCloud are shown: the page goes live while the playlist is still being filled
  const total = (data.tracks || []).length;
  const all = (data.tracks || []).filter(t => t.url);
  const esc = s => String(s ?? '').replace(/[&<>"']/g, c => ({ '&': '&amp;', '<': '&lt;', '>': '&gt;', '"': '&quot;', "'": '&#39;' }[c]));
  const PLAY = '<svg viewBox="0 0 24 24" fill="currentColor" aria-hidden="true"><path d="M7 4.5v15l12.5-7.5z"/></svg>';
  const art = t => `assets/demo-251/${String(t.k).padStart(3, '0')}.webp`;
  const mmss = s => `${Math.floor(s / 60)}:${String(Math.round(s % 60)).padStart(2, '0')}`;
  const widgetSrc = url => 'https://w.soundcloud.com/player/?url=' + encodeURIComponent(url)
    + '&color=%23f472b6&auto_play=true&hide_related=true&show_comments=false&show_user=false&show_reposts=false&show_teaser=false&visual=false';
  const ready = all;
  const LANG = { Japanese: 'ja', Korean: 'ko', Chinese: 'zh', Mandarin: 'zh', Cantonese: 'zh', Arabic: 'ar', Hindi: 'hi', Russian: 'ru', Greek: 'el', Hebrew: 'he', Thai: 'th', Persian: 'fa' };
  const langAttr = t => (LANG[t.language] ? ` lang="${LANG[t.language]}"` : '');

  // ---- stars: 0 to 5 in halves, drawn as a filled share of five
  const stars = (value, other) => value == null ? '' :
    `<span class="x-stars" role="img" aria-label="${value} of 5 stars by measure" title="${value} of 5 stars by measure${other != null ? ` - the other take of this style: ${other}` : ''}">`
    + `<span class="x-stars-on" style="width:${value * 20}%">★★★★★</span>★★★★★</span>`;

  // ---- the facts
  const sung = all.filter(t => t.vocal).length;
  const families = [...new Set(all.map(t => t.family))];
  const languages = new Set(all.filter(t => t.vocal && t.language).map(t => t.language));
  const rated = all.filter(t => t.stars != null);
  const mean = rated.reduce((n, t) => n + t.stars, 0) / (rated.length || 1);
  const minutes = Math.round(all.reduce((n, t) => n + (t.seconds || 0), 0) / 60);
  document.getElementById('x-facts').innerHTML = [
    `<b>${all.length}</b> songs`, `<b>${families.length}</b> style families`, `<b>${sung}</b> sung · <b>${all.length - sung}</b> instrumental`,
    `<b>${languages.size}</b> languages`, `<b>${Math.floor(minutes / 60)} h ${minutes % 60} min</b> of music`,
    `<b>${mean.toFixed(2)}</b> ★ on average`, `<b>${data.generated}</b> made in <b>${data.hours} h</b> on one PC`,
  ].map(x => `<span class="fact">${x}</span>`).join('');
  document.getElementById('x-settings').innerHTML = (data.settings || []).map(s =>
    s.includes('ACE Music') ? `<span>${esc(s).replace('ACE Music', '<a href="https://acemusic.ai" target="_blank" rel="noopener">ACE Music</a>')}</span>` : `<span>${esc(s)}</span>`).join('');
  const open = document.getElementById('x-open');
  if (data.playlist) open.href = data.playlist; else open.hidden = true;
  const pending = total - all.length;
  const note = document.getElementById('x-pending');
  if (pending) {
    note.hidden = false;
    note.textContent = `${all.length} of ${total} songs are on SoundCloud so far - the others follow over the next days.`;
    document.getElementById('x-all').lastChild.textContent = `Play all ${all.length}`;
    document.getElementById('x-search').setAttribute('aria-label', `Search the ${all.length} songs`);
  }

  // ============================== the docked player ==============================
  const dock = document.getElementById('dock');
  const frameBox = document.getElementById('dock-frame');
  let widget = null, apiLoading = null, queue = [], index = -1, mode = '';
  const loadApi = () => apiLoading ||= new Promise(resolve => {
    if (window.SC?.Widget) return resolve(true);
    const s = document.createElement('script'); s.src = 'https://w.soundcloud.com/player/api.js';
    s.onload = () => resolve(!!window.SC?.Widget); s.onerror = () => resolve(false); document.head.append(s);
  });
  function show(t) {
    dock.hidden = false; document.body.classList.add('docked');
    document.getElementById('dock-art').src = t ? art(t) : 'assets/demo-251/001.webp';
    const title = document.getElementById('dock-title');
    title.textContent = t ? t.title : data.title; title.lang = t && LANG[t.language] ? LANG[t.language] : '';
    document.getElementById('dock-sub').innerHTML = t ? `${String(t.k).padStart(3, '0')} · ${esc(t.template)} ${stars(t.stars, t.other)}` : `the whole playlist, in the order of the templates`;
    const link = document.getElementById('dock-link'); link.href = t ? t.url : data.playlist;
    root.querySelectorAll('.x-card.now').forEach(c => c.classList.remove('now'));
    if (t) root.querySelector(`.x-card[data-k="${t.k}"]`)?.classList.add('now');
  }
  async function play(url) {
    // the first time an iframe of its own (it carries the click's permission to play); then the API changes the song
    if (!widget) {
      frameBox.replaceChildren();
      const f = document.createElement('iframe'); f.allow = 'autoplay'; f.title = 'SoundCloud player'; f.src = widgetSrc(url);
      frameBox.append(f);
      if (await loadApi()) {
        widget = window.SC.Widget(f);
        widget.bind(window.SC.Widget.Events.FINISH, () => { if (mode === 'track') step(1); });
      }
      return;
    }
    widget.load(url, { auto_play: true, color: '#f472b6', hide_related: true, show_comments: false, show_user: false, show_reposts: false, show_teaser: false, visual: false });
  }
  function playTrack(t, list) {
    if (!t?.url) return;
    queue = (list || shown).filter(x => x.url); index = queue.indexOf(t); if (index < 0) { queue = [t]; index = 0; }
    mode = 'track'; show(t); play(t.url);
    for (const film of document.querySelectorAll('.film video')) film.pause();
  }
  function step(by) {
    if (mode === 'playlist') { by > 0 ? widget?.next() : widget?.prev(); return; }
    if (!queue.length) return;
    index = (index + by + queue.length) % queue.length; show(queue[index]); play(queue[index].url);
  }
  function surprise() {
    const pool = ready.length ? ready : [];
    if (!pool.length) return;
    const t = pool[Math.floor(Math.random() * pool.length)];
    playTrack(t, pool);
    const card = root.querySelector(`.x-card[data-k="${t.k}"]`);
    if (card) card.scrollIntoView({ behavior: 'smooth', block: 'center' });
  }
  function playAll() {
    if (!data.playlist) return;
    mode = 'playlist'; queue = []; show(null); play(data.playlist);
  }
  document.getElementById('dock-prev').addEventListener('click', () => step(-1));
  document.getElementById('dock-next').addEventListener('click', () => step(1));
  document.getElementById('dock-shuffle').addEventListener('click', surprise);
  document.getElementById('dock-close').addEventListener('click', () => {
    widget?.pause(); dock.hidden = true; document.body.classList.remove('docked');
    root.querySelectorAll('.x-card.now').forEach(c => c.classList.remove('now'));
  });
  document.getElementById('x-all').addEventListener('click', playAll);
  document.getElementById('x-surprise').addEventListener('click', surprise);
  if (!data.playlist) document.getElementById('x-all').hidden = true;

  // ============================== the wall of covers ==============================
  // three rows drifting sideways (still for those who ask for less motion); a cover plays its song
  const wall = document.getElementById('x-wall');
  const shuffled = [...all].sort((a, b) => ((a.k * 7919) % 251) - ((b.k * 7919) % 251));
  const third = Math.ceil(shuffled.length / 3);
  for (let r = 0; r < 3; r++) {
    const row = document.createElement('div'); row.className = 'x-row'; row.style.setProperty('--speed', `${150 + r * 40}s`);
    if (r === 1) row.classList.add('rev');
    const part = shuffled.slice(r * third, (r + 1) * third);
    const tiles = part.map(t => `<button type="button" class="x-tile" tabindex="-1" data-k="${t.k}" title="${esc(t.title)} · ${esc(t.template)}"><img src="${art(t)}" alt="" loading="lazy" decoding="async" width="160" height="160"></button>`).join('');
    row.innerHTML = `<div class="x-track">${tiles}${tiles}</div>`;
    wall.append(row);
  }
  wall.addEventListener('click', e => {
    const tile = e.target.closest('.x-tile'); if (!tile) return;
    const t = all.find(x => x.k === Number(tile.dataset.k));
    if (t?.url) playTrack(t, ready);
  });

  // ============================== the explorer ==============================
  const grid = document.getElementById('x-grid'), search = document.getElementById('x-search'), type = document.getElementById('x-type');
  const sort = document.getElementById('x-sort'), count = document.getElementById('x-count'), chips = document.getElementById('x-families');
  let family = '', shown = all;
  const counts = new Map(); for (const t of all) counts.set(t.family, (counts.get(t.family) || 0) + 1);
  for (const fam of ['', ...families]) {
    const b = document.createElement('button'); b.type = 'button'; b.className = 'chip'; b.dataset.family = fam;
    b.innerHTML = fam ? `${esc(fam)} <span class="n">${counts.get(fam)}</span>` : `All styles <span class="n">${all.length}</span>`;
    b.setAttribute('aria-pressed', String(fam === ''));
    b.addEventListener('click', () => { family = fam; chips.querySelectorAll('.chip').forEach(c => c.setAttribute('aria-pressed', String(c.dataset.family === fam))); render(); });
    chips.append(b);
  }
  function card(t) {
    const el = document.createElement('article'); el.className = 'x-card'; el.dataset.k = t.k;
    const badges = [t.vocal ? `<span class="badge type">Sung${t.language ? ` · ${esc(t.language)}` : ''}</span>` : '<span class="badge type inst">Instrumental</span>',
      t.bpm ? `<span class="badge">${t.bpm} BPM</span>` : '', t.key ? `<span class="badge">${esc(t.key)}</span>` : '', t.seconds ? `<span class="badge">${mmss(t.seconds)}</span>` : ''].join('');
    el.innerHTML = `<button type="button" class="x-art"${t.url ? '' : ' disabled'} aria-label="${t.url ? `Play ${esc(t.title)}` : `${esc(t.title)} - on SoundCloud soon`}">`
      + `<img src="${art(t)}" alt="" loading="lazy" decoding="async" width="320" height="320"><span class="x-num">${String(t.k).padStart(3, '0')}</span>`
      + (t.url ? `<span class="x-go">${PLAY}</span>` : '<span class="soon">Soon on SoundCloud</span>') + `<span class="x-eq" aria-hidden="true"><b></b><b></b><b></b></span></button>`
      + `<div class="x-body"><h3 dir="auto"${langAttr(t)}>${t.url ? `<a href="${esc(t.url)}" target="_blank" rel="noopener">${esc(t.title)}</a>` : esc(t.title)}</h3>`
      + `<div class="x-tpl">${esc(t.template)}</div><div class="x-line">${stars(t.stars, t.other)}<span class="x-fam">${esc(t.family)}</span></div>`
      + `<div class="badges">${badges}</div></div>`;
    el.querySelector('.x-art').addEventListener('click', () => playTrack(t, shown));
    return el;
  }
  const ORDER = {
    playlist: (a, b) => a.k - b.k,
    stars: (a, b) => (b.stars ?? 0) - (a.stars ?? 0) || a.k - b.k,
    title: (a, b) => a.title.localeCompare(b.title),
    family: (a, b) => a.family.localeCompare(b.family) || a.k - b.k,
  };
  let cards = new Map();
  function render() {
    const q = search.value.trim().toLowerCase();
    shown = all.filter(t => (!family || t.family === family) && (!type.value || (type.value === 'sung') === t.vocal)
      && (!q || [t.title, t.template, t.genre, t.family, t.language, t.key].join(' ').toLowerCase().includes(q)));
    shown.sort(ORDER[sort.value] || ORDER.playlist);
    grid.replaceChildren(...(shown.length ? shown.map(t => cards.get(t.k) || cards.set(t.k, card(t)).get(t.k)) : [Object.assign(document.createElement('div'), { className: 'empty', textContent: 'No song matches the filter.' })]));
    count.textContent = `${shown.length} of ${all.length}`;
  }
  search.addEventListener('input', render); type.addEventListener('change', render); sort.addEventListener('change', render);
  render();
})();
