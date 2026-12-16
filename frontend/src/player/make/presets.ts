/**
 * Performance presets for making a song (2.5; before, presets of every field since 2026-10-26): *Draft*, *Standard*,
 * *High Quality* and *Ultra (experimental)* set the quality only - the ABC loop, the YuE2 steps, the lyrics fidelity
 * and HQ mastering - never what the song is. One's own preset keeps the quality settings of the form under a name;
 * one kept before 2.5 still sets what it kept. The chosen preset reads *(modified)* once a setting differs.
 */
import makePresets from '../../../../resources/presets/make.json'
import { nearestLength, type Draft, type FormData, type StudioSpec } from './form'

export interface MakePreset {
  id: string
  name: string
  /** What it is for, in a few words. */
  text: string
  icon: string
  builtIn?: boolean
  /** The form's fields it sets (``length``, ``vocals``, ``genre`` …). */
  fields: Record<string, string>
  /** The whole studio's values it sets (the Song API's field ids). */
  studio?: { fields?: Record<string, unknown>; release?: Record<string, unknown> }
  /** Takes of the song (the whole studio). */
  takes?: number
}

/** The ready-made performance presets: one file for the player, the Song API and the templates' Performance Preset
 * field (``resources/presets/make.json``; its ``legacy`` list, 2.0's six, is the API's only). */
export const BUILT_IN_PRESETS: MakePreset[] = (makePresets.presets as unknown as Omit<MakePreset, 'builtIn'>[]).map((preset) => ({
  ...preset,
  builtIn: true
}))

/** The form's fields a preset kept before 2.5 (every field of the form but the description): read, still applied. */
const KEPT_FIELDS = ['template', 'genre', 'mood', 'tempo', 'length', 'vocals', 'language', 'voice', 'theme', 'key', 'meter']

/** What a performance preset sets: the Song API's field ids of the quality, in the order they are told. */
export const PERFORMANCE_FIELDS = ['abc_loop', 'yue2_steps', 'lyrics_fidelity', 'finish.hq_mastering'] as const

/** A performance preset of the form as it is now: its quality settings, nothing of the song. */
export function presetOf(name: string, draft: Draft, id = `my-${Date.now().toString(36)}`): MakePreset {
  const fields: Record<string, unknown> = {}
  for (const key of PERFORMANCE_FIELDS) if (draft.studio && key in draft.studio.fields) fields[key] = draft.studio.fields[key]
  return {
    id,
    name: name.trim().slice(0, 40) || 'My preset',
    text: '',
    icon: 'save',
    fields: {},
    studio: { fields },
  }
}

/** What a preset sets, in a line: ``ABC loop 3 · YuE2 32 steps · lyrics fidelity standard · HQ mastering off``. */
export function presetLine(preset: MakePreset): string {
  const f = preset.studio?.fields ?? {}
  return [
    'abc_loop' in f ? `ABC loop ${f.abc_loop}` : '',
    'yue2_steps' in f ? `YuE2 ${f.yue2_steps} steps` : '',
    'lyrics_fidelity' in f ? `lyrics fidelity ${String(f.lyrics_fidelity).replace(/ - /, ', ')}` : '',
    'finish.hq_mastering' in f ? `HQ mastering ${f['finish.hq_mastering'] ? 'on' : 'off'}` : '',
  ]
    .filter(Boolean)
    .join(' · ')
}

/** Whether the form differs from what the preset sets - of the fields it sets that the form has (``spec``: the
 * whole studio's fields, ``null`` without them). */
export function presetModified(preset: MakePreset, draft: Draft, spec: StudioSpec | null): boolean {
  for (const [name, value] of Object.entries(preset.fields)) {
    if (name in draft.fields && name !== 'length' && draft.fields[name] !== value) return true
  }
  if (!spec || !draft.studio) return false
  for (const part of ['fields', 'release'] as const) {
    const fields = part === 'fields' ? spec.fields : spec.release
    for (const [id, value] of Object.entries(preset.studio?.[part] ?? {})) {
      const field = fields.find((f) => f.id === id)
      if (!field || field.fixed || field.unavailable) continue
      const now = id in draft.studio[part] ? draft.studio[part][id] : field.default
      if (now !== value) return true
    }
  }
  return false
}

