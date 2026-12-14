import { describe, expect, it } from 'vitest'
import { ACE_MUSIC, engineCredit, makeCredit, songCredit } from '../src/player/engineCredit'

describe('engineCredit', () => {
  it('credits ACE Music for its songs and nobody else', () => {
    expect(engineCredit('ACE Music v1 Flash')).toEqual({ name: 'ACE Music', url: 'https://acemusic.ai' })
    expect(engineCredit('YuE2')).toBeNull()
    expect(engineCredit('')).toBeNull()
  })

  it('credits the music model of a song, or the composer of its score', () => {
    expect(songCredit({ model: 'ACE Music v1 Flash' })).toEqual({ lead: 'Music generation powered by ', credit: ACE_MUSIC, tail: '' })
    expect(songCredit({ model: 'YuE2', score_by: 'ACE Music v1 Flash' })).toEqual({ lead: 'Composition by ', credit: ACE_MUSIC, tail: ' · Audio generation by YuE2' })
    expect(songCredit({ model: 'YuE2' })).toBeNull()
    expect(songCredit({ model: 'MiniMax Music 3' })).toBeNull()
    expect(songCredit(null)).toBeNull()
  })

  it('always links ACE Music under the form that makes a song, saying who does what', () => {
    expect(makeCredit('ace_music_flash', 'song', undefined, true).lead).toBe('Music generation powered by ')
    expect(makeCredit('yue2', 'song', undefined, true)).toEqual({ lead: 'Composition by ', credit: ACE_MUSIC, tail: ' · Audio generation by YuE2' })
    expect(makeCredit('yue2', 'song', 'ACE Music v1 Flash', true).lead).toBe('Composition by ')
    // YuE2 writes the score (chosen, or no ACE on this ComfyUI) or a cover keeps its own: still credited, not as the composer
    for (const line of [makeCredit('yue2', 'song', 'YuE2', true), makeCredit('yue2', 'song', undefined, false), makeCredit('yue2', 'cover', undefined, true)]) {
      expect(line.lead).toBe('Audio generation by YuE2 · music generation in Plenio powered by ')
      expect(line.credit).toEqual(ACE_MUSIC)
    }
  })
})
