/**
 * The song form remembers everything one chose (2026-11-01; all of it, as it is changed, since 2.5.3): the fields, the
 * configuration - the preset, the whole studio's values with the release's folder, formats and tags, the music model,
 * how many takes or songs - *release at once*, a cover's recording, the short form's words and style, and which of the
 * two forms is open. A song and a cover each keep their own. It stays until one clears it: *New song* empties the song
 * and keeps the configuration (``newSong``), *Reset everything* starts afresh (``null``). The player keeps it with the
 * settings (each account its own, on the player's server), the guests' page on the guest's phone.
 *
 * Kept values are checked against the form as it is now: a style the templates no longer have, a length longer
 * than the host allows now, covers the host turned off - each falls back to what the form offers.
 */
import { COVER_FIELDS, LYRICS_IDEA, OWN_LYRICS, SONG_FIELDS, fromTemplate, nearestLength } from './form'
import type { Draft, FormData, Kind, Source, StudioValues } from './form'

export interface Remembered {
  kind: Kind
  fields: Record<string, string>
  /** The whole studio's values (the Song API's field ids), as chosen. */
  studio?: StudioValues
  /** The preset chosen last (its id). */
  preset?: string
  /** Takes of one song or songs of the form (the whole studio). */
  count?: number
  several?: 'takes' | 'songs'
  /** Released at once: its maker does not hear it first. */
  releaseNow?: boolean
  /** The music model chosen (none: YuE2). */
  engine?: string
  /** The recording of a cover, as the server has it (it keeps one for a day). */
  source?: Source
  /** The other kind's values: a cover's while a song is made, and the other way round. */
  other?: OtherKind
  /** The short form: its words and its style. */
  quick?: { about: string; style: string }
  /** The full form is open. */
  more?: boolean
}

/** What a song and a cover have each of their own: how it is sung, the whole studio's values. */
export interface OtherKind {
  vocals?: string
  studio?: StudioValues
}

export interface Choice {
  preset: string
  count: number
  several: 'takes' | 'songs'
  releaseNow: boolean
  engine?: string
  other?: OtherKind
}

/** Takes or songs ordered at once at most, where the server does not say (a player before 2.5.3 took four). */
export const AT_ONCE = 50

/** The longest text a remembered field keeps (the description and the lyrics are the longest the form takes). */
const FIELD_LIMIT = 20000

const known = (values: StudioValues | undefined): boolean => !!values && (Object.keys(values.fields).length > 0 || Object.keys(values.release).length > 0)

/** A kind's studio values: as they are now over the ones kept (a switch without its model, a field this ComfyUI does
 * not name, keeps what it was); without the whole studio - ComfyUI is not running - the kept ones stay. */
function studioOver(now: StudioValues | undefined, before: StudioValues | undefined): StudioValues | undefined {
  if (!known(now)) return before
  return { fields: { ...before?.fields, ...now!.fields }, release: { ...before?.release, ...now!.release } }
}

/** What the form remembers. Made again from a song, only the configuration is kept: the fields - and a take's folder
 * and tags - were that song's. */
export function rememberOf(draft: Draft, choice: Choice, before: Remembered | null = null): Remembered {
  const fresh = !draft.again
  const kind = fresh ? draft.kind : (before?.kind ?? 'song')
  const out: Remembered = {
    kind,
    fields: fresh ? { ...before?.fields, ...draft.fields } : { ...before?.fields },
    releaseNow: choice.releaseNow
  }
  if (before?.quick) out.quick = before.quick
  if (before?.more !== undefined) out.more = before.more
  // what was kept for each kind before (the one shown then, and the other)
  const kept = (which: Kind): OtherKind | undefined => (!before ? undefined : before.kind === which ? { vocals: before.fields.vocals, studio: before.studio } : before.other)
  const own = kept(kind)
  const rest = kept(kind === 'song' ? 'cover' : 'song')
  let studio = own?.studio
  if (fresh) studio = studioOver(draft.studio, own?.studio)
  else if (draft.kind === kind && known(draft.studio)) studio = { fields: { ...own?.studio?.fields, ...draft.studio!.fields }, release: { ...own?.studio?.release } }
  if (studio) out.studio = studio
  const other: OtherKind = { vocals: (fresh ? choice.other?.vocals : undefined) ?? rest?.vocals, studio: studioOver(fresh ? choice.other?.studio : undefined, rest?.studio) }
  if (other.vocals || other.studio) out.other = { ...(other.vocals ? { vocals: other.vocals } : {}), ...(other.studio ? { studio: other.studio } : {}) }
  const source = fresh ? draft.source : before?.source
  if (source?.id) out.source = { id: source.id, name: source.name, title: source.title, seconds: source.seconds }
  const preset = choice.preset || (fresh ? '' : before?.preset)
  if (preset) out.preset = preset
  // how many takes of a song made again, and its music model, are that song's
  const engine = fresh ? choice.engine : before?.engine
  if (engine && engine !== 'yue2') out.engine = engine
  const count = fresh ? choice.count : (before?.count ?? 1)
  if (count > 1) {
    out.count = count
    out.several = fresh ? choice.several : before?.several
  }
  return out
}

