import { describe, expect, it } from 'vitest'

import type { ScoreComposer, SongSummary } from '../src/player/api'
import { composerFacts, modelFacts, OPEN, songFacts } from '../src/player/songFacts'

function song(over: Partial<SongSummary>): SongSummary {
  return {
    id: 'a',
    title: 'River',
    created: '2026-10-01T10:00:00',
    year: '2026',
    seconds: 182,
    model: 'YuE2',
    kind: 'song',
    brief: {},
    genre: '',
    mood: '',
    language: '',
    vocals: 'sung',
    instrumental: false,
    arrangement: 'off',
    template: '',
    style: '',
    lyrics: '',
    loudness: { lufs: -14, true_peak: -1, range: 6 },
    tags: {},
    plenio: '1.0.0',
    folder: '',
    file: 'a',
    takes_key: '',
    has: { audio: true, original: false, cover: false, pdf: false, lines: false, notes: false, stems: false, timing: false, score: true },
    seeds: {},
    writer: 'gemma-4-e4b',
    ...over,
  }
}

const row = (facts: ReturnType<typeof songFacts>, label: string) => facts.find((f) => f.label === label)

describe('the song page shows every field of the brief', () => {
  // owner's request 2026-10-17: also the arrangement, genre, mood … - left empty with the default, marked
  it('marks defaults, the template and what the writer chose', () => {
    const facts = songFacts(
      song({
        genre: 'indie pop',
        bpm: 112,
        score_key: 'G',
        score_meter: '4/4',
        brief: {
          kind: 'song',
          mode: 'new song every run',
          genre: 'indie pop',
          mood: 'warm',
          tempo: '',
          length: 'standard (about 3:00)',
          vocals: 'sung',
          arrangement: 'off',
          closeness: 70,
          lines_under_singing: false,
          sources: { mode: 'default', genre: 'typed', mood: 'template', tempo: 'default', key: 'default', length: 'default', vocals: 'default', arrangement: 'default', closeness: 'default', lines_under_singing: 'default', template: 'default' },
        },
      })
    )
    expect(row(facts, 'Genre')).toEqual({ label: 'Genre', value: 'indie pop', note: '' })
    expect(row(facts, 'Mood')?.note).toBe('from the template')
    expect(row(facts, 'Arrangement')).toEqual({ label: 'Arrangement', value: 'off', note: 'default' })
    expect(row(facts, 'Genre closeness')).toEqual({ label: 'Genre closeness', value: '70', note: 'default' })
    expect(row(facts, 'Tempo')).toEqual({ label: 'Tempo', value: '112 BPM', note: 'default - the writer chose' })
    expect(row(facts, 'Voice')).toEqual({ label: 'Voice', value: OPEN, note: 'default' })
    expect(row(facts, 'Template')).toEqual({ label: 'Template', value: 'none', note: 'default' })
    expect(row(facts, 'Lines under the singing')?.value).toBe('off')
    expect(row(facts, 'Length')?.value).toBe('3:02')
    expect(row(facts, 'Melody')).toBeUndefined() // sung
  })

  it('a cover has its own fields, an instrumental its melody', () => {
    const cover = songFacts(song({ kind: 'cover', brief: { kind: 'cover', vocals: 'new lyrics', language: 'English', harmony: 'new accompaniment', arrangement: 'dramatic', closeness: 40, lyrics_closeness: 0, sources: { language: 'default', harmony: 'default', arrangement: 'typed', closeness: 'typed', lyrics_closeness: 'default' } } }))
    expect(row(cover, 'Song flow closeness')).toEqual({ label: 'Song flow closeness', value: '40', note: '' })
    expect(row(cover, 'Lyrics closeness')?.note).toBe('default')
    expect(row(cover, 'Harmony')?.note).toBe('default')
    expect(row(cover, 'Target length')).toBeUndefined()
    const instrumental = songFacts(song({ instrumental: true, brief: { kind: 'song', vocals: 'instrumental', melody: 'instrument plays the lead', sources: { melody: 'default' } } }))
    expect(row(instrumental, 'Melody')?.note).toBe('default')
    expect(row(instrumental, 'Lead instrument')?.value).toBe(OPEN)
    expect(row(instrumental, 'Voice')).toBeUndefined()
  })

  it('a recording and other music show only what they have', () => {
    const other = songFacts(song({ other: true, kind: 'other', model: '', writer: '', artist: 'Someone', genre: 'jazz' }))
    expect(other.map((f) => f.label)).toEqual(['Genre', 'Length', 'Artist', 'Year', 'Kind'])
  })
})

describe('the ABC composer on the song page', () => {
  const ace = {
    composer: 'ACE Music v1 Flash',
    engine: 'ace_music_flash',
    seed: 7,
    duration: 90,
    plan: 'bpm: 96',
    model: { checkpoint: 'ace-flash.safetensors', text_encoder: 'AceMusicFlashTextEncoder', lm_tokenizer_sha256: 'ab12' },
  }

  it('names the lyrics writer and the score composer apart', () => {
    const facts = songFacts(song({ writer: 'gemma-4-e4b', brief: { kind: 'song' } }), ace)
    expect(facts.find((f) => f.label === 'Lyrics by')?.value).toBe('gemma-4-e4b')
    expect(facts.find((f) => f.label === 'Score (ABC) by')?.value).toBe('ACE Music v1 Flash')
    expect(facts.some((f) => f.label === 'Lyrics and score by')).toBe(false)
  })

  it('leaves out the YuE2 plan sampling when ACE wrote the score', () => {
    const sampling = { plan: { temperature: 0.92, top_p: 0.95, top_k: 50 }, take: { temperature: 1.1, top_p: 0.97, top_k: 150 } }
    const labels = (c: ScoreComposer) => songFacts(song({ brief: { kind: 'song' }, sampling }), c).map((f) => f.label)
    expect(labels(ace)).not.toContain('YuE2 plan sampling')
    expect(labels(ace)).toContain('YuE2 take sampling')
    expect(labels({ composer: 'YuE2', engine: 'yue2', seed: 1 })).toContain('YuE2 plan sampling')
  })

  it('keeps the old line for a song made before the composer', () => {
    const facts = songFacts(song({ writer: 'gemma-4-e4b', brief: { kind: 'song' } }), {})
    expect(facts.find((f) => f.label === 'Lyrics and score by')?.value).toBe('gemma-4-e4b')
  })

  it('shows everything the record keeps of the composer and its model', () => {
    const facts = Object.fromEntries(composerFacts(ace).map((f) => [f.label, f.value]))
    expect(facts).toMatchObject({
      'Score (ABC) by': 'ACE Music v1 Flash',
      'Composer seed': '7',
      'Planned length': '1:30 (90 s)',
      Checkpoint: 'ace-flash.safetensors',
      'Text encoder': 'AceMusicFlashTextEncoder',
      'LM tokenizer (SHA-256)': 'ab12',
    })
    expect(composerFacts({})).toEqual([])
    expect(composerFacts({ composer: 'YuE2', engine: 'yue2', seed: 3 })[0]).toEqual({ label: 'Score (ABC) by', value: 'YuE2', note: 'the default' })
  })

  it('lists the writer and every model file', () => {
    const facts = modelFacts(song({ writer: 'gemma-4-e4b' }), [{ node: '3:101', component: 'yue2', title: 'YuE2 music model', file: 'yue2.safetensors' }])
    expect(facts).toEqual([
      { label: 'Writer (lyrics)', value: 'gemma-4-e4b' },
      { label: 'YuE2 music model', value: 'yue2.safetensors' },
    ])
  })
})