/** The ready-made preset the form's quality is (the first whose settings it has), ``null`` when none. */
export function matchingPreset(presets: MakePreset[], draft: Draft, spec: StudioSpec | null): MakePreset | null {
  if (!spec) return null
  return presets.find((p) => p.builtIn && Object.keys(p.studio?.fields ?? {}).length && !presetModified(p, draft, spec)) ?? null
}

/** The user's presets as kept, checked (a state file edited by hand, an older version). */
export function presetsOf(raw: unknown): MakePreset[] {
  if (!Array.isArray(raw)) return []
  return raw
    .filter((p): p is MakePreset => !!p && typeof p === 'object' && typeof p.id === 'string' && typeof p.name === 'string')
    .slice(0, 40)
    .map((p) => ({
      id: p.id.slice(0, 40),
      name: p.name.slice(0, 40),
      text: typeof p.text === 'string' ? p.text.slice(0, 200) : '',
      icon: 'save',
      fields: Object.fromEntries(Object.entries(p.fields && typeof p.fields === 'object' ? p.fields : {}).filter(([k, v]) => KEPT_FIELDS.includes(k) && typeof v === 'string')),
      studio: p.studio && typeof p.studio === 'object' ? { fields: { ...(p.studio.fields ?? {}) }, release: { ...(p.studio.release ?? {}) } } : undefined,
      takes: typeof p.takes === 'number' && p.takes >= 1 && p.takes <= 4 ? Math.round(p.takes) : undefined,
    }))
}

export interface Applied {
  /** The fields it set (form and studio). */
  set: string[]
  /** Takes to make (1: one). */
  takes: number
}

/** Use a preset: the form's fields that apply and are values the form offers, the whole studio's values its fields
 * take (``spec``: the studio's fields, ``null`` without the whole studio), the takes when the whole studio has them. */
export function applyPreset(preset: MakePreset, draft: Draft, form: FormData, spec: StudioSpec | null): Applied {
  const set: string[] = []
  for (const [name, value] of Object.entries(preset.fields)) {
    let next = value
    if (name === 'length') {
      if (draft.kind === 'cover') continue
      next = nearestLength(value, form.song.choices.length)
      if (!next) continue
    }
    if (name === 'vocals') {
      const choices = draft.kind === 'cover' ? form.cover.choices.vocals : form.song.choices.vocals
      if (!choices.includes(value)) continue
    }
    if (name === 'template' && value !== 'none' && !form.templates.some((t) => t.id === value)) continue
    draft.fields[name] = next
    set.push(name)
  }
  // a field the vocals leave out (a voice for an instrumental) is kept in the form; the request leaves it out
  if (spec && draft.studio) {
    for (const part of ['fields', 'release'] as const) {
      const fields = part === 'fields' ? spec.fields : spec.release
      for (const [id, value] of Object.entries(preset.studio?.[part] ?? {})) {
        const field = fields.find((f) => f.id === id)
        if (!field || field.fixed || field.unavailable) continue
        if (field.choices && !field.choices.includes(String(value))) continue
        if (field.type === 'boolean' && typeof value !== 'boolean') continue
        draft.studio[part][id] = value
        set.push(id)
      }
    }
  }
  return { set, takes: spec ? Math.max(1, Math.min(4, preset.takes ?? 1)) : 1 }
}

/** What of a preset stays when a style is chosen after it: how long the song is and how it is sung - the style fills
 * the rest (its genre, mood, tempo …). ``null`` when the preset sets neither. */
export const FORMAT_FIELDS = ['length', 'vocals']
export function formatOf(preset: MakePreset): MakePreset | null {
  const fields = Object.fromEntries(Object.entries(preset.fields).filter(([name]) => FORMAT_FIELDS.includes(name)))
  return Object.keys(fields).length ? { ...preset, fields, studio: undefined, takes: undefined } : null
}

/** Whether a preset does anything for this form: a field it may set, or the whole studio's values and takes. */
export function presetMatters(preset: MakePreset, draft: Draft, form: FormData, full: boolean): boolean {
  if (full && (preset.takes || Object.keys(preset.studio?.fields ?? {}).length || Object.keys(preset.studio?.release ?? {}).length)) return true
  return Object.entries(preset.fields).some(([name, value]) => {
    if (name === 'length') return draft.kind !== 'cover' && form.song.choices.length.length > 0
    if (name === 'vocals') return (draft.kind === 'cover' ? form.cover.choices.vocals : form.song.choices.vocals).includes(value)
    return true
  })
}
