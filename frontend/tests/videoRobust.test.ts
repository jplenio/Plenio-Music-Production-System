import { describe, expect, it } from 'vitest'

import { retryable, videoError } from '../src/player/jobs'
import { waysFor } from '../src/player/video/make'

describe('a video that failed (owner 2026-10-28: "out of memory" now and then)', () => {
  it('is tried another way unless no way can make it', () => {
    expect(retryable(new Error('Out of memory'))).toBe(true)
    expect(retryable(new DOMException('Encoding error', 'EncodingError'))).toBe(true)
    expect(retryable(new Error('This browser cannot encode H.264 at 3840 × 2160, 60 frames a second.'))).toBe(true)
    expect(retryable(new DOMException('stopped', 'AbortError'))).toBe(false)
    expect(retryable(new Error('The Python this player runs with has no av, which a video needs.'))).toBe(false)
    expect(retryable(new Error('no such song'))).toBe(false)
  })
  it('says what to do when the memory ran out', () => {
    expect(videoError(new Error('Out of memory'))).toMatch(/smaller size|Close other tabs/)
    expect(videoError(new Error('the song could not be read'))).toBe('the song could not be read')
  })
})

describe('who encodes a video (GitHub issue #47)', () => {
  it('is the browser, then its encoder on the processor, then the player', () => {
    expect(waysFor({ encoder: 'auto' }, true)).toEqual(['browser', 'software', 'pictures'])
    expect(waysFor({ encoder: 'hardware' }, true)).toEqual(['browser', 'software', 'pictures'])
    expect(waysFor({ encoder: 'software' }, true)).toEqual(['browser', 'pictures'])
  })
  it('is the player where the page has no encoder: opened by a network address, or a browser without one', () => {
    expect(waysFor({ encoder: 'auto' }, false)).toEqual(['pictures'])
  })
})
