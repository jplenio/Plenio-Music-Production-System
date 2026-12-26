/** The song form stays as it is when a song is ordered, keeps everything as it is changed, and orders as many at once
 * as one types (2.5.3). */
import { afterEach, describe, expect, it, vi } from 'vitest'
import { type App, createApp, h, nextTick, shallowRef } from 'vue'

import type { MakeClient } from '../src/player/make/client'
import type { ApiField, FormData, MakeJob, MakeStatus, StyleTemplate } from '../src/player/make/form'
import MakeForm from '../src/player/make/MakeForm.vue'
import type { Remembered } from '../src/player/make/remember'

const SYNTH: StyleTemplate = { id: 'electronic/synthwave', name: 'Synthwave', group: 'Electronic', fields: { genre: 'synthwave', vocals: 'sung', length: 'about 2:00', description: 'Neon' } }
const POLKA: StyleTemplate = { id: 'folk/polka', name: 'Polka', group: 'Folk', fields: { genre: 'polka', vocals: 'sung', length: 'about 2:00', description: 'Oompah' } }
const field = (id: string, value: unknown, type: ApiField['type'] = 'string'): ApiField => ({ id, label: id, type, default: value, description: '', group: '' })
const spec = { template: 't', fields: [field('yue2_steps', 32, 'integer')], release: [field('artist', ''), field('folder', 'plenio')], documents: [] }
const FORM: FormData = {
  source: 'studio',
  templates: [SYNTH, POLKA],
  values: {},
  song: { fields: [], choices: { length: ['about 1:30', 'about 2:00'], vocals: ['sung', 'sparse vocals', 'instrumental'] }, defaults: { length: 'about 2:00', vocals: 'sung' } },
  cover: { fields: [], choices: { vocals: ['original lyrics', 'new lyrics', 'instrumental'] }, defaults: { vocals: 'original lyrics' } },
  limits: { description: 1500, text: 120, source_mb: 100, max_length: '', at_once: 50 },
  covers: true,
  studio: { song: spec, cover: spec },
  engines: [{ id: 'yue2', name: 'YuE2' }, { id: 'ace_music_flash', name: 'ACE Music v1 Flash' }]
}
const STATUS = { on: true, may: true, why: '', admin: true, me: { kind: 'admin', name: 'Admin', full: true }, settings: { per_person: 3, max_length: '', covers: true }, studio: { reachable: true, error: '' }, line: { waiting: 0, making: false, free: 0 }, jobs: [] } as MakeStatus

let app: App | null = null
let host: HTMLElement
afterEach(() => {
  app?.unmount()
  host.remove()
})

function mounted(start: Remembered | null = null, form = FORM, more: Record<string, unknown> = {}) {
  const kept = shallowRef<Remembered | null>(start)
  const create = vi.fn(async (_body: unknown) => ({ id: 'j1', position: 1 }) as unknown as MakeJob)
  host = document.createElement('div')
  document.body.append(host)
  app = createApp({ render: () => h(MakeForm, { client: { create, styles: '' } as unknown as MakeClient, form, status: STATUS, remembered: kept.value, onRemember: (v: Remembered) => (kept.value = v), ...more }) })
  app.mount(host)
  return { kept, create }
}
const button = (text: string): HTMLButtonElement => [...host.querySelectorAll('button')].find((b) => b.textContent?.trim().startsWith(text)) as HTMLButtonElement
const describeBox = (): HTMLTextAreaElement => host.querySelector('textarea') as HTMLTextAreaElement
async function type(box: HTMLInputElement | HTMLTextAreaElement, text: string): Promise<void> {
  box.value = text
  box.dispatchEvent(new Event('input'))
  await nextTick()
}
async function send(): Promise<void> {
  host.querySelector('form.maker')!.dispatchEvent(new Event('submit'))
  await new Promise((r) => setTimeout(r, 0))
}

