/**
 * *HQ Mastering & Cover Art* (owner's request 2026-10-23): two switches at the start of a template, drawn as
 * cards with an icon so that one sees at once what is on - in the graph and in App mode.
 *
 * - **HQ mastering** is the node's value (the ``PLENIO_FINISH_SWITCH`` input, a boolean): on, UniverSR runs
 *   in Plenio · Master.
 * - **Cover Art** has no value of its own: it switches the template's cover nodes (marked with the property
 *   ``plenio_switch: "cover"``) between running and bypassed, so a graph with the cover off loads no image
 *   model. What it shows is read from those nodes, so a cover bypassed by hand (Ctrl+B) shows as off too.
 *   Its image model is an optional download: where it is not installed the card is locked, the nodes are bypassed, and
 *   a click leads to Plenio Setup (``useCoverModel``).
 */
import type { ComfyNode, InputSpec, WidgetConstructor } from '../shared/comfy'

export const FINISH_SWITCH_TYPE = 'PLENIO_FINISH_SWITCH'
export const SWITCH_PROPERTY = 'plenio_switch'
/** Two cards and the frontend's margins (10 px above and below a DOM widget). */
export const FINISH_SWITCH_HEIGHT = 148
const ALWAYS = 0
const BYPASS = 4

interface GraphLike {
  nodes?: ComfyNode[]
  _nodes?: ComfyNode[]
  setDirtyCanvas?(fg: boolean, bg: boolean): void
}

interface NodeWithGraph extends ComfyNode {
  graph?: GraphLike | null
  mode?: number
}

export interface Card {
  id: 'hq' | 'cover'
  name: string
  on: string
  off: string
  /** What the card says while its model is not installed. */
  locked?: string
  icon: string
}

export const CARDS: Card[] = [
  {
    id: 'hq',
    name: 'HQ Mastering',
    on: 'UniverSR regenerates the highs: less AI shimmer · about 2× the time',
    off: 'Faster, without UniverSR · switch on for the best sound',
    // sparkles
    icon: '<svg viewBox="0 0 24 24" aria-hidden="true"><path d="M12 2.5l1.9 5.1 5.1 1.9-5.1 1.9L12 16.5l-1.9-5.1L5 9.5l5.1-1.9z"/><path d="M19 14.5l.9 2.4 2.4.9-2.4.9-.9 2.4-.9-2.4-2.4-.9 2.4-.9zM5 15.5l.7 1.8 1.8.7-1.8.7L5 20.5l-.7-1.8-1.8-.7 1.8-.7z"/></svg>'
  },
  {
    id: 'cover',
    name: 'Cover Art',
    on: 'Paints the cover from the artwork prompt · embedded in the files',
    off: 'No cover · no image model needed',
    locked: 'Its image model is not installed (optional) · click for Plenio Setup',
    // a picture: frame, sun and hills
    icon: '<svg viewBox="0 0 24 24" aria-hidden="true"><rect x="3" y="4" width="18" height="16" rx="2.5" fill="none" stroke="currentColor" stroke-width="2"/><circle cx="9" cy="9.5" r="1.8"/><path d="M4.5 18l5-5.5 3.5 3.5 2.5-2.5 4 4.5z"/></svg>'
  }
]

function nodesOf(graph: GraphLike | null | undefined): NodeWithGraph[] {
  return (graph?.nodes ?? graph?._nodes ?? []) as NodeWithGraph[]
}

/** The template's cover nodes (Cover Art, its seed, its preview). */
export function coverNodes(graph: GraphLike | null | undefined): NodeWithGraph[] {
  return nodesOf(graph).filter((n) => n.properties?.[SWITCH_PROPERTY] === 'cover')
}

/** Whether the cover is painted: any of its nodes runs. ``null``: the graph has no cover nodes. */
export function coverOn(graph: GraphLike | null | undefined): boolean | null {
  const nodes = coverNodes(graph)
  return nodes.length ? nodes.some((n) => (n.mode ?? ALWAYS) === ALWAYS) : null
}

/** Switch the cover on (its nodes run) or off (bypassed). */
export function setCover(graph: GraphLike | null | undefined, on: boolean): void {
  for (const node of coverNodes(graph)) node.mode = on ? ALWAYS : BYPASS
  graph?.setDirtyCanvas?.(true, true)
}

/** The cover's image model on this computer. */
export interface CoverModel {
  /** Whether a file these nodes load is not installed (``null``: not known). */
  lacks(nodes: ComfyNode[]): boolean | null
  /** Read again what is installed. */
  refresh(): Promise<void>
  /** Open Plenio Setup at the image model. */
  open(): void
}

let coverModel: CoverModel | null = null
/** Cover nodes ``holdCover`` bypassed: they run again once the files are there - not those the user switched off. */
const held = new WeakSet<object>()

