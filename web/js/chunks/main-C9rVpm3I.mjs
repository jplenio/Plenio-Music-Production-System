import { api as Hi } from "../../../../scripts/api.js";
import { app as hs } from "../../../../scripts/app.js";
class J extends Error {
  constructor(t, n = null) {
    super(t), this.hint = n;
  }
  hint;
}
async function re(e, t, n) {
  const o = await e.fetchApi(t, {
    method: "POST",
    headers: { "Content-Type": "application/json" },
    body: JSON.stringify(n)
  }), s = await o.json();
  if (!o.ok) {
    const i = s?.error ?? {};
    throw new J(i.message ?? `Request failed (${o.status})`, i.hint ?? null);
  }
  return s;
}
function Fi(e, t) {
  return re(e, "/plenio/sheet/resolve", t);
}
async function rd(e, t) {
  if (!/^[0-9a-f]{64}$/.test(t)) return null;
  const n = await e.fetchApi(`/plenio/asr/notes/${t}`);
  return n.ok ? (await n.json())?.note ?? null : null;
}
const ms = "Plenio.SectionTags";
async function ad(e) {
  try {
    const t = await e.fetchApi(`/settings/${ms}`);
    if (!t.ok) return [];
    const n = await t.json();
    return Array.isArray(n) ? n.filter((o) => typeof o == "string") : [];
  } catch {
    return [];
  }
}
async function cd(e, t) {
  const n = await e.fetchApi(`/settings/${ms}`, {
    method: "POST",
    headers: { "Content-Type": "application/json" },
    body: JSON.stringify(t)
  });
  if (!n.ok) throw new J(`Your section tags could not be kept (HTTP ${n.status}).`);
}
function Fn(e, t, n) {
  return t ? n?.length ? { ...e, lyrics: t, lyric_spans: n } : { ...e, lyrics: t } : e;
}
function ld(e, t, n, o) {
  return re(e, "/plenio/score/analyze", Fn({ abc: t }, n, o));
}
function ud(e, t, n, o, s) {
  return re(e, "/plenio/score/transform", Fn({ abc: t, operation: n }, o, s));
}
function dd(e, t) {
  const { lyrics: n, spans: o, ...s } = t;
  return re(e, "/plenio/score/musicxml/export", Fn(s, n, o));
}
function fd(e, t) {
  const { lyrics: n, ...o } = t;
  return re(e, "/plenio/score/musicxml/import", n ? { ...o, lyrics: n } : o);
}
function pd(e, t) {
  return re(e, "/plenio/score/midi/export", t);
}
function hd(e, t) {
  return re(e, "/plenio/score/midi/import", t);
}
function md(e, t) {
  return re(e, "/plenio/lyrics/analyze", t);
}
function gd(e, t) {
  const o = `/view?${new URLSearchParams({ filename: t.filename, subfolder: t.subfolder, type: t.type }).toString()}`;
  return e.apiURL ? e.apiURL(o) : `/api${o}`;
}
function no(e, t, n, o = 200) {
  return re(e, "/plenio/eq/response", { settings: t, sample_rate: n, points: o });
}
function Wi(e, t) {
  return re(e, "/plenio/brief/fields", t);
}
async function ji(e) {
  const t = await e.fetchApi("/plenio/presets/eq");
  if (!t.ok) throw new J(`Request failed (${t.status})`);
  return await t.json();
}
async function wd(e) {
  const t = await e.fetchApi("/plenio/records"), n = await t.json();
  if (!t.ok) {
    const o = n?.error ?? {};
    throw new J(o.message ?? `Request failed (${t.status})`, o.hint ?? null);
  }
  return n?.records ?? [];
}
function Gi(e, t) {
  return re(e, "/plenio/records/continue", t);
}
function gs(e, t, n = !1) {
  return re(e, "/plenio/workflow/blocks", n ? { workflow: t, models: !0 } : { workflow: t });
}
function K(e, t) {
  return function(...n) {
    e?.apply(this, n), t.apply(this, n);
  };
}
const Sn = "Plenio · ", Vi = /* @__PURE__ */ new Set([
  "YuE2GenerateABC",
  "YuE2GenerateMusic",
  "AceMusicFlashGenerateABC",
  "TextEncodeAceMusicFlash",
  "PlenioComposePrompt",
  "PlenioComposeArrangement"
]), Ui = "PlenioCreativity", Yi = "PlenioAbcComposer";
function ws(e) {
  const t = e?.definitions?.subgraphs;
  return Array.isArray(t) ? t : [];
}
function Xi(e) {
  return ws(e).some((t) => {
    if (typeof t?.name != "string" || !t.name.startsWith(Sn)) return !1;
    const n = t.nodes ?? [], o = new Set(n.map((i) => i?.type));
    return n.filter((i) => i?.type === Yi).some((i) => !i.inputs?.some((r) => r?.name === "creativity" && r.link != null)) ? !0 : !o.has(Ui) && [...o].some((i) => Vi.has(String(i)));
  });
}
async function Ki(e, t) {
  if (!e || typeof e != "object" || !Xi(e)) return null;
  const n = await gs(t, e);
  if (n.workflow) {
    const o = e;
    for (const s of Object.keys(o)) delete o[s];
    Object.assign(o, n.workflow);
  }
  return n;
}
const Lt = (e) => e.startsWith(Sn) ? e.slice(Sn.length) : e, Ct = (e) => e.map(Lt).join(", "), Qi = /* @__PURE__ */ new Set(["Plenio · YuE2 Model", "Plenio · MiniMax Model", "Plenio · Cover Art"]), en = "Plenio.ModelBlocksUpToDate";
function Ji(e) {
  return ws(e).filter((t) => typeof t?.name == "string" && Qi.has(t.name)).filter((t) => !(t.nodes ?? []).some((n) => n?.type === "PlenioModelChoice")).map((t) => String(t.name));
}
function Zi(e) {
  const t = Ji(e);
  return t.length ? {
    severity: "info",
    summary: "Model blocks of Plenio 1.x",
    detail: `${Ct(t)} load the files they name, as before. Plenio › Bring the model blocks up to date gives them Model Choice - the field shows what the file is and what auto would take - and keeps your files.`
  } : null;
}
function er(e) {
  if (!e) return [];
  const t = [];
  return e.updated.length && t.push({
    severity: "info",
    summary: "Model blocks brought up to date",
    detail: `${Ct(e.updated)} choose their files with Model Choice now; each keeps the file it loaded. Set a field to auto to let Plenio choose for the computer that runs it. Save the workflow to keep it.`
  }), e.kept.length && t.push({
    severity: "warn",
    summary: "Some model blocks were kept as they were",
    detail: `${e.kept.map(([n, o]) => `${Lt(n)} (${o})`).join("; ")}. They load the files they name.`
  }), !e.updated.length && !e.kept.length && t.push({ severity: "info", summary: "Nothing to bring up to date", detail: "The model blocks are the current ones." }), t;
}
function tr(e) {
  if (!e) return [];
  const t = [];
  if (e.updated.length) {
    const o = e.linked.length ? ` The creativity of ${Ct(e.linked)} now comes from the brief.` : "";
    t.push({
      severity: "info",
      summary: "Plenio blocks brought up to date",
      detail: `This workflow was saved before its blocks followed the brief's creativity: ${Ct(e.updated)} are the current blocks now.${o} At creativity 50 (ACE Music: 100) they work exactly as before. Save the workflow to keep it.`
    });
  }
  const n = [
    ...e.kept.map(([o, s]) => `${Lt(o)} was kept as it was (${s}) - its sampling stays fixed`),
    ...e.unlinked.map(([o, s]) => `${Lt(o)} has its own creativity slider (${s})`)
  ];
  return n.length && t.push({
    severity: "warn",
    summary: "The brief's creativity does not reach every block",
    detail: `${n.join("; ")}. The template, opened again from the template browser, has the current blocks.`
  }), t;
}
const nr = "Plenio · ", _n = 16384, or = 24576, oo = [1024, 2048, 6144], sr = [8192, 12288], ir = {
  TextGenerate: [[1, oo, _n]],
  PlenioLocalLLM: [
    [4, oo, _n],
    [7, sr, or]
  ]
};
function rr(e) {
  const t = e?.definitions?.subgraphs;
  if (!Array.isArray(t)) return [];
  const n = [];
  for (const o of t) {
    if (typeof o?.name != "string" || !o.name.startsWith(nr)) continue;
    let s = !1;
    for (const i of o.nodes ?? []) {
      const r = i?.widgets_values, a = ir[String(i?.type)];
      if (!(!a || !Array.isArray(r)))
        for (const [c, l, d] of a)
          typeof r[c] == "number" && l.includes(r[c]) && (r[c] = d, s = !0);
    }
    s && n.push(o.name);
  }
  return n;
}
const Nt = "✎ type your own …", ys = ["genre", "mood", "tempo", "key", "meter", "language", "voice", "theme", "lead_instrument"], ar = ["C", "G", "D", "A", "E", "B", "F#", "F", "Bb", "Eb", "Ab", "Db"].flatMap((e) => [`${e} major`]), cr = ["A", "E", "B", "F#", "C#", "G#", "D", "G", "C", "F", "Bb", "Eb"].map((e) => `${e} minor`), lr = {
  key: [...ar, ...cr],
  meter: ["4/4", "3/4", "6/8", "2/4", "12/8", "5/4", "7/8"],
  language: ["English", "German", "Spanish", "French", "Italian", "Portuguese", "Dutch", "Japanese", "Korean", "Chinese"],
  tempo: ["60 BPM", "80 BPM", "90 BPM", "100 BPM", "110 BPM", "120 BPM", "128 BPM", "140 BPM", "174 BPM"]
};
function ur(e, t) {
  const n = /* @__PURE__ */ new Map();
  for (const s of [...t[e] ?? [], ...lr[e] ?? []]) {
    const i = String(s).replace(/\s+/g, " ").trim();
    i && !n.has(i.toLowerCase()) && n.set(i.toLowerCase(), i);
  }
  const o = [...n.values()].sort((s, i) => s.localeCompare(i, void 0, { sensitivity: "base" }));
  return ["", Nt, ...o];
}
function dr(e, t) {
  if (!Array.isArray(e) || e[0] !== "STRING") return e;
  const n = e[1] ?? {};
  return n.multiline ? e : ["COMBO", { ...n, options: t, default: typeof n.default == "string" ? n.default : "" }];
}
function fr(e, t) {
  const n = [], o = (s, i) => {
    if (s)
      for (const [r, a] of Object.entries(s)) {
        if (ys.includes(r)) {
          const d = dr(a, ur(r, t));
          d !== a && (s[r] = d, n.push(i + r));
          continue;
        }
        const l = (Array.isArray(a) ? a[1] : void 0)?.options;
        if (Array.isArray(l))
          for (const d of l) {
            const f = d?.inputs;
            o(f?.required, `${r}.`), o(f?.optional, `${r}.`);
          }
      }
  };
  return o(e.input?.required, ""), o(e.input?.optional, ""), [...new Set(n)];
}
const bs = (e) => e.name.split(".").pop() ?? e.name;
function pr(e) {
  return ys.includes(bs(e)) && Array.isArray(e.options?.values);
}
function so(e) {
  const t = e.options.values, n = typeof e.value == "string" ? e.value : "";
  n && n !== Nt && !t.includes(n) && t.splice(2, 0, n);
}
function Mn(e, t) {
  vs.set(e, t);
  const n = io.get(e) ?? /* @__PURE__ */ new WeakSet();
  io.set(e, n);
  for (const o of e.widgets ?? []) {
    if (!pr(o) || (so(o), n.has(o))) continue;
    n.add(o);
    let s = typeof o.value == "string" && o.value !== Nt ? o.value : "";
    const i = o.callback;
    o.callback = function(r) {
      if (r !== Nt) {
        s = typeof r == "string" ? r : "", i?.call(this, r);
        return;
      }
      o.value = s, t(bs(o), s).then((a) => {
        const c = a?.replace(/\s+/g, " ").trim();
        c && (o.value = c, so(o), o.callback?.(c), e.setDirtyCanvas?.(!0, !0));
      });
    };
  }
}
const io = /* @__PURE__ */ new WeakMap(), vs = /* @__PURE__ */ new WeakMap();
function hr(e) {
  const t = vs.get(e);
  t && Mn(e, t);
}
let ro = null;
const mr = 8e3;
function gr(e) {
  const t = e.fetchApi("/plenio/brief/choices").then(async (n) => n.ok ? (await n.json()).values ?? {} : {}).catch(() => ({}));
  return ro ??= Promise.race([t, new Promise((n) => setTimeout(() => n({}), mr))]), ro;
}
async function wr(e, t, n, o) {
  const s = await gr(n);
  if (!Object.keys(s).length) return;
  fr(t, s);
  const i = e.prototype;
  i.onNodeCreated = K(i.onNodeCreated, function() {
    Mn(this, o);
  }), i.onConfigure = K(i.onConfigure, function() {
    Mn(this, o);
  });
}
const Ft = [
  "description",
  "genre",
  "mood",
  "tempo",
  "key",
  "meter",
  "language",
  "voice",
  "theme",
  "lyrics",
  "lead_instrument"
], xs = ["length", "vocals", "melody"], Wn = {
  description: "description",
  genre: "genre",
  mood: "mood",
  tempo: "tempo",
  key: "key",
  meter: "meter",
  length: "length",
  vocals: "vocals",
  language: "vocals.language",
  voice: "vocals.voice",
  theme: "vocals.theme",
  lyrics: "vocals.lyrics",
  lyrics_from: "vocals.lyrics_from",
  melody: "vocals.melody",
  lead_instrument: "vocals.lead_instrument"
}, yr = "my own, sung as written below", br = "custom";
function ks(e) {
  return typeof e == "string" && e.trim().toLowerCase() === br;
}
function ie(e, t) {
  const n = Wn[t];
  if (n)
    return (e.widgets ?? []).find((o) => o.name === n);
}
function vr(e) {
  const t = {};
  for (const n of [...Ft, ...xs, "lyrics_from"]) {
    const o = ie(e, n);
    o && (t[n] = typeof o.value == "string" ? o.value : String(o.value ?? ""));
  }
  return t;
}
function ao(e) {
  return (e.comfyClass ?? e.type) === "PlenioCoverBrief" ? "cover" : "song";
}
const xe = (e) => typeof e == "string" ? e : String(e ?? "");
function Wt(e) {
  return Object.keys(e.sources).filter((t) => Ft.includes(t));
}
function xr(e, t, n = {}) {
  const o = [];
  for (const r of Wt(t)) {
    const a = ie(e, r);
    if (!a) continue;
    const c = xe(a.value), l = t.fields[r] ?? "", d = (n[r] ?? []).includes(c);
    (!c.trim() || d) && c !== l && o.push({ field: r, value: l });
  }
  const s = ie(e, "lyrics"), i = [...n.lyrics ?? [], t.fields.lyrics ?? ""].filter(Boolean);
  return s && xe(ie(e, "lyrics_from")?.value) === yr && i.includes(xe(s.value)) && o.push({ field: "lyrics", value: "" }), o;
}
function co(e, t) {
  const n = [];
  for (const o of Wt(t)) {
    const s = ie(e, o), i = t.fields[o] ?? "";
    s && xe(s.value) !== i && n.push({ field: o, value: i });
  }
  return n;
}
function kr(e, t) {
  const n = { template: [], own: [] };
  for (const o of Wt(t)) {
    const s = xe(ie(e, o)?.value).trim();
    s && n[s === (t.fields[o] ?? "").trim() ? "template" : "own"].push(o);
  }
  return n;
}
function xt(e) {
  return e.choices.filter((t) => t.suggested && t.suggested !== t.current).map((t) => ({ field: t.field, value: t.suggested }));
}
function Sr(e, t, n) {
  if (!n || !t || t.template === "none") return null;
  const { template: o, own: s } = kr(e, t), i = [
    o.length ? `From the template: ${o.join(", ")}` : "",
    s.length ? `your own: ${s.join(", ")}` : ""
  ].filter(Boolean);
  return i.length ? i.join(" · ") : "The template has no text for these fields.";
}
function _r(e) {
  const t = e ? xt(e) : [];
  return t.length ? `The template suggests: ${t.map((n) => `${n.field} = ${n.value}`).join(", ")}` : null;
}
function Mr(e) {
  return e?.notes.length ? e.notes.join("; ") : null;
}
function Er(e) {
  const t = e?.mode;
  return t?.description ? `Creative mode ${t.name} (experimental): ${t.description}` : null;
}
function $r(e, t) {
  for (const n of t) {
    const o = ie(e, n.field);
    o && (o.value = n.value, o.callback?.(n.value));
  }
  e.setDirtyCanvas?.(!0, !0);
}
function Ss(e) {
  const t = [];
  for (const n of Ft) {
    const o = ie(e, n);
    !o || !ks(o.value) || (o.value = "", o.callback?.(""), t.push(n));
  }
  return t.length && e.setDirtyCanvas?.(!0, !0), t;
}
const lo = "plenio_brief_template", Ar = 400, Tr = 250;
function Pr(e, t) {
  let n = null, o = null;
  const s = {}, i = /* @__PURE__ */ new Set();
  let r = !1;
  const a = {}, c = (k) => {
    r = !0;
    try {
      $r(e, k);
      for (const A of k) a[A.field] = Date.now();
    } finally {
      r = !1;
    }
  }, l = () => Object.fromEntries(Object.entries(s).filter(([k]) => !i.has(k)));
  let d = !1, f = null, g;
  const h = document.createElement("div");
  h.className = "plenio-brief-template";
  const y = document.createElement("div");
  y.className = "line";
  const x = document.createElement("div");
  x.className = "hint";
  const N = document.createElement("div");
  N.className = "mode";
  const X = document.createElement("div");
  X.className = "actions", h.append(y, x, N, X);
  const u = (k, A, R) => {
    const C = document.createElement("button");
    return C.textContent = k, C.title = A, C.addEventListener("click", (H) => {
      H.stopPropagation(), R();
    }), X.append(C), C;
  }, S = u("Use template choices", "Set length, vocals and melody to the template’s choices", () => {
    if (!n) return;
    const k = xt(n);
    c(k);
    for (const A of k) i.delete(A.field);
    v();
  }), P = u("Refill from template", "Put the template’s value back into every text field you changed", () => {
    if (!n) return;
    const k = co(e, n);
    if (!k.length) return;
    const A = k.map((R) => R.field).join(", ");
    if (window.confirm(`Replace your values in ${A} with the template's?`)) {
      c(k);
      for (const R of k) i.delete(R.field);
      v();
    }
  }), b = u("↻", "Ask again what the template fills", () => {
    G();
  }), v = () => {
    y.textContent = f ?? Sr(e, n, d) ?? "No template: the fields hold your values only.", y.dataset.state = f ? "error" : d && n ? "ok" : "empty";
    const k = _r(n), A = Mr(n);
    x.textContent = [k, A].filter(Boolean).join(" · "), x.style.display = x.textContent ? "" : "none", N.textContent = Er(n) ?? "", N.style.display = N.textContent ? "" : "none", X.style.display = d && n && n.template !== "none" ? "" : "none", S.disabled = !n || !xt(n).length, P.disabled = !n || !co(e, n).length, b.disabled = !1, e.setDirtyCanvas?.(!0, !0);
  }, _ = (k) => {
    const A = String(e.widgets?.find((C) => C.name === "template")?.value ?? "none");
    if (k.template !== (A || "none")) return;
    if (o !== null && o !== k.template) {
      const C = ao(e) === "cover", H = (F) => !i.has(F) && (C || (s[F] ?? []).includes(xe(ie(e, F)?.value)));
      c(xt(k).filter((F) => H(F.field)));
    }
    const R = xr(e, k, l()).filter((C) => !i.has(C.field) || !xe(ie(e, C.field)?.value).trim());
    R.length && c(R);
    for (const C of [...Wt(k), ...xs]) {
      const H = xe(ie(e, C)?.value);
      H && H === (k.fields[C] ?? "") && !(s[C] ??= []).includes(H) && s[C].push(H);
    }
    o = k.template;
  }, M = /* @__PURE__ */ new WeakSet(), L = () => {
    Cr(e);
    for (const k of ["template", "arrangement", ...Object.keys(Wn)]) {
      const A = k === "template" || k === "arrangement" ? e.widgets?.find((R) => R.name === k) : ie(e, k);
      !A || M.has(A) || (M.add(A), a[k] = Date.now(), A.callback = K(A.callback, () => {
        const R = Date.now() - (a[k] ?? 0) < Tr;
        !r && !R && k !== "template" && k !== "arrangement" && i.add(k), L(), G();
      }));
    }
    hr(e);
  }, E = async () => {
    L();
    const k = String(e.widgets?.find((A) => A.name === "template")?.value ?? "none");
    try {
      const A = String(e.widgets?.find((R) => R.name === "arrangement")?.value ?? "");
      n = await Wi(t, { fields: vr(e), template: k, kind: ao(e), arrangement: A }), f = null, _(n);
    } catch (A) {
      n = null, f = `The template fields could not be read: ${A instanceof Error ? A.message : String(A)}`;
    }
    d = !0, v();
  };
  function G() {
    clearTimeout(g), g = setTimeout(() => {
      E();
    }, Ar);
  }
  L();
  const B = e.addDOMWidget(lo, lo, h, {
    serialize: !1,
    getValue: () => "",
    setValue: () => {
    },
    getMinHeight: () => 64,
    getMaxHeight: () => 128
  });
  B.serialize = !1, r = !0;
  try {
    Ss(e);
  } finally {
    r = !1;
  }
  return v(), G(), {
    widget: B,
    refresh: G,
    answer: () => n,
    dispose: () => clearTimeout(g)
  };
}
const Lr = {
  "vocals.lyrics_from": "lyrics",
  "vocals.lyrics": "lyrics idea or text"
};
function Cr(e) {
  for (const t of e.widgets ?? []) {
    const n = Lr[t.name];
    n && t.label !== n && (t.label = n);
  }
}
const uo = /* @__PURE__ */ new Set(["PlenioSongBrief", "PlenioCoverBrief"]);
function Nr(e, t) {
  const n = /* @__PURE__ */ new WeakMap(), o = e.prototype, s = o.onNodeCreated;
  o.onNodeCreated = function() {
    s?.call(this), n.set(this, Pr(this, t));
  };
  const i = o.onConfigure;
  o.onConfigure = function(r) {
    i?.call(this, r), Ss(this), n.get(this)?.refresh();
  };
}
const fo = "plenio.record/1", Or = 2, Ir = "PLNO", ct = new TextEncoder().encode(`${Ir}plenio.project/1\0`), po = 32 * 2 ** 20;
class pe extends Error {
}
async function tn(e, t, n) {
  return new Uint8Array(await e.slice(t, t + n).arrayBuffer());
}
function nn(e, t) {
  return e.length >= t.length && t.every((n, o) => e[o] === n);
}
async function Rr(e) {
  const t = e.stream().pipeThrough(new DecompressionStream("gzip")).getReader(), n = [];
  let o = 0;
  for (; ; ) {
    const { done: r, value: a } = await t.read();
    if (r) break;
    if (o += a.length, o > po)
      throw await t.cancel(), new pe(`its Plenio project is larger than ${po / 2 ** 20} MB`);
    n.push(a);
  }
  const s = new Uint8Array(o);
  let i = 0;
  for (const r of n)
    s.set(r, i), i += r.length;
  return new TextDecoder().decode(s);
}
async function _s(e) {
  if (!nn(await tn(e, 0, 4), new TextEncoder().encode("fLaC"))) throw new pe("it is not a FLAC file");
  let t = 4;
  for (; ; ) {
    const n = await tn(e, t, 4);
    if (n.length < 4) throw new pe("the file ends inside its metadata");
    const o = n[1] << 16 | n[2] << 8 | n[3];
    if ((n[0] & 127) === Or && o >= 4) {
      const s = await tn(e, t + 4, Math.min(o, ct.length));
      if (nn(s, ct.subarray(0, 4))) {
        if (!nn(s, ct)) throw new pe("it holds a Plenio project of an unknown layout (made by a newer Plenio)");
        let i;
        try {
          i = await Rr(e.slice(t + 4 + ct.length, t + 4 + o));
        } catch (a) {
          throw a instanceof pe ? a : new pe(`its Plenio project is damaged (${a instanceof Error ? a.message : String(a)})`);
        }
        let r;
        try {
          r = JSON.parse(i);
        } catch {
          throw new pe("its Plenio project is damaged (no JSON)");
        }
        if (r?.schema !== fo)
          throw new pe(`its Plenio project is no release record (${fo})`);
        return r;
      }
    }
    if (n[0] & 128) return null;
    t += 4 + o;
  }
}
function Ms(e) {
  return /\.flac$/i.test(e.name ?? "") || e.type === "audio/flac" || e.type === "audio/x-flac";
}
const jn = "plenio.sheet_state/1", et = ["title", "style", "lyrics", "score", "artwork_prompt", "plan"];
function jt() {
  return { schema: jn, docs: {} };
}
function $e(e) {
  if (e == null || typeof e == "string" && e.trim() === "")
    return jt();
  if (typeof e != "string") return null;
  try {
    const t = JSON.parse(e);
    return t?.schema !== jn || typeof t.docs != "object" || t.docs === null ? null : t;
  } catch {
    return null;
  }
}
function Ke(e) {
  const t = {};
  for (const o of et) {
    const s = e.docs[o];
    s && (t[o] = s);
  }
  const n = { schema: jn, docs: t };
  return e.review?.approved_fingerprint && (n.review = { approved_fingerprint: e.review.approved_fingerprint }), JSON.stringify(n);
}
function on(e, t) {
  return e.docs[t]?.state ?? "auto";
}
function Br(e) {
  if (e === null) return "Song Sheet state is unreadable - open the editor to repair it.";
  const t = et.filter((o) => on(e, o) !== "auto").map(
    (o) => o === "lyrics" && on(e, o) === "manual" ? "lyrics: yours (manual)" : `${o.replace("_", " ")} ${on(e, o)}`
  ), n = e.review?.approved_fingerprint ? " · approved" : "";
  return (t.length ? t.join(" · ") : "all documents automatic") + n;
}
function yd(e) {
  const t = e.harmony?.after;
  if (!t) return "";
  const n = (s) => `${Math.round(s * 100)} %`, o = [
    `melody ${n(t.melody_on_chord)} on chord tones`,
    `${t.accented_avoid} accented clash${t.accented_avoid === 1 ? "" : "es"} with a chord`,
    `${t.clashes} between voice and line`,
    `chords ${n(t.chords_in_key)} in the key`
  ];
  return `Harmony check (${e.harmony?.genre ?? "pop"}): ${o.join(" · ")}`;
}
const bd = "Creative modes are experimental: the writer’s plan can surprise - listen, change the score here, or run again with another arrangement seed; arrangement off keeps the music model’s own plan.";
function vd(e) {
  const t = /* @__PURE__ */ new Map();
  for (const n of e) t.set(n, (t.get(n) ?? 0) + 1);
  return [...t].map(([n, o]) => o > 1 ? `${n} (${o} times)` : n);
}
function xd(e) {
  const t = e.kind === "cover" ? "song flow closeness" : "genre closeness";
  return `${e.mode} (${t} ${e.closeness})`;
}
function ho(e) {
  const t = Math.max(0, e), n = Math.floor(t / 60), o = Math.round(t - n * 60);
  return `${n}:${String(o).padStart(2, "0")}`;
}
function kd(e) {
  return e?.bars?.length ? (e.sections ?? []).map(([t, n, o]) => {
    const s = e.bars[Math.max(0, n - 1)], i = e.bars[Math.min(e.bars.length - 1, n - 1 + o - 1)];
    return { label: t, bars: o, start: ho(s?.[0] ?? 0), end: ho(i?.[1] ?? e.duration_s) };
  }) : [];
}
function Ee(e) {
  const t = e.replace(/\r\n?/g, `
`).split(`
`).map((s) => s.replace(/\s+$/, ""));
  let n = 0, o = t.length;
  for (; n < o && !t[n]; ) n++;
  for (; o > n && !t[o - 1]; ) o--;
  return t.slice(n, o).join(`
`);
}
function qr(e, t, n) {
  const o = e.docs[n];
  return o ? o.text : t?.docs[n]?.upstream ?? "";
}
function Sd(e, t, n) {
  return n.map((o) => ({ kind: o, text: qr(e, t, o), intent: "keep" }));
}
function Es(e, t, n) {
  const o = { ...e.docs };
  for (const i of n) {
    const r = e.docs[i.kind], a = t?.docs[i.kind], c = Ee(i.text);
    if (i.intent === "auto")
      delete o[i.kind];
    else if (i.intent === "manual")
      o[i.kind] = { state: "manual", text: c };
    else if (i.intent === "rebase")
      a?.upstream_sha256 ? o[i.kind] = { state: "edited", text: c, base_sha256: a.upstream_sha256 } : o[i.kind] = { state: "manual", text: c };
    else if (r)
      Ee(r.text) !== c && (o[i.kind] = { ...r, text: c });
    else {
      const l = Ee(a?.upstream ?? "");
      if (c === l) continue;
      o[i.kind] = a?.upstream_sha256 ? { state: "edited", text: c, base_sha256: a.upstream_sha256 } : { state: "manual", text: c };
    }
  }
  const s = { ...jt(), docs: o };
  return e.review?.approved_fingerprint && (s.review = { approved_fingerprint: e.review.approved_fingerprint }), s;
}
function Dr(e, t) {
  return t ? { ...e, review: { approved_fingerprint: t } } : { ...e, review: void 0 };
}
function $s(e, t) {
  return et.filter((n) => e.includes(n) || t.docs[n]?.state === "manual");
}
function zr(e) {
  const t = {};
  for (const n of e?.owned ?? []) t[n] = e?.docs[n]?.upstream ?? null;
  return t;
}
const Hr = "PlenioSongSheet";
function As(e) {
  return e.nodes ?? e._nodes ?? [];
}
function Fr(e, t) {
  return e.getNodeById?.(t) ?? e.getNodeById?.(Number(t)) ?? As(e).find((o) => String(o.id) === t) ?? null;
}
function sn(e, t) {
  let n = e, o = null;
  for (const s of t.split(":")) {
    if (!n || (o = Fr(n, s), !o)) return null;
    n = o.subgraph;
  }
  return o;
}
function Wr(e, t) {
  const n = [], o = Object.keys(t).sort((s, i) => s.split(".").length - i.split(".").length);
  for (const s of o) {
    const i = e.widgets?.find((a) => a.name === s);
    if (!i) {
      n.push(s);
      continue;
    }
    const r = t[s];
    i.value !== r && (i.value = r, i.callback?.(r));
  }
  return n;
}
function jr(e, t) {
  const n = { values: 0, missing: [], sheets: 0, activated: 0 };
  for (const o of t.activate) {
    const s = sn(e, o);
    s && s.mode !== 0 && (s.mode = 0, n.activated++);
  }
  for (const [o, s] of Object.entries(t.values)) {
    const i = sn(e, o);
    if (!i) {
      n.missing.push(...Object.keys(s).map((a) => `${o}: ${a}`));
      continue;
    }
    const r = Wr(i, s);
    n.values += Object.keys(s).length - r.length, n.missing.push(...r.map((a) => `${i.type}: ${a}`));
  }
  for (const [o, s] of Object.entries(t.sheets)) {
    const i = sn(e, o)?.widgets?.find((r) => r.name === "sheet_state");
    i && (i.value = s, i.callback?.(s), n.sheets++);
  }
  return n;
}
function Gr(e, t) {
  let n = 0;
  for (const o of As(e)) {
    if (o.type !== Hr) continue;
    const s = o.widgets?.find((f) => f.name === "sheet_state");
    if (!s) continue;
    const i = $e(s.value) ?? { schema: "plenio.sheet_state/1", docs: {} }, r = (o.inputs ?? []).filter((f) => f.link != null).map((f) => f.name), a = $s(r, i), c = (a.length ? a : [...et]).filter((f) => !!t[f]);
    if (!c.length) continue;
    const l = { ...i.docs };
    for (const f of c) l[f] = { state: "manual", text: t[f] };
    const d = Ke({ ...i, docs: l, review: void 0 });
    s.value = d, s.callback?.(d), n++;
  }
  return n;
}
function Vr(e, t) {
  return (e.split(/[\\/]/).pop() ?? "").replace(/\.plenio\.json$/i, "").replace(/\.(json|flac)$/i, "") || t || "Plenio song";
}
function rn(e, t) {
  const n = [e.plenio && `Plenio ${e.plenio}`, e.created.slice(0, 10)].filter(Boolean).join(", "), o = t?.sheets ? " Its title, style, lyrics and score are kept in the Song Sheets (manual): a new take seed gives new takes of the same song, the editor changes the score, Back to auto lets the workflow write a document again." : "";
  if (e.from === "record") return `"${e.title}" opened in the workflow it was made with (${n}).${o}`;
  if (e.from === "template") {
    const s = e.unplaced.length ? ` ${e.unplaced.length} node(s) of the song have no place in today's template: ${e.unplaced.join(", ")}.` : "";
    return `"${e.title}" (${n}) opened in today's template "${e.template}" with the song's settings.${o}${s}`;
  }
  return `The workflow "${e.title}" was made with cannot be rebuilt (a workflow of your own, from before records kept it).`;
}
const En = "Plenio was updated while this page was open: reload the page (F5).";
function Ur(e) {
  const t = /\/chunks\/(main-[^/?#]+\.mjs)(?:[?#].*)?$/.exec(e);
  return t ? t[1] : null;
}
function Yr(e) {
  return /chunks\/(main-[^"'?#\s]+\.mjs)/.exec(e)?.[1] ?? null;
}
async function Gn(e, t) {
  const n = Ur(e);
  if (!n) return !1;
  try {
    const o = await t(new URL("../plenio.js", e).href), s = o ? Yr(o) : null;
    return s !== null && s !== n;
  } catch {
    return !1;
  }
}
async function Vn(e) {
  const t = await fetch(e, { cache: "no-store" });
  return t.ok ? await t.text() : null;
}
async function Ce(e, t, n = "") {
  try {
    return await e();
  } catch (o) {
    throw await t() ? new Error(n ? `${En} ${n}` : En) : o;
  }
}
const an = "Plenio.ContinueSong", Xr = "plenio.record/1";
function $n(e, t, n, o, s = 2e4) {
  e.app.extensionManager?.toast?.add({ severity: t, summary: n, detail: o, life: s });
}
async function Ot(e, t) {
  const n = await Gi(e.fetcher, t);
  if (n.workflow) {
    if (!e.app.loadGraphData) throw new Error("This ComfyUI frontend cannot load a workflow for Plenio.");
    await e.app.loadGraphData(n.workflow, !0, !0, Vr("path" in t ? t.path : t.name, n.title));
    const i = e.app.graph;
    if (!i) throw new Error("The workflow did not load.");
    const r = jr(i, n);
    i.setDirtyCanvas?.(!0, !0), r.missing.length && console.warn("Plenio: settings of the song without a field in this workflow", r.missing), $n(e, "success", "Song opened", rn(n, r));
    return;
  }
  const o = e.app.graph, s = o ? Gr(o, n.documents) : 0;
  if (!s)
    throw new J(
      rn(n, null),
      "Open a workflow with a Song Sheet (a Plenio template) and continue again: the song's texts and score then go into its Song Sheets."
    );
  $n(e, "success", "Song texts taken", `${rn(n, null)} Its texts and score went into this workflow's Song Sheets (${s}, manual).`);
}
async function Kr(e) {
  if (Ms(e)) return _s(e);
  if (!/\.json$/i.test(e.name ?? "")) return null;
  try {
    const t = JSON.parse(await e.text());
    return t?.schema === Xr ? t : null;
  } catch {
    return null;
  }
}
function mo(e) {
  const t = [...e.dataTransfer?.files ?? []];
  return t.length === 1 && /\.plenio\.json$/i.test(t[0].name) ? t[0] : null;
}
function Qr(e, t) {
  const n = [...e.dataTransfer?.files ?? []];
  if (n.length !== 1 || !Ms(n[0]) || e.shiftKey) return null;
  const o = t.canvas, s = t.graph;
  if (!o?.canvas || e.target !== o.canvas || !o.convertEventToCanvasOffset || !s?.getNodeOnPos) return null;
  const [i, r] = o.convertEventToCanvasOffset(e);
  return s.getNodeOnPos(i, r) ? null : n[0];
}
function Jr(e, t = window) {
  const n = (o) => {
    const s = mo(o) ? null : Qr(o, e.app), i = s ?? mo(o);
    i && (o.preventDefault(), o.stopImmediatePropagation(), (async () => {
      if (s) {
        const a = await _s(s);
        if (a) return Ot(e, { record: a, name: s.name });
        if (!e.app.handleFile) throw new J(`${s.name} carries no Plenio project.`, "Drop it with Shift held to give it to ComfyUI.");
        return e.app.handleFile(s);
      }
      const r = await Kr(i);
      if (!r) throw new J(`${i.name} is no Plenio release record.`, "Drop the <name>.plenio.json that Export Release wrote next to the song.");
      await Ot(e, { record: r, name: i.name });
    })().catch((r) => {
      const a = r instanceof pe ? `${i.name}: ${r.message}.` : r instanceof J && r.hint ? `${r.message} ${r.hint}` : String(r instanceof Error ? r.message : r);
      $n(e, "error", "Song not opened", a, 3e4);
    }));
  };
  return t.addEventListener("drop", n, !0), () => t.removeEventListener("drop", n, !0);
}
async function go(e) {
  const t = () => Gn(import.meta.url, Vn), { openContinueDialog: n } = await Ce(() => import("./openContinue-DxaK0S9G.mjs"), t);
  n(e.fetcher, (o) => Ot(e, o));
}
const Zr = "COMFY_DYNAMICCOMBO_V3";
function ea(e) {
  const t = e?.widgets_values_named;
  return t && typeof t == "object" && !Array.isArray(t) ? { ...t } : Array.isArray(e?.widgets_values) ? [...e.widgets_values] : void 0;
}
function ta(e) {
  return (e.widgets ?? []).filter((t) => t.serialize !== !1);
}
function na(e, t) {
  const n = ta(e);
  return Array.isArray(t) ? n.length === t.length && n.every((o, s) => o.value === t[s]) : n.every((o) => !(o.name in t) || o.value === t[o.name]);
}
function oa(e, t) {
  return (e.options?.values ?? []).includes(t);
}
function sa(e, t, n) {
  if (!t || !e.widgets || na(e, t)) return !1;
  let o = 0;
  for (let s = 0; s < e.widgets.length; s++) {
    const i = e.widgets[s];
    if (i.serialize === !1) continue;
    let r;
    if (Array.isArray(t)) {
      if (o >= t.length) break;
      r = t[o++];
    } else if (i.name in t)
      r = t[i.name];
    else
      continue;
    if (n.has(i.name) && !oa(i, r)) return !0;
    i.value !== r && (i.value = r);
  }
  return !0;
}
function ia(e) {
  const t = /* @__PURE__ */ new Set();
  for (const n of Object.values(e ?? {}))
    for (const [o, s] of Object.entries(n ?? {}))
      Array.isArray(s) && s[0] === Zr && t.add(o);
  return t;
}
const Ts = "plenio.eq/1", kt = 8, ke = 20, ra = 2e4, qe = 12, Ps = 15, Oe = ["peak", "low_shelf", "high_shelf"], Ls = ["peak", "notch", "highpass", "lowpass"], wo = [0.2, 10], yo = [0.25, 1];
function Le() {
  return { schema: Ts, preamp_db: 0, bands: [] };
}
function aa(e) {
  if (typeof e != "string" || !e.trim()) return Le();
  try {
    const t = JSON.parse(e);
    return typeof t != "object" || t === null || !Array.isArray(t.bands) ? null : {
      schema: Ts,
      preamp_db: typeof t.preamp_db == "number" ? t.preamp_db : 0,
      bands: t.bands.map((n, o) => ({
        id: typeof n.id == "string" && n.id ? n.id : `band-${o + 1}`,
        enabled: n.enabled !== !1,
        type: n.type ?? "peak",
        frequency_hz: Number(n.frequency_hz ?? 1e3),
        gain_db: Number(n.gain_db ?? 0),
        q: Number(n.q ?? Math.SQRT1_2),
        slope: Number(n.slope ?? 1)
      }))
    };
  } catch {
    return null;
  }
}
function Ne(e) {
  return JSON.stringify(e);
}
const oe = (e, t) => Number(e.toFixed(t));
function ee(e, t, n) {
  return Math.min(n, Math.max(t, e));
}
function Cs(e) {
  return e.db ?? Ps;
}
const bo = [6, 12, 18], ca = { 6: 8, 12: 14, 18: 20 };
function la(e, t) {
  return { ...e, db: ca[t] ?? Ps };
}
function Me(e, t) {
  return Math.log(ee(t, ke, e.maxHz) / ke) / Math.log(e.maxHz / ke) * e.width;
}
function vo(e, t) {
  return ke * (e.maxHz / ke) ** ee(t / e.width, 0, 1);
}
function be(e, t) {
  const n = Cs(e);
  return (1 - (ee(t, -n, n) + n) / (2 * n)) * e.height;
}
function xo(e, t) {
  const n = Cs(e);
  return (1 - ee(t / e.height, 0, 1)) * 2 * n - n;
}
function ko(e, t, n) {
  return n ? e + (t - e) * 0.2 : t;
}
function So(e, t, n) {
  return t.map((o, s) => `${s ? "L" : "M"}${Me(e, o).toFixed(1)},${be(e, n[s] ?? 0).toFixed(1)}`).join(" ");
}
function Un(e) {
  return Math.min(ra, 0.45 * e);
}
function ua(e) {
  const t = new Set(e.bands.map((o) => o.id));
  let n = e.bands.length + 1;
  for (; t.has(`band-${n}`); ) n++;
  return `band-${n}`;
}
function da(e, t, n = 0, o = 48e3) {
  if (e.bands.length >= kt) return null;
  const s = {
    id: ua(e),
    enabled: !0,
    type: "peak",
    frequency_hz: oe(ee(t, ke, Un(o)), 1),
    gain_db: oe(ee(n, -qe, qe), 1),
    q: 1,
    slope: 1
  };
  return { ...e, bands: [...e.bands, s] };
}
function We(e, t, n, o, s = 48e3) {
  return {
    ...e,
    bands: e.bands.map(
      (i) => i.id !== t ? i : {
        ...i,
        frequency_hz: oe(ee(n, ke, Un(s)), 1),
        gain_db: Oe.includes(i.type) ? oe(ee(o, -qe, qe), 1) : i.gain_db
      }
    )
  };
}
function cn(e, t, n) {
  return {
    ...e,
    bands: e.bands.map((o) => o.id === t ? { ...o, q: oe(ee(o.q * n, 0.2, 10), 3) } : o)
  };
}
function ln(e, t) {
  return { ...e, bands: e.bands.filter((n) => n.id !== t) };
}
function je(e) {
  const t = e.frequency_hz >= 1e3 ? `${oe(e.frequency_hz / 1e3, 2)} kHz` : `${Math.round(e.frequency_hz)} Hz`, n = Oe.includes(e.type) ? ` ${e.gain_db > 0 ? "+" : ""}${oe(e.gain_db, 1)} dB` : "";
  return `${e.type.replace("_", " ")} ${t}${n}, Q ${oe(e.q, 2)}`;
}
function fa(e, t) {
  const n = Ns[e.type] ?? e.type, o = e.frequency_hz >= 1e3 ? `${(e.frequency_hz / 1e3).toFixed(2)} kHz` : `${Math.round(e.frequency_hz)} Hz`, s = Oe.includes(e.type) ? ` ${e.gain_db > 0 ? "+" : ""}${e.gain_db.toFixed(1)} dB` : "", i = Ls.includes(e.type) ? ` Q ${oe(e.q, 2)}` : "";
  return `● ${t + 1} ${n} ${o}${s}${i}${e.enabled ? "" : " (off)"}`;
}
const Ns = {
  peak: "Bell",
  low_shelf: "Low shelf",
  high_shelf: "High shelf",
  highpass: "Low cut",
  lowpass: "High cut",
  notch: "Notch"
};
function un(e, { kilo: t = !1 } = {}) {
  let n = e.trim().replace(",", ".").replace(/\s*(hz|db)$/i, ""), o = 1;
  if (t && /k$/i.test(n) && (o = 1e3, n = n.slice(0, -1).trim()), !/^[+-]?(\d+\.?\d*|\.\d+)(e[+-]?\d+)?$/i.test(n)) return null;
  const s = Number(n) * o;
  return Number.isFinite(s) ? s : null;
}
function lt(e, t) {
  const n = Number(e);
  return Number.isFinite(n) ? n : t;
}
function St(e, t, n, o = 48e3) {
  return {
    ...e,
    bands: e.bands.map((s) => {
      if (s.id !== t) return s;
      const i = { ...s, ...n };
      return {
        ...i,
        frequency_hz: oe(ee(lt(i.frequency_hz, s.frequency_hz), ke, Un(o)), 1),
        gain_db: oe(ee(lt(i.gain_db, s.gain_db), -qe, qe), 1),
        q: oe(ee(lt(i.q, s.q), wo[0], wo[1]), 3),
        slope: oe(ee(lt(i.slope, s.slope), yo[0], yo[1]), 2),
        enabled: i.enabled !== !1
      };
    })
  };
}
function _o(e, t) {
  return St(e, t, { gain_db: 0 });
}
function Mo(e, t, n, { heightFraction: o = 0.7 } = {}) {
  if (!t.length || t.length !== n.length) return "";
  const s = n.filter((f) => Number.isFinite(f));
  if (!s.length) return "";
  const i = Math.max(...s), r = Math.min(...s), a = Math.max(i - r, 1e-6), c = e.height - 4, l = c - Math.max(12, e.height * ee(o, 0.1, 0.95));
  return `M${t.map((f, g) => {
    const h = n[g], y = Number.isFinite(h) ? (h - r) / a : 0;
    return `${Me(e, f).toFixed(1)},${(c - y * (c - l)).toFixed(1)}`;
  }).join(" L")} L${e.width.toFixed(1)},${c.toFixed(1)} L0,${c.toFixed(1)} Z`;
}
class pa {
  constructor(t, n = 50) {
    this.limit = n, this.entries = [t];
  }
  limit;
  entries;
  index = 0;
  get current() {
    return this.entries[this.index];
  }
  get canUndo() {
    return this.index > 0;
  }
  get canRedo() {
    return this.index < this.entries.length - 1;
  }
  /** Record a new state (a duplicate of the current one is ignored). */
  push(t) {
    Ne(t) !== Ne(this.current) && (this.entries = this.entries.slice(0, this.index + 1), this.entries.push(t), this.entries.length > this.limit && this.entries.shift(), this.index = this.entries.length - 1);
  }
  undo() {
    return this.canUndo ? (this.index -= 1, this.current) : null;
  }
  redo() {
    return this.canRedo ? (this.index += 1, this.current) : null;
  }
  reset(t) {
    this.entries = [t], this.index = 0;
  }
}
const ha = "http://www.w3.org/2000/svg", Eo = "plenio_eq_panel", Ge = "mode.bands", ge = { capture: !0 }, ae = { width: 560, height: 260 }, ut = ["#4aa3ff", "#f0a35e", "#6fbf73", "#d873c8", "#e0c65a", "#5ac8c8", "#b28df0", "#e08a8a"];
let dn = null;
function fe(e, t) {
  const n = document.createElementNS(ha, e);
  for (const [o, s] of Object.entries(t)) n.setAttribute(o, String(s));
  return n;
}
function Q(e, t, n) {
  const o = document.createElement(e);
  return t && (o.className = t), n !== void 0 && (o.textContent = n), o;
}
function _e(e, t, n) {
  const o = document.createElement("button");
  return o.className = e, o.textContent = t, o.setAttribute("aria-label", n), o.title = n, o;
}
function le(e, t) {
  return e.widgets?.find((n) => n.name === t);
}
function ma(e, t) {
  return e.bands.length === t.bands.length && e.bands.every((n, o) => {
    const s = t.bands[o];
    return s !== void 0 && n.type === s.type && n.enabled === s.enabled && Math.abs(n.frequency_hz - s.frequency_hz) < 0.5 && Math.abs(n.gain_db - s.gain_db) < 0.05 && Math.abs(n.q - s.q) < 0.01;
  });
}
function ga(e, t) {
  const n = Q("div", "plenio-eq"), o = Q("div", "plenio-eq-tools"), s = Q("select");
  s.setAttribute("aria-label", "EQ preset"), s.title = "EQ preset: sets every band at once (the list comes from resources/presets/eq.json)";
  const i = Q("select");
  i.setAttribute("aria-label", "Gain range"), i.title = "Gain range: the dB axis of the curve and how far a drag may go";
  for (const p of bo) i.append(new Option(`±${p} dB`, String(p)));
  const r = _e("", "↶", "Undo the last band change"), a = _e("", "↷", "Redo the last band change"), c = _e("", "reset", "Remove every band"), l = _e("", "compare", "Show the curve without the EQ (bypass)"), d = _e("", "bands as text", "Show or hide the plenio.eq/1 JSON widget"), f = Q("span", "plenio-eq-info");
  f.setAttribute("aria-live", "polite"), f.title = "What the panel is showing right now (the selected band, a note, or a hint)", o.append(s, i, r, a, c, l, d, f);
  const g = Q("div", "plenio-eq-mode"), h = fe("svg", {
    viewBox: `0 0 ${ae.width} ${ae.height}`,
    class: "plenio-eq-plot",
    role: "img",
    preserveAspectRatio: "none"
  });
  h.setAttribute("aria-label", "EQ response curve"), h.setAttribute("tabindex", "0"), h.setAttribute("title", "Drag a handle to move a band (Shift = fine), wheel = Q, double-click = new band, Delete = remove");
  const y = Q("div", "plenio-eq-strip"), x = Q("div", "plenio-eq-editor"), N = Q("div", "plenio-eq-fields");
  x.append(N), n.append(o, g, h, y, x);
  const X = e.addDOMWidget(Eo, Eo, n, {
    serialize: !1,
    getValue: () => "",
    setValue: () => {
    },
    getMinHeight: () => 420,
    getMaxHeight: () => 620
  });
  X.serialize = !1;
  let u = { sampleRate: 48e3, frequencies: [], response: [], settings: Le(), readonly: !0, note: "" }, S = null, P = null, b = !1, v = 12, _ = null, M = [], L = 0, E, G, B = null, k = !1;
  const A = /* @__PURE__ */ new Map();
  let R = null;
  const C = new pa(Le()), H = () => le(e, Ge), F = () => v, D = () => la({ ...ae, maxHz: Math.min(2e4, u.sampleRate / 2) }, F());
  function z(p, { record: w = !0 } = {}) {
    const m = H();
    if (!m) return;
    const $ = Ne(p);
    m.value = $, m.callback?.($), w && C.push(p), u = { ...u, settings: p }, Z(), Y(0);
  }
  async function Y(p = 120) {
    clearTimeout(E), E = setTimeout(async () => {
      const w = String(le(e, "mode")?.value ?? "flat");
      if (w !== "manual") {
        w === "flat" ? u = {
          ...u,
          settings: Le(),
          response: u.frequencies.map(() => 0),
          readonly: !0,
          note: "flat: no change"
        } : S !== w ? u = {
          ...u,
          settings: Le(),
          response: u.frequencies.map(() => 0),
          readonly: !0,
          note: `${w}: the bands are fitted to your audio when the workflow runs - run once to see the proposal here`
        } : u = { ...u, readonly: !0 }, Z();
        return;
      }
      const m = aa(H()?.value);
      if (!m) {
        u = { ...u, readonly: !0, note: "the bands are not valid JSON" }, Z();
        return;
      }
      Ne(m) !== Ne(C.current) && C.reset(m);
      const $ = ++L;
      try {
        const I = await no(t, m, u.sampleRate);
        if ($ !== L) return;
        u = {
          ...u,
          frequencies: I.frequency_hz,
          response: I.response_db,
          settings: I.settings,
          readonly: !1,
          note: ""
        };
      } catch (I) {
        u = { ...u, readonly: !1, note: I instanceof Error ? I.message : String(I) };
      }
      Z();
    }, p);
  }
  const ot = (p) => ({
    ...p.settings,
    bands: p.settings.bands.slice(0, kt)
  });
  function He() {
    if (!_) return "";
    const p = M.find((w) => w.name === _);
    return p && ma(ot(p), u.settings) ? _ : "";
  }
  function Z() {
    h.replaceChildren(), A.clear(), R = null;
    const p = D();
    for (const m of [-p.db, -p.db / 2, 0, p.db / 2, p.db])
      h.append(
        fe("line", { x1: 0, x2: p.width, y1: be(p, m), y2: be(p, m), class: m ? "grid" : "grid zero" })
      );
    for (const m of [100, 1e3, 1e4])
      h.append(fe("line", { x1: Me(p, m), x2: Me(p, m), y1: 0, y2: p.height, class: "grid" }));
    u.beforeDb?.length === u.frequencies.length && h.append(fe("path", { d: Mo(p, u.frequencies, u.beforeDb), class: "spectrum before" })), u.afterDb?.length === u.frequencies.length && h.append(fe("path", { d: Mo(p, u.frequencies, u.afterDb), class: "spectrum after" })), b ? h.append(fe("line", { x1: 0, x2: p.width, y1: be(p, 0), y2: be(p, 0), class: "curve flat" })) : u.frequencies.length && (R = fe("path", { d: So(p, u.frequencies, u.response), class: "curve" }), h.append(R)), !u.readonly && !b && u.settings.bands.forEach((m, $) => {
      const I = ut[$ % ut.length], W = Oe.includes(m.type) ? m.gain_db : 0, T = fe("circle", {
        cx: Me(p, m.frequency_hz),
        cy: be(p, W),
        r: m.id === P ? 9 : 7,
        class: m.id === P ? "handle selected" : "handle",
        style: `stroke: ${I}`,
        tabindex: 0,
        "data-band": m.id
      });
      T.setAttribute("aria-label", `Band ${$ + 1}: ${je(m)}`), m.enabled || T.classList.add("disabled"), T.append(fe("title", {})), T.lastChild.textContent = `Band ${$ + 1}: ${je(m)}`, T.addEventListener("pointerdown", (U) => Ci(U, m.id)), T.addEventListener("dblclick", (U) => {
        U.stopPropagation(), z(_o(u.settings, m.id));
      }), T.addEventListener("focus", () => Xt(m.id)), T.addEventListener("keydown", (U) => Jn(U, m.id)), T.addEventListener("wheel", (U) => {
        U.preventDefault();
        const Se = U.deltaY < 0 ? 1.15 : 1 / 1.15;
        z(cn(u.settings, m.id, Se));
      }), T.addEventListener("contextmenu", (U) => {
        U.preventDefault(), z(ln(u.settings, m.id));
      }), h.append(T), A.set(m.id, T);
    }), st(), Te(), Yt();
    const w = u.settings.bands.find((m) => m.id === P);
    f.textContent = u.note || (b ? "compare: the curve is off (the node still applies it)" : w ? je(w) : u.readonly ? `${u.settings.bands.length} band(s)` : `drag a handle, Shift = fine, wheel = Q, double-click = add · ${u.settings.bands.length}/${kt}`), s.disabled = u.readonly, r.disabled = !C.canUndo, a.disabled = !C.canRedo, c.disabled = u.readonly || !u.settings.bands.length, k && (k = !1, P && A.get(P)?.focus({ preventScroll: !0 })), i.value = String(v), s.value = He(), l.classList.toggle("active", b), d.hidden = !le(e, Ge), d.classList.toggle("active", Kt()), e.setDirtyCanvas?.(!0, !0);
  }
  function st() {
    if (y.replaceChildren(), u.readonly && !u.settings.bands.length) {
      y.append(Q("span", "plenio-eq-hint", u.note || "no bands"));
      return;
    }
    u.settings.bands.forEach((p, w) => {
      const m = Q("button", "plenio-eq-chip", fa(p, w));
      m.style.borderLeftColor = ut[w % ut.length], m.classList.toggle("selected", p.id === P), m.classList.toggle("disabled", !p.enabled), m.setAttribute("aria-label", `Edit band ${w + 1}`), m.title = `Band ${w + 1}: ${je(p)} - click to open its fields`, m.addEventListener("click", ($) => {
        $.stopPropagation(), P = P === p.id ? null : p.id, Z();
      }), y.append(m);
    });
  }
  function Te() {
    N.replaceChildren();
    const p = u.settings.bands.find((T) => T.id === P);
    if (!p || u.readonly) {
      x.style.display = "none";
      return;
    }
    x.style.display = "";
    const w = Q("span", "name", `Band ${u.settings.bands.indexOf(p) + 1}`);
    w.title = "The selected band";
    const m = Q("select");
    m.setAttribute("aria-label", "Band type"), m.title = "Band type: bell and shelves change the gain, the cuts and the notch do not";
    for (const [T, U] of Object.entries(Ns)) m.append(new Option(U, T));
    m.value = p.type, m.addEventListener("change", () => z(St(u.settings, p.id, { type: m.value })));
    const $ = Q("input");
    $.type = "checkbox", $.checked = p.enabled, $.setAttribute("aria-label", "Band enabled"), $.title = "Band enabled: off keeps the band in the list but out of the response", $.addEventListener("change", () => z(St(u.settings, p.id, { enabled: $.checked })));
    const I = [
      [
        "Hz",
        `${p.frequency_hz}`,
        70,
        (T) => Jt(p.id, "frequency_hz", un(T, { kilo: !0 }))
      ],
      ["dB", `${p.gain_db}`, 60, (T) => Jt(p.id, "gain_db", un(T))],
      ["Q", `${p.q}`, 60, (T) => Jt(p.id, "q", un(T))]
    ];
    N.append(w, m, $);
    for (const [T, U, Se, it] of I) {
      const te = Q("input", "number");
      te.value = U, te.style.width = `${Se}px`, te.setAttribute("aria-label", `Band ${T}`), te.title = T === "Hz" ? "Frequency of the band in Hz (the centre of a bell, the corner of a shelf)" : T === "dB" ? "Gain in dB (bell and shelves; the cuts and the notch have none)" : "Q: how narrow the band is - higher Q, smaller range";
      const rt = () => {
        it(te.value) || (te.value = U);
      };
      te.addEventListener("keydown", (de) => {
        de.key === "Enter" && rt();
      }), te.addEventListener("blur", rt), (T === "dB" && !Oe.includes(p.type) || T === "Q" && !Ls.includes(p.type)) && (te.disabled = !0), N.append(te);
    }
    const W = _e("", "remove", "Remove this band");
    W.addEventListener("click", (T) => {
      T.stopPropagation(), P = null, z(ln(u.settings, p.id));
    }), N.append(W);
  }
  function Yt() {
    g.replaceChildren();
    const p = String(le(e, "mode")?.value ?? "flat");
    if (p === "manual" || p === "flat") {
      g.style.display = "none";
      return;
    }
    g.style.display = "", g.append(
      Q(
        "span",
        "plenio-eq-hint",
        S === p ? `applied proposal (${u.settings.bands.length} band(s), ${p})` : `${p}: no proposal yet - it is computed on the next run`
      )
    );
    const w = _e("", "Edit these bands", "Copy the proposal into manual bands and edit it");
    w.disabled = !u.settings.bands.length, w.addEventListener("click", (m) => {
      m.stopPropagation();
      const $ = le(e, "mode");
      if (!$) return;
      $.value = "manual", $.callback?.("manual");
      const I = H();
      if (I) {
        const W = Ne(u.settings);
        I.value = W, I.callback?.(W);
      }
      C.reset(u.settings), Zt(), Y(0);
    }), g.append(w);
  }
  function Xt(p) {
    P = p, k = !0, Z();
  }
  function me(p) {
    P = p, Fe();
  }
  function Fe() {
    const p = D();
    u.settings.bands.forEach((m) => {
      const $ = A.get(m.id);
      if (!$) return;
      const I = Oe.includes(m.type) ? m.gain_db : 0;
      $.setAttribute("cx", String(Me(p, m.frequency_hz))), $.setAttribute("cy", String(be(p, I))), $.classList.toggle("selected", m.id === P), $.setAttribute("r", m.id === P ? "9" : "7");
    }), R && u.frequencies.length && R.setAttribute("d", So(p, u.frequencies, u.response));
    const w = u.settings.bands.find((m) => m.id === P);
    w && (f.textContent = je(w));
  }
  function Li() {
    clearTimeout(G), G = setTimeout(async () => {
      const p = u.settings, w = ++L;
      try {
        const m = await no(t, p, u.sampleRate);
        if (w !== L) return;
        u = { ...u, frequencies: m.frequency_hz, response: m.response_db }, Fe();
      } catch {
      }
    }, 60);
  }
  function Kt() {
    const p = le(e, Ge);
    return !!p && !p?.plenioHidden;
  }
  function Qt(p) {
    const w = le(e, Ge);
    w && (w.plenioHidden = !p, p ? delete w.computeSize : w.computeSize = () => [0, -4], e.setDirtyCanvas?.(!0, !0));
  }
  function Jt(p, w, m) {
    if (m === null) return !1;
    const $ = u.settings.bands.find((I) => I.id === p);
    return $ && $[w] === m || z(St(u.settings, p, { [w]: m })), !0;
  }
  function Ci(p, w) {
    p.preventDefault(), p.stopPropagation(), P !== w && me(w);
    const m = u.settings.bands.find((se) => se.id === w);
    if (!m) return;
    B = { hz: m.frequency_hz, db: m.gain_db };
    let $ = !1, I = !1;
    const W = p.currentTarget;
    try {
      W?.setPointerCapture?.(p.pointerId);
    } catch {
    }
    const T = h.getBoundingClientRect(), U = T.width ? T.left : 0, Se = T.height ? T.top : 0, it = T.width || ae.width, te = T.height || ae.height, rt = (se, at) => se >= U - 1 && se <= U + it + 1 && at >= Se - 1 && at <= Se + te + 1;
    function de() {
      if (!I) {
        I = !0;
        try {
          W?.releasePointerCapture?.(p.pointerId);
        } catch {
        }
        window.removeEventListener("pointermove", to, ge), window.removeEventListener("pointerup", de, ge), window.removeEventListener("pointercancel", de, ge), window.removeEventListener("blur", de, ge), B = null, $ && z(u.settings);
      }
    }
    const to = (se) => {
      if (I || !B) return;
      if (se.buttons === 0) {
        de();
        return;
      }
      if (!rt(se.clientX, se.clientY)) return;
      const at = ae.width / it, Oi = ae.height / te, Ii = (se.clientX - U) * at, Ri = (se.clientY - Se) * Oi, Bi = Me(D(), B.hz), qi = be(D(), B.db), Di = vo(D(), ko(Bi, Ii, se.shiftKey)), zi = xo(D(), ko(qi, Ri, se.shiftKey));
      u = { ...u, settings: We(u.settings, w, Di, zi, u.sampleRate) }, $ = !0, Fe(), Li();
    };
    window.addEventListener("pointermove", to, ge), window.addEventListener("pointerup", de, ge), window.addEventListener("pointercancel", de, ge), window.addEventListener("blur", de, ge);
  }
  function Jn(p, w) {
    const m = u.settings.bands.find((T) => T.id === w);
    if (!m) return;
    const $ = p.shiftKey ? 0.1 : 0.5, I = p.shiftKey ? 1.01 : 1.06;
    let W = null;
    p.key === "ArrowUp" ? W = We(u.settings, w, m.frequency_hz, m.gain_db + $, u.sampleRate) : p.key === "ArrowDown" ? W = We(u.settings, w, m.frequency_hz, m.gain_db - $, u.sampleRate) : p.key === "ArrowRight" ? W = We(u.settings, w, m.frequency_hz * I, m.gain_db, u.sampleRate) : p.key === "ArrowLeft" ? W = We(u.settings, w, m.frequency_hz / I, m.gain_db, u.sampleRate) : p.key === "+" ? W = cn(u.settings, w, 1.15) : p.key === "-" ? W = cn(u.settings, w, 1 / 1.15) : p.key === "0" ? W = _o(u.settings, w) : (p.key === "Delete" || p.key === "Backspace") && (W = ln(u.settings, w)), W && (p.preventDefault(), z(W));
  }
  h.addEventListener("keydown", (p) => {
    P && p.target === h && Jn(p, P);
  }), h.addEventListener("dblclick", (p) => {
    if (u.readonly || b) return;
    const w = h.getBoundingClientRect(), m = ae.width / (w.width || ae.width), $ = ae.height / (w.height || ae.height), I = (p.clientX - w.left) * m, W = (p.clientY - w.top) * $, T = da(u.settings, vo(D(), I), xo(D(), W), u.sampleRate);
    T ? (P = T.bands[T.bands.length - 1].id, z(T)) : (u = { ...u, note: `the EQ has at most ${kt} bands` }, Z());
  }), s.append(new Option("preset…", "")), dn ??= ji(t).then((p) => p.manual).catch(() => []), dn.then((p) => {
    M = p;
    for (const w of p) s.append(new Option(w.name, w.name));
    s.value = He();
  }), s.addEventListener("change", async () => {
    const p = (await dn)?.find((w) => w.name === s.value);
    p && (_ = p.name, z(ot(p)));
  }), i.addEventListener("change", () => {
    const p = Number(i.value);
    v = bo.find((w) => w === p) ?? 12, Z();
  }), r.addEventListener("click", () => {
    const p = C.undo();
    p && z(p, { record: !1 });
  }), a.addEventListener("click", () => {
    const p = C.redo();
    p && z(p, { record: !1 });
  }), c.addEventListener("click", () => {
    P = null, z(Le());
  }), l.addEventListener("click", () => {
    b = !b, Z();
  }), d.addEventListener("click", () => {
    Qt(!Kt()), Z();
  });
  function Zt() {
    for (const p of ["mode", Ge]) {
      const w = le(e, p);
      if (!w || w.plenioWatched) continue;
      w.plenioWatched = !0;
      const m = w.callback;
      w.callback = ($) => {
        m?.($), setTimeout(() => {
          Kt() || Qt(!1), Y();
        });
      };
    }
  }
  Zt(), Qt(!1), Y(0);
  let Zn = null, eo = null;
  const Ni = setInterval(() => {
    if (!n.isConnected) {
      clearInterval(Ni);
      return;
    }
    const p = String(le(e, "mode")?.value ?? "flat"), w = String(H()?.value ?? "");
    p === Zn && w === eo || (Zn = p, eo = w, Zt(), Y(0));
  }, 700);
  return {
    showExecuted(p) {
      const w = p?.plenio_eq, m = w?.[w.length - 1];
      if (!m) return;
      const $ = String(le(e, "mode")?.value ?? "flat"), I = $ === "manual";
      S = I || $ === "flat" ? null : $, u = {
        sampleRate: m.sample_rate,
        frequencies: m.frequency_hz,
        response: m.response_db,
        settings: m.settings,
        readonly: !I,
        note: I ? "" : `applied: ${m.settings.bands.length} band(s)`,
        beforeDb: m.spectrum_before_db,
        afterDb: m.spectrum_after_db
      }, I ? Y(0) : Z();
    }
  };
}
const Yn = {
  PlenioSongBrief: "one song, stop to review",
  PlenioCoverBrief: "one cover, stop to review"
}, wa = new Set(Ft.map((e) => Wn[e]));
function ya(e, t) {
  return !(e in Yn) || !t || typeof t != "object" || Array.isArray(t) ? [] : Object.entries(t).filter(([n, o]) => wa.has(n) && ks(o)).map(([n]) => n);
}
const $o = ["written from the idea below", "my own, sung as written below"], Os = 7, fn = Os + 4;
function ba(e) {
  return !["sung", "sparse vocals"].includes(String(e[Os])) || $o.includes(e[fn]) ? e : [...e.slice(0, fn), $o[0], "", ...e.slice(fn)];
}
function va(e, t) {
  for (const n of Object.values(e.input ?? {})) {
    const o = n?.[t];
    if (!Array.isArray(o)) continue;
    if (Array.isArray(o[0])) return o[0];
    const s = o[1]?.options;
    return Array.isArray(s) ? s : [];
  }
  return [];
}
const xa = {
  PlenioSongBrief: { arrangement: { simple: "off" } },
  PlenioCoverBrief: { arrangement: { simple: "off" } }
};
function ka(e, t) {
  const n = xa[e];
  if (!n) return [];
  const o = [];
  for (const s of t ?? []) {
    const i = n[s.name]?.[String(s.value)];
    i !== void 0 && (s.value = i, o.push(s.name));
  }
  return o;
}
const Ao = 6, Sa = 8, _a = 18;
function Ma(e) {
  if (e[Ao] !== "tags" || e.length > _a) return e;
  const t = Ao + 1 + Sa;
  return [...e.slice(0, t), "", ...e.slice(t)];
}
function Ea(e, t) {
  if (e.name === "PlenioExportRelease" && t && Array.isArray(t.widgets_values)) {
    const c = Ma(t.widgets_values);
    return c === t.widgets_values ? t : { ...t, widgets_values: c };
  }
  const n = Yn[e.name];
  if (!n || !t) return t;
  const o = va(e, "mode"), s = t.widgets_values, i = t.widgets_values_named;
  let r = t;
  Array.isArray(s) && s.length && !o.includes(s[0]) && (r = { ...r, widgets_values: [n, ...s] }), i && typeof i == "object" && !Array.isArray(i) && !("mode" in i) && (r = { ...r, widgets_values_named: { mode: n, ...i } });
  const a = ya(e.name, r.widgets_values_named);
  if (a.length) {
    const c = { ...r.widgets_values_named };
    for (const l of a) c[l] = "";
    r = { ...r, widgets_values_named: c };
  }
  if (e.name === "PlenioSongBrief" && Array.isArray(r.widgets_values)) {
    const c = ba(r.widgets_values);
    c !== r.widgets_values && (r = { ...r, widgets_values: c });
  }
  return r;
}
const De = "PlenioModelChoice", $a = "plenio.models_missing", _t = "auto", To = "component.file";
function Aa(e) {
  return e.replace(/\.(safetensors|ckpt|bin|gguf|pt|pth)$/i, "");
}
function Ta(e) {
  return (e.includes(": ") ? e.slice(e.indexOf(": ") + 2) : e).split(",")[0].trim();
}
function Pa(e, t) {
  const n = String(e ?? "");
  if (n === _t) {
    const s = t?.pick;
    if (!s?.file) return _t;
    const i = s.source === "config" ? "pinned in config.toml" : Ta(s.reason);
    return `${_t} · ${Aa(s.file)} · ${i}${s.installed ? "" : " · to download"}`;
  }
  const o = t?.files?.[n];
  return o ? `${n} · does not fit: ${o}` : n;
}
function La(e) {
  const t = e.file || "a model file", n = e.folder ? `models/${e.folder}` : "its model folder", o = e.url ? `Download it from ${e.url} into ${n}, then run again.` : `It is a file of your own: put it into ${n}, or set the field to auto.`;
  return { summary: `Model missing: ${t}`, detail: o };
}
function Ca(e, t) {
  if (!t) return !1;
  const n = String(e ?? "");
  return n === _t ? t.pick ? !t.pick.installed : !1 : !(n in t.files);
}
function An(e) {
  return String(e.widgets?.find((t) => t.name === "component")?.value ?? "");
}
function Po(e, t) {
  const n = (o) => Pa(o, t());
  if (e.options && typeof e.options == "object")
    try {
      e.options.getOptionLabel = n;
      return;
    } catch {
    }
  try {
    e.options = { ...e.options, getOptionLabel: n };
  } catch {
  }
}
async function Na(e) {
  try {
    const t = await e.fetchApi("/plenio/models/files");
    return t.ok ? (await t.json()).components ?? {} : {};
  } catch {
    return {};
  }
}
class Oa {
  constructor(t) {
    this.fetcher = t;
  }
  fetcher;
  files = {};
  info(t) {
    return this.files[t];
  }
  async refresh() {
    this.files = await Na(this.fetcher);
  }
  /** The node's file field shows the labels of its current component (its child widget is made anew when the
   * component changes: called again then). */
  label(t) {
    const n = t.widgets?.find((o) => o.name === To);
    n && Po(n, () => this.info(An(t)));
  }
  /** A block's promoted fields that show a Model Choice inside it: the field whose list is that node's list. */
  labelBlock(t) {
    const n = (t.subgraph?.nodes ?? []).filter((s) => s.type === De || s.comfyClass === De), o = /* @__PURE__ */ new Set();
    for (const s of n) {
      const r = s.widgets?.find((l) => l.name === To)?.options?.values;
      if (!Array.isArray(r)) continue;
      const a = (t.widgets ?? []).find(
        (l) => !o.has(l) && l.type === "combo" && Ia(l.options?.values, r)
      );
      if (!a) continue;
      o.add(a);
      const c = An(s);
      Po(a, () => this.info(c));
    }
  }
}
function Ia(e, t) {
  return Array.isArray(e) && e.length === t.length && e.every((n, o) => n === t[o]);
}
const Is = /* @__PURE__ */ new Map(), Tn = /* @__PURE__ */ new Set();
function Lo(e, t) {
  Is.set(e, t);
  for (const n of Tn) n(e);
}
function Pe(e) {
  return Is.get(e) ?? null;
}
function Ra(e) {
  return Tn.add(e), () => Tn.delete(e);
}
const Rs = /* @__PURE__ */ new Map();
function Ba(e) {
  e?.draft_sha256 && Rs.set(e.draft_sha256, e);
}
function qa(e) {
  return e ? Rs.get(e) ?? null : null;
}
const Co = "Plenio.OpenPlayer", No = "plenio-player", Da = "▶ Open in the Plenio Player";
function Pn(e, t, n, o, s = 12e3) {
  e.extensionManager?.toast?.add({ severity: t, summary: n, detail: o, life: s });
}
async function za(e) {
  const t = await e.fetchApi("/plenio/player/open", {
    method: "POST",
    headers: { "Content-Type": "application/json" },
    body: "{}"
  }), n = await t.json().catch(() => ({}));
  if (!t.ok) {
    const o = n?.error ?? {};
    throw new J(o.message ?? `The Plenio Player did not start (${t.status})`, o.hint ?? null);
  }
  return n;
}
function Oo(e, t) {
  const n = e.endsWith("/") ? e : `${e}/`;
  return t ? `${n}#/record/${encodeURIComponent(t)}` : `${n}#/`;
}
async function Mt(e, t = null, n = window) {
  const o = n.open("", No);
  let s = !0;
  try {
    s = !o || o.location.href === "about:blank";
  } catch {
    s = !1;
  }
  if (o && s)
    try {
      o.document.title = "Plenio Player", o.document.body.style.cssText = "margin:0;height:100vh;display:grid;place-items:center;background:#0a0910;color:#a99fc0;font:600 18px system-ui,sans-serif", o.document.body.textContent = "Starting the Plenio Player …";
    } catch {
    }
  try {
    const i = await za(e.fetcher);
    o ? ((s || t) && (o.location.href = Oo(i.url, t)), o.focus()) : n.open(Oo(i.url, t), No), i.started && Pn(e.app, "success", "Plenio Player started", `${i.url} - it keeps running when ComfyUI stops; stop it on its Settings page.`);
  } catch (i) {
    o && s && o.close();
    const r = i instanceof J && i.hint ? ` ${i.hint}` : "";
    Pn(e.app, "error", "Plenio Player", `${i instanceof Error ? i.message : String(i)}${r}`, 2e4);
  }
}
function Ha(e, t) {
  const n = /* @__PURE__ */ new WeakMap(), o = e.prototype, s = o.onNodeCreated;
  o.onNodeCreated = function() {
    s?.call(this);
    const r = this.addWidget?.("button", Da, null, () => {
      Mt(t, n.get(this) ?? null);
    }, { serialize: !1 });
    r && (r.serialize = !1);
  }, e.prototype.onExecuted = K(e.prototype.onExecuted, function(i) {
    const r = i?.plenio_player, a = r?.[r.length - 1]?.record;
    a && n.set(this, a);
  });
}
const Fa = /* @__PURE__ */ new Set(["127.0.0.1", "localhost", "[::1]"]);
function Wa(e, t) {
  if (e === t) return !0;
  try {
    const n = new URL(e);
    return n.protocol !== "http:" && n.protocol !== "https:" ? !1 : Fa.has(n.hostname) || n.hostname === new URL(t).hostname;
  } catch {
    return !1;
  }
}
function ja(e, t = window, n = 1500) {
  const o = new URLSearchParams(t.location.search);
  if (o.get("plenio") !== "continue") return !1;
  o.delete("plenio");
  const s = o.toString();
  t.history.replaceState(t.history.state, "", `${t.location.pathname}${s ? `?${s}` : ""}${t.location.hash}`);
  const i = t.opener;
  if (!i) return !0;
  const r = (a) => {
    const c = a.data;
    c?.type !== "plenio-continue" || a.source !== i || !Wa(a.origin, t.location.origin) || (t.removeEventListener("message", r), Ot(e, { record: c.record, name: String(c.name || "the Plenio Player") }).catch((l) => {
      const d = l instanceof J && l.hint ? ` ${l.hint}` : "";
      Pn(e.app, "error", "Continue a song", `${l instanceof Error ? l.message : String(l)}${d}`, 2e4);
    }));
  };
  return t.addEventListener("message", r), t.setTimeout(() => i.postMessage({ type: "plenio-ready" }, "*"), n), !0;
}
const Ga = {
  "one song, stop to review": "new song every run",
  "one cover, stop to review": "new cover every run"
}, Va = 2e3, Ua = 3e4;
function Ya(e, t, n, o) {
  const s = Ga[t];
  return !s || n <= 0 && o <= 1 ? null : {
    summary: "These runs stop for your review",
    detail: `${e}: "${t}" - each run waits at the Song Sheets until you press Approve, so queued runs render nothing by themselves. For runs that go through, choose "${s}" in the brief's mode.`
  };
}
class Xa {
  constructor(t, n = Date.now) {
    this.notify = t, this.now = n;
  }
  notify;
  now;
  /** Runs the server has (running and waiting), from its ``status`` events. */
  queued = 0;
  recent = [];
  lastNotice = -1 / 0;
  status(t) {
    typeof t == "number" && Number.isFinite(t) && (this.queued = Math.max(0, t));
  }
  /** A run of a brief in ``mode`` is being queued. */
  queuing(t, n) {
    const o = this.now();
    this.recent = [...this.recent.filter((i) => o - i < Va), o];
    const s = Ya(t, n, this.queued, this.recent.length);
    !s || o - this.lastNotice < Ua || (this.lastNotice = o, this.notify(s));
  }
  /** Hear of every run queued with this brief node (its *mode* widget's ``beforeQueued``). */
  watch(t) {
    const n = t.widgets?.find((s) => s.name === "mode");
    if (!n) return;
    const o = n.beforeQueued;
    n.beforeQueued = (s) => {
      o?.(s), s?.isPartialExecution || this.queuing(String(t.title || t.type), String(n.value ?? ""));
    };
  }
}
const pn = {
  stop: { icon: "⏸", label: "review stop", color: "#2f6fb0", frame: !1 },
  waiting: { icon: "⏸", label: "waiting for your approval", color: "#c98a12", frame: !0 },
  approved: { icon: "✓", label: "approved", color: "#2f8a55", frame: !1 },
  ok: { icon: "✓", label: "", color: "#2f8a55", frame: !1 },
  warning: { icon: "⚠", label: "warning", color: "#b87a0a", frame: !1 },
  error: { icon: "✖", label: "error", color: "#c0392b", frame: !0 },
  skipped: { icon: "–", label: "not needed", color: "#5d6b80", frame: !1 }
};
function Ka(e) {
  return e === "ok" || e === "warning" || e === "error" || e === "skipped" ? e : null;
}
function Qa(e, t) {
  return e === "stop for review" ? !0 : e === "as the brief says" ? !!t && t.includes("stop to review") : !1;
}
let Bs = !0;
function qs(e) {
  Bs = e;
}
function Ds(e, t, n) {
  return e === "waiting" && t && n !== !1;
}
function zs(e) {
  if (/^(conflict|invalid)/.test(e.status)) return "error";
  if (e.waiting) return "waiting";
  if (e.review === "stop for review" && e.approved) return "approved";
  const t = new Set(e.findings.map((n) => n.severity));
  return t.has("error") ? "error" : t.has("warning") ? "warning" : "ok";
}
function Ja(e) {
  switch (e) {
    case "stop":
      return "⏸ stops here for review";
    case "waiting":
      return Bs ? "⏸ waiting for your approval: Edit, Approve - the run goes on" : "⏸ waiting for your approval: Edit, Approve, run again";
    case "approved":
      return "✓ approved";
    case "error":
      return "✖ fix the sheet (its Edit button)";
    case "warning":
      return "⚠ warnings";
    case "ok":
      return "✓ passed";
    case "skipped":
      return "– not needed";
    default:
      return "▶ runs through, no review stop";
  }
}
const It = /* @__PURE__ */ new WeakMap(), Qe = /* @__PURE__ */ new Set();
function Ln(e) {
  return It.get(e) ?? null;
}
function Ie(e, t) {
  t ? It.set(e, t) : It.delete(e), e.setDirtyCanvas?.(!0, !0);
  for (const n of Qe) n(e);
}
function Za(e) {
  for (const t of e) It.delete(t);
  for (const t of Qe) t(null);
}
function ec() {
  for (const e of Qe) e(null);
}
function tc(e) {
  return Qe.add(e), () => Qe.delete(e);
}
const Io = "600 12px sans-serif", dt = 20, hn = 7;
function nc(e) {
  return e.label ? `${e.icon} ${e.label}` : e.icon;
}
function oc(e) {
  const t = e ? nc(e) : "";
  return {
    height: e ? dt : 0,
    getWidth(n) {
      if (!e) return 0;
      n.save(), n.font = Io;
      const o = n.measureText(t).width + 2 * hn;
      return n.restore(), o;
    },
    draw(n, o, s) {
      if (!e) return;
      n.save(), n.font = Io;
      const i = n.measureText(t).width + 2 * hn;
      n.fillStyle = e.color, n.beginPath(), typeof n.roundRect == "function" ? n.roundRect(o, s, i, dt, 5) : n.rect(o, s, i, dt), n.fill(), n.fillStyle = "#ffffff", n.textBaseline = "middle", n.fillText(t, o + hn, s + dt / 2 + 0.5), n.restore();
    }
  };
}
const sc = "PlenioSongSheet", ic = 30;
function Hs(e, t) {
  const n = e.widgets?.find((o) => o.name === t);
  return n ? String(n.value ?? "") : null;
}
function rc(e) {
  const t = e.inputs?.findIndex((n) => n.name === "brief") ?? -1;
  if (t < 0) return null;
  try {
    const n = e.getInputNode?.(t);
    return n ? Hs(n, "mode") : null;
  } catch {
    return null;
  }
}
function Cn(e) {
  const t = Ln(e);
  return t || (e.type !== sc || e.mode === 2 || e.mode === 4 ? null : Qa(Hs(e, "review") ?? "continue", rc(e)) ? "stop" : null);
}
function ac(e) {
  const t = e?.plenio_sheet, n = t?.[t.length - 1];
  if (n) return zs(n);
  const o = e?.plenio_summary;
  return Ka(o?.[o.length - 1]?.status);
}
function cc(e, t) {
  const n = e.prototype, o = n.onNodeCreated;
  n.onNodeCreated = function() {
    o?.call(this);
    const s = this;
    s.badges?.push(() => {
      const i = Cn(s);
      return oc(i ? pn[i] : null);
    });
  }, n.onDrawForeground = K(n.onDrawForeground, function(s) {
    const i = Cn(this);
    !i || !pn[i].frame || this.flags?.collapsed || !this.size || lc(s, pn[i], this.size, ic, t.scale());
  }), n.onExecuted = K(n.onExecuted, function(s) {
    const i = ac(s);
    i && (Ie(this, i), i === "waiting" && t.toast(
      `Stopped at ${this.title || "the Song Sheet"}`,
      "Waiting for your approval: open it with its Edit button, check the documents, press Approve, then run again."
    ));
  });
}
function lc(e, t, n, o, s) {
  const i = Math.max(3, 3 / Math.max(s, 0.05));
  e.save(), e.strokeStyle = t.color, e.lineWidth = i, e.beginPath();
  const r = i / 2 + 3;
  typeof e.roundRect == "function" ? e.roundRect(-r, -o - r, n[0] + 2 * r, n[1] + o + 2 * r, 10) : e.rect(-r, -o - r, n[0] + 2 * r, n[1] + o + 2 * r), e.stroke(), e.restore();
}
function _d(e, t) {
  const n = [];
  let o = 0;
  return e.bars.forEach((s, i) => {
    const r = t?.[i] ?? null, a = r && r[1] > r[0] ? [r[0], r[1]] : null, c = a ? a[1] - a[0] : s.duration_s;
    n.push({ scoreStart: s.start_s, scoreDur: s.duration_s, realStart: o, realDur: c, source: a }), o += c;
  }), n;
}
function Fs(e, t, n) {
  let o = null;
  for (const s of e)
    if (s[n] <= t + ne) o = s;
    else break;
  return o ?? e[0] ?? null;
}
function Ae(e, t) {
  const n = Fs(e, t, "scoreStart");
  if (!n) return t;
  const o = n.scoreDur > 0 ? (t - n.scoreStart) / n.scoreDur : 0;
  return n.realStart + o * n.realDur;
}
function uc(e, t) {
  const n = Fs(e, t, "realStart");
  if (!n) return t;
  const o = n.realDur > 0 ? (t - n.realStart) / n.realDur : 0;
  return n.scoreStart + o * n.scoreDur;
}
function Md(e, t, n) {
  const o = Ae(e, t), s = n == null ? 1 / 0 : Ae(e, n), i = [];
  for (const r of e) {
    if (!r.source) continue;
    const a = r.realStart + r.realDur, c = Math.max(r.realStart, o), l = Math.min(a, s);
    if (l <= c + ne) continue;
    let d = r.source[0] + (c - r.realStart) / r.realDur * (r.source[1] - r.source[0]), f = c - o, g = l - c;
    if (d < 0 && (f -= d, g += d, d = 0, g <= ne))
      continue;
    const h = i.at(-1);
    h && Math.abs(h.at + h.duration - f) < ne && Math.abs(h.offset + h.duration - d) < 0.01 ? h.duration += g : i.push({ at: f, offset: d, duration: g });
  }
  return i;
}
const Ws = 0.04, ne = 1e-3, dc = 0.25, fc = 2;
function Rt(e) {
  return Math.min(fc, Math.max(dc, Number.isFinite(e) ? e : 1));
}
function Ed(e, t) {
  const n = Rt(t.speed), o = t.to ?? e.duration_s, s = [], i = t.clock?.length ? t.clock : null, r = i ? Ae(i, t.from) : t.from, a = (c) => (i ? Ae(i, c) : c) - r;
  for (const c of ["Vocal", "Ins"])
    if (t.voices[c])
      for (const l of e.notes?.[c] ?? []) {
        if (l.start_s < t.from - ne || l.start_s >= o - ne) continue;
        const d = Math.min(l.start_s + l.duration_s, o), f = Math.max(0, a(l.start_s));
        s.push({ at: f / n, duration: (a(d) - f) / n, midi: l.midi, part: c });
      }
  if (t.voices.chords)
    for (const c of e.chords ?? []) {
      const l = Math.min(c.start_s + c.duration_s, o), d = Math.max(c.start_s, t.from);
      if (!(l <= d + ne))
        for (const f of c.pitches)
          s.push({ at: a(d) / n, duration: (a(l) - a(d)) / n, midi: f, part: "chord" });
    }
  if (t.voices.guide)
    for (const c of t.guide ?? []) {
      if (c.start_s < t.from - ne || c.start_s >= o - ne) continue;
      const l = Math.min(c.start_s + c.duration_s, o), d = Math.max(0, a(c.start_s));
      s.push({ at: d / n, duration: (a(l) - d) / n, midi: c.midi, part: "guide" });
    }
  if (t.metronome)
    for (const c of e.bars) {
      const l = Number(c.meter.split("/")[0]) || 1;
      for (let d = 0; d < l; d++) {
        const f = c.start_s + d * c.duration_s / l;
        f < t.from - ne || f >= o - ne || s.push({
          at: Math.max(0, a(f)) / n,
          duration: Ws,
          midi: d === 0 ? 96 : 89,
          part: "click"
        });
      }
    }
  return s.sort((c, l) => c.at - l.at || c.midi - l.midi);
}
function $d(e, t) {
  const n = Math.max(t.from, t.to ?? e.duration_s), o = t.clock?.length ? t.clock : null, s = o ? Ae(o, n) - Ae(o, t.from) : n - t.from;
  return Math.max(0, s) / Rt(t.speed);
}
function Ad(e, t, n, o, s, i) {
  const r = e && t > 0 ? e.duration_s / t : 0, a = e && r > 0 ? Math.max(0, n - e.start_s) : 0, c = r > 0 ? Math.floor(a / r + 1e-6) : 0, l = r > 0 ? (a - c * r) / r * i : 0, d = l > 1e-3 ? 0 : 1, f = Math.max(0, o * t);
  return Array.from({ length: f }, (g, h) => {
    const y = d + f - 1 - h, x = ((c - y) % t + t) % t === 0;
    return { at: Math.max(0, s - l - y * i), duration: Ws, midi: x ? 96 : 89, part: "click" };
  });
}
function Td(e, t) {
  const n = e.clock?.length ? e.clock : null;
  return n ? uc(n, Ae(n, e.from) + t * Rt(e.speed)) : e.from + t * Rt(e.speed);
}
function Pd(e, t, n) {
  return (e.elements ?? []).filter(
    (o) => o.kind === "note" && n[o.voice] && o.start_s <= t + ne && t < o.start_s + o.duration_s - ne
  ).map((o) => o.id);
}
function pc(e) {
  return 440 * 2 ** ((e - 69) / 12);
}
const hc = [
  "plain",
  "soft",
  "piano",
  "epiano",
  "strings",
  "pad",
  "organ",
  "flute",
  "voice",
  "pluck",
  "lead",
  "bass",
  "mallets"
], Ld = {
  plain: { label: "Plain", hint: "a plain sine tone (the editor’s classic sound)" },
  soft: { label: "Soft lead", hint: "a soft triangle tone" },
  piano: { label: "Piano", hint: "a struck string that fades and darkens" },
  epiano: { label: "Electric piano", hint: "a bell-like electric piano (FM)" },
  strings: { label: "Strings", hint: "a string section: slow bow, vibrato" },
  pad: { label: "Pad", hint: "a slow, wide synth pad" },
  organ: { label: "Organ", hint: "drawbar organ" },
  flute: { label: "Flute", hint: "a breathy flute with vibrato" },
  voice: { label: "Voice “ah”", hint: "a sung “ah” (formants) - good for the Vocal track" },
  pluck: { label: "Pluck", hint: "a plucked string, like a guitar" },
  lead: { label: "Synth lead", hint: "a bright synth lead" },
  bass: { label: "Bass", hint: "a round bass" },
  mallets: { label: "Mallets", hint: "marimba / vibraphone (FM)" }
};
function ft(e) {
  return typeof e == "string" && hc.includes(e);
}
function js() {
  return { Vocal: "soft", Ins: "plain", chord: "plain", guide: "plain" };
}
function mc(e) {
  const t = js(), n = typeof e == "object" && e !== null ? e : {};
  return {
    Vocal: ft(n.Vocal) ? n.Vocal : t.Vocal,
    Ins: ft(n.Ins) ? n.Ins : t.Ins,
    chord: ft(n.chord) ? n.chord : t.chord,
    guide: ft(n.guide) ? n.guide : t.guide
  };
}
const gc = {
  plain: 1,
  soft: 1,
  piano: 1.35,
  epiano: 1.2,
  strings: 0.8,
  pad: 0.75,
  organ: 1.1,
  flute: 0.95,
  voice: 4.1,
  pluck: 0.8,
  lead: 0.75,
  bass: 0.8,
  mallets: 1.15
}, Ro = /* @__PURE__ */ new WeakMap();
function mn(e, t, n) {
  let o = Ro.get(e);
  o || Ro.set(e, o = /* @__PURE__ */ new Map());
  let s = o.get(t);
  if (!s) {
    const i = new Float32Array(n.length + 1), r = new Float32Array(n.length + 1);
    n.forEach((a, c) => r[c + 1] = a), s = e.createPeriodicWave(i, r), o.set(t, s);
  }
  return s;
}
const Bo = /* @__PURE__ */ new WeakMap();
function Gs(e) {
  let t = Bo.get(e);
  if (!t) {
    t = e.createBuffer(1, e.sampleRate, e.sampleRate);
    const n = t.getChannelData(0);
    let o = 1;
    for (let s = 0; s < n.length; s++)
      o = o * 16807 % 2147483647, n[s] = o / 2147483647 * 2 - 1;
    Bo.set(e, t);
  }
  return t;
}
function q(e, t, n, o = 0) {
  const s = e.createOscillator();
  return typeof t == "string" ? s.type = t : s.setPeriodicWave(t), s.frequency.value = n, s.detune.value = o, s;
}
function we(e, t) {
  const n = e.createGain();
  return n.gain.value = t, n;
}
function ce(e, t, n, o = 0.7) {
  const s = e.createBiquadFilter();
  return s.type = t, s.frequency.value = Math.min(n, e.sampleRate / 2 - 100), s.Q.value = o, s;
}
function Ve(e, t, n, o, s, i) {
  const r = q(e, "sine", o), a = e.createGain();
  a.gain.setValueAtTime(0, n), a.gain.setValueAtTime(0, n + i), a.gain.linearRampToValueAtTime(s, n + i + 0.4), r.connect(a);
  for (const c of t) a.connect(c.detune);
  return r;
}
function gn(e, t, n, o, s, i) {
  const r = e.createBufferSource();
  r.buffer = Gs(e);
  const a = ce(e, "bandpass", o, 1.2), c = e.createGain();
  return c.gain.setValueAtTime(s, n), c.gain.setTargetAtTime(0, n, i), r.connect(a).connect(c).connect(t), r;
}
const Et = (e, t) => Math.min(t * 2.5, Math.max(t * 0.3, t * 2 ** ((60 - e) / 24))), qo = {
  plain: {
    attack: 0.012,
    sustain: 0.85,
    decay: 0.4,
    release: 0.015,
    build: (e, t, n) => [Do(q(e, "sine", n), t)]
  },
  soft: {
    attack: 0.012,
    sustain: 0.85,
    decay: 0.4,
    release: 0.015,
    build: (e, t, n) => [Do(q(e, "triangle", n), t)]
  },
  piano: {
    attack: 3e-3,
    sustain: 0,
    decay: 1.4,
    release: 0.09,
    build(e, t, n, o, s, i) {
      const r = mn(e, "piano", [1, 0.62, 0.36, 0.27, 0.16, 0.12, 0.07, 0.06, 0.035, 0.02, 0.012, 8e-3]), a = ce(e, "lowpass", Math.min(n * (5 + 7 * s), 14e3), 0.5);
      a.frequency.setTargetAtTime(Math.max(n * 2.2, 400), o + 0.01, Et(i, 0.35)), a.connect(t);
      const c = q(e, r, n, -1.5), l = q(e, r, n, 1.5), d = we(e, 0.5);
      c.connect(d), l.connect(d), d.connect(a);
      const f = gn(e, t, o, Math.min(n * 6, 7e3), 0.12 * s, 8e-3);
      return [c, l, f];
    }
  },
  epiano: {
    attack: 2e-3,
    sustain: 0,
    decay: 1.6,
    release: 0.12,
    build(e, t, n, o, s, i) {
      const r = q(e, "sine", n), a = q(e, "sine", n), c = e.createGain(), l = n * (1.2 + 2.2 * s);
      c.gain.setValueAtTime(l, o), c.gain.setTargetAtTime(n * 0.25, o, Et(i, 0.25)), a.connect(c).connect(r.frequency);
      const d = ce(e, "highpass", 25, 0.7);
      d.connect(t);
      const f = q(e, "sine", n * 4), g = e.createGain();
      return g.gain.setValueAtTime(0.18 * s, o), g.gain.setTargetAtTime(0, o, 0.06), f.connect(g).connect(d), r.connect(d), [r, a, f];
    }
  },
  strings: {
    attack: 0.22,
    sustain: 0.9,
    decay: 0.6,
    release: 0.2,
    build(e, t, n, o) {
      const s = ce(e, "lowpass", Math.min(n * 5 + 800, 6e3), 0.6);
      s.connect(t);
      const i = [-9, 0, 8].map((a) => q(e, "sawtooth", n, a));
      for (const a of i) a.connect(s);
      const r = Ve(e, i, o, 5.3, 7, 0.3);
      return [...i, r];
    }
  },
  pad: {
    attack: 0.5,
    sustain: 0.95,
    decay: 1,
    release: 0.45,
    build(e, t, n, o) {
      const s = Math.min(n * 3 + 500, 4500), i = ce(e, "lowpass", s, 0.8);
      i.connect(t);
      const r = q(e, "sine", 0.25), a = we(e, s * 0.3);
      r.connect(a).connect(i.frequency);
      const c = [q(e, "sawtooth", n, -12), q(e, "sawtooth", n, 11), q(e, "triangle", n / 2)];
      for (const l of c) l.connect(i);
      return [...c, r];
    }
  },
  organ: {
    attack: 6e-3,
    sustain: 1,
    decay: 1,
    release: 0.025,
    build(e, t, n, o) {
      const s = mn(e, "organ", [1, 0.75, 0.55, 0.5, 0.18, 0.3, 0, 0.22, 0, 0.08, 0, 0.1]), i = q(e, s, n), r = q(e, "sine", n / 2), a = we(e, 0.35);
      r.connect(a).connect(t), i.connect(t);
      const c = Ve(e, [i, r], o, 6.6, 4, 0), l = gn(e, t, o, 3e3, 0.05, 4e-3);
      return [i, r, c, l];
    }
  },
  flute: {
    attack: 0.07,
    sustain: 0.85,
    decay: 0.5,
    release: 0.06,
    build(e, t, n, o) {
      const s = mn(e, "flute", [1, 0.13, 0.06, 0.02]), i = q(e, s, n);
      i.connect(t);
      const r = e.createBufferSource();
      r.buffer = Gs(e), r.loop = !0;
      const a = ce(e, "bandpass", Math.min(n * 2, 8e3), 1.5), c = we(e, 0.06);
      r.connect(a).connect(c).connect(t);
      const l = Ve(e, [i], o, 4.9, 9, 0.25);
      return [i, r, l];
    }
  },
  voice: {
    attack: 0.08,
    sustain: 0.9,
    decay: 0.5,
    release: 0.09,
    build(e, t, n, o) {
      const s = q(e, "sawtooth", n), i = ce(e, "lowpass", 5e3, 0.5);
      s.connect(i);
      for (const [c, l, d] of [
        [800, 6, 1],
        [1150, 8, 0.55],
        [2900, 12, 0.18]
      ]) {
        const f = ce(e, "bandpass", c, l), g = we(e, d);
        i.connect(f).connect(g).connect(t);
      }
      const r = we(e, 0.15);
      i.connect(r).connect(t);
      const a = Ve(e, [s], o, 5.4, 18, 0.22);
      return [s, a];
    }
  },
  pluck: {
    attack: 2e-3,
    sustain: 0,
    decay: 0.7,
    release: 0.07,
    build(e, t, n, o, s, i) {
      const r = ce(e, "lowpass", Math.min(n * (6 + 6 * s), 9e3), 0.9);
      r.frequency.setTargetAtTime(Math.max(n * 1.5, 250), o + 5e-3, Et(i, 0.12)), r.connect(t);
      const a = q(e, "sawtooth", n), c = q(e, "triangle", n, 4);
      a.connect(r), c.connect(r);
      const l = gn(e, t, o, Math.min(n * 8, 8e3), 0.1 * s, 5e-3);
      return [a, c, l];
    }
  },
  lead: {
    attack: 0.01,
    sustain: 0.8,
    decay: 0.3,
    release: 0.06,
    build(e, t, n, o) {
      const s = ce(e, "lowpass", Math.min(n * 8, 7e3), 2);
      s.frequency.setTargetAtTime(Math.min(n * 4, 4e3), o + 0.02, 0.2), s.connect(t);
      const i = q(e, "square", n), r = q(e, "sawtooth", n, 6);
      i.connect(s), r.connect(s);
      const a = Ve(e, [i, r], o, 5.6, 10, 0.3);
      return [i, r, a];
    }
  },
  bass: {
    attack: 4e-3,
    sustain: 0.45,
    decay: 0.5,
    release: 0.06,
    build(e, t, n, o) {
      const s = q(e, "sine", n), i = q(e, "triangle", n), r = we(e, 0.5);
      s.connect(t), i.connect(r).connect(t);
      const a = q(e, "sawtooth", n), c = ce(e, "lowpass", Math.min(n * 6, 2500), 1);
      c.frequency.setTargetAtTime(n * 2, o + 0.01, 0.12);
      const l = we(e, 0.25);
      return a.connect(c).connect(l).connect(t), [s, i, a];
    }
  },
  mallets: {
    attack: 2e-3,
    sustain: 0,
    decay: 0.8,
    release: 0.1,
    build(e, t, n, o, s, i) {
      const r = q(e, "sine", n), a = q(e, "sine", n * 3.5), c = e.createGain();
      return c.gain.setValueAtTime(n * (1 + 1.5 * s), o), c.gain.setTargetAtTime(0, o, 0.05), a.connect(c).connect(r.frequency), r.connect(t), [r, a];
    }
  }
};
function Do(e, t) {
  return e.connect(t), e;
}
function Cd(e, t, n, o, s, { velocity: i = 0.8, level: r = 1 } = {}) {
  const a = qo[n] ?? qo.plain, c = pc(o), l = a.sustain === 0 ? Et(o, a.decay) : a.decay, d = r * gc[n] * (0.55 + 0.45 * Math.max(0, Math.min(1, i))), f = e.createGain();
  f.gain.setValueAtTime(0, s), f.gain.linearRampToValueAtTime(d, s + a.attack), f.gain.setTargetAtTime(d * a.sustain, s + a.attack, l), f.connect(t);
  const g = a.build(e, f, c, s, i, o);
  for (const N of g) N.start(s);
  let h = !1, y = !1;
  const x = (N) => {
    for (const X of g)
      try {
        X.stop(N);
      } catch {
      }
  };
  return g[0].onended = () => {
    y = !0, f.disconnect();
  }, a.sustain === 0 && x(s + a.attack + l * 7), {
    release(N) {
      if (h || y) return;
      h = !0;
      const X = Math.max(N, s + a.attack);
      f.gain.setTargetAtTime(0, X, a.release), x(X + a.release * 7);
    },
    stop() {
      if (y) return;
      y = !0, h = !0;
      const N = e.currentTime;
      try {
        f.gain.cancelScheduledValues(N), f.gain.setValueAtTime(0, N);
      } catch {
      }
      x(N), f.disconnect();
    }
  };
}
function wc(e) {
  return typeof e == "number" && Number.isFinite(e) && Math.abs(e) <= 10 ? Math.round(e * 1e3) / 1e3 : 0;
}
function ze(e, t) {
  return `${e}:${t}`;
}
function yc(e) {
  const t = /^(\d+):(\d+)$/.exec(e);
  return t ? { block: Number(t[1]), line: Number(t[2]) } : null;
}
const bc = 512;
function Gt(e) {
  if (!Array.isArray(e)) return [];
  const t = [];
  for (const n of e) {
    if (!Array.isArray(n) || n.length === 3 || n.length < 2 || n.length > 4 + bc || !n.every((a) => Number.isInteger(a) && a >= 0)) continue;
    const [o, s] = n;
    if (s <= o) continue;
    if (n.length === 2) {
      t.push([o, s]);
      continue;
    }
    const i = n.slice(4), r = i.every((a, c) => a >= o && a < s && (c === 0 || a >= i[c - 1]));
    t.push([o, s, n[2], n[3], ...r ? i : []]);
  }
  return t.sort((n, o) => n[0] - o[0] || n[1] - o[1] || (n[2] ?? -1) - (o[2] ?? -1) || (n[3] ?? -1) - (o[3] ?? -1));
}
function vc(e, t) {
  return e.length === t.length && e.every((n, o) => n.length === t[o].length && n.every((s, i) => s === t[o][i]));
}
function Vs(e, t) {
  return e.parts.find((n) => n.block === t);
}
function Us(e, t) {
  return e.parts.find((n) => t >= n.start && t < n.end);
}
function Vt(e) {
  return e.syllables.length > 0 || e.pinned;
}
function Ys(e, t, n) {
  let o = 0, s = n;
  for (const i of e.parts) {
    const r = i.lines.filter(Vt);
    !r.length || i.block === t || (i.block < t ? o = Math.max(o, ...r.map((a) => Math.max(a.end, a.start + 1))) : s = Math.min(s, ...r.map((a) => a.start)));
  }
  return [o, Math.max(s, o + 1)];
}
function xc(e, t, n, o, s) {
  const i = Vs(e, t), [r, a] = o, c = new Map((i?.lines ?? []).map((f) => [f.line, f])), l = [];
  let d = i ? Math.max(i.start, r) : r;
  return n.forEach((f, g) => {
    const h = c.get(g);
    if (h && Vt(h)) {
      const y = Math.min(Math.max(h.start, r), a - 1), x = Math.min(Math.max(h.end, y + 1), a);
      l.push({ id: String(g), text: f, start: y, end: x }), d = x;
    } else {
      const y = Math.min(Math.max(d, r), a);
      l.push({ id: String(g), text: f, start: y, end: y });
    }
  }), l;
}
function kc(e, t) {
  const [n, o] = t, i = e.map((r, a) => {
    const c = Math.min(Math.max(r.start, n), Math.max(n, o - 1)), l = r.end > r.start ? Math.min(Math.max(r.end, c + 1), o) : c;
    return { line: { ...r, start: c, end: l }, index: a, placed: r.id.startsWith("*") };
  }).sort((r, a) => r.line.start - a.line.start || Number(a.placed) - Number(r.placed) || r.index - a.index).map((r) => r.line);
  for (let r = 0; r + 1 < i.length; r++) {
    const a = i[r + 1];
    i[r].end > a.start && (i[r].end = Math.max(a.start, i[r].start));
  }
  return i;
}
function Xn(e) {
  return (e?.parts ?? []).flatMap(
    (t) => t.lines.filter((n) => Vt(n) && n.end > n.start).map((n) => ({ key: ze(n.block, n.line), block: n.block, line: n.line, start: n.start, end: n.end, text: n.text }))
  ).sort((t, n) => t.start - n.start || t.block - n.block || t.line - n.line);
}
function Sc(e, t, n = /* @__PURE__ */ new Set()) {
  for (const o of t) {
    const s = e.find((i) => !n.has(i.key) && i.start < o.end && o.start < i.end);
    if (s) return s;
  }
  return null;
}
function _c(e, t, n, o = 1) {
  const s = e.parts.flatMap((u) => u.lines.map((S) => ({ ...S, key: ze(S.block, S.line) }))), i = t.kind === "move" ? new Set(t.keys) : /* @__PURE__ */ new Set([t.key]), r = s.filter((u) => i.has(u.key) && u.text).map((u) => ({ key: u.key, block: u.block, start: u.start, end: u.end > u.start ? u.end : Math.min(n, u.start + Math.max(1, o)) })), a = Xn(e).filter((u) => !i.has(u.key)), c = { moves: [], free: !0, stoppedAt: null };
  if (!r.length) return c;
  const l = (u) => {
    let S = 0, P = n;
    for (const b of a)
      b.block < u ? S = Math.max(S, b.end) : b.block > u && (P = Math.min(P, b.start));
    return [S, Math.max(S, P)];
  };
  if (t.kind !== "move") {
    const u = r[0], [S, P] = l(u.block);
    if (t.kind === "end") {
      const L = a.filter((k) => k.start >= u.start).sort((k, A) => k.start - A.start)[0], E = Math.min(P, L ? L.start : n), G = u.end + t.delta, B = Math.max(u.start + 1, Math.min(G, E));
      return { moves: [{ key: u.key, start: u.start, end: B }], free: B === G, stoppedAt: G > E && L && L.start === E ? L : null };
    }
    const b = a.filter((L) => L.end <= u.end).sort((L, E) => E.end - L.end)[0], v = Math.max(S, b ? b.end : 0), _ = u.start + t.delta, M = Math.min(u.end - 1, Math.max(_, v));
    return {
      moves: [{ key: u.key, start: M, end: u.end }],
      free: M === _,
      stoppedAt: _ < v && b && b.end === v ? b : null
    };
  }
  let d = -1 / 0, f = 1 / 0;
  for (const u of r) {
    const [S, P] = l(u.block);
    d = Math.max(d, S - u.start), f = Math.min(f, P - u.end);
  }
  const g = a.flatMap((u) => r.map((S) => ({ other: u, from: u.start - S.end, to: u.end - S.start }))), h = (u) => u >= d && u <= f && !g.some((S) => u > S.from && u < S.to), y = t.delta, x = [y, 0, d, f, ...g.flatMap((u) => [u.from, u.to])].filter((u) => Number.isFinite(u) && h(u));
  if (!x.length) return { moves: [], free: !1, stoppedAt: null };
  const N = x.reduce((u, S) => {
    const P = Math.abs(S - y) - Math.abs(u - y);
    return P < 0 || P === 0 && Math.abs(S) < Math.abs(u) ? S : u;
  }), X = N === y ? null : g.find((u) => y > u.from && y < u.to)?.other ?? null;
  return {
    moves: N ? r.map((u) => ({ key: u.key, start: u.start + N, end: u.end + N })) : [],
    free: N === y,
    stoppedAt: X
  };
}
function Mc(e, t, n, o, s = 4 * Math.max(1, n)) {
  const i = Us(e, Math.min(Math.max(0, t), Math.max(0, o - 1)));
  if (!i) return null;
  const r = Xn(e);
  if (r.some((x) => t >= x.start && t < x.end)) return null;
  const a = [
    Math.max(0, ...r.filter((x) => x.end <= t).map((x) => x.end)),
    Math.min(o, ...r.filter((x) => x.start > t).map((x) => x.start))
  ], [, c] = Ys(e, i.block, o), l = Math.max(1, n);
  let d = Math.max(a[0], Math.floor(t / l) * l);
  const f = i.phrases.find(([x, N]) => t >= x && t < N);
  f && !r.some((x) => x.start < f[1] && x.end > f[0]) && (d = Math.max(a[0], f[0]));
  const g = i.phrases.find(([x, N]) => N > d && x <= d) ?? i.phrases.find(([x]) => x > d), h = Math.min(g ? g[1] : d + Math.max(1, s), a[1], c, o);
  if (h <= d) return null;
  const y = i.lines.length ? Math.max(...i.lines.map((x) => x.line)) + 1 : 0;
  return { block: i.block, line: y, start: d, end: h };
}
function Ec(e, t, n, o = !1) {
  const s = e.filter((l) => l.length >= 4 && !n.has(l[2])), i = new Set(s.map((l) => ze(l[2], l[3]))), r = o || e.some((l) => l.length === 2) ? t.parts.flatMap(
    (l) => l.lines.filter((d) => (o ? Vt(d) : d.pinned) && d.end > d.start && !n.has(d.block) && !i.has(ze(d.block, d.line))).map((d) => [d.start, d.end, d.block, d.line])
  ) : [], a = new Map(e.filter((l) => l.length > 4).map((l) => [`${l[0]}:${l[1]}:${l[2]}`, l.slice(4)])), c = [...n].flatMap(
    ([l, d]) => d.map((f, g) => [f.start, f.end, l, g, ...a.get(`${f.start}:${f.end}:${l}`) ?? []])
  );
  return Gt([...s, ...r, ...c]);
}
function $c(e, t) {
  const n = [];
  for (const o of e) {
    const [s, i] = o;
    for (const [r, a, c] of t) {
      if (s < r || s >= a) continue;
      const l = c - r, d = o.slice(4), f = d.every((h) => h >= r && h < a) ? d.map((h) => h + l) : [], g = o.length >= 4 ? [s + l, Math.min(i, a) + l, o[2], o[3], ...f] : [s + l, Math.min(i, a) + l];
      n.push(g);
    }
  }
  return Gt(n);
}
function Ac(e, t, n, o, s) {
  const i = [];
  for (const r of e) {
    if (r.length < 4) {
      i.push(r);
      continue;
    }
    const a = n[r[2]], c = o.map((d, f) => ({ index: d, block: f })).filter(({ index: d }) => a !== void 0 && t[d] === a);
    if (!c.length) continue;
    const l = c.reduce((d, f) => Math.abs(s[f.index] - r[0]) < Math.abs(s[d.index] - r[0]) ? f : d);
    i.push([r[0], r[1], l.block, r[3], ...r.slice(4)]);
  }
  return Gt(i);
}
function Tc(e) {
  const t = [...e].sort((o, s) => o.start - s.start), n = t[0]?.start ?? 0;
  return t.map((o) => ({ text: o.text, offset: o.start - n, length: Math.max(1, o.end - o.start) }));
}
const Pc = /* @__PURE__ */ Object.freeze(/* @__PURE__ */ Object.defineProperty({
  __proto__: null,
  clipOfLines: Tc,
  editRange: Ys,
  fitLyricGesture: _c,
  followSpans: Ac,
  laneLines: Xn,
  lineKey: ze,
  newLineAt: Mc,
  overlap: Sc,
  parseLineKey: yc,
  parseShift: wc,
  parseSpans: Gt,
  partAt: Us,
  partOf: Vs,
  placedLines: xc,
  remapSpans: $c,
  sameSpans: vc,
  settle: kc,
  withBlockSpans: Ec
}, Symbol.toStringTag, { value: "Module" })), Xs = 18, Lc = 24, Bt = Xs + Lc, Cc = 22, Nc = 34, tt = 36, Oc = 6, Nd = 3, Ic = 12, Rc = 6, Bc = 28, qc = 21, Dc = 108;
function zc(e) {
  return [
    ...e.tracks.vocal.map((t) => ({ ...t, track: "vocal" })),
    ...e.tracks.ins.map((t) => ({ ...t, track: "ins" }))
  ];
}
function Hc(e) {
  const t = Number(e.unit.split("/")[1]);
  return Number.isFinite(t) && t > 0 ? t : 32;
}
function Fc(e, t) {
  return t === "auto" ? Math.max(1, e.grid.snap) : Math.max(1, Math.round(Hc(e) / t));
}
function Wc(e, t = 4, n = 24) {
  let o = e.length ? Math.min(...e.map((i) => i.pitch)) - t : 60, s = e.length ? Math.max(...e.map((i) => i.pitch)) + t : 79;
  if (s - o + 1 < n) {
    const i = n - (s - o + 1);
    o -= Math.floor(i / 2), s += Math.ceil(i / 2);
  }
  return o < 0 && ([o, s] = [0, Math.min(127, s - o)]), s > 127 && ([o, s] = [Math.max(0, o - (s - 127)), 127]), [o, s];
}
function jc(e) {
  const t = e.map((s) => s.pitch), n = Math.max(0, Math.min(qc, ...t.map((s) => s - 2))), o = Math.min(127, Math.max(Dc, ...t.map((s) => s + 2)));
  return [n, o];
}
function Od(e, t) {
  const n = Bt + (t.lyrics ? Cc : 0), o = n + (t.source ? Nc : 0), s = zc(e), [i, r] = jc(s), a = r - i + 1, c = t.pxPerQuarter / Math.max(e.grid.units_per_quarter, 1e-9), l = Math.max(Rc, Math.min(Bc, Math.round(t.rowHeight ?? Ic))), d = Fc(e, t.snap), f = Math.max(1, Math.round(e.grid.units_per_quarter));
  return {
    pxPerUnit: c,
    rowHeight: l,
    high: r,
    low: i,
    focus: Wc(s),
    total: e.total,
    snap: d,
    drawLength: Math.max(d, Math.round(f / d) * d),
    width: tt + e.total * c + 40,
    height: o + a * l,
    top: o,
    sourceTop: t.source ? n : null
  };
}
const Kn = (e, t) => tt + e * t.pxPerUnit, Gc = (e, t) => (e - tt) / t.pxPerUnit, qt = (e, t) => t.top + (t.high - e) * t.rowHeight;
function Vc(e, t, n, o) {
  const s = (qt(o, e) + qt(n, e) + e.rowHeight) / 2, i = Math.max(0, t - e.top), r = s - e.top - i / 2;
  return Math.round(Math.max(0, Math.min(Math.max(0, e.height - t), r)));
}
function Id(e, t, n, o) {
  const s = qt(o, e);
  return s >= t + e.top && s + e.rowHeight <= t + n ? null : Vc(e, n, o, o);
}
function zo(e, t) {
  const n = t.high - Math.floor((e - t.top) / t.rowHeight);
  return Math.max(t.low, Math.min(t.high, n));
}
const Uc = (e, t) => Math.floor(e / t) * t, pt = (e, t) => Math.round(e / t) * t;
function Nn(e, t) {
  return {
    x: Kn(e.onset, t),
    y: qt(e.pitch, t) + 0.5,
    width: Math.max(2, e.duration * t.pxPerUnit - 1),
    height: Math.max(2, t.rowHeight - 1)
  };
}
function Ks(e, t, n) {
  const o = e.name.length * 7 + 10, s = t ? (t.onset - e.onset) * n.pxPerUnit - 2 : o;
  return Math.max(12, Math.min(o, s));
}
const Rd = (e) => [1, 3, 6, 8, 10].includes((e % 12 + 12) % 12);
function Bd(e) {
  return `C${Math.floor(e / 12) - 1}`;
}
function qd(e) {
  const t = [];
  for (const n of e.measures) {
    t.push({ unit: n.onset, kind: "bar", bar: n.n });
    const o = Number(n.meter.split("/")[0]) || 1, s = n.length / o;
    for (let i = 1; i < o; i++) t.push({ unit: n.onset + i * s, kind: "beat" });
  }
  return t;
}
function Dd(e, t, n, o, s, i, r = 0, a = 0) {
  const c = Math.max(0, Math.min(s.total, Gc(e, s))), l = t - r;
  if (l < Xs) return { area: "header", unit: c };
  if (s.sourceTop !== null && l >= s.sourceTop && l < s.top) return { area: "source", unit: c };
  if (l >= Bt && l < s.top) return { area: "lyrics", unit: c };
  if (l < Bt) {
    for (let g = o.length - 1; g >= 0; g--) {
      const h = o[g], y = Kn(h.onset, s);
      if (e >= y && e <= y + Ks(h, o[g + 1], s)) return { area: "chord", chord: h };
    }
    return { area: "lane", unit: c };
  }
  if (e - a < tt) return { area: "keys", pitch: zo(t, s) };
  const d = n.filter((g) => {
    const h = Nn(g, s);
    return e >= h.x && e <= h.x + h.width && t >= h.y - 0.5 && t <= h.y + h.height + 0.5;
  }), f = d.find((g) => g.track === i) ?? d[0];
  if (f) {
    const g = Nn(f, s), h = e >= g.x + g.width - Math.min(Oc, g.width / 3) ? "end" : "body";
    return { area: "note", note: f, edge: h };
  }
  return { area: "grid", unit: c, pitch: zo(t, s) };
}
function Qs(e, t, n) {
  return e.y0 < (e.from?.scrollTop ?? n) + t || e.y1 < n + t;
}
function Yc(e, t, n = 0, o = 0) {
  const s = e.from?.scrollTop ?? n, i = e.from?.scrollLeft ?? o, r = (g, h) => Math.max(h + tt, Math.min(t.width, g)), a = (g, h) => Math.max(h + t.top, Math.min(t.height, g)), c = [r(e.x0, i), r(e.x1, o)], l = [a(e.y0, s), a(e.y1, n)], d = Math.min(...c), f = Math.min(...l);
  return { x: d, y: f, width: Math.max(...c) - d, height: Math.max(...l) - f };
}
function zd(e, t = 0, n = Bt) {
  return Qs(e, n, t);
}
function Hd(e, t, n) {
  return t.width <= 0 || t.height <= 0 ? [] : e.filter((o) => {
    const s = Nn(o, n);
    return s.x < t.x + t.width && s.x + s.width > t.x && s.y < t.y + t.height && s.y + s.height > t.y;
  });
}
function Fd(e, t, n, o = 0, s = 0) {
  if (!Qs(t, n.top, o)) return [];
  const i = Yc(t, n, o, s);
  return i.width <= 0 ? [] : e.filter((r, a) => {
    const c = Kn(r.onset, n);
    return c < i.x + i.width && c + Ks(r, e[a + 1], n) > i.x;
  });
}
function Wd(e, t, n, o) {
  return { kind: "move", notes: e, anchor: t, fromUnit: n, fromPitch: o, delta: 0, semitones: 0 };
}
function jd(e, t = [], n = 1 / 0) {
  const o = t.filter((i) => i.track === e.track && i.onset > e.onset).map((i) => i.onset), s = Math.min(n, ...o);
  return { kind: "resize", note: e, end: e.onset + e.duration, overwrite: !1, limit: s };
}
function Gd(e, t, n, o) {
  const s = Math.max(0, Math.min(Uc(t, o.snap), o.total - 1));
  return { kind: "draw", track: e, start: s, end: Math.min(o.total, s + o.snap), pitch: n };
}
function Vd(e, t = e.onset) {
  return { kind: "chord", chord: e, fromUnit: t, to: e.onset };
}
const Ue = (e, t, n) => Math.max(t, Math.min(n, e));
function Ud(e, t, n, o, s) {
  switch (e.kind) {
    case "move": {
      const i = e.anchor.onset + (t - e.fromUnit), r = Math.min(...e.notes.map((g) => g.onset)), a = Math.max(...e.notes.map((g) => g.onset + g.duration)), c = Ue(pt(i, o.snap) - e.anchor.onset, -r, o.total - a), l = Math.min(...e.notes.map((g) => g.pitch)), d = Math.max(...e.notes.map((g) => g.pitch)), f = Ue(n - e.fromPitch, -l, 127 - d);
      return { ...e, delta: c, semitones: f, copy: s.alt };
    }
    case "resize": {
      const i = Math.min(o.snap, o.total - e.note.onset), r = s.alt ? o.total : Math.max(e.note.onset + e.note.duration, Math.min(o.total, e.limit)), a = Ue(pt(t, o.snap), e.note.onset + Math.max(1, i), r);
      return { ...e, end: Math.min(a, r), overwrite: s.alt };
    }
    case "draw": {
      const i = t <= e.start ? e.start + o.snap : Math.max(e.start + o.snap, pt(t, o.snap));
      return { ...e, end: Math.min(o.total, i) };
    }
    case "chord":
      return { ...e, to: Ue(pt(e.chord.onset + t - e.fromUnit, o.snap), 0, o.total - 1) };
  }
}
function Yd(e, t) {
  switch (e.kind) {
    case "move": {
      if (e.copy) {
        const n = Math.min(...e.notes.map((s) => s.onset)), o = Math.max(...e.notes.map((s) => s.onset + s.duration));
        return !e.delta && !e.semitones ? null : {
          op: "paste",
          at: n + e.delta,
          mode: "overwrite",
          span: o - n,
          tracks: [...new Set(e.notes.map((s) => s.track))],
          with_chords: !1,
          notes: e.notes.map((s) => ({ track: s.track, onset: s.onset - n, duration: s.duration, pitch: s.pitch + e.semitones })),
          chords: [],
          sections: []
        };
      }
      return !e.delta && !e.semitones ? null : { op: "move_notes", ids: e.notes.map((n) => n.id), delta: e.delta, semitones: e.semitones };
    }
    case "resize": {
      const n = e.end - e.note.onset;
      return n === e.note.duration ? null : { op: "resize_note", id: e.note.id, duration: n, mode: e.overwrite ? "overwrite" : t };
    }
    case "draw":
      return { op: "insert_note", track: e.track, onset: e.start, duration: e.end - e.start, pitch: e.pitch };
    case "chord":
      return e.to === e.chord.onset ? null : { op: "move_chord", onset: e.chord.onset, to: e.to };
  }
}
function Xd(e) {
  if (!e) return [];
  switch (e.kind) {
    case "move":
      return e.notes.map((t) => ({
        track: t.track,
        onset: t.onset + e.delta,
        duration: t.duration,
        pitch: t.pitch + e.semitones
      }));
    case "resize":
      return [{ track: e.note.track, onset: e.note.onset, duration: e.end - e.note.onset, pitch: e.note.pitch }];
    case "draw":
      return [{ track: e.track, onset: e.start, duration: e.end - e.start, pitch: e.pitch }];
    case "chord":
      return [];
  }
}
function Kd(e) {
  return e ? e.kind === "move" ? e.copy ? /* @__PURE__ */ new Set() : new Set(e.notes.map((t) => t.id)) : e.kind === "resize" ? /* @__PURE__ */ new Set([e.note.id]) : /* @__PURE__ */ new Set() : /* @__PURE__ */ new Set();
}
function Qd(e, t, n, o, s, i) {
  const r = n.map((a) => a.id);
  switch (e) {
    case "ArrowUp":
    case "ArrowDown": {
      if (!n.length && !o.length) return;
      const a = (t.shift ? 12 : 1) * (e === "ArrowUp" ? 1 : -1), c = n.map((l) => l.pitch + a);
      return c.length && (Math.min(...c) < 0 || Math.max(...c) > 127) ? null : { op: "set_note_pitch", ids: [...r, ...o.map((l) => l.id)], semitones: a };
    }
    case "ArrowLeft":
    case "ArrowRight": {
      if (!n.length) return;
      const a = e === "ArrowRight" ? 1 : -1;
      if (t.alt) {
        const g = n[0], h = g.duration + a * s.snap;
        return h < 1 || g.onset + h > s.total ? null : { op: "resize_note", id: g.id, duration: h, mode: i };
      }
      const c = t.shift ? s.drawLength : s.snap, l = Math.min(...n.map((g) => g.onset)), d = Math.max(...n.map((g) => g.onset + g.duration)), f = Ue(a * c, -l, s.total - d);
      return f ? { op: "move_notes", ids: r, delta: f } : null;
    }
    case "Delete":
    case "Backspace": {
      const a = [...r, ...o.map((c) => c.id)];
      return a.length ? { op: t.shift ? "delete_close_gap" : "delete", ids: a } : void 0;
    }
    default:
      return;
  }
}
const Xc = /^(vocal|ins):\d+$/;
function Kc(e, t) {
  const n = e?.model?.tracks, o = /* @__PURE__ */ new Set();
  if (!n) return o;
  const s = /* @__PURE__ */ new Map();
  for (const i of [...n.vocal, ...n.ins]) for (const r of i.segments) s.set(r, i.id);
  for (const i of t)
    if (Xc.test(i)) o.add(i);
    else {
      const r = s.get(i);
      r && o.add(r);
    }
  return o;
}
function Jd(e) {
  return new Set(e.filter((t) => t.startsWith("chord:")));
}
function Zd(e, t = []) {
  return [...e.flatMap((n) => n.segments.length ? n.segments : [n.id]), ...t.map((n) => n.id)];
}
const Qc = ["auto", "omit", "ins"];
function Js(e) {
  return e.wanted ? e.wanted - (new Set(e.syllables.map((t) => t.onset)).size + e.holds.length) : 0;
}
function ef(e) {
  return (e?.parts ?? []).flatMap((t) => t.lines.filter((n) => Js(n) !== 0));
}
function tf(e) {
  return e > 0 ? `+${e}` : `−${-e}`;
}
function nf(e) {
  const t = Js(e);
  if (!t) return "";
  const n = e.wanted === 1 ? "1 syllable" : `${e.wanted} syllables`, o = e.wanted - t;
  return `${n} on ${o === 1 ? "1 note" : `${o} notes`}`;
}
function of(e, t, n) {
  const o = [], s = Kc(e ?? null, t);
  for (const i of [...e?.model?.tracks.vocal ?? [], ...e?.model?.tracks.ins ?? []])
    s.has(i.id) && o.push([i.onset, i.onset + i.duration]);
  if (n.length) {
    const i = new Set(n);
    for (const r of e?.lyrics?.parts ?? [])
      for (const a of r.lines)
        i.has(ze(a.block, a.line)) && o.push([a.start, Math.max(a.end, a.start + 1)]);
  }
  return o.length ? [Math.min(...o.map((i) => i[0])), Math.max(...o.map((i) => i[1]))] : null;
}
const Jc = { vocal: !1, ins: !1 }, Zc = { vocal: "Vocal", ins: "Instrument" }, el = { Vocal: "vocal", Ins: "ins" };
function tl(e) {
  const t = typeof e == "object" && e !== null ? e : {};
  return { vocal: t.vocal === !0, ins: t.ins === !0 };
}
const Ye = (e) => `The ${Zc[e]} track is locked: unlock it to edit it.`;
function Qn(e, t) {
  const n = /* @__PURE__ */ new Set();
  if (!t.vocal && !t.ins) return n;
  for (const o of ["vocal", "ins"])
    if (t[o])
      for (const s of e?.model?.tracks[o] ?? []) {
        n.add(s.id);
        for (const i of s.segments) n.add(i);
      }
  for (const o of e?.elements ?? []) {
    const s = el[o.voice];
    s && t[s] && n.add(o.id);
  }
  return n;
}
function nl(e, t, n) {
  const o = Qn(e, n);
  return o.size ? t.filter((s) => !o.has(s)) : [...t];
}
function $t(e) {
  const t = String(e ?? "").toLowerCase();
  return t === "vocal" ? "vocal" : t === "ins" ? "ins" : null;
}
const ol = /* @__PURE__ */ new Set(["delete", "delete_close_gap", "move_notes", "set_note_pitch", "join_notes", "quantize", "set_pitch", "shift_pitch", "note_to_rest"]), sl = /* @__PURE__ */ new Set(["resize_note", "split_note", "set_duration", "rest_to_note"]), il = /* @__PURE__ */ new Set(["insert_note", "fill_rest", "place_notes", "shift_track"]);
function ve(e) {
  return { operation: e, note: null };
}
function sf(e, t, n) {
  if (!n.vocal && !n.ins) return ve(e);
  const o = e.op, s = (l) => ({ operation: null, note: Ye(l) }), i = n.vocal ? "vocal" : "ins";
  if (il.has(o)) {
    const l = $t(e.track);
    if (l && n[l]) return s(l);
  }
  if (o === "silence_voice") {
    const l = $t(e.voice ?? "Vocal");
    return l && n[l] ? s(l) : ve(e);
  }
  if (o === "move_vocal_to_ins") return s(i);
  if (o === "fit_notes")
    return n.vocal ? s("vocal") : !n.ins || e.surplus === "omit" ? ve(e) : { operation: { ...e, surplus: "omit" }, note: `${Ye("ins")} Surplus notes were left out instead of moved there.` };
  if (o === "paste") return rl(e, n);
  if (sl.has(o)) {
    const l = String(e.id ?? (Array.isArray(e.ids) ? e.ids[0] : ""));
    return Qn(t, n).has(l) ? s(Ho(l, t, n)) : ve(e);
  }
  if (!ol.has(o) || !Array.isArray(e.ids)) return ve(e);
  const r = $t(e.track);
  if (o === "move_notes" && r && n[r]) return s(r);
  const a = e.ids, c = nl(t, a, n);
  return c.length === a.length ? ve(e) : c.length ? { operation: { ...e, ids: c }, note: `${Ye(i)} Its selected notes stayed as they are.` } : s(Ho(a[0], t, n));
}
function Ho(e, t, n) {
  return n.vocal && Qn(t, { vocal: !0, ins: !1 }).has(e) ? "vocal" : n.ins ? "ins" : "vocal";
}
function rl(e, t) {
  if (e.mode === "insert") return ve(e);
  const n = Array.isArray(e.notes) ? e.notes : [], o = (l) => {
    const d = $t(l);
    return !d || !t[d];
  }, s = n.filter((l) => o(l.track)), i = Array.isArray(e.tracks) ? e.tracks.filter(o) : e.tracks, r = Array.isArray(e.chords) ? e.chords.length : 0;
  if (!(s.length !== n.length || Array.isArray(e.tracks) && i.length !== e.tracks.length)) return ve(e);
  const c = t.vocal ? "vocal" : "ins";
  return !s.length && !r ? { operation: null, note: Ye(c) } : { operation: { ...e, notes: s, tracks: i }, note: `${Ye(c)} Only the other notes were pasted.` };
}
const rf = 12, ht = { width: 640, height: 420 }, al = { width: 1280, height: 900 }, Zs = 120, ei = 720, ti = 0.25, ni = 0.85, oi = 160, si = 460, ii = "plenio.sheet.dialog";
function Je(e, t, n) {
  return Number.isFinite(e) ? Math.min(Math.max(e, t), Math.max(t, n)) : t;
}
function cl(e, t) {
  const n = Je(e.width, ht.width, Math.max(ht.width, t.width - 16)), o = Je(e.height, ht.height, Math.max(ht.height, t.height - 16));
  return { width: Math.round(n), height: Math.round(o) };
}
function af(e, t) {
  return Math.round(Je(e + t, Zs, ei));
}
function cf(e, t, n) {
  return !Number.isFinite(n) || n <= 0 ? Fo(e) : Fo(e + t / n);
}
function Fo(e) {
  return Math.round(Je(e, ti, ni) * 1e3) / 1e3;
}
function lf(e, t) {
  return Math.round(Je(e + t, oi, si));
}
function uf(e, t, n) {
  const o = e.clientX, s = e.clientY, i = e.currentTarget;
  let r = !1;
  try {
    i?.setPointerCapture?.(e.pointerId);
  } catch {
  }
  const a = () => {
    if (!r) {
      r = !0;
      try {
        i?.releasePointerCapture?.(e.pointerId);
      } catch {
      }
      window.removeEventListener("pointermove", c), window.removeEventListener("pointerup", a), window.removeEventListener("pointercancel", a), window.removeEventListener("blur", a), n?.();
    }
  }, c = (l) => {
    if (l.buttons === 0) {
      a();
      return;
    }
    t({ dx: l.clientX - o, dy: l.clientY - s });
  };
  window.addEventListener("pointermove", c), window.addEventListener("pointerup", a), window.addEventListener("pointercancel", a), window.addEventListener("blur", a);
}
function ll() {
  return { ...al, maximized: !1 };
}
function df(e = ri()) {
  const t = ll();
  try {
    const n = e?.getItem(ii);
    if (!n) return t;
    const o = JSON.parse(n);
    return { ...cl(
      {
        width: typeof o.width == "number" ? o.width : t.width,
        height: typeof o.height == "number" ? o.height : t.height
      },
      { width: window.innerWidth, height: window.innerHeight }
    ), maximized: o.maximized === !0 };
  } catch {
    return t;
  }
}
function ff(e, t = ri()) {
  try {
    t?.setItem(ii, JSON.stringify(e));
  } catch {
  }
}
function ri() {
  try {
    return window.localStorage;
  } catch {
    return null;
  }
}
function ai(e) {
  return e === "large" || e === "standard" || e === "smaller" || e === "compact";
}
function ci() {
  return { countIn: 1, quantize: 16, mode: "replace", mute: !0, thru: !0, stepLength: 8 };
}
function ul(e) {
  const t = ci(), n = typeof e == "object" && e !== null ? e : {}, o = (s, i, r) => i.includes(s) ? s : r;
  return {
    countIn: o(n.countIn, [0, 1, 2], t.countIn),
    quantize: o(n.quantize, [0, 4, 8, 16, 32], t.quantize),
    mode: o(n.mode, ["replace", "merge"], t.mode),
    mute: typeof n.mute == "boolean" ? n.mute : t.mute,
    thru: typeof n.thru == "boolean" ? n.thru : t.thru,
    stepLength: o(n.stepLength, [1, 2, 4, 8, 16], t.stepLength)
  };
}
const li = "plenio.score-editor.prefs";
function dl() {
  return {
    layout: "review",
    advanced: !1,
    zoom: 1,
    voices: { Vocal: !0, Ins: !0, chords: !0, guide: !0 },
    locks: { ...Jc },
    fitSurplus: "auto",
    speed: 1,
    roll: !0,
    rollZoom: 48,
    rollHeight: 280,
    notationShare: 0.6,
    sideWidth: 230,
    metronome: !1,
    hear: "both",
    sourceLevel: 0.7,
    audition: !0,
    rowHeight: 12,
    follow: !0,
    sung: !0,
    wave: !0,
    sounds: js(),
    paper: "a4",
    notationSize: "standard",
    record: ci(),
    midiInput: "all"
  };
}
function fl(e) {
  const t = e.layout;
  return t === "text" ? { layout: "text", advanced: e.advanced === !0 } : t === "daw" ? { layout: "daw", advanced: e.advanced === !0 } : t === "both" ? { layout: "review", advanced: !0 } : { layout: "review", advanced: e.advanced === !0 };
}
function pf(e = ui()) {
  const t = dl();
  try {
    const n = e?.getItem(li);
    if (!n) return t;
    const o = JSON.parse(n);
    return {
      ...fl(o),
      zoom: typeof o.zoom == "number" && o.zoom >= 0.6 && o.zoom <= 1.8 ? o.zoom : t.zoom,
      locks: tl(o.locks),
      fitSurplus: Qc.includes(o.fitSurplus) ? o.fitSurplus : t.fitSurplus,
      voices: {
        Vocal: o.voices?.Vocal !== !1,
        Ins: o.voices?.Ins !== !1,
        chords: o.voices?.chords !== !1,
        guide: o.voices?.guide !== !1
      },
      speed: typeof o.speed == "number" && o.speed >= 0.25 && o.speed <= 2 ? o.speed : t.speed,
      roll: o.roll !== !1,
      rollZoom: typeof o.rollZoom == "number" && o.rollZoom >= 12 && o.rollZoom <= 240 ? o.rollZoom : t.rollZoom,
      rollHeight: typeof o.rollHeight == "number" && o.rollHeight >= Zs && o.rollHeight <= ei ? Math.round(o.rollHeight) : t.rollHeight,
      notationShare: typeof o.notationShare == "number" && o.notationShare >= ti && o.notationShare <= ni ? o.notationShare : t.notationShare,
      sideWidth: typeof o.sideWidth == "number" && o.sideWidth >= oi && o.sideWidth <= si ? Math.round(o.sideWidth) : t.sideWidth,
      metronome: o.metronome === !0,
      hear: o.hear === "notes" || o.hear === "source" ? o.hear : t.hear,
      sourceLevel: typeof o.sourceLevel == "number" && o.sourceLevel >= 0 && o.sourceLevel <= 1 ? o.sourceLevel : t.sourceLevel,
      audition: o.audition !== !1,
      rowHeight: typeof o.rowHeight == "number" && o.rowHeight >= 6 && o.rowHeight <= 28 ? Math.round(o.rowHeight) : t.rowHeight,
      follow: o.follow !== !1,
      sung: o.sung !== !1,
      wave: o.wave !== !1,
      sounds: mc(o.sounds),
      paper: o.paper === "letter" ? "letter" : "a4",
      notationSize: ai(o.notationSize) ? o.notationSize : t.notationSize,
      record: ul(o.record),
      midiInput: typeof o.midiInput == "string" && o.midiInput ? o.midiInput : "all"
    };
  } catch {
    return t;
  }
}
function hf(e, t = ui()) {
  try {
    t?.setItem(li, JSON.stringify(e));
  } catch {
  }
}
function ui() {
  try {
    return window.localStorage;
  } catch {
    return null;
  }
}
function di(e) {
  if (!Array.isArray(e)) return [];
  const t = (n) => typeof n == "string" ? n : "";
  return e.filter((n) => !!n && typeof n == "object").map((n) => ({
    token: t(n.token),
    file: t(n.file),
    title: t(n.title),
    paper: n.paper === "letter" ? "letter" : "a4",
    size: ai(n.size) ? n.size : "standard",
    display_abc: t(n.display_abc)
  })).filter((n) => n.token && n.file && n.display_abc);
}
function pl(e) {
  return di(e?.plenio_notation);
}
async function hl(e) {
  const t = await e.fetchApi("/plenio/export/sheet-music/pending", { cache: "no-store" });
  if (!t.ok) return [];
  const n = await t.json().catch(() => ({}));
  return di(n.jobs);
}
async function ml(e, t) {
  const n = await t.draw(e.display_abc, e.title, e.paper, e.size), o = new ArrayBuffer(n.length);
  new Uint8Array(o).set(n);
  const s = await t.fetcher.fetchApi(`/plenio/export/sheet-music?token=${encodeURIComponent(e.token)}`, {
    method: "POST",
    headers: { "Content-Type": "application/pdf" },
    body: new Blob([o], { type: "application/pdf" })
  }), i = await s.json().catch(() => ({}));
  if (!s.ok)
    throw new J(i.error?.message ?? `Saving the sheet music failed (${s.status})`, i.error?.hint ?? null);
  return { file: i.file ?? e.file, bytes: i.bytes ?? n.length };
}
let Wo = Promise.resolve();
function gl(e) {
  const t = Wo.then(e, e);
  return Wo = t.catch(() => {
  }), t;
}
class wl {
  constructor(t, n) {
    this.host = t, this.report = n;
  }
  host;
  report;
  seen = /* @__PURE__ */ new Set();
  take(t, n = !1) {
    const o = [];
    for (const s of t)
      this.seen.has(s.token) || (this.seen.add(s.token), o.push(
        gl(() => ml(s, this.host)).then(
          (i) => this.report({ job: s, saved: i }),
          (i) => {
            const r = i instanceof J && /can no longer be saved/.test(i.message);
            this.report({ job: s, error: i, quiet: n && r });
          }
        )
      ));
    return o;
  }
  /** Ask the server for the jobs still waiting and draw the new ones (a failed request draws nothing). */
  async recover() {
    let t = [];
    try {
      t = await hl(this.host.fetcher);
    } catch {
      return;
    }
    await Promise.all(this.take(t, !0));
  }
}
const fi = "PlenioSeed", yl = 2 ** 32, pi = "plenio_part", At = "plenio_seed_hint", jo = 56, Go = {
  fresh: { color: "#7a5418", bgcolor: "#3b2a10" },
  keep: { color: "#1f4e6e", bgcolor: "#14304a" }
};
function bl(e = Math.random) {
  return Math.floor(e() * yl);
}
function vl(e, t) {
  const n = t.trim() || "result";
  return e ? `🔒 Every run uses this seed again: the same ${n}.` : `🎲 Every run draws a new seed: a new ${n}. Liked it? Switch to 🔒.`;
}
function Re(e, t) {
  return e.widgets?.find((n) => n.name === t);
}
function hi(e) {
  const t = e.inputs?.find((n) => n.name === "seed");
  return t?.link !== void 0 && t?.link !== null;
}
function Dt(e) {
  const t = !!Re(e, "keep_seed")?.value, n = e, o = t ? Go.keep : Go.fresh;
  n.color = o.color, n.bgcolor = o.bgcolor;
  const s = Re(e, At)?.element;
  s && (s.textContent = vl(t, String(e.properties?.[pi] ?? ""))), e.setDirtyCanvas?.(!0, !0);
}
function Vo(e, t = Math.random) {
  const n = Re(e, "seed");
  !n || hi(e) || (n.value = bl(t), n.callback?.(n.value), e.setDirtyCanvas?.(!0, !0));
}
function xl(e, t = Math.random) {
  const n = Re(e, "seed"), o = Re(e, "keep_seed");
  if (!n || !o) return;
  n.beforeQueued = () => {
    o.value || Vo(e, t);
  }, o.callback = K(o.callback, () => Dt(e));
  const i = e.addWidget?.("button", "🎲 new seed now", null, () => Vo(e, t), { serialize: !1 });
  if (i && (i.serialize = !1), !Re(e, At)) {
    const r = document.createElement("div");
    r.className = "plenio-seed-hint";
    const a = e.addDOMWidget(At, At, r, {
      serialize: !1,
      getValue: () => "",
      setValue: () => {
      },
      // two lines of text and the frontend's margin of 10 px above and below a DOM widget
      getMinHeight: () => jo,
      getMaxHeight: () => jo
    });
    a.serialize = !1;
  }
  Dt(e);
}
function kl(e) {
  const t = e.prototype, n = t.onNodeCreated;
  t.onNodeCreated = function() {
    n?.call(this), xl(this);
  }, e.prototype.onConfigure = K(e.prototype.onConfigure, function() {
    Dt(this);
  });
}
const mf = ["computer", "wants", "plan", "downloads", "test", "go"], gf = {
  computer: "This computer",
  wants: "What do you want?",
  plan: "Your plan",
  downloads: "Downloading",
  test: "Test song",
  go: "Go"
}, Sl = "1 · YuE2 · Song", _l = [
  { id: "cover-art", label: "Cover art", components: ["flux2-klein", "flux2-text-encoder", "flux2-vae"] },
  { id: "hq", label: "HQ mastering", components: ["audio-sr"] },
  { id: "stems", label: "Stems", components: ["stems"] }
];
function wn(e) {
  return e > 0 ? e >= 1e9 ? `${(e / 1e9).toFixed(1)} GB` : `${Math.round(e / 1e6)} MB` : "0 MB";
}
function mi(e) {
  if (e === null || !Number.isFinite(e)) return "";
  const t = Math.max(0, Math.round(e));
  return t >= 3600 ? `${Math.floor(t / 3600)} h ${Math.round(t % 3600 / 60)} min` : t >= 60 ? `${Math.floor(t / 60)} min ${t % 60} s` : `${t} s`;
}
function Ml(e) {
  return e.templates.length ? e.templates : [Sl];
}
function wf(e, t, n, o = {}) {
  const s = new Set(_l.filter((r) => n.includes(r.id)).flatMap((r) => r.components)), i = /* @__PURE__ */ new Map();
  for (const r of e.templates)
    if (t.includes(r.template))
      for (const a of r.picks) {
        if (a.optional && !s.has(a.component)) continue;
        const c = i.get(a.component);
        if (c) {
          c.templates.includes(r.template) || c.templates.push(r.template), c.optional = c.optional && a.optional;
          continue;
        }
        const l = o[a.component], d = a.variants.find((f) => f.id === l) ?? a.variants.find((f) => f.id === a.variant) ?? null;
        d && i.set(a.component, {
          component: a.component,
          title: a.title,
          folder: a.folder,
          variant: d,
          variants: a.variants,
          planned: a.variant,
          reason: d.id === a.variant ? a.reason : "your choice",
          warning: d.id === a.variant ? a.warning : "",
          templates: [r.template],
          optional: a.optional
        });
      }
  return [...i.values()];
}
function yf(e) {
  const t = e.filter((n) => !n.variant.installed);
  return {
    files: t.length,
    bytes: t.reduce((n, o) => n + o.variant.bytes, 0),
    nonCommercial: e.filter((n) => n.variant.non_commercial).map((n) => n.title)
  };
}
const El = /* @__PURE__ */ new Set(["gated", "pending", "token"]);
function bf(e, t) {
  if (t?.state === "installed" || e && !t)
    return { status: "Installed ✓", progress: null, detail: "verified", actions: [], tone: "ok" };
  if (!t || t.state === "cancelled")
    return { status: "Not installed", progress: null, detail: "", actions: ["download"], tone: "idle" };
  const n = t.bytes > 0 ? Math.min(1, t.done / t.bytes) : 0, o = `${wn(t.done)} of ${wn(t.bytes)}`;
  switch (t.state) {
    case "queued":
      return { status: "Waiting", progress: n, detail: o, actions: ["cancel"], tone: "busy" };
    case "downloading": {
      const s = t.speed > 0 ? ` · ${wn(t.speed)}/s` : "", i = t.seconds_left !== null ? ` · ${mi(t.seconds_left)} left` : "";
      return { status: "Downloading", progress: n, detail: `${o}${s}${i}`, actions: ["pause", "cancel"], tone: "busy" };
    }
    case "paused":
      return { status: "Paused", progress: n, detail: o, actions: ["resume", "cancel"], tone: "idle" };
    case "verifying":
      return { status: "Checking the file", progress: 1, detail: "size and SHA-256", actions: [], tone: "busy" };
    case "blocked": {
      const s = t.refusal, i = s && El.has(s.kind) ? ["access", "retry"] : ["retry"];
      return { status: "Needs you", progress: n || null, detail: Uo(s), actions: i, tone: "warn" };
    }
    case "failed":
      return { status: "Failed", progress: null, detail: Uo(t.refusal), actions: ["retry"], tone: "error" };
    default:
      return { status: t.state, progress: n, detail: o, actions: [], tone: "idle" };
  }
}
function Uo(e) {
  return e ? e.fix ? `${e.message} ${e.fix}` : e.message : "";
}
function $l(e, t, n) {
  if (e.opened_for === t) return !1;
  const o = Ml(e);
  return n.templates.some((s) => o.includes(s.template) && !s.ready);
}
function vf(e, t) {
  return e.done ? "go" : (e.step === "plan" || e.step === "downloads") && t.length && t.every((n) => n.variant.installed) ? "test" : e.step;
}
function xf(e) {
  if (!e) return { accept: null, token: null, pending: !1 };
  switch (e.step) {
    case "ready":
      return { accept: !0, token: !0, pending: !1 };
    case "accept":
      return { accept: !1, token: null, pending: !1 };
    case "pending":
      return { accept: !0, token: !0, pending: !0 };
    case "token":
      return { accept: null, token: !1, pending: !1 };
    default:
      return { accept: null, token: null, pending: !1 };
  }
}
function kf(e, t = null) {
  if (t)
    return {
      state: "failed",
      text: "The test song did not start.",
      audio: null,
      finding: {
        id: "test.model",
        severity: "error",
        text: t.hint ? `${t.message} ${t.hint}` : t.message,
        fix: { label: "Show the plan", action: "refresh", payload: {} }
      }
    };
  if (!e) return { state: "idle", text: "", audio: null, finding: null };
  if (e.status === "succeeded") {
    const o = e.started_at && e.finished_at ? Math.round(e.finished_at - e.started_at) : null, s = e.result?.files?.find((i) => /\.(flac|mp3|wav)$/i.test(i.name))?.url ?? null;
    return { state: "ok", text: `It works ✓${o !== null ? ` - the test song took ${mi(o)}` : ""}`, audio: s, finding: null };
  }
  if (e.status === "failed" || e.status === "cancelled") {
    const o = e.error, s = /model|not on this computer|does not find/i.test(`${o?.type ?? ""} ${o?.message ?? ""}`);
    return {
      state: "failed",
      text: e.status === "cancelled" ? "The test song was cancelled." : "The test song failed.",
      audio: null,
      finding: {
        id: s ? "test.model" : "test.failed",
        severity: "error",
        text: `${o?.title ? `${o.title}: ` : ""}${o?.message ?? "the run stopped"}`,
        fix: s ? { label: "Show the plan", action: "refresh", payload: {} } : null
      }
    };
  }
  const n = e.stage?.text ? ` - ${e.stage.text}` : "";
  return { state: "running", text: `${e.status === "queued" ? "Waiting in the queue" : "Making the test song"}${n}`, audio: null, finding: null };
}
const Sf = [
  { label: "Make a song", template: "1 · YuE2 · Song" },
  { label: "Cover a recording", template: "2 · YuE2 · Cover" },
  { label: "A song with MiniMax", template: "3 · MiniMax · Song" },
  { label: "Compose it yourself", template: "5 · YuE2 · DAW" },
  { label: "Master a file", template: "4 · Enhance & Master" }
], yn = "https://github.com/jplenio/Plenio-Music-Production-System", _f = [
  { label: "New in 2.0", url: `${yn}/blob/main/CHANGELOG.md` },
  { label: "Tutorials", url: "https://www.youtube.com/playlist?list=PLAFqTtP59fgE" },
  { label: "Documentation", url: `${yn}/blob/main/docs/user/getting-started.md` },
  { label: "Where to report it", url: `${yn}/issues` }
];
function Mf(e, t) {
  const n = /* @__PURE__ */ new Map(), o = /* @__PURE__ */ new Map();
  for (const a of e.templates)
    if (t.includes(a.template))
      for (const c of a.picks) {
        const l = c.optional ? o : n;
        l.set(c.component, (l.get(c.component) ?? !1) || c.installed);
      }
  for (const a of n.keys()) o.delete(a);
  const s = [...n.values()].filter(Boolean).length, i = [...o.values()].filter((a) => !a).length;
  return { line: `${s} of ${n.size} files for your templates` + (i ? ` · ${i} optional not installed` : ""), ready: s === n.size };
}
const bn = "plenio-setup", Yo = "Plenio.OpenSetup", Al = "plenio.download";
async function Tl(e, t) {
  const n = await e.fetchApi("/workflow_templates");
  if (!n.ok) return null;
  const o = await n.json();
  for (const [s, i] of Object.entries(o))
    if (i.includes(t)) return `/workflow_templates/${encodeURIComponent(s)}/${encodeURIComponent(t)}.json`;
  return null;
}
async function Pl(e, t) {
  const n = await Tl(e.fetcher, t);
  if (!n) throw new Error(`ComfyUI does not list the template ${t}.`);
  const o = await e.fetcher.fetchApi(n);
  if (!o.ok) throw new Error(`The template ${t} could not be read (${o.status}).`);
  await e.app.loadGraphData?.(await o.json(), !0, !0, t);
}
async function Ll(e) {
  const [t, n] = await Promise.all([
    e.fetchApi("/plenio/setup/state"),
    e.fetchApi("/plenio/setup/plan")
  ]);
  if (!t.ok || !n.ok) return !1;
  const { state: o, version: s } = await t.json(), i = await n.json();
  return $l(o, s, i) ? (await e.fetchApi("/plenio/setup/state", {
    method: "POST",
    headers: { "Content-Type": "application/json" },
    body: JSON.stringify({ opened_for: s })
  }), !0) : !1;
}
function Cl(e) {
  let t = null, n = null;
  const o = /* @__PURE__ */ new Set();
  e.fetcher.addEventListener(Al, (a) => {
    for (const c of o) c(a.detail);
  });
  const s = {
    fetcher: e.fetcher,
    onDownloads: (a) => (o.add(a), () => o.delete(a)),
    openTemplate: (a) => {
      Pl(e, a).catch(
        (c) => e.app.extensionManager?.toast?.add({
          severity: "error",
          summary: "Plenio Setup",
          detail: String(c instanceof Error ? c.message : c),
          life: 12e3
        })
      );
    },
    openPlayer: e.openPlayer,
    openContinue: e.openContinue,
    problemContext: e.problemContext
  }, i = e.app.extensionManager;
  i?.registerSidebarTab?.({
    id: bn,
    icon: "pi pi-box",
    title: "Plenio",
    tooltip: "Plenio Setup: the model files for your card, downloads, your first song",
    type: "custom",
    iconBadge: () => e.lacksFiles() ? "•" : null,
    render: (a) => {
      import("./mount-A_GUAGla.mjs").then(({ mountSetup: c }) => {
        t = c(a, s, n);
      });
    },
    destroy: () => {
      t?.unmount(), t = null;
    }
  });
  const r = (a = null) => {
    n = a, t?.focus(a), i?.sidebarTab?.activeSidebarTabId !== bn && i?.command?.execute(`Workspace.ToggleSidebarTab.${bn}`);
  };
  return Ll(e.fetcher).then((a) => {
    a && r();
  }).catch((a) => console.warn("Plenio: Setup could not check the plan", a)), { open: r };
}
const gi = /* @__PURE__ */ new Set(["new song every run", "new cover every run"]), Nl = /* @__PURE__ */ new Set(["one song, stop to review", "one cover, stop to review"]);
function Ol(e, t) {
  return gi.has(e) ? !1 : Nl.has(e) ? t.trim() !== "take" : null;
}
function Il(e, t) {
  let n = 0;
  for (const o of e) {
    if (o.type !== fi || hi(o)) continue;
    const s = Ol(t, String(o.properties?.[pi] ?? "")), i = o.widgets?.find((r) => r.name === "keep_seed");
    s === null || !i || !!i.value === s || (i.value = s, Dt(o), n++);
  }
  return n;
}
function Rl(e, t) {
  const n = `${t} seed${t === 1 ? "" : "s"}`;
  return gi.has(e) ? { summary: `${n} now 🎲 new seed`, detail: `"${e}": every run draws all its seeds anew - a new song each time. Switch a seed to 🔒 to keep that part.` } : { summary: `${n} now 🔒 same seed`, detail: `"${e}": the song's draft, plan, arrangement and cover stay while you review it; the take seed still draws anew.` };
}
function Bl(e, t) {
  const n = e.widgets?.find((o) => o.name === "mode");
  n && (n.callback = K(n.callback, (o) => {
    const s = e.graph, i = String(o ?? n.value ?? ""), r = Il(s?.nodes ?? s?._nodes ?? [], i);
    if (r) {
      const a = Rl(i, r);
      t(a.summary, a.detail);
    }
  }));
}
const ql = "PlenioSongSheet";
function nt(e) {
  return e.widgets?.find((t) => t.name === "sheet_state") ?? null;
}
function wi(e, t) {
  const n = e.inputs?.[t]?.link;
  if (n == null) return null;
  try {
    const o = e.graph, s = o?.links, i = o?.getLink?.(n) ?? (s instanceof Map ? s.get(n) : s?.[String(n)]);
    return i && o?.getNodeById ? o.getNodeById(i.origin_id) ?? null : e.getInputNode?.(t) ?? null;
  } catch {
    return null;
  }
}
function yi(e, t) {
  const n = (e.inputs ?? []).findIndex((o) => o.name === t && o.link != null);
  return n < 0 ? null : wi(e, n);
}
function bi(e, t) {
  const n = yi(e, t);
  return n && (n.comfyClass ?? n.type) === ql && nt(n) ? n : null;
}
function Dl(e) {
  return bi(e, "context_lyrics");
}
function zl(e) {
  return bi(e, "context_score");
}
function Hl(e, t, n) {
  const o = [], s = yi(t, n);
  s && o.push(s);
  const i = /* @__PURE__ */ new Set();
  for (; o.length && i.size < 1e3; ) {
    const r = o.shift(), a = String(r.id);
    if (!i.has(a)) {
      if (i.add(a), r === e || a === String(e.id)) return !0;
      (r.inputs ?? []).forEach((c, l) => {
        const d = wi(r, l);
        d && o.push(d);
      });
    }
  }
  return !1;
}
function Fl(e, t, n) {
  const o = Dl(e), s = t?.context?.lyrics;
  if (!o || !s) return null;
  const i = o.title || "Song Sheet", r = $e(nt(o)?.value), a = r?.docs.lyrics?.text ?? n(String(o.id))?.docs.lyrics?.upstream ?? null;
  let c = null;
  return r === null ? c = `The state of ${i} is unreadable - open that sheet and apply it first.` : a !== null && Ee(a) !== Ee(s) && (c = `The lyrics in ${i} changed after the last run. Run the workflow again; then they can follow the sections.`), { owner: o, target: { title: i, blocked: c, replans: Hl(o, e, "score") } };
}
function Wl(e, t, n) {
  const o = nt(e);
  if (!o) return;
  const s = $e(o.value) ?? jt();
  o.value = Ke(Es(s, n, [{ kind: "lyrics", text: t, intent: "keep" }])), e.setDirtyCanvas?.(!0, !0);
}
function jl(e, t, n) {
  const o = zl(e), s = t?.context?.score;
  if (!o || !s) return null;
  const i = o.title || "Song Sheet", r = $e(nt(o)?.value), a = r?.docs.score?.text ?? n(String(o.id))?.docs.score?.upstream ?? null;
  let c = null;
  return r === null ? c = `The state of ${i} is unreadable - open that sheet and apply it first.` : a !== null && Ee(a) !== Ee(s) && (c = `The score in ${i} changed after the last run. Run the workflow again; then it can be edited here.`), { owner: o, target: { title: i, blocked: c } };
}
function Gl(e, t) {
  const n = String(e.widgets?.find((o) => o.name === "review")?.value ?? "continue");
  return n === "as the brief says" ? t?.review ?? "continue" : n;
}
async function Vl(e, t, n, o = null) {
  const s = nt(e);
  if (!s) return null;
  const i = $e(s.value) ?? jt(), r = Es(i, n, [{ kind: "score", text: t, intent: "keep" }]);
  if (s.value = Ke(r), e.setDirtyCanvas?.(!0, !0), !o || !n) return r;
  try {
    const a = await Fi(o.fetcher, {
      sheet_state: r,
      upstream: zr(n),
      owned: n.owned,
      review: Gl(e, n),
      engine: n.engine,
      instrumental: n.instrumental,
      context: n.context,
      target_seconds: n.target_seconds ?? null,
      sparse: n.sparse ?? !1
    });
    if (!!a.findings.some((d) => d.severity === "error") || !a.fingerprint) return r;
    const l = Dr(r, a.fingerprint);
    return s.value = Ke(l), e.setDirtyCanvas?.(!0, !0), l;
  } catch {
    return r;
  }
}
const Ul = {
  text: {
    name: "Edit lyrics & text",
    what: "Title · style · lyrics · cover prompt",
    // a written page and a pen
    icon: '<svg viewBox="0 0 24 24" aria-hidden="true"><path d="M6 2.5h8.2L18.5 7v4.6l-2 2V8h-4V4.5H6v15h5.4l-.5 2H6a2 2 0 0 1-2-2v-15a2 2 0 0 1 2-2z"/><path d="M7.6 10h7v1.7h-7zM7.6 13.4h5.6v1.7H7.6zM7.6 16.8h3.2v1.7H7.6z"/><path d="M20.3 12.6l1.6 1.6-6.7 6.7-2.6.9.9-2.6z"/></svg>'
  },
  score: {
    name: "Edit the score",
    what: "Melody · chords · sections · listen and compare",
    // notes on a staff
    icon: '<svg viewBox="0 0 24 24" aria-hidden="true"><path d="M2 6h20M2 9.5h20M2 13h20M2 16.5h20" fill="none" stroke="currentColor" stroke-width="1" opacity=".45"/><path d="M8.6 5.2l11-2.6v12.6a2.9 2.3 0 1 1-1.8-2.1V6.2l-7.4 1.8v9.4a2.9 2.3 0 1 1-1.8-2.1z"/></svg>'
  },
  daw: {
    name: "Compose the score",
    what: "Piano roll · chords · sections · MIDI",
    // the piano roll: keys and notes
    icon: '<svg viewBox="0 0 24 24" aria-hidden="true"><path d="M2 3.5h5v17H2z" opacity=".5"/><path d="M2 7.6h3.2v1.4H2zM2 12h3.2v1.4H2zM2 16.4h3.2v1.4H2z"/><rect x="9" y="4.5" width="6.5" height="2.8" rx="1.1"/><rect x="12.5" y="9" width="9" height="2.8" rx="1.1"/><rect x="9" y="13.5" width="4.5" height="2.8" rx="1.1"/><rect x="15" y="18" width="6.5" height="2.8" rx="1.1"/></svg>'
  }
};
function Yl(e) {
  return e.properties?.plenio_editor_layout === "daw" ? "daw" : (e.inputs ?? []).some((n) => n.name === "score" && n.link != null) ? "score" : "text";
}
let Xo = !1;
function Xl(e, t) {
  return Xo ? !1 : (Xo = !0, (globalThis.requestIdleCallback?.bind(globalThis) ?? ((o) => setTimeout(o, 2e3)))(() => {
    e().catch(() => {
    });
  }, { timeout: 1e4 }), !0);
}
const vi = "PLENIO_SHEET_STATE", Ko = 128;
let Tt = null, xi = null;
function Kl(e) {
  xi = e;
}
function Ql(e) {
  Tt = e;
}
const Jl = (e, t, n) => {
  let o = typeof n?.[1]?.default == "string" ? n[1].default : "";
  Xl(() => import("./open-DOSZFKvH.mjs"));
  const s = document.createElement("div");
  s.className = "plenio-sheet-state";
  const i = document.createElement("div");
  i.className = "plenio-sheet-summary";
  const r = document.createElement("button");
  r.type = "button", r.className = "plenio-sheet-open", r.innerHTML = '<span class="icon"></span><span class="text"><span class="name"></span><span class="what"></span></span><span class="go">Edit</span>';
  const a = document.createElement("div");
  a.className = "plenio-sheet-status", s.append(r, i, a);
  let c = !1, l = null;
  const d = () => {
    const u = Yl(e);
    if (u === l) return;
    l = u;
    const S = Ul[u];
    r.dataset.kind = u, r.title = `${S.name} - opens the Song Sheet editor (${S.what.toLowerCase()})`, r.querySelector(".icon").innerHTML = S.icon, r.querySelector(".name").textContent = S.name, r.querySelector(".what").textContent = S.what;
  }, f = () => {
    d();
    const u = Pe(String(e.id)), S = Cn(e);
    i.textContent = Br($e(o)) + (u && S !== "approved" ? ` · ${u.status}` : ""), a.textContent = Ja(S), a.dataset.state = S ?? "";
    const P = c ? null : e.widgets?.find((b) => b.name === "review");
    if (P) {
      c = !0;
      const b = P.callback;
      P.callback = (v) => {
        b?.(v), f();
      };
    }
  }, g = e.addDOMWidget(t, vi, s, {
    getValue: () => o,
    setValue: (u) => {
      o = typeof u == "string" ? u : "", f();
    },
    // two rows, always: the frontend lays a DOM widget out once, so a height that changes later is cut;
    // it also keeps a 10 px margin above and below the element (68 - 20 = the rows' 48 px)
    getMinHeight: () => Ko,
    getMaxHeight: () => Ko
  });
  r.addEventListener("click", (u) => {
    u.stopPropagation(), h().catch((S) => {
      console.error("Plenio: the Song Sheet editor could not open", S), i.textContent = `The editor could not open: ${S instanceof Error ? S.message : String(S)}`;
    });
  });
  async function h() {
    const u = $e(o);
    u === null && (i.textContent = "The stored state is unreadable; it will be replaced when you apply.");
    const S = Pe(String(e.id)), b = (e.inputs ?? []).filter((Y) => Y.link != null).map((Y) => Y.name), v = u ?? { schema: "plenio.sheet_state/1", docs: {} }, _ = S?.owned ?? $s(b, v), M = String(e.widgets?.find((Y) => Y.name === "review")?.value ?? "continue"), L = M === "as the brief says" ? S?.review ?? "continue" : M, E = () => Gn(import.meta.url, Vn), { openSheetDialog: G } = await Ce(() => import("./open-DOSZFKvH.mjs"), E), { parseGuide: B, serializeGuide: k } = await Ce(() => import("./tracks-ClAVjvds.mjs"), E), { parseShift: A, parseSpans: R } = await Ce(() => Promise.resolve().then(() => Pc), E), { parseBarSources: C } = await Ce(() => import("./barSources-Cq3VGvmq.mjs"), E);
    if (!Tt) throw new Error("Plenio: API not initialised");
    let H = null;
    try {
      H = Fl(e, S, Pe);
    } catch (Y) {
      console.warn("Plenio: the lyrics sheet of this score was not found", Y);
    }
    let F = null;
    try {
      F = jl(e, S, Pe);
    } catch (Y) {
      console.warn("Plenio: the score sheet of these lyrics was not found", Y);
    }
    const D = Tt, z = F?.owner ?? e;
    G({
      title: e.title || "Song Sheet",
      state: v,
      payload: S,
      asrNote: qa(S?.docs.lyrics?.upstream_sha256),
      owned: _.length ? _ : [...et],
      review: L,
      fetcher: Tt,
      // a template's choice of the score editor's layout (review, text; daw with the DAW template)
      layout: typeof e.properties?.plenio_editor_layout == "string" ? e.properties.plenio_editor_layout : null,
      // the Guide track (playback and MIDI only), kept in the node's properties with the workflow
      guide: B(e.properties?.plenio_guide),
      // the lyrics lines placed by hand in the lyrics lane, kept like the Guide notes
      lyricSpans: R(e.properties?.plenio_lyric_spans),
      // how far a cover's source recording is moved against the bars (the beat grid corrected by hand)
      sourceShift: A(e.properties?.plenio_source_shift),
      barSources: C(z.properties?.plenio_bar_sources),
      lyricsTarget: H?.target ?? null,
      scoreTarget: F?.target ?? null,
      onApply: (Y, ot, He, Z, st, Te) => {
        const Yt = String(g.value ?? ""), Xt = Ln(e);
        if (g.value = Ke(Y), e.properties = {
          ...e.properties ?? {},
          plenio_guide: k(ot),
          plenio_lyric_spans: (Te?.lyricSpans ?? []).map((me) => [...me]),
          plenio_source_shift: Te?.sourceShift ?? 0
        }, Te?.barSources && !F?.target.blocked && (z.properties = { ...z.properties ?? {}, plenio_bar_sources: Te.barSources }), st ? Ie(e, "approved") : String(g.value) !== Yt && y(e), He !== null && H && !H.target.blocked && (Wl(H.owner, He, Pe(String(H.owner.id))), y(H.owner)), Z && F && !F.target.blocked) {
          const me = F.owner;
          Vl(me, Z.text, Pe(String(me.id)), Z.approved ? { fetcher: D } : null).then(
            (Fe) => {
              Fe?.review?.approved_fingerprint ? Ie(me, "approved") : y(me);
            }
          );
        }
        e.setDirtyCanvas?.(!0, !0), Ds(Xt, st, !0) && xi?.(e);
      }
    });
  }
  function y(u) {
    Ln(u) === "approved" && Ie(u, null);
  }
  const x = [
    Ra((u) => {
      u === String(e.id) && f();
    }),
    tc((u) => {
      (u === null || u === e) && f();
    })
  ], N = e.onDrawForeground;
  e.onDrawForeground = function(u) {
    N?.call(this, u), d();
  };
  const X = e.onRemoved;
  return e.onRemoved = function() {
    for (const u of x) u();
    X?.call(this);
  }, f(), { widget: g };
}, ki = "PLENIO_FINISH_SWITCH", Zl = "plenio_switch", Qo = 148, On = 0, eu = 4, vn = [
  {
    id: "hq",
    name: "HQ Mastering",
    on: "UniverSR regenerates the highs: less AI shimmer · about 2× the time",
    off: "Faster, without UniverSR · switch on for the best sound",
    // sparkles
    icon: '<svg viewBox="0 0 24 24" aria-hidden="true"><path d="M12 2.5l1.9 5.1 5.1 1.9-5.1 1.9L12 16.5l-1.9-5.1L5 9.5l5.1-1.9z"/><path d="M19 14.5l.9 2.4 2.4.9-2.4.9-.9 2.4-.9-2.4-2.4-.9 2.4-.9zM5 15.5l.7 1.8 1.8.7-1.8.7L5 20.5l-.7-1.8-1.8-.7 1.8-.7z"/></svg>'
  },
  {
    id: "cover",
    name: "Cover Art",
    on: "Paints the cover from the artwork prompt · embedded in the files",
    off: "No cover · no image model needed",
    // a picture: frame, sun and hills
    icon: '<svg viewBox="0 0 24 24" aria-hidden="true"><rect x="3" y="4" width="18" height="16" rx="2.5" fill="none" stroke="currentColor" stroke-width="2"/><circle cx="9" cy="9.5" r="1.8"/><path d="M4.5 18l5-5.5 3.5 3.5 2.5-2.5 4 4.5z"/></svg>'
  }
];
function tu(e) {
  return e?.nodes ?? e?._nodes ?? [];
}
function Si(e) {
  return tu(e).filter((t) => t.properties?.[Zl] === "cover");
}
function mt(e) {
  const t = Si(e);
  return t.length ? t.some((n) => (n.mode ?? On) === On) : null;
}
function _i(e, t) {
  for (const n of Si(e)) n.mode = t ? On : eu;
  e?.setDirtyCanvas?.(!0, !0);
}
function Jo(e) {
  return e === !0 || typeof e == "string" && ["true", "1", "on"].includes(e.trim().toLowerCase());
}
const In = /* @__PURE__ */ new Set();
function Mi() {
  for (const e of In) e();
}
const nu = (e, t, n) => {
  let o = Jo(n?.[1]?.default);
  const s = e, i = document.createElement("div");
  i.className = "plenio-switches";
  const r = /* @__PURE__ */ new Map();
  for (const h of vn) {
    const y = document.createElement("button");
    y.type = "button", y.className = "plenio-switch", y.dataset.switch = h.id, y.innerHTML = `<span class="icon">${h.icon}</span><span class="text"><span class="name"></span><span class="what"></span></span><span class="pill"></span>`, y.addEventListener("click", (x) => {
      x.stopPropagation(), h.id === "hq" ? (o = !o, l.value = o, l.callback?.(o)) : _i(s.graph, !mt(s.graph)), c();
    }), r.set(h.id, y), i.append(y);
  }
  function a(h, y) {
    const x = r.get(h.id);
    x && (x.hidden = y === null, x.classList.toggle("on", !!y), x.setAttribute("aria-pressed", String(!!y)), x.title = `${h.name}: ${y ? "on" : "off"} - ${y ? h.on : h.off} - click to switch it ${y ? "off" : "on"}`, x.querySelector(".name").textContent = h.name, x.querySelector(".what").textContent = y ? h.on : h.off, x.querySelector(".pill").textContent = y ? "ON" : "OFF");
  }
  function c() {
    a(vn[0], o), a(vn[1], mt(s.graph));
  }
  const l = e.addDOMWidget(t, ki, i, {
    getValue: () => o,
    setValue: (h) => {
      o = Jo(h), c();
    },
    getMinHeight: () => Qo,
    getMaxHeight: () => Qo
  });
  In.add(c);
  let d = mt(s.graph);
  const f = e.onDrawForeground;
  e.onDrawForeground = function(h) {
    f?.call(this, h);
    const y = mt(s.graph);
    y !== d && (d = y, c());
  };
  const g = e.onRemoved;
  return e.onRemoved = function() {
    In.delete(c), g?.call(this);
  }, c(), { widget: l };
}, ou = [{ id: "draft", name: "Draft", text: "The fastest way to hear an idea", icon: "bolt", fields: {}, studio: { fields: { abc_loop: 1, yue2_steps: 16, lyrics_fidelity: "standard", "finish.hq_mastering": !1 } } }, { id: "standard", name: "Standard", text: "What the templates do - a good song in a few minutes", icon: "music", fields: {}, studio: { fields: { abc_loop: 3, yue2_steps: 32, lyrics_fidelity: "standard", "finish.hq_mastering": !1 } } }, { id: "high", name: "High Quality", text: "A cleaner take, and the better of two for the words - takes about twice as long", icon: "star", fields: {}, studio: { fields: { abc_loop: 3, yue2_steps: 48, lyrics_fidelity: "high - best of 2 takes", "finish.hq_mastering": !1 } } }, { id: "ultra", name: "Ultra (experimental)", text: "Everything at its most careful, with HQ mastering - takes longest", icon: "layers", fields: {}, studio: { fields: { abc_loop: 4, yue2_steps: 64, lyrics_fidelity: "highest - best of 3 takes", "finish.hq_mastering": !0 } } }], su = [{ id: "best", name: "Best quality", text: "HQ mastering, cover art, the best of three takes for the words, FLAC and MP3 - takes longest", icon: "star", fields: {}, studio: { fields: { "finish.hq_mastering": !0, "finish.cover_art": !0, lyrics_fidelity: "highest - best of 3 takes" }, release: { flac: !0, mp3: !0 } } }, { id: "party", name: "Party - fast", text: "About 1:30 with cover art, ready in a few minutes", icon: "live", fields: { length: "short (about 1:30)" }, studio: { fields: { "finish.hq_mastering": !1, "finish.cover_art": !0, lyrics_fidelity: "standard" } } }, { id: "sketch", name: "Quick sketch", text: "About 1:00, no cover art - the fastest way to hear an idea", icon: "bolt", fields: { length: "very short (about 1:00)" }, studio: { fields: { "finish.hq_mastering": !1, "finish.cover_art": !1, lyrics_fidelity: "standard" } } }, { id: "full", name: "Full song", text: "About 3:00, HQ mastering, cover art, the better of two takes", icon: "music", fields: { length: "standard (about 3:00)" }, studio: { fields: { "finish.hq_mastering": !0, "finish.cover_art": !0, lyrics_fidelity: "high - best of 2 takes" } } }, { id: "takes", name: "Three takes", text: "One song, sung and played three times - keep the take you like best", icon: "layers", fields: {}, studio: { fields: { "finish.cover_art": !0 } }, takes: 3 }, { id: "instrumental", name: "Instrumental", text: "No singing - for the background, a video, a game", icon: "wave", fields: { vocals: "instrumental" }, studio: { fields: { "finish.cover_art": !0 } } }], Zo = {
  presets: ou,
  legacy: su
}, iu = "PlenioPreset", zt = "none", ru = "Performance Preset", au = Object.fromEntries(
  [...Zo.presets, ...Zo.legacy].map((e) => [e.id, e.name])
);
function cu(e, t, n) {
  const o = [];
  for (const s of t) {
    if (s.switch) {
      n(s.switch, !!s.value), o.push(s.field);
      continue;
    }
    if (s.node === void 0 || !s.input) continue;
    const r = (e.getNodeById?.(s.node) ?? e.nodes?.find((a) => a.id === s.node))?.widgets?.find((a) => a.name === s.input);
    r && r.value !== s.value && (r.value = s.value, r.callback?.(s.value), o.push(s.field));
  }
  return o;
}
function lu(e, t, n) {
  for (const o of t) {
    if (o.switch || o.node === void 0 || !o.input) continue;
    const i = (e.getNodeById?.(o.node) ?? e.nodes?.find((r) => r.id === o.node))?.widgets?.find((r) => r.name === o.input);
    if (i && i.value !== o.value) return !0;
  }
  return !1;
}
function uu(e, t, n) {
  const o = !e || e === "Preset" ? ru : e;
  return !t || t === zt ? o : `${o} · ${au[t] ?? t}${n ? " (modified)" : ""}`;
}
const Ei = /* @__PURE__ */ new Map();
function du(e) {
  return Ei.get(e);
}
const xn = /* @__PURE__ */ new Map();
function $i(e, t) {
  let n = xn.get(t);
  return n || (n = e.fetchApi(`/plenio/presets?template=${encodeURIComponent(t)}`).then(async (o) => o.ok ? (await o.json()).changes ?? {} : {}).then((o) => (Ei.set(t, o), o)), xn.set(t, n), n.catch(() => xn.delete(t))), n;
}
const Ze = "plenio.stem_mix/1", Be = "rest", fu = ["reverb", "delay"], Ai = -60, pu = 12;
function hu() {
  return { gain_db: 0, mute: !1, solo: !1, compression: 0, muted: [], reverb: 0, delay: 0, save: !1 };
}
function ue(e, t) {
  const n = e?.strips?.[t] ?? {};
  return {
    gain_db: typeof n.gain_db == "number" ? n.gain_db : 0,
    mute: n.mute === !0,
    solo: n.solo === !0,
    compression: typeof n.compression == "number" ? n.compression : 0,
    muted: Array.isArray(n.muted) ? n.muted.map((o) => [o[0], o[1]]) : [],
    reverb: typeof n.reverb == "number" ? n.reverb : 0,
    delay: typeof n.delay == "number" ? n.delay : 0,
    save: n.save === !0
  };
}
function Ti(e) {
  const t = hu();
  return e.gain_db === t.gain_db && e.mute === t.mute && e.solo === t.solo && e.compression === t.compression && e.muted.length === 0 && e.reverb === t.reverb && e.delay === t.delay && e.save === t.save;
}
const mu = ["vocals", "drums", "bass", "other"];
function gu() {
  return [...mu, Be];
}
function wu(e) {
  if (typeof e != "string" || !e.trim()) return { schema: Ze, strips: {} };
  try {
    const t = JSON.parse(e);
    return t?.schema !== Ze || typeof t.strips != "object" || t.strips === null ? null : t;
  } catch {
    return null;
  }
}
function yu(e) {
  const t = {};
  for (const o of Object.keys(e.strips)) {
    if (!o || Ti(ue(e, o))) continue;
    const s = {}, i = ue(e, o);
    i.gain_db && (s.gain_db = i.gain_db), i.mute && (s.mute = !0), i.solo && (s.solo = !0), i.compression && (s.compression = i.compression), i.muted.length && (s.muted = i.muted), i.reverb && (s.reverb = i.reverb), i.delay && (s.delay = i.delay), i.save && (s.save = !0), t[o] = s;
  }
  const n = { schema: Ze, strips: t };
  return e.reverb && Object.keys(e.reverb).length && (n.reverb = e.reverb), e.delay && Object.keys(e.delay).length && (n.delay = e.delay), JSON.stringify(n);
}
function Ht(e, t, n) {
  const o = { ...e.strips };
  return Ti(n) ? delete o[t] : o[t] = n, { ...e, strips: o };
}
function bu(e, t, n) {
  const o = n.some((i) => ue(e, i).solo), s = ue(e, t);
  return o ? s.solo : !s.mute;
}
function es(e) {
  return e <= Ai ? "-∞" : `${e > 0 ? "+" : ""}${e.toFixed(1)}`;
}
function vu(e, t = null) {
  const n = e.filter((s) => Array.isArray(s) && s.length === 2 && Number.isFinite(s[0]) && Number.isFinite(s[1])).map((s) => [Math.max(0, Math.min(s[0], s[1])), Math.max(s[0], s[1])]).filter((s) => s[1] - s[0] > 1e-6).sort((s, i) => s[0] - i[0]), o = [];
  for (const s of n) {
    const i = o[o.length - 1];
    i && s[0] <= i[1] + 1e-6 ? i[1] = Math.max(i[1], s[1]) : o.push([...s]);
  }
  return t !== null && t > 0 ? o.map(([s, i]) => [Math.min(s, t), Math.min(i, t)]).filter(([s, i]) => i - s > 1e-6) : o;
}
function xu(e, t, n) {
  return vu([...e, [t, n]]);
}
function ku(e, t) {
  return e.findIndex(([n, o]) => n <= t && t <= o);
}
function Su(e, t) {
  return t < 0 ? e : e.filter((n, o) => o !== t);
}
function _u(e, t, n, o) {
  const s = ue(e, t);
  return Ht(e, t, { ...s, muted: xu(s.muted, n, o) });
}
function Mu(e, t, n) {
  const o = ue(e, t), s = ku(o.muted, n);
  return s < 0 ? e : Ht(e, t, { ...o, muted: Su(o.muted, s) });
}
function Eu(e) {
  const t = e?.plenio_stems, n = t?.[t.length - 1];
  if (!n?.peaks) return {};
  const o = {};
  for (const [s, i] of Object.entries(n.peaks))
    Array.isArray(i) && i.length && (o[s] = i.map((r) => Math.abs(Number(r) || 0)));
  return o;
}
function $u(e, t, n = 200) {
  const o = e[t];
  return o?.length ? o.length === n ? o : Array.from({ length: n }, (s, i) => o[Math.floor(i * o.length / n)] ?? 0) : new Array(n).fill(0);
}
function ts(e, t) {
  const o = (Array.isArray(t?.stems) && t.stems.length ? t.stems : gu()).filter((i) => i !== Be), s = Object.keys(e?.strips ?? {}).filter((i) => i !== Be && !o.includes(i));
  return [...o, ...s, Be];
}
const ns = "plenio_stem_mixer", os = "mix", ye = 200, Au = ["room", "plate", "hall"];
function j(e, t, n) {
  const o = document.createElement(e);
  return t && (o.className = t), n !== void 0 && (o.textContent = n), o;
}
function gt(e, t, n, o, s) {
  const i = j("input");
  return i.type = "range", i.min = String(e), i.max = String(t), i.step = String(n), i.value = String(o), i.setAttribute("aria-label", s), i;
}
function Tu(e) {
  const t = j("div", "plenio-mix"), n = j("div", "plenio-mix-strips"), o = j("div", "plenio-mix-buses"), s = j("div", "plenio-mix-info"), i = j("div", "plenio-mix-advanced");
  t.append(n, o, i, s);
  let r = {
    mix: { schema: Ze, strips: {} },
    // the documented stems are there before the first run (owner's request, 2026-09-28); a separation
    // replaces them with what the model actually produced
    names: ts(null, null),
    peaks: {},
    seconds: 0
  }, a = !1;
  const c = () => e.widgets?.find((b) => b.name === os);
  function l(b, { draw: v = !0 } = {}) {
    const _ = c();
    if (!_) return;
    const M = yu(b);
    _.value = M, _.callback?.(M), r = { ...r, mix: b }, v && h();
  }
  function d(b, v, _ = {}) {
    l(Ht(r.mix, b, { ...ue(r.mix, b), ...v }), _);
  }
  function f(b, v, _, M = {}) {
    const L = ue(r.mix, b);
    let E = Ht(r.mix, b, { ...L, [v]: _ });
    _ > 0 && !(E[v] && Object.keys(E[v]).length) && (E = v === "reverb" ? { ...E, reverb: { preset: "room" } } : { ...E, delay: { time_ms: 375, feedback: 0.35, lowpass_hz: 4e3 } }), l(E, M);
  }
  function g(b, v, _) {
    const M = { ...r.mix[b] ?? {} };
    l({ ...r.mix, [b]: { ...M, [v]: _ } });
  }
  function h() {
    n.replaceChildren();
    const b = r.names;
    for (const v of r.names) {
      const _ = ue(r.mix, v), M = j("div", "plenio-mix-strip");
      M.dataset.strip = v;
      const L = j("span", "name", v === Be ? `${v} (missed)` : v);
      L.title = v === Be ? "What the separator missed: keeps a neutral mix exact" : "";
      const E = gt(Ai, pu, 0.5, _.gain_db, `${v} gain`), G = j("span", "gain", `${es(_.gain_db)} dB`);
      E.addEventListener("input", () => {
        G.textContent = `${es(Number(E.value))} dB`, d(v, { gain_db: Number(E.value) }, { draw: !1 });
      }), E.addEventListener("change", () => d(v, { gain_db: Number(E.value) }));
      const B = j("button", _.mute ? "toggle active" : "toggle", "M");
      B.setAttribute("aria-label", `${v} mute`), B.addEventListener("click", (D) => {
        D.stopPropagation(), d(v, { mute: !_.mute });
      });
      const k = j("button", _.solo ? "toggle active" : "toggle", "S");
      k.setAttribute("aria-label", `${v} solo`), k.addEventListener("click", (D) => {
        D.stopPropagation(), d(v, { solo: !_.solo });
      });
      const A = gt(0, 1, 0.05, _.compression, `${v} compression`);
      A.title = "Compression amount: one knob for the master compressor (threshold and ratio)", A.addEventListener("input", () => d(v, { compression: Number(A.value) }, { draw: !1 })), A.addEventListener("change", () => d(v, { compression: Number(A.value) }));
      const R = fu.map((D) => {
        const z = gt(0, 1, 0.05, _[D], `${v} ${D} send`);
        return z.title = `${D} send: how much of this stem goes to the shared ${D} bus`, z.addEventListener("input", () => f(v, D, Number(z.value), { draw: !1 })), z.addEventListener("change", () => f(v, D, Number(z.value))), z;
      }), C = j("button", _.save ? "toggle active" : "toggle", "save");
      C.setAttribute("aria-label", `${v} save as its own file`), C.setAttribute("aria-pressed", String(_.save)), C.title = 'Save this stem as its own 24-bit FLAC file on the next run - next to the song, in the folder "<name>-stems" (without an Export Release: output/plenio/stems); its gain, compression and muted ranges are applied, mute/solo and the buses are not', C.addEventListener("click", (D) => {
        D.stopPropagation(), d(v, { save: !_.save });
      });
      const H = bu(r.mix, v, b);
      M.classList.toggle("silent", !H);
      const F = j("canvas", "plenio-mix-wave");
      F.width = ye, F.height = 26, F.setAttribute("aria-label", `${v} waveform (drag to mute a time range)`), y(F, _, $u(r.peaks, v, ye)), F.addEventListener("pointerdown", (D) => x(D, F, v)), M.append(
        L,
        E,
        G,
        B,
        k,
        j("span", "label", "comp"),
        A,
        j("span", "label", "verb"),
        R[0],
        j("span", "label", "delay"),
        R[1],
        C,
        F
      ), n.append(M);
    }
    N(), s.textContent = r.seconds ? `last run: ${r.seconds.toFixed(1)} s - drag on a strip to mute a time range, click a range to remove it` : "no run yet: the strips show the documented stems (vocals, drums, bass, other and the residual rest); Separate Stems fills them", e.setDirtyCanvas?.(!0, !0);
  }
  function y(b, v, _) {
    const M = b.getContext("2d");
    if (!M) return;
    M.clearRect(0, 0, ye, b.height);
    const L = b.height / 2;
    M.strokeStyle = "rgba(180, 190, 205, 0.8)", M.beginPath();
    for (let E = 0; E < _.length; E++) {
      const G = Math.max(1, _[E] * (L - 1));
      M.moveTo(E + 0.5, L - G), M.lineTo(E + 0.5, L + G);
    }
    M.stroke(), M.fillStyle = "rgba(224, 104, 94, 0.35)", M.strokeStyle = "rgba(224, 104, 94, 0.9)";
    for (const [E, G] of v.muted) {
      const B = Math.max(0, Math.min(ye, E / Math.max(r.seconds, 1e-6) * ye)), k = Math.max(0, Math.min(ye, G / Math.max(r.seconds, 1e-6) * ye));
      M.fillRect(B, 0, Math.max(1, k - B), b.height), M.strokeRect(B + 0.5, 0.5, Math.max(1, k - B) - 1, b.height - 1);
    }
  }
  function x(b, v, _) {
    if (b.preventDefault(), b.stopPropagation(), !r.seconds) return;
    const M = v.getBoundingClientRect(), L = (R) => Math.max(0, Math.min(1, (R - M.left) / (M.width || ye))) * r.seconds, E = L(b.clientX);
    if (ue(r.mix, _).muted.some(([R, C]) => R <= E && E <= C)) {
      l(Mu(r.mix, _, E));
      return;
    }
    let B = E;
    const k = (R) => {
      B = L(R.clientX);
    }, A = () => {
      window.removeEventListener("pointermove", k), window.removeEventListener("pointerup", A), l(_u(r.mix, _, Math.min(E, B), Math.max(E, B)));
    };
    window.addEventListener("pointermove", k), window.addEventListener("pointerup", A);
  }
  function N() {
    o.replaceChildren();
    const b = { preset: "room", ...r.mix.reverb ?? {} }, v = { time_ms: 375, feedback: 0.35, ...r.mix.delay ?? {} }, _ = j("select");
    _.setAttribute("aria-label", "Reverb preset"), _.title = "The room the reverb bus adds; the amount per stem is its verb send";
    for (const E of Au) _.append(new Option(E, E));
    _.value = String(b.preset ?? "room"), _.addEventListener("change", () => g("reverb", "preset", _.value));
    const M = j("input");
    M.type = "number", M.value = String(v.time_ms ?? 375), M.setAttribute("aria-label", "Delay time in ms"), M.title = "Delay time in ms: where the first echo of the delay bus sits", M.addEventListener("change", () => g("delay", "time_ms", Number(M.value)));
    const L = gt(0, 0.8, 0.05, Number(v.feedback ?? 0.35), "Delay feedback");
    L.title = "Delay feedback: how much of each echo returns into the delay line", L.addEventListener("input", () => g("delay", "feedback", Number(L.value))), o.append(
      j("span", "label", "reverb bus"),
      _,
      j("span", "label", "delay bus"),
      M,
      j("span", "label", "ms, feedback"),
      L
    ), o.style.display = "flex";
  }
  const X = e.addDOMWidget(ns, ns, t, {
    serialize: !1,
    getValue: () => "",
    setValue: () => {
    },
    getMinHeight: () => 260,
    getMaxHeight: () => 620
  });
  X.serialize = !1;
  const u = e.widgets?.find((b) => b.name === os), S = j("button", "toggle", "JSON");
  S.title = "Show or hide the raw mixer value", S.addEventListener("click", (b) => {
    b.stopPropagation(), a = !a, S.classList.toggle("active", a), u && (u.plenioHidden = !a, a ? delete u.computeSize : u.computeSize = () => [0, -4]), e.setDirtyCanvas?.(!0, !0);
  }), i.append(j("span", "label", "Advanced"), S), u && (u.plenioHidden = !0, u.computeSize = () => [0, -4]);
  function P() {
    const b = wu(c()?.value);
    r = { ...r, mix: b ?? { schema: Ze, strips: {} } }, b || (s.textContent = "the mixer value is not readable; it will be replaced on the next edit"), h();
  }
  return P(), {
    showExecuted(b) {
      const v = b?.plenio_stems?.at(-1), _ = Eu(b), M = ts(r.mix, v ?? null);
      r = { ...r, names: M, peaks: _, seconds: Number(v?.seconds ?? r.seconds) || 0 }, P();
    }
  };
}
const Rn = "plenio-tip", ss = 12, wt = 8;
function Pu(e, t, n, o) {
  let s = e.right + ss;
  if (s + n.width > o.width - wt && (s = e.left - ss - n.width), s < wt) return null;
  const i = Math.max(wt, Math.min(t - 14, o.height - wt - n.height));
  return { x: s, y: i };
}
function Lu(e) {
  return !!e && (String(e.type ?? "").startsWith("Plenio") || String(e.title ?? "").startsWith("Plenio"));
}
const Cu = 30;
function Nu(e) {
  const t = e.node_over, n = e.ds, o = e.canvas;
  if (!t || !n || !o) return null;
  const s = o.getBoundingClientRect(), i = t.flags?.collapsed ? 0 : t.size[1];
  return {
    left: s.left + (t.pos[0] + n.offset[0]) * n.scale,
    top: s.top + (t.pos[1] - Cu + n.offset[1]) * n.scale,
    right: s.left + (t.pos[0] + t.size[0] + n.offset[0]) * n.scale,
    bottom: s.top + (t.pos[1] + i + n.offset[1]) * n.scale
  };
}
function Ou(e) {
  const t = document.body, n = () => t.classList.remove(Rn);
  let o = 0, s = null;
  const i = (a) => {
    const c = e();
    if (a.style.display === "none" || !a.textContent?.trim() || !c || !Lu(c.node_over)) return n();
    const l = Nu(c), d = a.getBoundingClientRect(), f = l && Pu(l, o, d, { width: window.innerWidth, height: window.innerHeight });
    if (!f) return n();
    const g = a.offsetParent?.getBoundingClientRect() ?? { left: 0, top: 0 };
    t.style.setProperty("--plenio-tip-x", `${Math.round(f.x - g.left)}px`), t.style.setProperty("--plenio-tip-y", `${Math.round(f.y - g.top)}px`), t.classList.add(Rn);
  }, r = () => {
    const a = document.querySelector(".node-tooltip");
    a && (s = a, new MutationObserver(() => i(a)).observe(a, {
      attributes: !0,
      attributeFilter: ["style"],
      childList: !0,
      characterData: !0,
      subtree: !0
    }));
  };
  window.addEventListener("mousemove", (a) => {
    o = a.clientY, s?.isConnected || r();
  });
}
const Iu = `
body.${Rn} .node-tooltip { left: var(--plenio-tip-x) !important; top: var(--plenio-tip-y) !important;
  transform: none !important; }
`, Ru = `
.plenio-sheet-state { display: flex; flex-direction: column; gap: 4px; font: 12px/18px var(--font-family, sans-serif);
  color: var(--descrip-text, #999); padding: 0 2px; white-space: nowrap; overflow: hidden; }
.plenio-sheet-summary { min-width: 0; overflow: hidden; text-overflow: ellipsis; padding: 0 4px; }
.plenio-sheet-status { font-weight: 600; overflow: hidden; text-overflow: ellipsis; padding: 0 4px; }
.plenio-sheet-status[data-state="stop"] { color: #8fa3bf; }
.plenio-sheet-status[data-state="waiting"] { color: #e3a82b; }
.plenio-sheet-status[data-state="approved"], .plenio-sheet-status[data-state="ok"] { color: #4fbf7f; }
.plenio-sheet-status[data-state="warning"] { color: #d8a31a; }
.plenio-sheet-status[data-state="error"] { color: #e0574a; }
.plenio-sheet-open { --accent: 63,191,166; display: flex; align-items: center; gap: 12px; width: 100%; height: 62px; padding: 8px 10px 8px 9px;
  border-radius: 12px; border: 1px solid rgba(var(--accent), .65); color: var(--input-text, #eee); cursor: pointer; text-align: left;
  font: 12px/1.3 var(--font-family, sans-serif); background: linear-gradient(135deg, rgba(var(--accent), .26), rgba(var(--accent), .07));
  box-shadow: 0 0 0 1px rgba(var(--accent), .18) inset; transition: background .15s, box-shadow .15s; }
.plenio-sheet-open:hover { background: linear-gradient(135deg, rgba(var(--accent), .42), rgba(var(--accent), .14));
  box-shadow: 0 0 0 1px rgba(var(--accent), .45) inset, 0 2px 10px rgba(var(--accent), .25); }
.plenio-sheet-open[data-kind="score"] { --accent: 160,124,240; }
.plenio-sheet-open[data-kind="daw"] { --accent: 90,167,240; }
.plenio-sheet-open .icon { flex: none; width: 42px; height: 42px; display: grid; place-items: center; border-radius: 11px; color: #0d2420;
  background: linear-gradient(135deg, #8fe8d4, #2fa38b); box-shadow: 0 1px 4px rgba(0,0,0,.35); }
.plenio-sheet-open[data-kind="score"] .icon { color: #1c1033; background: linear-gradient(135deg, #d2bdff, #7d55d9); }
.plenio-sheet-open[data-kind="daw"] .icon { color: #08182b; background: linear-gradient(135deg, #a9d4ff, #3b84c4); }
.plenio-sheet-open .icon svg { width: 26px; height: 26px; fill: currentColor; }
.plenio-sheet-open .text { flex: 1 1 auto; min-width: 0; display: flex; flex-direction: column; gap: 2px; }
.plenio-sheet-open .name { font-size: 14px; font-weight: 700; overflow: hidden; text-overflow: ellipsis; }
.plenio-sheet-open .what { color: var(--descrip-text, #aaa); overflow: hidden; text-overflow: ellipsis; }
.plenio-sheet-open .go { flex: none; padding: 3px 10px; border-radius: 999px; font-weight: 800; font-size: 11px; letter-spacing: .02em;
  color: #0d1a17; background: rgb(var(--accent)); }
.plenio-summary { font: 12px/1.45 var(--font-family, sans-serif); color: var(--input-text, #ddd);
  background: var(--comfy-input-bg, #222); border-radius: 6px; padding: 6px 10px; overflow: auto; }
.plenio-summary[data-status="warning"] { border-left: 3px solid #d8a31a; }
.plenio-summary[data-status="error"] { border-left: 3px solid #d0453b; }
.plenio-summary h3, .plenio-summary h4, .plenio-summary h5 { margin: 6px 0 4px; font-size: 13px; }
.plenio-summary ul { margin: 2px 0 6px 16px; padding: 0; }
.plenio-summary p { margin: 4px 0; }
.plenio-summary pre { white-space: pre-wrap; font-size: 11px; }
.plenio-summary code { font-family: var(--code-font, monospace); }
.plenio-summary table { border-collapse: collapse; margin: 2px 0 8px; font-size: 11px; width: 100%; }
.plenio-summary th, .plenio-summary td { text-align: left; vertical-align: top; padding: 2px 6px 2px 0; border-bottom: 1px solid rgba(127, 127, 127, 0.25); }
.plenio-summary th { font-weight: 600; }
.plenio-eq { display: flex; flex-direction: column; gap: 4px; font: 11px/1.4 var(--font-family, sans-serif);
  color: var(--descrip-text, #999); }
.plenio-eq-tools { display: flex; gap: 6px; align-items: center; min-width: 0; }
.plenio-eq-tools select { max-width: 45%; background: var(--comfy-input-bg, #333); color: var(--input-text, #ddd);
  border: 1px solid var(--border-color, #555); border-radius: 4px; font: inherit; }
.plenio-eq-info { overflow: hidden; text-overflow: ellipsis; white-space: nowrap; }
.plenio-eq-plot { width: 100%; height: auto; background: var(--comfy-input-bg, #222); border-radius: 6px; touch-action: none; }
.plenio-eq-plot .grid { stroke: var(--border-color, #444); stroke-width: 0.6; }
.plenio-eq-plot .grid.zero { stroke-width: 1.2; }
.plenio-eq-plot .curve { fill: none; stroke: #4aa3ff; stroke-width: 2; }
.plenio-eq-plot .handle { fill: var(--comfy-menu-bg, #1a1a1a); stroke: #4aa3ff; stroke-width: 2; cursor: grab; }
.plenio-eq-plot .handle.selected, .plenio-eq-plot .handle:focus { fill: #4aa3ff; outline: none; }
.plenio-eq-plot .handle.disabled { opacity: 0.35; }
.plenio-eq-plot { min-height: 260px; }
.plenio-eq-plot .spectrum { stroke: none; }
.plenio-eq-plot .spectrum.before { fill: rgba(160, 170, 185, 0.25); }
.plenio-eq-plot .spectrum.after { fill: rgba(76, 163, 255, 0.28); }
.plenio-eq-plot .curve.flat { stroke: var(--descrip-text, #999); stroke-dasharray: 4 3; }
.plenio-eq-tools button { white-space: nowrap; padding: 1px 6px; border-radius: 5px; border: 1px solid var(--border-color, #555);
  background: var(--comfy-input-bg, #333); color: var(--input-text, #ddd); cursor: pointer; font: inherit; }
.plenio-eq-tools button:disabled { opacity: 0.45; cursor: default; }
.plenio-eq-tools button.active { background: #2d5d9f; color: #fff; }
.plenio-eq-strip { display: flex; flex-wrap: wrap; gap: 4px; }
.plenio-eq-chip { padding: 1px 6px; border-radius: 5px; border: 1px solid var(--border-color, #555);
  border-left-width: 3px; background: var(--comfy-input-bg, #333); color: var(--input-text, #ddd);
  cursor: pointer; font: inherit; text-align: left; }
.plenio-eq-chip.selected { background: #2d5d9f; color: #fff; }
.plenio-eq-chip.disabled { opacity: 0.5; text-decoration: line-through; }
.plenio-eq-mode { display: flex; align-items: center; gap: 6px; }
.plenio-eq-mode button { padding: 1px 8px; border-radius: 5px; border: 1px solid var(--border-color, #555);
  background: var(--comfy-input-bg, #333); color: var(--input-text, #ddd); cursor: pointer; font: inherit; }
.plenio-eq-editor .plenio-eq-fields { display: flex; flex-wrap: wrap; align-items: center; gap: 6px; }
.plenio-eq-editor .plenio-eq-fields .name { color: var(--descrip-text, #999); }
.plenio-eq-editor input.number { background: var(--comfy-input-bg, #333); color: var(--input-text, #ddd);
  border: 1px solid var(--border-color, #555); border-radius: 4px; font: inherit; }
.plenio-eq-hint { color: var(--descrip-text, #999); }
.plenio-brief-template { display: flex; flex-direction: column; gap: 3px; font: 11px/1.35 var(--font-family, sans-serif);
  color: var(--descrip-text, #999); padding: 2px 4px; overflow: hidden; }
.plenio-brief-template .line { white-space: nowrap; overflow: hidden; text-overflow: ellipsis; }
.plenio-brief-template .line[data-state="ok"] { color: #8fb6d9; }
.plenio-brief-template .line[data-state="error"] { color: #d0453b; }
.plenio-brief-template .hint { color: #c79a3a; white-space: nowrap; overflow: hidden; text-overflow: ellipsis; }
.plenio-brief-template .mode { color: #b9a3d9; display: -webkit-box; -webkit-line-clamp: 2; -webkit-box-orient: vertical;
  overflow: hidden; }
.plenio-brief-template .actions { display: flex; flex-wrap: wrap; gap: 4px; }
.plenio-brief-template button { white-space: nowrap; padding: 1px 6px; border-radius: 5px; border: 1px solid var(--border-color, #555);
  background: var(--comfy-input-bg, #333); color: var(--input-text, #ddd); cursor: pointer; font: inherit; }
.plenio-brief-template button:disabled { opacity: 0.45; cursor: default; }
.plenio-mix { display: flex; flex-direction: column; gap: 4px; font: 11px/1.4 var(--font-family, sans-serif);
  color: var(--descrip-text, #999); overflow-y: auto; }
.plenio-mix-strips { display: flex; flex-direction: column; gap: 3px; }
.plenio-mix-strip { display: flex; flex-wrap: wrap; align-items: center; gap: 4px; padding: 2px 4px;
  border-radius: 5px; background: rgba(127, 127, 127, 0.08); }
.plenio-mix-strip .name { flex: 0 0 62px; overflow: hidden; text-overflow: ellipsis; white-space: nowrap;
  color: var(--input-text, #ddd); }
.plenio-mix-strip .gain { flex: 0 0 54px; text-align: right; font-variant-numeric: tabular-nums; }
.plenio-mix-strip .label, .plenio-mix-buses .label, .plenio-mix-advanced .label { opacity: 0.8; }
.plenio-mix-strip input[type="range"] { width: 84px; height: 14px; accent-color: #4aa3ff; }
.plenio-mix .toggle { padding: 1px 6px; min-width: 22px; text-align: center; border-radius: 5px;
  border: 1px solid var(--border-color, #555); background: var(--comfy-input-bg, #333);
  color: var(--input-text, #ddd); cursor: pointer; font: inherit; }
.plenio-mix .toggle.active { background: #2d5d9f; color: #fff; }
.plenio-mix-strip.silent { opacity: 0.5; }
.plenio-mix-wave { flex: 1 0 160px; max-width: 320px; height: 26px; background: var(--comfy-input-bg, #222);
  border-radius: 4px; cursor: crosshair; touch-action: none; }
.plenio-mix-buses { display: flex; flex-wrap: wrap; align-items: center; gap: 6px; }
.plenio-mix-buses select, .plenio-mix-buses input[type="number"] { background: var(--comfy-input-bg, #333);
  color: var(--input-text, #ddd); border: 1px solid var(--border-color, #555); border-radius: 4px;
  font: inherit; }
.plenio-mix-buses input[type="number"] { width: 64px; }
.plenio-mix-buses input[type="range"] { width: 84px; accent-color: #4aa3ff; }
.plenio-mix-advanced { display: flex; align-items: center; gap: 6px; }
.plenio-mix-info { overflow: hidden; text-overflow: ellipsis; white-space: nowrap; }
.plenio-switches { display: flex; flex-direction: column; gap: 8px; padding: 0 2px; }
.plenio-switch { display: flex; align-items: center; gap: 12px; width: 100%; min-height: 56px; padding: 8px 12px; border-radius: 12px;
  border: 1px solid var(--border-color, #4a4a4a); background: var(--comfy-input-bg, #262626); color: var(--input-text, #ddd);
  font: 12px/1.3 var(--font-family, sans-serif); text-align: left; cursor: pointer; transition: background .15s, border-color .15s, box-shadow .15s; }
.plenio-switch:hover { border-color: #7a8ca8; }
.plenio-switch[hidden] { display: none; }
.plenio-switch .icon { flex: none; width: 34px; height: 34px; display: grid; place-items: center; border-radius: 10px; background: #3a3a3a; color: #9a9a9a; }
.plenio-switch .icon svg { width: 22px; height: 22px; fill: currentColor; }
.plenio-switch .text { flex: 1 1 auto; min-width: 0; display: flex; flex-direction: column; gap: 2px; }
.plenio-switch .name { font-size: 14px; font-weight: 700; color: var(--input-text, #eee); }
.plenio-switch .what { color: var(--descrip-text, #aaa); white-space: normal;
  /* two lines at most: two cards fit the widget's fixed height (FINISH_SWITCH_HEIGHT) also in App mode's narrow panel */
  display: -webkit-box; -webkit-box-orient: vertical; -webkit-line-clamp: 2; line-clamp: 2; overflow: hidden; }
.plenio-switch .pill { flex: none; min-width: 44px; padding: 3px 0; border-radius: 999px; text-align: center; font-weight: 800; font-size: 11px;
  letter-spacing: .06em; background: #444; color: #bbb; }
.plenio-switch.on { border-color: #d9a43a; background: linear-gradient(135deg, rgba(217,164,58,.22), rgba(217,164,58,.06)); box-shadow: 0 0 0 1px rgba(217,164,58,.25) inset; }
.plenio-switch.on .icon { background: linear-gradient(135deg, #f2c35b, #d58a2a); color: #2a1c05; }
.plenio-switch.on .pill { background: #e0a83c; color: #261a05; }
.plenio-switch[data-switch="cover"].on { border-color: #4fa3d9; background: linear-gradient(135deg, rgba(79,163,217,.22), rgba(79,163,217,.06)); box-shadow: 0 0 0 1px rgba(79,163,217,.25) inset; }
.plenio-switch[data-switch="cover"].on .icon { background: linear-gradient(135deg, #7cc4f0, #3b84c4); color: #071a2a; }
.plenio-switch[data-switch="cover"].on .pill { background: #5bb0e6; color: #071a2a; }
.plenio-seed-hint { font: 11px/1.35 var(--font-family, sans-serif); color: var(--descrip-text, #aaa); padding: 2px 6px; white-space: normal; overflow-wrap: anywhere;
  overflow: hidden; }
` + Iu;
function Bu() {
  if (document.getElementById("plenio-styles")) return;
  const e = document.createElement("style");
  e.id = "plenio-styles", e.textContent = Ru, document.head.append(e);
}
function Bn(e) {
  return e.replace(/&/g, "&amp;").replace(/</g, "&lt;").replace(/>/g, "&gt;").replace(/"/g, "&quot;").replace(/'/g, "&#39;");
}
function yt(e) {
  return Bn(e).replace(/`([^`]+)`/g, "<code>$1</code>").replace(/\*\*([^*]+)\*\*/g, "<strong>$1</strong>").replace(/\[([^\]]+)\]\((https:\/\/[^\s()]+)\)/g, '<a href="$2" target="_blank" rel="noopener noreferrer">$1</a>');
}
function qu(e) {
  const t = e.trim().replace(/^\|/, "").replace(/\|$/, "").split("|").map((n) => n.trim());
  return t.every((n) => /^:?-{3,}:?$/.test(n)) ? null : t;
}
function Du(e) {
  const t = [];
  let n = !1, o = null, s = null;
  const i = () => {
    n && (t.push("</ul>"), n = !1);
  }, r = () => {
    if (s) {
      const [a, ...c] = s, l = (d, f) => `<tr>${d.map((g) => `<${f}>${yt(g)}</${f}>`).join("")}</tr>`;
      t.push(`<table><thead>${l(a, "th")}</thead><tbody>${c.map((d) => l(d, "td")).join("")}</tbody></table>`), s = null;
    }
  };
  for (const a of e.replace(/\r\n?/g, `
`).split(`
`)) {
    if (o !== null) {
      a.startsWith("```") ? (t.push(`<pre><code>${Bn(o.join(`
`))}</code></pre>`), o = null) : o.push(a);
      continue;
    }
    if (a.trim().startsWith("|")) {
      i();
      const d = qu(a);
      d && (s ??= []).push(d);
      continue;
    }
    if (r(), a.startsWith("```")) {
      i(), o = [];
      continue;
    }
    const c = /^(#{1,4})\s+(.*)$/.exec(a);
    if (c) {
      i();
      const d = Math.min(c[1].length + 2, 6);
      t.push(`<h${d}>${yt(c[2])}</h${d}>`);
      continue;
    }
    const l = /^\s*[-*]\s+(.*)$/.exec(a);
    if (l) {
      n || (t.push("<ul>"), n = !0), t.push(`<li>${yt(l[1])}</li>`);
      continue;
    }
    i(), a.trim() && t.push(`<p>${yt(a)}</p>`);
  }
  return i(), r(), o !== null && t.push(`<pre><code>${Bn(o.join(`
`))}</code></pre>`), t.join("");
}
const Xe = "plenio_summary", is = "plenio_summary", rs = 84, zu = 18, Hu = 55, Fu = 16, as = 10;
function Wu(e) {
  const t = e.split(`
`).filter((n) => n.trim()).reduce((n, o) => n + Math.max(1, Math.ceil(o.length / Hu)), 0);
  return Fu + t * zu;
}
function ju(e, t) {
  const n = e.widgets?.find((r) => r.name === is);
  if (n?.element) return n.element;
  const o = document.createElement("div");
  o.className = "plenio-summary";
  let s = as;
  const i = e.addDOMWidget(is, "plenio_summary", o, {
    serialize: !1,
    getValue: () => "",
    setValue: () => {
    },
    getMinHeight: () => rs,
    // as tall as its text: a short summary leaves the rest of the node to the other widgets. The margins
    // count too - without them the element stayed 20 px short of its text and hid the last line
    getMaxHeight: () => Math.max(rs, (o.scrollHeight ? o.scrollHeight + 2 : Wu(t.markdown)) + 2 * s)
  });
  return s = i.margin ?? as, i.serialize = !1, o;
}
function Gu(e) {
  const t = e.computeSize?.();
  t && e.size && e.size[1] < t[1] && e.setSize?.([e.size[0], t[1]]);
}
const cs = /* @__PURE__ */ new WeakMap();
function qn(e, t) {
  if (!t.markdown) return;
  const n = cs.get(e) ?? { markdown: "" };
  n.markdown = t.markdown, cs.set(e, n);
  const o = ju(e, n);
  o.dataset.status = t.status ?? "", o.innerHTML = Du(t.markdown), Gu(e), e.setDirtyCanvas?.(!0, !0);
}
function ls(e, t, n, o) {
  const s = e.properties?.[Xe], i = (s?.markdown ?? "").split(`
`), r = i.findIndex((c) => c.startsWith(t));
  r >= 0 ? i[r] = n : i.push(n);
  const a = { markdown: i.join(`
`).trim(), status: o ?? s?.status ?? "" };
  e.properties = e.properties ?? {}, e.properties[Xe] = a, qn(e, a);
}
function Vu(e) {
  e.prototype.onExecuted = K(e.prototype.onExecuted, function(t) {
    const n = t?.[Xe], o = n?.[n.length - 1];
    o?.markdown && (this.properties = this.properties ?? {}, this.properties[Xe] = { markdown: o.markdown, status: o.status ?? "" }, qn(this, o));
  }), e.prototype.onConfigure = K(e.prototype.onConfigure, function() {
    const t = this.properties?.[Xe];
    t?.markdown && qn(this, t);
  });
}
const Uu = "Plenio.Core", V = Hi;
Ql(V);
const O = hs, bt = { app: O, fetcher: V }, vt = { app: O, fetcher: V }, Ut = () => O.graph;
async function Yu() {
  const e = (t) => O.extensionManager?.toast?.add({ ...t, life: 2e4 });
  try {
    const t = O.graph?.serialize?.();
    if (!t) return;
    const n = await gs(V, t, !0), o = O.extensionManager?.workflow?.activeWorkflow ?? null;
    n.workflow && O.loadGraphData && await O.loadGraphData(n.workflow, !1, !0, o);
    for (const s of er(n)) e(s);
  } catch (t) {
    const n = t instanceof J && t.hint ? `${t.message} ${t.hint}` : String(t);
    e({ severity: "error", summary: "Model blocks not brought up to date", detail: n });
  }
}
const he = new Oa(V);
let us;
function Xu() {
  window.clearTimeout(us), us = window.setTimeout(() => {
    he.refresh().then(Pt);
  }, 1500);
}
function Pt() {
  for (const e of Ut()?.nodes ?? []) {
    e.type === De && he.label(e);
    for (const t of e.subgraph?.nodes ?? []) t.type === De && he.label(t);
    e.subgraph && he.labelBlock(e);
  }
  O.graph?.setDirtyCanvas?.(!0, !0);
}
function Ku() {
  for (const e of Ut()?.nodes ?? [])
    for (const t of [e, ...e.subgraph?.nodes ?? []]) {
      if (t.type !== De) continue;
      const n = t.widgets?.find((o) => o.name === "component.file")?.value;
      if (Ca(n, he.info(An(t)))) return !0;
    }
  return !1;
}
let kn = null;
const Dn = "Plenio.Sheet.ApproveContinues";
function Qu() {
  const e = O.extensionManager?.setting?.get(Dn);
  qs(e !== !1), Ds("waiting", !0, e) && (O.queuePrompt?.(0, 1)?.catch((t) => console.error("Plenio: the run could not go on", t)), O.extensionManager?.toast?.add({ severity: "info", summary: "Approved", detail: "The run goes on.", life: 5e3 }));
}
async function Ju(e) {
  if (e === zt) return;
  const t = O.graph, n = t?.extra?.plenio_api?.id, o = O.extensionManager?.toast;
  if (!t || !n) {
    o?.add({ severity: "info", summary: "Performance Preset", detail: "This workflow is not a Plenio template: the preset sets nothing here.", life: 8e3 });
    return;
  }
  try {
    const s = (await $i(V, n))[e] ?? [], i = cu(t, s, (a, c) => {
      a === "cover" && _i(t, c);
    });
    Mi(), O.graph?.setDirtyCanvas?.(!0, !0), O.extensionManager?.workflow?.activeWorkflow?.changeTracker?.checkState?.(), o?.add({ severity: "success", summary: "Performance Preset", detail: i.length ? `Set: ${i.join(", ")} (Ctrl+Z takes it back)` : "Everything was set already.", life: 6e3 });
  } catch (s) {
    console.error("Plenio: the preset could not be applied", s);
  }
}
let ds = null;
function zn(e) {
  if (e == null) return null;
  const t = String(e);
  return Ut()?.getNodeById?.(t.includes(":") ? t : Number(t)) ?? null;
}
async function Zu(e, t) {
  const n = `Your own ${e.replace("_", " ")} - any text; the list holds the style templates' values.`, o = O.extensionManager?.dialog;
  return o?.prompt ? o.prompt({ title: "Plenio · your own value", message: n, defaultValue: t }) : window.prompt(n, t);
}
const fs = new Xa(
  (e) => O.extensionManager?.toast?.add({ severity: "warn", summary: e.summary, detail: e.detail, life: 2e4 })
), ed = {
  scale: () => O.canvas?.ds?.scale ?? 1,
  toast: (e, t) => O.extensionManager?.toast?.add({ severity: "info", summary: e, detail: t, life: 12e3 })
}, Pi = () => Gn(import.meta.url, Vn), td = {
  fetcher: V,
  async draw(e, t, n, o) {
    const { notationPdf: s, renderLines: i } = await Ce(
      () => import("./notationExport-DkCMgjck.mjs").then((a) => a.c),
      Pi,
      "The sheet music is drawn and saved then."
    ), r = i(e, t, n, o);
    try {
      if (!r.lines.length) throw new Error("the score has no music to draw");
      return await s(r.lines, n, t);
    } finally {
      r.dispose();
    }
  }
};
function nd(e, t) {
  const n = zn(e), o = n?.properties?.plenio_summary;
  return n?.type === "PlenioExportRelease" && o?.markdown?.includes(`- sheet music: ${t}`) ? n : null;
}
function od(e, t) {
  const n = `- sheet music: ${e.job.file}`, o = nd(t, e.job.file);
  if ("saved" in e) {
    o && ls(o, n, `${n} - saved (${Math.max(1, Math.round(e.saved.bytes / 1024))} KB)`), O.extensionManager?.toast?.add({ severity: "success", summary: "Sheet music saved", detail: e.saved.file, life: 6e3 });
    return;
  }
  const { error: s } = e, i = s instanceof J && s.hint ? `${s.message} ${s.hint}` : String(s instanceof Error ? s.message : s);
  if (e.quiet) {
    console.info(`Plenio: ${e.job.file} was saved by another page`);
    return;
  }
  o && ls(o, n, `${n} - not saved: ${i}`, "warning"), O.extensionManager?.toast?.add({ severity: "error", summary: "Sheet music not saved", detail: `${e.job.file}: ${i}`, life: 15e3 });
}
const Hn = /* @__PURE__ */ new Map(), ps = new wl(td, (e) => {
  od(e, Hn.get(e.job.token)), Hn.delete(e.job.token);
});
hs.registerExtension({
  name: Uu,
  // ComfyUI's About page (Settings › About): the credit ACE Music v1 Flash's licence asks for - its ABC composer writes
  // a YuE2 song's score by default, its templates make songs (2.5)
  aboutPageBadges: [{ label: "Plenio · music generation powered by ACE Music", url: "https://acemusic.ai", icon: "pi pi-external-link" }],
  getCustomWidgets: () => ({ [vi]: Jl, [ki]: nu }),
  // a song's release record opens its workflow again, its documents kept (continueSong.ts)
  commands: [
    {
      id: an,
      label: "Continue a Plenio song…",
      icon: "pi pi-history",
      function: () => go(bt).catch((e) => {
        console.error("Plenio: the Continue a song dialog could not open", e), O.extensionManager?.toast?.add({
          severity: "error",
          summary: "Continue a song",
          detail: String(e instanceof Error ? e.message : e),
          life: 15e3
        });
      })
    },
    { id: Co, label: "Plenio Player", icon: "pi pi-play-circle", function: () => Mt(vt) },
    { id: Yo, label: "Plenio Setup", icon: "pi pi-box", function: () => kn?.open() },
    {
      id: en,
      label: "Bring the model blocks up to date",
      icon: "pi pi-sync",
      function: () => {
        Yu();
      }
    }
  ],
  settings: [
    {
      id: Dn,
      name: "Approve goes on with the run",
      type: "boolean",
      defaultValue: !0,
      category: ["Plenio", "Song Sheet", "Approve"],
      tooltip: "On: Approve on a Song Sheet the run stopped at queues the continuing run. Off: approve, then press Run (as before 2.0)."
    }
  ],
  menuCommands: [
    { path: ["File"], commands: [an, en] },
    { path: ["Plenio"], commands: [Yo, Co, an, en] }
  ],
  // the Plenio Player, one click away beside Run (player.ts): started as a program of its own when none runs
  actionBarButtons: [
    {
      icon: "pi pi-play-circle",
      label: "Plenio Player",
      tooltip: "Open the Plenio Player: your songs with live lyrics, sheet music and visuals (starts it if needed)",
      onClick: () => {
        Mt(vt);
      }
    }
  ],
  // a workflow saved before its blocks followed the brief's creativity: they are brought up to date before
  // the frontend configures it (blocks.ts); loading goes on as it was when that fails
  async beforeConfigureGraph(e) {
    const t = rr(e);
    t.length && console.info(`Plenio: longer LLM answers (${_n} tokens) in ${t.join(", ")}`);
    const n = Zi(e);
    n && O.extensionManager?.toast?.add({ ...n, life: 2e4 });
    try {
      const o = await Ki(e, V);
      for (const s of tr(o)) O.extensionManager?.toast?.add({ ...s, life: 2e4 });
    } catch (o) {
      console.error("Plenio: the blocks of this workflow could not be brought up to date", o);
      const s = o instanceof J && o.hint ? `${o.message} ${o.hint}` : String(o instanceof Error ? o.message : o);
      O.extensionManager?.toast?.add({
        severity: "warn",
        summary: "Plenio blocks not brought up to date - the brief's creativity may not reach their sampling",
        detail: s,
        life: 2e4
      });
    }
  },
  // the sheets' review stops depend on the linked brief's mode: known once the links are in place
  afterConfigureGraph: () => {
    Pt(), ec(), Mi();
  },
  async beforeRegisterNodeDef(e, t) {
    if (!t.name.startsWith("Plenio")) return;
    uo.has(t.name) && await wr(e, t, V, Zu), Vu(e), cc(e, ed);
    const n = ia(t.input);
    if (n.size || t.name in Yn) {
      const o = e.prototype.configure;
      e.prototype.configure = function(s) {
        const i = Ea(t, s), r = ea(i), a = o?.call(this, i);
        return sa(this, r, n), ka(t.name, this.widgets), a;
      };
    }
    if (t.name === "PlenioTranscribeLyrics" && (e.prototype.onExecuted = K(e.prototype.onExecuted, function(o) {
      for (const s of o?.plenio_asr ?? []) Ba(s);
    })), t.name === iu) {
      const o = e.prototype.onNodeCreated;
      e.prototype.onNodeCreated = function() {
        o?.call(this);
        const r = this.widgets?.find((c) => c.name === "preset");
        if (!r) return;
        const a = r.callback;
        r.callback = (c) => {
          a?.(c), Ju(String(c));
        };
      };
      const s = e.prototype, i = s.getTitle;
      s.getTitle = function() {
        const r = i?.call(this) ?? this.title ?? "", a = String(this.widgets?.find((f) => f.name === "preset")?.value ?? zt), c = O.graph, l = c?.extra?.plenio_api?.id;
        let d = !1;
        if (l && c && a !== zt) {
          const f = du(l);
          f === void 0 ? $i(V, l).catch(() => {
          }) : d = lu(c, f[a] ?? []);
        }
        return uu(r, a, d);
      };
    }
    if (t.name === "PlenioEQ") {
      const o = /* @__PURE__ */ new WeakMap(), s = e.prototype.onNodeCreated;
      e.prototype.onNodeCreated = function() {
        s?.call(this), o.set(this, ga(this, V));
      }, e.prototype.onExecuted = K(e.prototype.onExecuted, function(i) {
        o.get(this)?.showExecuted(i);
      });
    }
    if (t.name === De) {
      const o = e.prototype.onNodeCreated;
      e.prototype.onNodeCreated = function() {
        o?.call(this), he.label(this);
        const s = this.widgets?.find((i) => i.name === "component");
        s && (s.callback = K(s.callback, () => window.setTimeout(() => he.label(this), 0)));
      }, e.prototype.onExecuted = K(e.prototype.onExecuted, function() {
        Xu();
      });
    }
    if (t.name === "PlenioExportRelease" && Ha(e, vt), t.name === fi && kl(e), uo.has(t.name)) {
      Nr(e, V);
      const o = e.prototype.onNodeCreated;
      e.prototype.onNodeCreated = function() {
        o?.call(this), fs.watch(this), Bl(
          this,
          (s, i) => O.extensionManager?.toast?.add({ severity: "info", summary: s, detail: i, life: 1e4 })
        );
      };
    }
    if (t.name === "PlenioStemMixer") {
      const o = /* @__PURE__ */ new WeakMap(), s = e.prototype.onNodeCreated;
      e.prototype.onNodeCreated = function() {
        s?.call(this), o.set(this, Tu(this));
      }, e.prototype.onExecuted = K(e.prototype.onExecuted, function(i) {
        o.get(this)?.showExecuted(i);
      });
    }
    t.name === "PlenioSongSheet" && (e.prototype.onExecuted = K(e.prototype.onExecuted, function(o) {
      const s = o?.plenio_sheet, i = s?.[s.length - 1];
      i && Lo(String(this.id), i);
    }));
  },
  // R: the lists are read again - and the facts behind the labels (ComfyUI then copies the inner fields' options,
  // labels included, to the blocks' promoted fields)
  async refreshComboInNodes() {
    await he.refresh(), Pt();
  },
  setup() {
    Bu(), Kl(Qu), qs(O.extensionManager?.setting?.get(Dn) !== !1), he.refresh().then(Pt), kn = Cl({
      app: O,
      fetcher: V,
      openPlayer: (n) => {
        Mt(vt, n ?? null);
      },
      openContinue: () => {
        go(bt).catch(
          (n) => console.error("Plenio: the Continue a song dialog could not open", n)
        );
      },
      problemContext: () => ({
        workflow: O.graph?.serialize?.() ?? null,
        error: ds
      }),
      lacksFiles: Ku
    }), V.addEventListener($a, (n) => {
      const o = n.detail ?? {};
      O.extensionManager?.toast?.add({ severity: "warn", ...La(o), life: 3e4 }), o.variant && kn?.open(o.component ?? null);
    }), Ou(() => O.canvas), Jr(bt), ja(bt), V.addEventListener("plenio.sheet", (n) => {
      const o = n.detail;
      if (!o?.node_id) return;
      Lo(String(o.node_id), o);
      const s = zn(o.node_id);
      s && Ie(s, zs(o));
    }), V.addEventListener("status", (n) => {
      fs.status(n.detail?.exec_info?.queue_remaining);
    }), V.addEventListener("execution_start", () => {
      Za(Ut()?.nodes ?? []);
    }), V.addEventListener("execution_error", (n) => {
      ds = n.detail ?? null;
      const o = zn(n.detail?.node_id);
      o && String(o.type).startsWith("Plenio") && Ie(o, "error");
    }), V.addEventListener("executed", (n) => {
      const o = n.detail, s = pl(o?.output), i = o?.display_node ?? o?.node;
      for (const r of s) Hn.set(r.token, i);
      ps.take(s);
    });
    const e = () => {
      ps.recover();
    };
    let t = !1;
    V.addEventListener("reconnected", () => {
      Pi().then((n) => {
        n ? t || (t = !0, O.extensionManager?.toast?.add({ severity: "warn", summary: "Plenio was updated", detail: En })) : e();
      });
    }), document.addEventListener("visibilitychange", () => {
      document.visibilityState === "visible" && e();
    }), window.setTimeout(e, 3e3);
  }
});
export {
  Js as $,
  Id as A,
  qt as B,
  Rd as C,
  Kn as D,
  _l as E,
  Nn as F,
  Bd as G,
  Sf as H,
  Xs as I,
  Nc as J,
  tt as K,
  Lc as L,
  Cc as M,
  Bt as N,
  tf as O,
  J as P,
  Ks as Q,
  Od as R,
  gf as S,
  ne as T,
  Xd as U,
  Yc as V,
  Hd as W,
  Fd as X,
  zd as Y,
  ze as Z,
  nf as _,
  xf as a,
  Us as a$,
  qd as a0,
  Dd as a1,
  Gc as a2,
  Zd as a3,
  jd as a4,
  Wd as a5,
  zo as a6,
  Vd as a7,
  Gd as a8,
  Nd as a9,
  ai as aA,
  Gt as aB,
  pf as aC,
  hf as aD,
  vc as aE,
  ei as aF,
  Zs as aG,
  si as aH,
  oi as aI,
  ni as aJ,
  ti as aK,
  Ee as aL,
  of as aM,
  ef as aN,
  Ys as aO,
  uf as aP,
  af as aQ,
  Fo as aR,
  lf as aS,
  pd as aT,
  dd as aU,
  fd as aV,
  kc as aW,
  xc as aX,
  Ec as aY,
  yc as aZ,
  Tc as a_,
  Ud as aa,
  Yd as ab,
  Uc as ac,
  Qd as ad,
  Vc as ae,
  Rc as af,
  Bc as ag,
  Kd as ah,
  _c as ai,
  Mc as aj,
  _d as ak,
  Ed as al,
  Md as am,
  Td as an,
  Pd as ao,
  $d as ap,
  Ad as aq,
  Rt as ar,
  uc as as,
  Ae as at,
  hc as au,
  Ld as av,
  ci as aw,
  ft as ax,
  mc as ay,
  ul as az,
  wf as b,
  Sc as b0,
  Xn as b1,
  $c as b2,
  Ac as b3,
  nl as b4,
  sf as b5,
  cf as b6,
  Sd as b7,
  ad as b8,
  df as b9,
  rd as ba,
  bd as bb,
  xd as bc,
  yd as bd,
  kd as be,
  Ke as bf,
  vd as bg,
  Fi as bh,
  zr as bi,
  Dr as bj,
  rf as bk,
  cl as bl,
  ff as bm,
  cd as bn,
  Es as bo,
  Uu as bp,
  yf as c,
  mf as d,
  _f as e,
  wn as f,
  md as g,
  Mf as h,
  Ms as i,
  Kc as j,
  Jd as k,
  wd as l,
  ld as m,
  zc as n,
  ud as o,
  _s as p,
  hd as q,
  bf as r,
  vf as s,
  kf as t,
  Hc as u,
  gd as v,
  Ml as w,
  js as x,
  Cd as y,
  pc as z
};
