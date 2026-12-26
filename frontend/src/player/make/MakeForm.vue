<script setup lang="ts">
/**
 * The song form (owner's request 2026-10-25, docs/design/party-songs.md §4): a new song, or a cover of a recording
 * of one's own; a style - a vibe (a template of that group, another at every click), any template, or *Surprise
 * me* - that fills every field; what the song is about; the fields as lists of every value the templates have, each
 * with a value of one's own; and **Generate Song**. The player's page and the party guests' page use it alike.
 *
 * Made again from a song (owner's request 2026-10-26): a new take of it (its title, style and lyrics to change), a
 * new song like it (the form filled from its brief) or a cover of it - and for the admin and the player in your
 * network every setting of the studio besides (StudioPanel).
 *
 * It remembers everything one chose, as it is changed (``remember.ts``), and stays as it is when a song is ordered:
 * the next song starts from this one, until one clears the form (StartOver.vue). *Release at once* lets a maker skip hearing their song first; one's own
 * lyrics get section tag buttons, tags of one's own among them (a user's request of the same day).
 */
import { computed, nextTick, onBeforeUnmount, reactive, ref, watch } from 'vue'

import Icon from '../components/Icon.vue'
import ComboField from './ComboField.vue'
import StudioPanel from './StudioPanel.vue'
import StylePick from './StylePick.vue'
import type { MakeClient } from './client'
import { makeCredit } from '../engineCredit'
import { applyPreset, BUILT_IN_PRESETS, formatOf, matchingPreset, presetLine, presetMatters, presetModified, presetOf, type MakePreset } from './presets'
import { AGAIN_TEXT, LABELS, LIST_FIELDS, LYRICS_IDEA, OWN_LYRICS, VOCALS_TEXT, againStudio, applies, clock, fieldsOf, fromTemplate, missing, optionsFor, ownAllowed, requestOf, studioStart, summary, surprise, timeOfDay, untilText } from './form'
import type { Again, Draft, FormData, Kind, MakeJob, MakeStatus, Remake, SongDocuments, StudioSpec, StudioValues, StyleTemplate } from './form'
import { AT_ONCE, rememberOf, restoredFields, restoredKind, type Choice, type OtherKind, type Remembered } from './remember'
import { MAX_OWN_TAGS, OWN_TAG_LENGTH, SECTION_TAGS, insertTag, ownTag } from '../../shared/lyricsTags'

const props = defineProps<{
  client: MakeClient
  form: FormData
  status: MakeStatus | null
  editing?: MakeJob | null
  /** Made again from a song: what it starts from. */
  remake?: Remake | null
  /** The cover of a song of the library (``null``: none to show). */
  coverOf?: (songId: string) => string | null
  /** The presets of one's own (the player keeps them with the settings; the guests' page has none). */
  presets?: MakePreset[]
  /** What the form opens with: everything as it was left (``null``: the form's own). */
  remembered?: Remembered | null
  /** Section tags of one's own for one's own lyrics (``undefined``: none kept here). */
  myTags?: string[]
  /** A style chosen before the form opened (the short form's): it starts with it. */
  styleFirst?: string
}>()
const emit = defineEmits<{
  made: [job: MakeJob, edited: boolean]
  cancel: []
  savePreset: [preset: MakePreset]
  deletePreset: [id: string]
  remember: [values: Remembered]
  tags: [tags: string[]]
}>()

const AGAIN: Again[] = ['take', 'song', 'cover']
const AGAIN_ICON: Record<Again, 'refresh' | 'sparkles' | 'mic'> = { take: 'refresh', song: 'sparkles', cover: 'mic' }
const NO_DOCUMENTS: SongDocuments = { title: '', style: '', lyrics: '' }
const draft = reactive<Draft>({ kind: 'song', fields: {}, source: null, again: null, base: null, documents: { ...NO_DOCUMENTS }, studio: { fields: {}, release: {} } })
const lit = ref<Set<string>>(new Set())
const sending = ref(false)
const uploading = ref(false)
const error = ref('')
const listen = ref('')
const dragging = ref(false)
const lastGroup = ref('')
/** Counts the templates applied (the fields show the list again). */
const epoch = ref(0)
let litTimer = 0

const templates = computed(() => props.form.templates)
const vibes = computed(() => [...new Set(templates.value.map((t) => t.group))])
const chosen = computed<StyleTemplate | null>(() => templates.value.find((t) => t.id === draft.fields.template) ?? null)
const shownFields = computed(() => LIST_FIELDS.filter((name) => applies(name, draft)))
/** The music model (2.5): the whole studio chooses where ComfyUI offers more than YuE2; a new take keeps its song's. */
const engine = ref('yue2')
const engines = computed(() => props.form.engines ?? [])
const chosenEngine = computed(() => engines.value.find((e) => e.id === engine.value) ?? null)
/** Chosen before, no longer offered (ComfyUI changed): said, never replaced. */
/** ACE Music's credit for the song about to be made (its licence asks for a visible link where songs are made). */
const credit = computed(() => makeCredit(isTake.value ? 'yue2' : engine.value, draft.kind === 'cover' ? 'cover' : 'song', draft.studio?.fields['score.composer'], !!props.form.ace_composer))
const engineGone = computed(() => engine.value !== 'yue2' && engines.value.length > 0 && !chosenEngine.value)
const lacking = computed(() => missing(draft))
const editingNow = computed(() => !!props.editing)
const isTake = computed(() => draft.again === 'take')
/** The song's lyrics are one's own (1.5.0): sung as written, the writer writes none. */
const ownLyrics = computed(() => draft.fields.lyrics_from === OWN_LYRICS)
/** The lyrics from an idea or one's own: switching to one's own clears the template's idea for them. */
function setLyricsFrom(choice: string): void {
  if (draft.fields.lyrics_from === choice) return
  const idea = templates.value.find((t) => t.id === draft.fields.template)?.fields.lyrics ?? ''
  if (choice === OWN_LYRICS && draft.fields.lyrics?.trim() === idea.trim()) draft.fields.lyrics = ''
  if (choice === LYRICS_IDEA && !draft.fields.lyrics?.trim()) draft.fields.lyrics = idea
  draft.fields.lyrics_from = choice
}
/** The whole studio: the admin, the player in your network - when ComfyUI describes its templates. */
const full = computed(() => !!props.status?.me.full)
const spec = computed<StudioSpec | null>(() => (full.value ? ((draft.kind === 'cover' ? props.form.studio?.cover : props.form.studio?.song) ?? null) : null))
const original = computed<SongDocuments | null>(() => props.remake?.documents ?? null)
const changedLyrics = computed(() => isTake.value && !!original.value && (draft.documents?.lyrics ?? '').trim() !== original.value.lyrics.trim())
const changedDocuments = computed(() => isTake.value && !!original.value && (['title', 'style', 'lyrics'] as const).some((k) => (draft.documents?.[k] ?? '').trim() !== original.value?.[k].trim()))
const baseCover = computed(() => (draft.base?.id && props.coverOf ? props.coverOf(draft.base.id) : null))
const docLimit = (name: keyof SongDocuments): number => props.form.limits.documents?.[name] ?? (name === 'lyrics' ? 20000 : 2000)
const ahead = computed(() => props.status?.line.waiting ?? 0)
const free = computed(() => props.status?.line.free ?? 0)
const now = ref(Date.now() / 1000)
const clockTimer = window.setInterval(() => (now.value = Date.now() / 1000), 15000)

