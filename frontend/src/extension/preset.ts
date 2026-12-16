/**
 * The templates' *Performance Preset* field (PD 7.1; 2.5): choosing one of the performance presets sets the template's
 * quality settings in the page - visible widget changes, one undo step - from ``/plenio/presets?template=<API id>``
 * (``core/presets.py: template_changes``), which names per field the node and its input, or the switch. The node's
 * title names the preset and says *(modified)* once a setting differs from it.
 */
import makePresets from '../../../resources/presets/make.json'
import type { Fetcher } from '../api/client'
import type { ComfyNode } from '../shared/comfy'

export const PRESET_NODE = 'PlenioPreset'
export const NONE = 'none'
export const PRESET_TITLE = 'Performance Preset'

/** Every preset's name by its id - the performance presets and 2.0's six a saved workflow may name. */
export const PRESET_NAMES: Record<string, string> = Object.fromEntries(
  [...makePresets.presets, ...makePresets.legacy].map((preset) => [preset.id, preset.name])
)

export interface PresetChange {
  field: string
  node?: number
  input?: string
  switch?: string
  value: unknown
}

export interface GraphLike {
  getNodeById?(id: number): ComfyNode | null | undefined
  nodes?: ComfyNode[]
}

/** Set the changes on the graph: widgets by node and input, switches through ``setSwitch``. Returns the fields that
 * changed (a node or widget the open workflow no longer has is left out, as a switch ``setSwitch`` says no to). */
export function applyChanges(
  graph: GraphLike,
  changes: PresetChange[],
  setSwitch: (name: string, on: boolean) => boolean | void
): string[] {
  const changed: string[] = []
  for (const change of changes) {
    if (change.switch) {
      if (setSwitch(change.switch, Boolean(change.value)) !== false) changed.push(change.field)
      continue
    }
    if (change.node === undefined || !change.input) continue
    const node = graph.getNodeById?.(change.node) ?? graph.nodes?.find((n) => n.id === change.node)
    const widget = node?.widgets?.find((w) => w.name === change.input)
    if (!widget) continue
    if (widget.value === change.value) continue
    widget.value = change.value
    ;(widget as { callback?: (value: unknown) => void }).callback?.(change.value)
    changed.push(change.field)
  }
  return changed
}

/** Whether the page differs from what the changes set: a widget with another value (a switch's state is read by
 * ``switchOn``; without it, switches count as set). A node or widget the workflow no longer has does not count. */
export function presetModified(graph: GraphLike, changes: PresetChange[], switchOn?: (name: string) => boolean | undefined): boolean {
  for (const change of changes) {
    if (change.switch) {
      const on = switchOn?.(change.switch)
      if (on !== undefined && on !== Boolean(change.value)) return true
      continue
    }
    if (change.node === undefined || !change.input) continue
    const node = graph.getNodeById?.(change.node) ?? graph.nodes?.find((n) => n.id === change.node)
    const widget = node?.widgets?.find((w) => w.name === change.input)
    if (widget && widget.value !== change.value) return true
  }
  return false
}

/** The title shown: ``Performance Preset · Standard``, ``… · Standard (modified)``; for *none* the node's own. A node
 * titled by its maker keeps that title, the preset after it; a 2.0 template's *Preset* reads as the new name. */
export function presetTitle(base: string, preset: string, modified: boolean): string {
  const own = !base || base === 'Preset' ? PRESET_TITLE : base
  if (!preset || preset === NONE) return own
  return `${own} · ${PRESET_NAMES[preset] ?? preset}${modified ? ' (modified)' : ''}`
}

const known = new Map<string, Record<string, PresetChange[]>>()

/** The changes of ``template`` if read already (``undefined`` until ``changesFor`` answered): for drawing. */
export function changesKnown(template: string): Record<string, PresetChange[]> | undefined {
  return known.get(template)
}

const cache = new Map<string, Promise<Record<string, PresetChange[]>>>()

/** What each preset changes in the template of API id ``template`` (read once per page). */
export function changesFor(fetcher: Fetcher, template: string): Promise<Record<string, PresetChange[]>> {
  let found = cache.get(template)
  if (!found) {
    found = fetcher
      .fetchApi(`/plenio/presets?template=${encodeURIComponent(template)}`)
      .then(async (response) => (response.ok ? ((await response.json()).changes ?? {}) : {}))
      .then((changes: Record<string, PresetChange[]>) => {
        known.set(template, changes)
        return changes
      })
    cache.set(template, found)
    found.catch(() => cache.delete(template))
  }
  return found
}