/** *New song*: the song is cleared - the style, the words, every field, a cover's recording - and the configuration
 * stays: the quality, the folder, the formats and the tags, the music model, how many. */
export function newSong(before: Remembered | null): Remembered | null {
  if (!before) return null
  const { source: _source, quick: _quick, ...rest } = before
  return { ...rest, kind: 'song', fields: {}, ...(before.kind === 'song' ? {} : { studio: before.other?.studio, other: before.studio ? { studio: before.studio } : undefined }) }
}

function studioOf(raw: unknown): StudioValues | undefined {
  if (!raw || typeof raw !== 'object') return undefined
  const part = (values: unknown): Record<string, unknown> => (values && typeof values === 'object' ? { ...(values as Record<string, unknown>) } : {})
  return { fields: part((raw as Record<string, unknown>).fields), release: part((raw as Record<string, unknown>).release) }
}

/** Remembered values as kept, checked (a state file edited by hand, an older version): ``null`` when there are none. */
export function rememberedOf(raw: unknown): Remembered | null {
  if (!raw || typeof raw !== 'object') return null
  const value = raw as Record<string, unknown>
  const kind: Kind = value.kind === 'cover' ? 'cover' : 'song'
  const fields: Record<string, string> = {}
  const names = new Set<string>([...SONG_FIELDS, ...COVER_FIELDS])
  if (value.fields && typeof value.fields === 'object') {
    for (const [name, text] of Object.entries(value.fields as Record<string, unknown>)) {
      if (names.has(name) && typeof text === 'string') fields[name] = text.slice(0, FIELD_LIMIT)
    }
  }
  const out: Remembered = { kind, fields, releaseNow: value.releaseNow === true }
  const studio = studioOf(value.studio)
  if (studio) out.studio = studio
  if (value.other && typeof value.other === 'object') {
    const other = value.other as Record<string, unknown>
    const values = studioOf(other.studio)
    out.other = { ...(typeof other.vocals === 'string' ? { vocals: other.vocals.slice(0, 40) } : {}), ...(values ? { studio: values } : {}) }
  }
  const source = value.source as Partial<Source> | undefined
  if (source && typeof source === 'object' && typeof source.id === 'string' && /^[0-9a-f]{16}$/.test(source.id)) {
    out.source = { id: source.id, name: String(source.name ?? '').slice(0, 200), title: String(source.title ?? '').slice(0, 200), seconds: Number(source.seconds) || 0 }
  }
  if (typeof value.engine === 'string' && value.engine) out.engine = value.engine.slice(0, 40)
  const quick = value.quick as { about?: unknown; style?: unknown } | undefined
  if (quick && typeof quick === 'object') out.quick = { about: typeof quick.about === 'string' ? quick.about.slice(0, FIELD_LIMIT) : '', style: typeof quick.style === 'string' ? quick.style.slice(0, 120) : 'none' }
  if (typeof value.more === 'boolean') out.more = value.more
  if (typeof value.preset === 'string' && value.preset) out.preset = value.preset.slice(0, 40)
  if (typeof value.count === 'number' && Number.isInteger(value.count) && value.count >= 2 && value.count <= AT_ONCE) {
    out.count = value.count
    out.several = value.several === 'songs' ? 'songs' : 'takes'
  }
  return out
}

/** The fields the form opens with: the remembered ones where the form offers them now, else the form's own. */
export function restoredFields(remembered: Remembered, kind: Kind, form: FormData): Record<string, string> {
  const kept = remembered.fields
  const template = form.templates.find((t) => t.id === kept.template) ?? null
  // the form's start (from the remembered style, when the templates still have it), then each remembered value
  const out = fromTemplate(template, kind, form)
  // a cover does not ask a song's tempo, length, key or lyrics: they wait for the next song
  for (const name of SONG_FIELDS) {
    const value = kept[name]
    if (value === undefined || name === 'template') continue
    if (name === 'length') {
      if (value) out.length = nearestLength(value, form.song.choices.length)
      continue
    }
    if (name === 'vocals') {
      const choices = kind === 'cover' ? form.cover.choices.vocals : form.song.choices.vocals
      if (choices.includes(value)) out.vocals = value
      continue
    }
    if (name === 'lyrics_from') {
      if (value === LYRICS_IDEA || value === OWN_LYRICS) out.lyrics_from = value
      continue
    }
    out[name] = value
  }
  return out
}

/** The kind the form opens with: a cover only while the host allows covers. */
export function restoredKind(remembered: Remembered, form: FormData): Kind {
  return remembered.kind === 'cover' && form.covers ? 'cover' : 'song'
}