// --- presets, and several takes or songs at once (owner's request 2026-10-26) ----------------------------------
/** Released at once: the maker does not hear it first (owner's request 2026-11-01). */
const releaseNow = ref(false)
const hearsFirst = computed(() => !!props.status?.settings.listen_first && props.status?.me.kind !== 'admin')
/** How many: takes of one song, or songs of this form (the whole studio). */
const count = ref(1)
/** Beyond the buttons: a number of one's own (2.5.3). */
const FEW = [1, 2, 3, 4]
const mostAtOnce = computed(() => props.form.limits.at_once ?? AT_ONCE)
const counting = ref(false)
const countBox = ref<HTMLInputElement | null>(null)
function countMore(): void {
  counting.value = true
  if (count.value <= FEW.length) count.value = Math.min(FEW.length + 1, mostAtOnce.value)
  void nextTick(() => countBox.value?.select())
}
function countFew(n: number): void {
  counting.value = false
  count.value = n
}
/** The number typed: a whole one the player takes (``done``: leaving the field - the nearest one). */
function countTyped(event: Event, done = false): void {
  const box = event.target as HTMLInputElement
  const typed = Math.round(Number(box.value))
  if (typed >= 1 && typed <= mostAtOnce.value) count.value = typed
  else if (done && box.value.trim() && Number.isFinite(typed)) count.value = Math.max(1, Math.min(mostAtOnce.value, typed))
  if (done) box.value = String(count.value)
}
const several = ref<'takes' | 'songs'>('takes')
const chosenPreset = ref('')
const naming = ref(false)
const presetName = ref('')
const presets = computed(() => [...BUILT_IN_PRESETS, ...(props.presets ?? [])].filter((p) => !props.form.templates.length || presetMatters(p, draft, props.form, full.value)))
function usePreset(preset: MakePreset): void {
  const applied = applyPreset(preset, draft, props.form, spec.value)
  // only a preset kept before 2.5 says how many; the others leave the number as it is
  if (full.value && preset.takes) {
    count.value = applied.takes
    if (applied.takes > 1) several.value = 'takes'
  }
  chosenPreset.value = preset.id
  epoch.value += 1
  light(applied.set.filter((name) => !name.includes('.')))
}
function savePreset(): void {
  const preset = presetOf(presetName.value, draft)
  emit('savePreset', preset)
  chosenPreset.value = preset.id
  naming.value = false
  presetName.value = ''
}
/** The preset the form shows as chosen: the one picked, else the ready-made one whose quality the form has. */
const activePreset = computed(() => presets.value.find((p) => p.id === chosenPreset.value) ?? matchingPreset(presets.value, draft, spec.value))
/** ``Standard (modified)`` once a setting differs from the preset (2.5). */
const activeModified = computed(() => !!activePreset.value && presetModified(activePreset.value, draft, spec.value))
function presetLabel(p: MakePreset): string {
  return p.id === activePreset.value?.id && activeModified.value ? `${p.name} (modified)` : p.name
}
/** The request's count: takes of one song, or songs of this form - only the whole studio orders several. */
function counts(): { takes?: number; copies?: number } {
  if (!full.value || count.value <= 1 || editingNow.value) return {}
  if (isTake.value || several.value === 'takes') return { takes: count.value }
  return { copies: count.value }
}

function light(names: string[]): void {
  lit.value = new Set(names)
  window.clearTimeout(litTimer)
  litTimer = window.setTimeout(() => (lit.value = new Set()), 1400)
}

/** Fill every field from a template (``null``: none - the fields keep what they have). */
function useTemplate(template: StyleTemplate | null): void {
  if (!template) {
    draft.fields.template = 'none'
    return
  }
  const filled = fromTemplate(template, draft.kind, props.form, draft.fields)
  Object.assign(draft.fields, filled)
  // a preset chosen before keeps how long the song is and how it is sung (Party - fast stays about 1:30)
  const preset = presets.value.find((p) => p.id === chosenPreset.value)
  const format = preset ? formatOf(preset) : null
  if (format) applyPreset(format, draft, props.form, null)
  epoch.value += 1
  light(Object.keys(filled).filter((k) => filled[k]))
}
function pick(id: string): void {
  useTemplate(templates.value.find((t) => t.id === id) ?? null)
}
/** A vibe: a template of that group - one with singing first for a song - and another one at the next click. */
function vibe(group: string): void {
  const all = templates.value.filter((t) => t.group === group)
  const sung = all.filter((t) => t.fields.vocals !== 'instrumental')
  const pool = (draft.kind === 'song' && sung.length ? sung : all).filter((t) => t.id !== draft.fields.template)
  const found = pool.length ? pool[Math.floor(Math.random() * pool.length)] : all[0]
  lastGroup.value = group
  useTemplate(found ?? null)
}
function surpriseMe(): void {
  const found = surprise(templates.value, draft.kind)
  lastGroup.value = found?.group ?? ''
  useTemplate(found)
}

/** The values of the kind not shown: a song's while a cover is made, and the other way round. */
const other = ref<OtherKind>({})
function setKind(kind: Kind): void {
  if (draft.kind === kind) return
  const back = other.value
  other.value = { vocals: draft.fields.vocals, studio: full.value ? draft.studio : back.studio }
  draft.kind = kind
  const offered = kind === 'cover' ? props.form.cover.choices.vocals : props.form.song.choices.vocals
  if (back.vocals && offered.includes(back.vocals)) draft.fields.vocals = back.vocals
  else if (kind === 'cover') draft.fields.vocals = draft.fields.vocals === 'instrumental' ? 'instrumental' : 'original lyrics'
  else {
    draft.fields.vocals = draft.fields.vocals === 'instrumental' ? 'instrumental' : 'sung'
  }
  if (kind === 'song') draft.fields.length = draft.fields.length || props.form.song.defaults.length || props.form.song.choices.length[0]
  studioFor(kind, back.studio ?? null)
}

/** The whole studio's values from its start: the template's, the party's - and a song's own made again. */
function studioFor(kind: Kind, song: StudioValues | null = null): void {
  const found = full.value ? (kind === 'cover' ? props.form.studio?.cover : props.form.studio?.song) : null
  draft.studio = found ? studioStart(found, props.form.studio?.defaults, song) : { fields: {}, release: {} }
}

