import { d as he, o as ye, c as a, b as o, t as s, e as p, j as P, f as me, w as le, v as ge, g as v, h as $, i as l, l as pe, a as Ue, F as x, r as T, u as U, n as R, m as ze, p as Z, q as Ie, k as Le, s as Me } from "./runtime-dom.esm-bundler-BuebSeFB.mjs";
import { P as W, a as Fe, l as Ve, s as Be, e as de, f as z, h as He, H as We, t as qe, w as ve, b as Ye, c as Je, E as fe, d as Ke, S as Ge, g as Ze, j as Qe, r as Xe } from "./main-B2ly-sr8.mjs";
const et = ".plenio-setup{display:flex;flex-direction:column;gap:10px;padding:12px;font-size:13px;color:var(--fg-color, #ddd);overflow-y:auto;height:100%;box-sizing:border-box}.plenio-setup header{display:flex;align-items:baseline;gap:8px}.plenio-setup h2{margin:0;font-size:16px}.plenio-setup .version,.plenio-setup .hint{color:var(--descrip-text, #999);font-size:12px}.plenio-setup .steps{display:flex;flex-wrap:wrap;gap:4px}.plenio-setup .steps button{font-size:12px;padding:2px 8px;border-radius:10px;border:1px solid var(--border-color, #555);background:none;color:inherit;cursor:pointer}.plenio-setup .steps button.current{background:var(--comfy-menu-secondary-bg, #333);font-weight:600}.plenio-setup section{display:flex;flex-direction:column;gap:8px}.plenio-setup button{padding:4px 12px;border-radius:6px;border:1px solid var(--border-color, #555);background:var(--comfy-input-bg, #222);color:inherit;cursor:pointer}.plenio-setup button:disabled{opacity:.5;cursor:default}.plenio-setup button.primary{align-self:flex-start;background:var(--p-primary-color, #3b82f6);border-color:transparent;color:var(--p-primary-contrast-color, #fff)}.plenio-setup .row{display:flex;flex-wrap:wrap;align-items:center;gap:6px 10px;padding:8px;border:1px solid var(--border-color, #444);border-radius:6px}.plenio-setup .row.focus{border-color:var(--p-primary-color, #3b82f6)}.plenio-setup .row .what{display:flex;flex-direction:column;gap:2px;flex:1 1 200px;min-width:0}.plenio-setup .row progress{width:100%}.plenio-setup .state.ok{color:#4ade80}.plenio-setup .state.warn,.plenio-setup .warn{color:#fbbf24}.plenio-setup .state.error,.plenio-setup .error{color:#f87171}.plenio-setup .ok{color:#4ade80}.plenio-setup .findings{margin:0;padding-left:16px;display:flex;flex-direction:column;gap:6px}.plenio-setup .choice,.plenio-setup .folder{display:flex;gap:6px;align-items:center}.plenio-setup .choice{align-items:baseline}.plenio-setup .choice .about{display:block}.plenio-setup .choice .cost.installed{color:#4ade80}.plenio-setup select{max-width:100%;background:var(--comfy-input-bg, #222);color:inherit;border:1px solid var(--border-color, #555);border-radius:4px}.plenio-setup .go{display:flex;flex-direction:column;gap:6px}.plenio-access{border:1px solid var(--p-primary-color, #3b82f6);border-radius:8px;padding:10px;display:flex;flex-direction:column;gap:6px}.plenio-access header{display:flex;justify-content:space-between}.plenio-access .close{background:none;border:none;font-size:18px}.plenio-access ol{margin:0;padding-left:18px;display:flex;flex-direction:column;gap:8px}.plenio-access .mark{display:inline-block;width:1.2em}.plenio-access form{display:flex;gap:6px}.plenio-access input{flex:1;min-width:0;background:var(--comfy-input-bg, #222);color:inherit;border:1px solid var(--border-color, #555);border-radius:4px;padding:3px 6px}.plenio-setup audio{width:100%}.plenio-setup .go.two{flex-direction:row;flex-wrap:wrap}.plenio-setup .go button{text-align:left}.plenio-setup .recent{display:flex;flex-direction:column;gap:2px}.plenio-setup .links{display:flex;flex-wrap:wrap;gap:4px 12px;font-size:12px}.plenio-setup .links a{color:var(--p-primary-color, #60a5fa)}.plenio-setup button.link{background:none;border:none;padding:0 2px;color:var(--p-primary-color, #60a5fa);text-align:left}.plenio-setup .report pre{white-space:pre-wrap;max-height:240px;overflow:auto;font-size:11px;background:var(--comfy-input-bg, #1a1a1a);padding:6px}.plenio-setup .report-button{align-self:flex-start;font-size:12px}.plenio-setup .access code{word-break:break-all;user-select:all}.plenio-setup .access input{flex:1;min-width:0;background:var(--comfy-input-bg, #222);color:inherit;border:1px solid var(--border-color, #555);border-radius:4px;padding:3px 6px}.plenio-setup .tokens{margin:0;padding-left:16px}";
async function b(r, i, c = "GET", w) {
  const d = await r.fetchApi(i, {
    method: c,
    ...w === void 0 ? {} : { headers: { "Content-Type": "application/json" }, body: JSON.stringify(w) }
  }), k = await d.json().catch(() => ({}));
  if (!d.ok) {
    const _ = k?.error ?? {};
    throw new W(_.message ?? `Request failed (${d.status})`, _.hint ?? null);
  }
  return k;
}
const g = {
  plan: (r) => b(r, "/plenio/setup/plan"),
  state: (r) => b(r, "/plenio/setup/state"),
  saveState: (r, i) => b(r, "/plenio/setup/state", "POST", i),
  findings: (r) => b(r, "/plenio/setup/findings"),
  folders: (r) => b(r, "/plenio/setup/folders"),
  download: (r, i, c = {}) => b(r, "/plenio/setup/downloads", "POST", { variants: i, folders: c }),
  pause: (r, i) => b(r, `/plenio/setup/downloads/${encodeURIComponent(i)}/pause`, "POST", {}),
  resume: (r, i) => b(r, `/plenio/setup/downloads/${encodeURIComponent(i)}/resume`, "POST", {}),
  cancel: (r, i) => b(r, `/plenio/setup/downloads/${encodeURIComponent(i)}`, "DELETE"),
  check: (r, i) => b(r, "/plenio/setup/check", "POST", { variant: i }),
  saveToken: (r, i) => b(r, "/plenio/setup/hub-token", "POST", { token: i }),
  report: (r, i, c) => b(r, "/plenio/setup/report", "POST", { workflow: i, error: c }),
  reportZip: async (r, i, c) => {
    const w = await r.fetchApi("/plenio/setup/report", {
      method: "POST",
      headers: { "Content-Type": "application/json" },
      body: JSON.stringify({ workflow: i, error: c, download: !0 })
    });
    if (!w.ok) throw new W(`The report could not be made (${w.status})`);
    return w.blob();
  },
  tokens: (r) => b(r, "/plenio/setup/tokens"),
  makeToken: (r, i) => b(r, "/plenio/setup/tokens", "POST", { name: i }),
  revokeToken: (r, i) => b(r, `/plenio/setup/tokens/${encodeURIComponent(i)}`, "DELETE"),
  testSong: (r) => b(r, "/plenio/setup/test-song", "POST", {}),
  job: (r, i) => b(r, `/plenio/api/v1/jobs/${encodeURIComponent(i)}?wait=20`)
}, tt = {
  class: "plenio-access",
  role: "dialog",
  "aria-label": "This model needs your OK on Hugging Face"
}, nt = {
  key: 0,
  class: "hint"
}, ot = { class: "mark" }, lt = ["href"], at = { class: "mark" }, st = ["href"], it = ["disabled"], rt = { class: "mark" }, ut = ["disabled"], ct = {
  key: 0,
  class: "hint"
}, pt = {
  key: 1,
  class: "error",
  role: "alert"
}, dt = /* @__PURE__ */ he({
  __name: "AccessDialog",
  props: {
    fetcher: {},
    variant: {}
  },
  emits: ["close", "ready"],
  setup(r, { emit: i }) {
    const c = r, w = i, d = v(null), k = v(""), _ = v(!1), O = v(null), I = $(() => Fe(d.value));
    function j(f) {
      return f instanceof W ? f.hint ? `${f.message} ${f.hint}` : f.message : f instanceof Error ? f.message : String(f);
    }
    function C(f) {
      return f === !0 ? "✓" : f === !1 ? "✕" : "○";
    }
    async function y() {
      _.value = !0;
      try {
        d.value = await g.check(c.fetcher, c.variant), O.value = null, d.value.step === "ready" && w("ready", c.variant);
      } catch (f) {
        O.value = j(f);
      } finally {
        _.value = !1;
      }
    }
    async function M() {
      _.value = !0;
      try {
        await g.saveToken(c.fetcher, k.value.trim()), k.value = "", O.value = null;
      } catch (f) {
        O.value = j(f);
      } finally {
        _.value = !1;
      }
      await y();
    }
    return ye(() => {
      y();
    }), (f, m) => (l(), a("div", tt, [
      o("header", null, [
        m[2] || (m[2] = o("strong", null, "This model needs your OK on Hugging Face", -1)),
        o("button", {
          class: "close",
          "aria-label": "Close",
          onClick: m[0] || (m[0] = (F) => w("close"))
        }, "×")
      ]),
      d.value && d.value.step !== "ready" ? (l(), a("p", nt, s(d.value.message), 1)) : p("", !0),
      o("ol", null, [
        o("li", null, [
          o("span", ot, s(C(I.value.accept)), 1),
          m[3] || (m[3] = P(" Open the model's page and accept its terms. ", -1)),
          d.value?.page ? (l(), a("a", {
            key: 0,
            href: d.value.page,
            target: "_blank",
            rel: "noopener"
          }, "Open the page", 8, lt)) : p("", !0),
          m[4] || (m[4] = o("p", { class: "hint" }, "You need a free Hugging Face account. The makers see your user name and e-mail.", -1))
        ]),
        o("li", null, [
          o("span", at, s(C(I.value.token)), 1),
          m[5] || (m[5] = P(" Give this computer a token that may read it. ", -1)),
          d.value?.token_page ? (l(), a("a", {
            key: 0,
            href: d.value.token_page,
            target: "_blank",
            rel: "noopener"
          }, "Open the token page", 8, st)) : p("", !0),
          m[6] || (m[6] = o("p", { class: "hint" }, ' Create a token of type "Read" (or fine-grained with "Read access to contents of all public gated repos you can access"), then paste it here: ', -1)),
          o("form", {
            onSubmit: me(M, ["prevent"])
          }, [
            le(o("input", {
              "onUpdate:modelValue": m[1] || (m[1] = (F) => k.value = F),
              type: "password",
              autocomplete: "off",
              placeholder: "hf_…",
              "aria-label": "Hugging Face token"
            }, null, 512), [
              [ge, k.value]
            ]),
            o("button", {
              type: "submit",
              disabled: _.value || !k.value.trim()
            }, "Save", 8, it)
          ], 32)
        ]),
        o("li", null, [
          o("span", rt, s(I.value.pending ? "…" : "○"), 1),
          o("button", {
            class: "primary",
            disabled: _.value,
            onClick: y
          }, "Check and download", 8, ut),
          I.value.pending ? (l(), a("p", ct, "Your request is with the model's makers. This can take days.")) : p("", !0)
        ])
      ]),
      O.value ? (l(), a("p", pt, s(O.value), 1)) : p("", !0)
    ]));
  }
}), vt = { class: "plenio-setup" }, ft = {
  key: 0,
  class: "version"
}, ht = { class: "steps" }, yt = ["onClick"], mt = {
  key: 0,
  class: "error",
  role: "alert"
}, gt = {
  key: 1,
  class: "hint"
}, kt = { key: 2 }, bt = { class: "line" }, wt = { class: "hint" }, xt = {
  key: 0,
  class: "findings"
}, _t = ["onClick"], Ct = ["href"], Tt = {
  key: 1,
  class: "ok"
}, St = { key: 3 }, $t = ["checked", "onChange"], Pt = ["checked", "onChange"], Et = { class: "hint about" }, Ot = { key: 4 }, Rt = { class: "line" }, jt = {
  key: 0,
  class: "warn"
}, At = {
  key: 1,
  class: "warn"
}, Dt = {
  key: 2,
  class: "warn"
}, Nt = { class: "what" }, Ut = ["value", "onChange"], zt = ["value"], It = { class: "hint" }, Lt = { class: "hint" }, Mt = {
  key: 3,
  class: "folders"
}, Ft = ["onUpdate:modelValue"], Vt = ["value"], Bt = ["disabled"], Ht = { key: 5 }, Wt = { class: "what" }, qt = { class: "hint" }, Yt = ["value"], Jt = { class: "hint" }, Kt = ["disabled", "onClick"], Gt = ["disabled"], Zt = { key: 6 }, Qt = ["src"], Xt = {
  key: 2,
  class: "findings"
}, en = ["disabled"], tn = {
  key: 7,
  class: "home"
}, nn = { class: "go" }, on = ["title", "onClick"], ln = { class: "go two" }, an = {
  key: 1,
  class: "recent"
}, sn = ["onClick"], rn = { class: "hint" }, un = {
  key: 0,
  class: "warn"
}, cn = { class: "tokens" }, pn = ["onClick"], dn = ["disabled"], vn = { class: "links" }, fn = ["href"], hn = {
  key: 8,
  class: "report",
  "aria-label": "Problem report"
}, yn = { class: "go two" }, mn = /* @__PURE__ */ he({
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
  setup(r) {
    const i = r, c = v(null), w = v(""), d = v(null), k = v(null), _ = v({}), O = Z({}), I = Z({}), j = Z({}), C = v("computer"), y = v(null), M = v(!1), f = v(null), m = Z(/* @__PURE__ */ new Set());
    let F = null;
    const q = v([]), V = v(null), ae = v([]), Q = v(""), B = v(""), Y = v(null);
    async function X() {
      try {
        const t = await g.tokens(i.fetcher);
        ae.value = t.tokens, Q.value = t.remote;
      } catch (t) {
        y.value = E(t);
      }
    }
    async function ke() {
      try {
        const t = await g.makeToken(i.fetcher, B.value);
        Y.value = t.token, B.value = "", await X();
      } catch (t) {
        y.value = E(t);
      }
    }
    async function be(t) {
      try {
        await g.revokeToken(i.fetcher, t), await X();
      } catch (n) {
        y.value = E(n);
      }
    }
    function se(t) {
      return t ? new Date(t * 1e3).toLocaleString() : "never";
    }
    async function we() {
      try {
        const t = i.problemContext();
        V.value = (await g.report(i.fetcher, t.workflow, t.error)).files;
      } catch (t) {
        y.value = E(t);
      }
    }
    async function xe() {
      try {
        const t = i.problemContext(), n = await g.reportZip(i.fetcher, t.workflow, t.error), e = document.createElement("a");
        e.href = URL.createObjectURL(n), e.download = "plenio-report.zip", e.click(), setTimeout(() => URL.revokeObjectURL(e.href), 1e4);
      } catch (t) {
        y.value = E(t);
      }
    }
    const J = $(() => d.value ? He(d.value, H.value) : null), _e = $(() => We.filter((t) => ne.value.includes(t.template)));
    async function ie() {
      try {
        q.value = (await Ve(i.fetcher)).filter((t) => t.audio).slice(0, 5);
      } catch {
        q.value = [];
      }
    }
    pe(C, (t) => {
      t === "go" && ie();
    });
    const K = v(null), ee = v(null), te = v(!1), S = $(() => qe(K.value, ee.value));
    let re = !0;
    async function Ce() {
      te.value = !0, ee.value = null, K.value = null;
      try {
        let t = await g.testSong(i.fetcher);
        for (K.value = t; re && !["succeeded", "failed", "cancelled"].includes(t.status); )
          t = await g.job(i.fetcher, t.id), K.value = t;
      } catch (t) {
        ee.value = t instanceof W ? { message: t.message, hint: t.hint } : { message: E(t) };
      } finally {
        te.value = !1;
      }
    }
    function E(t) {
      return t instanceof W ? t.hint ? `${t.message} ${t.hint}` : t.message : t instanceof Error ? t.message : String(t);
    }
    const H = $(() => c.value ? ve(c.value) : []), Te = $(() => de(c.value?.extras ?? [], i.focus)), A = $(() => d.value && c.value ? Ye(d.value, H.value, Te.value, I) : []), L = $(() => Je(A.value)), Se = $(
      () => fe.map((t) => ({ ...t, view: d.value ? Ke(d.value, H.value, t.id) : { state: "unused", line: "" } }))
    ), ne = $(() => (d.value?.templates ?? []).map((t) => t.template)), ue = $(() => d.value?.policy.offline || d.value?.policy.downloads === "off");
    async function $e() {
      try {
        const [t, n, e, u] = await Promise.all([
          g.state(i.fetcher),
          g.plan(i.fetcher),
          g.findings(i.fetcher),
          g.folders(i.fetcher)
        ]);
        c.value = t.state, w.value = t.version, d.value = n, k.value = e, _.value = u.folders;
        for (const h of n.downloads) j[h.id] = h;
        C.value = i.focus ? "plan" : Be(t.state, A.value), y.value = null;
      } catch (t) {
        y.value = E(t);
      }
    }
    async function Pe() {
      try {
        d.value = await g.plan(i.fetcher);
      } catch (t) {
        y.value = E(t);
      }
    }
    async function G(t) {
      try {
        const n = await g.saveState(i.fetcher, t);
        c.value = n.state;
      } catch (n) {
        y.value = E(n);
      }
    }
    function D(t) {
      C.value = t, G({ step: t, ...t === "go" ? { done: !0 } : {} });
    }
    function Ee(t, n) {
      if (!c.value) return;
      const e = new Set(ve(c.value));
      n ? e.add(t) : e.delete(t), G({ templates: ne.value.filter((u) => e.has(u)) });
    }
    function Oe(t, n) {
      if (!c.value) return;
      const e = new Set(c.value.extras);
      n ? e.add(t) : e.delete(t), G({ extras: fe.map((u) => u.id).filter((u) => e.has(u)) });
    }
    async function oe(t) {
      if (t.length) {
        M.value = !0;
        try {
          const n = await g.download(i.fetcher, t, { ...O });
          for (const h of n.downloads) j[h.id] = h;
          y.value = null;
          const e = A.value.filter((h) => t.includes(h.variant.id)).map((h) => h.component), u = de(c.value?.extras ?? [], ...e);
          u.length !== (c.value?.extras ?? []).length && await G({ extras: u }), C.value === "plan" && D("downloads");
        } catch (n) {
          y.value = E(n);
        } finally {
          M.value = !1;
        }
      }
    }
    async function Re(t, n) {
      try {
        if (t === "download" || t === "retry") return await oe([n]);
        if (t === "access") {
          f.value = n;
          return;
        }
        const e = { pause: g.pause, resume: g.resume, cancel: g.cancel }[t], u = await e(i.fetcher, n);
        j[u.download.id] = u.download;
      } catch (e) {
        y.value = E(e);
      }
    }
    const je = {
      download: "Download",
      pause: "Pause",
      resume: "Resume",
      cancel: "Cancel",
      retry: "Try again",
      access: "What to do"
    };
    function N(t) {
      const n = j[t.variant.id], e = t.variant.installed || m.has(t.variant.id);
      return Xe(e, n?.state === "installed" ? void 0 : n);
    }
    function Ae() {
      const t = k.value?.computer, n = (t?.devices ?? []).filter((u) => u.kind !== "cpu").sort((u, h) => (h.total_bytes ?? 0) - (u.total_bytes ?? 0))[0];
      return [
        n ? `${n.name} · ${z(n.total_bytes ?? 0)}` : "no graphics card",
        t?.ram_total_bytes ? `${z(t.ram_total_bytes)} RAM` : "",
        t?.disk_free_bytes != null ? `${z(t.disk_free_bytes)} free on the models drive` : ""
      ].filter(Boolean).join(" · ");
    }
    const ce = $(() => (k.value?.findings ?? []).filter((t) => t.severity !== "ok")), De = $(() => A.value.length > 0 && A.value.every((t) => t.variant.installed || m.has(t.variant.id)));
    function Ne(t) {
      navigator.clipboard?.writeText(t);
    }
    return pe(
      () => Object.values(j).map((t) => t.state).join(","),
      (t, n) => {
        t !== n && t.includes("installed") && Pe();
      }
    ), ye(() => {
      F = i.onDownloads((t) => {
        j[t.id] = t, t.state === "installed" ? m.add(t.id) : m.delete(t.id);
      }), $e().then(() => {
        C.value === "go" && ie();
      });
    }), Ue(() => {
      re = !1, F?.();
    }), (t, n) => (l(), a("div", vt, [
      o("header", null, [
        n[15] || (n[15] = o("h2", null, "Plenio Setup", -1)),
        w.value ? (l(), a("span", ft, s(w.value), 1)) : p("", !0)
      ]),
      o("nav", ht, [
        (l(!0), a(x, null, T(U(Ze), (e, u) => (l(), a("button", {
          key: e,
          class: R({ current: C.value === e }),
          onClick: (h) => D(e)
        }, s(u + 1) + " " + s(U(Ge)[e]), 11, yt))), 128))
      ]),
      y.value ? (l(), a("p", mt, s(y.value), 1)) : p("", !0),
      !c.value && !y.value ? (l(), a("p", gt, "Reading this computer…")) : p("", !0),
      c.value && C.value === "computer" ? (l(), a("section", kt, [
        o("p", bt, s(Ae()), 1),
        o("p", wt, "ComfyUI " + s(k.value?.computer.comfyui) + " · " + s(k.value?.computer.platform), 1),
        ce.value.length ? (l(), a("ul", xt, [
          (l(!0), a(x, null, T(ce.value, (e) => (l(), a("li", {
            key: e.id + e.text,
            class: R(e.severity)
          }, [
            o("span", null, s(e.text), 1),
            e.fix?.action === "copy" ? (l(), a("button", {
              key: 0,
              onClick: (u) => Ne(e.fix.payload.text)
            }, s(e.fix.label), 9, _t)) : e.fix?.action === "open_url" ? (l(), a("a", {
              key: 1,
              href: e.fix.payload.url,
              target: "_blank",
              rel: "noopener"
            }, s(e.fix.label), 9, Ct)) : p("", !0)
          ], 2))), 128))
        ])) : (l(), a("p", Tt, "Nothing on this computer needs attention.")),
        o("button", {
          class: "primary",
          onClick: n[0] || (n[0] = (e) => D("wants"))
        }, "Next")
      ])) : p("", !0),
      c.value && C.value === "wants" ? (l(), a("section", St, [
        n[16] || (n[16] = o("p", { class: "hint" }, "Setup plans the files for what you tick. You can change it later.", -1)),
        (l(!0), a(x, null, T(ne.value, (e) => (l(), a("label", {
          key: e,
          class: "choice"
        }, [
          o("input", {
            type: "checkbox",
            checked: H.value.includes(e),
            onChange: (u) => Ee(e, u.target.checked)
          }, null, 40, $t),
          P(" " + s(e), 1)
        ]))), 128)),
        n[17] || (n[17] = o("p", { class: "hint" }, "Optional parts - the songs are made without them too, and each can be added later:", -1)),
        (l(!0), a(x, null, T(Se.value, (e) => (l(), a("label", {
          key: e.id,
          class: "choice"
        }, [
          o("input", {
            type: "checkbox",
            checked: c.value.extras.includes(e.id),
            onChange: (u) => Oe(e.id, u.target.checked)
          }, null, 40, Pt),
          o("span", null, [
            P(s(e.label), 1),
            e.view.line ? (l(), a("span", {
              key: 0,
              class: R(["cost", e.view.state])
            }, " · " + s(e.view.line), 3)) : p("", !0),
            o("span", Et, s(e.about), 1)
          ])
        ]))), 128)),
        o("button", {
          class: "primary",
          onClick: n[1] || (n[1] = (e) => D("plan"))
        }, "Next")
      ])) : p("", !0),
      c.value && C.value === "plan" ? (l(), a("section", Ot, [
        o("p", Rt, s(A.value.length) + " files · " + s(L.value.files) + " to download · " + s(U(z)(L.value.bytes)), 1),
        L.value.nonCommercial.length ? (l(), a("p", jt, "Non-commercial licence: " + s(L.value.nonCommercial.join(", ")) + ".", 1)) : p("", !0),
        d.value?.policy.offline ? (l(), a("p", At, "Offline mode is on: Setup fetches nothing. Place the files as each row says.")) : d.value?.policy.downloads === "off" ? (l(), a("p", Dt, "Downloads are switched off in config.toml ([models] downloads).")) : p("", !0),
        (l(!0), a(x, null, T(A.value, (e) => (l(), a("div", {
          key: e.component,
          class: R(["row", { focus: r.focus === e.component }])
        }, [
          o("div", Nt, [
            o("strong", null, s(e.title), 1),
            e.variants.length > 1 ? (l(), a("select", {
              key: 0,
              value: e.variant.id,
              onChange: (u) => I[e.component] = u.target.value
            }, [
              (l(!0), a(x, null, T(e.variants, (u) => (l(), a("option", {
                key: u.id,
                value: u.id
              }, s(u.file) + " · " + s(U(z)(u.bytes)) + s(u.id === e.planned ? " (the plan)" : ""), 9, zt))), 128))
            ], 40, Ut)) : p("", !0),
            o("span", It, [
              P(s(e.reason), 1),
              e.warning ? (l(), a(x, { key: 0 }, [
                P(" - " + s(e.warning), 1)
              ], 64)) : p("", !0)
            ]),
            o("span", Lt, "models/" + s(e.folder) + " · " + s(e.variant.licence) + " · " + s(U(z)(e.variant.bytes)), 1)
          ]),
          o("span", {
            class: R(["state", N(e).tone])
          }, s(N(e).status), 3)
        ], 2))), 128)),
        Object.keys(_.value).length ? (l(), a("details", Mt, [
          n[18] || (n[18] = o("summary", null, "Where the files go", -1)),
          (l(!0), a(x, null, T(_.value, (e, u) => (l(), a("label", {
            key: u,
            class: "folder"
          }, [
            o("span", null, "models/" + s(u), 1),
            le(o("select", {
              "onUpdate:modelValue": (h) => O[u] = h
            }, [
              (l(!0), a(x, null, T(e, (h) => (l(), a("option", {
                key: h.path,
                value: h.path
              }, s(h.path) + s(h.free_bytes != null ? ` · ${U(z)(h.free_bytes)} free` : ""), 9, Vt))), 128))
            ], 8, Ft), [
              [Ie, O[u]]
            ])
          ]))), 128))
        ])) : p("", !0),
        o("button", {
          class: "primary",
          disabled: M.value || ue.value || L.value.files === 0,
          onClick: n[2] || (n[2] = (e) => oe(A.value.filter((u) => !u.variant.installed).map((u) => u.variant.id)))
        }, " Download all (" + s(U(z)(L.value.bytes)) + ") ", 9, Bt),
        L.value.files === 0 ? (l(), a("button", {
          key: 4,
          class: "primary",
          onClick: n[3] || (n[3] = (e) => D("test"))
        }, "Next")) : p("", !0)
      ])) : p("", !0),
      c.value && C.value === "downloads" ? (l(), a("section", Ht, [
        (l(!0), a(x, null, T(A.value, (e) => (l(), a("div", {
          key: e.component,
          class: "row"
        }, [
          o("div", Wt, [
            o("strong", null, s(e.title), 1),
            o("span", qt, s(e.variant.file), 1),
            N(e).progress !== null ? (l(), a("progress", {
              key: 0,
              value: N(e).progress ?? 0,
              max: "1"
            }, null, 8, Yt)) : p("", !0),
            o("span", Jt, s(N(e).detail), 1)
          ]),
          o("span", {
            class: R(["state", N(e).tone])
          }, s(N(e).status), 3),
          (l(!0), a(x, null, T(N(e).actions, (u) => (l(), a("button", {
            key: u,
            disabled: ue.value && (u === "download" || u === "retry"),
            onClick: (h) => Re(u, e.variant.id)
          }, s(je[u]), 9, Kt))), 128))
        ]))), 128)),
        o("button", {
          class: "primary",
          disabled: !De.value,
          onClick: n[4] || (n[4] = (e) => D("test"))
        }, "Next", 8, Gt)
      ])) : p("", !0),
      c.value && C.value === "test" ? (l(), a("section", Zt, [
        n[19] || (n[19] = o("p", null, " The test song makes a one-minute instrumental with 1 · YuE2 · Song and your files - no cover art, no HQ - so that a problem shows here, not in your first song. It also loads the models once, so the song you make next starts quicker. ", -1)),
        S.value.text ? (l(), a("p", {
          key: 0,
          class: R(S.value.state === "ok" ? "ok" : S.value.state === "failed" ? "error" : "hint")
        }, s(S.value.text), 3)) : p("", !0),
        S.value.audio ? (l(), a("audio", {
          key: 1,
          src: S.value.audio,
          controls: "",
          preload: "none"
        }, null, 8, Qt)) : p("", !0),
        S.value.finding ? (l(), a("ul", Xt, [
          o("li", {
            class: R(S.value.finding.severity)
          }, [
            o("span", null, s(S.value.finding.text), 1),
            S.value.finding.fix ? (l(), a("button", {
              key: 0,
              onClick: n[5] || (n[5] = (e) => D("plan"))
            }, s(S.value.finding.fix.label), 1)) : p("", !0)
          ], 2)
        ])) : p("", !0),
        S.value.state !== "running" ? (l(), a("button", {
          key: 3,
          class: "primary",
          disabled: te.value,
          onClick: Ce
        }, s(S.value.state === "idle" ? "Make the test song" : "Make it again"), 9, en)) : p("", !0),
        o("button", {
          onClick: n[6] || (n[6] = (e) => D("go"))
        }, s(S.value.state === "ok" ? "Next" : "Skip"), 1)
      ])) : p("", !0),
      c.value && C.value === "go" ? (l(), a("section", tn, [
        J.value ? (l(), a("p", {
          key: 0,
          class: R(J.value.ready ? "ok" : "warn")
        }, [
          P(s(J.value.ready ? "Everything ready ✓" : "Files are missing") + " · " + s(J.value.line) + " ", 1),
          o("button", {
            class: "link",
            onClick: n[7] || (n[7] = (e) => D("plan"))
          }, "Manage")
        ], 2)) : p("", !0),
        o("div", nn, [
          (l(!0), a(x, null, T(_e.value, (e) => (l(), a("button", {
            key: e.template,
            class: R({ primary: H.value.includes(e.template) }),
            title: e.template,
            onClick: (u) => r.openTemplate(e.template)
          }, s(e.label), 11, on))), 128))
        ]),
        o("div", ln, [
          o("button", {
            onClick: n[8] || (n[8] = (e) => r.openPlayer())
          }, "Open the player"),
          o("button", {
            onClick: n[9] || (n[9] = (e) => r.openContinue())
          }, "Continue a song…")
        ]),
        q.value.length ? (l(), a("div", an, [
          n[20] || (n[20] = o("span", { class: "hint" }, "Recent songs", -1)),
          (l(!0), a(x, null, T(q.value, (e) => (l(), a("button", {
            key: e.path,
            class: "link",
            onClick: (u) => r.openPlayer(e.path)
          }, "▶ " + s(e.title), 9, sn))), 128))
        ])) : p("", !0),
        o("details", {
          class: "access",
          onToggle: X
        }, [
          n[24] || (n[24] = o("summary", null, "API access", -1)),
          o("p", rn, [
            n[21] || (n[21] = P(" Programs on another computer (a DAW plug-in, a script) need a token for the Song API. This computer needs none. Now: ", -1)),
            o("strong", null, s(Q.value === "open" ? "every computer, no token (as before 2.0)" : Q.value === "off" ? "this computer only" : "another computer with a token"), 1),
            n[22] || (n[22] = P(" ([api] remote in Plenio's config.toml). ", -1))
          ]),
          Y.value ? (l(), a("p", un, [
            n[23] || (n[23] = P(" The new token - copy it now, it is not shown again: ", -1)),
            o("code", null, s(Y.value), 1),
            o("button", {
              class: "link",
              onClick: n[10] || (n[10] = (e) => Y.value = null)
            }, "Done")
          ])) : p("", !0),
          o("ul", cn, [
            (l(!0), a(x, null, T(ae.value, (e) => (l(), a("li", {
              key: e.id
            }, [
              o("strong", null, s(e.name), 1),
              P(" · made " + s(se(e.created)) + " · last used " + s(se(e.last_used)) + " ", 1),
              o("button", {
                class: "link",
                onClick: (u) => be(e.id)
              }, "Take back", 8, pn)
            ]))), 128))
          ]),
          o("form", {
            class: "go two",
            onSubmit: me(ke, ["prevent"])
          }, [
            le(o("input", {
              "onUpdate:modelValue": n[11] || (n[11] = (e) => B.value = e),
              placeholder: "Who uses it (my DAW)",
              "aria-label": "Token name"
            }, null, 512), [
              [ge, B.value]
            ]),
            o("button", {
              type: "submit",
              disabled: !B.value.trim()
            }, "Make a token", 8, dn)
          ], 32)
        ], 32),
        o("nav", vn, [
          (l(!0), a(x, null, T(U(Qe), (e) => (l(), a("a", {
            key: e.label,
            href: e.url,
            target: "_blank",
            rel: "noopener"
          }, s(e.label), 9, fn))), 128))
        ])
      ])) : p("", !0),
      V.value ? (l(), a("section", hn, [
        n[25] || (n[25] = o("p", null, [
          o("strong", null, "Problem report"),
          P(" - what the zip holds. Paths keep their last two parts, your user name is replaced, the workflow's texts are empty. Attach the zip to an issue. ")
        ], -1)),
        (l(!0), a(x, null, T(V.value, (e, u) => (l(), a("details", { key: u }, [
          o("summary", null, s(u), 1),
          o("pre", null, s(e), 1)
        ]))), 128)),
        o("div", yn, [
          o("button", {
            class: "primary",
            onClick: xe
          }, "Save the zip"),
          o("button", {
            onClick: n[12] || (n[12] = (e) => V.value = null)
          }, "Close")
        ])
      ])) : p("", !0),
      c.value && !V.value ? (l(), a("button", {
        key: 9,
        class: "link report-button",
        onClick: we
      }, "Report a problem…")) : p("", !0),
      f.value ? (l(), ze(dt, {
        key: 10,
        fetcher: r.fetcher,
        variant: f.value,
        onClose: n[13] || (n[13] = (e) => f.value = null),
        onReady: n[14] || (n[14] = (e) => {
          f.value = null, oe([e]);
        })
      }, null, 8, ["fetcher", "variant"])) : p("", !0)
    ]));
  }
});
function gn() {
  if (document.getElementById("plenio-setup-styles")) return;
  const r = document.createElement("style");
  r.id = "plenio-setup-styles", r.textContent = et, document.head.append(r);
}
function wn(r, i, c = null) {
  gn();
  const w = v(c), d = v(0), k = Le({
    render: () => Me(mn, {
      key: d.value,
      fetcher: i.fetcher,
      onDownloads: i.onDownloads,
      openTemplate: i.openTemplate,
      openPlayer: i.openPlayer,
      openContinue: i.openContinue,
      problemContext: i.problemContext,
      focus: w.value
    })
  });
  return k.mount(r), {
    focus(_) {
      w.value = _, d.value += 1;
    },
    unmount: () => k.unmount()
  };
}
export {
  wn as mountSetup
};
