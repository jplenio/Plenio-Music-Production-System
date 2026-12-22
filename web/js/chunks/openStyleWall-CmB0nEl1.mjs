import { d as defineComponent, a as onBeforeUnmount, i as openBlock, c as createElementBlock, u as unref, j as createTextVNode, b as createBaseVNode, t as toDisplayString, f as withModifiers, C as normalizeStyle, n as normalizeClass, z as shallowRef, h as computed, o as onMounted, A as nextTick, w as withDirectives, v as vModelText, F as Fragment, r as renderList, e as createCommentVNode, m as createBlock, g as ref, k as createApp } from "./runtime-dom.esm-bundler-slfMJGuq.mjs";
import { br as watchSample, bs as FAILED_HINT, bt as hearUrl, bu as toggleSample, bv as SAMPLE_HINT, bw as sampleState, bx as samplePlayed, by as stopSample, bz as STYLE_COUNT, bA as shortName, bB as factsOf, bC as coverStyle, bD as hasDemo, bE as wall } from "./main-B8jkWgVa.mjs";
const _hoisted_1$1 = ["href", "title", "aria-label"];
const _hoisted_2$1 = ["title", "aria-label"];
const _sfc_main$1 = /* @__PURE__ */ defineComponent({
  __name: "ListenButton",
  props: {
    id: {},
    name: {}
  },
  setup(__props) {
    const props = __props;
    const tick = shallowRef(0);
    onBeforeUnmount(watchSample(() => tick.value += 1));
    const state = computed(() => (void tick.value, sampleState(props.id)));
    const played = computed(() => (void tick.value, state.value === "playing" ? samplePlayed() : 0));
    const WORDS = { idle: "Listen", loading: "Loading …", playing: "Stop", failed: "Demo page ↗" };
    return (_ctx, _cache) => {
      return state.value === "failed" ? (openBlock(), createElementBlock("a", {
        key: 0,
        class: "listen failed",
        href: unref(hearUrl)(__props.id),
        target: "_blank",
        rel: "noopener noreferrer",
        title: unref(FAILED_HINT),
        "aria-label": `Hear ${__props.name} on the demo page`
      }, [
        _cache[1] || (_cache[1] = createTextVNode("▶", -1)),
        createBaseVNode("span", null, " " + toDisplayString(WORDS.failed), 1)
      ], 8, _hoisted_1$1)) : (openBlock(), createElementBlock("button", {
        key: 1,
        type: "button",
        class: normalizeClass(["listen", state.value]),
        title: unref(SAMPLE_HINT),
        "aria-label": state.value === "idle" ? `Listen to ${__props.name}` : `Stop ${__props.name}`,
        style: normalizeStyle({ "--played": `${(played.value * 100).toFixed(1)}%` }),
        onClick: _cache[0] || (_cache[0] = withModifiers(($event) => unref(toggleSample)(__props.id), ["stop"]))
      }, [
        createTextVNode(toDisplayString(state.value === "playing" ? "■" : "▶"), 1),
        createBaseVNode("span", null, " " + toDisplayString(WORDS[state.value]), 1)
      ], 14, _hoisted_2$1));
    };
  }
});
const _hoisted_1 = {
  class: "box",
  role: "dialog",
  "aria-modal": "true",
  "aria-label": "Choose a style"
};
const _hoisted_2 = ["href"];
const _hoisted_3 = { class: "tools" };
const _hoisted_4 = {
  class: "seg",
  role: "radiogroup",
  "aria-label": "Sung or instrumental"
};
const _hoisted_5 = ["aria-checked", "onClick"];
const _hoisted_6 = { class: "columns" };
const _hoisted_7 = { "aria-label": "Families" };
const _hoisted_8 = ["onClick"];
const _hoisted_9 = ["data-family"];
const _hoisted_10 = { class: "grid" };
const _hoisted_11 = ["aria-pressed", "title", "onClick"];
const _hoisted_12 = { key: 0 };
const _hoisted_13 = ["href"];
const _hoisted_14 = {
  key: 0,
  class: "empty"
};
const _sfc_main = /* @__PURE__ */ defineComponent({
  __name: "StyleWall",
  props: {
    styles: {},
    chosen: {},
    sheet: {},
    none: {}
  },
  emits: ["pick", "close"],
  setup(__props, { emit: __emit }) {
    const props = __props;
    const emit = __emit;
    const query = ref("");
    const sung = ref("all");
    const search = ref(null);
    const list = ref(null);
    const families = computed(() => wall(props.styles, query.value, sung.value));
    const count = computed(() => families.value.reduce((n, [, styles]) => n + styles.length, 0));
    const initials = (name) => name.split(/\s+/).slice(0, 2).map((word) => word.charAt(0).toUpperCase()).join("");
    function toFamily(name) {
      list.value?.querySelector(`[data-family="${CSS.escape(name)}"]`)?.scrollIntoView({ block: "start", behavior: "smooth" });
    }
    function surprise() {
      const pool = families.value.flatMap(([, styles]) => styles).filter((style2) => style2.id !== props.chosen);
      const style = pool[Math.floor(Math.random() * pool.length)];
      if (style) emit("pick", style.id);
    }
    function key(event) {
      if (event.key !== "Escape") return;
      event.stopPropagation();
      if (query.value) query.value = "";
      else emit("close");
    }
    const heard = shallowRef("");
    onBeforeUnmount(watchSample(() => heard.value = props.styles.find((style) => sampleState(style.id) === "playing")?.id ?? ""));
    onBeforeUnmount(stopSample);
    const before = document.activeElement;
    onMounted(async () => {
      await nextTick();
      list.value?.querySelector(".on")?.scrollIntoView({ block: "center" });
      search.value?.focus({ preventScroll: true });
    });
    onBeforeUnmount(() => before?.focus?.({ preventScroll: true }));
    return (_ctx, _cache) => {
      return openBlock(), createElementBlock("div", {
        class: "plenio-styles",
        onMousedown: _cache[4] || (_cache[4] = withModifiers(($event) => emit("close"), ["self"])),
        onKeydown: key
      }, [
        createBaseVNode("div", _hoisted_1, [
          createBaseVNode("header", null, [
            _cache[5] || (_cache[5] = createBaseVNode("div", { class: "title" }, [
              createBaseVNode("h2", null, "Choose a style"),
              createBaseVNode("p", null, "It decides how your song sounds, more than any other setting. It fills the brief; you can change every field after.")
            ], -1)),
            createBaseVNode("a", {
              class: "all",
              href: unref(hearUrl)(),
              target: "_blank",
              rel: "noopener noreferrer",
              title: "Opens Plenio’s demo page on GitHub: a whole song made from every style"
            }, "All " + toDisplayString(unref(STYLE_COUNT)) + " songs ↗", 9, _hoisted_2),
            createBaseVNode("button", {
              type: "button",
              class: "close",
              "aria-label": "Close",
              title: "Close",
              onClick: _cache[0] || (_cache[0] = ($event) => emit("close"))
            }, "✕")
          ]),
          createBaseVNode("div", _hoisted_3, [
            withDirectives(createBaseVNode("input", {
              ref_key: "search",
              ref: search,
              "onUpdate:modelValue": _cache[1] || (_cache[1] = ($event) => query.value = $event),
              type: "search",
              placeholder: "Find a style: jazz, 90 BPM, choir …",
              "aria-label": "Find a style"
            }, null, 512), [
              [vModelText, query.value]
            ]),
            createBaseVNode("div", _hoisted_4, [
              (openBlock(), createElementBlock(Fragment, null, renderList([["all", "All"], ["sung", "Sung"], ["instrumental", "Instrumental"]], ([value, label]) => {
                return createBaseVNode("button", {
                  key: value,
                  type: "button",
                  role: "radio",
                  "aria-checked": sung.value === value,
                  class: normalizeClass({ on: sung.value === value }),
                  onClick: ($event) => sung.value = value
                }, toDisplayString(label), 11, _hoisted_5);
              }), 64))
            ]),
            createBaseVNode("button", {
              type: "button",
              class: "surprise",
              onClick: surprise
            }, "Surprise me"),
            createBaseVNode("button", {
              type: "button",
              class: normalizeClass(["none", { on: !__props.chosen || __props.chosen === "none" }]),
              onClick: _cache[2] || (_cache[2] = ($event) => emit("pick", "none"))
            }, toDisplayString(__props.none ?? "No style, I describe it myself"), 3)
          ]),
          createBaseVNode("div", _hoisted_6, [
            createBaseVNode("nav", _hoisted_7, [
              (openBlock(true), createElementBlock(Fragment, null, renderList(families.value, ([name, styles]) => {
                return openBlock(), createElementBlock("button", {
                  key: name,
                  type: "button",
                  onClick: ($event) => toFamily(name)
                }, [
                  createTextVNode(toDisplayString(name) + " ", 1),
                  createBaseVNode("span", null, toDisplayString(styles.length), 1)
                ], 8, _hoisted_8);
              }), 128))
            ]),
            createBaseVNode("div", {
              ref_key: "list",
              ref: list,
              class: "list"
            }, [
              (openBlock(true), createElementBlock(Fragment, null, renderList(families.value, ([name, styles]) => {
                return openBlock(), createElementBlock("section", {
                  key: name,
                  "data-family": name
                }, [
                  createBaseVNode("h3", null, toDisplayString(name), 1),
                  createBaseVNode("div", _hoisted_10, [
                    (openBlock(true), createElementBlock(Fragment, null, renderList(styles, (style) => {
                      return openBlock(), createElementBlock("div", {
                        key: style.id,
                        class: normalizeClass(["tile", { on: style.id === __props.chosen }])
                      }, [
                        createBaseVNode("button", {
                          type: "button",
                          class: "take",
                          "aria-pressed": style.id === __props.chosen,
                          title: [unref(shortName)(style), unref(factsOf)(style), style.genre].filter(Boolean).join("\n"),
                          onClick: ($event) => emit("pick", style.id)
                        }, [
                          createBaseVNode("span", {
                            class: "art",
                            style: normalizeStyle(unref(coverStyle)(style.id, __props.sheet) ?? void 0)
                          }, [
                            !unref(hasDemo)(style.id) ? (openBlock(), createElementBlock("i", _hoisted_12, toDisplayString(initials(style.name)), 1)) : createCommentVNode("", true)
                          ], 4),
                          createBaseVNode("b", null, toDisplayString(unref(shortName)(style)), 1),
                          createBaseVNode("small", null, toDisplayString(unref(factsOf)({ ...style, group: "" })), 1)
                        ], 8, _hoisted_11),
                        unref(hasDemo)(style.id) ? (openBlock(), createBlock(_sfc_main$1, {
                          key: 0,
                          id: style.id,
                          name: unref(shortName)(style)
                        }, null, 8, ["id", "name"])) : createCommentVNode("", true),
                        heard.value === style.id ? (openBlock(), createElementBlock("a", {
                          key: 1,
                          class: "whole",
                          href: unref(hearUrl)(style.id),
                          target: "_blank",
                          rel: "noopener noreferrer",
                          title: "Opens Plenio’s demo page on GitHub with the whole song",
                          onClick: _cache[3] || (_cache[3] = //@ts-ignore
                          (...args) => unref(stopSample) && unref(stopSample)(...args))
                        }, "Whole song ↗", 8, _hoisted_13)) : createCommentVNode("", true)
                      ], 2);
                    }), 128))
                  ])
                ], 8, _hoisted_9);
              }), 128)),
              !count.value ? (openBlock(), createElementBlock("p", _hoisted_14, toDisplayString(__props.styles.length ? "No style fits. Try a word like “jazz”, or a tempo." : "The styles could not be read."), 1)) : createCommentVNode("", true)
            ], 512)
          ])
        ])
      ], 32);
    };
  }
});
const css = "/* The style choice (StyleWall.vue): the covers carry the picture, everything else stays quiet. */\n.plenio-styles { position: fixed; inset: 0; z-index: 10000; display: grid; place-items: center; padding: 24px; background: rgba(0, 0, 0, 0.72);\n  font: 14px/1.4 Inter, system-ui, -apple-system, 'Segoe UI', sans-serif; color: #fff; }\n.plenio-styles *, .plenio-styles { box-sizing: border-box; }\n.plenio-styles .box { width: min(1320px, 100%); height: min(900px, 100%); display: flex; flex-direction: column; overflow: hidden;\n  background: #111; border-radius: 14px; box-shadow: 0 24px 80px rgba(0, 0, 0, 0.6); }\n.plenio-styles header { display: flex; align-items: flex-start; gap: 20px; padding: 22px 26px 14px; }\n.plenio-styles .title { flex: 1; min-width: 0; }\n.plenio-styles h2 { margin: 0; font-size: 30px; line-height: 1.05; font-weight: 800; letter-spacing: -0.035em; color: #fff; }\n.plenio-styles header p { margin: 6px 0 0; color: #b5b5b5; font-size: 14px; }\n.plenio-styles button, .plenio-styles input { font: inherit; color: inherit; }\n.plenio-styles button { cursor: pointer; }\n.plenio-styles .all { flex: none; padding: 9px 14px; border-radius: 8px; background: #fff; color: #111; font-weight: 700; text-decoration: none; white-space: nowrap; }\n.plenio-styles .all:hover { background: #e6e6e6; }\n.plenio-styles .close { flex: none; width: 38px; height: 38px; border: 0; border-radius: 8px; background: transparent; font-size: 17px; }\n.plenio-styles .close:hover { background: #2a2a2a; }\n.plenio-styles .tools { display: flex; flex-wrap: wrap; gap: 8px; padding: 0 26px 14px; }\n.plenio-styles .tools > *, .plenio-styles .seg button { height: 38px; }\n.plenio-styles input[type='search'] { flex: 1 1 240px; min-width: 0; padding: 0 14px; border: 1px solid #3a3a3a; border-radius: 8px; background: #1b1b1b; outline: 0; }\n.plenio-styles .seg { display: flex; border: 1px solid #3a3a3a; border-radius: 8px; overflow: hidden; }\n.plenio-styles .seg button { height: 36px; padding: 0 14px; border: 0; background: transparent; color: #c9c9c9; }\n.plenio-styles .seg button.on { background: #fff; color: #111; font-weight: 700; }\n.plenio-styles .surprise, .plenio-styles .none { padding: 0 14px; border: 1px solid #3a3a3a; border-radius: 8px; background: transparent; white-space: nowrap; }\n.plenio-styles .surprise:hover, .plenio-styles .none:hover { background: #242424; }\n.plenio-styles .none.on { border-color: #fff; }\n.plenio-styles .columns { flex: 1; min-height: 0; display: grid; grid-template-columns: 190px minmax(0, 1fr); border-top: 1px solid #262626; }\n.plenio-styles nav, .plenio-styles .list { scrollbar-width: thin; scrollbar-color: #4a4a4a transparent; }\n.plenio-styles nav { overflow-y: auto; padding: 12px 10px 20px 18px; }\n.plenio-styles nav button { display: flex; justify-content: space-between; gap: 8px; width: 100%; padding: 5px 8px; border: 0; border-radius: 6px; background: transparent; color: #c9c9c9; text-align: left; font-size: 13px; }\n.plenio-styles nav button:hover { background: #242424; color: #fff; }\n.plenio-styles nav span { color: #8a8a8a; font-variant-numeric: tabular-nums; }\n.plenio-styles .list { overflow-y: auto; padding: 0 26px 26px 14px; }\n.plenio-styles h3 { position: sticky; top: 0; z-index: 1; margin: 0; padding: 16px 0 10px; background: #111; font-size: 18px; line-height: 1.1; font-weight: 750; letter-spacing: -0.02em; color: #fff; }\n.plenio-styles .grid { display: grid; grid-template-columns: repeat(auto-fill, minmax(138px, 1fr)); gap: 16px 12px; }\n.plenio-styles .tile { position: relative; min-width: 0; }\n.plenio-styles .take { display: block; width: 100%; padding: 0; border: 0; background: transparent; text-align: left; }\n.plenio-styles .art { display: grid; place-items: center; aspect-ratio: 1; margin-bottom: 7px; border-radius: 6px; background-color: #2a2a2a; background-repeat: no-repeat; }\n.plenio-styles .art i { font-style: normal; font-weight: 800; font-size: 34px; letter-spacing: -0.04em; color: #8a8a8a; }\n.plenio-styles .take b { display: block; font-size: 13.5px; line-height: 1.2; font-weight: 700; overflow-wrap: anywhere; }\n.plenio-styles .take small { display: block; margin-top: 2px; color: #a0a0a0; font-size: 12px; line-height: 1.25; }\n.plenio-styles .take:hover .art { outline: 2px solid #9a9a9a; outline-offset: 2px; }\n.plenio-styles .tile.on .art { outline: 3px solid #fff; outline-offset: 2px; }\n.plenio-styles .tile.on b::after { content: ' ✓'; }\n.plenio-styles :focus-visible { outline: 2px solid #6db3ff; outline-offset: 2px; }\n.plenio-styles .listen { --played: 0%; position: absolute; left: 6px; top: 6px; padding: 4px 8px; border: 0; border-radius: 5px; background: rgba(0, 0, 0, 0.74); color: #fff; font-size: 12px; line-height: 1.4; font-weight: 700; text-decoration: none; opacity: 0.75; }\n.plenio-styles .listen span { display: none; }\n.plenio-styles .tile:hover .listen, .plenio-styles .listen:focus-visible, .plenio-styles .listen:not(.idle) { opacity: 1; }\n.plenio-styles .tile:hover .listen span, .plenio-styles .listen:focus-visible span, .plenio-styles .listen:not(.idle) span { display: inline; }\n.plenio-styles .listen:hover { background: #fff; color: #111; }\n.plenio-styles .listen.playing { background: linear-gradient(90deg, #ffc94d var(--played), #fff var(--played)); color: #111; }\n.plenio-styles .tile:has(.listen.playing) .art { outline: 3px solid #ffc94d; outline-offset: 2px; }\n.plenio-styles .whole { position: absolute; left: 6px; top: 36px; padding: 4px 8px; border-radius: 5px; background: rgba(0, 0, 0, 0.74); color: #fff; font-size: 12px; font-weight: 700; text-decoration: none; }\n.plenio-styles .whole:hover { background: #fff; color: #111; }\n@media (hover: none) { .plenio-styles .listen { opacity: 1; padding: 8px 11px; } .plenio-styles .whole { top: 46px; padding: 8px 11px; } }\n/* the same button in the forms of the player and the plug-in, beside *Change style* */\n.do .listen.playing { background: linear-gradient(90deg, #ffc94d var(--played), #fff var(--played)) !important; color: #111 !important; }\n.plenio-styles .empty { padding: 40px 0; color: #b5b5b5; }\n@media (max-width: 760px) {\n  .plenio-styles { padding: 0; }\n  .plenio-styles .box { height: 100%; border-radius: 0; }\n  .plenio-styles header { flex-wrap: wrap; gap: 10px; padding: 16px 16px 12px; }\n  .plenio-styles .title { flex: 1 1 calc(100% - 60px); }\n  .plenio-styles .close { order: 1; }\n  .plenio-styles .all { order: 2; }\n  .plenio-styles .title { order: 0; }\n  .plenio-styles h2 { font-size: 25px; }\n  .plenio-styles .tools { padding: 0 16px 12px; }\n  .plenio-styles .columns { grid-template-columns: minmax(0, 1fr); grid-template-rows: auto minmax(0, 1fr); }\n  .plenio-styles nav { display: flex; gap: 4px; overflow-x: auto; padding: 8px 12px; border-bottom: 1px solid #262626; }\n  .plenio-styles nav button { width: auto; flex: none; border: 1px solid #333; }\n  .plenio-styles .list { padding: 0 16px 24px; }\n  .plenio-styles .grid { grid-template-columns: repeat(auto-fill, minmax(104px, 1fr)); gap: 14px 10px; }\n}\n";
function openStyleWall(props, pick) {
  if (!document.getElementById("plenio-style-wall")) {
    const style = document.createElement("style");
    style.id = "plenio-style-wall";
    style.textContent = css;
    document.head.append(style);
  }
  const host = document.createElement("div");
  document.body.append(host);
  const close = () => {
    app.unmount();
    host.remove();
  };
  const app = createApp(_sfc_main, {
    ...props,
    onClose: close,
    onPick: (id) => {
      close();
      pick(id);
    }
  });
  app.mount(host);
  return close;
}
export {
  openStyleWall
};