/** Make the song again as a new take, a new song like it, or a cover of it. */
function setAgain(mode: Again): void {
  const remake = props.remake
  if (!remake || !remake.can[mode]) return
  error.value = ''
  draft.again = mode
  draft.base = remake.song
  draft.documents = { ...remake.documents }
  if (mode === 'take') {
    draft.kind = remake.kind
    draft.fields = { ...remake.fields }
    draft.source = null
  } else if (mode === 'song') {
    draft.kind = 'song'
    draft.fields = fieldsOf(remake, 'song', props.form)
    draft.source = null
  } else {
    draft.kind = 'cover'
    draft.fields = fieldsOf(remake, 'cover', props.form)
    draft.source = { id: '', name: '', title: remake.song.title, seconds: remake.song.seconds }
  }
  studioFor(draft.kind, againFrom(mode, remake))
  epoch.value += 1
}
/** A new song like it, or a cover of it, is released as every new song is now: with the folder and the tags the form
 * remembers. A take keeps its song's. */
function againFrom(mode: Again, remake: Remake): StudioValues | null {
  const song = againStudio(mode, remake)
  const kept = props.remembered
  const mine = mode === 'take' || !kept ? undefined : kept.kind === draft.kind ? kept.studio : kept.other?.studio
  return mine ? { fields: song?.fields ?? mine.fields, release: mine.release } : song
}

// --- everything remembered, as it is changed -------------------------------------------------------------------
/** The form as it opened, until something in it is changed: what it only fell back to is not kept as a choice. */
let opened: string | null = null
const asText = (): string => JSON.stringify([draft.kind, draft.fields, draft.source, draft.studio, other.value, chosenPreset.value, count.value, several.value, releaseNow.value, engine.value])
function choice(): Choice {
  // a music model kept but not offered just now (ComfyUI is not running) stays the choice until another is taken
  const wanted = props.remembered?.engine
  const missed = !!wanted && engine.value === 'yue2' && !engines.value.some((e) => e.id === wanted)
  return { preset: chosenPreset.value, count: full.value ? count.value : (props.remembered?.count ?? 1), several: several.value, releaseNow: releaseNow.value, engine: missed ? wanted : engine.value, other: other.value }
}
function keep(): void {
  opened = null
  ordered.value = ''
  emit('remember', rememberOf(draft, choice(), props.remembered ?? null))
}
/** Said under *Generate* once a song is ordered - the form stays as it is. */
const ordered = ref('')

function start(): void {
  error.value = ''
  const job = props.editing
  if (job?.fields) {
    draft.kind = job.kind
    draft.fields = { ...job.fields }
    draft.source = job.source ?? null
    draft.again = job.again ?? null
    draft.base = job.from ? { id: job.from.song, title: job.from.title, seconds: job.from.seconds, genre: '', cover: false, other: false, model: '', kind: job.kind } : null
    draft.documents = { ...(props.remake?.documents ?? NO_DOCUMENTS), ...(job.documents ?? {}) }
    studioFor(job.kind, job.studio ?? null)
    releaseNow.value = !!job.release_now
    engine.value = job.engine?.id ?? 'yue2'
    return
  }
  const kept = props.remembered ?? null
  releaseNow.value = !!kept?.releaseNow
  if (props.remake?.start) {
    setAgain(props.remake.start)
    return
  }
  draft.again = null
  draft.base = null
  draft.documents = { ...NO_DOCUMENTS }
  draft.source = null
  engine.value = 'yue2'
  other.value = {}
  if (kept) {
    // everything as it was left, as far as the form offers it now
    draft.kind = restoredKind(kept, props.form)
    draft.fields = restoredFields(kept, draft.kind, props.form)
    draft.source = kept.source ? { ...kept.source } : null
    const same = draft.kind === kept.kind
    studioFor(draft.kind, (same ? kept.studio : kept.other?.studio) ?? null)
    other.value = JSON.parse(JSON.stringify((same ? kept.other : { vocals: kept.fields.vocals, studio: kept.studio }) ?? {})) as OtherKind
    chosenPreset.value = kept.preset && presets.value.some((p) => p.id === kept.preset) ? kept.preset : ''
    count.value = full.value && kept.count ? Math.min(kept.count, mostAtOnce.value) : 1
    several.value = kept.several ?? 'takes'
    if (kept.engine && engines.value.some((e) => e.id === kept.engine)) engine.value = kept.engine
    return
  }
  draft.kind = draft.kind === 'cover' && props.form.covers ? 'cover' : 'song'
  draft.fields = fromTemplate(null, draft.kind, props.form)
  studioFor(draft.kind)
}
function begin(): void {
  start()
  opened = asText()
  // a style chosen in the short form since: it fills the fields, as chosen here
  if (!props.editing && !props.remake && props.styleFirst && props.styleFirst !== 'none' && props.styleFirst !== draft.fields.template) {
    pick(props.styleFirst)
    keep()
  }
}
watch(() => [props.editing?.id, props.remake?.song.id, full.value, !!props.form.studio?.song], begin, { immediate: true })
watch(asText, (text) => {
  ordered.value = ''
  // a song in the line being changed, or one made again, is not the next new song
  if (props.editing || draft.again || text === opened) return
  keep()
})
function resetDocuments(): void {
  if (original.value) draft.documents = { ...original.value }
}

const ACCEPT = 'audio/*,.mp3,.flac,.wav,.ogg,.m4a,.opus,.aac,.aif,.aiff'
async function addFile(file: File | undefined | null): Promise<void> {
  if (!file) return
  error.value = ''
  if (file.size > props.form.limits.source_mb * 2 ** 20) {
    error.value = `The recording is too large - ${props.form.limits.source_mb} MB at most.`
    return
  }
  uploading.value = true
  try {
    draft.source = await props.client.source(file)
    if (listen.value) URL.revokeObjectURL(listen.value)
    listen.value = URL.createObjectURL(file)
    setKind('cover')
  } catch (e) {
    error.value = e instanceof Error ? e.message : String(e)
  } finally {
    uploading.value = false
  }
}
function dropped(event: DragEvent): void {
  dragging.value = false
  void addFile(event.dataTransfer?.files?.[0])
}
function dropSource(): void {
  draft.source = null
  if (listen.value) URL.revokeObjectURL(listen.value)
  listen.value = ''
}

async function generate(): Promise<void> {
  if (sending.value || lacking.value.length) return
  sending.value = true
  error.value = ''
  try {
    draft.releaseNow = hearsFirst.value ? releaseNow.value : undefined
    const body = { ...requestOf(draft, spec.value, original.value), ...counts(), ...(full.value && !isTake.value && engine.value !== 'yue2' ? { engine: engine.value } : {}) }
    const job = props.editing ? await props.client.update(props.editing.id, body) : await props.client.create(body)
    if (!props.editing) {
      keep()
      ordered.value = 'Ordered. The form stays as it is: change what you like and order the next one.'
    }
    emit('made', job, !!props.editing)
  } catch (e) {
    error.value = e instanceof Error ? e.message : String(e)
    // the recording is kept for a day: it has to be added again
    if (/^No such recording/.test(error.value)) dropSource()
  } finally {
    sending.value = false
  }
}

