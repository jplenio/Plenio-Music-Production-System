/**
 * *Listen*: twenty seconds of a style's demo song, played where the style is chosen. The samples lie on the project's
 * page on GitHub (`tools/style_samples.py`); nothing is asked of it before the click, and what comes is a sound file,
 * no script. Where it does not come - no network, a page that lets no sound in from outside - the button becomes the
 * link to the demo page. One sample plays at a time, wherever it was started.
 */
import { DEMO_PAGE, hasDemo } from './styleChoice'

export type SampleState = 'idle' | 'loading' | 'playing' | 'failed'
export const SAMPLE_HINT = 'Plays 20 seconds of a song in this style, from Plenio’s page on GitHub'
export const FAILED_HINT = 'The sample could not be played here. Opens the demo page with this style’s song'

export const sampleUrl = (id: string): string => `${DEMO_PAGE}assets/samples/${id}.webm`

let audio: HTMLAudioElement | null = null
let now = { id: '', state: 'idle' as SampleState }
const failed = new Set<string>()
const watchers = new Set<() => void>()
const starters = new Set<() => void>()

function be(id: string, state: SampleState): void {
  now = { id, state }
  for (const tell of [...watchers]) tell()
}

/** Called after every change; the answer ends it. */
export function watchSample(tell: () => void): () => void {
  watchers.add(tell)
  return () => void watchers.delete(tell)
}

/** Called when a sample starts: the player pauses its own song. */
export function onSampleStart(tell: () => void): () => void {
  starters.add(tell)
  return () => void starters.delete(tell)
}

export const sampleState = (id: string): SampleState => (now.id === id && now.state !== 'idle' ? now.state : failed.has(id) ? 'failed' : 'idle')

/** How much of the sample has played (0 to 1). */
export const samplePlayed = (): number => (audio && now.state === 'playing' && audio.duration > 0 ? audio.currentTime / audio.duration : 0)

export function stopSample(): void {
  if (!audio) return
  const old = audio
  audio = null
  old.pause()
  old.removeAttribute('src') // what is still loading stops loading
  old.load()
  be('', 'idle')
}

function lost(id: string): void {
  failed.add(id)
  stopSample()
}

/** Play the style's sample; again: stop it. */
export async function toggleSample(id: string): Promise<void> {
  const again = now.id === id && now.state !== 'idle'
  stopSample()
  if (again || !hasDemo(id)) return
  const mine = new Audio()
  audio = mine
  mine.volume = 0.8
  mine.addEventListener('playing', () => audio === mine && be(id, 'playing'))
  mine.addEventListener('timeupdate', () => audio === mine && now.state === 'playing' && be(id, 'playing'))
  mine.addEventListener('ended', () => audio === mine && stopSample())
  mine.addEventListener('error', () => void (audio === mine && lost(id)))
  failed.delete(id)
  be(id, 'loading')
  for (const tell of starters) tell()
  mine.src = sampleUrl(id)
  try {
    await mine.play()
  } catch {
    if (audio !== mine) return // stopped, or another one started, before this one came
    lost(id)
  }
}
