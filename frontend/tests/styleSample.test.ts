/** *Listen*: a style's sample plays on a click only, one at a time, and becomes a link where it does not come. */
import { createApp, nextTick } from 'vue'
import { afterEach, beforeEach, describe, expect, it, vi } from 'vitest'

import StyleWall from '../src/shared/StyleWall.vue'
import { hearUrl, type StyleInfo } from '../src/shared/styleChoice'
import { onSampleStart, sampleState, sampleUrl, stopSample, toggleSample } from '../src/shared/styleSample'

const BEBOP = 'jazz/bebop-instrumental'
const AFROBEATS = 'african/afrobeats-vocal'

class FakeAudio extends EventTarget {
  static all: FakeAudio[] = []
  static reachable = true
  src = ''
  volume = 1
  currentTime = 0
  duration = 20
  stopped = false
  constructor() {
    super()
    FakeAudio.all.push(this)
  }
  async play(): Promise<void> {
    if (!FakeAudio.reachable) throw new DOMException('no source', 'NotSupportedError')
    this.dispatchEvent(new Event('playing'))
  }
  pause(): void {
    this.stopped = true
  }
  load(): void {}
  removeAttribute(): void {
    this.src = ''
  }
}

beforeEach(() => {
  FakeAudio.all = []
  FakeAudio.reachable = true
  vi.stubGlobal('Audio', FakeAudio)
})
afterEach(() => {
  stopSample()
  vi.unstubAllGlobals()
  document.body.innerHTML = ''
})

describe('a sample', () => {
  it('lies on the demo page under the style’s own name', () => {
    expect(sampleUrl(BEBOP)).toBe('https://jplenio.github.io/Plenio-Music-Production-System/assets/samples/jazz/bebop-instrumental.webm')
  })
  it('plays, stops at the second click, and one at a time', async () => {
    const started = vi.fn()
    const off = onSampleStart(started)
    await toggleSample(BEBOP)
    expect([sampleState(BEBOP), started.mock.calls.length]).toEqual(['playing', 1])
    await toggleSample(AFROBEATS)
    expect([sampleState(BEBOP), sampleState(AFROBEATS), FakeAudio.all[0]!.stopped]).toEqual(['idle', 'playing', true])
    await toggleSample(AFROBEATS)
    expect([sampleState(AFROBEATS), FakeAudio.all.length]).toEqual(['idle', 2])
    off()
  })
  it('ends by itself', async () => {
    await toggleSample(BEBOP)
    FakeAudio.all[0]!.dispatchEvent(new Event('ended'))
    expect(sampleState(BEBOP)).toBe('idle')
  })
  it('is not asked for a style of one’s own', async () => {
    await toggleSample('user/my-style')
    expect(FakeAudio.all).toHaveLength(0)
  })
})

describe('the wall', () => {
  const styles: StyleInfo[] = [{ id: BEBOP, name: 'Bebop (instrumental)', group: 'Jazz' }]
  const open = (): { host: HTMLElement; close: () => void } => {
    const host = document.body.appendChild(document.createElement('div'))
    const app = createApp(StyleWall, { styles, chosen: 'none', sheet: '/c' })
    app.mount(host)
    return { host, close: () => app.unmount() }
  }
  it('asks for nothing before the click, leads to the whole song, and is quiet once closed', async () => {
    const { host, close } = open()
    expect([FakeAudio.all.length, (host.querySelector('.all') as HTMLAnchorElement).href]).toEqual([0, hearUrl()])
    ;(host.querySelector('.listen') as HTMLButtonElement).click()
    await nextTick()
    await nextTick()
    expect(host.querySelector('.listen')?.textContent).toContain('Stop')
    expect((host.querySelector('.whole') as HTMLAnchorElement).href).toBe(hearUrl(BEBOP))
    close()
    expect(sampleState(BEBOP)).toBe('idle')
  })
  it('becomes the link to the demo page where no sample comes', async () => {
    FakeAudio.reachable = false
    const { host, close } = open()
    ;(host.querySelector('.listen') as HTMLButtonElement).click()
    await vi.waitFor(() => expect(host.querySelector('a.listen')).not.toBeNull())
    expect((host.querySelector('a.listen') as HTMLAnchorElement).href).toBe(hearUrl(BEBOP))
    close()
  })
})
