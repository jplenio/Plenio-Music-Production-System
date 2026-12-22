/**
 * The style in the Song Brief and the Cover Brief, as a card: its cover, its name in large type, *Choose a style* and
 * *Listen* (since 2.5.2). It was a row among twenty, ``template: pop/singer-songwriter-acoustic-vocal``, although it
 * shapes the song more than every other field. The value is the ``template`` input's as before: a saved workflow, the
 * Song API and a link into the input work as they did.
 */
import type { Fetcher } from '../api/client'
import type { ComfyNode, InputSpec, WidgetConstructor } from '../shared/comfy'
import { coverStyle, factsOf, hasDemo, hearUrl, nameOf, shortName, STYLE_COUNT, type StyleInfo } from '../shared/styleChoice'
import { FAILED_HINT, SAMPLE_HINT, samplePlayed, sampleState, stopSample, toggleSample, watchSample } from '../shared/styleSample'

export const STYLE_CARD_TYPE = 'PLENIO_STYLE'
export const STYLE_CARD_HEIGHT = 132

let fetcher: Fetcher | null = null
let known: Promise<Map<string, StyleInfo>> | null = null

/** Where the styles and their covers come from (called once by the extension). */
export function useStyles(api: Fetcher): void {
  fetcher = api
  known = null
}

/** The sheet of covers, at ComfyUI's address. */
export const sheetUrl = (): string => {
  const path = '/plenio/styles/covers'
  const api = fetcher as (Fetcher & { apiURL?: (path: string) => string }) | null
  return api?.apiURL?.(path) ?? path
}

/** Every style by its id (asked once; asked again after a failure, and when the wall opens). */
export function styles(again = false): Promise<Map<string, StyleInfo>> {
  if (!known || again) {
    const asked = (async () => {
      const response = await fetcher?.fetchApi('/plenio/templates')
      if (!response?.ok) throw new Error('the styles could not be read')
      const data = (await response.json()) as { templates?: StyleInfo[] }
      return new Map((data.templates ?? []).map((style) => [style.id, style]))
    })()
    asked.catch(() => {
      if (known === asked) known = null
    })
    known = asked
  }
  return known
}

export const styleCardWidget: WidgetConstructor = (node: ComfyNode, inputName: string, inputData: InputSpec) => {
  const config = (inputData?.[1] ?? {}) as { default?: unknown; options?: unknown }
  const options = Array.isArray(config.options) ? config.options.map(String) : []
  let value = String(config.default ?? 'none') || 'none'
  let info: StyleInfo | null = null

  const element = document.createElement('div')
  element.className = 'plenio-style-card'
  element.innerHTML =
    '<button type="button" class="art" tabindex="-1" aria-hidden="true"></button><div class="text"><span class="top"><span class="kicker"></span><a class="hear" target="_blank" rel="noopener"></a></span>' +
    '<b class="name"></b><span class="facts"></span><span class="actions"><button type="button" class="choose"></button>' +
    '<button type="button" class="listen"></button></span></div>'
  const part = <T extends HTMLElement>(name: string): T => element.querySelector(`.${name}`) as T
  const art = part<HTMLButtonElement>('art')
  const choose = part<HTMLButtonElement>('choose')
  const listen = part<HTMLButtonElement>('listen')
  const hear = part<HTMLAnchorElement>('hear')
  hear.textContent = `All ${STYLE_COUNT} songs ↗`
  hear.title = 'Opens Plenio’s demo page on GitHub: a whole song made from every style'
  hear.href = hearUrl()

  /** *Listen*, *Stop* - or the way to the demo page, where the sample does not come. */
  function sound(): void {
    const state = sampleState(value)
    listen.hidden = !hasDemo(value)
    listen.className = `listen ${state}`
    listen.textContent = { idle: '▶ Listen', loading: '▶ …', playing: '■ Stop', failed: '▶ Demo page ↗' }[state]
    listen.title = state === 'failed' ? FAILED_HINT : SAMPLE_HINT
    listen.style.setProperty('--played', `${(samplePlayed() * 100).toFixed(1)}%`)
  }

  function render(): void {
    const none = value === 'none'
    const gone = !none && options.length > 0 && !options.includes(value)
    const style: StyleInfo = info?.id === value ? info : { id: value, name: nameOf(value), group: '' }
    element.classList.toggle('none', none)
    art.removeAttribute('style')
    Object.assign(art.style, coverStyle(value, sheetUrl()) ?? {})
    art.textContent = none ? '?' : hasDemo(value) ? '' : '♪'
    part('kicker').textContent = none ? 'Start here' : 'Style'
    part('name').textContent = none ? 'Choose a style' : shortName(style)
    part('facts').textContent = none
      ? 'It decides how your song sounds.'
      : gone
        ? 'This style is not installed here. Choose another one.'
        : factsOf(style)
    part('name').title = none ? '' : `${style.name}\n${value}`
    choose.textContent = none ? `Choose from ${STYLE_COUNT} styles` : 'Change style'
    sound()
  }

  /** The style's own name and facts, once the server has told them. */
  function look(): void {
    const asked = value
    if (asked === 'none' || info?.id === asked) return
    void styles()
      .then((all) => {
        if (value !== asked) return
        info = all.get(asked) ?? null
        render()
      })
      .catch(() => undefined)
  }

  function set(next: unknown): void {
    if (sampleState(value) === 'playing' && value !== next) stopSample()
    value = String(next ?? 'none') || 'none'
    render()
    look()
  }

  async function open(): Promise<void> {
    const { openStyleWall } = await import('./openStyleWall')
    const all = await styles(true).catch(() => new Map<string, StyleInfo>())
    // what the server would take: a style saved since the page was loaded comes with the next refresh
    const offered = [...all.values()].filter((style) => !options.length || options.includes(style.id))
    openStyleWall({ styles: offered, chosen: value, sheet: sheetUrl() }, (id) => {
      set(id)
      widget.callback?.(value)
      node.setDirtyCanvas?.(true, true)
    })
  }
  for (const button of [art, choose]) {
    button.addEventListener('click', (event) => {
      event.stopPropagation()
      void open()
    })
  }
  hear.addEventListener('click', (event) => event.stopPropagation())
  listen.addEventListener('click', (event) => {
    event.stopPropagation()
    if (sampleState(value) === 'failed') window.open(hearUrl(value), '_blank', 'noopener')
    else void toggleSample(value)
  })
  const unwatch = watchSample(sound)
  const removed = node.onRemoved
  node.onRemoved = function (this: ComfyNode) {
    unwatch()
    if (sampleState(value) === 'playing') stopSample()
    removed?.call(this)
  }

  const widget = node.addDOMWidget(inputName, STYLE_CARD_TYPE, element, {
    getValue: () => value,
    setValue: set,
    getMinHeight: () => STYLE_CARD_HEIGHT,
    getMaxHeight: () => STYLE_CARD_HEIGHT
  })
  // the same list a combo has: what reads a widget's choices finds them
  widget.options = Object.assign(widget.options ?? {}, { values: options })
  render()
  look()
  return { widget }
}