export function useCoverModel(model: CoverModel | null): void {
  coverModel = model
}

/** Whether the cover cannot be switched on here: its image model is not installed. */
export function coverLocked(graph: GraphLike | null | undefined): boolean {
  const nodes = coverNodes(graph)
  return nodes.length > 0 && coverModel?.lacks(nodes) === true
}

/** The cover follows what is installed: bypassed while its image model is not, on again when it has arrived. */
export function holdCover(graph: GraphLike | null | undefined): void {
  const nodes = coverNodes(graph)
  const lacks = nodes.length ? (coverModel?.lacks(nodes) ?? null) : null
  let changed = false
  for (const node of lacks === null ? [] : nodes) {
    if (lacks && (node.mode ?? ALWAYS) === ALWAYS) {
      node.mode = BYPASS
      held.add(node)
      changed = true
    } else if (!lacks && held.delete(node) && node.mode === BYPASS) {
      node.mode = ALWAYS
      changed = true
    }
  }
  if (changed) graph?.setDirtyCanvas?.(true, true)
  refreshFinishSwitches()
}

/** A click on the locked card: the files may have arrived by now; if not, Plenio Setup has them. */
async function askForCover(graph: GraphLike | null | undefined): Promise<void> {
  await coverModel?.refresh()
  if (coverLocked(graph)) coverModel?.open()
  else setCover(graph, true)
  holdCover(graph)
}

export function asBoolean(value: unknown): boolean {
  return value === true || (typeof value === 'string' && ['true', '1', 'on'].includes(value.trim().toLowerCase()))
}

const cards = new Set<() => void>()

/** Read the cards again (a workflow loaded, a node bypassed by hand). */
export function refreshFinishSwitches(): void {
  for (const render of cards) render()
}

export const finishSwitchWidget: WidgetConstructor = (node: ComfyNode, inputName: string, inputData: InputSpec) => {
  let value = asBoolean(inputData?.[1]?.default)
  const host = node as NodeWithGraph
  const element = document.createElement('div')
  element.className = 'plenio-switches'
  const buttons = new Map<Card['id'], HTMLButtonElement>()
  for (const card of CARDS) {
    const button = document.createElement('button')
    button.type = 'button'
    button.className = 'plenio-switch'
    button.dataset.switch = card.id
    button.innerHTML = `<span class="icon">${card.icon}</span><span class="text"><span class="name"></span><span class="what"></span></span><span class="pill"></span>`
    button.addEventListener('click', (event) => {
      event.stopPropagation()
      if (card.id === 'hq') {
        value = !value
        widget.value = value
        widget.callback?.(value)
      } else if (coverLocked(host.graph)) void askForCover(host.graph)
      else setCover(host.graph, !coverOn(host.graph))
      render()
    })
    buttons.set(card.id, button)
    element.append(button)
  }

  function paint(card: Card, on: boolean | null, locked = false): void {
    const button = buttons.get(card.id)
    if (!button) return
    const what = (locked && card.locked) || (on ? card.on : card.off)
    button.hidden = on === null
    button.classList.toggle('on', !!on)
    button.classList.toggle('locked', locked)
    button.setAttribute('aria-pressed', String(!!on))
    // the whole description too: a narrow panel shows two lines of it
    button.title = `${card.name}: ${on ? 'on' : 'off'} - ${what}${locked ? '' : ` - click to switch it ${on ? 'off' : 'on'}`}`
    ;(button.querySelector('.name') as HTMLElement).textContent = card.name
    ;(button.querySelector('.what') as HTMLElement).textContent = what
    ;(button.querySelector('.pill') as HTMLElement).textContent = on ? 'ON' : 'OFF'
  }

  function render(): void {
    paint(CARDS[0], value)
    paint(CARDS[1], coverOn(host.graph), coverLocked(host.graph))
  }

  const widget = node.addDOMWidget(inputName, FINISH_SWITCH_TYPE, element, {
    getValue: () => value,
    setValue: (next: unknown) => {
      value = asBoolean(next)
      render()
    },
    getMinHeight: () => FINISH_SWITCH_HEIGHT,
    getMaxHeight: () => FINISH_SWITCH_HEIGHT
  })
  cards.add(render)
  // a cover bypassed by hand (Ctrl+B) shows at the next frame
  let shown = coverOn(host.graph)
  const draw = node.onDrawForeground
  node.onDrawForeground = function (this: ComfyNode, ctx: CanvasRenderingContext2D) {
    draw?.call(this, ctx)
    const now = coverOn(host.graph)
    if (now !== shown) {
      shown = now
      holdCover(host.graph) // one switched on by hand without its image model goes off again
    }
  }
  const removed = node.onRemoved
  node.onRemoved = function (this: ComfyNode) {
    cards.delete(render)
    removed?.call(this)
  }
  render()
  return { widget }
}
