/** The ready-made videos and the cover as the picture (2.5.2). */
import { describe, expect, it } from 'vitest'

import { blockRange, blocksOf, liveliest, wrap } from '../src/player/video/coverFilm'
import { DEFAULT_VIDEO, videoWithDefaults } from '../src/player/video/make'
import { VIDEO_STYLES, strongestPart, styleOptions, type StyleSong } from '../src/player/video/styles'

const section = (label: string, at: number) => ({ label, at, start: at, bar: 1 }) as never
const SONG: StyleSong = { cover: true, lines: true, notes: true, sections: [section('intro', 0), section('verse', 14), section('chorus', 48)], seconds: 180 }

describe('a video style', () => {
  it('sets a whole video that the settings accept as they are', () => {
    for (const { id } of VIDEO_STYLES) {
      const options = { ...videoWithDefaults(null), ...styleOptions(id, SONG, videoWithDefaults(null)) }
      const { start: _s, length: _l, ...checked } = videoWithDefaults(options)
      const { start: _s2, length: _l2, ...given } = options
      expect(checked).toEqual(given)
    }
  })
  it('puts the cover in the picture, and a visual where the song has none', () => {
    expect(styleOptions('cover', SONG, DEFAULT_VIDEO)).toMatchObject({ picture: 'cover', blocks: true, lyrics: 'subtitles', start: 0, length: 0 })
    expect(styleOptions('cover', { ...SONG, cover: false }, DEFAULT_VIDEO)).toMatchObject({ picture: 'visual', change: 'section' })
    expect(styleOptions('visuals', SONG, DEFAULT_VIDEO)).toMatchObject({ picture: 'visual', blocks: false, progress: true })
    expect(styleOptions('lyrics', { ...SONG, lines: false, notes: false }, DEFAULT_VIDEO)).toMatchObject({ lyrics: 'off', blocks: false })
  })
  it('makes a short of the first chorus, upright - and the next style is wide again', () => {
    const short = styleOptions('short', SONG, DEFAULT_VIDEO)
    expect(short).toMatchObject({ width: 1080, height: 1920, start: 48, length: 30, lyrics: 'words' })
    expect(styleOptions('cover', SONG, { ...DEFAULT_VIDEO, ...short })).toMatchObject({ width: 1920, height: 1080, start: 0 })
    expect(strongestPart([section('verse', 10)], 200)).toEqual({ start: 50, length: 30 })
    expect(strongestPart([section('chorus', 170)], 180)).toEqual({ start: 45, length: 30 })
    expect(strongestPart([], 32)).toEqual({ start: 0, length: 0 })
  })
})

describe('the notes at the foot', () => {
  it('lie where the music has them', () => {
    // two notes a second apart in the score, the recording half as fast from its second second on
    const voices = blocksOf([[0, 50, 60, 100, 50, 64], []], [[1, 0], [3, 1], [5, 2]], [2, 1])
    expect(voices).toEqual([[[1, 2, 60], [3, 4, 64]], []])
    expect(blocksOf(undefined, [], null)).toEqual([])
    const [low, high] = blockRange(voices, 0, 10)
    expect(low).toBeLessThanOrEqual(60)
    expect(high).toBeGreaterThanOrEqual(64)
  })
  it('take the liveliest colour of the cover', () => {
    const pixels = [...Array(40).fill([20, 20, 22, 255]), ...Array(6).fill([240, 120, 30, 255])].flat()
    expect(liveliest(pixels)).toMatch(/^hsl\((2[0-9]|3[0-2]) /)
    expect(liveliest(Array(40).fill([90, 90, 90, 255]).flat())).toBeNull()
  })
  it('and a long title breaks into lines', () => {
    expect(wrap('Where the Tide Retires', (t) => t.length, 10)).toEqual(['Where the', 'Tide', 'Retires'])
  })
})
