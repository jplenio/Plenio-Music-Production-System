/** The Player API's page side (remote.ts): each command does what it names; the report carries what the API shows. */
import { describe, expect, it } from 'vitest'

import type { RemoteCommand } from '../src/player/api'
import { type Actions, PAGE_ID, carryOutCommand, listener, shownToRemote } from '../src/player/remote'
import { index, queue } from '../src/player/store'

function recorder(): { done: unknown[][]; actions: Actions } {
  const done: unknown[][] = []
  const note = (name: string) => (...args: unknown[]) => done.push([name, ...args])
  return {
    done,
    actions: {
      play: note('play'), pause: note('pause'), toggle: note('toggle'), next: note('next'), previous: note('previous'),
      seek: note('seek'), queue: note('queue'), live: note('live'),
    }, // prettier-ignore
  }
}

describe('the Player API on the page', () => {
  it('carries out every command', () => {
    const { done, actions } = recorder()
    const commands: RemoteCommand[] = [
      { n: 1, do: 'play' },
      { n: 2, do: 'pause' },
      { n: 3, do: 'toggle' },
      { n: 4, do: 'next' },
      { n: 5, do: 'previous' },
      { n: 6, do: 'seek', seconds: 42 },
      { n: 7, do: 'queue', id: 'abc', where: 'next' },
      { n: 8, do: 'live', on: true, atEnd: 'wait' },
    ]
    for (const command of commands) carryOutCommand(command, actions)
    expect(done).toEqual([
      ['play'], ['pause'], ['toggle'], ['next'], ['previous'], ['seek', 42], ['queue', 'abc', 'next'],
      ['live', { on: true, atEnd: 'wait' }],
    ]) // prettier-ignore
  })

  it('reports the next three and its own id', () => {
    queue.value = ['a', 'b', 'c', 'd', 'e', 'f']
    index.value = 1
    const shown = shownToRemote()
    expect(shown.page).toBe(PAGE_ID)
    expect(shown.next).toEqual(['c', 'd', 'e'])
    expect(shown.queue_length).toBe(6)
    expect(Object.keys(shown.live as object).sort()).toEqual(['atEnd', 'auto', 'insert', 'on'])
  })
})

describe('waiting for commands', () => {
  /** A server whose answers the test gives one by one. */
  function server() {
    const asked: number[] = []
    const answers: ((a: { commands: RemoteCommand[]; listen?: boolean }) => void)[] = []
    const ask = (after: number) => {
      asked.push(after)
      return new Promise<{ commands: RemoteCommand[]; listen?: boolean }>((done) => answers.push(done))
    }
    return { asked, answers, ask }
  }
  const settle = () => new Promise((done) => setTimeout(done, 0))

  it('waits only while commands go to this page, and goes on where it was', async () => {
    const { asked, answers, ask } = server()
    const carried: string[] = []
    const ears = listener(ask, (c) => carried.push(c.do))
    ears.told(false)
    expect(asked).toEqual([]) // a tab that nobody plays in holds no connection
    ears.told(true)
    ears.told(true)
    expect(asked).toEqual([0]) // one request, however often it is told
    answers[0]({ commands: [{ n: 4, do: 'pause' }], listen: true })
    await settle()
    expect(carried).toEqual(['pause'])
    expect(asked).toEqual([0, 4])
    answers[1]({ commands: [], listen: false }) // another page plays now
    await settle()
    expect(asked).toEqual([0, 4])
    ears.told(true)
    expect(asked).toEqual([0, 4, 4])
  })

  it('waits always with a player that does not say who listens', async () => {
    const { asked, answers, ask } = server()
    const ears = listener(ask, () => undefined)
    ears.told(undefined)
    answers[0]({ commands: [] })
    await settle()
    expect(asked).toEqual([0, 0])
    ears.stop()
    answers[1]({ commands: [] })
    await settle()
    expect(asked).toEqual([0, 0])
  })
})