// --- section tags for one's own lyrics (a user's request of 2026-11-01: [Breakdown], [Violin Rise] once, then a
// click) - YuE2's own sections, and tags of one's own the page keeps (the player with the settings, a guest's phone)
const lyricsBox = ref<HTMLTextAreaElement | null>(null)
const takeBox = ref<HTMLTextAreaElement | null>(null)
const touched = new Set<string>()
const tagging = ref(false)
const newTag = ref('')
const tagBox = ref<HTMLInputElement | null>(null)
function addTag(where: 'fields' | 'take', tag: string): void {
  const box = where === 'take' ? takeBox.value : lyricsBox.value
  const text = (where === 'take' ? draft.documents?.lyrics : draft.fields.lyrics) ?? ''
  // at the cursor once one has been in the box, else at the end
  const next = insertTag(text, tag, box && touched.has(where) ? box.selectionStart : text.length)
  if (where === 'take' && draft.documents) draft.documents.lyrics = next.text
  else draft.fields.lyrics = next.text
  touched.add(where)
  void nextTick(() => {
    box?.focus()
    box?.setSelectionRange(next.caret, next.caret)
  })
}
function startTag(): void {
  tagging.value = true
  void nextTick(() => tagBox.value?.focus())
}
/** A tag of one's own: kept (when it is new) and inserted. */
function saveTag(where: 'fields' | 'take'): void {
  const tag = ownTag(newTag.value)
  tagging.value = false
  newTag.value = ''
  if (!tag) return
  const mine = props.myTags ?? []
  const known = [...SECTION_TAGS, ...mine].find((other) => other.toLowerCase() === tag.toLowerCase())
  if (!known && mine.length < MAX_OWN_TAGS) emit('tags', [...mine, tag])
  addTag(where, known ?? tag)
}
function dropTag(tag: string): void {
  emit('tags', (props.myTags ?? []).filter((other) => other !== tag))
}

const seconds = (s: number): string => `${Math.floor(s / 60)}:${String(Math.round(s % 60)).padStart(2, '0')}`
const describe = (name: string) => (name === 'vocals' ? (value: string) => VOCALS_TEXT[value] ?? value : undefined)

onBeforeUnmount(() => {
  window.clearInterval(clockTimer)
  window.clearTimeout(litTimer)
  if (listen.value) URL.revokeObjectURL(listen.value)
})
</script>

