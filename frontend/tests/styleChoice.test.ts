/** The style as a card in the brief and as a wall of covers (2.5.2). */
import { createApp, nextTick } from 'vue'
import { afterEach, describe, expect, it, vi } from 'vitest'

import { STYLE_CARD_TYPE, styleCardWidget, useStyles } from '../src/extension/styleCard'
import type { ComfyNode, ComfyWidget } from '../src/shared/comfy'
import { coverStyle, factsOf, hearUrl, nameOf, shortName, wall, type StyleInfo } from '../src/shared/styleChoice'
import StyleWall from '../src/shared/StyleWall.vue'

const BEBOP: StyleInfo = { id: 'jazz/bebop-instrumental', name: 'Bebop (instrumental)', group: 'Jazz', genre: 'bebop', vocals: 'instrumental', tempo: 'Very fast (175-200 BPM)' }
const CROONER: StyleInfo = { id: 'jazz/vocal-jazz-crooner-vocal', name: 'Vocal jazz crooner', group: 'Jazz', genre: 'vocal jazz', vocals: 'sung', tempo: 'Slow (40-70 BPM)' }
const MINE: StyleInfo = { id: 'user/my-style', name: 'My style', group: 'My templates' }
const STYLES = [BEBOP, CROONER, MINE]

afterEach(() => {
  document.body.innerHTML = ''
})

describe('a style', () => {
  it('has a cover, a link to its song and one line of facts', () => {
    expect(hearUrl(BEBOP.id)).toMatch(/#style=jazz\/bebop-instrumental$/)
    expect(hearUrl(MINE.id)).toBe(hearUrl()) // no song of one's own style there: the page with all of them
    expect(coverStyle(BEBOP.id, '/covers')?.backgroundImage).toBe('url("/covers")')
    expect(coverStyle('african/afrobeat-classic-instrumental', '/c')?.backgroundPosition).toBe('0.0000% 0.0000%')
    expect(coverStyle(MINE.id, '/covers')).toBeNull()
    expect([shortName(BEBOP), factsOf(BEBOP)]).toEqual(['Bebop', 'Jazz · instrumental · 175-200 BPM'])
    expect(nameOf('pop/singer-songwriter-acoustic-vocal')).toBe('Singer songwriter acoustic')
  })
  it('is spelled as people write it, and found either way', () => {
    const kpop: StyleInfo = { id: 'asian/kpop-vocal', name: 'Kpop', group: 'Asian' }
    expect(shortName(kpop)).toBe('K-pop')
    expect([wall([kpop], 'kpop').length, wall([kpop], 'k-pop').length]).toEqual([1, 1])
    expect(shortName({ ...MINE, name: 'my uk mix' })).toBe('my uk mix') // one's own names stay as written
  })
  it('is found by its words, sung or not', () => {
    expect(wall(STYLES, 'jazz 40')).toEqual([['Jazz', [CROONER]]])
    expect(wall(STYLES, '', 'instrumental')).toEqual([['Jazz', [BEBOP]]])
    expect(wall(STYLES).map(([family]) => family)).toEqual(['Jazz', 'My templates'])
  })
})

function briefNode(): { node: ComfyNode; widget: ComfyWidget } {
  const node = {
    id: 1,
    addDOMWidget(name: string, type: string, element: HTMLElement, options: { getValue: () => unknown; setValue: (v: unknown) => void }) {
      return Object.defineProperty({ name, type, element, options: {} }, 'value', { get: options.getValue, set: options.setValue })
    }
  } as unknown as ComfyNode
  const input = ['COMBO', { default: 'none', options: ['none', ...STYLES.map((s) => s.id)] }] as [string, Record<string, unknown>]
  return { node, widget: styleCardWidget(node, 'template', input, {} as never).widget }
}

describe('the card in the brief', () => {
  useStyles({ fetchApi: async () => new Response(JSON.stringify({ templates: STYLES })) })
  const text = (widget: ComfyWidget, part: string): string => widget.element?.querySelector(`.${part}`)?.textContent ?? ''

  it('asks for a style, then shows it', async () => {
    const { widget } = briefNode()
    expect([widget.type, widget.value, text(widget, 'name')]).toEqual([STYLE_CARD_TYPE, 'none', 'Choose a style'])
    expect(widget.options.values).toContain(BEBOP.id) // still a list to everything that reads its choices
    widget.value = BEBOP.id
    await vi.waitFor(() => expect(text(widget, 'facts')).toBe('Jazz · instrumental · 175-200 BPM'))
    expect([widget.value, text(widget, 'name'), text(widget, 'choose')]).toEqual([BEBOP.id, 'Bebop', 'Change style'])
    // a sample here, and the way to the songs of all styles
    expect([text(widget, 'listen'), widget.element?.querySelector('a')?.href]).toEqual(['▶ Listen', hearUrl()])
    widget.value = MINE.id // one's own style has no song
    expect((widget.element?.querySelector('.listen') as HTMLElement).hidden).toBe(true)
  })
  it('takes a style from the wall and tells the brief', async () => {
    const { widget } = briefNode()
    const told = vi.fn()
    widget.callback = told
    ;(widget.element?.querySelector('.choose') as HTMLButtonElement).click()
    await vi.waitFor(() => expect(document.querySelectorAll('.plenio-styles .tile')).toHaveLength(3))
    ;(document.querySelectorAll('.plenio-styles .take')[1] as HTMLButtonElement).click()
    expect(told).toHaveBeenCalledWith(CROONER.id)
    expect(widget.value).toBe(CROONER.id)
    expect(document.querySelector('.plenio-styles')).toBeNull()
  })
  it('says that a saved style is not here', () => {
    const { widget } = briefNode()
    widget.value = 'user/gone'
    expect(text(widget, 'facts')).toContain('not installed')
  })
})

describe('the wall', () => {
  it('closes with Escape, after the search is empty', async () => {
    const close = vi.fn()
    const host = document.body.appendChild(document.createElement('div'))
    const app = createApp(StyleWall, { styles: STYLES, chosen: BEBOP.id, sheet: '/c', onClose: close })
    app.mount(host)
    const search = host.querySelector('input') as HTMLInputElement
    search.value = 'zzz'
    search.dispatchEvent(new Event('input'))
    await nextTick()
    expect(host.querySelector('.empty')?.textContent).toContain('No style fits')
    const escape = (): boolean => search.dispatchEvent(new KeyboardEvent('keydown', { key: 'Escape', bubbles: true }))
    escape()
    expect(close).not.toHaveBeenCalled()
    escape()
    expect(close).toHaveBeenCalled()
    app.unmount()
  })
})
