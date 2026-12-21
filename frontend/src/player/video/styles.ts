/**
 * Ready-made videos (2.5.2): one choice sets everything the dialog has some fifty settings for; each setting stays
 * there to change. A style names no part and no quality except where it is about them (the short).
 */
import type { TimedSection } from '../timing'
import type { VideoOptions } from './make'

export type StyleId = 'cover' | 'lyrics' | 'visuals' | 'short'

export interface StyleInfo {
  id: StyleId
  label: string
  blurb: string
}

export const VIDEO_STYLES: StyleInfo[] = [
  { id: 'cover', label: 'Cover', blurb: 'The cover fills the picture, the notes light up as they sound' },
  { id: 'lyrics', label: 'Lyrics', blurb: 'Large words, lit as they are sung, over the cover' },
  { id: 'visuals', label: 'Visuals', blurb: 'The player’s visuals, a new one for every section' },
  { id: 'short', label: 'Short', blurb: 'Upright, the strongest 30 seconds, for Shorts, Reels and TikTok' },
]

export interface StyleSong {
  cover: boolean
  lines: boolean
  notes: boolean
  sections: TimedSection[]
  seconds: number
}

const SHORT_S = 30
const STRONG = /^(chorus|hook|drop|refrain|climax|solo)/i

/** The part a short shows: from the first chorus (hook, drop ...) on, else from a quarter of the song. */
export function strongestPart(sections: TimedSection[], seconds: number, length = SHORT_S): { start: number; length: number } {
  if (seconds <= length + 5) return { start: 0, length: 0 }
  const last = seconds - length
  const strong = sections.find((s) => STRONG.test(s.label) && s.at <= last)
  return { start: Math.round(Math.max(0, Math.min(last, strong ? strong.at : seconds / 4)) * 10) / 10, length }
}

/** The settings of a style for this song (what it has not got stays out of the picture). */
export function styleOptions(id: StyleId, song: StyleSong, now: VideoOptions): Partial<VideoOptions> {
  const picture = song.cover && id !== 'visuals' ? 'cover' : 'visual'
  const wide = now.height > now.width && id !== 'short' ? { width: 1920, height: 1080 } : {}
  const base: Partial<VideoOptions> = {
    ...wide,
    start: 0,
    length: 0,
    picture,
    blocks: song.notes && id !== 'visuals',
    notation: false,
    title: true,
    corner: true,
    progress: id === 'visuals',
    credit: true,
    cover: { ...now.cover, show: false },
    into: { title: false, lyrics: false, cover: false },
    look: { ...now.look, backdrop: 0, zoom: 0, vignette: false, grain: 0, bars: false, fades: id !== 'short', sections: false, endCard: id !== 'short', cycleColors: false },
    onBeat: true,
    lyricsStyle: { ...now.lyricsStyle, size: 1 },
  }
  if (picture === 'visual') Object.assign(base, { change: song.sections.length ? 'section' : 'never', repeats: true, changeOnBeat: true, fade: 'blend', fadeSeconds: 3 })
  if (id === 'cover') Object.assign(base, { lyrics: song.lines ? 'subtitles' : 'off', lyricsPlace: 'bottom', lyricsIn: 'fade' })
  if (id === 'lyrics') Object.assign(base, { lyrics: song.lines ? 'karaoke' : 'off', lyricsPlace: 'middle', lyricsIn: 'rise' })
  if (id === 'visuals') Object.assign(base, { lyrics: song.lines ? 'subtitles' : 'off', lyricsPlace: 'bottom', lyricsIn: 'fade' })
  if (id === 'short') Object.assign(base, { width: 1080, height: 1920, lyrics: song.lines ? 'words' : 'off', lyricsPlace: 'bottom', lyricsStyle: { ...now.lyricsStyle, size: 1.5 }, title: !song.lines, ...strongestPart(song.sections, song.seconds) })
  return base
}