<template>
  <form class="maker" @submit.prevent="generate">
    <section v-if="remake || draft.again" class="from">
      <div class="song">
        <span class="art"><img v-if="baseCover" :src="baseCover" alt="" /><Icon v-else name="music" :size="22" /></span>
        <span class="what">
          <small>{{ editingNow ? 'Made again from' : 'Again, from' }}</small>
          <b>{{ draft.base?.title || remake?.song.title }}</b>
          <em v-if="remake">{{ [remake.song.genre, remake.song.seconds ? clock(remake.song.seconds) : '', remake.song.other ? 'other music' : remake.song.model].filter(Boolean).join(' · ') }}</em>
        </span>
      </div>
      <div v-if="remake && !editingNow" class="kinds again" role="radiogroup" aria-label="What to make of it">
        <button
          v-for="mode in AGAIN"
          :key="mode"
          type="button"
          class="kind"
          :class="{ on: draft.again === mode, off: !remake.can[mode] }"
          role="radio"
          :aria-checked="draft.again === mode"
          :disabled="!remake.can[mode]"
          :title="remake.can[mode] ? AGAIN_TEXT[mode].text : `Not for this song: ${remake.why[mode]}`"
          @click="setAgain(mode)"
        >
          <span class="badge"><Icon :name="AGAIN_ICON[mode]" :size="22" /></span>
          <span><b>{{ AGAIN_TEXT[mode].title }}</b><small>{{ remake.can[mode] ? AGAIN_TEXT[mode].text : `Not for this song: ${remake.why[mode]}` }}</small></span>
        </button>
      </div>
    </section>

    <section v-if="isTake && draft.documents" class="step take">
      <h3><i>1</i> The song <small>change what you like - everything else stays as it is</small></h3>
      <label class="doc">
        <span>Title</span>
        <input v-model="draft.documents.title" :maxlength="docLimit('title')" />
      </label>
      <label class="doc">
        <span>Style <small>what the music model is told: genre, instruments, voice</small></span>
        <textarea v-model="draft.documents.style" rows="2" :maxlength="docLimit('style')" />
      </label>
      <label v-if="draft.kind === 'song'" class="doc">
        <span>Lyrics <small v-if="changedLyrics" class="new">new words - the notes are made anew for them</small></span>
        <textarea ref="takeBox" v-model="draft.documents.lyrics" rows="9" :maxlength="docLimit('lyrics')" @focus="touched.add('take')" />
      </label>
      <div v-if="draft.kind === 'song'" class="tags" aria-label="Section tags">
        <button v-for="tag in SECTION_TAGS" :key="tag" type="button" class="chip tag" :title="`Insert [${tag}] - a section YuE2 learned`" @click="addTag('take', tag)">[{{ tag }}]</button>
        <button v-for="tag in myTags ?? []" :key="'own-' + tag" type="button" class="chip tag own" :title="`Insert [${tag}] - a tag of your own`" @click="addTag('take', tag)">[{{ tag }}]</button>
      </div>
      <p v-else class="note">A cover’s words follow the original’s melody - they stay as they are.</p>
      <button v-if="changedDocuments" type="button" class="link" @click="resetDocuments">Back to the song as it is</button>
    </section>

    <div v-if="!(remake || draft.again)" class="kinds" role="radiogroup" aria-label="What to make">
      <button type="button" class="kind" :class="{ on: draft.kind === 'song' }" role="radio" :aria-checked="draft.kind === 'song'" @click="setKind('song')">
        <span class="badge"><Icon name="music" :size="22" /></span>
        <span><b>A new song</b><small>Words and music, made for you</small></span>
      </button>
      <button v-if="form.covers || editingNow" type="button" class="kind" :class="{ on: draft.kind === 'cover' }" role="radio" :aria-checked="draft.kind === 'cover'" @click="setKind('cover')">
        <span class="badge"><Icon name="mic" :size="22" /></span>
        <span><b>A cover</b><small>Your song, in another style</small></span>
      </button>
    </div>

    <section v-if="!editingNow && presets.length" class="presets" aria-label="Performance presets">
      <span class="label"><Icon name="sliders" :size="14" /> Performance presets</span>
      <div class="row">
        <button v-for="p in presets" :key="p.id" type="button" class="preset" :class="{ on: activePreset?.id === p.id, mine: !p.builtIn, modified: activePreset?.id === p.id && activeModified }" :title="[p.text || `Your preset “${p.name}”`, presetLine(p)].filter(Boolean).join(' - ')" @click="usePreset(p)">
          <Icon :name="p.icon" :size="15" /> {{ presetLabel(p) }}
          <span v-if="!p.builtIn" class="x" title="Forget this preset" @click.stop="emit('deletePreset', p.id)"><Icon name="close" :size="12" /></span>
        </button>
        <button v-if="props.presets && !naming" type="button" class="preset add" title="Keep the quality settings of the form under a name" @click="naming = true"><Icon name="plus" :size="15" /> Save as preset…</button>
        <form v-if="naming" class="name" @submit.prevent="savePreset">
          <input v-model="presetName" maxlength="40" placeholder="A name - e.g. My overnight quality" aria-label="The preset's name" @keydown.esc="naming = false" />
          <button type="submit" class="ghost small">Save</button>
        </form>
      </div>
      <p v-if="activePreset" class="preset-note">
        <b>{{ presetLabel(activePreset) }}</b>{{ activePreset.text ? ` - ${activePreset.text}` : '' }}
        <span v-if="presetLine(activePreset)" class="sets">{{ presetLine(activePreset) }}</span>
        <span v-if="activeModified" class="sets">Changed below - choose the preset again to take its settings.</span>
      </p>
    </section>

    <p v-if="draft.again === 'cover'" class="note original"><Icon name="mic" :size="15" /> The original: <b>{{ draft.base?.title }}</b> from the library{{ draft.base?.seconds ? ` · ${clock(draft.base.seconds)}` : '' }} - its melody, form and tempo stay.</p>
    <section v-if="draft.kind === 'cover' && !draft.again" class="step">
      <h3><i>1</i> The original song</h3>
      <label
        class="drop"
        :class="{ over: dragging, has: !!draft.source }"
        @dragover.prevent="dragging = true"
        @dragleave="dragging = false"
        @drop.prevent="dropped"
      >
        <input type="file" :accept="ACCEPT" @change="addFile(($event.target as HTMLInputElement).files?.[0])" />
        <template v-if="uploading"><Icon name="refresh" :size="22" class="spin" /> Sending the recording …</template>
        <template v-else-if="draft.source">
          <Icon name="check" :size="22" />
          <span class="file"><b>{{ draft.source.title || draft.source.name }}</b><small>{{ draft.source.name }}{{ draft.source.seconds ? ` · ${seconds(draft.source.seconds)}` : '' }} · tap to choose another</small></span>
        </template>
        <template v-else><Icon name="download" :size="22" class="up" /> <span class="file"><b>Drop the song here, or tap to choose it</b><small>MP3, FLAC, WAV, M4A … up to {{ form.limits.source_mb }} MB - its melody and form stay</small></span></template>
      </label>
      <div v-if="draft.source && listen" class="listen">
        <audio :src="listen" controls preload="none" />
        <button type="button" class="link" @click="dropSource">remove</button>
      </div>
    </section>

    <section v-if="!isTake" class="step">
      <h3><i>{{ draft.kind === 'cover' && !draft.again ? 2 : 1 }}</i> The style <small>it shapes the song more than anything below</small></h3>
      <StylePick :templates="templates" :chosen="draft.fields.template || 'none'" :sheet="client.styles" @pick="pick">
        <button type="button" @click="surpriseMe"><Icon name="dice" :size="16" /> Surprise me</button>
      </StylePick>
      <p v-if="chosen" class="chosen">Every field below is filled from it; change what you like. Or let a word choose one:</p>
      <div class="vibes">
        <button v-for="g in vibes" :key="g" type="button" class="chip" :class="{ on: chosen?.group === g && lastGroup === g }" @click="vibe(g)">{{ g }}</button>
      </div>
    </section>

    <section v-if="!isTake" class="step">
      <h3><i>{{ draft.kind === 'cover' && !draft.again ? 3 : 2 }}</i> {{ draft.kind === 'cover' ? 'How should your cover sound?' : 'How should it sound - and what is it about?' }}</h3>
      <div class="describe" :class="{ lit: lit.has('description') }">
        <textarea
          v-model="draft.fields.description"
          rows="4"
          :maxlength="form.limits.description"
          :placeholder="draft.kind === 'cover' ? 'e.g. a slow acoustic version with warm guitar and soft brushes' : 'e.g. warm acoustic guitars, soft drums and a big singalong chorus'"
          aria-label="How it should sound"
        />
        <small>{{ (draft.fields.description || '').length }} / {{ form.limits.description }}</small>
      </div>
      <template v-if="applies('lyrics', draft)">
        <div class="lyricsfrom" role="radiogroup" aria-label="The lyrics">
          <button type="button" class="chip" role="radio" :aria-checked="!ownLyrics" :class="{ on: !ownLyrics }" @click="setLyricsFrom(LYRICS_IDEA)">The writer writes them from an idea</button>
          <button type="button" class="chip" role="radio" :aria-checked="ownLyrics" :class="{ on: ownLyrics }" @click="setLyricsFrom(OWN_LYRICS)">My own lyrics, sung as written</button>
        </div>
        <div class="describe" :class="{ lit: lit.has('lyrics') }">
          <textarea
            ref="lyricsBox"
            v-model="draft.fields.lyrics"
            :rows="ownLyrics ? 9 : 2"
            :maxlength="form.limits.lyrics ?? 6000"
            :placeholder="ownLyrics ? 'Your lyrics - one line per sung line, a blank line between verse and chorus ([Verse], [Chorus] tags are fine)' : 'e.g. about a summer night at the lake with friends'"
            :aria-label="ownLyrics ? 'Your lyrics' : 'What the lyrics are about'"
            @focus="touched.add('fields')"
          />
          <small>{{ (draft.fields.lyrics || '').length }} / {{ form.limits.lyrics ?? 6000 }}</small>
        </div>
        <div v-if="ownLyrics" class="tags" aria-label="Section tags">
          <button v-for="tag in SECTION_TAGS" :key="tag" type="button" class="chip tag" :title="`Insert [${tag}] - a section YuE2 learned`" @click="addTag('fields', tag)">[{{ tag }}]</button>
          <span v-for="tag in myTags ?? []" :key="'own-' + tag" class="own">
            <button type="button" class="chip tag own" :title="`Insert [${tag}] - a tag of your own: with words it is sung, without words an instrumental part`" @click="addTag('fields', tag)">[{{ tag }}]</button>
            <button type="button" class="chip tag x" :title="`Forget [${tag}] (your lyrics keep it)`" @click="dropTag(tag)"><Icon name="close" :size="11" /></button>
          </span>
          <template v-if="tagging">
            <input ref="tagBox" v-model="newTag" class="newtag" :maxlength="OWN_TAG_LENGTH" placeholder="e.g. Violin Rise" aria-label="Your section tag" @keydown.enter.prevent="saveTag('fields')" @keydown.esc.prevent="tagging = false" />
            <button type="button" class="ghost small" @click="saveTag('fields')">Add</button>
          </template>
          <button v-else-if="myTags" type="button" class="link" title="A section tag of your own - kept for your next songs" @click="startTag">+ your tag</button>
        </div>
      </template>
    </section>

    <section v-if="!isTake" class="step">
      <h3><i>{{ draft.kind === 'cover' && !draft.again ? 4 : 3 }}</i> The details <small>pick from the lists, or ✎ type your own</small></h3>
      <div class="fields">
        <ComboField
          v-for="name in shownFields"
          :key="`${draft.kind}-${name}`"
          v-model="draft.fields[name]"
          :label="LABELS[name].label"
          :hint="LABELS[name].hint"
          :placeholder="LABELS[name].placeholder"
          :options="optionsFor(name, draft, form)"
          :own="ownAllowed(name)"
          :required="name === 'vocals' || name === 'length'"
          :describe="describe(name)"
          :limit="form.limits.text"
          :lit="lit.has(name)"
          :epoch="epoch"
        />
      </div>
      <p v-if="draft.kind === 'cover'" class="note">A cover keeps the original’s melody, tempo, length and key{{ draft.fields.vocals === 'original lyrics' ? ' - and its lyrics, sung anew' : '' }}.</p>
      <p v-else-if="form.limits.max_length" class="note">Songs up to {{ form.limits.max_length.replace(/^.*\(about (.*)\).*$/, '$1') }} here.</p>
    </section>

    <StudioPanel v-if="spec && draft.studio" :key="`${draft.kind}-${draft.again}-${draft.base?.id ?? ''}`" :spec="spec" :values="draft.studio" :draft="draft" :warnings="remake?.studio?.warnings" />
    <p v-else-if="full && form.studio?.unavailable" class="note">Every setting of the studio shows here once ComfyUI runs.</p>

    <footer class="go">
      <div v-if="full && !isTake && engines.length > 1" class="many" role="group" aria-label="Music model">
        <span class="label">Music model</span>
        <div class="seg">
          <button v-for="e in engines" :key="e.id" type="button" :class="{ on: engine === e.id }" @click="engine = e.id">{{ e.name }}</button>
        </div>
      </div>
      <p class="note credit">{{ credit.lead }}<a :href="credit.credit.url" target="_blank" rel="noopener">{{ credit.credit.name }}</a>{{ credit.tail }}</p>
      <p v-if="engineGone" class="hint">This ComfyUI no longer offers the music model chosen before (it needs a ComfyUI newer than 0.48.2 and its model). Choose another one above.</p>
      <div v-if="full && !editingNow" class="many" role="group" aria-label="How many">
        <span class="label">How many</span>
        <div class="seg">
          <button v-for="n in FEW" :key="n" type="button" :class="{ on: count === n && !counting }" @click="countFew(n)">{{ n }}</button>
          <button v-if="mostAtOnce > FEW.length" type="button" :class="{ on: counting || count > FEW.length }" :title="`A number of your own, up to ${mostAtOnce}`" @click="countMore">More …</button>
        </div>
        <input v-if="counting || count > FEW.length" ref="countBox" class="count" type="number" inputmode="numeric" min="1" :max="mostAtOnce" step="1" :value="count" :aria-label="`How many, up to ${mostAtOnce}`" :title="`1 to ${mostAtOnce}`" @input="countTyped($event)" @change="countTyped($event, true)" @keydown.enter.prevent="countTyped($event, true)" />
        <div v-if="count > 1 && !isTake" class="seg kinds-of">
          <button type="button" :class="{ on: several === 'takes' }" title="One song, sung and played several times - the takes follow when it is made" @click="several = 'takes'">takes of one song</button>
          <button type="button" :class="{ on: several === 'songs' }" title="Several songs of this form - each its own words and music" @click="several = 'songs'">different songs</button>
        </div>
      </div>
      <label v-if="hearsFirst" class="now">
        <input v-model="releaseNow" type="checkbox" />
        <span>
          <b>Release at once</b> - without hearing it first
          <small>{{ status?.settings.approve ? 'an admin still approves it before everybody hears it' : 'it joins the songs - and the party - as soon as it is ready' }}</small>
        </span>
      </label>
      <p v-if="isTake" class="what"><Icon name="refresh" :size="15" /> {{ count > 1 ? `${count} new takes` : 'A new take' }} of {{ draft.base?.title }}{{ changedDocuments ? ' - as changed' : '' }}</p>
      <p v-else-if="summary(draft)" class="what"><Icon name="music" :size="15" /> {{ summary(draft) }}</p>
      <button type="submit" class="generate" :disabled="sending || uploading || engineGone || lacking.length > 0 || (status !== null && !status.may)">
        <span class="shine" />
        <Icon :name="editingNow ? 'check' : isTake ? 'refresh' : 'sparkles'" :size="22" />
        {{ sending ? (editingNow ? 'Saving …' : 'Sending …') : editingNow ? 'Save the changes' : isTake ? (count > 1 && full ? `Make ${count} takes` : 'Make the new take') : count > 1 && full ? (several === 'takes' ? `Generate · ${count} takes` : `Generate ${count} songs`) : 'Generate Song' }}
      </button>
      <button v-if="editingNow" type="button" class="link" @click="emit('cancel')">Leave it as it was</button>
      <p v-if="lacking.length" class="hint">Still needed: {{ lacking.join(' and ') }}.</p>
      <p v-else-if="status && !status.may" class="hint">{{ status.why }}</p>
      <p v-else-if="!editingNow" class="hint">
        <template v-if="ahead">{{ ahead }} {{ ahead === 1 ? 'song is' : 'songs are' }} in line before yours - the studio is free {{ untilText(free, now) }} ({{ timeOfDay(free, true, now) }}).</template>
        <template v-else>The studio is free - yours is next.</template>
        A song takes a few minutes; when it is ready {{ status?.me.kind === 'guest' ? 'it plays at the party' : 'it is in your songs' }}.
      </p>
      <p v-if="ordered && !error" class="ordered" role="status"><Icon name="check" :size="15" /> {{ ordered }}</p>
      <p v-if="error" class="error">{{ error }}</p>
    </footer>
  </form>
