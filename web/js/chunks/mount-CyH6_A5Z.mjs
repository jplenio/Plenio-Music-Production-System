import { d as defineComponent, o as onMounted, c as createElementBlock, b as createBaseVNode, t as toDisplayString, e as createCommentVNode, j as createTextVNode, f as withModifiers, w as withDirectives, v as vModelText, g as ref, h as computed, i as openBlock, l as watch, a as onBeforeUnmount, F as Fragment, r as renderList, u as unref, n as normalizeClass, m as createBlock, p as reactive, q as vModelSelect, k as createApp, s as h } from "./runtime-dom.esm-bundler-slfMJGuq.mjs";
import { P as PlenioApiError, a as accessSteps, l as listRecords, s as startStep, e as extrasShown, f as formatBytes, h as homeModels, H as HOME_TEMPLATES, t as testView, w as wantedTemplates, b as planRows, c as planTotals, E as EXTRAS, d as extraView, S as STEP_TITLES, g as STEPS, j as HOME_LINKS, r as rowView } from "./main-sgIGlZAn.mjs";
const setupCss = "/* Plenio Setup in ComfyUI's sidebar. Scoped by .plenio-setup; colours from ComfyUI's own variables. */\n.plenio-setup {\n  display: flex;\n  flex-direction: column;\n  gap: 10px;\n  padding: 12px;\n  font-size: 13px;\n  color: var(--fg-color, #ddd);\n  overflow-y: auto;\n  height: 100%;\n  box-sizing: border-box;\n}\n.plenio-setup header {\n  display: flex;\n  align-items: baseline;\n  gap: 8px;\n}\n.plenio-setup h2 {\n  margin: 0;\n  font-size: 16px;\n}\n.plenio-setup .version,\n.plenio-setup .hint {\n  color: var(--descrip-text, #999);\n  font-size: 12px;\n}\n.plenio-setup .steps {\n  display: flex;\n  flex-wrap: wrap;\n  gap: 4px;\n}\n.plenio-setup .steps button {\n  font-size: 12px;\n  padding: 2px 8px;\n  border-radius: 10px;\n  border: 1px solid var(--border-color, #555);\n  background: none;\n  color: inherit;\n  cursor: pointer;\n}\n.plenio-setup .steps button.current {\n  background: var(--comfy-menu-secondary-bg, #333);\n  font-weight: 600;\n}\n.plenio-setup section {\n  display: flex;\n  flex-direction: column;\n  gap: 8px;\n}\n.plenio-setup button {\n  padding: 4px 12px;\n  border-radius: 6px;\n  border: 1px solid var(--border-color, #555);\n  background: var(--comfy-input-bg, #222);\n  color: inherit;\n  cursor: pointer;\n}\n.plenio-setup button:disabled {\n  opacity: 0.5;\n  cursor: default;\n}\n.plenio-setup button.primary {\n  align-self: flex-start;\n  background: var(--p-primary-color, #3b82f6);\n  border-color: transparent;\n  color: var(--p-primary-contrast-color, #fff);\n}\n.plenio-setup .row {\n  display: flex;\n  flex-wrap: wrap;\n  align-items: center;\n  gap: 6px 10px;\n  padding: 8px;\n  border: 1px solid var(--border-color, #444);\n  border-radius: 6px;\n}\n.plenio-setup .row.focus {\n  border-color: var(--p-primary-color, #3b82f6);\n}\n.plenio-setup .row .what {\n  display: flex;\n  flex-direction: column;\n  gap: 2px;\n  flex: 1 1 200px;\n  min-width: 0;\n}\n.plenio-setup .row progress {\n  width: 100%;\n}\n.plenio-setup .state.ok {\n  color: #4ade80;\n}\n.plenio-setup .state.warn,\n.plenio-setup .warn {\n  color: #fbbf24;\n}\n.plenio-setup .state.error,\n.plenio-setup .error {\n  color: #f87171;\n}\n.plenio-setup .ok {\n  color: #4ade80;\n}\n.plenio-setup .findings {\n  margin: 0;\n  padding-left: 16px;\n  display: flex;\n  flex-direction: column;\n  gap: 6px;\n}\n.plenio-setup .choice,\n.plenio-setup .folder {\n  display: flex;\n  gap: 6px;\n  align-items: center;\n}\n.plenio-setup .choice {\n  align-items: baseline;\n}\n.plenio-setup .choice .about {\n  display: block;\n}\n.plenio-setup .choice .cost.installed {\n  color: #4ade80;\n}\n.plenio-setup select {\n  max-width: 100%;\n  background: var(--comfy-input-bg, #222);\n  color: inherit;\n  border: 1px solid var(--border-color, #555);\n  border-radius: 4px;\n}\n.plenio-setup .go {\n  display: flex;\n  flex-direction: column;\n  gap: 6px;\n}\n.plenio-access {\n  border: 1px solid var(--p-primary-color, #3b82f6);\n  border-radius: 8px;\n  padding: 10px;\n  display: flex;\n  flex-direction: column;\n  gap: 6px;\n}\n.plenio-access header {\n  display: flex;\n  justify-content: space-between;\n}\n.plenio-access .close {\n  background: none;\n  border: none;\n  font-size: 18px;\n}\n.plenio-access ol {\n  margin: 0;\n  padding-left: 18px;\n  display: flex;\n  flex-direction: column;\n  gap: 8px;\n}\n.plenio-access .mark {\n  display: inline-block;\n  width: 1.2em;\n}\n.plenio-access form {\n  display: flex;\n  gap: 6px;\n}\n.plenio-access input {\n  flex: 1;\n  min-width: 0;\n  background: var(--comfy-input-bg, #222);\n  color: inherit;\n  border: 1px solid var(--border-color, #555);\n  border-radius: 4px;\n  padding: 3px 6px;\n}\n.plenio-setup audio {\n  width: 100%;\n}\n.plenio-setup .go.two {\n  flex-direction: row;\n  flex-wrap: wrap;\n}\n.plenio-setup .go button {\n  text-align: left;\n}\n.plenio-setup .recent {\n  display: flex;\n  flex-direction: column;\n  gap: 2px;\n}\n.plenio-setup .links {\n  display: flex;\n  flex-wrap: wrap;\n  gap: 4px 12px;\n  font-size: 12px;\n}\n.plenio-setup .links a {\n  color: var(--p-primary-color, #60a5fa);\n}\n.plenio-setup button.link {\n  background: none;\n  border: none;\n  padding: 0 2px;\n  color: var(--p-primary-color, #60a5fa);\n  text-align: left;\n}\n.plenio-setup .report pre {\n  white-space: pre-wrap;\n  max-height: 240px;\n  overflow: auto;\n  font-size: 11px;\n  background: var(--comfy-input-bg, #1a1a1a);\n  padding: 6px;\n}\n.plenio-setup .report-button {\n  align-self: flex-start;\n  font-size: 12px;\n}\n.plenio-setup .access code {\n  word-break: break-all;\n  user-select: all;\n}\n.plenio-setup .access input {\n  flex: 1;\n  min-width: 0;\n  background: var(--comfy-input-bg, #222);\n  color: inherit;\n  border: 1px solid var(--border-color, #555);\n  border-radius: 4px;\n  padding: 3px 6px;\n}\n.plenio-setup .tokens {\n  margin: 0;\n  padding-left: 16px;\n}\n";
async function call(fetcher, route, method = "GET", body) {
  const response = await fetcher.fetchApi(route, {
    method,
    ...body === void 0 ? {} : { headers: { "Content-Type": "application/json" }, body: JSON.stringify(body) }
  });
  const data = await response.json().catch(() => ({}));
  if (!response.ok) {
    const error = data?.error ?? {};
    throw new PlenioApiError(error.message ?? `Request failed (${response.status})`, error.hint ?? null);
  }
  return data;
}
const setupApi = {
  plan: (f) => call(f, "/plenio/setup/plan"),
  state: (f) => call(f, "/plenio/setup/state"),
  saveState: (f, change) => call(f, "/plenio/setup/state", "POST", change),
  findings: (f) => call(f, "/plenio/setup/findings"),
  folders: (f) => call(f, "/plenio/setup/folders"),
  download: (f, variants, folders = {}) => call(f, "/plenio/setup/downloads", "POST", { variants, folders }),
  pause: (f, id) => call(f, `/plenio/setup/downloads/${encodeURIComponent(id)}/pause`, "POST", {}),
  resume: (f, id) => call(f, `/plenio/setup/downloads/${encodeURIComponent(id)}/resume`, "POST", {}),
  cancel: (f, id) => call(f, `/plenio/setup/downloads/${encodeURIComponent(id)}`, "DELETE"),
  check: (f, variant) => call(f, "/plenio/setup/check", "POST", { variant }),
  saveToken: (f, token) => call(f, "/plenio/setup/hub-token", "POST", { token }),
  report: (f, workflow, error) => call(f, "/plenio/setup/report", "POST", { workflow, error }),
  reportZip: async (f, workflow, error) => {
    const response = await f.fetchApi("/plenio/setup/report", {
      method: "POST",
      headers: { "Content-Type": "application/json" },
      body: JSON.stringify({ workflow, error, download: true })
    });
    if (!response.ok) throw new PlenioApiError(`The report could not be made (${response.status})`);
    return response.blob();
  },
  tokens: (f) => call(f, "/plenio/setup/tokens"),
  makeToken: (f, name) => call(f, "/plenio/setup/tokens", "POST", { name }),
  revokeToken: (f, id) => call(f, `/plenio/setup/tokens/${encodeURIComponent(id)}`, "DELETE"),
  testSong: (f) => call(f, "/plenio/setup/test-song", "POST", {}),
  job: (f, id) => call(f, `/plenio/api/v1/jobs/${encodeURIComponent(id)}?wait=20`)
};
const _hoisted_1$1 = {
  class: "plenio-access",
  role: "dialog",
  "aria-label": "This model needs your OK on Hugging Face"
};
const _hoisted_2$1 = {
  key: 0,
  class: "hint"
};
const _hoisted_3$1 = { class: "mark" };
const _hoisted_4$1 = ["href"];
const _hoisted_5$1 = { class: "mark" };
const _hoisted_6$1 = ["href"];
const _hoisted_7$1 = ["disabled"];
const _hoisted_8$1 = { class: "mark" };
const _hoisted_9$1 = ["disabled"];
const _hoisted_10$1 = {
  key: 0,
  class: "hint"
};
const _hoisted_11$1 = {
  key: 1,
  class: "error",
  role: "alert"
};
const _sfc_main$1 = /* @__PURE__ */ defineComponent({
  __name: "AccessDialog",
  props: {
    fetcher: {},
    variant: {}
  },
  emits: ["close", "ready"],
  setup(__props, { emit: __emit }) {
    const props = __props;
    const emit = __emit;
    const check = ref(null);
    const token = ref("");
    const busy = ref(false);
    const error = ref(null);
    const steps = computed(() => accessSteps(check.value));
    function message(reason) {
      if (reason instanceof PlenioApiError) return reason.hint ? `${reason.message} ${reason.hint}` : reason.message;
      return reason instanceof Error ? reason.message : String(reason);
    }
    function mark(done) {
      return done === true ? "✓" : done === false ? "✕" : "○";
    }
    async function probe() {
      busy.value = true;
      try {
        check.value = await setupApi.check(props.fetcher, props.variant);
        error.value = null;
        if (check.value.step === "ready") emit("ready", props.variant);
      } catch (reason) {
        error.value = message(reason);
      } finally {
        busy.value = false;
      }
    }
    async function saveToken() {
      busy.value = true;
      try {
        await setupApi.saveToken(props.fetcher, token.value.trim());
        token.value = "";
        error.value = null;
      } catch (reason) {
        error.value = message(reason);
      } finally {
        busy.value = false;
      }
      await probe();
    }
    onMounted(() => void probe());
    return (_ctx, _cache) => {
      return openBlock(), createElementBlock("div", _hoisted_1$1, [
        createBaseVNode("header", null, [
          _cache[2] || (_cache[2] = createBaseVNode("strong", null, "This model needs your OK on Hugging Face", -1)),
          createBaseVNode("button", {
            class: "close",
            "aria-label": "Close",
            onClick: _cache[0] || (_cache[0] = ($event) => emit("close"))
          }, "×")
        ]),
        check.value && check.value.step !== "ready" ? (openBlock(), createElementBlock("p", _hoisted_2$1, toDisplayString(check.value.message), 1)) : createCommentVNode("", true),
        createBaseVNode("ol", null, [
          createBaseVNode("li", null, [
            createBaseVNode("span", _hoisted_3$1, toDisplayString(mark(steps.value.accept)), 1),
            _cache[3] || (_cache[3] = createTextVNode(" Open the model's page and accept its terms. ", -1)),
            check.value?.page ? (openBlock(), createElementBlock("a", {
              key: 0,
              href: check.value.page,
              target: "_blank",
              rel: "noopener"
            }, "Open the page", 8, _hoisted_4$1)) : createCommentVNode("", true),
            _cache[4] || (_cache[4] = createBaseVNode("p", { class: "hint" }, "You need a free Hugging Face account. The makers see your user name and e-mail.", -1))
          ]),
          createBaseVNode("li", null, [
            createBaseVNode("span", _hoisted_5$1, toDisplayString(mark(steps.value.token)), 1),
            _cache[5] || (_cache[5] = createTextVNode(" Give this computer a token that may read it. ", -1)),
            check.value?.token_page ? (openBlock(), createElementBlock("a", {
              key: 0,
              href: check.value.token_page,
              target: "_blank",
              rel: "noopener"
            }, "Open the token page", 8, _hoisted_6$1)) : createCommentVNode("", true),
            _cache[6] || (_cache[6] = createBaseVNode("p", { class: "hint" }, ' Create a token of type "Read" (or fine-grained with "Read access to contents of all public gated repos you can access"), then paste it here: ', -1)),
            createBaseVNode("form", {
              onSubmit: withModifiers(saveToken, ["prevent"])
            }, [
              withDirectives(createBaseVNode("input", {
                "onUpdate:modelValue": _cache[1] || (_cache[1] = ($event) => token.value = $event),
                type: "password",
                autocomplete: "off",
                placeholder: "hf_…",
                "aria-label": "Hugging Face token"
              }, null, 512), [
                [vModelText, token.value]
              ]),
              createBaseVNode("button", {
                type: "submit",
                disabled: busy.value || !token.value.trim()
              }, "Save", 8, _hoisted_7$1)
            ], 32)
          ]),
          createBaseVNode("li", null, [
            createBaseVNode("span", _hoisted_8$1, toDisplayString(steps.value.pending ? "…" : "○"), 1),
            createBaseVNode("button", {
              class: "primary",
              disabled: busy.value,
              onClick: probe
            }, "Check and download", 8, _hoisted_9$1),
            steps.value.pending ? (openBlock(), createElementBlock("p", _hoisted_10$1, "Your request is with the model's makers. This can take days.")) : createCommentVNode("", true)
          ])
        ]),
        error.value ? (openBlock(), createElementBlock("p", _hoisted_11$1, toDisplayString(error.value), 1)) : createCommentVNode("", true)
      ]);
    };
  }
});
const _hoisted_1 = { class: "plenio-setup" };
const _hoisted_2 = {
  key: 0,
  class: "version"
};
const _hoisted_3 = { class: "steps" };
const _hoisted_4 = ["onClick"];
const _hoisted_5 = {
  key: 0,
  class: "error",
  role: "alert"
};
const _hoisted_6 = {
  key: 1,
  class: "hint"
};
const _hoisted_7 = { key: 2 };
const _hoisted_8 = { class: "line" };
const _hoisted_9 = { class: "hint" };
const _hoisted_10 = {
  key: 0,
  class: "findings"
};
const _hoisted_11 = ["onClick"];
const _hoisted_12 = ["href"];
const _hoisted_13 = {
  key: 1,
  class: "ok"
};
const _hoisted_14 = { key: 3 };
const _hoisted_15 = ["checked", "onChange"];
const _hoisted_16 = ["checked", "onChange"];
const _hoisted_17 = { class: "hint about" };
const _hoisted_18 = { key: 4 };
const _hoisted_19 = { class: "line" };
const _hoisted_20 = {
  key: 0,
  class: "warn"
};
const _hoisted_21 = {
  key: 1,
  class: "warn"
};
const _hoisted_22 = {
  key: 2,
  class: "warn"
};
const _hoisted_23 = { class: "what" };
const _hoisted_24 = ["value", "onChange"];
const _hoisted_25 = ["value"];
const _hoisted_26 = { class: "hint" };
const _hoisted_27 = { class: "hint" };
const _hoisted_28 = {
  key: 3,
  class: "folders"
};
const _hoisted_29 = ["onUpdate:modelValue"];
const _hoisted_30 = ["value"];
const _hoisted_31 = ["disabled"];
const _hoisted_32 = { key: 5 };
const _hoisted_33 = { class: "what" };
const _hoisted_34 = { class: "hint" };
const _hoisted_35 = ["value"];
const _hoisted_36 = { class: "hint" };
const _hoisted_37 = ["disabled", "onClick"];
const _hoisted_38 = ["disabled"];
const _hoisted_39 = { key: 6 };
const _hoisted_40 = ["src"];
const _hoisted_41 = {
  key: 2,
  class: "findings"
};
const _hoisted_42 = ["disabled"];
const _hoisted_43 = {
  key: 7,
  class: "home"
};
const _hoisted_44 = { class: "go" };
const _hoisted_45 = ["title", "onClick"];
const _hoisted_46 = { class: "go two" };
const _hoisted_47 = {
  key: 1,
  class: "recent"
};
const _hoisted_48 = ["onClick"];
const _hoisted_49 = { class: "hint" };
const _hoisted_50 = {
  key: 0,
  class: "warn"
};
const _hoisted_51 = { class: "tokens" };
const _hoisted_52 = ["onClick"];
const _hoisted_53 = ["disabled"];
const _hoisted_54 = { class: "links" };
const _hoisted_55 = ["href"];
const _hoisted_56 = {
  key: 8,
  class: "report",
  "aria-label": "Problem report"
};
const _hoisted_57 = { class: "go two" };
const _sfc_main = /* @__PURE__ */ defineComponent({
  __name: "SetupPanel",
  props: {
    fetcher: {},
    onDownloads: { type: Function },
    openTemplate: { type: Function },
    openPlayer: { type: Function },
    openContinue: { type: Function },
    problemContext: { type: Function },
    focus: {}
  },
  setup(__props) {
    const props = __props;
    const state = ref(null);
    const version = ref("");
    const plan = ref(null);
    const findings = ref(null);
    const folders = ref({});
    const target = reactive({});
    const choices = reactive({});
    const downloads = reactive({});
    const step = ref("computer");
    const error = ref(null);
    const busy = ref(false);
    const access = ref(null);
    const arrived = reactive(/* @__PURE__ */ new Set());
    let unsubscribe = null;
    const recent = ref([]);
    const report = ref(null);
    const tokens = ref([]);
    const remote = ref("");
    const tokenName = ref("");
    const madeToken = ref(null);
    async function loadTokens() {
      try {
        const answer = await setupApi.tokens(props.fetcher);
        tokens.value = answer.tokens;
        remote.value = answer.remote;
      } catch (reason) {
        error.value = message(reason);
      }
    }
    async function makeToken() {
      try {
        const made = await setupApi.makeToken(props.fetcher, tokenName.value);
        madeToken.value = made.token;
        tokenName.value = "";
        await loadTokens();
      } catch (reason) {
        error.value = message(reason);
      }
    }
    async function revokeToken(id) {
      try {
        await setupApi.revokeToken(props.fetcher, id);
        await loadTokens();
      } catch (reason) {
        error.value = message(reason);
      }
    }
    function when(seconds) {
      return seconds ? new Date(seconds * 1e3).toLocaleString() : "never";
    }
    async function previewReport() {
      try {
        const context = props.problemContext();
        report.value = (await setupApi.report(props.fetcher, context.workflow, context.error)).files;
      } catch (reason) {
        error.value = message(reason);
      }
    }
    async function saveReport() {
      try {
        const context = props.problemContext();
        const blob = await setupApi.reportZip(props.fetcher, context.workflow, context.error);
        const link = document.createElement("a");
        link.href = URL.createObjectURL(blob);
        link.download = "plenio-report.zip";
        link.click();
        setTimeout(() => URL.revokeObjectURL(link.href), 1e4);
      } catch (reason) {
        error.value = message(reason);
      }
    }
    const models = computed(() => plan.value ? homeModels(plan.value, templates.value) : null);
    const shownTemplates = computed(() => HOME_TEMPLATES.filter((t) => allTemplates.value.includes(t.template)));
    async function loadRecent() {
      try {
        recent.value = (await listRecords(props.fetcher)).filter((row) => row.audio).slice(0, 5);
      } catch {
        recent.value = [];
      }
    }
    watch(step, (now) => {
      if (now === "go") void loadRecent();
    });
    const testJob = ref(null);
    const testRefused = ref(null);
    const testing = ref(false);
    const test = computed(() => testView(testJob.value, testRefused.value));
    let following = true;
    async function runTest() {
      testing.value = true;
      testRefused.value = null;
      testJob.value = null;
      try {
        let job = await setupApi.testSong(props.fetcher);
        testJob.value = job;
        while (following && !["succeeded", "failed", "cancelled"].includes(job.status)) {
          job = await setupApi.job(props.fetcher, job.id);
          testJob.value = job;
        }
      } catch (reason) {
        testRefused.value = reason instanceof PlenioApiError ? { message: reason.message, hint: reason.hint } : { message: message(reason) };
      } finally {
        testing.value = false;
      }
    }
    function message(reason) {
      if (reason instanceof PlenioApiError) return reason.hint ? `${reason.message} ${reason.hint}` : reason.message;
      return reason instanceof Error ? reason.message : String(reason);
    }
    const templates = computed(() => state.value ? wantedTemplates(state.value) : []);
    const extras = computed(() => extrasShown(state.value?.extras ?? [], props.focus));
    const rows = computed(() => plan.value && state.value ? planRows(plan.value, templates.value, extras.value, choices) : []);
    const totals = computed(() => planTotals(rows.value));
    const optionalParts = computed(
      () => EXTRAS.map((extra) => ({ ...extra, view: plan.value ? extraView(plan.value, templates.value, extra.id) : { state: "unused", line: "" } }))
    );
    const allTemplates = computed(() => (plan.value?.templates ?? []).map((t) => t.template));
    const blocked = computed(() => plan.value?.policy.offline || plan.value?.policy.downloads === "off");
    async function load() {
      try {
        const [answer, view2, found, where] = await Promise.all([
          setupApi.state(props.fetcher),
          setupApi.plan(props.fetcher),
          setupApi.findings(props.fetcher),
          setupApi.folders(props.fetcher)
        ]);
        state.value = answer.state;
        version.value = answer.version;
        plan.value = view2;
        findings.value = found;
        folders.value = where.folders;
        for (const item of view2.downloads) downloads[item.id] = item;
        step.value = props.focus ? "plan" : startStep(answer.state, rows.value);
        error.value = null;
      } catch (reason) {
        error.value = message(reason);
      }
    }
    async function refreshPlan() {
      try {
        plan.value = await setupApi.plan(props.fetcher);
      } catch (reason) {
        error.value = message(reason);
      }
    }
    async function save(change) {
      try {
        const answer = await setupApi.saveState(props.fetcher, change);
        state.value = answer.state;
      } catch (reason) {
        error.value = message(reason);
      }
    }
    function go(next) {
      step.value = next;
      void save({ step: next, ...next === "go" ? { done: true } : {} });
    }
    function toggleTemplate(title, on) {
      if (!state.value) return;
      const current = new Set(wantedTemplates(state.value));
      if (on) current.add(title);
      else current.delete(title);
      void save({ templates: allTemplates.value.filter((t) => current.has(t)) });
    }
    function toggleExtra(id, on) {
      if (!state.value) return;
      const current = new Set(state.value.extras);
      if (on) current.add(id);
      else current.delete(id);
      void save({ extras: EXTRAS.map((e) => e.id).filter((e) => current.has(e)) });
    }
    async function start(variants) {
      if (!variants.length) return;
      busy.value = true;
      try {
        const answer = await setupApi.download(props.fetcher, variants, { ...target });
        for (const item of answer.downloads) downloads[item.id] = item;
        error.value = null;
        const fetched = rows.value.filter((row) => variants.includes(row.variant.id)).map((row) => row.component);
        const wanted = extrasShown(state.value?.extras ?? [], ...fetched);
        if (wanted.length !== (state.value?.extras ?? []).length) await save({ extras: wanted });
        if (step.value === "plan") go("downloads");
      } catch (reason) {
        error.value = message(reason);
      } finally {
        busy.value = false;
      }
    }
    async function act(action, variant) {
      try {
        if (action === "download" || action === "retry") return await start([variant]);
        if (action === "access") {
          access.value = variant;
          return;
        }
        const call2 = { pause: setupApi.pause, resume: setupApi.resume, cancel: setupApi.cancel }[action];
        const answer = await call2(props.fetcher, variant);
        downloads[answer.download.id] = answer.download;
      } catch (reason) {
        error.value = message(reason);
      }
    }
    const ACTION_LABELS = {
      download: "Download",
      pause: "Pause",
      resume: "Resume",
      cancel: "Cancel",
      retry: "Try again",
      access: "What to do"
    };
    function view(row) {
      const download = downloads[row.variant.id];
      const installed = row.variant.installed || arrived.has(row.variant.id);
      return rowView(installed, download?.state === "installed" ? void 0 : download);
    }
    function cardLine() {
      const computer = findings.value?.computer;
      const gpu = (computer?.devices ?? []).filter((d) => d.kind !== "cpu").sort((a, b) => (b.total_bytes ?? 0) - (a.total_bytes ?? 0))[0];
      const parts = [
        gpu ? `${gpu.name} · ${formatBytes(gpu.total_bytes ?? 0)}` : "no graphics card",
        computer?.ram_total_bytes ? `${formatBytes(computer.ram_total_bytes)} RAM` : "",
        computer?.disk_free_bytes != null ? `${formatBytes(computer.disk_free_bytes)} free on the models drive` : ""
      ];
      return parts.filter(Boolean).join(" · ");
    }
    const attention = computed(() => (findings.value?.findings ?? []).filter((f) => f.severity !== "ok"));
    const allInstalled = computed(() => rows.value.length > 0 && rows.value.every((r) => r.variant.installed || arrived.has(r.variant.id)));
    function copy(text) {
      void navigator.clipboard?.writeText(text);
    }
    watch(
      () => Object.values(downloads).map((d) => d.state).join(","),
      (now, before) => {
        if (now !== before && now.includes("installed")) void refreshPlan();
      }
    );
    onMounted(() => {
      unsubscribe = props.onDownloads((item) => {
        downloads[item.id] = item;
        if (item.state === "installed") arrived.add(item.id);
        else arrived.delete(item.id);
      });
      void load().then(() => {
        if (step.value === "go") void loadRecent();
      });
    });
    onBeforeUnmount(() => {
      following = false;
      unsubscribe?.();
    });
    return (_ctx, _cache) => {
      return openBlock(), createElementBlock("div", _hoisted_1, [
        createBaseVNode("header", null, [
          _cache[15] || (_cache[15] = createBaseVNode("h2", null, "Plenio Setup", -1)),
          version.value ? (openBlock(), createElementBlock("span", _hoisted_2, toDisplayString(version.value), 1)) : createCommentVNode("", true)
        ]),
        createBaseVNode("nav", _hoisted_3, [
          (openBlock(true), createElementBlock(Fragment, null, renderList(unref(STEPS), (name, index) => {
            return openBlock(), createElementBlock("button", {
              key: name,
              class: normalizeClass({ current: step.value === name }),
              onClick: ($event) => go(name)
            }, toDisplayString(index + 1) + " " + toDisplayString(unref(STEP_TITLES)[name]), 11, _hoisted_4);
          }), 128))
        ]),
        error.value ? (openBlock(), createElementBlock("p", _hoisted_5, toDisplayString(error.value), 1)) : createCommentVNode("", true),
        !state.value && !error.value ? (openBlock(), createElementBlock("p", _hoisted_6, "Reading this computer…")) : createCommentVNode("", true),
        state.value && step.value === "computer" ? (openBlock(), createElementBlock("section", _hoisted_7, [
          createBaseVNode("p", _hoisted_8, toDisplayString(cardLine()), 1),
          createBaseVNode("p", _hoisted_9, "ComfyUI " + toDisplayString(findings.value?.computer.comfyui) + " · " + toDisplayString(findings.value?.computer.platform), 1),
          attention.value.length ? (openBlock(), createElementBlock("ul", _hoisted_10, [
            (openBlock(true), createElementBlock(Fragment, null, renderList(attention.value, (item) => {
              return openBlock(), createElementBlock("li", {
                key: item.id + item.text,
                class: normalizeClass(item.severity)
              }, [
                createBaseVNode("span", null, toDisplayString(item.text), 1),
                item.fix?.action === "copy" ? (openBlock(), createElementBlock("button", {
                  key: 0,
                  onClick: ($event) => copy(item.fix.payload.text)
                }, toDisplayString(item.fix.label), 9, _hoisted_11)) : item.fix?.action === "open_url" ? (openBlock(), createElementBlock("a", {
                  key: 1,
                  href: item.fix.payload.url,
                  target: "_blank",
                  rel: "noopener"
                }, toDisplayString(item.fix.label), 9, _hoisted_12)) : createCommentVNode("", true)
              ], 2);
            }), 128))
          ])) : (openBlock(), createElementBlock("p", _hoisted_13, "Nothing on this computer needs attention.")),
          createBaseVNode("button", {
            class: "primary",
            onClick: _cache[0] || (_cache[0] = ($event) => go("wants"))
          }, "Next")
        ])) : createCommentVNode("", true),
        state.value && step.value === "wants" ? (openBlock(), createElementBlock("section", _hoisted_14, [
          _cache[16] || (_cache[16] = createBaseVNode("p", { class: "hint" }, "Setup plans the files for what you tick. You can change it later.", -1)),
          (openBlock(true), createElementBlock(Fragment, null, renderList(allTemplates.value, (title) => {
            return openBlock(), createElementBlock("label", {
              key: title,
              class: "choice"
            }, [
              createBaseVNode("input", {
                type: "checkbox",
                checked: templates.value.includes(title),
                onChange: ($event) => toggleTemplate(title, $event.target.checked)
              }, null, 40, _hoisted_15),
              createTextVNode(" " + toDisplayString(title), 1)
            ]);
          }), 128)),
          _cache[17] || (_cache[17] = createBaseVNode("p", { class: "hint" }, "Optional parts - the songs are made without them too, and each can be added later:", -1)),
          (openBlock(true), createElementBlock(Fragment, null, renderList(optionalParts.value, (extra) => {
            return openBlock(), createElementBlock("label", {
              key: extra.id,
              class: "choice"
            }, [
              createBaseVNode("input", {
                type: "checkbox",
                checked: state.value.extras.includes(extra.id),
                onChange: ($event) => toggleExtra(extra.id, $event.target.checked)
              }, null, 40, _hoisted_16),
              createBaseVNode("span", null, [
                createTextVNode(toDisplayString(extra.label), 1),
                extra.view.line ? (openBlock(), createElementBlock("span", {
                  key: 0,
                  class: normalizeClass(["cost", extra.view.state])
                }, " · " + toDisplayString(extra.view.line), 3)) : createCommentVNode("", true),
                createBaseVNode("span", _hoisted_17, toDisplayString(extra.about), 1)
              ])
            ]);
          }), 128)),
          createBaseVNode("button", {
            class: "primary",
            onClick: _cache[1] || (_cache[1] = ($event) => go("plan"))
          }, "Next")
        ])) : createCommentVNode("", true),
        state.value && step.value === "plan" ? (openBlock(), createElementBlock("section", _hoisted_18, [
          createBaseVNode("p", _hoisted_19, toDisplayString(rows.value.length) + " files · " + toDisplayString(totals.value.files) + " to download · " + toDisplayString(unref(formatBytes)(totals.value.bytes)), 1),
          totals.value.nonCommercial.length ? (openBlock(), createElementBlock("p", _hoisted_20, "Non-commercial licence: " + toDisplayString(totals.value.nonCommercial.join(", ")) + ".", 1)) : createCommentVNode("", true),
          plan.value?.policy.offline ? (openBlock(), createElementBlock("p", _hoisted_21, "Offline mode is on: Setup fetches nothing. Place the files as each row says.")) : plan.value?.policy.downloads === "off" ? (openBlock(), createElementBlock("p", _hoisted_22, "Downloads are switched off in config.toml ([models] downloads).")) : createCommentVNode("", true),
          (openBlock(true), createElementBlock(Fragment, null, renderList(rows.value, (row) => {
            return openBlock(), createElementBlock("div", {
              key: row.component,
              class: normalizeClass(["row", { focus: __props.focus === row.component }])
            }, [
              createBaseVNode("div", _hoisted_23, [
                createBaseVNode("strong", null, toDisplayString(row.title), 1),
                row.variants.length > 1 ? (openBlock(), createElementBlock("select", {
                  key: 0,
                  value: row.variant.id,
                  onChange: ($event) => choices[row.component] = $event.target.value
                }, [
                  (openBlock(true), createElementBlock(Fragment, null, renderList(row.variants, (variant) => {
                    return openBlock(), createElementBlock("option", {
                      key: variant.id,
                      value: variant.id
                    }, toDisplayString(variant.file) + " · " + toDisplayString(unref(formatBytes)(variant.bytes)) + toDisplayString(variant.id === row.planned ? " (the plan)" : ""), 9, _hoisted_25);
                  }), 128))
                ], 40, _hoisted_24)) : createCommentVNode("", true),
                createBaseVNode("span", _hoisted_26, [
                  createTextVNode(toDisplayString(row.reason), 1),
                  row.warning ? (openBlock(), createElementBlock(Fragment, { key: 0 }, [
                    createTextVNode(" - " + toDisplayString(row.warning), 1)
                  ], 64)) : createCommentVNode("", true)
                ]),
                createBaseVNode("span", _hoisted_27, "models/" + toDisplayString(row.folder) + " · " + toDisplayString(row.variant.licence) + " · " + toDisplayString(unref(formatBytes)(row.variant.bytes)), 1)
              ]),
              createBaseVNode("span", {
                class: normalizeClass(["state", view(row).tone])
              }, toDisplayString(view(row).status), 3)
            ], 2);
          }), 128)),
          Object.keys(folders.value).length ? (openBlock(), createElementBlock("details", _hoisted_28, [
            _cache[18] || (_cache[18] = createBaseVNode("summary", null, "Where the files go", -1)),
            (openBlock(true), createElementBlock(Fragment, null, renderList(folders.value, (list, kind) => {
              return openBlock(), createElementBlock("label", {
                key: kind,
                class: "folder"
              }, [
                createBaseVNode("span", null, "models/" + toDisplayString(kind), 1),
                withDirectives(createBaseVNode("select", {
                  "onUpdate:modelValue": ($event) => target[kind] = $event
                }, [
                  (openBlock(true), createElementBlock(Fragment, null, renderList(list, (folder) => {
                    return openBlock(), createElementBlock("option", {
                      key: folder.path,
                      value: folder.path
                    }, toDisplayString(folder.path) + toDisplayString(folder.free_bytes != null ? ` · ${unref(formatBytes)(folder.free_bytes)} free` : ""), 9, _hoisted_30);
                  }), 128))
                ], 8, _hoisted_29), [
                  [vModelSelect, target[kind]]
                ])
              ]);
            }), 128))
          ])) : createCommentVNode("", true),
          createBaseVNode("button", {
            class: "primary",
            disabled: busy.value || blocked.value || totals.value.files === 0,
            onClick: _cache[2] || (_cache[2] = ($event) => start(rows.value.filter((r) => !r.variant.installed).map((r) => r.variant.id)))
          }, " Download all (" + toDisplayString(unref(formatBytes)(totals.value.bytes)) + ") ", 9, _hoisted_31),
          totals.value.files === 0 ? (openBlock(), createElementBlock("button", {
            key: 4,
            class: "primary",
            onClick: _cache[3] || (_cache[3] = ($event) => go("test"))
          }, "Next")) : createCommentVNode("", true)
        ])) : createCommentVNode("", true),
        state.value && step.value === "downloads" ? (openBlock(), createElementBlock("section", _hoisted_32, [
          (openBlock(true), createElementBlock(Fragment, null, renderList(rows.value, (row) => {
            return openBlock(), createElementBlock("div", {
              key: row.component,
              class: "row"
            }, [
              createBaseVNode("div", _hoisted_33, [
                createBaseVNode("strong", null, toDisplayString(row.title), 1),
                createBaseVNode("span", _hoisted_34, toDisplayString(row.variant.file), 1),
                view(row).progress !== null ? (openBlock(), createElementBlock("progress", {
                  key: 0,
                  value: view(row).progress ?? 0,
                  max: "1"
                }, null, 8, _hoisted_35)) : createCommentVNode("", true),
                createBaseVNode("span", _hoisted_36, toDisplayString(view(row).detail), 1)
              ]),
              createBaseVNode("span", {
                class: normalizeClass(["state", view(row).tone])
              }, toDisplayString(view(row).status), 3),
              (openBlock(true), createElementBlock(Fragment, null, renderList(view(row).actions, (action) => {
                return openBlock(), createElementBlock("button", {
                  key: action,
                  disabled: blocked.value && (action === "download" || action === "retry"),
                  onClick: ($event) => act(action, row.variant.id)
                }, toDisplayString(ACTION_LABELS[action]), 9, _hoisted_37);
              }), 128))
            ]);
          }), 128)),
          createBaseVNode("button", {
            class: "primary",
            disabled: !allInstalled.value,
            onClick: _cache[4] || (_cache[4] = ($event) => go("test"))
          }, "Next", 8, _hoisted_38)
        ])) : createCommentVNode("", true),
        state.value && step.value === "test" ? (openBlock(), createElementBlock("section", _hoisted_39, [
          _cache[19] || (_cache[19] = createBaseVNode("p", null, " The test song makes a one-minute instrumental with 1 · YuE2 · Song and your files - no cover art, no HQ - so that a problem shows here, not in your first song. It also loads the models once, so the song you make next starts quicker. ", -1)),
          test.value.text ? (openBlock(), createElementBlock("p", {
            key: 0,
            class: normalizeClass(test.value.state === "ok" ? "ok" : test.value.state === "failed" ? "error" : "hint")
          }, toDisplayString(test.value.text), 3)) : createCommentVNode("", true),
          test.value.audio ? (openBlock(), createElementBlock("audio", {
            key: 1,
            src: test.value.audio,
            controls: "",
            preload: "none"
          }, null, 8, _hoisted_40)) : createCommentVNode("", true),
          test.value.finding ? (openBlock(), createElementBlock("ul", _hoisted_41, [
            createBaseVNode("li", {
              class: normalizeClass(test.value.finding.severity)
            }, [
              createBaseVNode("span", null, toDisplayString(test.value.finding.text), 1),
              test.value.finding.fix ? (openBlock(), createElementBlock("button", {
                key: 0,
                onClick: _cache[5] || (_cache[5] = ($event) => go("plan"))
              }, toDisplayString(test.value.finding.fix.label), 1)) : createCommentVNode("", true)
            ], 2)
          ])) : createCommentVNode("", true),
          test.value.state !== "running" ? (openBlock(), createElementBlock("button", {
            key: 3,
            class: "primary",
            disabled: testing.value,
            onClick: runTest
          }, toDisplayString(test.value.state === "idle" ? "Make the test song" : "Make it again"), 9, _hoisted_42)) : createCommentVNode("", true),
          createBaseVNode("button", {
            onClick: _cache[6] || (_cache[6] = ($event) => go("go"))
          }, toDisplayString(test.value.state === "ok" ? "Next" : "Skip"), 1)
        ])) : createCommentVNode("", true),
        state.value && step.value === "go" ? (openBlock(), createElementBlock("section", _hoisted_43, [
          models.value ? (openBlock(), createElementBlock("p", {
            key: 0,
            class: normalizeClass(models.value.ready ? "ok" : "warn")
          }, [
            createTextVNode(toDisplayString(models.value.ready ? "Everything ready ✓" : "Files are missing") + " · " + toDisplayString(models.value.line) + " ", 1),
            createBaseVNode("button", {
              class: "link",
              onClick: _cache[7] || (_cache[7] = ($event) => go("plan"))
            }, "Manage")
          ], 2)) : createCommentVNode("", true),
          createBaseVNode("div", _hoisted_44, [
            (openBlock(true), createElementBlock(Fragment, null, renderList(shownTemplates.value, (item) => {
              return openBlock(), createElementBlock("button", {
                key: item.template,
                class: normalizeClass({ primary: templates.value.includes(item.template) }),
                title: item.template,
                onClick: ($event) => __props.openTemplate(item.template)
              }, toDisplayString(item.label), 11, _hoisted_45);
            }), 128))
          ]),
          createBaseVNode("div", _hoisted_46, [
            createBaseVNode("button", {
              onClick: _cache[8] || (_cache[8] = ($event) => __props.openPlayer())
            }, "Open the player"),
            createBaseVNode("button", {
              onClick: _cache[9] || (_cache[9] = ($event) => __props.openContinue())
            }, "Continue a song…")
          ]),
          recent.value.length ? (openBlock(), createElementBlock("div", _hoisted_47, [
            _cache[20] || (_cache[20] = createBaseVNode("span", { class: "hint" }, "Recent songs", -1)),
            (openBlock(true), createElementBlock(Fragment, null, renderList(recent.value, (row) => {
              return openBlock(), createElementBlock("button", {
                key: row.path,
                class: "link",
                onClick: ($event) => __props.openPlayer(row.path)
              }, "▶ " + toDisplayString(row.title), 9, _hoisted_48);
            }), 128))
          ])) : createCommentVNode("", true),
          createBaseVNode("details", {
            class: "access",
            onToggle: loadTokens
          }, [
            _cache[24] || (_cache[24] = createBaseVNode("summary", null, "API access", -1)),
            createBaseVNode("p", _hoisted_49, [
              _cache[21] || (_cache[21] = createTextVNode(" Programs on another computer (a DAW plug-in, a script) need a token for the Song API. This computer needs none. Now: ", -1)),
              createBaseVNode("strong", null, toDisplayString(remote.value === "open" ? "every computer, no token (as before 2.0)" : remote.value === "off" ? "this computer only" : "another computer with a token"), 1),
              _cache[22] || (_cache[22] = createTextVNode(" ([api] remote in Plenio's config.toml). ", -1))
            ]),
            madeToken.value ? (openBlock(), createElementBlock("p", _hoisted_50, [
              _cache[23] || (_cache[23] = createTextVNode(" The new token - copy it now, it is not shown again: ", -1)),
              createBaseVNode("code", null, toDisplayString(madeToken.value), 1),
              createBaseVNode("button", {
                class: "link",
                onClick: _cache[10] || (_cache[10] = ($event) => madeToken.value = null)
              }, "Done")
            ])) : createCommentVNode("", true),
            createBaseVNode("ul", _hoisted_51, [
              (openBlock(true), createElementBlock(Fragment, null, renderList(tokens.value, (token) => {
                return openBlock(), createElementBlock("li", {
                  key: token.id
                }, [
                  createBaseVNode("strong", null, toDisplayString(token.name), 1),
                  createTextVNode(" · made " + toDisplayString(when(token.created)) + " · last used " + toDisplayString(when(token.last_used)) + " ", 1),
                  createBaseVNode("button", {
                    class: "link",
                    onClick: ($event) => revokeToken(token.id)
                  }, "Take back", 8, _hoisted_52)
                ]);
              }), 128))
            ]),
            createBaseVNode("form", {
              class: "go two",
              onSubmit: withModifiers(makeToken, ["prevent"])
            }, [
              withDirectives(createBaseVNode("input", {
                "onUpdate:modelValue": _cache[11] || (_cache[11] = ($event) => tokenName.value = $event),
                placeholder: "Who uses it (my DAW)",
                "aria-label": "Token name"
              }, null, 512), [
                [vModelText, tokenName.value]
              ]),
              createBaseVNode("button", {
                type: "submit",
                disabled: !tokenName.value.trim()
              }, "Make a token", 8, _hoisted_53)
            ], 32)
          ], 32),
          createBaseVNode("nav", _hoisted_54, [
            (openBlock(true), createElementBlock(Fragment, null, renderList(unref(HOME_LINKS), (link) => {
              return openBlock(), createElementBlock("a", {
                key: link.label,
                href: link.url,
                target: "_blank",
                rel: "noopener"
              }, toDisplayString(link.label), 9, _hoisted_55);
            }), 128))
          ])
        ])) : createCommentVNode("", true),
        report.value ? (openBlock(), createElementBlock("section", _hoisted_56, [
          _cache[25] || (_cache[25] = createBaseVNode("p", null, [
            createBaseVNode("strong", null, "Problem report"),
            createTextVNode(" - what the zip holds. Paths keep their last two parts, your user name is replaced, the workflow's texts are empty. Attach the zip to an issue. ")
          ], -1)),
          (openBlock(true), createElementBlock(Fragment, null, renderList(report.value, (text, name) => {
            return openBlock(), createElementBlock("details", { key: name }, [
              createBaseVNode("summary", null, toDisplayString(name), 1),
              createBaseVNode("pre", null, toDisplayString(text), 1)
            ]);
          }), 128)),
          createBaseVNode("div", _hoisted_57, [
            createBaseVNode("button", {
              class: "primary",
              onClick: saveReport
            }, "Save the zip"),
            createBaseVNode("button", {
              onClick: _cache[12] || (_cache[12] = ($event) => report.value = null)
            }, "Close")
          ])
        ])) : createCommentVNode("", true),
        state.value && !report.value ? (openBlock(), createElementBlock("button", {
          key: 9,
          class: "link report-button",
          onClick: previewReport
        }, "Report a problem…")) : createCommentVNode("", true),
        access.value ? (openBlock(), createBlock(_sfc_main$1, {
          key: 10,
          fetcher: __props.fetcher,
          variant: access.value,
          onClose: _cache[13] || (_cache[13] = ($event) => access.value = null),
          onReady: _cache[14] || (_cache[14] = (v) => {
            access.value = null;
            void start([v]);
          })
        }, null, 8, ["fetcher", "variant"])) : createCommentVNode("", true)
      ]);
    };
  }
});
function installCss() {
  if (document.getElementById("plenio-setup-styles")) return;
  const style = document.createElement("style");
  style.id = "plenio-setup-styles";
  style.textContent = setupCss;
  document.head.append(style);
}
function mountSetup(element, host, focus = null) {
  installCss();
  const focused = ref(focus);
  const generation = ref(0);
  const app = createApp({
    render: () => h(_sfc_main, {
      key: generation.value,
      fetcher: host.fetcher,
      onDownloads: host.onDownloads,
      openTemplate: host.openTemplate,
      openPlayer: host.openPlayer,
      openContinue: host.openContinue,
      problemContext: host.problemContext,
      focus: focused.value
    })
  });
  app.mount(element);
  return {
    focus(component) {
      focused.value = component;
      generation.value += 1;
    },
    unmount: () => app.unmount()
  };
}
export {
  mountSetup
};
