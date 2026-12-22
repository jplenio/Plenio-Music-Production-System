/**
 * The style in the Song Brief and the Cover Brief, as a card: its cover, its name in large type, *Choose a style* and
 * *Hear it* (since 2.5.2). It was a row among twenty, ``template: pop/singer-songwriter-acoustic-vocal``, although it
 * shapes the song more than every other field. The value is the ``template`` input's as before: a saved workflow, the
 * Song API and a link into the input work as they did.
 */
import type { Fetcher } from '../api/client'
import type { ComfyNode, InputSpec, WidgetConstructor } from '../shared/comfy'
import { coverStyle, factsOf, hasDemo, hearUrl, nameOf, shortName, STYLE_COUNT, type StyleInfo } from '../shared/styleChoice'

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
    '<button type="button" class="art" tabindex="-1" aria-hidden="true"></button><div class="text"><span class="kicker"></span>' +
    '<b class="name"></b><span class="facts"></span><span class="actions"><button type="button" class="choose"></button>' +
    '<a class="hear" target="_blank" rel="noopener"></a></span></div>'
  const part = <T extends HTMLElement>(name: string): T => element.querySelector(`.${name}`) as T
  const art = part<HTMLButtonElement>('art')
  const choose = part<HTMLButtonElement>('choose')
  const hear = part<HTMLAnchorElement>('hear')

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
      ? 'It decides how your song sounds, more than any other field.'
      : gone
        ? 'This style is not installed here. Choose another one.'
        : factsOf(style)
    part('name').title = none ? '' : `${style.name}\n${value}`
    choose.textContent = none ? `Choose from ${STYLE_COUNT} styles` : 'Change style'
    hear.textContent = none ? 'Hear them all ↗' : hasDemo(value) ? '▶ Hear this style' : 'Hear all styles ↗'
    hear.href = hearUrl(none ? undefined : value)
    hear.title = none || !hasDemo(value) ? 'Opens the demo page: a song in every style' : 'Opens the demo page with a song in this style'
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
