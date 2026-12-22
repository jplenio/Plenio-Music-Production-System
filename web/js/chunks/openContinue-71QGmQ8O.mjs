import { d as defineComponent, o as onMounted, a as onBeforeUnmount, c as createElementBlock, b as createBaseVNode, w as withDirectives, v as vModelText, t as toDisplayString, e as createCommentVNode, F as Fragment, r as renderList, f as withModifiers, g as ref, h as computed, i as openBlock, j as createTextVNode, k as createApp } from "./runtime-dom.esm-bundler-slfMJGuq.mjs";
import { d as dialogCss } from "./dialog-CnK_SwmI.mjs";
import { l as listRecords, P as PlenioApiError, i as isFlac, p as projectOfFlac, v as viewUrl } from "./main-sgIGlZAn.mjs";
const continueCss = "/* Continue a song dialog. Scoped by .plenio-continue inside the shared .plenio-overlay (dialog.css). */\n.plenio-overlay .plenio-continue {\n  width: min(820px, 96vw);\n  height: min(720px, 90vh);\n}\n.plenio-continue header {\n  display: flex;\n  align-items: baseline;\n  gap: 12px;\n  padding: 12px 16px 8px;\n  border-bottom: 1px solid var(--border-color, #444);\n}\n.plenio-continue header .hint {\n  flex: 1;\n  color: var(--descrip-text, #999);\n  font-size: 12px;\n}\n.plenio-continue header .close {\n  background: none;\n  border: none;\n  color: inherit;\n  font-size: 20px;\n  cursor: pointer;\n}\n.plenio-continue .toolbar {\n  display: flex;\n  gap: 8px;\n  padding: 10px 16px;\n}\n.plenio-continue .toolbar input[type='search'] {\n  flex: 1;\n  min-width: 0;\n  padding: 5px 8px;\n  border-radius: 6px;\n  border: 1px solid var(--border-color, #555);\n  background: var(--comfy-input-bg, #1a1a1a);\n  color: inherit;\n}\n.plenio-continue button {\n  padding: 4px 12px;\n  border-radius: 6px;\n  border: 1px solid var(--border-color, #555);\n  background: var(--comfy-input-bg, #2a2a2a);\n  color: inherit;\n  cursor: pointer;\n}\n.plenio-continue button.primary {\n  background: #2f6fb0;\n  border-color: #2f6fb0;\n  color: #fff;\n}\n.plenio-continue button:disabled {\n  opacity: 0.5;\n  cursor: default;\n}\n.plenio-continue .error {\n  margin: 0 16px 8px;\n  color: #f08080;\n}\n.plenio-continue .list {\n  flex: 1;\n  overflow: auto;\n  padding: 0 16px 16px;\n}\n.plenio-continue .empty {\n  color: var(--descrip-text, #999);\n}\n.plenio-continue .row {\n  display: flex;\n  align-items: center;\n  gap: 12px;\n  padding: 6px 0;\n  border-bottom: 1px solid var(--border-color, #333);\n}\n.plenio-continue .cover {\n  width: 44px;\n  height: 44px;\n  flex: none;\n  border-radius: 4px;\n  object-fit: cover;\n}\n.plenio-continue .cover.none {\n  display: flex;\n  align-items: center;\n  justify-content: center;\n  background: var(--comfy-input-bg, #2a2a2a);\n  color: var(--descrip-text, #888);\n}\n.plenio-continue .facts {\n  flex: 1;\n  min-width: 0;\n  display: flex;\n  flex-direction: column;\n}\n.plenio-continue .title {\n  font-weight: 600;\n  overflow: hidden;\n  text-overflow: ellipsis;\n  white-space: nowrap;\n}\n.plenio-continue .meta {\n  color: var(--descrip-text, #999);\n  font-size: 12px;\n  overflow: hidden;\n  text-overflow: ellipsis;\n  white-space: nowrap;\n}\n.plenio-continue .play {\n  width: 32px;\n  padding: 4px 0;\n}\n";
const _hoisted_1 = {
  class: "plenio-dialog plenio-continue",
  role: "dialog",
  "aria-label": "Continue a song"
};
const _hoisted_2 = { class: "toolbar" };
const _hoisted_3 = {
  key: 0,
  class: "error",
  role: "alert"
};
const _hoisted_4 = {
  class: "list",
  role: "list"
};
const _hoisted_5 = {
  key: 0,
  class: "empty"
};
const _hoisted_6 = {
  key: 1,
  class: "empty"
};
const _hoisted_7 = {
  key: 2,
  class: "empty"
};
const _hoisted_8 = ["src"];
const _hoisted_9 = {
  key: 1,
  class: "cover none",
  "aria-hidden": "true"
};
const _hoisted_10 = { class: "facts" };
const _hoisted_11 = { class: "title" };
const _hoisted_12 = { class: "meta" };
const _hoisted_13 = ["title", "aria-label", "onClick"];
const _hoisted_14 = ["disabled", "onClick"];
const _sfc_main = /* @__PURE__ */ defineComponent({
  __name: "ContinueDialog",
  props: {
    fetcher: {},
    onContinue: { type: Function }
  },
  emits: ["close"],
  setup(__props, { emit: __emit }) {
    const props = __props;
    const emit = __emit;
    const rows = ref(null);
    const error = ref(null);
    const busy = ref(null);
    const query = ref("");
    const playing = ref(null);
    let player = null;
    const shown = computed(() => {
      const words = query.value.toLowerCase().split(/\s+/).filter(Boolean);
      return (rows.value ?? []).filter((row) => {
        const text = `${row.title} ${row.path} ${row.created.slice(0, 10)}`.toLowerCase();
        return words.every((word) => text.includes(word));
      });
    });
    function message(reason) {
      if (reason instanceof PlenioApiError) return reason.hint ? `${reason.message} ${reason.hint}` : reason.message;
      return reason instanceof Error ? reason.message : String(reason);
    }
    function outputUrl(relative) {
      const cut = relative.lastIndexOf("/");
      return viewUrl(props.fetcher, {
        filename: relative.slice(cut + 1),
        subfolder: cut < 0 ? "" : relative.slice(0, cut),
        type: "output"
      });
    }
    function length(seconds) {
      if (seconds === null || !Number.isFinite(seconds)) return "";
      const whole = Math.round(seconds);
      return `${Math.floor(whole / 60)}:${String(whole % 60).padStart(2, "0")}`;
    }
    function when(created) {
      return created.slice(0, 16).replace("T", " ");
    }
    function folderOf(path) {
      const cut = path.lastIndexOf("/");
      return cut < 0 ? "" : path.slice(0, cut);
    }
    function play(row) {
      if (!row.audio) return;
      if (playing.value === row.path) {
        player?.pause();
        playing.value = null;
        return;
      }
      player?.pause();
      player = new Audio(outputUrl(row.audio));
      player.addEventListener("ended", () => playing.value = null);
      playing.value = row.path;
      void player.play().catch((reason) => {
        playing.value = null;
        error.value = `The audio could not be played: ${message(reason)}`;
      });
    }
    async function run(key, request) {
      busy.value = key;
      error.value = null;
      try {
        await props.onContinue(request);
        emit("close");
      } catch (reason) {
        error.value = message(reason);
      } finally {
        busy.value = null;
      }
    }
    const picker = ref(null);
    async function openFile(event) {
      const file = event.target.files?.[0];
      if (!file) return;
      try {
        const record = isFlac(file) ? await projectOfFlac(file) : JSON.parse(await file.text());
        if (record === null) {
          error.value = `${file.name} carries no Plenio project: it was exported before Plenio 0.8.0 or with “project in FLAC” off. Open its <name>.plenio.json instead.`;
          return;
        }
        await run(file.name, { record, name: file.name });
      } catch (reason) {
        error.value = `${file.name} could not be read: ${message(reason)}`;
      } finally {
        if (picker.value) picker.value.value = "";
      }
    }
    function onKey(event) {
      if (event.key === "Escape") emit("close");
    }
    onMounted(async () => {
      window.addEventListener("keydown", onKey);
      try {
        rows.value = await listRecords(props.fetcher);
      } catch (reason) {
        rows.value = [];
        error.value = message(reason);
      }
    });
    onBeforeUnmount(() => {
      window.removeEventListener("keydown", onKey);
      player?.pause();
    });
    return (_ctx, _cache) => {
      return openBlock(), createElementBlock("div", {
        class: "plenio-overlay",
        onMousedown: _cache[3] || (_cache[3] = withModifiers(($event) => emit("close"), ["self"]))
      }, [
        createBaseVNode("div", _hoisted_1, [
          createBaseVNode("header", null, [
            _cache[4] || (_cache[4] = createBaseVNode("strong", null, "Continue a song", -1)),
            _cache[5] || (_cache[5] = createBaseVNode("span", { class: "hint" }, " Opens the workflow a song was made with and keeps its title, style, lyrics and score in the Song Sheets. ", -1)),
            createBaseVNode("button", {
              class: "close",
              title: "Close",
              "aria-label": "Close",
              onClick: _cache[0] || (_cache[0] = ($event) => emit("close"))
            }, "×")
          ]),
          createBaseVNode("div", _hoisted_2, [
            withDirectives(createBaseVNode("input", {
              "onUpdate:modelValue": _cache[1] || (_cache[1] = ($event) => query.value = $event),
              type: "search",
              placeholder: "Search title, folder or date",
              "aria-label": "Search songs"
            }, null, 512), [
              [vModelText, query.value]
            ]),
            createBaseVNode("button", {
              title: "A release record (<name>.plenio.json) or a song's FLAC (it carries its record since Plenio 0.8.0), from any folder",
              onClick: _cache[2] || (_cache[2] = ($event) => picker.value?.click())
            }, "Open a record or FLAC…"),
            createBaseVNode("input", {
              ref_key: "picker",
              ref: picker,
              type: "file",
              accept: ".json,application/json,.flac,audio/flac",
              hidden: "",
              onChange: openFile
            }, null, 544)
          ]),
          error.value ? (openBlock(), createElementBlock("p", _hoisted_3, toDisplayString(error.value), 1)) : createCommentVNode("", true),
          createBaseVNode("div", _hoisted_4, [
            rows.value === null ? (openBlock(), createElementBlock("p", _hoisted_5, "Reading the output folder…")) : !rows.value.length ? (openBlock(), createElementBlock("p", _hoisted_6, " No release records in the output folder yet. Export Release writes one next to every song (<name>.plenio.json). ")) : !shown.value.length ? (openBlock(), createElementBlock("p", _hoisted_7, 'No song matches "' + toDisplayString(query.value) + '".', 1)) : createCommentVNode("", true),
            (openBlock(true), createElementBlock(Fragment, null, renderList(shown.value, (row) => {
              return openBlock(), createElementBlock("div", {
                key: row.path,
                class: "row",
                role: "listitem"
              }, [
                row.cover ? (openBlock(), createElementBlock("img", {
                  key: 0,
                  class: "cover",
                  src: outputUrl(row.cover),
                  alt: "",
                  loading: "lazy"
                }, null, 8, _hoisted_8)) : (openBlock(), createElementBlock("span", _hoisted_9, "♪")),
                createBaseVNode("div", _hoisted_10, [
                  createBaseVNode("span", _hoisted_11, toDisplayString(row.title), 1),
                  createBaseVNode("span", _hoisted_12, [
                    createTextVNode(toDisplayString(when(row.created)), 1),
                    length(row.seconds) ? (openBlock(), createElementBlock(Fragment, { key: 0 }, [
                      createTextVNode(" · " + toDisplayString(length(row.seconds)), 1)
                    ], 64)) : createCommentVNode("", true),
                    row.plenio ? (openBlock(), createElementBlock(Fragment, { key: 1 }, [
                      createTextVNode(" · Plenio " + toDisplayString(row.plenio), 1)
                    ], 64)) : createCommentVNode("", true),
                    folderOf(row.path) ? (openBlock(), createElementBlock(Fragment, { key: 2 }, [
                      createTextVNode(" · " + toDisplayString(folderOf(row.path)) + "/", 1)
                    ], 64)) : createCommentVNode("", true)
                  ])
                ]),
                row.audio ? (openBlock(), createElementBlock("button", {
                  key: 2,
                  class: "play",
                  title: playing.value === row.path ? "Stop" : "Listen",
                  "aria-label": playing.value === row.path ? "Stop" : `Listen to ${row.title}`,
                  onClick: ($event) => play(row)
                }, toDisplayString(playing.value === row.path ? "■" : "▶"), 9, _hoisted_13)) : createCommentVNode("", true),
                createBaseVNode("button", {
                  class: "primary",
                  disabled: busy.value !== null,
                  onClick: ($event) => run(row.path, { path: row.path })
                }, toDisplayString(busy.value === row.path ? "Opening…" : "Continue"), 9, _hoisted_14)
              ]);
            }), 128))
          ])
        ])
      ], 32);
    };
  }
});
function installCss() {
  for (const [id, css] of [
    ["plenio-dialog-styles", dialogCss],
    ["plenio-continue-styles", continueCss]
  ]) {
    if (document.getElementById(id)) continue;
    const style = document.createElement("style");
    style.id = id;
    style.textContent = css;
    document.head.append(style);
  }
}
function openContinueDialog(fetcher, onContinue) {
  installCss();
  const host = document.createElement("div");
  document.body.append(host);
  const close = () => {
    app.unmount();
    host.remove();
  };
  const app = createApp(_sfc_main, { fetcher, onContinue, onClose: close });
  app.mount(host);
  return close;
}
export {
  openContinueDialog
};