</template>

<style scoped>
.maker {
  display: grid;
  gap: 18px;
}
.presets {
  display: grid;
  gap: 8px;
}
.presets .label,
.many .label {
  display: inline-flex;
  align-items: center;
  gap: 6px;
  font: 600 11px var(--font);
  color: var(--muted);
  text-transform: uppercase;
  letter-spacing: 0.7px;
}
.presets .row {
  display: flex;
  flex-wrap: wrap;
  gap: 8px;
}
.preset {
  display: inline-flex;
  align-items: center;
  gap: 7px;
  height: 36px;
  padding: 0 14px;
  border-radius: 99px;
  border: 1px solid rgba(255, 255, 255, 0.12);
  background: rgba(255, 255, 255, 0.04);
  color: #fff;
  font: 600 13px var(--font);
  cursor: pointer;
  transition: border-color 0.2s, background 0.2s, transform 0.15s;
}
.preset:hover {
  transform: translateY(-1px);
  border-color: color-mix(in srgb, var(--accent) 60%, transparent);
}
.preset.on {
  border-color: var(--accent);
  background: linear-gradient(135deg, color-mix(in srgb, var(--accent) 30%, transparent), color-mix(in srgb, var(--accent2) 14%, transparent));
}
.preset.add {
  border-style: dashed;
  color: var(--muted);
}
.preset .x {
  display: inline-grid;
  place-items: center;
  margin-right: -6px;
  width: 20px;
  height: 20px;
  border-radius: 50%;
  opacity: 0.6;
}
.preset .x:hover {
  opacity: 1;
  background: rgba(255, 255, 255, 0.12);
}
.presets .name {
  display: flex;
  gap: 6px;
}
.presets .name input {
  height: 36px;
  width: 230px;
  padding: 0 12px;
  border-radius: 99px;
  border: 1px solid var(--accent);
  background: rgba(10, 8, 18, 0.55);
  color: #fff;
  font: 14px var(--font);
}
.preset.modified {
  border-style: dashed;
}
.preset-note .sets {
  display: block;
  opacity: 0.75;
  font-size: 0.92em;
}
.preset-note {
  margin: 0;
  color: var(--muted);
  font-size: 12.5px;
}
.many {
  display: flex;
  flex-wrap: wrap;
  gap: 10px;
  align-items: center;
  justify-content: center;
}
.seg {
  display: inline-flex;
  padding: 3px;
  border-radius: 99px;
  background: rgba(255, 255, 255, 0.06);
  border: 1px solid rgba(255, 255, 255, 0.1);
}
.seg button {
  min-width: 38px;
  height: 32px;
  padding: 0 12px;
  border: 0;
  border-radius: 99px;
  background: none;
  color: rgba(255, 255, 255, 0.75);
  font: 600 13px var(--font);
  cursor: pointer;
}
.seg button.on {
  background: var(--accent);
  color: #0b0a12;
}
.many .count {
  width: 76px;
  height: 38px;
  padding: 0 10px;
  border-radius: 99px;
  border: 1px solid var(--accent);
  background: rgba(10, 8, 18, 0.55);
  color: #fff;
  font: 600 14px var(--font);
  text-align: center;
}
.ordered {
  margin: 0;
  display: flex;
  gap: 6px;
  align-items: center;
  color: #9be8b9;
  font-size: 13px;
}
.kinds {
  display: grid;
  grid-template-columns: repeat(auto-fit, minmax(200px, 1fr));
  gap: 10px;
}
.kind {
  display: flex;
  align-items: center;
  gap: 12px;
  padding: 14px 16px;
  border-radius: 18px;
  border: 1px solid rgba(255, 255, 255, 0.1);
  background: rgba(255, 255, 255, 0.04);
  color: #fff;
  text-align: left;
  cursor: pointer;
  transition: border-color 0.2s, background 0.2s, transform 0.15s;
}
.kind:hover {
  transform: translateY(-1px);
}
.kind.on {
  border-color: var(--accent);
  background: linear-gradient(135deg, color-mix(in srgb, var(--accent) 26%, transparent), color-mix(in srgb, var(--accent2) 12%, transparent));
}
.kind b {
  display: block;
  font-size: 15px;
}
.kind small {
  color: var(--muted);
}
.badge {
  display: grid;
  place-items: center;
  width: 44px;
  height: 44px;
  border-radius: 14px;
  background: rgba(255, 255, 255, 0.07);
  flex: none;
}
.kind.on .badge {
  background: linear-gradient(135deg, var(--accent), var(--accent2));
  color: #0b0a12;
}
.kind.off {
  opacity: 0.45;
  cursor: not-allowed;
  transform: none;
}
.from {
  display: grid;
  gap: 12px;
}
.from .song {
  display: flex;
  align-items: center;
  gap: 12px;
}
.from .art {
  display: grid;
  place-items: center;
  width: 56px;
  height: 56px;
  border-radius: 14px;
  overflow: hidden;
  flex: none;
  background: linear-gradient(135deg, color-mix(in srgb, var(--accent) 55%, #1a1528), color-mix(in srgb, var(--accent2) 45%, #1a1528));
}
.from .art img {
  width: 100%;
  height: 100%;
  object-fit: cover;
}
.from .what {
  display: grid;
  min-width: 0;
}
.from .what small {
  color: var(--muted);
  font-size: 11px;
  letter-spacing: 0.08em;
  text-transform: uppercase;
}
.from .what b {
  font-size: 17px;
  white-space: nowrap;
  overflow: hidden;
  text-overflow: ellipsis;
}
.from .what em {
  font-style: normal;
  color: var(--muted);
  font-size: 12.5px;
}
.kinds.again {
  grid-template-columns: repeat(auto-fit, minmax(170px, 1fr));
}
.take .doc {
  display: grid;
  gap: 6px;
}
.take .doc > span {
  font: 600 13px var(--font);
  color: rgba(255, 255, 255, 0.88);
}
.take .doc small {
  font-weight: 400;
  color: var(--muted);
  margin-left: 6px;
}
.take .doc small.new {
  color: #ffcf8a;
}
.take input {
  height: 40px;
  padding: 0 12px;
  border-radius: 12px;
  border: 1px solid rgba(255, 255, 255, 0.12);
  background: rgba(10, 8, 18, 0.55);
  color: #fff;
  font: 600 15px var(--font);
}
.take input:focus {
  outline: none;
  border-color: var(--accent);
}
.take textarea {
  padding-bottom: 12px;
  min-height: 0;
}
.note.original {
  display: flex;
  align-items: center;
  gap: 6px;
  flex-wrap: wrap;
}
.step {
  display: grid;
  gap: 10px;
}
h3 {
  display: flex;
  align-items: center;
  gap: 10px;
  margin: 0;
  font-size: 16px;
}
h3 i {
  display: grid;
  place-items: center;
  width: 24px;
  height: 24px;
  border-radius: 50%;
  background: color-mix(in srgb, var(--accent) 28%, transparent);
  color: #fff;
  font: 700 12px var(--font);
  font-style: normal;
}
h3 small {
  color: var(--muted);
  font-weight: 400;
  font-size: 12px;
}
.vibes {
  display: flex;
  flex-wrap: wrap;
  gap: 6px;
}
.chosen {
  margin: 0;
  color: rgba(255, 255, 255, 0.82);
  font-size: 13px;
  display: flex;
  gap: 6px;
  align-items: center;
  flex-wrap: wrap;
}
.describe {
  position: relative;
  border-radius: 14px;
  transition: box-shadow 0.6s;
}
.describe.lit {
  box-shadow: 0 0 0 1px var(--accent), 0 0 24px color-mix(in srgb, var(--accent) 24%, transparent);
  transition: none;
}
textarea {
  width: 100%;
  resize: vertical;
  min-height: 92px;
  padding: 12px 14px 22px;
  border-radius: 14px;
  border: 1px solid rgba(255, 255, 255, 0.12);
  background: rgba(10, 8, 18, 0.55);
  color: #fff;
  font: 14px/1.5 var(--font);
}
textarea:focus {
  outline: none;
  border-color: var(--accent);
}
.describe small {
  position: absolute;
  right: 12px;
  bottom: 8px;
  color: rgba(255, 255, 255, 0.35);
  font-size: 11px;
}
.tags {
  display: flex;
  flex-wrap: wrap;
  align-items: center;
  gap: 6px;
  margin-top: 8px;
}
.tags .tag {
  padding: 4px 9px;
  font-size: 12px;
}
.tags .own {
  display: inline-flex;
}
.tags .own .tag:first-child {
  border-top-right-radius: 0;
  border-bottom-right-radius: 0;
}
.tags .tag.own {
  border-color: color-mix(in srgb, var(--accent) 55%, transparent);
}
.tags .tag.x {
  padding: 4px 7px;
  border-left: none;
  border-top-left-radius: 0;
  border-bottom-left-radius: 0;
  border-color: color-mix(in srgb, var(--accent) 55%, transparent);
}
.tags .newtag {
  width: 13em;
}
.now {
  display: flex;
  gap: 10px;
  align-items: flex-start;
  max-width: 520px;
  font-size: 13.5px;
  cursor: pointer;
}
.now input {
  margin-top: 3px;
}
.now small {
  display: block;
  color: var(--muted);
  font-size: 12px;
}
.lyricsfrom {
  display: flex;
  flex-wrap: wrap;
  gap: 8px;
  margin: 12px 0 8px;
}
.fields {
  display: grid;
  grid-template-columns: repeat(auto-fill, minmax(210px, 1fr));
  gap: 10px;
}
.note {
  margin: 0;
  color: var(--muted);
  font-size: 12.5px;
}
.drop {
  position: relative;
  display: flex;
  align-items: center;
  gap: 14px;
  padding: 18px;
  border-radius: 18px;
  border: 2px dashed rgba(255, 255, 255, 0.18);
  background: rgba(255, 255, 255, 0.03);
  cursor: pointer;
  transition: border-color 0.2s, background 0.2s;
}
.drop input {
  position: absolute;
  inset: 0;
  opacity: 0;
  cursor: pointer;
}
.drop.over,
.drop:hover {
  border-color: var(--accent);
  background: color-mix(in srgb, var(--accent) 10%, transparent);
}
.drop.has {
  border-style: solid;
  border-color: color-mix(in srgb, #4fbf7f 60%, transparent);
}
.drop .up {
  transform: rotate(180deg);
}
.file b {
  display: block;
}
.file small {
  color: var(--muted);
}
.listen {
  display: flex;
  align-items: center;
  gap: 10px;
}
.listen audio {
  flex: 1;
  height: 36px;
  min-width: 0;
}
.go {
  display: grid;
  justify-items: center;
  gap: 10px;
  padding-top: 6px;
}
.what {
  margin: 0;
  display: flex;
  gap: 6px;
  align-items: center;
  color: rgba(255, 255, 255, 0.85);
  text-align: center;
}
.generate {
  position: relative;
  overflow: hidden;
  display: inline-flex;
  align-items: center;
  gap: 10px;
  height: 58px;
  padding: 0 38px;
  border: 0;
  border-radius: 99px;
  background: linear-gradient(120deg, var(--accent), var(--accent2) 55%, #fbbf24);
  background-size: 180% 100%;
  color: #120c1c;
  font: 800 18px var(--font);
  letter-spacing: 0.01em;
  cursor: pointer;
  box-shadow: 0 14px 40px color-mix(in srgb, var(--accent2) 38%, transparent), 0 0 0 1px rgba(255, 255, 255, 0.18) inset;
  animation: drift 6s ease-in-out infinite;
  transition: transform 0.18s, box-shadow 0.25s;
}
.generate:hover:not(:disabled) {
  transform: translateY(-2px) scale(1.03);
  box-shadow: 0 18px 50px color-mix(in srgb, var(--accent2) 50%, transparent), 0 0 0 1px rgba(255, 255, 255, 0.25) inset;
}
.generate:active:not(:disabled) {
  transform: scale(0.98);
}
.generate:disabled {
  filter: grayscale(0.6);
  animation: none;
}
.shine {
  position: absolute;
  inset: 0;
  background: linear-gradient(100deg, transparent 30%, rgba(255, 255, 255, 0.45) 50%, transparent 70%);
  transform: translateX(-120%);
  animation: shine 3.2s ease-in-out infinite;
  pointer-events: none;
}
.generate:disabled .shine {
  display: none;
}
@keyframes shine {
  0%,
  55% {
    transform: translateX(-120%);
  }
  100% {
    transform: translateX(120%);
  }
}
@keyframes drift {
  0%,
  100% {
    background-position: 0% 50%;
  }
  50% {
    background-position: 100% 50%;
  }
}
.hint {
  margin: 0;
  max-width: 520px;
  color: var(--muted);
  font-size: 12.5px;
  text-align: center;
}
.error {
  margin: 0;
  color: #ff9a9a;
  text-align: center;
}
.link {
  background: none;
  border: 0;
  color: var(--accent);
  cursor: pointer;
  font: 13px var(--font);
  padding: 0;
}
.spin {
  animation: spin 1s linear infinite;
}
@keyframes spin {
  to {
    transform: rotate(360deg);
  }
}
@media (max-width: 640px) {
  .kinds {
    grid-template-columns: 1fr 1fr;
    gap: 8px;
  }
  .kind {
    flex-direction: column;
    align-items: flex-start;
    gap: 8px;
    padding: 12px;
  }
  .kind small {
    font-size: 11.5px;
    line-height: 1.35;
  }
  .badge {
    width: 36px;
    height: 36px;
    border-radius: 11px;
  }
  .presets .row {
    flex-wrap: nowrap;
    overflow-x: auto;
    margin: 0 -14px;
    padding: 0 14px 4px;
    scrollbar-width: none;
  }
  .preset {
    flex: none;
  }
  .fields {
    grid-template-columns: minmax(0, 1fr);
  }
  .generate {
    width: 100%;
    justify-content: center;
  }
}
</style>
