// The demo site: a dial through the styles, the cover of the song tuned in over the whole screen, its notes at the foot.
// Songs: demo-251.js (generated from the upload). Covers, notes and clips: demo-notes.js, assets/songs/ (tools/demo_notes.py).
// A few songs have a clip here and start at once; every other one streams from SoundCloud, contacted on the first play.
(() => {
  const data = window.PMPS251
  const notes = window.PLENIO_NOTES || {}
  const clips = new Set(window.PLENIO_CLIPS?.songs || [])
  if (!data) return
  const $ = (id) => document.getElementById(id)
  const total = data.tracks.length
  const songs = data.tracks.filter((t) => t.url)
  const byNumber = new Map(songs.map((t) => [t.k, t]))
  const still = matchMedia('(prefers-reduced-motion:reduce)').matches

  const number = (t) => String(t.k).padStart(3, '0')
  const accent = (t) => notes[t.k]?.[3] || '#ffd9a0'
  const small = (t) => `assets/demo-251/${number(t)}.webp`, large = (t) => `assets/songs/${number(t)}.avif`
  const styleName = (t) => t.template.replace(/\s*\(instrumental\)\s*/i, '').replace(/\b(edm|idm|jrpg|uk|us|bpm|r&b)\b/gi, (m) => m.toUpperCase())
  const LANG = { Japanese: 'ja', Korean: 'ko', Chinese: 'zh', Mandarin: 'zh', Cantonese: 'zh', Arabic: 'ar', Hindi: 'hi', Hinglish: 'hi', Urdu: 'ur', Russian: 'ru', Greek: 'el', Hebrew: 'he', Thai: 'th', Persian: 'fa', German: 'de', French: 'fr', Spanish: 'es', Portuguese: 'pt', Italian: 'it' }
  /** How it is sung, how fast and, where there is room, in which key. */
  const facts = (t, key) => [t.vocal ? (t.language ? `sung in ${t.language}` : 'wordless voices') : 'instrumental', t.bpm ? `${t.bpm} BPM` : '', key ? t.key : ''].filter(Boolean).join(', ')

  // ---- the tour: the songs with a clip, in an order that changes the room every time
  const TOUR = [2, 58, 191, 167, 70, 152, 22, 173, 96, 121, 141, 49, 95, 126].filter((k) => clips.has(k) && byNumber.has(k))
  let mode = TOUR.length ? 'tour' : 'all'
  let current = byNumber.get(TOUR[0]) || songs[0]

  // ============================== the notes ==============================
  const canvas = $('notes'), ctx = canvas.getContext('2d')
  /** Flat [gap, length, pitch, ...] in hundredths of a second -> [start, end, pitch] in seconds. */
  const unpack = (flat) => { const out = []; let at = 0; for (let i = 0; i < (flat?.length || 0); i += 3) { at += flat[i]; out.push([at / 100, (at + flat[i + 1]) / 100, flat[i + 2]]) } return out }
  const shapes = new Map()
  function shapeOf(t) {
    if (!shapes.has(t.k)) {
      const [start, voice, band] = notes[t.k] || [0, [], []]
      shapes.set(t.k, { start, tracks: [unpack(voice), unpack(band)], sections: [], whole: false })
    }
    return shapes.get(t.k)
  }
  const fetching = new Set()
  /** All notes of a song, when it plays on beyond its excerpt. */
  async function wholeShape(t) {
    const shape = shapeOf(t)
    if (shape.whole || fetching.has(t.k)) return
    fetching.add(t.k)
    try {
      const full = await (await fetch(`assets/songs/${number(t)}.json`)).json()
      Object.assign(shape, { tracks: [unpack(full.voice), unpack(full.band)], sections: full.sections, whole: true })
    } catch { /* the excerpt's notes stay */ } finally { fetching.delete(t.k) }
  }
  /** The pitches the picture shows: those near the moment, so that a melody fills its room whatever its register. While
   * the song plays, the frame glides after them. */
  let framed = null
  function rangeAt(shape, from, to, glide) {
    let low = Infinity, high = -Infinity
    for (const track of shape.tracks) for (const [start, end, pitch] of track) if (end >= from && start <= to) { low = Math.min(low, pitch); high = Math.max(high, pitch) }
    if (low > high) [low, high] = framed || [58, 72]
    const middle = (low + high) / 2, half = Math.max(5.5, (high - low) / 2 + 0.5)
    const goal = [middle - half, middle + half]
    framed = glide && framed ? framed.map((v, i) => v + (goal[i] - v) * 0.045) : goal
    return framed
  }
  let size = [0, 0], stage = [0, 0]
  function fit() {
    const box = canvas.getBoundingClientRect(), scale = Math.min(2, devicePixelRatio || 1), whole = $('stage').getBoundingClientRect()
    size = [box.width, box.height]; stage = [whole.width, whole.height]
    canvas.width = Math.round(box.width * scale); canvas.height = Math.round(box.height * scale); ctx.setTransform(scale, 0, 0, scale, 0, 0)
    fitName(); drawDial()
  }

  // ============================== the cover ==============================
  let covering = 0
  /** The song's cover over the whole screen: the small picture at once, the large one when it is here. ``quick``: while
   * the dial turns, only the small one. */
  function coverOf(t, quick) {
    const turn = ++covering, box = $('covers')
    const put = (url, then) => {
      const img = new Image(); img.alt = ''
      img.onload = () => {
        if (turn !== covering) return
        if (quick) { img.className = 'shown now'; box.replaceChildren(img); return }
        box.append(img); void img.offsetWidth; img.className = 'shown'
        // the pictures under it go once it is there
        setTimeout(() => { while (box.firstChild && box.firstChild !== img && box.lastChild === img) box.firstChild.remove() }, 500)
        then?.()
      }
      img.onerror = () => then?.()
      img.src = url
    }
    put(small(t), quick ? null : () => put(large(t)))
  }

  /** The largest type the style's name fits the stage in: one line if it can, two or three if it must. */
  const measure = document.createElement('canvas').getContext('2d')
  function fitName() {
    const words = styleName(current).split(' '), width = stage[0] - 2 * parseFloat(getComputedStyle($('stage')).paddingLeft)
    const portrait = stage[0] < 821, room = stage[1] * (portrait ? 0.27 : 0.33)
    measure.font = '800 100px Inter, Arial, sans-serif'
    if ('letterSpacing' in measure) measure.letterSpacing = '-5.8px'
    let best = 0
    for (let lines = 1; lines <= Math.min(3, words.length); lines++) {
      // the best split of the words into this many lines
      const widest = (at, left) => {
        if (left === 1) return measure.measureText(words.slice(at).join(' ')).width
        let least = Infinity
        for (let end = at + 1; end <= words.length - left + 1; end++) least = Math.min(least, Math.max(measure.measureText(words.slice(at, end).join(' ')).width, widest(end, left - 1)))
        return least
      }
      best = Math.max(best, Math.min((width * 0.985 * 100) / widest(0, lines), room / (lines * 0.87)))
    }
    $('style').style.fontSize = `${Math.min(best, stage[0] * (portrait ? 0.24 : 0.165)).toFixed(1)}px`
  }

  const zoom = () => Math.max(6, Math.min(15, size[0] / 100))  // seconds across the screen
  const HEAD = 0.3  // where on the screen the music is
  function drawNotes(time) {
    const [w, h] = size, shape = shapeOf(current), light = accent(current)
    ctx.clearRect(0, 0, w, h)
    const span = zoom(), left = time - span * HEAD, right = left + span
    const [low, high] = rangeAt(shape, left - 1, right + 1.5, playing), row = h / (high - low + 1)
    const height = Math.max(5, Math.min(row * 0.92, 11))
    // what has sounded stands in the cover's colour, the note that sounds in white, what comes next waits
    for (const [track, wait] of [[1, 0.34], [0, 0.62]]) {
      for (const [start, end, pitch] of shape.tracks[track]) {
        if (end < left || start > right) continue
        const x = Math.round(((start - left) / span) * w), x2 = Math.round(((end - left) / span) * w) - 2
        const on = playing && start <= time && time < end
        ctx.globalAlpha = on || start <= time ? 1 : wait
        ctx.fillStyle = on ? '#fff' : start <= time ? light : '#fff'
        const tall = on ? height + 4 : height
        ctx.fillRect(x, Math.round((high - pitch + 0.5) * row - tall / 2), Math.max(4, x2 - x), Math.round(tall))
      }
    }
    ctx.globalAlpha = 1
  }

  // ============================== sound ==============================
  const clip = new Audio(); clip.preload = 'none'
  let source = '', playing = false, widget = null, widgetReady = null, at = { seconds: 0, when: 0 }
  const clipUrl = (t) => `assets/songs/${number(t)}.m4a`
  /** Where the music is now, in the song's seconds. */
  function now() {
    if (source === 'clip') return shapeOf(current).start + clip.currentTime
    if (source === 'cloud') return at.seconds + (playing ? Math.min(1.5, (performance.now() - at.when) / 1000) : 0)
    return shapeOf(current).start
  }
  function cloudApi() {
    return (widgetReady ||= new Promise((resolve) => {
      if (window.SC?.Widget) return resolve(true)
      const s = document.createElement('script'); s.src = 'https://w.soundcloud.com/player/api.js'
      s.onload = () => resolve(!!window.SC?.Widget); s.onerror = () => resolve(false); document.head.append(s)
    }))
  }
  const OPTIONS = { auto_play: true, color: '#0b0a09', hide_related: true, show_comments: false, show_user: true, show_reposts: false, show_teaser: false, show_artwork: false, visual: false }
  async function playCloud(t) {
    clip.pause(); source = 'cloud'; const start = shapeOf(t).start
    at = { seconds: start, when: performance.now() }
    const seek = { ms: start * 1000, tries: 0 }
    wanted = seek; loading = !!widget
    if (!widget) {
      // an iframe of its own at first: it carries the click's permission to play
      const f = document.createElement('iframe'); f.allow = 'autoplay; encrypted-media'; f.title = 'SoundCloud player'
      f.src = 'https://w.soundcloud.com/player/?url=' + encodeURIComponent(t.url) + '&' + new URLSearchParams(Object.entries(OPTIONS).map(([k, v]) => [k, String(v)]))
      $('sc').hidden = false; $('sc').replaceChildren(f)
      if (!(await cloudApi())) return setPlaying(true)
      widget = window.SC.Widget(f)
      const E = window.SC.Widget.Events
      widget.bind(E.PLAY, () => { if (source === 'cloud') setPlaying(true) })
      widget.bind(E.PAUSE, () => { if (source === 'cloud') setPlaying(false) })
      widget.bind(E.PLAY_PROGRESS, (e) => {
        if (source !== 'cloud' || loading) return  // (while another song loads, the one before still reports)
        // SoundCloud starts at the beginning: on to the part to hear first (asked again until it is there)
        if (wanted && Math.abs(e.currentPosition - wanted.ms) > 2500 && wanted.tries++ < 5) { widget.seekTo(wanted.ms); return }
        wanted = null; at = { seconds: e.currentPosition / 1000, when: performance.now() }
      })
      widget.bind(E.FINISH, () => { if (source === 'cloud') step(1) })
    } else {
      widget.load(t.url, { ...OPTIONS, callback: () => { if (wanted === seek) { loading = false; widget.play() } } })
    }
    $('sc').hidden = false
    setPlaying(true)
  }
  async function playClip(t) {
    widget?.pause(); source = 'clip'; $('sc').hidden = true
    if (!clip.src.endsWith(clipUrl(t))) clip.src = clipUrl(t)
    try { await clip.play(); setPlaying(true) } catch (error) { if (error.name !== 'AbortError') setPlaying(false) }
  }
  clip.addEventListener('ended', () => step(1))
  clip.addEventListener('pause', () => { if (source === 'clip' && !clip.ended) setPlaying(false) })
  function play(t = current, whole = false) {
    if (t !== current) show(t)
    wholeShape(t)
    const useClip = clips.has(t.k) && mode === 'tour' && !whole
    if (useClip) playClip(t)
    else if (source === 'cloud' && loaded === t.k && widget) { widget.play(); setPlaying(true) }
    else { loaded = t.k; playCloud(t) }
    session(t)
  }
  let loaded = 0, wanted = null, loading = false
  function pause() { source === 'cloud' ? widget?.pause() : clip.pause(); setPlaying(false) }
  const toggle = () => (playing ? pause() : play(current, source === 'cloud'))
  function step(by) {
    const list = mode === 'tour' ? TOUR.map((k) => byNumber.get(k)) : shown.length ? shown : songs
    const i = list.indexOf(current)
    const t = list[(i + by + list.length) % list.length]
    const go = playing || clip.ended
    show(t); go ? play(t) : idle()
  }
  function idle() { source = ''; frame() }
  function setPlaying(value) {
    playing = value
    for (const id of ['play', 'now-play']) { $(id).classList.toggle('playing', value); $(id).setAttribute('aria-label', value ? 'Pause' : 'Play') }
    $('play').querySelector('span').textContent = value ? 'Pause' : 'Play'
    if (value) $('claim').classList.add('gone')
    $('whole').hidden = !(source === 'clip' && clips.has(current.k))
    bar(); if (value) loop()
  }
  function session(t) {
    if (!('mediaSession' in navigator)) return
    navigator.mediaSession.metadata = new MediaMetadata({ title: t.title, artist: `Plenio, ${styleName(t)}`, artwork: [{ src: small(t), type: 'image/webp' }] })
    for (const [name, act] of [['play', () => play()], ['pause', pause], ['nexttrack', () => step(1)], ['previoustrack', () => step(-1)]]) try { navigator.mediaSession.setActionHandler(name, act) } catch { /* not here */ }
  }

  // ============================== the stage ==============================
  let turning = false, wasPlaying = false
  function show(t) {
    current = t
    document.documentElement.style.setProperty('--accent', accent(t))
    coverOf(t, turning)
    $('style').textContent = styleName(t)
    $('song-title').textContent = t.title; $('song-title').lang = LANG[t.language] || ''
    $('song-facts').textContent = facts(t)
    $('now-style').textContent = styleName(t); $('now-title').textContent = t.title
    $('dial').setAttribute('aria-valuenow', songs.indexOf(t) + 1); $('dial').setAttribute('aria-valuetext', `${styleName(t)}, ${t.family}`)
    grid.querySelector('.on')?.classList.remove('on')
    grid.querySelector(`[data-k="${t.k}"]`)?.classList.add('on')
    fit(); frame()
  }
  const frame = () => drawNotes(now())
  let looping = false, inView = true
  function loop() {
    if (looping) return
    looping = true
    let last = 0
    const tick = (t) => {
      if (!playing) { looping = false; frame(); return }
      // with less motion asked for, the picture steps on now and then instead of gliding
      if (inView && (!still || t - last > 900)) { last = t; frame() }
      requestAnimationFrame(tick)
    }
    requestAnimationFrame(tick)
  }
  new IntersectionObserver(([e]) => { inView = e.isIntersecting && e.intersectionRatio > 0.35; bar() }, { threshold: [0, 0.35, 0.6] }).observe($('stage'))
  /** The bar at the foot: while something plays that the stage does not show, or that SoundCloud plays. */
  function bar() {
    const on = !!source && (!inView || source === 'cloud')
    if ($('now').hidden === !on) return
    $('now').hidden = !on; document.body.classList.toggle('now-on', on); if (inView) fit()
  }

  // ============================== the dial ==============================
  const dial = $('dial'), ticks = $('ticks'), tick = ticks.getContext('2d')
  const speeds = songs.map((t) => t.bpm || 100), slow = Math.min(...speeds), fast = Math.max(...speeds)
  function drawDial() {
    const box = dial.getBoundingClientRect(), scale = Math.min(2, devicePixelRatio || 1)
    ticks.width = Math.round(box.width * scale); ticks.height = Math.round(box.height * scale); tick.setTransform(scale, 0, 0, scale, 0, 0)
    const w = box.width / songs.length, here = songs.indexOf(current)
    songs.forEach((t, i) => {
      // a line per style, as tall as its song is fast; the one tuned in fills the dial
      const h = i === here ? box.height : box.height * (0.16 + 0.5 * ((speeds[i] - slow) / (fast - slow || 1)))
      tick.globalAlpha = i === here ? 1 : Math.abs(i - here) < 4 ? 0.8 : 0.45
      tick.fillStyle = i === here ? accent(current) : '#fff'
      tick.fillRect(Math.round(i * w), box.height - h, Math.max(1, i === here ? Math.max(4, w) : w * 0.5), h)
    })
  }
  const tune = (x) => {
    const box = dial.getBoundingClientRect(), t = songs[Math.max(0, Math.min(songs.length - 1, Math.floor(((x - box.left) / box.width) * songs.length)))]
    if (t !== current) { mode = 'all'; if (playing) { pause(); wasPlaying = true } source = ''; show(t) }
  }
  dial.addEventListener('pointerdown', (e) => { turning = true; wasPlaying = playing; dial.setPointerCapture(e.pointerId); tune(e.clientX) })
  dial.addEventListener('pointermove', (e) => { if (turning) tune(e.clientX) })
  const settle = () => { if (!turning) return; turning = false; coverOf(current); if (wasPlaying && !playing) play() }
  dial.addEventListener('pointerup', settle); dial.addEventListener('pointercancel', settle)
  dial.addEventListener('keydown', (e) => {
    const by = { ArrowRight: 1, ArrowUp: 1, ArrowLeft: -1, ArrowDown: -1, PageUp: 10, PageDown: -10 }[e.key]
    if (!by) return
    e.preventDefault(); e.stopPropagation(); mode = 'all'
    const go = playing; if (go) pause(); source = ''
    show(songs[(songs.indexOf(current) + by + songs.length) % songs.length]); if (go) play()
  })

  // ============================== all styles ==============================
  const grid = $('x-grid'), search = $('x-search'); let type = '', shown = songs, all = false
  const FIRST = 48
  $('x-open').href = data.playlist || $('x-open').href
  if (songs.length < total) { $('x-pending').hidden = false; $('x-pending').textContent = `${songs.length} of ${total} songs are online so far. The others follow over the next days.` }
  function list() {
    const q = search.value.trim().toLowerCase()
    shown = songs.filter((t) => (!type || (type === 'sung') === t.vocal) && (!q || [t.title, t.template, t.genre, t.family, t.language, t.key].join(' ').toLowerCase().includes(q)))
    // the first rows, and the rest on a press: the page stays light, and what is under the wall within reach
    const some = all || q || type ? shown : shown.slice(0, FIRST)
    grid.replaceChildren(...some.map((t) => {
      const b = document.createElement('button'); b.type = 'button'; b.dataset.k = t.k; b.title = `${t.title}: ${facts(t, true)}`
      b.setAttribute('aria-label', `Play ${styleName(t)}: ${t.title}`); if (t === current) b.className = 'on'
      const img = document.createElement('img'); img.src = small(t); img.alt = ''; img.loading = 'lazy'; img.decoding = 'async'; img.width = img.height = 320
      const name = document.createElement('b'); name.textContent = styleName(t)
      b.append(img, name); return b
    }))
    $('x-more').hidden = some.length === shown.length; $('x-more').textContent = `Show all ${songs.length} styles`
    if (!shown.length) { const p = document.createElement('p'); p.className = 'none'; p.textContent = 'No song matches. Try a style like "jazz" or a language.'; grid.append(p) }
    $('x-count').textContent = `${shown.length} of ${songs.length}`
  }
  grid.addEventListener('click', (e) => { const b = e.target.closest('button[data-k]'); if (!b) return; const t = byNumber.get(Number(b.dataset.k)); if (t === current && playing) return pause(); mode = 'all'; play(t) })
  $('x-more').addEventListener('click', () => { all = true; list(); grid.children[FIRST]?.focus({ preventScroll: true }) })
  search.addEventListener('input', list)
  for (const b of document.querySelectorAll('.seg button')) b.addEventListener('click', () => { type = b.dataset.type; for (const o of document.querySelectorAll('.seg button')) o.setAttribute('aria-pressed', String(o === b)); list() })
  $('x-surprise').addEventListener('click', () => { mode = 'all'; const pool = songs.filter((t) => t !== current); play(pool[Math.floor(Math.random() * pool.length)]) })

  // ============================== the rest ==============================
  $('play').addEventListener('click', toggle); $('now-play').addEventListener('click', toggle)
  $('next').addEventListener('click', () => step(1)); $('now-next').addEventListener('click', () => step(1))
  $('whole').addEventListener('click', () => { mode = 'all'; play(current, true) })
  document.addEventListener('keydown', (e) => {
    if (e.target.closest('input,textarea') || e.ctrlKey || e.metaKey || e.altKey) return
    if (e.key === ' ' && !e.target.closest('button,a')) { e.preventDefault(); toggle() } else if (e.key === 'ArrowRight') step(1); else if (e.key === 'ArrowLeft') step(-1)
  })
  // the score's film plays while it is seen; the big film on a click, with sound
  const score = $('score-film')
  if (!still) new IntersectionObserver(([e]) => (e.isIntersecting ? score.play().catch(() => {}) : score.pause()), { threshold: 0.35 }).observe(score)
  else score.controls = true
  $('watch').addEventListener('click', () => {
    if (playing) pause()
    const v = document.createElement('video'); v.src = 'assets/site/film.mp4'; v.controls = true; v.playsInline = true; v.poster = 'assets/site/film.jpg'
    $('watch').replaceWith(v); v.addEventListener('play', () => playing && pause()); v.play().catch(() => {}); v.focus()
  })
  addEventListener('resize', () => { fit(); frame() })
  document.fonts?.ready.then(() => { fit(); frame() })
  list(); show(current)

  // ---- a link to a style (``#style=jazz/bebop-instrumental``: Plenio's "Hear this style")
  function linked() {
    const id = /^#style=([\w/-]+)$/.exec(decodeURIComponent(location.hash))?.[1]
    if (!id) return
    const t = data.tracks.find((x) => x.id === id)
    if (!t) return
    if (!t.url) {  // its song is not online yet: the family's others
      search.value = t.family; list(); $('pmps-251').scrollIntoView(); return
    }
    if (playing) pause()
    mode = 'all'; source = ''; $('claim').classList.add('gone'); show(t); scrollTo(0, 0)
    $('play').focus({ preventScroll: true })
  }
  addEventListener('hashchange', linked); linked()
})()
