/** The two decks (engine.ts): a song starts at once where it was loaded ahead, a crossfade begins when the next song
 * really plays, and a deck that rests holds no file - each element with a file can hold one of the six connections
 * a browser opens to the player. */
import { beforeEach, describe, expect, it } from 'vitest'

import { Engine } from '../src/player/engine'

class FakeAudio extends EventTarget {
  static all: FakeAudio[] = []
  static held = new Set<string>()
  dataset: Record<string, string> = {}
  paused = true
  currentTime = 0
  duration = 200
  playbackRate = 1
  preload = ''
  crossOrigin = ''
  loads = 0
  private attributes = new Map<string, string>()
  private waiting: (() => void)[] = []
  constructor() {
    super()
    FakeAudio.all.push(this)
  }
  get src(): string {
    return this.attributes.get('src') ?? ''
  }
  set src(value: string) {
    this.attributes.set('src', value)
    this.paused = true
    this.currentTime = 0
    this.loads++
  }
  getAttribute(name: string): string | null {
    return this.attributes.get(name) ?? null
  }
  removeAttribute(name: string): void {
    this.attributes.delete(name)
  }
  load(): void {}
  pause(): void {
    this.paused = true
  }
  /** Resolves when sound comes, as the browser's does: at once, or when ``arrive`` says the file is there. */
  play(): Promise<void> {
    this.paused = false
    if (!FakeAudio.held.has(this.src)) return Promise.resolve()
    return new Promise((done) => this.waiting.push(done))
  }
  arrive(): void {
    for (const done of this.waiting.splice(0)) done()
  }
}

const param = () => {
  const p = { value: 1, ramps: [] as [number, number][], setValueAtTime: (v: number) => void (p.value = v), setTargetAtTime: (v: number) => void (p.value = v), cancelScheduledValues: () => undefined, linearRampToValueAtTime: (v: number, t: number) => void p.ramps.push([v, t]) } // prettier-ignore
  return p
}
const node = (extra = {}) => ({ connect: (to: unknown) => to, gain: param(), frequencyBinCount: 1024, fftSize: 0, smoothingTimeConstant: 0, ...extra })
let resumes = 0
class FakeContext {
  state = 'running'
  currentTime = 7
  destination = node()
  createGain = () => node()
  createAnalyser = () => node()
  createChannelSplitter = () => node()
  createMediaElementSource = () => node()
  resume = async () => void resumes++
}

const song = (id: string) => ({ id, url: `/media/${id}/audio`, original: null })
const withFile = () => FakeAudio.all.filter((a) => a.src).map((a) => a.src)
const sounding = () => FakeAudio.all.filter((a) => !a.paused).map((a) => a.src)
const settle = () => new Promise((done) => setTimeout(done, 0))

beforeEach(() => {
  FakeAudio.all = []
  FakeAudio.held = new Set()
  resumes = 0
  Object.assign(globalThis, { Audio: FakeAudio, AudioContext: FakeContext })
})

describe('the decks', () => {
  it('starts a song that was loaded ahead without asking for it again', async () => {
    const engine = new Engine()
    await engine.load(song('a'))
    engine.prepare(song('b'))
    engine.prepare(song('b'))
    const ahead = FakeAudio.all.find((a) => a.src === '/media/b/audio') as FakeAudio
    expect(ahead.loads).toBe(1)
    expect(sounding()).toEqual(['/media/a/audio'])
    expect(engine.songId).toBe('a')

    await engine.load(song('b'))
    expect(engine.songId).toBe('b')
    expect(engine.element).toBe(ahead)
    expect(ahead.loads).toBe(1)
    expect(sounding()).toEqual(['/media/b/audio'])
    expect(withFile()).toEqual(['/media/b/audio']) // the deck of the song before holds no file
  })

  it('takes another song than the one loaded ahead', async () => {
    const engine = new Engine()
    await engine.load(song('a'))
    engine.prepare(song('b'))
    engine.prepare(song('c')) // the queue changed
    await engine.load(song('d'))
    expect(engine.songId).toBe('d')
    expect(withFile()).toEqual(['/media/d/audio'])
  })

  it('fades over when the next song plays, not while it is still on its way', async () => {
    const engine = new Engine()
    await engine.load(song('a'))
    FakeAudio.held.add('/media/b/audio')
    const going = engine.load(song('b'), { crossfade: 4 })
    await settle()
    const next = engine.element as unknown as FakeAudio
    const decks = (engine as unknown as { decks: { main: unknown; gain: { gain: ReturnType<typeof param> } }[] }).decks
    const old = decks.find((d) => d.main !== next)!
    expect(sounding()).toContain('/media/a/audio')
    expect(old.gain.gain.ramps).toEqual([])
    next.arrive()
    await going
    expect(old.gain.gain.ramps).toEqual([[0, 11]])
    expect(decks.find((d) => d.main === next)!.gain.gain.ramps).toEqual([[1, 11]])
  })

  it('lets the song before go when a song is chosen during the wait for a crossfade', async () => {
    const engine = new Engine()
    await engine.load(song('a'))
    FakeAudio.held.add('/media/b/audio')
    void engine.load(song('b'), { crossfade: 4 })
    await settle()
    await engine.load(song('c'))
    expect(engine.songId).toBe('c')
    expect(sounding()).toEqual(['/media/c/audio'])
    expect(withFile()).toEqual(['/media/c/audio'])
  })

  it('asks for the file of a song put back from the last time before anybody clicks', async () => {
    class Suspended extends FakeContext {
      override state = 'suspended'
    }
    Object.assign(globalThis, { AudioContext: Suspended })
    const engine = new Engine()
    void engine.load(song('a'), { autoplay: false, at: 30 })
    await settle()
    expect(withFile()).toEqual(['/media/a/audio'])
    expect(resumes).toBe(0)
  })

  it('drops a jump that still waited when its deck was let go', async () => {
    const engine = new Engine()
    void engine.load(song('a'), { autoplay: false, at: 30 })
    const first = engine.element as unknown as FakeAudio
    engine.prepare(song('b'))
    await engine.load(song('b'))
    engine.prepare(song('c')) // on the deck that was to start at 30 s
    expect(first.src).toBe('/media/c/audio')
    first.dispatchEvent(new Event('loadedmetadata'))
    expect(first.currentTime).toBe(0)
  })

  it('forgets a song loaded ahead that is removed', async () => {
    const engine = new Engine()
    await engine.load(song('a'))
    engine.prepare(song('b'))
    engine.release('b')
    expect(withFile()).toEqual(['/media/a/audio'])
  })
})