describe('the full form', () => {
  it('keeps each change at once, and nothing when it only opens', async () => {
    const { kept } = mounted()
    await nextTick()
    expect(kept.value).toBeNull()
    await type(describeBox(), 'slow and warm')
    expect(kept.value?.fields.description).toBe('slow and warm')
    button('ACE Music v1 Flash').click()
    await nextTick()
    expect(kept.value?.engine).toBe('ace_music_flash')
  })

  it('stays as it is when a song is ordered', async () => {
    const { create } = mounted()
    await type(describeBox(), 'slow and warm')
    await send()
    expect(create).toHaveBeenCalledTimes(1)
    expect(describeBox().value).toBe('slow and warm')
    expect(host.textContent).toContain('The form stays as it is')
    await send()
    expect(create.mock.calls[1]).toEqual(create.mock.calls[0])
  })

  it('opens again with the tags, the folder, the music model and how many', async () => {
    const start: Remembered = { kind: 'song', fields: { description: 'x' }, studio: { fields: { yue2_steps: 48 }, release: { artist: 'The Lanterns', folder: 'plenio/Mine' } }, engine: 'ace_music_flash', count: 12, several: 'songs' }
    const { create } = mounted(start)
    await send()
    expect(create.mock.calls[0][0]).toMatchObject({ copies: 12, engine: 'ace_music_flash', studio: { fields: { yue2_steps: 48 }, release: { artist: 'The Lanterns', folder: 'plenio/Mine' } } })
  })

  it('takes a number of one’s own beyond four', async () => {
    const { kept, create } = mounted({ kind: 'song', fields: { description: 'x' } })
    button('More …').click()
    await nextTick()
    const box = host.querySelector('input.count') as HTMLInputElement
    expect(box.value).toBe('5')
    await type(box, '17')
    expect(kept.value?.count).toBe(17)
    await type(box, '400') // more than the player takes: the most it does, on leaving the field
    expect(kept.value?.count).toBe(17)
    box.dispatchEvent(new Event('change'))
    await nextTick()
    expect(kept.value?.count).toBe(50)
    button('High Quality').click() // a preset sets the quality, not how many
    await nextTick()
    await send()
    expect(create.mock.calls[0][0]).toMatchObject({ takes: 50 })
    button('2').click()
    await nextTick()
    expect(host.querySelector('input.count')).toBeNull()
  })

  it('a song and a cover keep their own vocals and settings', async () => {
    const { kept } = mounted({ kind: 'song', fields: { description: 'x', vocals: 'sparse vocals' }, studio: { fields: {}, release: { artist: 'The Lanterns' } } })
    button('A cover').click()
    await nextTick()
    expect(kept.value).toMatchObject({ kind: 'cover', other: { vocals: 'sparse vocals', studio: { release: { artist: 'The Lanterns' } } } })
    button('A new song').click()
    await nextTick()
    expect(kept.value).toMatchObject({ kind: 'song', fields: { vocals: 'sparse vocals' }, studio: { release: { artist: 'The Lanterns' } } })
  })

  it('without ComfyUI the music model and the studio’s values are kept', async () => {
    const start: Remembered = { kind: 'song', fields: { description: 'x' }, studio: { fields: { yue2_steps: 48 }, release: { artist: 'The Lanterns' } }, engine: 'ace_music_flash', count: 7, several: 'takes' }
    const { kept } = mounted(start, { ...FORM, source: 'package', studio: { unavailable: 'not running' }, engines: [{ id: 'yue2', name: 'YuE2' }] })
    await type(describeBox(), 'y')
    expect(kept.value).toMatchObject({ fields: { description: 'y' }, engine: 'ace_music_flash', count: 7, studio: start.studio })
  })

  it('the short form’s style fills it once; changed here, it is not filled again', async () => {
    const own: Remembered = { kind: 'song', fields: { template: SYNTH.id, description: 'my own words' } }
    mounted(own, FORM, { styleFirst: SYNTH.id })
    expect(describeBox().value).toBe('my own words')
    app!.unmount()
    host.remove()
    const { kept } = mounted(own, FORM, { styleFirst: POLKA.id })
    expect(kept.value?.fields).toMatchObject({ template: POLKA.id, description: 'Oompah' })
  })
})
