/**
 * The small part of the ComfyUI frontend API that Plenio uses (R11: documented
 * extension hooks, widgets and node callbacks only). The official type package
 * is not usable (published empty), so the shapes are declared here.
 */

export interface ComfyWidget {
  name: string
  type: string
  value: unknown
  options: Record<string, unknown>
  serialize?: boolean
  element?: HTMLElement
  callback?: (value: unknown) => void
  computeSize?: (width: number) => [number, number]
}

export interface DOMWidgetOptions {
  getValue?: () => unknown
  setValue?: (value: unknown) => void
  serialize?: boolean
  hideOnZoom?: boolean
  getMinHeight?: () => number
  getMaxHeight?: () => number
}

export interface ComfyNode {
  id: number | string
  type: string
  title: string
  comfyClass?: string
  /** 0 always, 2 never (muted), 4 bypassed. */
  mode?: number
  widgets?: ComfyWidget[]
  properties: Record<string, unknown>
  /** ``[width, height]`` of the node body. */
  size?: [number, number]
  setSize?(size: [number, number]): void
  /** The minimum size of the node for its widgets (LiteGraph; the argument is an optional output array). */
  computeSize?(out?: [number, number]): [number, number]
  addDOMWidget(name: string, type: string, element: HTMLElement, options?: DOMWidgetOptions): ComfyWidget
  setDirtyCanvas?(foreground: boolean, background?: boolean): void
  onExecuted?: (output: Record<string, unknown>) => void
  onConfigure?: (info: Record<string, unknown>) => void
  configure?: (info: Record<string, unknown>) => unknown
  /** The input slots (a linked slot has a ``link`` id). */
  inputs?: { name: string; link?: number | null }[]
  /** The node linked to input ``slot`` (LiteGraph). */
  getInputNode?(slot: number): ComfyNode | null | undefined
  flags?: { collapsed?: boolean }
  /**
   * The badge row above the title bar (frontend): an entry that is not an ``LGraphBadge`` is called on
   * every draw and returns an object with ``height``, ``getWidth(ctx)`` and ``draw(ctx, x, y)``.
   */
  badges?: unknown[]
  onDrawForeground?: (ctx: CanvasRenderingContext2D) => void
  /** Called when the node leaves its graph (deleted, or another workflow loaded). */
  onRemoved?: () => void
}

export interface ComfyNodeType {
  prototype: ComfyNode
  comfyClass?: string
}

export interface ComfyNodeDef {
  name: string
  display_name?: string
  category?: string
  input?: Record<string, Record<string, unknown>>
}

export type InputSpec = [string, Record<string, unknown>?]

export type WidgetConstructor = (
  node: ComfyNode,
  inputName: string,
  inputData: InputSpec,
  app: ComfyApp
) => { widget: ComfyWidget; minWidth?: number; minHeight?: number }

export interface ComfyExtension {
  name: string
  /** Badges on ComfyUI's About page (Settings › About): a label, its link, a PrimeIcons class. */
  aboutPageBadges?: { label: string; url: string; icon: string }[]
  getCustomWidgets?: (app: ComfyApp) => Record<string, WidgetConstructor>
  beforeRegisterNodeDef?: (nodeType: ComfyNodeType, nodeData: ComfyNodeDef, app: ComfyApp) => void | Promise<void>
  nodeCreated?: (node: ComfyNode, app: ComfyApp) => void
  setup?: (app: ComfyApp) => void | Promise<void>
  /** Before a workflow is configured: its JSON, which the extension may change in place. */
  beforeConfigureGraph?: (graphData: unknown) => void | Promise<void>
  /** After a workflow was loaded (nodes, links and widget values are in place). */
  afterConfigureGraph?: () => void | Promise<void>
  /** R: the node definitions were read again; before the blocks' promoted fields copy their inner fields. */
  refreshComboInNodes?: (defs: unknown, app: ComfyApp) => void | Promise<void>
  /** Commands of the extension (the command palette, keybindings and ``menuCommands``). */
  commands?: { id: string; label: string; icon?: string; function: () => void | Promise<void> }[]
  /** Menu entries: the commands under a path of the top menu (``['Workflow']``). */
  menuCommands?: { path: string[]; commands: string[] }[]
  /** Settings of the extension (ComfyUI's settings dialog). */
  settings?: { id: string; name: string; type: 'boolean'; defaultValue: boolean; category?: string[]; tooltip?: string }[]
  /** Buttons in the action bar beside Run (frontend 1.2x+; an older frontend leaves them out). */
  actionBarButtons?: { icon: string; label?: string; tooltip?: string; onClick: () => void }[]
}

export interface SidebarTab {
  id: string
  icon: string
  title: string
  tooltip?: string
  type: 'custom'
  /** A small mark on the tab's icon (a dot: something needs the user); ``null``: none. */
  iconBadge?: () => string | null
  render(element: HTMLElement): void
  destroy?(): void
}

export interface ComfyApp {
  registerExtension(extension: ComfyExtension): void
  graph?: unknown
  /** Loads a workflow; ``workflow``: the open tab's workflow object to load it into (else a new tab opens). */
  loadGraphData?(graph: unknown, clean?: boolean, restoreView?: boolean, workflow?: unknown): Promise<void>
  canvas?: { ds?: { scale?: number } }
  /** Queue the open workflow (``number``: 0 at the end of the queue, -1 at its front). */
  queuePrompt?(number: number, batchCount?: number): Promise<unknown>
  /** The frontend's services (1.2x+): the toast, and the dialog's prompt (asks for a text; ``null``: cancelled). */
  extensionManager?: {
    toast?: { add(message: { severity: string; summary: string; detail?: string; life?: number }): void }
    /** The workflow store (1.2x+): the open tab's workflow. */
    workflow?: { activeWorkflow?: unknown }
    /** A tab of the sidebar (1.3+): ``custom`` tabs render into the element they are given. */
    registerSidebarTab?(tab: SidebarTab): void
    /** Runs a command by its id (``Workspace.ToggleSidebarTab.<tab id>`` opens or closes a sidebar tab). */
    command?: { execute(id: string): unknown }
    /** The settings store: a setting's value by its id. */
    setting?: { get(id: string): unknown }
    /** Which sidebar tab is open (``null``: none). */
    sidebarTab?: { activeSidebarTabId?: string | null }
    dialog?: {
      prompt?(options: { title: string; message: string; defaultValue?: string; placeholder?: string }): Promise<
        string | null
      >
    }
  }
}

/** Chain a new callback onto an existing optional node callback. */
export function chain<T extends unknown[]>(
  original: ((...args: T) => void) | undefined,
  added: (...args: T) => void
): (...args: T) => void {
  return function (this: unknown, ...args: T) {
    original?.apply(this, args)
    added.apply(this, args)
  }
}
