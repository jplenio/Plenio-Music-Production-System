/** A song's details (store.ts): shown at once, completed when the player has found the score's place in the music. */
import { beforeEach, describe, expect, it, vi } from 'vitest'

import { api, type SongDetail } from '../src/player/api'
import { songDetail } from '../src/player/store'

const answer = (id: string, pending: boolean) => ({ id, pending, notation: pending ? {} : { anchors: [[1, 0]] } }) as unknown as SongDetail

describe('a song\'s details', () => {
  beforeEach(() => vi.restoreAllMocks())

  it('come at once, and again when every bar has its place', async () => {
    const asked = vi.spyOn(api, 'song').mockImplementation(async (id: string, now = false) => answer(id, now))
    const early: SongDetail[] = []
    const found = await songDetail('a1', (d) => early.push(d))
    expect(early.map((d) => d.pending)).toEqual([true])
    expect(found.notation.anchors).toEqual([[1, 0]])
    expect(asked.mock.calls).toEqual([['a1', true], ['a1']])
    // known from now on: no question, and nothing early
    expect(await songDetail('a1', (d) => early.push(d))).toBe(found)
    expect(asked).toHaveBeenCalledTimes(2)
    expect(early).toHaveLength(1)
  })

  it('are asked for once when the place is known already', async () => {
    const asked = vi.spyOn(api, 'song').mockImplementation(async (id: string) => answer(id, false))
    await songDetail('a2')
    expect(asked).toHaveBeenCalledTimes(1)
  })

  it('are asked for once however many want them, and again after a failure', async () => {
    const asked = vi.spyOn(api, 'song').mockRejectedValueOnce(new Error('no such song'))
    await expect(songDetail('a3')).rejects.toThrow('no such song')
    asked.mockImplementation(async (id: string, now = false) => answer(id, now))
    const early: boolean[] = []
    const [one, two] = await Promise.all([songDetail('a3'), songDetail('a3', (d) => early.push(!!d.pending))])
    expect(one).toBe(two)
    expect(early).toEqual([true])
    expect(asked).toHaveBeenCalledTimes(3)
  })
})
