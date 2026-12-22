/**
 * The style of a song: the choice that shapes it more than any other, so it is shown as one - its cover, its name,
 * and a link to hear it (the demo page has a song of every style). Shared by ComfyUI's page, the player and the party
 * guests' page.
 */
import { COVER_COLUMNS, COVER_ORDER, COVER_ROWS } from './styleCovers.generated'

/** The demo page: every style with a song made from it. */
export const DEMO_PAGE = 'https://jplenio.github.io/Plenio-Music-Production-System/'
export const STYLE_COUNT = COVER_ORDER.length

export interface StyleInfo {
  id: string
  name: string
  group: string
  genre?: string
  /** ``sung``, ``sparse vocals`` or ``instrumental``. */
  vocals?: string
  tempo?: string
}

const at = new Map(COVER_ORDER.map((id, i) => [id, i]))

/** Whether the style is one of Plenio's own, with a cover and a song on the demo page (not a template of one's own). */
export const hasDemo = (id: string): boolean => at.has(id)

/** The demo page with this style tuned in; without one, the page with all of them. */
export const hearUrl = (id?: string): string => (id && hasDemo(id) ? `${DEMO_PAGE}#style=${id}` : `${DEMO_PAGE}#pmps-251`)

/** The style's cover as a part of the sheet (``null``: a style of one's own has none). */
export function coverStyle(id: string, sheet: string): Record<string, string> | null {
  const i = at.get(id)
  if (i === undefined) return null
  const share = (n: number, of: number): string => `${((n / (of - 1)) * 100).toFixed(4)}%`
  return {
    backgroundImage: `url("${sheet}")`,
    backgroundSize: `${COVER_COLUMNS * 100}% ${COVER_ROWS * 100}%`,
    backgroundPosition: `${share(i % COVER_COLUMNS, COVER_COLUMNS)} ${share(Math.floor(i / COVER_COLUMNS), COVER_ROWS)}`
  }
}

/** ``pop/singer-songwriter-acoustic-vocal`` in words, until the server's name is here. */
export function nameOf(id: string): string {
  const words = (id.split('/').pop() ?? id).replace(/-(vocal|instrumental)$/, '').replace(/-/g, ' ')
  return words.charAt(0).toUpperCase() + words.slice(1)
}

/** Words the server's names carry over from their ids, as they are written (the API's names stay as they are). */
const SPELLING: Record<string, string> = {
  children: "Children's", dnb: 'DnB', ebm: 'EBM', german: 'German', idm: 'IDM', jamaican: 'Jamaican', jrpg: 'JRPG', kpop: 'K-pop', norteno: 'Norteño', rnb: 'R&B', uk: 'UK'
}
const spelled = (name: string): string => name.replace(/[A-Za-z]+/g, (word) => SPELLING[word.toLowerCase()] ?? word)

/** The name as it is shown: spelled right, without *(instrumental)* - whether it is sung stands beside it. */
export function shortName(style: StyleInfo): string {
  const name = style.name.replace(/\s*\(instrumental\)\s*$/i, '')
  return hasDemo(style.id) ? spelled(name) : name
}

export const isInstrumental = (style: StyleInfo): boolean => style.vocals === 'instrumental' || (!style.vocals && /-instrumental$/.test(style.id))

/** ``Laid-back (70-100 BPM)`` as ``70-100 BPM``. */
const pace = (tempo?: string): string => /\(([^)]*BPM)\)/.exec(tempo ?? '')?.[1] ?? tempo ?? ''

/** One line about a style: its family, how it is sung, how fast. */
export function factsOf(style: StyleInfo): string {
  const sung = isInstrumental(style) ? 'instrumental' : style.vocals === 'sparse vocals' ? 'sparse vocals' : 'sung'
  return [style.group, sung, pace(style.tempo)].filter(Boolean).join(' · ')
}

export type Sung = 'all' | 'sung' | 'instrumental'

/** The styles that fit the search and the filter, by family in the order given. */
export function wall(styles: readonly StyleInfo[], query = '', sung: Sung = 'all'): [string, StyleInfo[]][] {
  const words = query.toLowerCase().split(/\s+/).filter(Boolean)
  const out = new Map<string, StyleInfo[]>()
  for (const style of styles) {
    if (sung !== 'all' && (sung === 'instrumental') !== isInstrumental(style)) continue
    const text = [style.name, shortName(style), style.group, style.genre, style.tempo].join(' ').toLowerCase()
    if (!words.every((word) => text.includes(word))) continue
    const list = out.get(style.group)
    if (list) list.push(style)
    else out.set(style.group, [style])
  }
  return [...out]
}
