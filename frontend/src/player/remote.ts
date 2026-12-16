/**
 * The Player API's page side (``docs/api/player.md``): this page tells its server what it plays - on every change
 * and every five seconds - and carries out the commands of remote controls, stream decks and home automation.
 * The server sends a command to the page that plays, and says so in its answer to a report: only that page waits for
 * commands, with a long poll that answers the moment one arrives. (With a waiting request in every open tab six tabs
 * took all the connections a browser opens to the player, and no song started any more.) A shared player (portable)
 * has no server and takes part in nothing.
 */
import { watch } from 'vue'

import { api, type RemoteCommand } from './api'
import { engine } from './engine'
import { addLive, startLive, stopLive } from './live'
import { isPortable } from './portable'
import { current, duration, enqueue, index, loadError, loading, next, playing, previous, queue, settings, time, toggleCurrent } from './store'

/** This page's own id among the open player pages (a new one each time the page opens). */
export const PAGE_ID = pageId()

/** 128 random bits (``getRandomValues`` exists on a page served over plain HTTP too, ``randomUUID`` does not). */
function pageId(): string {
  const bytes = new Uint8Array(16)
  globalThis.crypto.getRandomValues(bytes)
  return Array.from(bytes, (b) => b.toString(16).padStart(2, '0')).join('')
}

/** What this page reports (``remote.PlayerRemote.report``). */
export function shownToRemote(): Record<string, unknown> {
  const at = index.value
  const live = settings.live ?? { on: false, insert: 'next', auto: true, atEnd: 'again' }
  return {
    page: PAGE_ID,
    playing: playing.value,
    position: time.value,
    duration: duration.value,
    now: current.value ? { id: current.value.id } : null,
    next: queue.value.slice(at + 1, at + 4),
    queue_length: queue.value.length,
    live: { on: !!live.on, insert: live.insert, auto: live.auto, atEnd: live.atEnd },
  }
}

/** What a command does, given the player's actions (a test passes its own). */
export interface Actions {
  play(): unknown
  pause(): unknown
  toggle(): unknown
  next(): unknown
  previous(): unknown
  seek(seconds: number): unknown
  queue(id: string, where: 'next' | 'end'): unknown
  live(changes: { on?: boolean; insert?: 'next' | 'end' | 'random'; auto?: boolean; atEnd?: 'again' | 'wait' }): unknown
}

export function carryOutCommand(command: RemoteCommand, actions: Actions): void {
  switch (command.do) {
    case 'play': case 'pause': case 'toggle': case 'next': case 'previous':
      void actions[command.do]()
      return
    case 'seek':
      void actions.seek(command.seconds)
      return
    case 'queue':
      void actions.queue(command.id, command.where)
      return
    case 'live': {
      const { n: _, do: __, ...changes } = command
      void actions.live(changes)
    }
  }
} // prettier-ignore

const ACTIONS: Actions = {
  play: () => (current.value ? engine.play() : undefined),
  pause: () => engine.pause(),
  toggle: () => toggleCurrent(),
  next: () => next(),
  previous: () => previous(),
  seek: (seconds) => engine.seek(seconds),
  queue: (id, where) => (settings.live?.on ? addLive([id], where) : enqueue([id], where === 'next')),
  live: (changes) => {
    const { on, ...rules } = changes
    Object.assign(settings.live, rules)
    if (on === true && !settings.live.on) void startLive()
    if (on === false && settings.live.on) stopLive()
  },
}

let reportTimer: number | undefined
let heartbeat: number | undefined

/** Waits for commands while the server sends them to this page. ``told`` takes the server's word on it (a player
 * before 2.5.1 says nothing: every page waits). */
export function listener(
  ask: (after: number) => Promise<{ commands: RemoteCommand[]; listen?: boolean }>,
  carryOut: (command: RemoteCommand) => void
): { told(listen: boolean | undefined): void; stop(): void } {
  let waiting = false
  let stopped = false
  let after = 0
  async function wait(): Promise<void> {
    while (waiting && !stopped) {
      try {
        const { commands, listen } = await ask(after)
        for (const command of commands) {
          after = Math.max(after, command.n)
          carryOut(command)
        }
        if (listen === false) waiting = false
      } catch {
        // the player restarts, or this browser is a guest's (no login): ask again a little later
        await new Promise((done) => window.setTimeout(done, 5000))
      }
    }
  }
  return {
    told(listen) {
      if (listen === false || waiting || stopped) return
      waiting = true
      void wait()
    },
    stop() {
      stopped = true
    },
  }
}

const ears = listener(
  (after) => api.remoteCommands(PAGE_ID, after),
  (command) => {
    carryOutCommand(command, ACTIONS)
    report(300)
  }
)

function report(soon = 200): void {
  window.clearTimeout(reportTimer)
  reportTimer = window.setTimeout(() => void api.remoteReport(shownToRemote()).then((answer) => ears.told(answer.listen)).catch(() => undefined), soon)
}

function start(): void {
  report(0)
  heartbeat = window.setInterval(() => report(0), 5000)
  watch([playing, () => current.value?.id, () => queue.value.slice(index.value + 1, index.value + 4).join(','), () => ({ ...settings.live })], () => report(), { deep: true })
  window.addEventListener('pagehide', () => {
    ears.stop()
    window.clearInterval(heartbeat)
    navigator.sendBeacon?.('/api/remote/leave', new Blob([JSON.stringify({ page: PAGE_ID })], { type: 'application/json' }))
  })
}

// a page takes part once it has its library (not while it asks who is listening, nor while it reads the folders)
if (!isPortable && typeof window !== 'undefined' && import.meta.env.MODE !== 'test') {
  const stop = watch(loading, (busy) => {
    if (busy || loadError.value) return
    start()
    stop()
  })
}
