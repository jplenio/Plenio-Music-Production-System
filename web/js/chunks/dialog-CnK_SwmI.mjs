const dialogCss = `/* Song Sheet dialog. Scoped by the .plenio-overlay prefix; ComfyUI CSS variables for theming. */
.plenio-overlay {
  position: fixed;
  inset: 0;
  z-index: 3000;
  background: rgb(0 0 0 / 55%);
  display: flex;
  align-items: center;
  justify-content: center;
  font: 13px/1.45 var(--font-family, sans-serif);
}
.plenio-overlay .plenio-dialog {
  position: relative;
  width: min(1280px, 96vw);
  height: min(900px, 94vh);
  /* a hard guarantee: whatever the stored or dragged size says, the dialog never leaves the window */
  max-width: calc(100vw - 16px);
  max-height: calc(100vh - 16px);
  --plenio-dialog-h: min(900px, 94vh);
  display: flex;
  flex-direction: column;
  background: var(--comfy-menu-bg, #222);
  color: var(--fg-color, #ddd);
  border: 1px solid var(--border-color, #444);
  border-radius: 10px;
  box-shadow: 0 12px 40px rgb(0 0 0 / 50%);
}
/* the corner grip of the resizable window (the inline size comes from the dialog's style) */
.plenio-overlay .resize-handle {
  position: absolute;
  right: 2px;
  bottom: 2px;
  width: 16px;
  height: 16px;
  cursor: nwse-resize;
  border-bottom-right-radius: 8px;
  background:
    linear-gradient(135deg, transparent 0 46%, var(--descrip-text, #888) 46% 54%, transparent 54%) 0 0 / 8px 8px,
    linear-gradient(135deg, transparent 0 46%, var(--descrip-text, #888) 46% 54%, transparent 54%) 4px 4px / 8px 8px;
  touch-action: none;
}
.plenio-overlay .plenio-dialog.maximized {
  border-radius: 6px;
}
/* a draggable split between panes (the score tab's roll, its column split and the side column) */
.plenio-overlay .splitter {
  flex: none;
  background: transparent;
  touch-action: none;
}
.plenio-overlay .splitter.horizontal {
  height: 10px;
  margin: -3px 0;
  cursor: ns-resize;
  border-radius: 5px;
}
.plenio-overlay .splitter.vertical {
  width: 10px;
  margin: 0 -3px;
  cursor: ew-resize;
  border-radius: 5px;
}
.plenio-overlay .splitter:hover,
.plenio-overlay .splitter:focus-visible {
  background: rgb(76 154 255 / 35%);
  outline: none;
}
/* the notation/ABC split overlays the gap between the two rows of the column */
.plenio-overlay .score-views > .splitter.horizontal {
  grid-row: 1;
  align-self: end;
  height: 10px;
  margin-bottom: -9px;
  z-index: 2;
}
.plenio-overlay .score-main > .splitter.vertical {
  grid-column: 1;
  justify-self: end;
  align-self: stretch;
  width: 10px;
  margin-right: -10px;
  z-index: 2;
}
.plenio-overlay header,
.plenio-overlay footer,
.plenio-overlay .doc-head {
  display: flex;
  align-items: center;
  gap: 8px;
}
.plenio-overlay header {
  padding: 12px 16px;
  border-bottom: 1px solid var(--border-color, #444);
}
.plenio-overlay header h2 {
  margin: 0;
  font-size: 16px;
}
.plenio-overlay .status {
  color: var(--descrip-text, #999);
}
.plenio-overlay .status.bad,
.plenio-overlay .error {
  color: #e0685e;
}
.plenio-overlay .spacer {
  flex: 1;
}
.plenio-overlay .body {
  overflow: auto;
  padding: 8px 16px;
  flex: 1;
  min-height: 0;
}
.plenio-overlay .hint {
  margin: 8px 16px 0;
  color: var(--descrip-text, #999);
}
.plenio-overlay .doc {
  margin: 10px 0 14px;
}
.plenio-overlay .doc h3 {
  margin: 0;
  font-size: 13px;
}
.plenio-overlay .badge {
  font-size: 11px;
  padding: 1px 7px;
  border-radius: 9px;
  background: var(--comfy-input-bg, #333);
  color: var(--descrip-text, #aaa);
}
.plenio-overlay .badge[data-state='edited'],
.plenio-overlay .badge[data-state='edited (merged)'] {
  background: #2f5f8a;
  color: #fff;
}
.plenio-overlay .badge[data-state='manual'] {
  background: #7a5a1e;
  color: #fff;
}
.plenio-overlay .badge[data-state='conflict'] {
  background: #8a2f2f;
  color: #fff;
}
.plenio-overlay textarea,
.plenio-overlay pre {
  box-sizing: border-box;
  width: 100%;
  margin-top: 6px;
  padding: 8px;
  border-radius: 6px;
  border: 1px solid var(--border-color, #444);
  background: var(--comfy-input-bg, #1b1b1b);
  color: var(--input-text, #ddd);
  font: inherit;
  resize: vertical;
}
.plenio-overlay pre {
  white-space: pre-wrap;
  max-height: 220px;
  overflow: auto;
}
.plenio-overlay .mono,
.plenio-overlay pre {
  font-family: var(--code-font, ui-monospace, monospace);
  font-size: 12px;
}
.plenio-overlay .conflict {
  margin-top: 6px;
  padding: 8px;
  border-radius: 6px;
  background: rgb(138 47 47 / 25%);
}
.plenio-overlay .findings {
  padding: 4px 16px;
  max-height: 22vh;
  overflow: auto;
  border-top: 1px solid var(--border-color, #444);
}
.plenio-overlay .findings ul {
  margin: 6px 0;
  padding-left: 18px;
}
.plenio-overlay .arrangement {
  margin: 6px 0;
}
.plenio-overlay .arrangement p {
  margin: 4px 0;
}
.plenio-overlay .arrangement[data-status='fallback'] strong {
  color: #d8a31a;
}
.plenio-overlay .arrangement summary {
  cursor: pointer;
}
.plenio-overlay .arrangement .experimental {
  display: inline-block;
  margin: 0 4px;
  padding: 0 6px;
  border: 1px solid #d8a31a;
  border-radius: 8px;
  color: #d8a31a;
  font-size: 0.85em;
  line-height: 1.5;
}
.plenio-overlay .arrangement .idea,
.plenio-overlay .arrangement .kept {
  color: var(--descrip-text, #999);
}
.plenio-overlay li[data-severity='error'] strong {
  color: #e0685e;
}
.plenio-overlay li[data-severity='warning'] strong {
  color: #d8a31a;
}
.plenio-overlay li[data-severity='info'] {
  color: var(--descrip-text, #999);
}
.plenio-overlay .where {
  color: var(--descrip-text, #999);
}
.plenio-overlay .arrangement .where {
  margin: 0 6px;
}
.plenio-overlay footer {
  padding: 10px 16px;
  border-top: 1px solid var(--border-color, #444);
}
.plenio-overlay .facts {
  color: var(--descrip-text, #999);
}
.plenio-overlay button {
  padding: 4px 12px;
  border-radius: 6px;
  border: 1px solid var(--border-color, #555);
  background: var(--comfy-input-bg, #333);
  color: var(--input-text, #ddd);
  cursor: pointer;
}
.plenio-overlay button:disabled {
  opacity: 0.45;
  cursor: default;
}
.plenio-overlay button.primary {
  background: #2f6fb0;
  border-color: #2f6fb0;
  color: #fff;
}
.plenio-overlay button.icon {
  margin-left: auto;
  font-size: 18px;
  line-height: 1;
  padding: 2px 8px;
}
.plenio-overlay .asr {
  margin: 4px 0;
  font-size: 12px;
  color: var(--descrip-text, #aaa);
  display: flex;
  flex-wrap: wrap;
  gap: 8px;
}
.plenio-overlay .asr mark {
  background: rgba(230, 180, 60, 0.3);
  color: inherit;
  border-radius: 3px;
  padding: 0 3px;
  margin-right: 3px;
}
.plenio-overlay .asr .fix {
  margin-right: 6px;
}
.plenio-overlay .diff {
  font-family: var(--plenio-mono, ui-monospace, monospace);
  font-size: 12px;
  line-height: 1.5;
  white-space: normal;
}
.plenio-overlay .diff ins {
  background: rgba(80, 170, 90, 0.3);
  text-decoration: none;
}
.plenio-overlay .diff del {
  background: rgba(200, 70, 70, 0.3);
}
.plenio-overlay .sections table {
  border-collapse: collapse;
  font-size: 12px;
}
.plenio-overlay .sections th,
.plenio-overlay .sections td {
  text-align: left;
  padding: 2px 12px 2px 0;
}

/* --- tabs and layout (Phase 5) --- */
.plenio-overlay .tabs {
  display: flex;
  gap: 4px;
  margin-left: 12px;
  flex: 1;
}
.plenio-overlay .tabs button {
  border-radius: 6px 6px 0 0;
  border-bottom-color: transparent;
}
.plenio-overlay .tabs button.active {
  background: #2f6fb0;
  border-color: #2f6fb0;
  color: #fff;
}
.plenio-overlay button:focus-visible,
.plenio-overlay input:focus-visible,
.plenio-overlay select:focus-visible,
.plenio-overlay textarea:focus-visible,
.plenio-overlay .notation-wrap:focus-visible {
  outline: 2px solid #4c9aff;
  outline-offset: 1px;
}
.plenio-overlay .confirm {
  margin: 8px 16px 0;
  padding: 8px 10px;
  border: 1px solid #c79a3a;
  border-radius: 6px;
  display: flex;
  gap: 8px;
  align-items: center;
}
.plenio-overlay .link {
  border: none;
  background: none;
  padding: 0 2px;
  color: #6fa8dc;
  text-decoration: underline;
  cursor: pointer;
}
/* the lyrics' section tags: the model's own, the others Plenio knows, one's own (with a remove button) */
.plenio-overlay .tag-helpers {
  display: flex;
  flex-wrap: wrap;
  gap: 4px 6px;
  align-items: center;
}
.plenio-overlay .tag-helpers button.more {
  border-style: dashed;
}
.plenio-overlay .tag-helpers .own {
  display: inline-flex;
}
.plenio-overlay .tag-helpers .own button:first-child {
  border-top-right-radius: 0;
  border-bottom-right-radius: 0;
  border-color: #6fa8dc;
}
.plenio-overlay .tag-helpers .own button.drop {
  padding: 4px 7px;
  border-left: none;
  border-top-left-radius: 0;
  border-bottom-left-radius: 0;
  border-color: #6fa8dc;
}
.plenio-overlay .tag-helpers input.new-tag {
  width: 13em;
}
.plenio-overlay .facts.ok {
  color: #6fbf73;
}
.plenio-overlay .facts.bad,
.plenio-overlay .bad {
  color: #e0685e;
}

/* --- score editor --- */
.plenio-overlay .score-tab {
  display: flex;
  flex-direction: column;
  gap: 6px;
}
.plenio-overlay .palette,
.plenio-overlay .view-tools,
.plenio-overlay .transport {
  display: flex;
  flex-wrap: wrap;
  align-items: center;
  gap: 6px 12px;
}
/* the transport between the piano roll and the notation: a bar of its own */
.plenio-overlay .score-tab > .transport {
  padding: 4px 8px;
  border: 1px solid var(--border-color, #444);
  border-radius: 6px;
  background: var(--comfy-input-bg, #2a2a2a);
}
.plenio-overlay .score-tab > .transport > button:first-child {
  min-width: 78px;
  font-weight: 600;
}
.plenio-overlay .palette .group {
  display: flex;
  align-items: center;
  gap: 3px;
  padding-right: 10px;
  border-right: 1px solid var(--border-color, #444);
}
.plenio-overlay .palette .group:last-child {
  border-right: none;
}
.plenio-overlay .palette .whole summary {
  cursor: pointer;
}
.plenio-overlay .whole-tools {
  display: flex;
  flex-wrap: wrap;
  gap: 4px;
  margin-top: 4px;
}
/* a whole track an octave down or up: its name and the two buttons together */
.plenio-overlay .whole-tools .track-octave {
  display: inline-flex;
  align-items: center;
  gap: 3px;
  padding: 0 4px;
  border-left: 1px solid var(--border-color, #444);
}
.plenio-overlay input.chord {
  width: 110px;
}
.plenio-overlay input.tempo {
  width: 60px;
}
.plenio-overlay input,
.plenio-overlay select {
  background: var(--comfy-input-bg, #333);
  color: var(--input-text, #ddd);
  border: 1px solid var(--border-color, #555);
  border-radius: 5px;
  padding: 2px 5px;
}
.plenio-overlay input[type='checkbox'],
.plenio-overlay input[type='range'] {
  padding: 0;
}
.plenio-overlay .score-main {
  display: grid;
  grid-template-columns: var(--plenio-side-w, 230px) minmax(0, 1fr);
  gap: 10px;
  height: max(380px, calc(var(--plenio-dialog-h, min(900px, 94vh)) - 330px));
}
/* every child sits in row 1 - without this the splitter (a definite column, an automatic row) would
   be pushed to a second row and drag the notation and the inspector down with it */
.plenio-overlay .score-main > .side {
  grid-area: 1 / 1;
}
.plenio-overlay .score-main > .splitter.vertical {
  grid-area: 1 / 1;
  justify-self: end;
}
.plenio-overlay .score-main > .score-views {
  grid-area: 1 / 2;
}
.plenio-overlay .score-main > .inspector {
  grid-area: 1 / 3;
}
.plenio-overlay .score-main.with-roll {
  /* the piano roll sits above (its height is draggable): keep roll, notation and text in the dialog */
  height: max(260px, calc(var(--plenio-dialog-h, min(900px, 94vh)) - 620px));
}
.plenio-overlay .score-views {
  display: grid;
  grid-template-rows: minmax(0, 3fr) minmax(0, 2fr);
  gap: 8px;
  min-width: 0;
  min-height: 0;
}
/* the notation/ABC-text split the user drags (a share of the column, from the prefs) */
.plenio-overlay .score-views.split {
  grid-template-rows: minmax(0, var(--plenio-notation-fr, 3fr)) minmax(0, var(--plenio-text-fr, 2fr));
}
.plenio-overlay .score-main[data-text='hidden'] .score-views {
  grid-template-rows: minmax(0, 1fr);
}
.plenio-overlay .score-main.with-inspector {
  grid-template-columns: var(--plenio-side-w, 210px) minmax(0, 1fr) 250px;
}
.plenio-overlay .score-main .side {
  display: flex;
  flex-direction: column;
  gap: 8px;
  min-height: 0;
  overflow: auto;
}
.plenio-overlay .fit-panel summary {
  cursor: pointer;
  color: var(--descrip-text, #aaa);
}
/* the lyrics of Song Sheet · Text follow the sections */
.plenio-overlay .lyrics-follow {
  border: 1px solid var(--border-color, #444);
  border-radius: 6px;
  padding: 6px 8px;
  font-size: 12px;
}
.plenio-overlay .lyrics-follow label {
  display: flex;
  gap: 6px;
  align-items: center;
}
.plenio-overlay .lyrics-follow .hint {
  margin: 4px 0 0;
  color: var(--descrip-text, #999);
}
.plenio-overlay .lyrics-follow .hint.changed {
  color: #e8c46a;
}
.plenio-overlay .view-tools .layouts {
  display: inline-flex;
  gap: 2px;
}
.plenio-overlay .view-tools .layouts button.active {
  background: #2d5d9f;
  color: #fff;
}
/* --- inspector --- */
.plenio-overlay .inspector {
  overflow: auto;
  min-height: 0;
  padding: 6px 8px;
  border: 1px solid var(--border-color, #444);
  border-radius: 6px;
  background: var(--comfy-input-bg, #1e1e1e);
  display: flex;
  flex-direction: column;
  gap: 10px;
}
.plenio-overlay .inspector .panel {
  display: flex;
  flex-direction: column;
  gap: 5px;
}
.plenio-overlay .inspector .panel + .panel {
  border-top: 1px solid var(--border-color, #444);
  padding-top: 8px;
}
.plenio-overlay .inspector h4 {
  margin: 0;
  font-size: 13px;
}
.plenio-overlay .inspector h4 .facts {
  font-weight: normal;
  margin-left: 4px;
}
.plenio-overlay .inspector .field {
  display: flex;
  flex-wrap: wrap;
  align-items: center;
  gap: 3px 5px;
}
.plenio-overlay .inspector .field .name {
  width: 44px;
  color: var(--descrip-text, #aaa);
}
.plenio-overlay .inspector button.active {
  background: #2d5d9f;
  color: #fff;
}
.plenio-overlay .inspector input.number {
  width: 56px;
}
.plenio-overlay .inspector input.pitch,
.plenio-overlay .inspector input.meter {
  width: 58px;
}
.plenio-overlay .inspector input.chord {
  width: 110px;
}
.plenio-overlay .notation-wrap {
  position: relative;
  overflow: auto;
  border: 1px solid var(--border-color, #444);
  border-radius: 6px;
  background: var(--comfy-input-bg, #1e1e1e);
  color: var(--input-text, #e6e6e6);
  min-height: 0;
}
.plenio-overlay .notation-wrap.stale .notation {
  opacity: 0.45;
}
.plenio-overlay .stale-note {
  position: sticky;
  top: 0;
  margin: 0;
  padding: 4px 8px;
  background: #5a2626;
  color: #fff;
  z-index: 1;
}
/* --- piano roll --- */
.plenio-overlay .roll {
  display: flex;
  flex-direction: column;
  gap: 4px;
  outline: none;
}
.plenio-overlay .roll:focus-visible .roll-scroll {
  border-color: #4c9aff;
}
.plenio-overlay .roll-tools {
  display: flex;
  flex-wrap: wrap;
  align-items: center;
  gap: 4px 12px;
}
.plenio-overlay .roll-tools .group {
  display: flex;
  align-items: center;
  gap: 3px;
}
.plenio-overlay .roll-tools button.active.vocal {
  background: #2d5d9f;
  color: #fff;
}
.plenio-overlay .roll-tools button.active.ins {
  background: #a0612a;
  color: #fff;
}
.plenio-overlay .roll-tools button.mode {
  display: inline-flex;
  align-items: center;
  gap: 4px;
}
.plenio-overlay .roll-tools button.mode .icon {
  width: 12px;
  height: 12px;
  fill: none;
  stroke: currentColor;
  stroke-width: 1.4;
  stroke-linejoin: round;
}
.plenio-overlay .roll-tools button.mode.active {
  background: #4a4f58;
  color: #fff;
  box-shadow: inset 0 0 0 1px #9ecbff;
}
.plenio-overlay .roll-tools .hint {
  color: var(--descrip-text, #999);
  font-size: 11px;
}
.plenio-overlay .roll-scroll {
  position: relative;
  /* both ways: the bars horizontally, the whole piano range vertically (the header stays on top) */
  overflow: auto;
  overscroll-behavior: contain;
  border: 1px solid var(--border-color, #444);
  border-radius: 6px;
  background: var(--comfy-input-bg, #1e1e1e);
  user-select: none;
}
.plenio-overlay .roll.stale .roll-svg {
  opacity: 0.45;
}
.plenio-overlay .roll-svg {
  display: block;
  touch-action: none;
}
.plenio-overlay .roll.mode-draw:not(.readonly, .stale) .roll-svg {
  /* only where a drag draws a note */
  cursor: crosshair;
}
.plenio-overlay .roll-svg .roll-top,
.plenio-overlay .roll-svg .keys {
  cursor: default;
}
.plenio-overlay .roll-svg .band {
  /* the selection frame of the select mode */
  fill: rgba(158, 203, 255, 0.12);
  stroke: #9ecbff;
  stroke-dasharray: 4 3;
  pointer-events: none;
}
/* the cursor (Cubase: project cursor) and the playback line */
.plenio-overlay .roll-svg .ruler {
  fill: transparent;
  cursor: pointer;
}
.plenio-overlay .roll-svg .ruler:hover {
  fill: rgba(255, 255, 255, 0.05);
}
.plenio-overlay .roll-svg line.locator,
.plenio-overlay .roll-svg .locator-mark line {
  stroke: #f4f6fa;
  stroke-width: 1.5;
  pointer-events: none;
}
.plenio-overlay .roll-svg .locator-mark path {
  fill: #f4f6fa;
}
.plenio-overlay .roll-svg line.playhead {
  stroke: #57d68d;
  stroke-width: 1.5;
  pointer-events: none;
}
.plenio-overlay .roll-svg .row {
  fill: rgba(255, 255, 255, 0.025);
}
.plenio-overlay .roll-svg .row.black {
  fill: rgba(0, 0, 0, 0.22);
}
.plenio-overlay .roll-svg .row.c {
  fill: rgba(255, 255, 255, 0.06);
}
.plenio-overlay .roll-svg .lane {
  fill: rgba(255, 255, 255, 0.04);
}
.plenio-overlay .roll-svg line.bar {
  stroke: rgba(255, 255, 255, 0.35);
}
.plenio-overlay .roll-svg line.beat {
  stroke: rgba(255, 255, 255, 0.1);
}
.plenio-overlay .roll-svg text {
  font-size: 10px;
  fill: var(--descrip-text, #aaa);
  pointer-events: none;
}
.plenio-overlay .roll-svg .section-label {
  fill: #9ecbff;
  font-style: italic;
}
.plenio-overlay .roll-svg .note {
  cursor: grab;
  stroke: rgba(0, 0, 0, 0.5);
}
.plenio-overlay .roll-svg .note.vocal {
  fill: #4c9aff;
}
.plenio-overlay .roll-svg .note.ins {
  fill: #f0a35e;
}
/* a locked track: only shown, a click goes through it */
.plenio-overlay .roll-svg .note.locked {
  opacity: 0.28;
  filter: saturate(0.45);
}
.plenio-overlay .roll-svg .note.locked.playing {
  opacity: 0.6;
}
.plenio-overlay .notation.locked-v0 svg .abcjs-v0,
.plenio-overlay .notation.locked-v1 svg .abcjs-v1 {
  opacity: 0.32;
}
.plenio-overlay .roll button.lock {
  padding: 1px 3px;
  margin-right: 4px;
}
.plenio-overlay .roll button.lock .icon {
  width: 12px;
  height: 12px;
  fill: none;
  stroke: currentColor;
  stroke-width: 1.3;
}
.plenio-overlay .roll button.lock.on {
  background: #7a4f18;
  color: #ffe2b8;
}
.plenio-overlay .track-panel .lock {
  display: inline-flex;
  align-items: center;
  gap: 2px;
  font-size: 11px;
}
.plenio-overlay .roll-svg .note.selected {
  stroke: #fff;
  stroke-width: 2;
}
.plenio-overlay .roll-svg .note.playing {
  fill: #ffd84c;
}
.plenio-overlay .roll-svg .note.dragged,
.plenio-overlay .roll-svg .chord.dragged {
  opacity: 0.3;
}
.plenio-overlay .roll-svg .ghost {
  fill-opacity: 0.55;
  stroke: #fff;
  stroke-dasharray: 3 2;
  pointer-events: none;
}
.plenio-overlay .roll-svg .ghost.vocal {
  fill: #4c9aff;
}
.plenio-overlay .roll-svg .ghost.ins {
  fill: #f0a35e;
}
.plenio-overlay .roll-svg .chord rect {
  fill: rgba(158, 203, 255, 0.18);
  stroke: rgba(158, 203, 255, 0.5);
  cursor: grab;
}
.plenio-overlay .roll-svg .chord text {
  fill: var(--input-text, #e6e6e6);
  font-size: 11px;
}
.plenio-overlay .roll-svg .chord.selected rect {
  stroke: #fff;
  stroke-width: 2;
}
.plenio-overlay .roll-svg .chord.ghost rect {
  stroke-dasharray: 3 2;
}
.plenio-overlay .roll-svg .keys-bg {
  fill: var(--comfy-menu-bg, #252525);
}
.plenio-overlay .roll-svg .top-bg {
  /* the pinned header covers the rows that scroll underneath it */
  fill: var(--comfy-input-bg, #1e1e1e);
}
.plenio-overlay .roll.readonly .roll-svg .note,
.plenio-overlay .roll.stale .roll-svg .note {
  cursor: default;
}
.plenio-overlay .roll-scroll .chord-edit {
  position: absolute;
  width: 80px;
  height: 20px;
  font-size: 11px;
}
/* the lyrics lane: every line over its Vocal phrase, every syllable over its note */
.plenio-overlay .roll-svg .lyrics-lane {
  fill: rgba(76, 154, 255, 0.06);
}
.plenio-overlay .roll-svg .lyric-line rect {
  fill: rgba(76, 154, 255, 0.16);
  stroke: rgba(76, 154, 255, 0.45);
}
.plenio-overlay .roll-svg .lyric-line text.line-off {
  fill: #ffb86b;
  font-weight: 700;
}
.plenio-overlay .fit-notes .off-count {
  display: inline-block;
  margin-left: 5px;
  padding: 0 5px;
  border-radius: 8px;
  background: #8a5a1c;
  color: #fff;
  font-size: 11px;
}
.plenio-overlay .roll-svg .lyric-line.unsung rect {
  /* a direction, or a line that found no phrase */
  fill: transparent;
  stroke-dasharray: 3 2;
}
.plenio-overlay .roll-svg .lyric-line text {
  fill: var(--input-text, #e6e6e6);
  font-size: 11px;
  font-style: italic;
}
/* lines placed by hand like notes: selected, dragged, and the end that changes the length */
.plenio-overlay .roll-svg .lyric-line {
  cursor: grab;
}
.plenio-overlay .roll-svg .lyric-line.selected rect {
  fill: rgba(76, 154, 255, 0.42);
  stroke: #4c9aff;
  stroke-width: 1.5;
}
.plenio-overlay .roll-svg .lyric-line.dragged rect {
  stroke-dasharray: 4 2;
}
/* a dragged line that stopped at its neighbour: lines never overlap */
.plenio-overlay .roll-svg .lyric-line.stopped rect {
  stroke: #e0a040;
  stroke-width: 1.5;
}
.plenio-overlay .roll-svg .lyric-line rect.edge {
  fill: rgba(76, 154, 255, 0.55);
  stroke: none;
  cursor: ew-resize;
}
/* a cover's source recording under the lanes: its waveform bar by bar */
.plenio-overlay .roll-svg .source-lane {
  fill: rgba(150, 190, 150, 0.07);
  cursor: pointer;
}
.plenio-overlay .roll-svg .source-wave {
  stroke: rgba(140, 200, 140, 0.75);
  stroke-width: 1.2;
  fill: none;
  pointer-events: none;
}
.plenio-overlay .roll-svg .source-missing {
  fill: rgba(224, 104, 94, 0.08);
  stroke: rgba(224, 104, 94, 0.35);
  stroke-dasharray: 3 3;
}
.plenio-overlay .roll-svg .source-label {
  fill: rgba(160, 210, 160, 0.9);
  font-size: 9px;
  pointer-events: none;
}
.plenio-overlay .transport .hear {
  display: inline-flex;
  align-items: center;
  gap: 2px;
}
.plenio-overlay .transport .hear button.active {
  background: #2f6fd0;
  color: #fff;
}
.plenio-overlay .transport .hear .level input {
  width: 70px;
  vertical-align: middle;
}
.plenio-overlay .roll-svg text.note-name {
  fill: rgba(10, 18, 30, 0.85);
  font-size: 8px;
  font-weight: 600;
  pointer-events: none;
}
.plenio-overlay .roll-svg text.syllable {
  fill: #9ecbff;
  font-size: 9px;
  pointer-events: none;
}
.plenio-overlay .roll-scroll .lyric-edit {
  position: absolute;
  width: 280px;
  height: 20px;
  font-size: 11px;
}
.plenio-overlay .roll-note {
  margin: 0;
  color: var(--descrip-text, #999);
}
.plenio-overlay .gate {
  margin: 4px 0;
  padding: 4px 8px;
  border-left: 3px solid #e0685e;
  background: rgba(224, 104, 94, 0.12);
}
.plenio-overlay .gate button {
  margin-left: 8px;
}
.plenio-overlay .notation svg .plenio-selected,
.plenio-overlay .notation svg .plenio-selected path {
  fill: #4c9aff !important;
}
.plenio-overlay .notation svg .plenio-playing,
.plenio-overlay .notation svg .plenio-playing path {
  fill: #6fbf73 !important;
}
.plenio-overlay .notation svg .abcjs-note,
.plenio-overlay .notation svg .abcjs-rest {
  cursor: pointer;
}
/* the lyrics under the Vocal notes: shown, not edited here (the roll's lyrics lane edits them) */
.plenio-overlay .notation svg .abcjs-lyric {
  fill: #9ecbff;
}
.plenio-overlay .abc-editor {
  min-height: 0;
  overflow: hidden;
}
.plenio-overlay .abc-editor .cm-editor {
  height: 100%;
}
/* the navigator keeps its full height: the side column scrolls as a whole (squeezed into the space the
   track panel and the lyrics box left, the sections and the bar strip were out of reach) */
.plenio-overlay .navigator {
  display: flex;
  flex-direction: column;
  gap: 8px;
  flex: none;
}
.plenio-overlay .navigator ol.sections {
  list-style: none;
  margin: 0;
  padding: 0;
  display: flex;
  flex-direction: column;
  gap: 4px;
}
.plenio-overlay .navigator li {
  padding: 4px 6px;
  border-radius: 6px;
  border: 1px solid var(--border-color, #444);
}
.plenio-overlay .navigator li.current {
  border-color: #2f6fb0;
}
.plenio-overlay .navigator:focus-visible {
  outline: 1px solid #4c9aff;
}
.plenio-overlay .navigator li.picked {
  /* selected for arranging (Cubase: a selected arranger event) */
  background: rgba(76, 154, 255, 0.18);
  border-color: #4c9aff;
}
.plenio-overlay .navigator li[draggable='true'] {
  cursor: grab;
}
.plenio-overlay .navigator li.drop-before {
  box-shadow: 0 -3px 0 #ffc440;
}
.plenio-overlay .navigator li.drop-after {
  box-shadow: 0 3px 0 #ffc440;
}
/* not sticky: the column scrolls as a whole, and a sticky bar covered the bar strip below it */
.plenio-overlay .navigator .section-actions {
  display: flex;
  flex-wrap: wrap;
  align-items: center;
  gap: 3px;
  padding: 2px 0 4px;
}
.plenio-overlay .navigator .section-actions .hint {
  flex-basis: 100%;
  font-size: 11px;
  color: var(--descrip-text, #999);
}
.plenio-overlay .navigator .section-actions button {
  font-size: 11px;
  padding: 1px 7px;
}
.plenio-overlay .navigator .section-actions button.danger:not(:disabled) {
  border-color: #a04a44;
}
.plenio-overlay .navigator .section-head {
  display: flex;
  flex-direction: column;
  cursor: pointer;
}
.plenio-overlay .navigator .section-tools {
  display: flex;
  flex-wrap: wrap;
  gap: 3px;
  margin-top: 3px;
}
.plenio-overlay .navigator .section-tools button,
.plenio-overlay .navigator .split button {
  font-size: 11px;
  padding: 1px 6px;
}
.plenio-overlay .navigator input.rename {
  width: 100%;
}
.plenio-overlay .navigator .split input {
  width: 90px;
}
.plenio-overlay .bar-strip {
  display: flex;
  flex-wrap: wrap;
  gap: 2px;
}
.plenio-overlay .bar-strip .bar {
  min-width: 26px;
  font-size: 10px;
  padding: 1px 2px;
  border-radius: 3px;
}
.plenio-overlay .bar-strip .bar.alt {
  background: #2c3440;
}
.plenio-overlay .bar-strip .bar.selected {
  background: #2f6fb0;
  color: #fff;
}
.plenio-overlay .bar-strip .bar.picked {
  /* selected for arranging, like a picked section */
  background: rgba(76, 154, 255, 0.35);
  outline: 1px solid #4c9aff;
}
.plenio-overlay .bar-strip .bar[draggable='true'] {
  cursor: grab;
}
.plenio-overlay .bar-strip .bar.drop-before {
  box-shadow: -3px 0 0 #ffc440;
}
.plenio-overlay .bar-strip .bar.drop-after {
  box-shadow: 3px 0 0 #ffc440;
}
.plenio-overlay .navigator .bar-actions {
  display: flex;
  flex-wrap: wrap;
  align-items: center;
  gap: 3px;
  padding-top: 6px;
  border-top: 1px solid var(--border-color, #444);
}
.plenio-overlay .navigator .bar-actions .hint {
  flex-basis: 100%;
  font-size: 11px;
  color: var(--descrip-text, #999);
}
.plenio-overlay .navigator .bar-actions button {
  font-size: 11px;
  padding: 1px 7px;
}
.plenio-overlay .navigator .bar-actions button.danger:not(:disabled) {
  border-color: #a04a44;
}
.plenio-overlay .bar-strip .bar.error {
  border-color: #e0685e;
  color: #e0685e;
}
.plenio-overlay .status {
  display: flex;
  flex-wrap: wrap;
  gap: 10px;
  margin: 0;
}
.plenio-overlay .status .change {
  color: #6fbf73;
}
.plenio-overlay .diagnostics {
  margin: 0;
  padding-left: 18px;
}
.plenio-overlay .lyrics-fit table,
.plenio-overlay .sections table {
  border-collapse: collapse;
  font-size: 12px;
}
.plenio-overlay .lyrics-fit th,
.plenio-overlay .lyrics-fit td {
  text-align: left;
  padding: 2px 12px 2px 0;
}
.plenio-overlay .lyrics-fit tr.mismatch td {
  color: #e0685e;
}
.plenio-overlay .lyrics-fit h4 {
  margin: 8px 0 4px;
  font-size: 12px;
}
/* --- MIDI import dialog (M1/D3) --- */
.plenio-overlay .midi-dialog {
  width: min(720px, 92vw);
  height: auto;
  max-height: min(700px, 92vh);
}
.plenio-overlay .midi-dialog .body h3 {
  margin: 14px 0 4px;
  font-size: 13px;
}
.plenio-overlay .midi-dialog .tracks {
  border-collapse: collapse;
  width: 100%;
}
.plenio-overlay .midi-dialog .tracks th,
.plenio-overlay .midi-dialog .tracks td {
  text-align: left;
  padding: 3px 12px 3px 0;
  border-bottom: 1px solid var(--border-color, #3a3a3a);
}
.plenio-overlay .midi-dialog .tracks .number {
  display: inline-block;
  min-width: 18px;
  color: var(--descrip-text, #999);
}
.plenio-overlay .midi-dialog .controls {
  display: flex;
  flex-wrap: wrap;
  gap: 6px 16px;
  align-items: center;
  margin: 10px 0 0;
}
.plenio-overlay .midi-dialog .report {
  margin: 4px 0;
  padding-left: 18px;
  color: var(--descrip-text, #bbb);
}
.plenio-overlay .midi-tools {
  display: inline-flex;
  gap: 4px;
}
.plenio-overlay .hidden-file {
  display: none;
}
/* --- DAW layout: track headers (M2/D4-D5) --- */
.plenio-overlay .track-panel {
  border: 1px solid var(--border-color, #444);
  border-radius: 6px;
  padding: 6px 8px;
  background: var(--comfy-input-bg, #1e1e1e);
}
.plenio-overlay .track-panel h4 {
  margin: 0 0 4px;
  font-size: 13px;
}
.plenio-overlay .track-panel ul {
  list-style: none;
  margin: 0;
  padding: 0;
  display: flex;
  flex-direction: column;
  gap: 3px;
}
.plenio-overlay .track-panel li {
  display: grid;
  grid-template-columns: 8px minmax(0, 1fr) auto auto;
  /* one track, two lines: the dot, name, note count and the playback switch on the first, where the
     track goes ("sung as V: Vocal", "never sent to YuE2") on the second */
  grid-template-areas:
    'dot name count play'
    'dot destination destination clear'
    'dot sound sound sound';
  align-items: center;
  column-gap: 6px;
  row-gap: 1px;
  font-size: 12px;
}
.plenio-overlay .track-panel .dot {
  grid-area: dot;
  width: 8px;
  height: 8px;
  border-radius: 50%;
}
.plenio-overlay .track-panel .track-name {
  grid-area: name;
  font-weight: 600;
  overflow: hidden;
  text-overflow: ellipsis;
  white-space: nowrap;
}
.plenio-overlay .track-panel .count {
  grid-area: count;
}
.plenio-overlay .track-panel .play {
  grid-area: play;
  display: flex;
  align-items: center;
}
.plenio-overlay .track-panel .play input {
  margin: 0;
}
.plenio-overlay .track-panel button.link {
  grid-area: clear;
}
/* Vocal and Instrument: the whole track an octave down or up, where the Guide track has *clear* */
.plenio-overlay .track-panel .octave {
  grid-area: clear;
  display: flex;
  gap: 6px;
}
.plenio-overlay .track-panel .octave button {
  padding: 0 5px;
  font-size: 11px;
}
.plenio-overlay .track-panel .destination {
  grid-area: destination;
}
.plenio-overlay .track-panel .destination,
.plenio-overlay .track-panel .count {
  color: var(--descrip-text, #999);
  font-size: 11px;
  white-space: nowrap;
}
.plenio-overlay .track-panel select.sound {
  grid-area: sound;
  min-width: 0;
  font-size: 11px;
  padding: 1px 2px;
}
.plenio-overlay .track-panel .destination.unsent {
  color: #d8a31a;
}
.plenio-overlay .track-panel li.guide {
  border-top: 1px dashed var(--border-color, #444);
  padding-top: 3px;
}
.plenio-overlay .track-panel .hint {
  margin: 6px 0 0;
  font-size: 11px;
  color: var(--descrip-text, #999);
}

/* the keys and gestures at a glance */
.plenio-overlay .keys-help {
  position: relative;
}
.plenio-overlay .keys-panel {
  position: absolute;
  z-index: 30;
  top: 26px;
  left: 0;
  width: 560px;
  max-height: 60vh;
  overflow: auto;
  padding: 8px 12px;
  background: var(--comfy-menu-bg, #202020);
  border: 1px solid var(--border-color, #4e4e4e);
  border-radius: 6px;
  box-shadow: 0 6px 24px rgba(0, 0, 0, 0.5);
}
.plenio-overlay .keys-panel .close {
  float: right;
}
.plenio-overlay .keys-panel h5 {
  margin: 6px 0 2px;
}
.plenio-overlay .keys-panel table {
  border-collapse: collapse;
  width: 100%;
  font-size: 12px;
}
.plenio-overlay .keys-panel th {
  width: 210px;
  text-align: left;
  white-space: nowrap;
  padding: 1px 10px 1px 0;
  color: var(--input-text, #ddd);
  font-weight: 600;
}
.plenio-overlay .keys-panel td {
  color: var(--descrip-text, #aaa);
}

/* aligning a cover's source recording with the bars */
.plenio-overlay .transport .align {
  position: relative;
}
.plenio-overlay .transport .align > button.active {
  border-color: #d6a14a;
  color: #f0c27a;
}
.plenio-overlay .transport .align-panel {
  position: absolute;
  z-index: 30;
  bottom: 30px;
  left: 0;
  display: flex;
  flex-wrap: wrap;
  align-items: center;
  gap: 4px;
  width: 460px;
  padding: 8px 10px;
  background: var(--comfy-menu-bg, #202020);
  border: 1px solid var(--border-color, #4e4e4e);
  border-radius: 6px;
  box-shadow: 0 6px 24px rgba(0, 0, 0, 0.5);
}
.plenio-overlay .transport .align-panel .facts {
  flex-basis: 100%;
  margin-bottom: 4px;
}

/* a cover's sung pitch over the notes */
.plenio-overlay .roll-svg .sung-pitch {
  fill: none;
  stroke: #ff5fa2;
  stroke-width: 1.6;
  stroke-linejoin: round;
  opacity: 0.85;
  pointer-events: none;
}
.plenio-overlay .roll-tools label.unavailable {
  opacity: 0.55;
}

/* recording with a MIDI keyboard */
.plenio-overlay .transport .record {
  display: inline-flex;
  align-items: center;
  gap: 3px;
  position: relative;
}
.plenio-overlay .transport .record .rec {
  color: #ff6b6b;
  font-weight: 600;
}
.plenio-overlay .transport .record .rec.on {
  background: #c62828;
  color: #fff;
  border-color: #ff6b6b;
}
/* the count-in blinks by its opacity: a hidden button would lose the focus (Space, Esc) and the click */
.plenio-overlay .transport .record .rec.counting {
  animation: plenio-blink 0.5s steps(2, start) infinite;
}
@keyframes plenio-blink {
  to {
    opacity: 0.35;
  }
}
.plenio-overlay .transport .record .step.on {
  background: #6a4fb3;
  color: #fff;
}
.plenio-overlay .transport .midi-light {
  display: inline-block;
  width: 8px;
  height: 8px;
  border-radius: 50%;
  background: #555;
}
.plenio-overlay .transport .midi-light.ready {
  background: #2e7d32;
}
.plenio-overlay .transport .midi-light.active {
  background: #7CFC00;
  box-shadow: 0 0 6px #7CFC00;
}
.plenio-overlay .transport .midi-settings {
  position: relative;
}
.plenio-overlay .transport .midi-panel {
  position: absolute;
  z-index: 30;
  bottom: 30px;
  left: 0;
  display: grid;
  grid-template-columns: 1fr;
  gap: 4px;
  width: 320px;
  padding: 8px 10px;
  background: var(--comfy-menu-bg, #202020);
  border: 1px solid var(--border-color, #4e4e4e);
  border-radius: 6px;
  box-shadow: 0 6px 24px rgba(0, 0, 0, 0.5);
}
.plenio-overlay .transport .midi-panel .close {
  justify-self: end;
}
.plenio-overlay .transport .midi-panel strong {
  margin-top: 4px;
}
/* Export notation…: PDF, PNG, SVG, print */
.plenio-overlay .notation-export {
  position: relative;
  display: inline-flex;
}
.plenio-overlay .notation-export .export-panel {
  position: absolute;
  z-index: 30;
  top: calc(100% + 4px);
  left: 0;
  display: grid;
  gap: 6px;
  width: 260px;
  padding: 8px 10px;
  background: var(--comfy-menu-bg, #202020);
  border: 1px solid var(--border-color, #4e4e4e);
  border-radius: 6px;
  box-shadow: 0 6px 20px rgba(0, 0, 0, 0.45);
}
.plenio-overlay .notation-export .export-panel .close {
  justify-self: end;
}
.plenio-overlay .notation-export .formats {
  display: flex;
  gap: 6px;
  flex-wrap: wrap;
}
/* ♫ sounds: the tracks' sounds and the presets */
.plenio-overlay .transport .sounds-settings {
  position: relative;
}
.plenio-overlay .transport .sounds-panel {
  position: absolute;
  z-index: 30;
  bottom: 30px;
  left: 0;
  display: grid;
  grid-template-columns: 1fr;
  gap: 4px;
  width: 340px;
  padding: 8px 10px;
  background: var(--comfy-menu-bg, #202020);
  border: 1px solid var(--border-color, #4e4e4e);
  border-radius: 6px;
  box-shadow: 0 6px 20px rgba(0, 0, 0, 0.45);
}
.plenio-overlay .transport .sounds-panel .close {
  justify-self: end;
}
.plenio-overlay .transport .sounds-panel strong {
  margin-top: 4px;
}
.plenio-overlay .transport .sounds-panel .row {
  display: flex;
  align-items: center;
  gap: 6px;
}
.plenio-overlay .transport .sounds-panel .row select,
.plenio-overlay .transport .sounds-panel .row input {
  flex: 1;
  min-width: 0;
}
.plenio-overlay .transport .sounds-panel .track {
  width: 74px;
  flex: none;
}
.plenio-overlay .roll-svg .rec-note {
  fill: rgba(229, 57, 53, 0.85);
  stroke: #ffcdd2;
  stroke-width: 1;
  pointer-events: none;
}
`;
export {
  dialogCss as d
};
