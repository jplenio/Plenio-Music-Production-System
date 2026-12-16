import { api as Ki } from "../../../../scripts/api.js";
import { app as Ss } from "../../../../scripts/app.js";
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
function Qi(e, t) {
  return re(e, "/plenio/sheet/resolve", t);
}
async function wd(e, t) {
  if (!/^[0-9a-f]{64}$/.test(t)) return null;
  const n = await e.fetchApi(`/plenio/asr/notes/${t}`);
  return n.ok ? (await n.json())?.note ?? null : null;
}
const _s = "Plenio.SectionTags";
async function yd(e) {
  try {
    const t = await e.fetchApi(`/settings/${_s}`);
    if (!t.ok) return [];
    const n = await t.json();
    return Array.isArray(n) ? n.filter((o) => typeof o == "string") : [];
  } catch {
    return [];
  }
}
async function bd(e, t) {
  const n = await e.fetchApi(`/settings/${_s}`, {
    method: "POST",
    headers: { "Content-Type": "application/json" },
    body: JSON.stringify(t)
  });
  if (!n.ok) throw new J(`Your section tags could not be kept (HTTP ${n.status}).`);
}
function Yn(e, t, n) {
  return t ? n?.length ? { ...e, lyrics: t, lyric_spans: n } : { ...e, lyrics: t } : e;
}
function vd(e, t, n, o) {
  return re(e, "/plenio/score/analyze", Yn({ abc: t }, n, o));
}
function xd(e, t, n, o, s) {
  return re(e, "/plenio/score/transform", Yn({ abc: t, operation: n }, o, s));
}
function kd(e, t) {
  const { lyrics: n, spans: o, ...s } = t;
  return re(e, "/plenio/score/musicxml/export", Yn(s, n, o));
}
function Sd(e, t) {
  const { lyrics: n, ...o } = t;
  return re(e, "/plenio/score/musicxml/import", n ? { ...o, lyrics: n } : o);
}
function _d(e, t) {
  return re(e, "/plenio/score/midi/export", t);
}
function Md(e, t) {
  return re(e, "/plenio/score/midi/import", t);
}
function Ed(e, t) {
  return re(e, "/plenio/lyrics/analyze", t);
}
function $d(e, t) {
  const o = `/view?${new URLSearchParams({ filename: t.filename, subfolder: t.subfolder, type: t.type }).toString()}`;
  return e.apiURL ? e.apiURL(o) : `/api${o}`;
}
function uo(e, t, n, o = 200) {
  return re(e, "/plenio/eq/response", { settings: t, sample_rate: n, points: o });
}
function Ji(e, t) {
  return re(e, "/plenio/brief/fields", t);
}
async function Zi(e) {
  const t = await e.fetchApi("/plenio/presets/eq");
  if (!t.ok) throw new J(`Request failed (${t.status})`);
  return await t.json();
}
async function Ad(e) {
  const t = await e.fetchApi("/plenio/records"), n = await t.json();
  if (!t.ok) {
    const o = n?.error ?? {};
    throw new J(o.message ?? `Request failed (${t.status})`, o.hint ?? null);
  }
  return n?.records ?? [];
}
function er(e, t) {
  return re(e, "/plenio/records/continue", t);
}
function Ms(e, t, n = !1) {
  return re(e, "/plenio/workflow/blocks", n ? { workflow: t, models: !0 } : { workflow: t });
}
function K(e, t) {
  return function(...n) {
    e?.apply(this, n), t.apply(this, n);
  };
}
const An = "Plenio · ", tr = /* @__PURE__ */ new Set([
  "YuE2GenerateABC",
  "YuE2GenerateMusic",
  "AceMusicFlashGenerateABC",
  "TextEncodeAceMusicFlash",
  "PlenioComposePrompt",
  "PlenioComposeArrangement"
]), nr = "PlenioCreativity", or = "PlenioAbcComposer";
function Es(e) {
  const t = e?.definitions?.subgraphs;
  return Array.isArray(t) ? t : [];
}
function sr(e) {
  return Es(e).some((t) => {
    if (typeof t?.name != "string" || !t.name.startsWith(An)) return !1;
    const n = t.nodes ?? [], o = new Set(n.map((i) => i?.type));
    return n.filter((i) => i?.type === or).some((i) => !i.inputs?.some((r) => r?.name === "creativity" && r.link != null)) ? !0 : !o.has(nr) && [...o].some((i) => tr.has(String(i)));
  });
}
async function ir(e, t) {
  if (!e || typeof e != "object" || !sr(e)) return null;
  const n = await Ms(t, e);
  if (n.workflow) {
    const o = e;
    for (const s of Object.keys(o)) delete o[s];
    Object.assign(o, n.workflow);
  }
  return n;
}
const Bt = (e) => e.startsWith(An) ? e.slice(An.length) : e, qt = (e) => e.map(Bt).join(", "), rr = /* @__PURE__ */ new Set(["Plenio · YuE2 Model", "Plenio · MiniMax Model", "Plenio · Cover Art"]), cn = "Plenio.ModelBlocksUpToDate";
function ar(e) {
  return Es(e).filter((t) => typeof t?.name == "string" && rr.has(t.name)).filter((t) => !(t.nodes ?? []).some((n) => n?.type === "PlenioModelChoice")).map((t) => String(t.name));
}
function cr(e) {
  const t = ar(e);
  return t.length ? {
    severity: "info",
    summary: "Model blocks of Plenio 1.x",
    detail: `${qt(t)} load the files they name, as before. Plenio › Bring the model blocks up to date gives them Model Choice - the field shows what the file is and what auto would take - and keeps your files.`
  } : null;
}
function lr(e) {
  if (!e) return [];
  const t = [];
  return e.updated.length && t.push({
    severity: "info",
    summary: "Model blocks brought up to date",
    detail: `${qt(e.updated)} choose their files with Model Choice now; each keeps the file it loaded. Set a field to auto to let Plenio choose for the computer that runs it. Save the workflow to keep it.`
  }), e.kept.length && t.push({
    severity: "warn",
    summary: "Some model blocks were kept as they were",
    detail: `${e.kept.map(([n, o]) => `${Bt(n)} (${o})`).join("; ")}. They load the files they name.`
  }), !e.updated.length && !e.kept.length && t.push({ severity: "info", summary: "Nothing to bring up to date", detail: "The model blocks are the current ones." }), t;
}
function ur(e) {
  if (!e) return [];
  const t = [];
  if (e.updated.length) {
    const o = e.linked.length ? ` The creativity of ${qt(e.linked)} now comes from the brief.` : "";
    t.push({
      severity: "info",
      summary: "Plenio blocks brought up to date",
      detail: `This workflow was saved before its blocks followed the brief's creativity: ${qt(e.updated)} are the current blocks now.${o} At creativity 50 (ACE Music: 100) they work exactly as before. Save the workflow to keep it.`
    });
  }
  const n = [
    ...e.kept.map(([o, s]) => `${Bt(o)} was kept as it was (${s}) - its sampling stays fixed`),
    ...e.unlinked.map(([o, s]) => `${Bt(o)} has its own creativity slider (${s})`)
  ];
  return n.length && t.push({
    severity: "warn",
    summary: "The brief's creativity does not reach every block",
    detail: `${n.join("; ")}. The template, opened again from the template browser, has the current blocks.`
  }), t;
}
const dr = "Plenio · ", Tn = 16384, fr = 24576, fo = [1024, 2048, 6144], pr = [8192, 12288], hr = {
  TextGenerate: [[1, fo, Tn]],
  PlenioLocalLLM: [
    [4, fo, Tn],
    [7, pr, fr]
  ]
};
function mr(e) {
  const t = e?.definitions?.subgraphs;
  if (!Array.isArray(t)) return [];
  const n = [];
  for (const o of t) {
    if (typeof o?.name != "string" || !o.name.startsWith(dr)) continue;
    let s = !1;
    for (const i of o.nodes ?? []) {
      const r = i?.widgets_values, a = hr[String(i?.type)];
      if (!(!a || !Array.isArray(r)))
        for (const [c, l, d] of a)
          typeof r[c] == "number" && l.includes(r[c]) && (r[c] = d, s = !0);
    }
    s && n.push(o.name);
  }
  return n;
}
const Dt = "✎ type your own …", $s = ["genre", "mood", "tempo", "key", "meter", "language", "voice", "theme", "lead_instrument"], gr = ["C", "G", "D", "A", "E", "B", "F#", "F", "Bb", "Eb", "Ab", "Db"].flatMap((e) => [`${e} major`]), wr = ["A", "E", "B", "F#", "C#", "G#", "D", "G", "C", "F", "Bb", "Eb"].map((e) => `${e} minor`), yr = {
  key: [...gr, ...wr],
  meter: ["4/4", "3/4", "6/8", "2/4", "12/8", "5/4", "7/8"],
  language: ["English", "German", "Spanish", "French", "Italian", "Portuguese", "Dutch", "Japanese", "Korean", "Chinese"],
  tempo: ["60 BPM", "80 BPM", "90 BPM", "100 BPM", "110 BPM", "120 BPM", "128 BPM", "140 BPM", "174 BPM"]
};
function br(e, t) {
  const n = /* @__PURE__ */ new Map();
  for (const s of [...t[e] ?? [], ...yr[e] ?? []]) {
    const i = String(s).replace(/\s+/g, " ").trim();
    i && !n.has(i.toLowerCase()) && n.set(i.toLowerCase(), i);
  }
  const o = [...n.values()].sort((s, i) => s.localeCompare(i, void 0, { sensitivity: "base" }));
  return ["", Dt, ...o];
}
function vr(e, t) {
  if (!Array.isArray(e) || e[0] !== "STRING") return e;
  const n = e[1] ?? {};
  return n.multiline ? e : ["COMBO", { ...n, options: t, default: typeof n.default == "string" ? n.default : "" }];
}
function xr(e, t) {
  const n = [], o = (s, i) => {
    if (s)
      for (const [r, a] of Object.entries(s)) {
        if ($s.includes(r)) {
          const d = vr(a, br(r, t));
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
const As = (e) => e.name.split(".").pop() ?? e.name;
function kr(e) {
  return $s.includes(As(e)) && Array.isArray(e.options?.values);
}
function po(e) {
  const t = e.options.values, n = typeof e.value == "string" ? e.value : "";
  n && n !== Dt && !t.includes(n) && t.splice(2, 0, n);
}
function Ln(e, t) {
  Ts.set(e, t);
  const n = ho.get(e) ?? /* @__PURE__ */ new WeakSet();
  ho.set(e, n);
  for (const o of e.widgets ?? []) {
    if (!kr(o) || (po(o), n.has(o))) continue;
    n.add(o);
    let s = typeof o.value == "string" && o.value !== Dt ? o.value : "";
    const i = o.callback;
    o.callback = function(r) {
      if (r !== Dt) {
        s = typeof r == "string" ? r : "", i?.call(this, r);
        return;
      }
      o.value = s, t(As(o), s).then((a) => {
        const c = a?.replace(/\s+/g, " ").trim();
        c && (o.value = c, po(o), o.callback?.(c), e.setDirtyCanvas?.(!0, !0));
      });
    };
  }
}
const ho = /* @__PURE__ */ new WeakMap(), Ts = /* @__PURE__ */ new WeakMap();
function Sr(e) {
  const t = Ts.get(e);
  t && Ln(e, t);
}
let mo = null;
const _r = 8e3;
function Mr(e) {
  const t = e.fetchApi("/plenio/brief/choices").then(async (n) => n.ok ? (await n.json()).values ?? {} : {}).catch(() => ({}));
  return mo ??= Promise.race([t, new Promise((n) => setTimeout(() => n({}), _r))]), mo;
}
async function Er(e, t, n, o) {
  const s = await Mr(n);
  if (!Object.keys(s).length) return;
  xr(t, s);
  const i = e.prototype;
  i.onNodeCreated = K(i.onNodeCreated, function() {
    Ln(this, o);
  }), i.onConfigure = K(i.onConfigure, function() {
    Ln(this, o);
  });
}
const Xt = [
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
], Ls = ["length", "vocals", "melody"], Xn = {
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
}, $r = "my own, sung as written below", Ar = "custom";
function Cs(e) {
  return typeof e == "string" && e.trim().toLowerCase() === Ar;
}
function ie(e, t) {
  const n = Xn[t];
  if (n)
    return (e.widgets ?? []).find((o) => o.name === n);
}
function Tr(e) {
  const t = {};
  for (const n of [...Xt, ...Ls, "lyrics_from"]) {
    const o = ie(e, n);
    o && (t[n] = typeof o.value == "string" ? o.value : String(o.value ?? ""));
  }
  return t;
}
function go(e) {
  return (e.comfyClass ?? e.type) === "PlenioCoverBrief" ? "cover" : "song";
}
const ve = (e) => typeof e == "string" ? e : String(e ?? "");
function Kt(e) {
  return Object.keys(e.sources).filter((t) => Xt.includes(t));
}
function Lr(e, t, n = {}) {
  const o = [];
  for (const r of Kt(t)) {
    const a = ie(e, r);
    if (!a) continue;
    const c = ve(a.value), l = t.fields[r] ?? "", d = (n[r] ?? []).includes(c);
    (!c.trim() || d) && c !== l && o.push({ field: r, value: l });
  }
  const s = ie(e, "lyrics"), i = [...n.lyrics ?? [], t.fields.lyrics ?? ""].filter(Boolean);
  return s && ve(ie(e, "lyrics_from")?.value) === $r && i.includes(ve(s.value)) && o.push({ field: "lyrics", value: "" }), o;
}
function wo(e, t) {
  const n = [];
  for (const o of Kt(t)) {
    const s = ie(e, o), i = t.fields[o] ?? "";
    s && ve(s.value) !== i && n.push({ field: o, value: i });
  }
  return n;
}
function Cr(e, t) {
  const n = { template: [], own: [] };
  for (const o of Kt(t)) {
    const s = ve(ie(e, o)?.value).trim();
    s && n[s === (t.fields[o] ?? "").trim() ? "template" : "own"].push(o);
  }
  return n;
}
function Et(e) {
  return e.choices.filter((t) => t.suggested && t.suggested !== t.current).map((t) => ({ field: t.field, value: t.suggested }));
}
function Pr(e, t, n) {
  if (!n || !t || t.template === "none") return null;
  const { template: o, own: s } = Cr(e, t), i = [
    o.length ? `From the template: ${o.join(", ")}` : "",
    s.length ? `your own: ${s.join(", ")}` : ""
  ].filter(Boolean);
  return i.length ? i.join(" · ") : "The template has no text for these fields.";
}
function Nr(e) {
  const t = e ? Et(e) : [];
  return t.length ? `The template suggests: ${t.map((n) => `${n.field} = ${n.value}`).join(", ")}` : null;
}
function Or(e) {
  return e?.notes.length ? e.notes.join("; ") : null;
}
function Ir(e) {
  const t = e?.mode;
  return t?.description ? `Creative mode ${t.name} (experimental): ${t.description}` : null;
}
function Rr(e, t) {
  for (const n of t) {
    const o = ie(e, n.field);
    o && (o.value = n.value, o.callback?.(n.value));
  }
  e.setDirtyCanvas?.(!0, !0);
}
function Ps(e) {
  const t = [];
  for (const n of Xt) {
    const o = ie(e, n);
    !o || !Cs(o.value) || (o.value = "", o.callback?.(""), t.push(n));
  }
  return t.length && e.setDirtyCanvas?.(!0, !0), t;
}
const yo = "plenio_brief_template", Br = 400, qr = 250;
function Dr(e, t) {
  let n = null, o = null;
  const s = {}, i = /* @__PURE__ */ new Set();
  let r = !1;
  const a = {}, c = (x) => {
    r = !0;
    try {
      Rr(e, x);
      for (const T of x) a[T.field] = Date.now();
    } finally {
      r = !1;
    }
  }, l = () => Object.fromEntries(Object.entries(s).filter(([x]) => !i.has(x)));
  let d = !1, f = null, m;
  const g = document.createElement("div");
  g.className = "plenio-brief-template";
  const v = document.createElement("div");
  v.className = "line";
  const S = document.createElement("div");
  S.className = "hint";
  const $ = document.createElement("div");
  $.className = "mode";
  const U = document.createElement("div");
  U.className = "actions", g.append(v, S, $, U);
  const u = (x, T, R) => {
    const N = document.createElement("button");
    return N.textContent = x, N.title = T, N.addEventListener("click", (H) => {
      H.stopPropagation(), R();
    }), U.append(N), N;
  }, k = u("Use template choices", "Set length, vocals and melody to the template’s choices", () => {
    if (!n) return;
    const x = Et(n);
    c(x);
    for (const T of x) i.delete(T.field);
    b();
  }), C = u("Refill from template", "Put the template’s value back into every text field you changed", () => {
    if (!n) return;
    const x = wo(e, n);
    if (!x.length) return;
    const T = x.map((R) => R.field).join(", ");
    if (window.confirm(`Replace your values in ${T} with the template's?`)) {
      c(x);
      for (const R of x) i.delete(R.field);
      b();
    }
  }), y = u("↻", "Ask again what the template fills", () => {
    G();
  }), b = () => {
    v.textContent = f ?? Pr(e, n, d) ?? "No template: the fields hold your values only.", v.dataset.state = f ? "error" : d && n ? "ok" : "empty";
    const x = Nr(n), T = Or(n);
    S.textContent = [x, T].filter(Boolean).join(" · "), S.style.display = S.textContent ? "" : "none", $.textContent = Ir(n) ?? "", $.style.display = $.textContent ? "" : "none", U.style.display = d && n && n.template !== "none" ? "" : "none", k.disabled = !n || !Et(n).length, C.disabled = !n || !wo(e, n).length, y.disabled = !1, e.setDirtyCanvas?.(!0, !0);
  }, _ = (x) => {
    const T = String(e.widgets?.find((N) => N.name === "template")?.value ?? "none");
    if (x.template !== (T || "none")) return;
    if (o !== null && o !== x.template) {
      const N = go(e) === "cover", H = (F) => !i.has(F) && (N || (s[F] ?? []).includes(ve(ie(e, F)?.value)));
      c(Et(x).filter((F) => H(F.field)));
    }
    const R = Lr(e, x, l()).filter((N) => !i.has(N.field) || !ve(ie(e, N.field)?.value).trim());
    R.length && c(R);
    for (const N of [...Kt(x), ...Ls]) {
      const H = ve(ie(e, N)?.value);
      H && H === (x.fields[N] ?? "") && !(s[N] ??= []).includes(H) && s[N].push(H);
    }
    o = x.template;
  }, M = /* @__PURE__ */ new WeakSet(), P = () => {
    Hr(e);
    for (const x of ["template", "arrangement", ...Object.keys(Xn)]) {
      const T = x === "template" || x === "arrangement" ? e.widgets?.find((R) => R.name === x) : ie(e, x);
      !T || M.has(T) || (M.add(T), a[x] = Date.now(), T.callback = K(T.callback, () => {
        const R = Date.now() - (a[x] ?? 0) < qr;
        !r && !R && x !== "template" && x !== "arrangement" && i.add(x), P(), G();
      }));
    }
    Sr(e);
  }, E = async () => {
    P();
    const x = String(e.widgets?.find((T) => T.name === "template")?.value ?? "none");
    try {
      const T = String(e.widgets?.find((R) => R.name === "arrangement")?.value ?? "");
      n = await Ji(t, { fields: Tr(e), template: x, kind: go(e), arrangement: T }), f = null, _(n);
    } catch (T) {
      n = null, f = `The template fields could not be read: ${T instanceof Error ? T.message : String(T)}`;
    }
    d = !0, b();
  };
  function G() {
    clearTimeout(m), m = setTimeout(() => {
      E();
    }, Br);
  }
  P();
  const B = e.addDOMWidget(yo, yo, g, {
    serialize: !1,
    getValue: () => "",
    setValue: () => {
    },
    getMinHeight: () => 64,
    getMaxHeight: () => 128
  });
  B.serialize = !1, r = !0;
  try {
    Ps(e);
  } finally {
    r = !1;
  }
  return b(), G(), {
    widget: B,
    refresh: G,
    answer: () => n,
    dispose: () => clearTimeout(m)
  };
}
const zr = {
  "vocals.lyrics_from": "lyrics",
  "vocals.lyrics": "lyrics idea or text"
};
function Hr(e) {
  for (const t of e.widgets ?? []) {
    const n = zr[t.name];
    n && t.label !== n && (t.label = n);
  }
}
const bo = /* @__PURE__ */ new Set(["PlenioSongBrief", "PlenioCoverBrief"]);
function Fr(e, t) {
  const n = /* @__PURE__ */ new WeakMap(), o = e.prototype, s = o.onNodeCreated;
  o.onNodeCreated = function() {
    s?.call(this), n.set(this, Dr(this, t));
  };
  const i = o.onConfigure;
  o.onConfigure = function(r) {
    i?.call(this, r), Ps(this), n.get(this)?.refresh();
  };
}
const vo = "plenio.record/1", Wr = 2, jr = "PLNO", ft = new TextEncoder().encode(`${jr}plenio.project/1\0`), xo = 32 * 2 ** 20;
class pe extends Error {
}
async function ln(e, t, n) {
  return new Uint8Array(await e.slice(t, t + n).arrayBuffer());
}
function un(e, t) {
  return e.length >= t.length && t.every((n, o) => e[o] === n);
}
async function Gr(e) {
  const t = e.stream().pipeThrough(new DecompressionStream("gzip")).getReader(), n = [];
  let o = 0;
  for (; ; ) {
    const { done: r, value: a } = await t.read();
    if (r) break;
    if (o += a.length, o > xo)
      throw await t.cancel(), new pe(`its Plenio project is larger than ${xo / 2 ** 20} MB`);
    n.push(a);
  }
  const s = new Uint8Array(o);
  let i = 0;
  for (const r of n)
    s.set(r, i), i += r.length;
  return new TextDecoder().decode(s);
}
async function Ns(e) {
  if (!un(await ln(e, 0, 4), new TextEncoder().encode("fLaC"))) throw new pe("it is not a FLAC file");
  let t = 4;
  for (; ; ) {
    const n = await ln(e, t, 4);
    if (n.length < 4) throw new pe("the file ends inside its metadata");
    const o = n[1] << 16 | n[2] << 8 | n[3];
    if ((n[0] & 127) === Wr && o >= 4) {
      const s = await ln(e, t + 4, Math.min(o, ft.length));
      if (un(s, ft.subarray(0, 4))) {
        if (!un(s, ft)) throw new pe("it holds a Plenio project of an unknown layout (made by a newer Plenio)");
        let i;
        try {
          i = await Gr(e.slice(t + 4 + ft.length, t + 4 + o));
        } catch (a) {
          throw a instanceof pe ? a : new pe(`its Plenio project is damaged (${a instanceof Error ? a.message : String(a)})`);
        }
        let r;
        try {
          r = JSON.parse(i);
        } catch {
          throw new pe("its Plenio project is damaged (no JSON)");
        }
        if (r?.schema !== vo)
          throw new pe(`its Plenio project is no release record (${vo})`);
        return r;
      }
    }
    if (n[0] & 128) return null;
    t += 4 + o;
  }
}
function Os(e) {
  return /\.flac$/i.test(e.name ?? "") || e.type === "audio/flac" || e.type === "audio/x-flac";
}
const Kn = "plenio.sheet_state/1", ot = ["title", "style", "lyrics", "score", "artwork_prompt", "plan"];
function Qt() {
  return { schema: Kn, docs: {} };
}
function $e(e) {
  if (e == null || typeof e == "string" && e.trim() === "")
    return Qt();
  if (typeof e != "string") return null;
  try {
    const t = JSON.parse(e);
    return t?.schema !== Kn || typeof t.docs != "object" || t.docs === null ? null : t;
  } catch {
    return null;
  }
}
function Je(e) {
  const t = {};
  for (const o of ot) {
    const s = e.docs[o];
    s && (t[o] = s);
  }
  const n = { schema: Kn, docs: t };
  return e.review?.approved_fingerprint && (n.review = { approved_fingerprint: e.review.approved_fingerprint }), JSON.stringify(n);
}
function dn(e, t) {
  return e.docs[t]?.state ?? "auto";
}
function Vr(e) {
  if (e === null) return "Song Sheet state is unreadable - open the editor to repair it.";
  const t = ot.filter((o) => dn(e, o) !== "auto").map(
    (o) => o === "lyrics" && dn(e, o) === "manual" ? "lyrics: yours (manual)" : `${o.replace("_", " ")} ${dn(e, o)}`
  ), n = e.review?.approved_fingerprint ? " · approved" : "";
  return (t.length ? t.join(" · ") : "all documents automatic") + n;
}
function Td(e) {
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
const Ld = "Creative modes are experimental: the writer’s plan can surprise - listen, change the score here, or run again with another arrangement seed; arrangement off keeps the music model’s own plan.";
function Cd(e) {
  const t = /* @__PURE__ */ new Map();
  for (const n of e) t.set(n, (t.get(n) ?? 0) + 1);
  return [...t].map(([n, o]) => o > 1 ? `${n} (${o} times)` : n);
}
function Pd(e) {
  const t = e.kind === "cover" ? "song flow closeness" : "genre closeness";
  return `${e.mode} (${t} ${e.closeness})`;
}
function ko(e) {
  const t = Math.max(0, e), n = Math.floor(t / 60), o = Math.round(t - n * 60);
  return `${n}:${String(o).padStart(2, "0")}`;
}
function Nd(e) {
  return e?.bars?.length ? (e.sections ?? []).map(([t, n, o]) => {
    const s = e.bars[Math.max(0, n - 1)], i = e.bars[Math.min(e.bars.length - 1, n - 1 + o - 1)];
    return { label: t, bars: o, start: ko(s?.[0] ?? 0), end: ko(i?.[1] ?? e.duration_s) };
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
function Ur(e, t, n) {
  const o = e.docs[n];
  return o ? o.text : t?.docs[n]?.upstream ?? "";
}
function Od(e, t, n) {
  return n.map((o) => ({ kind: o, text: Ur(e, t, o), intent: "keep" }));
}
function Is(e, t, n) {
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
  const s = { ...Qt(), docs: o };
  return e.review?.approved_fingerprint && (s.review = { approved_fingerprint: e.review.approved_fingerprint }), s;
}
function Yr(e, t) {
  return t ? { ...e, review: { approved_fingerprint: t } } : { ...e, review: void 0 };
}
function Rs(e, t) {
  return ot.filter((n) => e.includes(n) || t.docs[n]?.state === "manual");
}
function Xr(e) {
  const t = {};
  for (const n of e?.owned ?? []) t[n] = e?.docs[n]?.upstream ?? null;
  return t;
}
const Kr = "PlenioSongSheet";
function Bs(e) {
  return e.nodes ?? e._nodes ?? [];
}
function Qr(e, t) {
  return e.getNodeById?.(t) ?? e.getNodeById?.(Number(t)) ?? Bs(e).find((o) => String(o.id) === t) ?? null;
}
function fn(e, t) {
  let n = e, o = null;
  for (const s of t.split(":")) {
    if (!n || (o = Qr(n, s), !o)) return null;
    n = o.subgraph;
  }
  return o;
}
function Jr(e, t) {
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
function Zr(e, t) {
  const n = { values: 0, missing: [], sheets: 0, activated: 0 };
  for (const o of t.activate) {
    const s = fn(e, o);
    s && s.mode !== 0 && (s.mode = 0, n.activated++);
  }
  for (const [o, s] of Object.entries(t.values)) {
    const i = fn(e, o);
    if (!i) {
      n.missing.push(...Object.keys(s).map((a) => `${o}: ${a}`));
      continue;
    }
    const r = Jr(i, s);
    n.values += Object.keys(s).length - r.length, n.missing.push(...r.map((a) => `${i.type}: ${a}`));
  }
  for (const [o, s] of Object.entries(t.sheets)) {
    const i = fn(e, o)?.widgets?.find((r) => r.name === "sheet_state");
    i && (i.value = s, i.callback?.(s), n.sheets++);
  }
  return n;
}
function ea(e, t) {
  let n = 0;
  for (const o of Bs(e)) {
    if (o.type !== Kr) continue;
    const s = o.widgets?.find((f) => f.name === "sheet_state");
    if (!s) continue;
    const i = $e(s.value) ?? { schema: "plenio.sheet_state/1", docs: {} }, r = (o.inputs ?? []).filter((f) => f.link != null).map((f) => f.name), a = Rs(r, i), c = (a.length ? a : [...ot]).filter((f) => !!t[f]);
    if (!c.length) continue;
    const l = { ...i.docs };
    for (const f of c) l[f] = { state: "manual", text: t[f] };
    const d = Je({ ...i, docs: l, review: void 0 });
    s.value = d, s.callback?.(d), n++;
  }
  return n;
}
function ta(e, t) {
  return (e.split(/[\\/]/).pop() ?? "").replace(/\.plenio\.json$/i, "").replace(/\.(json|flac)$/i, "") || t || "Plenio song";
}
function pn(e, t) {
  const n = [e.plenio && `Plenio ${e.plenio}`, e.created.slice(0, 10)].filter(Boolean).join(", "), o = t?.sheets ? " Its title, style, lyrics and score are kept in the Song Sheets (manual): a new take seed gives new takes of the same song, the editor changes the score, Back to auto lets the workflow write a document again." : "";
  if (e.from === "record") return `"${e.title}" opened in the workflow it was made with (${n}).${o}`;
  if (e.from === "template") {
    const s = e.unplaced.length ? ` ${e.unplaced.length} node(s) of the song have no place in today's template: ${e.unplaced.join(", ")}.` : "";
    return `"${e.title}" (${n}) opened in today's template "${e.template}" with the song's settings.${o}${s}`;
  }
  return `The workflow "${e.title}" was made with cannot be rebuilt (a workflow of your own, from before records kept it).`;
}
const Cn = "Plenio was updated while this page was open: reload the page (F5).";
function na(e) {
  const t = /\/chunks\/(main-[^/?#]+\.mjs)(?:[?#].*)?$/.exec(e);
  return t ? t[1] : null;
}
function oa(e) {
  return /chunks\/(main-[^"'?#\s]+\.mjs)/.exec(e)?.[1] ?? null;
}
async function Qn(e, t) {
  const n = na(e);
  if (!n) return !1;
  try {
    const o = await t(new URL("../plenio.js", e).href), s = o ? oa(o) : null;
    return s !== null && s !== n;
  } catch {
    return !1;
  }
}
async function Jn(e) {
  const t = await fetch(e, { cache: "no-store" });
  return t.ok ? await t.text() : null;
}
async function Pe(e, t, n = "") {
  try {
    return await e();
  } catch (o) {
    throw await t() ? new Error(n ? `${Cn} ${n}` : Cn) : o;
  }
}
const hn = "Plenio.ContinueSong", sa = "plenio.record/1";
function Pn(e, t, n, o, s = 2e4) {
  e.app.extensionManager?.toast?.add({ severity: t, summary: n, detail: o, life: s });
}
async function zt(e, t) {
  const n = await er(e.fetcher, t);
  if (n.workflow) {
    if (!e.app.loadGraphData) throw new Error("This ComfyUI frontend cannot load a workflow for Plenio.");
    await e.app.loadGraphData(n.workflow, !0, !0, ta("path" in t ? t.path : t.name, n.title));
    const i = e.app.graph;
    if (!i) throw new Error("The workflow did not load.");
    const r = Zr(i, n);
    i.setDirtyCanvas?.(!0, !0), r.missing.length && console.warn("Plenio: settings of the song without a field in this workflow", r.missing), Pn(e, "success", "Song opened", pn(n, r));
    return;
  }
  const o = e.app.graph, s = o ? ea(o, n.documents) : 0;
  if (!s)
    throw new J(
      pn(n, null),
      "Open a workflow with a Song Sheet (a Plenio template) and continue again: the song's texts and score then go into its Song Sheets."
    );
  Pn(e, "success", "Song texts taken", `${pn(n, null)} Its texts and score went into this workflow's Song Sheets (${s}, manual).`);
}
async function ia(e) {
  if (Os(e)) return Ns(e);
  if (!/\.json$/i.test(e.name ?? "")) return null;
  try {
    const t = JSON.parse(await e.text());
    return t?.schema === sa ? t : null;
  } catch {
    return null;
  }
}
function So(e) {
  const t = [...e.dataTransfer?.files ?? []];
  return t.length === 1 && /\.plenio\.json$/i.test(t[0].name) ? t[0] : null;
}
function ra(e, t) {
  const n = [...e.dataTransfer?.files ?? []];
  if (n.length !== 1 || !Os(n[0]) || e.shiftKey) return null;
  const o = t.canvas, s = t.graph;
  if (!o?.canvas || e.target !== o.canvas || !o.convertEventToCanvasOffset || !s?.getNodeOnPos) return null;
  const [i, r] = o.convertEventToCanvasOffset(e);
  return s.getNodeOnPos(i, r) ? null : n[0];
}
function aa(e, t = window) {
  const n = (o) => {
    const s = So(o) ? null : ra(o, e.app), i = s ?? So(o);
    i && (o.preventDefault(), o.stopImmediatePropagation(), (async () => {
      if (s) {
        const a = await Ns(s);
        if (a) return zt(e, { record: a, name: s.name });
        if (!e.app.handleFile) throw new J(`${s.name} carries no Plenio project.`, "Drop it with Shift held to give it to ComfyUI.");
        return e.app.handleFile(s);
      }
      const r = await ia(i);
      if (!r) throw new J(`${i.name} is no Plenio release record.`, "Drop the <name>.plenio.json that Export Release wrote next to the song.");
      await zt(e, { record: r, name: i.name });
    })().catch((r) => {
      const a = r instanceof pe ? `${i.name}: ${r.message}.` : r instanceof J && r.hint ? `${r.message} ${r.hint}` : String(r instanceof Error ? r.message : r);
      Pn(e, "error", "Song not opened", a, 3e4);
    }));
  };
  return t.addEventListener("drop", n, !0), () => t.removeEventListener("drop", n, !0);
}
async function _o(e) {
  const t = () => Qn(import.meta.url, Jn), { openContinueDialog: n } = await Pe(() => import("./openContinue-D-jqQ5Nm.mjs"), t);
  n(e.fetcher, (o) => zt(e, o));
}
const ca = "COMFY_DYNAMICCOMBO_V3";
function la(e) {
  const t = e?.widgets_values_named;
  return t && typeof t == "object" && !Array.isArray(t) ? { ...t } : Array.isArray(e?.widgets_values) ? [...e.widgets_values] : void 0;
}
function ua(e) {
  return (e.widgets ?? []).filter((t) => t.serialize !== !1);
}
function da(e, t) {
  const n = ua(e);
  return Array.isArray(t) ? n.length === t.length && n.every((o, s) => o.value === t[s]) : n.every((o) => !(o.name in t) || o.value === t[o.name]);
}
function fa(e, t) {
  return (e.options?.values ?? []).includes(t);
}
function pa(e, t, n) {
  if (!t || !e.widgets || da(e, t)) return !1;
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
    if (n.has(i.name) && !fa(i, r)) return !0;
    i.value !== r && (i.value = r);
  }
  return !0;
}
function ha(e) {
  const t = /* @__PURE__ */ new Set();
  for (const n of Object.values(e ?? {}))
    for (const [o, s] of Object.entries(n ?? {}))
      Array.isArray(s) && s[0] === ca && t.add(o);
  return t;
}
const qs = "plenio.eq/1", $t = 8, xe = 20, ma = 2e4, De = 12, Ds = 15, Oe = ["peak", "low_shelf", "high_shelf"], zs = ["peak", "notch", "highpass", "lowpass"], Mo = [0.2, 10], Eo = [0.25, 1];
function Ce() {
  return { schema: qs, preamp_db: 0, bands: [] };
}
function ga(e) {
  if (typeof e != "string" || !e.trim()) return Ce();
  try {
    const t = JSON.parse(e);
    return typeof t != "object" || t === null || !Array.isArray(t.bands) ? null : {
      schema: qs,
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
function Hs(e) {
  return e.db ?? Ds;
}
const $o = [6, 12, 18], wa = { 6: 8, 12: 14, 18: 20 };
function ya(e, t) {
  return { ...e, db: wa[t] ?? Ds };
}
function Me(e, t) {
  return Math.log(ee(t, xe, e.maxHz) / xe) / Math.log(e.maxHz / xe) * e.width;
}
function Ao(e, t) {
  return xe * (e.maxHz / xe) ** ee(t / e.width, 0, 1);
}
function ye(e, t) {
  const n = Hs(e);
  return (1 - (ee(t, -n, n) + n) / (2 * n)) * e.height;
}
function To(e, t) {
  const n = Hs(e);
  return (1 - ee(t / e.height, 0, 1)) * 2 * n - n;
}
function Lo(e, t, n) {
  return n ? e + (t - e) * 0.2 : t;
}
function Co(e, t, n) {
  return t.map((o, s) => `${s ? "L" : "M"}${Me(e, o).toFixed(1)},${ye(e, n[s] ?? 0).toFixed(1)}`).join(" ");
}
function Zn(e) {
  return Math.min(ma, 0.45 * e);
}
function ba(e) {
  const t = new Set(e.bands.map((o) => o.id));
  let n = e.bands.length + 1;
  for (; t.has(`band-${n}`); ) n++;
  return `band-${n}`;
}
function va(e, t, n = 0, o = 48e3) {
  if (e.bands.length >= $t) return null;
  const s = {
    id: ba(e),
    enabled: !0,
    type: "peak",
    frequency_hz: oe(ee(t, xe, Zn(o)), 1),
    gain_db: oe(ee(n, -De, De), 1),
    q: 1,
    slope: 1
  };
  return { ...e, bands: [...e.bands, s] };
}
function Ge(e, t, n, o, s = 48e3) {
  return {
    ...e,
    bands: e.bands.map(
      (i) => i.id !== t ? i : {
        ...i,
        frequency_hz: oe(ee(n, xe, Zn(s)), 1),
        gain_db: Oe.includes(i.type) ? oe(ee(o, -De, De), 1) : i.gain_db
      }
    )
  };
}
function mn(e, t, n) {
  return {
    ...e,
    bands: e.bands.map((o) => o.id === t ? { ...o, q: oe(ee(o.q * n, 0.2, 10), 3) } : o)
  };
}
function gn(e, t) {
  return { ...e, bands: e.bands.filter((n) => n.id !== t) };
}
function Ve(e) {
  const t = e.frequency_hz >= 1e3 ? `${oe(e.frequency_hz / 1e3, 2)} kHz` : `${Math.round(e.frequency_hz)} Hz`, n = Oe.includes(e.type) ? ` ${e.gain_db > 0 ? "+" : ""}${oe(e.gain_db, 1)} dB` : "";
  return `${e.type.replace("_", " ")} ${t}${n}, Q ${oe(e.q, 2)}`;
}
function xa(e, t) {
  const n = Fs[e.type] ?? e.type, o = e.frequency_hz >= 1e3 ? `${(e.frequency_hz / 1e3).toFixed(2)} kHz` : `${Math.round(e.frequency_hz)} Hz`, s = Oe.includes(e.type) ? ` ${e.gain_db > 0 ? "+" : ""}${e.gain_db.toFixed(1)} dB` : "", i = zs.includes(e.type) ? ` Q ${oe(e.q, 2)}` : "";
  return `● ${t + 1} ${n} ${o}${s}${i}${e.enabled ? "" : " (off)"}`;
}
const Fs = {
  peak: "Bell",
  low_shelf: "Low shelf",
  high_shelf: "High shelf",
  highpass: "Low cut",
  lowpass: "High cut",
  notch: "Notch"
};
function wn(e, { kilo: t = !1 } = {}) {
  let n = e.trim().replace(",", ".").replace(/\s*(hz|db)$/i, ""), o = 1;
  if (t && /k$/i.test(n) && (o = 1e3, n = n.slice(0, -1).trim()), !/^[+-]?(\d+\.?\d*|\.\d+)(e[+-]?\d+)?$/i.test(n)) return null;
  const s = Number(n) * o;
  return Number.isFinite(s) ? s : null;
}
function pt(e, t) {
  const n = Number(e);
  return Number.isFinite(n) ? n : t;
}
function At(e, t, n, o = 48e3) {
  return {
    ...e,
    bands: e.bands.map((s) => {
      if (s.id !== t) return s;
      const i = { ...s, ...n };
      return {
        ...i,
        frequency_hz: oe(ee(pt(i.frequency_hz, s.frequency_hz), xe, Zn(o)), 1),
        gain_db: oe(ee(pt(i.gain_db, s.gain_db), -De, De), 1),
        q: oe(ee(pt(i.q, s.q), Mo[0], Mo[1]), 3),
        slope: oe(ee(pt(i.slope, s.slope), Eo[0], Eo[1]), 2),
        enabled: i.enabled !== !1
      };
    })
  };
}
function Po(e, t) {
  return At(e, t, { gain_db: 0 });
}
function No(e, t, n, { heightFraction: o = 0.7 } = {}) {
  if (!t.length || t.length !== n.length) return "";
  const s = n.filter((f) => Number.isFinite(f));
  if (!s.length) return "";
  const i = Math.max(...s), r = Math.min(...s), a = Math.max(i - r, 1e-6), c = e.height - 4, l = c - Math.max(12, e.height * ee(o, 0.1, 0.95));
  return `M${t.map((f, m) => {
    const g = n[m], v = Number.isFinite(g) ? (g - r) / a : 0;
    return `${Me(e, f).toFixed(1)},${(c - v * (c - l)).toFixed(1)}`;
  }).join(" L")} L${e.width.toFixed(1)},${c.toFixed(1)} L0,${c.toFixed(1)} Z`;
}
class ka {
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
const Sa = "http://www.w3.org/2000/svg", Oo = "plenio_eq_panel", Ue = "mode.bands", me = { capture: !0 }, ae = { width: 560, height: 260 }, ht = ["#4aa3ff", "#f0a35e", "#6fbf73", "#d873c8", "#e0c65a", "#5ac8c8", "#b28df0", "#e08a8a"];
let yn = null;
function fe(e, t) {
  const n = document.createElementNS(Sa, e);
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
function _a(e, t) {
  return e.bands.length === t.bands.length && e.bands.every((n, o) => {
    const s = t.bands[o];
    return s !== void 0 && n.type === s.type && n.enabled === s.enabled && Math.abs(n.frequency_hz - s.frequency_hz) < 0.5 && Math.abs(n.gain_db - s.gain_db) < 0.05 && Math.abs(n.q - s.q) < 0.01;
  });
}
function Ma(e, t) {
  const n = Q("div", "plenio-eq"), o = Q("div", "plenio-eq-tools"), s = Q("select");
  s.setAttribute("aria-label", "EQ preset"), s.title = "EQ preset: sets every band at once (the list comes from resources/presets/eq.json)";
  const i = Q("select");
  i.setAttribute("aria-label", "Gain range"), i.title = "Gain range: the dB axis of the curve and how far a drag may go";
  for (const p of $o) i.append(new Option(`±${p} dB`, String(p)));
  const r = _e("", "↶", "Undo the last band change"), a = _e("", "↷", "Redo the last band change"), c = _e("", "reset", "Remove every band"), l = _e("", "compare", "Show the curve without the EQ (bypass)"), d = _e("", "bands as text", "Show or hide the plenio.eq/1 JSON widget"), f = Q("span", "plenio-eq-info");
  f.setAttribute("aria-live", "polite"), f.title = "What the panel is showing right now (the selected band, a note, or a hint)", o.append(s, i, r, a, c, l, d, f);
  const m = Q("div", "plenio-eq-mode"), g = fe("svg", {
    viewBox: `0 0 ${ae.width} ${ae.height}`,
    class: "plenio-eq-plot",
    role: "img",
    preserveAspectRatio: "none"
  });
  g.setAttribute("aria-label", "EQ response curve"), g.setAttribute("tabindex", "0"), g.setAttribute("title", "Drag a handle to move a band (Shift = fine), wheel = Q, double-click = new band, Delete = remove");
  const v = Q("div", "plenio-eq-strip"), S = Q("div", "plenio-eq-editor"), $ = Q("div", "plenio-eq-fields");
  S.append($), n.append(o, m, g, v, S);
  const U = e.addDOMWidget(Oo, Oo, n, {
    serialize: !1,
    getValue: () => "",
    setValue: () => {
    },
    getMinHeight: () => 420,
    getMaxHeight: () => 620
  });
  U.serialize = !1;
  let u = { sampleRate: 48e3, frequencies: [], response: [], settings: Ce(), readonly: !0, note: "" }, k = null, C = null, y = !1, b = 12, _ = null, M = [], P = 0, E, G, B = null, x = !1;
  const T = /* @__PURE__ */ new Map();
  let R = null;
  const N = new ka(Ce()), H = () => le(e, Ue), F = () => b, D = () => ya({ ...ae, maxHz: Math.min(2e4, u.sampleRate / 2) }, F());
  function z(p, { record: w = !0 } = {}) {
    const h = H();
    if (!h) return;
    const A = Ne(p);
    h.value = A, h.callback?.(A), w && N.push(p), u = { ...u, settings: p }, Z(), X(0);
  }
  async function X(p = 120) {
    clearTimeout(E), E = setTimeout(async () => {
      const w = String(le(e, "mode")?.value ?? "flat");
      if (w !== "manual") {
        w === "flat" ? u = {
          ...u,
          settings: Ce(),
          response: u.frequencies.map(() => 0),
          readonly: !0,
          note: "flat: no change"
        } : k !== w ? u = {
          ...u,
          settings: Ce(),
          response: u.frequencies.map(() => 0),
          readonly: !0,
          note: `${w}: the bands are fitted to your audio when the workflow runs - run once to see the proposal here`
        } : u = { ...u, readonly: !0 }, Z();
        return;
      }
      const h = ga(H()?.value);
      if (!h) {
        u = { ...u, readonly: !0, note: "the bands are not valid JSON" }, Z();
        return;
      }
      Ne(h) !== Ne(N.current) && N.reset(h);
      const A = ++P;
      try {
        const I = await uo(t, h, u.sampleRate);
        if (A !== P) return;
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
  const at = (p) => ({
    ...p.settings,
    bands: p.settings.bands.slice(0, $t)
  });
  function We() {
    if (!_) return "";
    const p = M.find((w) => w.name === _);
    return p && _a(at(p), u.settings) ? _ : "";
  }
  function Z() {
    g.replaceChildren(), T.clear(), R = null;
    const p = D();
    for (const h of [-p.db, -p.db / 2, 0, p.db / 2, p.db])
      g.append(
        fe("line", { x1: 0, x2: p.width, y1: ye(p, h), y2: ye(p, h), class: h ? "grid" : "grid zero" })
      );
    for (const h of [100, 1e3, 1e4])
      g.append(fe("line", { x1: Me(p, h), x2: Me(p, h), y1: 0, y2: p.height, class: "grid" }));
    u.beforeDb?.length === u.frequencies.length && g.append(fe("path", { d: No(p, u.frequencies, u.beforeDb), class: "spectrum before" })), u.afterDb?.length === u.frequencies.length && g.append(fe("path", { d: No(p, u.frequencies, u.afterDb), class: "spectrum after" })), y ? g.append(fe("line", { x1: 0, x2: p.width, y1: ye(p, 0), y2: ye(p, 0), class: "curve flat" })) : u.frequencies.length && (R = fe("path", { d: Co(p, u.frequencies, u.response), class: "curve" }), g.append(R)), !u.readonly && !y && u.settings.bands.forEach((h, A) => {
      const I = ht[A % ht.length], W = Oe.includes(h.type) ? h.gain_db : 0, L = fe("circle", {
        cx: Me(p, h.frequency_hz),
        cy: ye(p, W),
        r: h.id === C ? 9 : 7,
        class: h.id === C ? "handle selected" : "handle",
        style: `stroke: ${I}`,
        tabindex: 0,
        "data-band": h.id
      });
      L.setAttribute("aria-label", `Band ${A + 1}: ${Ve(h)}`), h.enabled || L.classList.add("disabled"), L.append(fe("title", {})), L.lastChild.textContent = `Band ${A + 1}: ${Ve(h)}`, L.addEventListener("pointerdown", (Y) => Hi(Y, h.id)), L.addEventListener("dblclick", (Y) => {
        Y.stopPropagation(), z(Po(u.settings, h.id));
      }), L.addEventListener("focus", () => nn(h.id)), L.addEventListener("keydown", (Y) => ro(Y, h.id)), L.addEventListener("wheel", (Y) => {
        Y.preventDefault();
        const Se = Y.deltaY < 0 ? 1.15 : 1 / 1.15;
        z(mn(u.settings, h.id, Se));
      }), L.addEventListener("contextmenu", (Y) => {
        Y.preventDefault(), z(gn(u.settings, h.id));
      }), g.append(L), T.set(h.id, L);
    }), ct(), Te(), tn();
    const w = u.settings.bands.find((h) => h.id === C);
    f.textContent = u.note || (y ? "compare: the curve is off (the node still applies it)" : w ? Ve(w) : u.readonly ? `${u.settings.bands.length} band(s)` : `drag a handle, Shift = fine, wheel = Q, double-click = add · ${u.settings.bands.length}/${$t}`), s.disabled = u.readonly, r.disabled = !N.canUndo, a.disabled = !N.canRedo, c.disabled = u.readonly || !u.settings.bands.length, x && (x = !1, C && T.get(C)?.focus({ preventScroll: !0 })), i.value = String(b), s.value = We(), l.classList.toggle("active", y), d.hidden = !le(e, Ue), d.classList.toggle("active", on()), e.setDirtyCanvas?.(!0, !0);
  }
  function ct() {
    if (v.replaceChildren(), u.readonly && !u.settings.bands.length) {
      v.append(Q("span", "plenio-eq-hint", u.note || "no bands"));
      return;
    }
    u.settings.bands.forEach((p, w) => {
      const h = Q("button", "plenio-eq-chip", xa(p, w));
      h.style.borderLeftColor = ht[w % ht.length], h.classList.toggle("selected", p.id === C), h.classList.toggle("disabled", !p.enabled), h.setAttribute("aria-label", `Edit band ${w + 1}`), h.title = `Band ${w + 1}: ${Ve(p)} - click to open its fields`, h.addEventListener("click", (A) => {
        A.stopPropagation(), C = C === p.id ? null : p.id, Z();
      }), v.append(h);
    });
  }
  function Te() {
    $.replaceChildren();
    const p = u.settings.bands.find((L) => L.id === C);
    if (!p || u.readonly) {
      S.style.display = "none";
      return;
    }
    S.style.display = "";
    const w = Q("span", "name", `Band ${u.settings.bands.indexOf(p) + 1}`);
    w.title = "The selected band";
    const h = Q("select");
    h.setAttribute("aria-label", "Band type"), h.title = "Band type: bell and shelves change the gain, the cuts and the notch do not";
    for (const [L, Y] of Object.entries(Fs)) h.append(new Option(Y, L));
    h.value = p.type, h.addEventListener("change", () => z(At(u.settings, p.id, { type: h.value })));
    const A = Q("input");
    A.type = "checkbox", A.checked = p.enabled, A.setAttribute("aria-label", "Band enabled"), A.title = "Band enabled: off keeps the band in the list but out of the response", A.addEventListener("change", () => z(At(u.settings, p.id, { enabled: A.checked })));
    const I = [
      [
        "Hz",
        `${p.frequency_hz}`,
        70,
        (L) => rn(p.id, "frequency_hz", wn(L, { kilo: !0 }))
      ],
      ["dB", `${p.gain_db}`, 60, (L) => rn(p.id, "gain_db", wn(L))],
      ["Q", `${p.q}`, 60, (L) => rn(p.id, "q", wn(L))]
    ];
    $.append(w, h, A);
    for (const [L, Y, Se, lt] of I) {
      const te = Q("input", "number");
      te.value = Y, te.style.width = `${Se}px`, te.setAttribute("aria-label", `Band ${L}`), te.title = L === "Hz" ? "Frequency of the band in Hz (the centre of a bell, the corner of a shelf)" : L === "dB" ? "Gain in dB (bell and shelves; the cuts and the notch have none)" : "Q: how narrow the band is - higher Q, smaller range";
      const ut = () => {
        lt(te.value) || (te.value = Y);
      };
      te.addEventListener("keydown", (de) => {
        de.key === "Enter" && ut();
      }), te.addEventListener("blur", ut), (L === "dB" && !Oe.includes(p.type) || L === "Q" && !zs.includes(p.type)) && (te.disabled = !0), $.append(te);
    }
    const W = _e("", "remove", "Remove this band");
    W.addEventListener("click", (L) => {
      L.stopPropagation(), C = null, z(gn(u.settings, p.id));
    }), $.append(W);
  }
  function tn() {
    m.replaceChildren();
    const p = String(le(e, "mode")?.value ?? "flat");
    if (p === "manual" || p === "flat") {
      m.style.display = "none";
      return;
    }
    m.style.display = "", m.append(
      Q(
        "span",
        "plenio-eq-hint",
        k === p ? `applied proposal (${u.settings.bands.length} band(s), ${p})` : `${p}: no proposal yet - it is computed on the next run`
      )
    );
    const w = _e("", "Edit these bands", "Copy the proposal into manual bands and edit it");
    w.disabled = !u.settings.bands.length, w.addEventListener("click", (h) => {
      h.stopPropagation();
      const A = le(e, "mode");
      if (!A) return;
      A.value = "manual", A.callback?.("manual");
      const I = H();
      if (I) {
        const W = Ne(u.settings);
        I.value = W, I.callback?.(W);
      }
      N.reset(u.settings), an(), X(0);
    }), m.append(w);
  }
  function nn(p) {
    C = p, x = !0, Z();
  }
  function he(p) {
    C = p, je();
  }
  function je() {
    const p = D();
    u.settings.bands.forEach((h) => {
      const A = T.get(h.id);
      if (!A) return;
      const I = Oe.includes(h.type) ? h.gain_db : 0;
      A.setAttribute("cx", String(Me(p, h.frequency_hz))), A.setAttribute("cy", String(ye(p, I))), A.classList.toggle("selected", h.id === C), A.setAttribute("r", h.id === C ? "9" : "7");
    }), R && u.frequencies.length && R.setAttribute("d", Co(p, u.frequencies, u.response));
    const w = u.settings.bands.find((h) => h.id === C);
    w && (f.textContent = Ve(w));
  }
  function zi() {
    clearTimeout(G), G = setTimeout(async () => {
      const p = u.settings, w = ++P;
      try {
        const h = await uo(t, p, u.sampleRate);
        if (w !== P) return;
        u = { ...u, frequencies: h.frequency_hz, response: h.response_db }, je();
      } catch {
      }
    }, 60);
  }
  function on() {
    const p = le(e, Ue);
    return !!p && !p?.plenioHidden;
  }
  function sn(p) {
    const w = le(e, Ue);
    w && (w.plenioHidden = !p, p ? delete w.computeSize : w.computeSize = () => [0, -4], e.setDirtyCanvas?.(!0, !0));
  }
  function rn(p, w, h) {
    if (h === null) return !1;
    const A = u.settings.bands.find((I) => I.id === p);
    return A && A[w] === h || z(At(u.settings, p, { [w]: h })), !0;
  }
  function Hi(p, w) {
    p.preventDefault(), p.stopPropagation(), C !== w && he(w);
    const h = u.settings.bands.find((se) => se.id === w);
    if (!h) return;
    B = { hz: h.frequency_hz, db: h.gain_db };
    let A = !1, I = !1;
    const W = p.currentTarget;
    try {
      W?.setPointerCapture?.(p.pointerId);
    } catch {
    }
    const L = g.getBoundingClientRect(), Y = L.width ? L.left : 0, Se = L.height ? L.top : 0, lt = L.width || ae.width, te = L.height || ae.height, ut = (se, dt) => se >= Y - 1 && se <= Y + lt + 1 && dt >= Se - 1 && dt <= Se + te + 1;
    function de() {
      if (!I) {
        I = !0;
        try {
          W?.releasePointerCapture?.(p.pointerId);
        } catch {
        }
        window.removeEventListener("pointermove", lo, me), window.removeEventListener("pointerup", de, me), window.removeEventListener("pointercancel", de, me), window.removeEventListener("blur", de, me), B = null, A && z(u.settings);
      }
    }
    const lo = (se) => {
      if (I || !B) return;
      if (se.buttons === 0) {
        de();
        return;
      }
      if (!ut(se.clientX, se.clientY)) return;
      const dt = ae.width / lt, Wi = ae.height / te, ji = (se.clientX - Y) * dt, Gi = (se.clientY - Se) * Wi, Vi = Me(D(), B.hz), Ui = ye(D(), B.db), Yi = Ao(D(), Lo(Vi, ji, se.shiftKey)), Xi = To(D(), Lo(Ui, Gi, se.shiftKey));
      u = { ...u, settings: Ge(u.settings, w, Yi, Xi, u.sampleRate) }, A = !0, je(), zi();
    };
    window.addEventListener("pointermove", lo, me), window.addEventListener("pointerup", de, me), window.addEventListener("pointercancel", de, me), window.addEventListener("blur", de, me);
  }
  function ro(p, w) {
    const h = u.settings.bands.find((L) => L.id === w);
    if (!h) return;
    const A = p.shiftKey ? 0.1 : 0.5, I = p.shiftKey ? 1.01 : 1.06;
    let W = null;
    p.key === "ArrowUp" ? W = Ge(u.settings, w, h.frequency_hz, h.gain_db + A, u.sampleRate) : p.key === "ArrowDown" ? W = Ge(u.settings, w, h.frequency_hz, h.gain_db - A, u.sampleRate) : p.key === "ArrowRight" ? W = Ge(u.settings, w, h.frequency_hz * I, h.gain_db, u.sampleRate) : p.key === "ArrowLeft" ? W = Ge(u.settings, w, h.frequency_hz / I, h.gain_db, u.sampleRate) : p.key === "+" ? W = mn(u.settings, w, 1.15) : p.key === "-" ? W = mn(u.settings, w, 1 / 1.15) : p.key === "0" ? W = Po(u.settings, w) : (p.key === "Delete" || p.key === "Backspace") && (W = gn(u.settings, w)), W && (p.preventDefault(), z(W));
  }
  g.addEventListener("keydown", (p) => {
    C && p.target === g && ro(p, C);
  }), g.addEventListener("dblclick", (p) => {
    if (u.readonly || y) return;
    const w = g.getBoundingClientRect(), h = ae.width / (w.width || ae.width), A = ae.height / (w.height || ae.height), I = (p.clientX - w.left) * h, W = (p.clientY - w.top) * A, L = va(u.settings, Ao(D(), I), To(D(), W), u.sampleRate);
    L ? (C = L.bands[L.bands.length - 1].id, z(L)) : (u = { ...u, note: `the EQ has at most ${$t} bands` }, Z());
  }), s.append(new Option("preset…", "")), yn ??= Zi(t).then((p) => p.manual).catch(() => []), yn.then((p) => {
    M = p;
    for (const w of p) s.append(new Option(w.name, w.name));
    s.value = We();
  }), s.addEventListener("change", async () => {
    const p = (await yn)?.find((w) => w.name === s.value);
    p && (_ = p.name, z(at(p)));
  }), i.addEventListener("change", () => {
    const p = Number(i.value);
    b = $o.find((w) => w === p) ?? 12, Z();
  }), r.addEventListener("click", () => {
    const p = N.undo();
    p && z(p, { record: !1 });
  }), a.addEventListener("click", () => {
    const p = N.redo();
    p && z(p, { record: !1 });
  }), c.addEventListener("click", () => {
    C = null, z(Ce());
  }), l.addEventListener("click", () => {
    y = !y, Z();
  }), d.addEventListener("click", () => {
    sn(!on()), Z();
  });
  function an() {
    for (const p of ["mode", Ue]) {
      const w = le(e, p);
      if (!w || w.plenioWatched) continue;
      w.plenioWatched = !0;
      const h = w.callback;
      w.callback = (A) => {
        h?.(A), setTimeout(() => {
          on() || sn(!1), X();
        });
      };
    }
  }
  an(), sn(!1), X(0);
  let ao = null, co = null;
  const Fi = setInterval(() => {
    if (!n.isConnected) {
      clearInterval(Fi);
      return;
    }
    const p = String(le(e, "mode")?.value ?? "flat"), w = String(H()?.value ?? "");
    p === ao && w === co || (ao = p, co = w, an(), X(0));
  }, 700);
  return {
    showExecuted(p) {
      const w = p?.plenio_eq, h = w?.[w.length - 1];
      if (!h) return;
      const A = String(le(e, "mode")?.value ?? "flat"), I = A === "manual";
      k = I || A === "flat" ? null : A, u = {
        sampleRate: h.sample_rate,
        frequencies: h.frequency_hz,
        response: h.response_db,
        settings: h.settings,
        readonly: !I,
        note: I ? "" : `applied: ${h.settings.bands.length} band(s)`,
        beforeDb: h.spectrum_before_db,
        afterDb: h.spectrum_after_db
      }, I ? X(0) : Z();
    }
  };
}
const eo = {
  PlenioSongBrief: "one song, stop to review",
  PlenioCoverBrief: "one cover, stop to review"
}, Ea = new Set(Xt.map((e) => Xn[e]));
function $a(e, t) {
  return !(e in eo) || !t || typeof t != "object" || Array.isArray(t) ? [] : Object.entries(t).filter(([n, o]) => Ea.has(n) && Cs(o)).map(([n]) => n);
}
const Io = ["written from the idea below", "my own, sung as written below"], Ws = 7, bn = Ws + 4;
function Aa(e) {
  return !["sung", "sparse vocals"].includes(String(e[Ws])) || Io.includes(e[bn]) ? e : [...e.slice(0, bn), Io[0], "", ...e.slice(bn)];
}
function Ta(e, t) {
  for (const n of Object.values(e.input ?? {})) {
    const o = n?.[t];
    if (!Array.isArray(o)) continue;
    if (Array.isArray(o[0])) return o[0];
    const s = o[1]?.options;
    return Array.isArray(s) ? s : [];
  }
  return [];
}
const La = {
  PlenioSongBrief: { arrangement: { simple: "off" } },
  PlenioCoverBrief: { arrangement: { simple: "off" } }
};
function Ca(e, t) {
  const n = La[e];
  if (!n) return [];
  const o = [];
  for (const s of t ?? []) {
    const i = n[s.name]?.[String(s.value)];
    i !== void 0 && (s.value = i, o.push(s.name));
  }
  return o;
}
const Ro = 6, Pa = 8, Na = 18;
function Oa(e) {
  if (e[Ro] !== "tags" || e.length > Na) return e;
  const t = Ro + 1 + Pa;
  return [...e.slice(0, t), "", ...e.slice(t)];
}
function Ia(e, t) {
  if (e.name === "PlenioExportRelease" && t && Array.isArray(t.widgets_values)) {
    const c = Oa(t.widgets_values);
    return c === t.widgets_values ? t : { ...t, widgets_values: c };
  }
  const n = eo[e.name];
  if (!n || !t) return t;
  const o = Ta(e, "mode"), s = t.widgets_values, i = t.widgets_values_named;
  let r = t;
  Array.isArray(s) && s.length && !o.includes(s[0]) && (r = { ...r, widgets_values: [n, ...s] }), i && typeof i == "object" && !Array.isArray(i) && !("mode" in i) && (r = { ...r, widgets_values_named: { mode: n, ...i } });
  const a = $a(e.name, r.widgets_values_named);
  if (a.length) {
    const c = { ...r.widgets_values_named };
    for (const l of a) c[l] = "";
    r = { ...r, widgets_values_named: c };
  }
  if (e.name === "PlenioSongBrief" && Array.isArray(r.widgets_values)) {
    const c = Aa(r.widgets_values);
    c !== r.widgets_values && (r = { ...r, widgets_values: c });
  }
  return r;
}
const ze = "PlenioModelChoice", Ra = "plenio.models_missing", Tt = "auto", Nn = "component.file";
function Ba(e) {
  return e.replace(/\.(safetensors|ckpt|bin|gguf|pt|pth)$/i, "");
}
function qa(e) {
  return (e.includes(": ") ? e.slice(e.indexOf(": ") + 2) : e).split(",")[0].trim();
}
function Da(e, t) {
  const n = String(e ?? "");
  if (n === Tt) {
    const s = t?.pick;
    if (!s?.file) return Tt;
    const i = s.source === "config" ? "pinned in config.toml" : qa(s.reason);
    return `${Tt} · ${Ba(s.file)} · ${i}${s.installed ? "" : " · to download"}`;
  }
  const o = t?.files?.[n];
  return o ? `${n} · does not fit: ${o}` : n;
}
function za(e) {
  const t = e.file || "a model file", n = e.folder ? `models/${e.folder}` : "its model folder", o = e.url ? `Download it from ${e.url} into ${n}, then run again.` : `It is a file of your own: put it into ${n}, or set the field to auto.`;
  return { summary: `Model missing: ${t}`, detail: o };
}
function Ha(e, t) {
  if (!t) return !1;
  const n = String(e ?? "");
  return n === Tt ? t.pick ? !t.pick.installed : !1 : !(n in t.files);
}
function On(e) {
  return String(e.widgets?.find((t) => t.name === "component")?.value ?? "");
}
function Fa(e) {
  const { outputs: t, graph: n } = e, o = (Array.isArray(t) ? t : []).flatMap((s) => s.links ?? []);
  return o.length > 0 && o.every((s) => {
    const i = n?.getLink?.(s), r = i ? n?.getNodeById?.(i.target_id)?.mode : void 0;
    return r === 4 || r === 2;
  });
}
function js(e, t) {
  let n = !1;
  for (const o of e)
    for (const s of [o, ...o.subgraph?.nodes ?? []]) {
      if (s.type !== ze || Fa(s)) continue;
      const i = t(On(s));
      if (i && (n = !0, Ha(s.widgets?.find((r) => r.name === Nn)?.value, i)))
        return !0;
    }
  return n ? !1 : null;
}
function Bo(e, t) {
  const n = (o) => Da(o, t());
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
async function Wa(e) {
  try {
    const t = await e.fetchApi("/plenio/models/files");
    return t.ok ? (await t.json()).components ?? {} : {};
  } catch {
    return {};
  }
}
class ja {
  constructor(t) {
    this.fetcher = t;
  }
  fetcher;
  files = {};
  info(t) {
    return this.files[t];
  }
  async refresh() {
    this.files = await Wa(this.fetcher);
  }
  /** The node's file field shows the labels of its current component (its child widget is made anew when the
   * component changes: called again then). */
  label(t) {
    const n = t.widgets?.find((o) => o.name === Nn);
    n && Bo(n, () => this.info(On(t)));
  }
  /** A block's promoted fields that show a Model Choice inside it: the field whose list is that node's list. */
  labelBlock(t) {
    const n = (t.subgraph?.nodes ?? []).filter((s) => s.type === ze || s.comfyClass === ze), o = /* @__PURE__ */ new Set();
    for (const s of n) {
      const r = s.widgets?.find((l) => l.name === Nn)?.options?.values;
      if (!Array.isArray(r)) continue;
      const a = (t.widgets ?? []).find(
        (l) => !o.has(l) && l.type === "combo" && Ga(l.options?.values, r)
      );
      if (!a) continue;
      o.add(a);
      const c = On(s);
      Bo(a, () => this.info(c));
    }
  }
}
function Ga(e, t) {
  return Array.isArray(e) && e.length === t.length && e.every((n, o) => n === t[o]);
}
const Gs = /* @__PURE__ */ new Map(), In = /* @__PURE__ */ new Set();
function qo(e, t) {
  Gs.set(e, t);
  for (const n of In) n(e);
}
function Le(e) {
  return Gs.get(e) ?? null;
}
function Va(e) {
  return In.add(e), () => In.delete(e);
}
const Vs = /* @__PURE__ */ new Map();
function Ua(e) {
  e?.draft_sha256 && Vs.set(e.draft_sha256, e);
}
function Ya(e) {
  return e ? Vs.get(e) ?? null : null;
}
const Do = "Plenio.OpenPlayer", zo = "plenio-player", Xa = "▶ Open in the Plenio Player";
function Rn(e, t, n, o, s = 12e3) {
  e.extensionManager?.toast?.add({ severity: t, summary: n, detail: o, life: s });
}
async function Ka(e) {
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
function Ho(e, t) {
  const n = e.endsWith("/") ? e : `${e}/`;
  return t ? `${n}#/record/${encodeURIComponent(t)}` : `${n}#/`;
}
async function Lt(e, t = null, n = window) {
  const o = n.open("", zo);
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
    const i = await Ka(e.fetcher);
    o ? ((s || t) && (o.location.href = Ho(i.url, t)), o.focus()) : n.open(Ho(i.url, t), zo), i.started && Rn(e.app, "success", "Plenio Player started", `${i.url} - it keeps running when ComfyUI stops; stop it on its Settings page.`);
  } catch (i) {
    o && s && o.close();
    const r = i instanceof J && i.hint ? ` ${i.hint}` : "";
    Rn(e.app, "error", "Plenio Player", `${i instanceof Error ? i.message : String(i)}${r}`, 2e4);
  }
}
function Qa(e, t) {
  const n = /* @__PURE__ */ new WeakMap(), o = e.prototype, s = o.onNodeCreated;
  o.onNodeCreated = function() {
    s?.call(this);
    const r = this.addWidget?.("button", Xa, null, () => {
      Lt(t, n.get(this) ?? null);
    }, { serialize: !1 });
    r && (r.serialize = !1);
  }, e.prototype.onExecuted = K(e.prototype.onExecuted, function(i) {
    const r = i?.plenio_player, a = r?.[r.length - 1]?.record;
    a && n.set(this, a);
  });
}
const Ja = /* @__PURE__ */ new Set(["127.0.0.1", "localhost", "[::1]"]);
function Za(e, t) {
  if (e === t) return !0;
  try {
    const n = new URL(e);
    return n.protocol !== "http:" && n.protocol !== "https:" ? !1 : Ja.has(n.hostname) || n.hostname === new URL(t).hostname;
  } catch {
    return !1;
  }
}
function ec(e, t = window, n = 1500) {
  const o = new URLSearchParams(t.location.search);
  if (o.get("plenio") !== "continue") return !1;
  o.delete("plenio");
  const s = o.toString();
  t.history.replaceState(t.history.state, "", `${t.location.pathname}${s ? `?${s}` : ""}${t.location.hash}`);
  const i = t.opener;
  if (!i) return !0;
  const r = (a) => {
    const c = a.data;
    c?.type !== "plenio-continue" || a.source !== i || !Za(a.origin, t.location.origin) || (t.removeEventListener("message", r), zt(e, { record: c.record, name: String(c.name || "the Plenio Player") }).catch((l) => {
      const d = l instanceof J && l.hint ? ` ${l.hint}` : "";
      Rn(e.app, "error", "Continue a song", `${l instanceof Error ? l.message : String(l)}${d}`, 2e4);
    }));
  };
  return t.addEventListener("message", r), t.setTimeout(() => i.postMessage({ type: "plenio-ready" }, "*"), n), !0;
}
const tc = {
  "one song, stop to review": "new song every run",
  "one cover, stop to review": "new cover every run"
}, nc = 2e3, oc = 3e4;
function sc(e, t, n, o) {
  const s = tc[t];
  return !s || n <= 0 && o <= 1 ? null : {
    summary: "These runs stop for your review",
    detail: `${e}: "${t}" - each run waits at the Song Sheets until you press Approve, so queued runs render nothing by themselves. For runs that go through, choose "${s}" in the brief's mode.`
  };
}
class ic {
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
    this.recent = [...this.recent.filter((i) => o - i < nc), o];
    const s = sc(t, n, this.queued, this.recent.length);
    !s || o - this.lastNotice < oc || (this.lastNotice = o, this.notify(s));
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
const vn = {
  stop: { icon: "⏸", label: "review stop", color: "#2f6fb0", frame: !1 },
  waiting: { icon: "⏸", label: "waiting for your approval", color: "#c98a12", frame: !0 },
  approved: { icon: "✓", label: "approved", color: "#2f8a55", frame: !1 },
  ok: { icon: "✓", label: "", color: "#2f8a55", frame: !1 },
  warning: { icon: "⚠", label: "warning", color: "#b87a0a", frame: !1 },
  error: { icon: "✖", label: "error", color: "#c0392b", frame: !0 },
  skipped: { icon: "–", label: "not needed", color: "#5d6b80", frame: !1 }
};
function rc(e) {
  return e === "ok" || e === "warning" || e === "error" || e === "skipped" ? e : null;
}
function ac(e, t) {
  return e === "stop for review" ? !0 : e === "as the brief says" ? !!t && t.includes("stop to review") : !1;
}
let Us = !0;
function Ys(e) {
  Us = e;
}
function Xs(e, t, n) {
  return e === "waiting" && t && n !== !1;
}
function Ks(e) {
  if (/^(conflict|invalid)/.test(e.status)) return "error";
  if (e.waiting) return "waiting";
  if (e.review === "stop for review" && e.approved) return "approved";
  const t = new Set(e.findings.map((n) => n.severity));
  return t.has("error") ? "error" : t.has("warning") ? "warning" : "ok";
}
function cc(e) {
  switch (e) {
    case "stop":
      return "⏸ stops here for review";
    case "waiting":
      return Us ? "⏸ waiting for your approval: Edit, Approve - the run goes on" : "⏸ waiting for your approval: Edit, Approve, run again";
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
const Ht = /* @__PURE__ */ new WeakMap(), Ze = /* @__PURE__ */ new Set();
function Bn(e) {
  return Ht.get(e) ?? null;
}
function Ie(e, t) {
  t ? Ht.set(e, t) : Ht.delete(e), e.setDirtyCanvas?.(!0, !0);
  for (const n of Ze) n(e);
}
function lc(e) {
  for (const t of e) Ht.delete(t);
  for (const t of Ze) t(null);
}
function uc() {
  for (const e of Ze) e(null);
}
function dc(e) {
  return Ze.add(e), () => Ze.delete(e);
}
const Fo = "600 12px sans-serif", mt = 20, xn = 7;
function fc(e) {
  return e.label ? `${e.icon} ${e.label}` : e.icon;
}
function pc(e) {
  const t = e ? fc(e) : "";
  return {
    height: e ? mt : 0,
    getWidth(n) {
      if (!e) return 0;
      n.save(), n.font = Fo;
      const o = n.measureText(t).width + 2 * xn;
      return n.restore(), o;
    },
    draw(n, o, s) {
      if (!e) return;
      n.save(), n.font = Fo;
      const i = n.measureText(t).width + 2 * xn;
      n.fillStyle = e.color, n.beginPath(), typeof n.roundRect == "function" ? n.roundRect(o, s, i, mt, 5) : n.rect(o, s, i, mt), n.fill(), n.fillStyle = "#ffffff", n.textBaseline = "middle", n.fillText(t, o + xn, s + mt / 2 + 0.5), n.restore();
    }
  };
}
const hc = "PlenioSongSheet", mc = 30;
function Qs(e, t) {
  const n = e.widgets?.find((o) => o.name === t);
  return n ? String(n.value ?? "") : null;
}
function gc(e) {
  const t = e.inputs?.findIndex((n) => n.name === "brief") ?? -1;
  if (t < 0) return null;
  try {
    const n = e.getInputNode?.(t);
    return n ? Qs(n, "mode") : null;
  } catch {
    return null;
  }
}
function qn(e) {
  const t = Bn(e);
  return t || (e.type !== hc || e.mode === 2 || e.mode === 4 ? null : ac(Qs(e, "review") ?? "continue", gc(e)) ? "stop" : null);
}
function wc(e) {
  const t = e?.plenio_sheet, n = t?.[t.length - 1];
  if (n) return Ks(n);
  const o = e?.plenio_summary;
  return rc(o?.[o.length - 1]?.status);
}
function yc(e, t) {
  const n = e.prototype, o = n.onNodeCreated;
  n.onNodeCreated = function() {
    o?.call(this);
    const s = this;
    s.badges?.push(() => {
      const i = qn(s);
      return pc(i ? vn[i] : null);
    });
  }, n.onDrawForeground = K(n.onDrawForeground, function(s) {
    const i = qn(this);
    !i || !vn[i].frame || this.flags?.collapsed || !this.size || bc(s, vn[i], this.size, mc, t.scale());
  }), n.onExecuted = K(n.onExecuted, function(s) {
    const i = wc(s);
    i && (Ie(this, i), i === "waiting" && t.toast(
      `Stopped at ${this.title || "the Song Sheet"}`,
      "Waiting for your approval: open it with its Edit button, check the documents, press Approve, then run again."
    ));
  });
}
function bc(e, t, n, o, s) {
  const i = Math.max(3, 3 / Math.max(s, 0.05));
  e.save(), e.strokeStyle = t.color, e.lineWidth = i, e.beginPath();
  const r = i / 2 + 3;
  typeof e.roundRect == "function" ? e.roundRect(-r, -o - r, n[0] + 2 * r, n[1] + o + 2 * r, 10) : e.rect(-r, -o - r, n[0] + 2 * r, n[1] + o + 2 * r), e.stroke(), e.restore();
}
function Id(e, t) {
  const n = [];
  let o = 0;
  return e.bars.forEach((s, i) => {
    const r = t?.[i] ?? null, a = r && r[1] > r[0] ? [r[0], r[1]] : null, c = a ? a[1] - a[0] : s.duration_s;
    n.push({ scoreStart: s.start_s, scoreDur: s.duration_s, realStart: o, realDur: c, source: a }), o += c;
  }), n;
}
function Js(e, t, n) {
  let o = null;
  for (const s of e)
    if (s[n] <= t + ne) o = s;
    else break;
  return o ?? e[0] ?? null;
}
function Ae(e, t) {
  const n = Js(e, t, "scoreStart");
  if (!n) return t;
  const o = n.scoreDur > 0 ? (t - n.scoreStart) / n.scoreDur : 0;
  return n.realStart + o * n.realDur;
}
function vc(e, t) {
  const n = Js(e, t, "realStart");
  if (!n) return t;
  const o = n.realDur > 0 ? (t - n.realStart) / n.realDur : 0;
  return n.scoreStart + o * n.scoreDur;
}
function Rd(e, t, n) {
  const o = Ae(e, t), s = n == null ? 1 / 0 : Ae(e, n), i = [];
  for (const r of e) {
    if (!r.source) continue;
    const a = r.realStart + r.realDur, c = Math.max(r.realStart, o), l = Math.min(a, s);
    if (l <= c + ne) continue;
    let d = r.source[0] + (c - r.realStart) / r.realDur * (r.source[1] - r.source[0]), f = c - o, m = l - c;
    if (d < 0 && (f -= d, m += d, d = 0, m <= ne))
      continue;
    const g = i.at(-1);
    g && Math.abs(g.at + g.duration - f) < ne && Math.abs(g.offset + g.duration - d) < 0.01 ? g.duration += m : i.push({ at: f, offset: d, duration: m });
  }
  return i;
}
const Zs = 0.04, ne = 1e-3, xc = 0.25, kc = 2;
function Ft(e) {
  return Math.min(kc, Math.max(xc, Number.isFinite(e) ? e : 1));
}
function Bd(e, t) {
  const n = Ft(t.speed), o = t.to ?? e.duration_s, s = [], i = t.clock?.length ? t.clock : null, r = i ? Ae(i, t.from) : t.from, a = (c) => (i ? Ae(i, c) : c) - r;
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
          duration: Zs,
          midi: d === 0 ? 96 : 89,
          part: "click"
        });
      }
    }
  return s.sort((c, l) => c.at - l.at || c.midi - l.midi);
}
function qd(e, t) {
  const n = Math.max(t.from, t.to ?? e.duration_s), o = t.clock?.length ? t.clock : null, s = o ? Ae(o, n) - Ae(o, t.from) : n - t.from;
  return Math.max(0, s) / Ft(t.speed);
}
function Dd(e, t, n, o, s, i) {
  const r = e && t > 0 ? e.duration_s / t : 0, a = e && r > 0 ? Math.max(0, n - e.start_s) : 0, c = r > 0 ? Math.floor(a / r + 1e-6) : 0, l = r > 0 ? (a - c * r) / r * i : 0, d = l > 1e-3 ? 0 : 1, f = Math.max(0, o * t);
  return Array.from({ length: f }, (m, g) => {
    const v = d + f - 1 - g, S = ((c - v) % t + t) % t === 0;
    return { at: Math.max(0, s - l - v * i), duration: Zs, midi: S ? 96 : 89, part: "click" };
  });
}
function zd(e, t) {
  const n = e.clock?.length ? e.clock : null;
  return n ? vc(n, Ae(n, e.from) + t * Ft(e.speed)) : e.from + t * Ft(e.speed);
}
function Hd(e, t, n) {
  return (e.elements ?? []).filter(
    (o) => o.kind === "note" && n[o.voice] && o.start_s <= t + ne && t < o.start_s + o.duration_s - ne
  ).map((o) => o.id);
}
function Sc(e) {
  return 440 * 2 ** ((e - 69) / 12);
}
const _c = [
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
], Fd = {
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
function gt(e) {
  return typeof e == "string" && _c.includes(e);
}
function ei() {
  return { Vocal: "soft", Ins: "plain", chord: "plain", guide: "plain" };
}
function Mc(e) {
  const t = ei(), n = typeof e == "object" && e !== null ? e : {};
  return {
    Vocal: gt(n.Vocal) ? n.Vocal : t.Vocal,
    Ins: gt(n.Ins) ? n.Ins : t.Ins,
    chord: gt(n.chord) ? n.chord : t.chord,
    guide: gt(n.guide) ? n.guide : t.guide
  };
}
const Ec = {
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
}, Wo = /* @__PURE__ */ new WeakMap();
function kn(e, t, n) {
  let o = Wo.get(e);
  o || Wo.set(e, o = /* @__PURE__ */ new Map());
  let s = o.get(t);
  if (!s) {
    const i = new Float32Array(n.length + 1), r = new Float32Array(n.length + 1);
    n.forEach((a, c) => r[c + 1] = a), s = e.createPeriodicWave(i, r), o.set(t, s);
  }
  return s;
}
const jo = /* @__PURE__ */ new WeakMap();
function ti(e) {
  let t = jo.get(e);
  if (!t) {
    t = e.createBuffer(1, e.sampleRate, e.sampleRate);
    const n = t.getChannelData(0);
    let o = 1;
    for (let s = 0; s < n.length; s++)
      o = o * 16807 % 2147483647, n[s] = o / 2147483647 * 2 - 1;
    jo.set(e, t);
  }
  return t;
}
function q(e, t, n, o = 0) {
  const s = e.createOscillator();
  return typeof t == "string" ? s.type = t : s.setPeriodicWave(t), s.frequency.value = n, s.detune.value = o, s;
}
function ge(e, t) {
  const n = e.createGain();
  return n.gain.value = t, n;
}
function ce(e, t, n, o = 0.7) {
  const s = e.createBiquadFilter();
  return s.type = t, s.frequency.value = Math.min(n, e.sampleRate / 2 - 100), s.Q.value = o, s;
}
function Ye(e, t, n, o, s, i) {
  const r = q(e, "sine", o), a = e.createGain();
  a.gain.setValueAtTime(0, n), a.gain.setValueAtTime(0, n + i), a.gain.linearRampToValueAtTime(s, n + i + 0.4), r.connect(a);
  for (const c of t) a.connect(c.detune);
  return r;
}
function Sn(e, t, n, o, s, i) {
  const r = e.createBufferSource();
  r.buffer = ti(e);
  const a = ce(e, "bandpass", o, 1.2), c = e.createGain();
  return c.gain.setValueAtTime(s, n), c.gain.setTargetAtTime(0, n, i), r.connect(a).connect(c).connect(t), r;
}
const Ct = (e, t) => Math.min(t * 2.5, Math.max(t * 0.3, t * 2 ** ((60 - e) / 24))), Go = {
  plain: {
    attack: 0.012,
    sustain: 0.85,
    decay: 0.4,
    release: 0.015,
    build: (e, t, n) => [Vo(q(e, "sine", n), t)]
  },
  soft: {
    attack: 0.012,
    sustain: 0.85,
    decay: 0.4,
    release: 0.015,
    build: (e, t, n) => [Vo(q(e, "triangle", n), t)]
  },
  piano: {
    attack: 3e-3,
    sustain: 0,
    decay: 1.4,
    release: 0.09,
    build(e, t, n, o, s, i) {
      const r = kn(e, "piano", [1, 0.62, 0.36, 0.27, 0.16, 0.12, 0.07, 0.06, 0.035, 0.02, 0.012, 8e-3]), a = ce(e, "lowpass", Math.min(n * (5 + 7 * s), 14e3), 0.5);
      a.frequency.setTargetAtTime(Math.max(n * 2.2, 400), o + 0.01, Ct(i, 0.35)), a.connect(t);
      const c = q(e, r, n, -1.5), l = q(e, r, n, 1.5), d = ge(e, 0.5);
      c.connect(d), l.connect(d), d.connect(a);
      const f = Sn(e, t, o, Math.min(n * 6, 7e3), 0.12 * s, 8e-3);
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
      c.gain.setValueAtTime(l, o), c.gain.setTargetAtTime(n * 0.25, o, Ct(i, 0.25)), a.connect(c).connect(r.frequency);
      const d = ce(e, "highpass", 25, 0.7);
      d.connect(t);
      const f = q(e, "sine", n * 4), m = e.createGain();
      return m.gain.setValueAtTime(0.18 * s, o), m.gain.setTargetAtTime(0, o, 0.06), f.connect(m).connect(d), r.connect(d), [r, a, f];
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
      const r = Ye(e, i, o, 5.3, 7, 0.3);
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
      const r = q(e, "sine", 0.25), a = ge(e, s * 0.3);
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
      const s = kn(e, "organ", [1, 0.75, 0.55, 0.5, 0.18, 0.3, 0, 0.22, 0, 0.08, 0, 0.1]), i = q(e, s, n), r = q(e, "sine", n / 2), a = ge(e, 0.35);
      r.connect(a).connect(t), i.connect(t);
      const c = Ye(e, [i, r], o, 6.6, 4, 0), l = Sn(e, t, o, 3e3, 0.05, 4e-3);
      return [i, r, c, l];
    }
  },
  flute: {
    attack: 0.07,
    sustain: 0.85,
    decay: 0.5,
    release: 0.06,
    build(e, t, n, o) {
      const s = kn(e, "flute", [1, 0.13, 0.06, 0.02]), i = q(e, s, n);
      i.connect(t);
      const r = e.createBufferSource();
      r.buffer = ti(e), r.loop = !0;
      const a = ce(e, "bandpass", Math.min(n * 2, 8e3), 1.5), c = ge(e, 0.06);
      r.connect(a).connect(c).connect(t);
      const l = Ye(e, [i], o, 4.9, 9, 0.25);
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
        const f = ce(e, "bandpass", c, l), m = ge(e, d);
        i.connect(f).connect(m).connect(t);
      }
      const r = ge(e, 0.15);
      i.connect(r).connect(t);
      const a = Ye(e, [s], o, 5.4, 18, 0.22);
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
      r.frequency.setTargetAtTime(Math.max(n * 1.5, 250), o + 5e-3, Ct(i, 0.12)), r.connect(t);
      const a = q(e, "sawtooth", n), c = q(e, "triangle", n, 4);
      a.connect(r), c.connect(r);
      const l = Sn(e, t, o, Math.min(n * 8, 8e3), 0.1 * s, 5e-3);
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
      const a = Ye(e, [i, r], o, 5.6, 10, 0.3);
      return [i, r, a];
    }
  },
  bass: {
    attack: 4e-3,
    sustain: 0.45,
    decay: 0.5,
    release: 0.06,
    build(e, t, n, o) {
      const s = q(e, "sine", n), i = q(e, "triangle", n), r = ge(e, 0.5);
      s.connect(t), i.connect(r).connect(t);
      const a = q(e, "sawtooth", n), c = ce(e, "lowpass", Math.min(n * 6, 2500), 1);
      c.frequency.setTargetAtTime(n * 2, o + 0.01, 0.12);
      const l = ge(e, 0.25);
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
function Vo(e, t) {
  return e.connect(t), e;
}
function Wd(e, t, n, o, s, { velocity: i = 0.8, level: r = 1 } = {}) {
  const a = Go[n] ?? Go.plain, c = Sc(o), l = a.sustain === 0 ? Ct(o, a.decay) : a.decay, d = r * Ec[n] * (0.55 + 0.45 * Math.max(0, Math.min(1, i))), f = e.createGain();
  f.gain.setValueAtTime(0, s), f.gain.linearRampToValueAtTime(d, s + a.attack), f.gain.setTargetAtTime(d * a.sustain, s + a.attack, l), f.connect(t);
  const m = a.build(e, f, c, s, i, o);
  for (const $ of m) $.start(s);
  let g = !1, v = !1;
  const S = ($) => {
    for (const U of m)
      try {
        U.stop($);
      } catch {
      }
  };
  return m[0].onended = () => {
    v = !0, f.disconnect();
  }, a.sustain === 0 && S(s + a.attack + l * 7), {
    release($) {
      if (g || v) return;
      g = !0;
      const U = Math.max($, s + a.attack);
      f.gain.setTargetAtTime(0, U, a.release), S(U + a.release * 7);
    },
    stop() {
      if (v) return;
      v = !0, g = !0;
      const $ = e.currentTime;
      try {
        f.gain.cancelScheduledValues($), f.gain.setValueAtTime(0, $);
      } catch {
      }
      S($), f.disconnect();
    }
  };
}
function $c(e) {
  return typeof e == "number" && Number.isFinite(e) && Math.abs(e) <= 10 ? Math.round(e * 1e3) / 1e3 : 0;
}
function He(e, t) {
  return `${e}:${t}`;
}
function Ac(e) {
  const t = /^(\d+):(\d+)$/.exec(e);
  return t ? { block: Number(t[1]), line: Number(t[2]) } : null;
}
const Tc = 512;
function Jt(e) {
  if (!Array.isArray(e)) return [];
  const t = [];
  for (const n of e) {
    if (!Array.isArray(n) || n.length === 3 || n.length < 2 || n.length > 4 + Tc || !n.every((a) => Number.isInteger(a) && a >= 0)) continue;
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
function Lc(e, t) {
  return e.length === t.length && e.every((n, o) => n.length === t[o].length && n.every((s, i) => s === t[o][i]));
}
function ni(e, t) {
  return e.parts.find((n) => n.block === t);
}
function oi(e, t) {
  return e.parts.find((n) => t >= n.start && t < n.end);
}
function Zt(e) {
  return e.syllables.length > 0 || e.pinned;
}
function si(e, t, n) {
  let o = 0, s = n;
  for (const i of e.parts) {
    const r = i.lines.filter(Zt);
    !r.length || i.block === t || (i.block < t ? o = Math.max(o, ...r.map((a) => Math.max(a.end, a.start + 1))) : s = Math.min(s, ...r.map((a) => a.start)));
  }
  return [o, Math.max(s, o + 1)];
}
function Cc(e, t, n, o, s) {
  const i = ni(e, t), [r, a] = o, c = new Map((i?.lines ?? []).map((f) => [f.line, f])), l = [];
  let d = i ? Math.max(i.start, r) : r;
  return n.forEach((f, m) => {
    const g = c.get(m);
    if (g && Zt(g)) {
      const v = Math.min(Math.max(g.start, r), a - 1), S = Math.min(Math.max(g.end, v + 1), a);
      l.push({ id: String(m), text: f, start: v, end: S }), d = S;
    } else {
      const v = Math.min(Math.max(d, r), a);
      l.push({ id: String(m), text: f, start: v, end: v });
    }
  }), l;
}
function Pc(e, t) {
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
function to(e) {
  return (e?.parts ?? []).flatMap(
    (t) => t.lines.filter((n) => Zt(n) && n.end > n.start).map((n) => ({ key: He(n.block, n.line), block: n.block, line: n.line, start: n.start, end: n.end, text: n.text }))
  ).sort((t, n) => t.start - n.start || t.block - n.block || t.line - n.line);
}
function Nc(e, t, n = /* @__PURE__ */ new Set()) {
  for (const o of t) {
    const s = e.find((i) => !n.has(i.key) && i.start < o.end && o.start < i.end);
    if (s) return s;
  }
  return null;
}
function Oc(e, t, n, o = 1) {
  const s = e.parts.flatMap((u) => u.lines.map((k) => ({ ...k, key: He(k.block, k.line) }))), i = t.kind === "move" ? new Set(t.keys) : /* @__PURE__ */ new Set([t.key]), r = s.filter((u) => i.has(u.key) && u.text).map((u) => ({ key: u.key, block: u.block, start: u.start, end: u.end > u.start ? u.end : Math.min(n, u.start + Math.max(1, o)) })), a = to(e).filter((u) => !i.has(u.key)), c = { moves: [], free: !0, stoppedAt: null };
  if (!r.length) return c;
  const l = (u) => {
    let k = 0, C = n;
    for (const y of a)
      y.block < u ? k = Math.max(k, y.end) : y.block > u && (C = Math.min(C, y.start));
    return [k, Math.max(k, C)];
  };
  if (t.kind !== "move") {
    const u = r[0], [k, C] = l(u.block);
    if (t.kind === "end") {
      const P = a.filter((x) => x.start >= u.start).sort((x, T) => x.start - T.start)[0], E = Math.min(C, P ? P.start : n), G = u.end + t.delta, B = Math.max(u.start + 1, Math.min(G, E));
      return { moves: [{ key: u.key, start: u.start, end: B }], free: B === G, stoppedAt: G > E && P && P.start === E ? P : null };
    }
    const y = a.filter((P) => P.end <= u.end).sort((P, E) => E.end - P.end)[0], b = Math.max(k, y ? y.end : 0), _ = u.start + t.delta, M = Math.min(u.end - 1, Math.max(_, b));
    return {
      moves: [{ key: u.key, start: M, end: u.end }],
      free: M === _,
      stoppedAt: _ < b && y && y.end === b ? y : null
    };
  }
  let d = -1 / 0, f = 1 / 0;
  for (const u of r) {
    const [k, C] = l(u.block);
    d = Math.max(d, k - u.start), f = Math.min(f, C - u.end);
  }
  const m = a.flatMap((u) => r.map((k) => ({ other: u, from: u.start - k.end, to: u.end - k.start }))), g = (u) => u >= d && u <= f && !m.some((k) => u > k.from && u < k.to), v = t.delta, S = [v, 0, d, f, ...m.flatMap((u) => [u.from, u.to])].filter((u) => Number.isFinite(u) && g(u));
  if (!S.length) return { moves: [], free: !1, stoppedAt: null };
  const $ = S.reduce((u, k) => {
    const C = Math.abs(k - v) - Math.abs(u - v);
    return C < 0 || C === 0 && Math.abs(k) < Math.abs(u) ? k : u;
  }), U = $ === v ? null : m.find((u) => v > u.from && v < u.to)?.other ?? null;
  return {
    moves: $ ? r.map((u) => ({ key: u.key, start: u.start + $, end: u.end + $ })) : [],
    free: $ === v,
    stoppedAt: U
  };
}
function Ic(e, t, n, o, s = 4 * Math.max(1, n)) {
  const i = oi(e, Math.min(Math.max(0, t), Math.max(0, o - 1)));
  if (!i) return null;
  const r = to(e);
  if (r.some((S) => t >= S.start && t < S.end)) return null;
  const a = [
    Math.max(0, ...r.filter((S) => S.end <= t).map((S) => S.end)),
    Math.min(o, ...r.filter((S) => S.start > t).map((S) => S.start))
  ], [, c] = si(e, i.block, o), l = Math.max(1, n);
  let d = Math.max(a[0], Math.floor(t / l) * l);
  const f = i.phrases.find(([S, $]) => t >= S && t < $);
  f && !r.some((S) => S.start < f[1] && S.end > f[0]) && (d = Math.max(a[0], f[0]));
  const m = i.phrases.find(([S, $]) => $ > d && S <= d) ?? i.phrases.find(([S]) => S > d), g = Math.min(m ? m[1] : d + Math.max(1, s), a[1], c, o);
  if (g <= d) return null;
  const v = i.lines.length ? Math.max(...i.lines.map((S) => S.line)) + 1 : 0;
  return { block: i.block, line: v, start: d, end: g };
}
function Rc(e, t, n, o = !1) {
  const s = e.filter((l) => l.length >= 4 && !n.has(l[2])), i = new Set(s.map((l) => He(l[2], l[3]))), r = o || e.some((l) => l.length === 2) ? t.parts.flatMap(
    (l) => l.lines.filter((d) => (o ? Zt(d) : d.pinned) && d.end > d.start && !n.has(d.block) && !i.has(He(d.block, d.line))).map((d) => [d.start, d.end, d.block, d.line])
  ) : [], a = new Map(e.filter((l) => l.length > 4).map((l) => [`${l[0]}:${l[1]}:${l[2]}`, l.slice(4)])), c = [...n].flatMap(
    ([l, d]) => d.map((f, m) => [f.start, f.end, l, m, ...a.get(`${f.start}:${f.end}:${l}`) ?? []])
  );
  return Jt([...s, ...r, ...c]);
}
function Bc(e, t) {
  const n = [];
  for (const o of e) {
    const [s, i] = o;
    for (const [r, a, c] of t) {
      if (s < r || s >= a) continue;
      const l = c - r, d = o.slice(4), f = d.every((g) => g >= r && g < a) ? d.map((g) => g + l) : [], m = o.length >= 4 ? [s + l, Math.min(i, a) + l, o[2], o[3], ...f] : [s + l, Math.min(i, a) + l];
      n.push(m);
    }
  }
  return Jt(n);
}
function qc(e, t, n, o, s) {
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
  return Jt(i);
}
function Dc(e) {
  const t = [...e].sort((o, s) => o.start - s.start), n = t[0]?.start ?? 0;
  return t.map((o) => ({ text: o.text, offset: o.start - n, length: Math.max(1, o.end - o.start) }));
}
const zc = /* @__PURE__ */ Object.freeze(/* @__PURE__ */ Object.defineProperty({
  __proto__: null,
  clipOfLines: Dc,
  editRange: si,
  fitLyricGesture: Oc,
  followSpans: qc,
  laneLines: to,
  lineKey: He,
  newLineAt: Ic,
  overlap: Nc,
  parseLineKey: Ac,
  parseShift: $c,
  parseSpans: Jt,
  partAt: oi,
  partOf: ni,
  placedLines: Cc,
  remapSpans: Bc,
  sameSpans: Lc,
  settle: Pc,
  withBlockSpans: Rc
}, Symbol.toStringTag, { value: "Module" })), ii = 18, Hc = 24, Wt = ii + Hc, Fc = 22, Wc = 34, st = 36, jc = 6, jd = 3, Gc = 12, Vc = 6, Uc = 28, Yc = 21, Xc = 108;
function Kc(e) {
  return [
    ...e.tracks.vocal.map((t) => ({ ...t, track: "vocal" })),
    ...e.tracks.ins.map((t) => ({ ...t, track: "ins" }))
  ];
}
function Qc(e) {
  const t = Number(e.unit.split("/")[1]);
  return Number.isFinite(t) && t > 0 ? t : 32;
}
function Jc(e, t) {
  return t === "auto" ? Math.max(1, e.grid.snap) : Math.max(1, Math.round(Qc(e) / t));
}
function Zc(e, t = 4, n = 24) {
  let o = e.length ? Math.min(...e.map((i) => i.pitch)) - t : 60, s = e.length ? Math.max(...e.map((i) => i.pitch)) + t : 79;
  if (s - o + 1 < n) {
    const i = n - (s - o + 1);
    o -= Math.floor(i / 2), s += Math.ceil(i / 2);
  }
  return o < 0 && ([o, s] = [0, Math.min(127, s - o)]), s > 127 && ([o, s] = [Math.max(0, o - (s - 127)), 127]), [o, s];
}
function el(e) {
  const t = e.map((s) => s.pitch), n = Math.max(0, Math.min(Yc, ...t.map((s) => s - 2))), o = Math.min(127, Math.max(Xc, ...t.map((s) => s + 2)));
  return [n, o];
}
function Gd(e, t) {
  const n = Wt + (t.lyrics ? Fc : 0), o = n + (t.source ? Wc : 0), s = Kc(e), [i, r] = el(s), a = r - i + 1, c = t.pxPerQuarter / Math.max(e.grid.units_per_quarter, 1e-9), l = Math.max(Vc, Math.min(Uc, Math.round(t.rowHeight ?? Gc))), d = Jc(e, t.snap), f = Math.max(1, Math.round(e.grid.units_per_quarter));
  return {
    pxPerUnit: c,
    rowHeight: l,
    high: r,
    low: i,
    focus: Zc(s),
    total: e.total,
    snap: d,
    drawLength: Math.max(d, Math.round(f / d) * d),
    width: st + e.total * c + 40,
    height: o + a * l,
    top: o,
    sourceTop: t.source ? n : null
  };
}
const no = (e, t) => st + e * t.pxPerUnit, tl = (e, t) => (e - st) / t.pxPerUnit, jt = (e, t) => t.top + (t.high - e) * t.rowHeight;
function nl(e, t, n, o) {
  const s = (jt(o, e) + jt(n, e) + e.rowHeight) / 2, i = Math.max(0, t - e.top), r = s - e.top - i / 2;
  return Math.round(Math.max(0, Math.min(Math.max(0, e.height - t), r)));
}
function Vd(e, t, n, o) {
  const s = jt(o, e);
  return s >= t + e.top && s + e.rowHeight <= t + n ? null : nl(e, n, o, o);
}
function Uo(e, t) {
  const n = t.high - Math.floor((e - t.top) / t.rowHeight);
  return Math.max(t.low, Math.min(t.high, n));
}
const ol = (e, t) => Math.floor(e / t) * t, wt = (e, t) => Math.round(e / t) * t;
function Dn(e, t) {
  return {
    x: no(e.onset, t),
    y: jt(e.pitch, t) + 0.5,
    width: Math.max(2, e.duration * t.pxPerUnit - 1),
    height: Math.max(2, t.rowHeight - 1)
  };
}
function ri(e, t, n) {
  const o = e.name.length * 7 + 10, s = t ? (t.onset - e.onset) * n.pxPerUnit - 2 : o;
  return Math.max(12, Math.min(o, s));
}
const Ud = (e) => [1, 3, 6, 8, 10].includes((e % 12 + 12) % 12);
function Yd(e) {
  return `C${Math.floor(e / 12) - 1}`;
}
function Xd(e) {
  const t = [];
  for (const n of e.measures) {
    t.push({ unit: n.onset, kind: "bar", bar: n.n });
    const o = Number(n.meter.split("/")[0]) || 1, s = n.length / o;
    for (let i = 1; i < o; i++) t.push({ unit: n.onset + i * s, kind: "beat" });
  }
  return t;
}
function Kd(e, t, n, o, s, i, r = 0, a = 0) {
  const c = Math.max(0, Math.min(s.total, tl(e, s))), l = t - r;
  if (l < ii) return { area: "header", unit: c };
  if (s.sourceTop !== null && l >= s.sourceTop && l < s.top) return { area: "source", unit: c };
  if (l >= Wt && l < s.top) return { area: "lyrics", unit: c };
  if (l < Wt) {
    for (let m = o.length - 1; m >= 0; m--) {
      const g = o[m], v = no(g.onset, s);
      if (e >= v && e <= v + ri(g, o[m + 1], s)) return { area: "chord", chord: g };
    }
    return { area: "lane", unit: c };
  }
  if (e - a < st) return { area: "keys", pitch: Uo(t, s) };
  const d = n.filter((m) => {
    const g = Dn(m, s);
    return e >= g.x && e <= g.x + g.width && t >= g.y - 0.5 && t <= g.y + g.height + 0.5;
  }), f = d.find((m) => m.track === i) ?? d[0];
  if (f) {
    const m = Dn(f, s), g = e >= m.x + m.width - Math.min(jc, m.width / 3) ? "end" : "body";
    return { area: "note", note: f, edge: g };
  }
  return { area: "grid", unit: c, pitch: Uo(t, s) };
}
function ai(e, t, n) {
  return e.y0 < (e.from?.scrollTop ?? n) + t || e.y1 < n + t;
}
function sl(e, t, n = 0, o = 0) {
  const s = e.from?.scrollTop ?? n, i = e.from?.scrollLeft ?? o, r = (m, g) => Math.max(g + st, Math.min(t.width, m)), a = (m, g) => Math.max(g + t.top, Math.min(t.height, m)), c = [r(e.x0, i), r(e.x1, o)], l = [a(e.y0, s), a(e.y1, n)], d = Math.min(...c), f = Math.min(...l);
  return { x: d, y: f, width: Math.max(...c) - d, height: Math.max(...l) - f };
}
function Qd(e, t = 0, n = Wt) {
  return ai(e, n, t);
}
function Jd(e, t, n) {
  return t.width <= 0 || t.height <= 0 ? [] : e.filter((o) => {
    const s = Dn(o, n);
    return s.x < t.x + t.width && s.x + s.width > t.x && s.y < t.y + t.height && s.y + s.height > t.y;
  });
}
function Zd(e, t, n, o = 0, s = 0) {
  if (!ai(t, n.top, o)) return [];
  const i = sl(t, n, o, s);
  return i.width <= 0 ? [] : e.filter((r, a) => {
    const c = no(r.onset, n);
    return c < i.x + i.width && c + ri(r, e[a + 1], n) > i.x;
  });
}
function ef(e, t, n, o) {
  return { kind: "move", notes: e, anchor: t, fromUnit: n, fromPitch: o, delta: 0, semitones: 0 };
}
function tf(e, t = [], n = 1 / 0) {
  const o = t.filter((i) => i.track === e.track && i.onset > e.onset).map((i) => i.onset), s = Math.min(n, ...o);
  return { kind: "resize", note: e, end: e.onset + e.duration, overwrite: !1, limit: s };
}
function nf(e, t, n, o) {
  const s = Math.max(0, Math.min(ol(t, o.snap), o.total - 1));
  return { kind: "draw", track: e, start: s, end: Math.min(o.total, s + o.snap), pitch: n };
}
function of(e, t = e.onset) {
  return { kind: "chord", chord: e, fromUnit: t, to: e.onset };
}
const Xe = (e, t, n) => Math.max(t, Math.min(n, e));
function sf(e, t, n, o, s) {
  switch (e.kind) {
    case "move": {
      const i = e.anchor.onset + (t - e.fromUnit), r = Math.min(...e.notes.map((m) => m.onset)), a = Math.max(...e.notes.map((m) => m.onset + m.duration)), c = Xe(wt(i, o.snap) - e.anchor.onset, -r, o.total - a), l = Math.min(...e.notes.map((m) => m.pitch)), d = Math.max(...e.notes.map((m) => m.pitch)), f = Xe(n - e.fromPitch, -l, 127 - d);
      return { ...e, delta: c, semitones: f, copy: s.alt };
    }
    case "resize": {
      const i = Math.min(o.snap, o.total - e.note.onset), r = s.alt ? o.total : Math.max(e.note.onset + e.note.duration, Math.min(o.total, e.limit)), a = Xe(wt(t, o.snap), e.note.onset + Math.max(1, i), r);
      return { ...e, end: Math.min(a, r), overwrite: s.alt };
    }
    case "draw": {
      const i = t <= e.start ? e.start + o.snap : Math.max(e.start + o.snap, wt(t, o.snap));
      return { ...e, end: Math.min(o.total, i) };
    }
    case "chord":
      return { ...e, to: Xe(wt(e.chord.onset + t - e.fromUnit, o.snap), 0, o.total - 1) };
  }
}
function rf(e, t) {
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
function af(e) {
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
function cf(e) {
  return e ? e.kind === "move" ? e.copy ? /* @__PURE__ */ new Set() : new Set(e.notes.map((t) => t.id)) : e.kind === "resize" ? /* @__PURE__ */ new Set([e.note.id]) : /* @__PURE__ */ new Set() : /* @__PURE__ */ new Set();
}
function lf(e, t, n, o, s, i) {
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
        const m = n[0], g = m.duration + a * s.snap;
        return g < 1 || m.onset + g > s.total ? null : { op: "resize_note", id: m.id, duration: g, mode: i };
      }
      const c = t.shift ? s.drawLength : s.snap, l = Math.min(...n.map((m) => m.onset)), d = Math.max(...n.map((m) => m.onset + m.duration)), f = Xe(a * c, -l, s.total - d);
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
const il = /^(vocal|ins):\d+$/;
function rl(e, t) {
  const n = e?.model?.tracks, o = /* @__PURE__ */ new Set();
  if (!n) return o;
  const s = /* @__PURE__ */ new Map();
  for (const i of [...n.vocal, ...n.ins]) for (const r of i.segments) s.set(r, i.id);
  for (const i of t)
    if (il.test(i)) o.add(i);
    else {
      const r = s.get(i);
      r && o.add(r);
    }
  return o;
}
function uf(e) {
  return new Set(e.filter((t) => t.startsWith("chord:")));
}
function df(e, t = []) {
  return [...e.flatMap((n) => n.segments.length ? n.segments : [n.id]), ...t.map((n) => n.id)];
}
const al = ["auto", "omit", "ins"];
function ci(e) {
  return e.wanted ? e.wanted - (new Set(e.syllables.map((t) => t.onset)).size + e.holds.length) : 0;
}
function ff(e) {
  return (e?.parts ?? []).flatMap((t) => t.lines.filter((n) => ci(n) !== 0));
}
function pf(e) {
  return e > 0 ? `+${e}` : `−${-e}`;
}
function hf(e) {
  const t = ci(e);
  if (!t) return "";
  const n = e.wanted === 1 ? "1 syllable" : `${e.wanted} syllables`, o = e.wanted - t;
  return `${n} on ${o === 1 ? "1 note" : `${o} notes`}`;
}
function mf(e, t, n) {
  const o = [], s = rl(e ?? null, t);
  for (const i of [...e?.model?.tracks.vocal ?? [], ...e?.model?.tracks.ins ?? []])
    s.has(i.id) && o.push([i.onset, i.onset + i.duration]);
  if (n.length) {
    const i = new Set(n);
    for (const r of e?.lyrics?.parts ?? [])
      for (const a of r.lines)
        i.has(He(a.block, a.line)) && o.push([a.start, Math.max(a.end, a.start + 1)]);
  }
  return o.length ? [Math.min(...o.map((i) => i[0])), Math.max(...o.map((i) => i[1]))] : null;
}
const cl = { vocal: !1, ins: !1 }, ll = { vocal: "Vocal", ins: "Instrument" }, ul = { Vocal: "vocal", Ins: "ins" };
function dl(e) {
  const t = typeof e == "object" && e !== null ? e : {};
  return { vocal: t.vocal === !0, ins: t.ins === !0 };
}
const Ke = (e) => `The ${ll[e]} track is locked: unlock it to edit it.`;
function oo(e, t) {
  const n = /* @__PURE__ */ new Set();
  if (!t.vocal && !t.ins) return n;
  for (const o of ["vocal", "ins"])
    if (t[o])
      for (const s of e?.model?.tracks[o] ?? []) {
        n.add(s.id);
        for (const i of s.segments) n.add(i);
      }
  for (const o of e?.elements ?? []) {
    const s = ul[o.voice];
    s && t[s] && n.add(o.id);
  }
  return n;
}
function fl(e, t, n) {
  const o = oo(e, n);
  return o.size ? t.filter((s) => !o.has(s)) : [...t];
}
function Pt(e) {
  const t = String(e ?? "").toLowerCase();
  return t === "vocal" ? "vocal" : t === "ins" ? "ins" : null;
}
const pl = /* @__PURE__ */ new Set(["delete", "delete_close_gap", "move_notes", "set_note_pitch", "join_notes", "quantize", "set_pitch", "shift_pitch", "note_to_rest"]), hl = /* @__PURE__ */ new Set(["resize_note", "split_note", "set_duration", "rest_to_note"]), ml = /* @__PURE__ */ new Set(["insert_note", "fill_rest", "place_notes", "shift_track"]);
function be(e) {
  return { operation: e, note: null };
}
function gf(e, t, n) {
  if (!n.vocal && !n.ins) return be(e);
  const o = e.op, s = (l) => ({ operation: null, note: Ke(l) }), i = n.vocal ? "vocal" : "ins";
  if (ml.has(o)) {
    const l = Pt(e.track);
    if (l && n[l]) return s(l);
  }
  if (o === "silence_voice") {
    const l = Pt(e.voice ?? "Vocal");
    return l && n[l] ? s(l) : be(e);
  }
  if (o === "move_vocal_to_ins") return s(i);
  if (o === "fit_notes")
    return n.vocal ? s("vocal") : !n.ins || e.surplus === "omit" ? be(e) : { operation: { ...e, surplus: "omit" }, note: `${Ke("ins")} Surplus notes were left out instead of moved there.` };
  if (o === "paste") return gl(e, n);
  if (hl.has(o)) {
    const l = String(e.id ?? (Array.isArray(e.ids) ? e.ids[0] : ""));
    return oo(t, n).has(l) ? s(Yo(l, t, n)) : be(e);
  }
  if (!pl.has(o) || !Array.isArray(e.ids)) return be(e);
  const r = Pt(e.track);
  if (o === "move_notes" && r && n[r]) return s(r);
  const a = e.ids, c = fl(t, a, n);
  return c.length === a.length ? be(e) : c.length ? { operation: { ...e, ids: c }, note: `${Ke(i)} Its selected notes stayed as they are.` } : s(Yo(a[0], t, n));
}
function Yo(e, t, n) {
  return n.vocal && oo(t, { vocal: !0, ins: !1 }).has(e) ? "vocal" : n.ins ? "ins" : "vocal";
}
function gl(e, t) {
  if (e.mode === "insert") return be(e);
  const n = Array.isArray(e.notes) ? e.notes : [], o = (l) => {
    const d = Pt(l);
    return !d || !t[d];
  }, s = n.filter((l) => o(l.track)), i = Array.isArray(e.tracks) ? e.tracks.filter(o) : e.tracks, r = Array.isArray(e.chords) ? e.chords.length : 0;
  if (!(s.length !== n.length || Array.isArray(e.tracks) && i.length !== e.tracks.length)) return be(e);
  const c = t.vocal ? "vocal" : "ins";
  return !s.length && !r ? { operation: null, note: Ke(c) } : { operation: { ...e, notes: s, tracks: i }, note: `${Ke(c)} Only the other notes were pasted.` };
}
const wf = 12, yt = { width: 640, height: 420 }, wl = { width: 1280, height: 900 }, li = 120, ui = 720, di = 0.25, fi = 0.85, pi = 160, hi = 460, mi = "plenio.sheet.dialog";
function et(e, t, n) {
  return Number.isFinite(e) ? Math.min(Math.max(e, t), Math.max(t, n)) : t;
}
function yl(e, t) {
  const n = et(e.width, yt.width, Math.max(yt.width, t.width - 16)), o = et(e.height, yt.height, Math.max(yt.height, t.height - 16));
  return { width: Math.round(n), height: Math.round(o) };
}
function yf(e, t) {
  return Math.round(et(e + t, li, ui));
}
function bf(e, t, n) {
  return !Number.isFinite(n) || n <= 0 ? Xo(e) : Xo(e + t / n);
}
function Xo(e) {
  return Math.round(et(e, di, fi) * 1e3) / 1e3;
}
function vf(e, t) {
  return Math.round(et(e + t, pi, hi));
}
function xf(e, t, n) {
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
function bl() {
  return { ...wl, maximized: !1 };
}
function kf(e = gi()) {
  const t = bl();
  try {
    const n = e?.getItem(mi);
    if (!n) return t;
    const o = JSON.parse(n);
    return { ...yl(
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
function Sf(e, t = gi()) {
  try {
    t?.setItem(mi, JSON.stringify(e));
  } catch {
  }
}
function gi() {
  try {
    return window.localStorage;
  } catch {
    return null;
  }
}
function wi(e) {
  return e === "large" || e === "standard" || e === "smaller" || e === "compact";
}
function yi() {
  return { countIn: 1, quantize: 16, mode: "replace", mute: !0, thru: !0, stepLength: 8 };
}
function vl(e) {
  const t = yi(), n = typeof e == "object" && e !== null ? e : {}, o = (s, i, r) => i.includes(s) ? s : r;
  return {
    countIn: o(n.countIn, [0, 1, 2], t.countIn),
    quantize: o(n.quantize, [0, 4, 8, 16, 32], t.quantize),
    mode: o(n.mode, ["replace", "merge"], t.mode),
    mute: typeof n.mute == "boolean" ? n.mute : t.mute,
    thru: typeof n.thru == "boolean" ? n.thru : t.thru,
    stepLength: o(n.stepLength, [1, 2, 4, 8, 16], t.stepLength)
  };
}
const bi = "plenio.score-editor.prefs";
function xl() {
  return {
    layout: "review",
    advanced: !1,
    zoom: 1,
    voices: { Vocal: !0, Ins: !0, chords: !0, guide: !0 },
    locks: { ...cl },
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
    sounds: ei(),
    paper: "a4",
    notationSize: "standard",
    record: yi(),
    midiInput: "all"
  };
}
function kl(e) {
  const t = e.layout;
  return t === "text" ? { layout: "text", advanced: e.advanced === !0 } : t === "daw" ? { layout: "daw", advanced: e.advanced === !0 } : t === "both" ? { layout: "review", advanced: !0 } : { layout: "review", advanced: e.advanced === !0 };
}
function _f(e = vi()) {
  const t = xl();
  try {
    const n = e?.getItem(bi);
    if (!n) return t;
    const o = JSON.parse(n);
    return {
      ...kl(o),
      zoom: typeof o.zoom == "number" && o.zoom >= 0.6 && o.zoom <= 1.8 ? o.zoom : t.zoom,
      locks: dl(o.locks),
      fitSurplus: al.includes(o.fitSurplus) ? o.fitSurplus : t.fitSurplus,
      voices: {
        Vocal: o.voices?.Vocal !== !1,
        Ins: o.voices?.Ins !== !1,
        chords: o.voices?.chords !== !1,
        guide: o.voices?.guide !== !1
      },
      speed: typeof o.speed == "number" && o.speed >= 0.25 && o.speed <= 2 ? o.speed : t.speed,
      roll: o.roll !== !1,
      rollZoom: typeof o.rollZoom == "number" && o.rollZoom >= 12 && o.rollZoom <= 240 ? o.rollZoom : t.rollZoom,
      rollHeight: typeof o.rollHeight == "number" && o.rollHeight >= li && o.rollHeight <= ui ? Math.round(o.rollHeight) : t.rollHeight,
      notationShare: typeof o.notationShare == "number" && o.notationShare >= di && o.notationShare <= fi ? o.notationShare : t.notationShare,
      sideWidth: typeof o.sideWidth == "number" && o.sideWidth >= pi && o.sideWidth <= hi ? Math.round(o.sideWidth) : t.sideWidth,
      metronome: o.metronome === !0,
      hear: o.hear === "notes" || o.hear === "source" ? o.hear : t.hear,
      sourceLevel: typeof o.sourceLevel == "number" && o.sourceLevel >= 0 && o.sourceLevel <= 1 ? o.sourceLevel : t.sourceLevel,
      audition: o.audition !== !1,
      rowHeight: typeof o.rowHeight == "number" && o.rowHeight >= 6 && o.rowHeight <= 28 ? Math.round(o.rowHeight) : t.rowHeight,
      follow: o.follow !== !1,
      sung: o.sung !== !1,
      wave: o.wave !== !1,
      sounds: Mc(o.sounds),
      paper: o.paper === "letter" ? "letter" : "a4",
      notationSize: wi(o.notationSize) ? o.notationSize : t.notationSize,
      record: vl(o.record),
      midiInput: typeof o.midiInput == "string" && o.midiInput ? o.midiInput : "all"
    };
  } catch {
    return t;
  }
}
function Mf(e, t = vi()) {
  try {
    t?.setItem(bi, JSON.stringify(e));
  } catch {
  }
}
function vi() {
  try {
    return window.localStorage;
  } catch {
    return null;
  }
}
function xi(e) {
  if (!Array.isArray(e)) return [];
  const t = (n) => typeof n == "string" ? n : "";
  return e.filter((n) => !!n && typeof n == "object").map((n) => ({
    token: t(n.token),
    file: t(n.file),
    title: t(n.title),
    paper: n.paper === "letter" ? "letter" : "a4",
    size: wi(n.size) ? n.size : "standard",
    display_abc: t(n.display_abc)
  })).filter((n) => n.token && n.file && n.display_abc);
}
function Sl(e) {
  return xi(e?.plenio_notation);
}
async function _l(e) {
  const t = await e.fetchApi("/plenio/export/sheet-music/pending", { cache: "no-store" });
  if (!t.ok) return [];
  const n = await t.json().catch(() => ({}));
  return xi(n.jobs);
}
async function Ml(e, t) {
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
let Ko = Promise.resolve();
function El(e) {
  const t = Ko.then(e, e);
  return Ko = t.catch(() => {
  }), t;
}
class $l {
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
        El(() => Ml(s, this.host)).then(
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
      t = await _l(this.host.fetcher);
    } catch {
      return;
    }
    await Promise.all(this.take(t, !0));
  }
}
const ki = "PlenioSeed", Al = 2 ** 32, Si = "plenio_part", Nt = "plenio_seed_hint", Qo = 56, Jo = {
  fresh: { color: "#7a5418", bgcolor: "#3b2a10" },
  keep: { color: "#1f4e6e", bgcolor: "#14304a" }
};
function Tl(e = Math.random) {
  return Math.floor(e() * Al);
}
function Ll(e, t) {
  const n = t.trim() || "result";
  return e ? `🔒 Every run uses this seed again: the same ${n}.` : `🎲 Every run draws a new seed: a new ${n}. Liked it? Switch to 🔒.`;
}
function Re(e, t) {
  return e.widgets?.find((n) => n.name === t);
}
function _i(e) {
  const t = e.inputs?.find((n) => n.name === "seed");
  return t?.link !== void 0 && t?.link !== null;
}
function Gt(e) {
  const t = !!Re(e, "keep_seed")?.value, n = e, o = t ? Jo.keep : Jo.fresh;
  n.color = o.color, n.bgcolor = o.bgcolor;
  const s = Re(e, Nt)?.element;
  s && (s.textContent = Ll(t, String(e.properties?.[Si] ?? ""))), e.setDirtyCanvas?.(!0, !0);
}
function Zo(e, t = Math.random) {
  const n = Re(e, "seed");
  !n || _i(e) || (n.value = Tl(t), n.callback?.(n.value), e.setDirtyCanvas?.(!0, !0));
}
function Cl(e, t = Math.random) {
  const n = Re(e, "seed"), o = Re(e, "keep_seed");
  if (!n || !o) return;
  n.beforeQueued = () => {
    o.value || Zo(e, t);
  }, o.callback = K(o.callback, () => Gt(e));
  const i = e.addWidget?.("button", "🎲 new seed now", null, () => Zo(e, t), { serialize: !1 });
  if (i && (i.serialize = !1), !Re(e, Nt)) {
    const r = document.createElement("div");
    r.className = "plenio-seed-hint";
    const a = e.addDOMWidget(Nt, Nt, r, {
      serialize: !1,
      getValue: () => "",
      setValue: () => {
      },
      // two lines of text and the frontend's margin of 10 px above and below a DOM widget
      getMinHeight: () => Qo,
      getMaxHeight: () => Qo
    });
    a.serialize = !1;
  }
  Gt(e);
}
function Pl(e) {
  const t = e.prototype, n = t.onNodeCreated;
  t.onNodeCreated = function() {
    n?.call(this), Cl(this);
  }, e.prototype.onConfigure = K(e.prototype.onConfigure, function() {
    Gt(this);
  });
}
const Ef = ["computer", "wants", "plan", "downloads", "test", "go"], $f = {
  computer: "This computer",
  wants: "What do you want?",
  plan: "Your plan",
  downloads: "Downloading",
  test: "Test song",
  go: "Go"
}, Nl = "1 · YuE2 · Song", so = [
  {
    id: "cover-art",
    label: "Cover art",
    about: "an image model paints a picture for every song; without it the songs have none",
    components: ["flux2-klein", "flux2-text-encoder", "flux2-vae"]
  },
  { id: "hq", label: "HQ mastering", about: "new highs, less AI shimmer", components: ["audio-sr"] },
  { id: "stems", label: "Stems", about: "vocals, drums, bass and the rest as files of their own", components: ["stems"] }
];
function Af(e, ...t) {
  return so.filter((n) => e.includes(n.id) || t.some((o) => !!o && n.components.includes(o))).map((n) => n.id);
}
function Ot(e) {
  return e > 0 ? e >= 1e9 ? `${(e / 1e9).toFixed(1)} GB` : `${Math.round(e / 1e6)} MB` : "0 MB";
}
function Mi(e) {
  if (e === null || !Number.isFinite(e)) return "";
  const t = Math.max(0, Math.round(e));
  return t >= 3600 ? `${Math.floor(t / 3600)} h ${Math.round(t % 3600 / 60)} min` : t >= 60 ? `${Math.floor(t / 60)} min ${t % 60} s` : `${t} s`;
}
function Ol(e) {
  return e.templates.length ? e.templates : [Nl];
}
function Il(e, t, n, o = {}) {
  const s = new Set(so.filter((r) => n.includes(r.id)).flatMap((r) => r.components)), i = /* @__PURE__ */ new Map();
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
function Tf(e, t, n) {
  const o = so.find((a) => a.id === n)?.components ?? [], s = Il(e, t, [n]).filter((a) => o.includes(a.component));
  if (!s.length) return { state: "unused", line: "" };
  const { files: i, bytes: r } = Rl(s);
  return i ? { state: "missing", line: `${Ot(r)} to download` } : { state: "installed", line: "installed" };
}
function Rl(e) {
  const t = e.filter((n) => !n.variant.installed);
  return {
    files: t.length,
    bytes: t.reduce((n, o) => n + o.variant.bytes, 0),
    nonCommercial: e.filter((n) => n.variant.non_commercial).map((n) => n.title)
  };
}
const Bl = /* @__PURE__ */ new Set(["gated", "pending", "token"]);
function Lf(e, t) {
  if (t?.state === "installed" || e && !t)
    return { status: "Installed ✓", progress: null, detail: "verified", actions: [], tone: "ok" };
  if (!t || t.state === "cancelled")
    return { status: "Not installed", progress: null, detail: "", actions: ["download"], tone: "idle" };
  const n = t.bytes > 0 ? Math.min(1, t.done / t.bytes) : 0, o = `${Ot(t.done)} of ${Ot(t.bytes)}`;
  switch (t.state) {
    case "queued":
      return { status: "Waiting", progress: n, detail: o, actions: ["cancel"], tone: "busy" };
    case "downloading": {
      const s = t.speed > 0 ? ` · ${Ot(t.speed)}/s` : "", i = t.seconds_left !== null ? ` · ${Mi(t.seconds_left)} left` : "";
      return { status: "Downloading", progress: n, detail: `${o}${s}${i}`, actions: ["pause", "cancel"], tone: "busy" };
    }
    case "paused":
      return { status: "Paused", progress: n, detail: o, actions: ["resume", "cancel"], tone: "idle" };
    case "verifying":
      return { status: "Checking the file", progress: 1, detail: "size and SHA-256", actions: [], tone: "busy" };
    case "blocked": {
      const s = t.refusal, i = s && Bl.has(s.kind) ? ["access", "retry"] : ["retry"];
      return { status: "Needs you", progress: n || null, detail: es(s), actions: i, tone: "warn" };
    }
    case "failed":
      return { status: "Failed", progress: null, detail: es(t.refusal), actions: ["retry"], tone: "error" };
    default:
      return { status: t.state, progress: n, detail: o, actions: [], tone: "idle" };
  }
}
function es(e) {
  return e ? e.fix ? `${e.message} ${e.fix}` : e.message : "";
}
function ql(e, t, n) {
  if (e.opened_for === t || !e.templates.length && n.templates.some((s) => s.ready && s.picks.some((i) => !i.optional))) return !1;
  const o = Ol(e);
  return n.templates.some((s) => o.includes(s.template) && !s.ready);
}
function Cf(e, t) {
  return e.done ? "go" : (e.step === "plan" || e.step === "downloads") && t.length && t.every((n) => n.variant.installed) ? "test" : e.step;
}
function Pf(e) {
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
function Nf(e, t = null) {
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
    return { state: "ok", text: `It works ✓${o !== null ? ` - the test song took ${Mi(o)}` : ""}`, audio: s, finding: null };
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
const Of = [
  { label: "Make a song", template: "1 · YuE2 · Song" },
  { label: "Cover a recording", template: "2 · YuE2 · Cover" },
  { label: "A song with MiniMax", template: "3 · MiniMax · Song" },
  { label: "Compose it yourself", template: "5 · YuE2 · DAW" },
  { label: "Master a file", template: "4 · Enhance & Master" }
], _n = "https://github.com/jplenio/Plenio-Music-Production-System", If = [
  { label: "New in 2.0", url: `${_n}/blob/main/CHANGELOG.md` },
  { label: "Tutorials", url: "https://www.youtube.com/playlist?list=PLAFqTtP59fgE" },
  { label: "Documentation", url: `${_n}/blob/main/docs/user/getting-started.md` },
  { label: "Where to report it", url: `${_n}/issues` }
];
function Rf(e, t) {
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
const Mn = "plenio-setup", ts = "Plenio.OpenSetup", Ei = "plenio.download";
async function Dl(e, t) {
  const n = await e.fetchApi("/workflow_templates");
  if (!n.ok) return null;
  const o = await n.json();
  for (const [s, i] of Object.entries(o))
    if (i.includes(t)) return `/workflow_templates/${encodeURIComponent(s)}/${encodeURIComponent(t)}.json`;
  return null;
}
async function zl(e, t) {
  const n = await Dl(e.fetcher, t);
  if (!n) throw new Error(`ComfyUI does not list the template ${t}.`);
  const o = await e.fetcher.fetchApi(n);
  if (!o.ok) throw new Error(`The template ${t} could not be read (${o.status}).`);
  await e.app.loadGraphData?.(await o.json(), !0, !0, t);
}
async function Hl(e) {
  const [t, n] = await Promise.all([
    e.fetchApi("/plenio/setup/state"),
    e.fetchApi("/plenio/setup/plan")
  ]);
  if (!t.ok || !n.ok) return !1;
  const { state: o, version: s } = await t.json(), i = await n.json();
  return ql(o, s, i) ? (await e.fetchApi("/plenio/setup/state", {
    method: "POST",
    headers: { "Content-Type": "application/json" },
    body: JSON.stringify({ opened_for: s })
  }), !0) : !1;
}
function Fl(e) {
  let t = null, n = null;
  const o = /* @__PURE__ */ new Set();
  e.fetcher.addEventListener(Ei, (a) => {
    for (const c of o) c(a.detail);
  });
  const s = {
    fetcher: e.fetcher,
    onDownloads: (a) => (o.add(a), () => o.delete(a)),
    openTemplate: (a) => {
      zl(e, a).catch(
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
    id: Mn,
    icon: "pi pi-box",
    title: "Plenio",
    tooltip: "Plenio Setup: the model files for your card, downloads, your first song",
    type: "custom",
    iconBadge: () => e.lacksFiles() ? "•" : null,
    render: (a) => {
      import("./mount-Cfhi0Y-X.mjs").then(({ mountSetup: c }) => {
        t = c(a, s, n);
      });
    },
    destroy: () => {
      t?.unmount(), t = null;
    }
  });
  const r = (a = null) => {
    n = a, t?.focus(a), i?.sidebarTab?.activeSidebarTabId !== Mn && i?.command?.execute(`Workspace.ToggleSidebarTab.${Mn}`);
  };
  return Hl(e.fetcher).then((a) => {
    a && r();
  }).catch((a) => console.warn("Plenio: Setup could not check the plan", a)), { open: r };
}
const $i = /* @__PURE__ */ new Set(["new song every run", "new cover every run"]), Wl = /* @__PURE__ */ new Set(["one song, stop to review", "one cover, stop to review"]);
function jl(e, t) {
  return $i.has(e) ? !1 : Wl.has(e) ? t.trim() !== "take" : null;
}
function Gl(e, t) {
  let n = 0;
  for (const o of e) {
    if (o.type !== ki || _i(o)) continue;
    const s = jl(t, String(o.properties?.[Si] ?? "")), i = o.widgets?.find((r) => r.name === "keep_seed");
    s === null || !i || !!i.value === s || (i.value = s, Gt(o), n++);
  }
  return n;
}
function Vl(e, t) {
  const n = `${t} seed${t === 1 ? "" : "s"}`;
  return $i.has(e) ? { summary: `${n} now 🎲 new seed`, detail: `"${e}": every run draws all its seeds anew - a new song each time. Switch a seed to 🔒 to keep that part.` } : { summary: `${n} now 🔒 same seed`, detail: `"${e}": the song's draft, plan, arrangement and cover stay while you review it; the take seed still draws anew.` };
}
function Ul(e, t) {
  const n = e.widgets?.find((o) => o.name === "mode");
  n && (n.callback = K(n.callback, (o) => {
    const s = e.graph, i = String(o ?? n.value ?? ""), r = Gl(s?.nodes ?? s?._nodes ?? [], i);
    if (r) {
      const a = Vl(i, r);
      t(a.summary, a.detail);
    }
  }));
}
const Yl = "PlenioSongSheet";
function it(e) {
  return e.widgets?.find((t) => t.name === "sheet_state") ?? null;
}
function Ai(e, t) {
  const n = e.inputs?.[t]?.link;
  if (n == null) return null;
  try {
    const o = e.graph, s = o?.links, i = o?.getLink?.(n) ?? (s instanceof Map ? s.get(n) : s?.[String(n)]);
    return i && o?.getNodeById ? o.getNodeById(i.origin_id) ?? null : e.getInputNode?.(t) ?? null;
  } catch {
    return null;
  }
}
function Ti(e, t) {
  const n = (e.inputs ?? []).findIndex((o) => o.name === t && o.link != null);
  return n < 0 ? null : Ai(e, n);
}
function Li(e, t) {
  const n = Ti(e, t);
  return n && (n.comfyClass ?? n.type) === Yl && it(n) ? n : null;
}
function Xl(e) {
  return Li(e, "context_lyrics");
}
function Kl(e) {
  return Li(e, "context_score");
}
function Ql(e, t, n) {
  const o = [], s = Ti(t, n);
  s && o.push(s);
  const i = /* @__PURE__ */ new Set();
  for (; o.length && i.size < 1e3; ) {
    const r = o.shift(), a = String(r.id);
    if (!i.has(a)) {
      if (i.add(a), r === e || a === String(e.id)) return !0;
      (r.inputs ?? []).forEach((c, l) => {
        const d = Ai(r, l);
        d && o.push(d);
      });
    }
  }
  return !1;
}
function Jl(e, t, n) {
  const o = Xl(e), s = t?.context?.lyrics;
  if (!o || !s) return null;
  const i = o.title || "Song Sheet", r = $e(it(o)?.value), a = r?.docs.lyrics?.text ?? n(String(o.id))?.docs.lyrics?.upstream ?? null;
  let c = null;
  return r === null ? c = `The state of ${i} is unreadable - open that sheet and apply it first.` : a !== null && Ee(a) !== Ee(s) && (c = `The lyrics in ${i} changed after the last run. Run the workflow again; then they can follow the sections.`), { owner: o, target: { title: i, blocked: c, replans: Ql(o, e, "score") } };
}
function Zl(e, t, n) {
  const o = it(e);
  if (!o) return;
  const s = $e(o.value) ?? Qt();
  o.value = Je(Is(s, n, [{ kind: "lyrics", text: t, intent: "keep" }])), e.setDirtyCanvas?.(!0, !0);
}
function eu(e, t, n) {
  const o = Kl(e), s = t?.context?.score;
  if (!o || !s) return null;
  const i = o.title || "Song Sheet", r = $e(it(o)?.value), a = r?.docs.score?.text ?? n(String(o.id))?.docs.score?.upstream ?? null;
  let c = null;
  return r === null ? c = `The state of ${i} is unreadable - open that sheet and apply it first.` : a !== null && Ee(a) !== Ee(s) && (c = `The score in ${i} changed after the last run. Run the workflow again; then it can be edited here.`), { owner: o, target: { title: i, blocked: c } };
}
function tu(e, t) {
  const n = String(e.widgets?.find((o) => o.name === "review")?.value ?? "continue");
  return n === "as the brief says" ? t?.review ?? "continue" : n;
}
async function nu(e, t, n, o = null) {
  const s = it(e);
  if (!s) return null;
  const i = $e(s.value) ?? Qt(), r = Is(i, n, [{ kind: "score", text: t, intent: "keep" }]);
  if (s.value = Je(r), e.setDirtyCanvas?.(!0, !0), !o || !n) return r;
  try {
    const a = await Qi(o.fetcher, {
      sheet_state: r,
      upstream: Xr(n),
      owned: n.owned,
      review: tu(e, n),
      engine: n.engine,
      instrumental: n.instrumental,
      context: n.context,
      target_seconds: n.target_seconds ?? null,
      sparse: n.sparse ?? !1
    });
    if (!!a.findings.some((d) => d.severity === "error") || !a.fingerprint) return r;
    const l = Yr(r, a.fingerprint);
    return s.value = Je(l), e.setDirtyCanvas?.(!0, !0), l;
  } catch {
    return r;
  }
}
const ou = {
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
function su(e) {
  return e.properties?.plenio_editor_layout === "daw" ? "daw" : (e.inputs ?? []).some((n) => n.name === "score" && n.link != null) ? "score" : "text";
}
let ns = !1;
function iu(e, t) {
  return ns ? !1 : (ns = !0, (globalThis.requestIdleCallback?.bind(globalThis) ?? ((o) => setTimeout(o, 2e3)))(() => {
    e().catch(() => {
    });
  }, { timeout: 1e4 }), !0);
}
const Ci = "PLENIO_SHEET_STATE", os = 128;
let It = null, Pi = null;
function ru(e) {
  Pi = e;
}
function au(e) {
  It = e;
}
const cu = (e, t, n) => {
  let o = typeof n?.[1]?.default == "string" ? n[1].default : "";
  iu(() => import("./open-CZiR2G9n.mjs"));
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
    const u = su(e);
    if (u === l) return;
    l = u;
    const k = ou[u];
    r.dataset.kind = u, r.title = `${k.name} - opens the Song Sheet editor (${k.what.toLowerCase()})`, r.querySelector(".icon").innerHTML = k.icon, r.querySelector(".name").textContent = k.name, r.querySelector(".what").textContent = k.what;
  }, f = () => {
    d();
    const u = Le(String(e.id)), k = qn(e);
    i.textContent = Vr($e(o)) + (u && k !== "approved" ? ` · ${u.status}` : ""), a.textContent = cc(k), a.dataset.state = k ?? "";
    const C = c ? null : e.widgets?.find((y) => y.name === "review");
    if (C) {
      c = !0;
      const y = C.callback;
      C.callback = (b) => {
        y?.(b), f();
      };
    }
  }, m = e.addDOMWidget(t, Ci, s, {
    getValue: () => o,
    setValue: (u) => {
      o = typeof u == "string" ? u : "", f();
    },
    // two rows, always: the frontend lays a DOM widget out once, so a height that changes later is cut;
    // it also keeps a 10 px margin above and below the element (68 - 20 = the rows' 48 px)
    getMinHeight: () => os,
    getMaxHeight: () => os
  });
  r.addEventListener("click", (u) => {
    u.stopPropagation(), g().catch((k) => {
      console.error("Plenio: the Song Sheet editor could not open", k), i.textContent = `The editor could not open: ${k instanceof Error ? k.message : String(k)}`;
    });
  });
  async function g() {
    const u = $e(o);
    u === null && (i.textContent = "The stored state is unreadable; it will be replaced when you apply.");
    const k = Le(String(e.id)), y = (e.inputs ?? []).filter((X) => X.link != null).map((X) => X.name), b = u ?? { schema: "plenio.sheet_state/1", docs: {} }, _ = k?.owned ?? Rs(y, b), M = String(e.widgets?.find((X) => X.name === "review")?.value ?? "continue"), P = M === "as the brief says" ? k?.review ?? "continue" : M, E = () => Qn(import.meta.url, Jn), { openSheetDialog: G } = await Pe(() => import("./open-CZiR2G9n.mjs"), E), { parseGuide: B, serializeGuide: x } = await Pe(() => import("./tracks-ClAVjvds.mjs"), E), { parseShift: T, parseSpans: R } = await Pe(() => Promise.resolve().then(() => zc), E), { parseBarSources: N } = await Pe(() => import("./barSources-Cq3VGvmq.mjs"), E);
    if (!It) throw new Error("Plenio: API not initialised");
    let H = null;
    try {
      H = Jl(e, k, Le);
    } catch (X) {
      console.warn("Plenio: the lyrics sheet of this score was not found", X);
    }
    let F = null;
    try {
      F = eu(e, k, Le);
    } catch (X) {
      console.warn("Plenio: the score sheet of these lyrics was not found", X);
    }
    const D = It, z = F?.owner ?? e;
    G({
      title: e.title || "Song Sheet",
      state: b,
      payload: k,
      asrNote: Ya(k?.docs.lyrics?.upstream_sha256),
      owned: _.length ? _ : [...ot],
      review: P,
      fetcher: It,
      // a template's choice of the score editor's layout (review, text; daw with the DAW template)
      layout: typeof e.properties?.plenio_editor_layout == "string" ? e.properties.plenio_editor_layout : null,
      // the Guide track (playback and MIDI only), kept in the node's properties with the workflow
      guide: B(e.properties?.plenio_guide),
      // the lyrics lines placed by hand in the lyrics lane, kept like the Guide notes
      lyricSpans: R(e.properties?.plenio_lyric_spans),
      // how far a cover's source recording is moved against the bars (the beat grid corrected by hand)
      sourceShift: T(e.properties?.plenio_source_shift),
      barSources: N(z.properties?.plenio_bar_sources),
      lyricsTarget: H?.target ?? null,
      scoreTarget: F?.target ?? null,
      onApply: (X, at, We, Z, ct, Te) => {
        const tn = String(m.value ?? ""), nn = Bn(e);
        if (m.value = Je(X), e.properties = {
          ...e.properties ?? {},
          plenio_guide: x(at),
          plenio_lyric_spans: (Te?.lyricSpans ?? []).map((he) => [...he]),
          plenio_source_shift: Te?.sourceShift ?? 0
        }, Te?.barSources && !F?.target.blocked && (z.properties = { ...z.properties ?? {}, plenio_bar_sources: Te.barSources }), ct ? Ie(e, "approved") : String(m.value) !== tn && v(e), We !== null && H && !H.target.blocked && (Zl(H.owner, We, Le(String(H.owner.id))), v(H.owner)), Z && F && !F.target.blocked) {
          const he = F.owner;
          nu(he, Z.text, Le(String(he.id)), Z.approved ? { fetcher: D } : null).then(
            (je) => {
              je?.review?.approved_fingerprint ? Ie(he, "approved") : v(he);
            }
          );
        }
        e.setDirtyCanvas?.(!0, !0), Xs(nn, ct, !0) && Pi?.(e);
      }
    });
  }
  function v(u) {
    Bn(u) === "approved" && Ie(u, null);
  }
  const S = [
    Va((u) => {
      u === String(e.id) && f();
    }),
    dc((u) => {
      (u === null || u === e) && f();
    })
  ], $ = e.onDrawForeground;
  e.onDrawForeground = function(u) {
    $?.call(this, u), d();
  };
  const U = e.onRemoved;
  return e.onRemoved = function() {
    for (const u of S) u();
    U?.call(this);
  }, f(), { widget: m };
}, Ni = "PLENIO_FINISH_SWITCH", lu = "plenio_switch", ss = 148, Be = 0, zn = 4, En = [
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
    locked: "Its image model is not installed (optional) · click for Plenio Setup",
    // a picture: frame, sun and hills
    icon: '<svg viewBox="0 0 24 24" aria-hidden="true"><rect x="3" y="4" width="18" height="16" rx="2.5" fill="none" stroke="currentColor" stroke-width="2"/><circle cx="9" cy="9.5" r="1.8"/><path d="M4.5 18l5-5.5 3.5 3.5 2.5-2.5 4 4.5z"/></svg>'
  }
];
function uu(e) {
  return e?.nodes ?? e?._nodes ?? [];
}
function en(e) {
  return uu(e).filter((t) => t.properties?.[lu] === "cover");
}
function bt(e) {
  const t = en(e);
  return t.length ? t.some((n) => (n.mode ?? Be) === Be) : null;
}
function io(e, t) {
  for (const n of en(e)) n.mode = t ? Be : zn;
  e?.setDirtyCanvas?.(!0, !0);
}
let tt = null;
const is = /* @__PURE__ */ new WeakSet();
function du(e) {
  tt = e;
}
function Vt(e) {
  const t = en(e);
  return t.length > 0 && tt?.lacks(t) === !0;
}
function rt(e) {
  const t = en(e), n = t.length ? tt?.lacks(t) ?? null : null;
  let o = !1;
  for (const s of n === null ? [] : t)
    n && (s.mode ?? Be) === Be ? (s.mode = zn, is.add(s), o = !0) : !n && is.delete(s) && s.mode === zn && (s.mode = Be, o = !0);
  o && e?.setDirtyCanvas?.(!0, !0), pu();
}
async function fu(e) {
  await tt?.refresh(), Vt(e) ? tt?.open() : io(e, !0), rt(e);
}
function rs(e) {
  return e === !0 || typeof e == "string" && ["true", "1", "on"].includes(e.trim().toLowerCase());
}
const Hn = /* @__PURE__ */ new Set();
function pu() {
  for (const e of Hn) e();
}
const hu = (e, t, n) => {
  let o = rs(n?.[1]?.default);
  const s = e, i = document.createElement("div");
  i.className = "plenio-switches";
  const r = /* @__PURE__ */ new Map();
  for (const g of En) {
    const v = document.createElement("button");
    v.type = "button", v.className = "plenio-switch", v.dataset.switch = g.id, v.innerHTML = `<span class="icon">${g.icon}</span><span class="text"><span class="name"></span><span class="what"></span></span><span class="pill"></span>`, v.addEventListener("click", (S) => {
      S.stopPropagation(), g.id === "hq" ? (o = !o, l.value = o, l.callback?.(o)) : Vt(s.graph) ? fu(s.graph) : io(s.graph, !bt(s.graph)), c();
    }), r.set(g.id, v), i.append(v);
  }
  function a(g, v, S = !1) {
    const $ = r.get(g.id);
    if (!$) return;
    const U = S && g.locked || (v ? g.on : g.off);
    $.hidden = v === null, $.classList.toggle("on", !!v), $.classList.toggle("locked", S), $.setAttribute("aria-pressed", String(!!v)), $.title = `${g.name}: ${v ? "on" : "off"} - ${U}${S ? "" : ` - click to switch it ${v ? "off" : "on"}`}`, $.querySelector(".name").textContent = g.name, $.querySelector(".what").textContent = U, $.querySelector(".pill").textContent = v ? "ON" : "OFF";
  }
  function c() {
    a(En[0], o), a(En[1], bt(s.graph), Vt(s.graph));
  }
  const l = e.addDOMWidget(t, Ni, i, {
    getValue: () => o,
    setValue: (g) => {
      o = rs(g), c();
    },
    getMinHeight: () => ss,
    getMaxHeight: () => ss
  });
  Hn.add(c);
  let d = bt(s.graph);
  const f = e.onDrawForeground;
  e.onDrawForeground = function(g) {
    f?.call(this, g);
    const v = bt(s.graph);
    v !== d && (d = v, rt(s.graph));
  };
  const m = e.onRemoved;
  return e.onRemoved = function() {
    Hn.delete(c), m?.call(this);
  }, c(), { widget: l };
}, mu = [{ id: "draft", name: "Draft", text: "The fastest way to hear an idea", icon: "bolt", fields: {}, studio: { fields: { abc_loop: 1, yue2_steps: 16, lyrics_fidelity: "standard", "finish.hq_mastering": !1 } } }, { id: "standard", name: "Standard", text: "What the templates do - a good song in a few minutes", icon: "music", fields: {}, studio: { fields: { abc_loop: 3, yue2_steps: 32, lyrics_fidelity: "standard", "finish.hq_mastering": !1 } } }, { id: "high", name: "High Quality", text: "A cleaner take, and the better of two for the words - takes about twice as long", icon: "star", fields: {}, studio: { fields: { abc_loop: 3, yue2_steps: 48, lyrics_fidelity: "high - best of 2 takes", "finish.hq_mastering": !1 } } }, { id: "ultra", name: "Ultra (experimental)", text: "Everything at its most careful, with HQ mastering - takes longest", icon: "layers", fields: {}, studio: { fields: { abc_loop: 4, yue2_steps: 64, lyrics_fidelity: "highest - best of 3 takes", "finish.hq_mastering": !0 } } }], gu = [{ id: "best", name: "Best quality", text: "HQ mastering, cover art, the best of three takes for the words, FLAC and MP3 - takes longest", icon: "star", fields: {}, studio: { fields: { "finish.hq_mastering": !0, "finish.cover_art": !0, lyrics_fidelity: "highest - best of 3 takes" }, release: { flac: !0, mp3: !0 } } }, { id: "party", name: "Party - fast", text: "About 1:30 with cover art, ready in a few minutes", icon: "live", fields: { length: "short (about 1:30)" }, studio: { fields: { "finish.hq_mastering": !1, "finish.cover_art": !0, lyrics_fidelity: "standard" } } }, { id: "sketch", name: "Quick sketch", text: "About 1:00, no cover art - the fastest way to hear an idea", icon: "bolt", fields: { length: "very short (about 1:00)" }, studio: { fields: { "finish.hq_mastering": !1, "finish.cover_art": !1, lyrics_fidelity: "standard" } } }, { id: "full", name: "Full song", text: "About 3:00, HQ mastering, cover art, the better of two takes", icon: "music", fields: { length: "standard (about 3:00)" }, studio: { fields: { "finish.hq_mastering": !0, "finish.cover_art": !0, lyrics_fidelity: "high - best of 2 takes" } } }, { id: "takes", name: "Three takes", text: "One song, sung and played three times - keep the take you like best", icon: "layers", fields: {}, studio: { fields: { "finish.cover_art": !0 } }, takes: 3 }, { id: "instrumental", name: "Instrumental", text: "No singing - for the background, a video, a game", icon: "wave", fields: { vocals: "instrumental" }, studio: { fields: { "finish.cover_art": !0 } } }], as = {
  presets: mu,
  legacy: gu
}, wu = "PlenioPreset", Ut = "none", yu = "Performance Preset", bu = Object.fromEntries(
  [...as.presets, ...as.legacy].map((e) => [e.id, e.name])
);
function vu(e, t, n) {
  const o = [];
  for (const s of t) {
    if (s.switch) {
      n(s.switch, !!s.value) !== !1 && o.push(s.field);
      continue;
    }
    if (s.node === void 0 || !s.input) continue;
    const r = (e.getNodeById?.(s.node) ?? e.nodes?.find((a) => a.id === s.node))?.widgets?.find((a) => a.name === s.input);
    r && r.value !== s.value && (r.value = s.value, r.callback?.(s.value), o.push(s.field));
  }
  return o;
}
function xu(e, t, n) {
  for (const o of t) {
    if (o.switch || o.node === void 0 || !o.input) continue;
    const i = (e.getNodeById?.(o.node) ?? e.nodes?.find((r) => r.id === o.node))?.widgets?.find((r) => r.name === o.input);
    if (i && i.value !== o.value) return !0;
  }
  return !1;
}
function ku(e, t, n) {
  const o = !e || e === "Preset" ? yu : e;
  return !t || t === Ut ? o : `${o} · ${bu[t] ?? t}${n ? " (modified)" : ""}`;
}
const Oi = /* @__PURE__ */ new Map();
function Su(e) {
  return Oi.get(e);
}
const $n = /* @__PURE__ */ new Map();
function Ii(e, t) {
  let n = $n.get(t);
  return n || (n = e.fetchApi(`/plenio/presets?template=${encodeURIComponent(t)}`).then(async (o) => o.ok ? (await o.json()).changes ?? {} : {}).then((o) => (Oi.set(t, o), o)), $n.set(t, n), n.catch(() => $n.delete(t))), n;
}
const nt = "plenio.stem_mix/1", qe = "rest", _u = ["reverb", "delay"], Ri = -60, Mu = 12;
function Eu() {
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
function Bi(e) {
  const t = Eu();
  return e.gain_db === t.gain_db && e.mute === t.mute && e.solo === t.solo && e.compression === t.compression && e.muted.length === 0 && e.reverb === t.reverb && e.delay === t.delay && e.save === t.save;
}
const $u = ["vocals", "drums", "bass", "other"];
function Au() {
  return [...$u, qe];
}
function Tu(e) {
  if (typeof e != "string" || !e.trim()) return { schema: nt, strips: {} };
  try {
    const t = JSON.parse(e);
    return t?.schema !== nt || typeof t.strips != "object" || t.strips === null ? null : t;
  } catch {
    return null;
  }
}
function Lu(e) {
  const t = {};
  for (const o of Object.keys(e.strips)) {
    if (!o || Bi(ue(e, o))) continue;
    const s = {}, i = ue(e, o);
    i.gain_db && (s.gain_db = i.gain_db), i.mute && (s.mute = !0), i.solo && (s.solo = !0), i.compression && (s.compression = i.compression), i.muted.length && (s.muted = i.muted), i.reverb && (s.reverb = i.reverb), i.delay && (s.delay = i.delay), i.save && (s.save = !0), t[o] = s;
  }
  const n = { schema: nt, strips: t };
  return e.reverb && Object.keys(e.reverb).length && (n.reverb = e.reverb), e.delay && Object.keys(e.delay).length && (n.delay = e.delay), JSON.stringify(n);
}
function Yt(e, t, n) {
  const o = { ...e.strips };
  return Bi(n) ? delete o[t] : o[t] = n, { ...e, strips: o };
}
function Cu(e, t, n) {
  const o = n.some((i) => ue(e, i).solo), s = ue(e, t);
  return o ? s.solo : !s.mute;
}
function cs(e) {
  return e <= Ri ? "-∞" : `${e > 0 ? "+" : ""}${e.toFixed(1)}`;
}
function Pu(e, t = null) {
  const n = e.filter((s) => Array.isArray(s) && s.length === 2 && Number.isFinite(s[0]) && Number.isFinite(s[1])).map((s) => [Math.max(0, Math.min(s[0], s[1])), Math.max(s[0], s[1])]).filter((s) => s[1] - s[0] > 1e-6).sort((s, i) => s[0] - i[0]), o = [];
  for (const s of n) {
    const i = o[o.length - 1];
    i && s[0] <= i[1] + 1e-6 ? i[1] = Math.max(i[1], s[1]) : o.push([...s]);
  }
  return t !== null && t > 0 ? o.map(([s, i]) => [Math.min(s, t), Math.min(i, t)]).filter(([s, i]) => i - s > 1e-6) : o;
}
function Nu(e, t, n) {
  return Pu([...e, [t, n]]);
}
function Ou(e, t) {
  return e.findIndex(([n, o]) => n <= t && t <= o);
}
function Iu(e, t) {
  return t < 0 ? e : e.filter((n, o) => o !== t);
}
function Ru(e, t, n, o) {
  const s = ue(e, t);
  return Yt(e, t, { ...s, muted: Nu(s.muted, n, o) });
}
function Bu(e, t, n) {
  const o = ue(e, t), s = Ou(o.muted, n);
  return s < 0 ? e : Yt(e, t, { ...o, muted: Iu(o.muted, s) });
}
function qu(e) {
  const t = e?.plenio_stems, n = t?.[t.length - 1];
  if (!n?.peaks) return {};
  const o = {};
  for (const [s, i] of Object.entries(n.peaks))
    Array.isArray(i) && i.length && (o[s] = i.map((r) => Math.abs(Number(r) || 0)));
  return o;
}
function Du(e, t, n = 200) {
  const o = e[t];
  return o?.length ? o.length === n ? o : Array.from({ length: n }, (s, i) => o[Math.floor(i * o.length / n)] ?? 0) : new Array(n).fill(0);
}
function ls(e, t) {
  const o = (Array.isArray(t?.stems) && t.stems.length ? t.stems : Au()).filter((i) => i !== qe), s = Object.keys(e?.strips ?? {}).filter((i) => i !== qe && !o.includes(i));
  return [...o, ...s, qe];
}
const us = "plenio_stem_mixer", ds = "mix", we = 200, zu = ["room", "plate", "hall"];
function j(e, t, n) {
  const o = document.createElement(e);
  return t && (o.className = t), n !== void 0 && (o.textContent = n), o;
}
function vt(e, t, n, o, s) {
  const i = j("input");
  return i.type = "range", i.min = String(e), i.max = String(t), i.step = String(n), i.value = String(o), i.setAttribute("aria-label", s), i;
}
function Hu(e) {
  const t = j("div", "plenio-mix"), n = j("div", "plenio-mix-strips"), o = j("div", "plenio-mix-buses"), s = j("div", "plenio-mix-info"), i = j("div", "plenio-mix-advanced");
  t.append(n, o, i, s);
  let r = {
    mix: { schema: nt, strips: {} },
    // the documented stems are there before the first run (owner's request, 2026-09-28); a separation
    // replaces them with what the model actually produced
    names: ls(null, null),
    peaks: {},
    seconds: 0
  }, a = !1;
  const c = () => e.widgets?.find((y) => y.name === ds);
  function l(y, { draw: b = !0 } = {}) {
    const _ = c();
    if (!_) return;
    const M = Lu(y);
    _.value = M, _.callback?.(M), r = { ...r, mix: y }, b && g();
  }
  function d(y, b, _ = {}) {
    l(Yt(r.mix, y, { ...ue(r.mix, y), ...b }), _);
  }
  function f(y, b, _, M = {}) {
    const P = ue(r.mix, y);
    let E = Yt(r.mix, y, { ...P, [b]: _ });
    _ > 0 && !(E[b] && Object.keys(E[b]).length) && (E = b === "reverb" ? { ...E, reverb: { preset: "room" } } : { ...E, delay: { time_ms: 375, feedback: 0.35, lowpass_hz: 4e3 } }), l(E, M);
  }
  function m(y, b, _) {
    const M = { ...r.mix[y] ?? {} };
    l({ ...r.mix, [y]: { ...M, [b]: _ } });
  }
  function g() {
    n.replaceChildren();
    const y = r.names;
    for (const b of r.names) {
      const _ = ue(r.mix, b), M = j("div", "plenio-mix-strip");
      M.dataset.strip = b;
      const P = j("span", "name", b === qe ? `${b} (missed)` : b);
      P.title = b === qe ? "What the separator missed: keeps a neutral mix exact" : "";
      const E = vt(Ri, Mu, 0.5, _.gain_db, `${b} gain`), G = j("span", "gain", `${cs(_.gain_db)} dB`);
      E.addEventListener("input", () => {
        G.textContent = `${cs(Number(E.value))} dB`, d(b, { gain_db: Number(E.value) }, { draw: !1 });
      }), E.addEventListener("change", () => d(b, { gain_db: Number(E.value) }));
      const B = j("button", _.mute ? "toggle active" : "toggle", "M");
      B.setAttribute("aria-label", `${b} mute`), B.addEventListener("click", (D) => {
        D.stopPropagation(), d(b, { mute: !_.mute });
      });
      const x = j("button", _.solo ? "toggle active" : "toggle", "S");
      x.setAttribute("aria-label", `${b} solo`), x.addEventListener("click", (D) => {
        D.stopPropagation(), d(b, { solo: !_.solo });
      });
      const T = vt(0, 1, 0.05, _.compression, `${b} compression`);
      T.title = "Compression amount: one knob for the master compressor (threshold and ratio)", T.addEventListener("input", () => d(b, { compression: Number(T.value) }, { draw: !1 })), T.addEventListener("change", () => d(b, { compression: Number(T.value) }));
      const R = _u.map((D) => {
        const z = vt(0, 1, 0.05, _[D], `${b} ${D} send`);
        return z.title = `${D} send: how much of this stem goes to the shared ${D} bus`, z.addEventListener("input", () => f(b, D, Number(z.value), { draw: !1 })), z.addEventListener("change", () => f(b, D, Number(z.value))), z;
      }), N = j("button", _.save ? "toggle active" : "toggle", "save");
      N.setAttribute("aria-label", `${b} save as its own file`), N.setAttribute("aria-pressed", String(_.save)), N.title = 'Save this stem as its own 24-bit FLAC file on the next run - next to the song, in the folder "<name>-stems" (without an Export Release: output/plenio/stems); its gain, compression and muted ranges are applied, mute/solo and the buses are not', N.addEventListener("click", (D) => {
        D.stopPropagation(), d(b, { save: !_.save });
      });
      const H = Cu(r.mix, b, y);
      M.classList.toggle("silent", !H);
      const F = j("canvas", "plenio-mix-wave");
      F.width = we, F.height = 26, F.setAttribute("aria-label", `${b} waveform (drag to mute a time range)`), v(F, _, Du(r.peaks, b, we)), F.addEventListener("pointerdown", (D) => S(D, F, b)), M.append(
        P,
        E,
        G,
        B,
        x,
        j("span", "label", "comp"),
        T,
        j("span", "label", "verb"),
        R[0],
        j("span", "label", "delay"),
        R[1],
        N,
        F
      ), n.append(M);
    }
    $(), s.textContent = r.seconds ? `last run: ${r.seconds.toFixed(1)} s - drag on a strip to mute a time range, click a range to remove it` : "no run yet: the strips show the documented stems (vocals, drums, bass, other and the residual rest); Separate Stems fills them", e.setDirtyCanvas?.(!0, !0);
  }
  function v(y, b, _) {
    const M = y.getContext("2d");
    if (!M) return;
    M.clearRect(0, 0, we, y.height);
    const P = y.height / 2;
    M.strokeStyle = "rgba(180, 190, 205, 0.8)", M.beginPath();
    for (let E = 0; E < _.length; E++) {
      const G = Math.max(1, _[E] * (P - 1));
      M.moveTo(E + 0.5, P - G), M.lineTo(E + 0.5, P + G);
    }
    M.stroke(), M.fillStyle = "rgba(224, 104, 94, 0.35)", M.strokeStyle = "rgba(224, 104, 94, 0.9)";
    for (const [E, G] of b.muted) {
      const B = Math.max(0, Math.min(we, E / Math.max(r.seconds, 1e-6) * we)), x = Math.max(0, Math.min(we, G / Math.max(r.seconds, 1e-6) * we));
      M.fillRect(B, 0, Math.max(1, x - B), y.height), M.strokeRect(B + 0.5, 0.5, Math.max(1, x - B) - 1, y.height - 1);
    }
  }
  function S(y, b, _) {
    if (y.preventDefault(), y.stopPropagation(), !r.seconds) return;
    const M = b.getBoundingClientRect(), P = (R) => Math.max(0, Math.min(1, (R - M.left) / (M.width || we))) * r.seconds, E = P(y.clientX);
    if (ue(r.mix, _).muted.some(([R, N]) => R <= E && E <= N)) {
      l(Bu(r.mix, _, E));
      return;
    }
    let B = E;
    const x = (R) => {
      B = P(R.clientX);
    }, T = () => {
      window.removeEventListener("pointermove", x), window.removeEventListener("pointerup", T), l(Ru(r.mix, _, Math.min(E, B), Math.max(E, B)));
    };
    window.addEventListener("pointermove", x), window.addEventListener("pointerup", T);
  }
  function $() {
    o.replaceChildren();
    const y = { preset: "room", ...r.mix.reverb ?? {} }, b = { time_ms: 375, feedback: 0.35, ...r.mix.delay ?? {} }, _ = j("select");
    _.setAttribute("aria-label", "Reverb preset"), _.title = "The room the reverb bus adds; the amount per stem is its verb send";
    for (const E of zu) _.append(new Option(E, E));
    _.value = String(y.preset ?? "room"), _.addEventListener("change", () => m("reverb", "preset", _.value));
    const M = j("input");
    M.type = "number", M.value = String(b.time_ms ?? 375), M.setAttribute("aria-label", "Delay time in ms"), M.title = "Delay time in ms: where the first echo of the delay bus sits", M.addEventListener("change", () => m("delay", "time_ms", Number(M.value)));
    const P = vt(0, 0.8, 0.05, Number(b.feedback ?? 0.35), "Delay feedback");
    P.title = "Delay feedback: how much of each echo returns into the delay line", P.addEventListener("input", () => m("delay", "feedback", Number(P.value))), o.append(
      j("span", "label", "reverb bus"),
      _,
      j("span", "label", "delay bus"),
      M,
      j("span", "label", "ms, feedback"),
      P
    ), o.style.display = "flex";
  }
  const U = e.addDOMWidget(us, us, t, {
    serialize: !1,
    getValue: () => "",
    setValue: () => {
    },
    getMinHeight: () => 260,
    getMaxHeight: () => 620
  });
  U.serialize = !1;
  const u = e.widgets?.find((y) => y.name === ds), k = j("button", "toggle", "JSON");
  k.title = "Show or hide the raw mixer value", k.addEventListener("click", (y) => {
    y.stopPropagation(), a = !a, k.classList.toggle("active", a), u && (u.plenioHidden = !a, a ? delete u.computeSize : u.computeSize = () => [0, -4]), e.setDirtyCanvas?.(!0, !0);
  }), i.append(j("span", "label", "Advanced"), k), u && (u.plenioHidden = !0, u.computeSize = () => [0, -4]);
  function C() {
    const y = Tu(c()?.value);
    r = { ...r, mix: y ?? { schema: nt, strips: {} } }, y || (s.textContent = "the mixer value is not readable; it will be replaced on the next edit"), g();
  }
  return C(), {
    showExecuted(y) {
      const b = y?.plenio_stems?.at(-1), _ = qu(y), M = ls(r.mix, b ?? null);
      r = { ...r, names: M, peaks: _, seconds: Number(b?.seconds ?? r.seconds) || 0 }, C();
    }
  };
}
const Fn = "plenio-tip", fs = 12, xt = 8;
function Fu(e, t, n, o) {
  let s = e.right + fs;
  if (s + n.width > o.width - xt && (s = e.left - fs - n.width), s < xt) return null;
  const i = Math.max(xt, Math.min(t - 14, o.height - xt - n.height));
  return { x: s, y: i };
}
function Wu(e) {
  return !!e && (String(e.type ?? "").startsWith("Plenio") || String(e.title ?? "").startsWith("Plenio"));
}
const ju = 30;
function Gu(e) {
  const t = e.node_over, n = e.ds, o = e.canvas;
  if (!t || !n || !o) return null;
  const s = o.getBoundingClientRect(), i = t.flags?.collapsed ? 0 : t.size[1];
  return {
    left: s.left + (t.pos[0] + n.offset[0]) * n.scale,
    top: s.top + (t.pos[1] - ju + n.offset[1]) * n.scale,
    right: s.left + (t.pos[0] + t.size[0] + n.offset[0]) * n.scale,
    bottom: s.top + (t.pos[1] + i + n.offset[1]) * n.scale
  };
}
function Vu(e) {
  const t = document.body, n = () => t.classList.remove(Fn);
  let o = 0, s = null;
  const i = (a) => {
    const c = e();
    if (a.style.display === "none" || !a.textContent?.trim() || !c || !Wu(c.node_over)) return n();
    const l = Gu(c), d = a.getBoundingClientRect(), f = l && Fu(l, o, d, { width: window.innerWidth, height: window.innerHeight });
    if (!f) return n();
    const m = a.offsetParent?.getBoundingClientRect() ?? { left: 0, top: 0 };
    t.style.setProperty("--plenio-tip-x", `${Math.round(f.x - m.left)}px`), t.style.setProperty("--plenio-tip-y", `${Math.round(f.y - m.top)}px`), t.classList.add(Fn);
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
const Uu = `
body.${Fn} .node-tooltip { left: var(--plenio-tip-x) !important; top: var(--plenio-tip-y) !important;
  transform: none !important; }
`, Yu = `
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
.plenio-switch.locked { border-style: dashed; }
.plenio-switch.locked .icon, .plenio-switch.locked .name, .plenio-switch.locked .pill { opacity: .55; }
.plenio-seed-hint { font: 11px/1.35 var(--font-family, sans-serif); color: var(--descrip-text, #aaa); padding: 2px 6px; white-space: normal; overflow-wrap: anywhere;
  overflow: hidden; }
` + Uu;
function Xu() {
  if (document.getElementById("plenio-styles")) return;
  const e = document.createElement("style");
  e.id = "plenio-styles", e.textContent = Yu, document.head.append(e);
}
function Wn(e) {
  return e.replace(/&/g, "&amp;").replace(/</g, "&lt;").replace(/>/g, "&gt;").replace(/"/g, "&quot;").replace(/'/g, "&#39;");
}
function kt(e) {
  return Wn(e).replace(/`([^`]+)`/g, "<code>$1</code>").replace(/\*\*([^*]+)\*\*/g, "<strong>$1</strong>").replace(/\[([^\]]+)\]\((https:\/\/[^\s()]+)\)/g, '<a href="$2" target="_blank" rel="noopener noreferrer">$1</a>');
}
function Ku(e) {
  const t = e.trim().replace(/^\|/, "").replace(/\|$/, "").split("|").map((n) => n.trim());
  return t.every((n) => /^:?-{3,}:?$/.test(n)) ? null : t;
}
function Qu(e) {
  const t = [];
  let n = !1, o = null, s = null;
  const i = () => {
    n && (t.push("</ul>"), n = !1);
  }, r = () => {
    if (s) {
      const [a, ...c] = s, l = (d, f) => `<tr>${d.map((m) => `<${f}>${kt(m)}</${f}>`).join("")}</tr>`;
      t.push(`<table><thead>${l(a, "th")}</thead><tbody>${c.map((d) => l(d, "td")).join("")}</tbody></table>`), s = null;
    }
  };
  for (const a of e.replace(/\r\n?/g, `
`).split(`
`)) {
    if (o !== null) {
      a.startsWith("```") ? (t.push(`<pre><code>${Wn(o.join(`
`))}</code></pre>`), o = null) : o.push(a);
      continue;
    }
    if (a.trim().startsWith("|")) {
      i();
      const d = Ku(a);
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
      t.push(`<h${d}>${kt(c[2])}</h${d}>`);
      continue;
    }
    const l = /^\s*[-*]\s+(.*)$/.exec(a);
    if (l) {
      n || (t.push("<ul>"), n = !0), t.push(`<li>${kt(l[1])}</li>`);
      continue;
    }
    i(), a.trim() && t.push(`<p>${kt(a)}</p>`);
  }
  return i(), r(), o !== null && t.push(`<pre><code>${Wn(o.join(`
`))}</code></pre>`), t.join("");
}
const Qe = "plenio_summary", ps = "plenio_summary", hs = 84, Ju = 18, Zu = 55, ed = 16, ms = 10;
function td(e) {
  const t = e.split(`
`).filter((n) => n.trim()).reduce((n, o) => n + Math.max(1, Math.ceil(o.length / Zu)), 0);
  return ed + t * Ju;
}
function nd(e, t) {
  const n = e.widgets?.find((r) => r.name === ps);
  if (n?.element) return n.element;
  const o = document.createElement("div");
  o.className = "plenio-summary";
  let s = ms;
  const i = e.addDOMWidget(ps, "plenio_summary", o, {
    serialize: !1,
    getValue: () => "",
    setValue: () => {
    },
    getMinHeight: () => hs,
    // as tall as its text: a short summary leaves the rest of the node to the other widgets. The margins
    // count too - without them the element stayed 20 px short of its text and hid the last line
    getMaxHeight: () => Math.max(hs, (o.scrollHeight ? o.scrollHeight + 2 : td(t.markdown)) + 2 * s)
  });
  return s = i.margin ?? ms, i.serialize = !1, o;
}
function od(e) {
  const t = e.computeSize?.();
  t && e.size && e.size[1] < t[1] && e.setSize?.([e.size[0], t[1]]);
}
const gs = /* @__PURE__ */ new WeakMap();
function jn(e, t) {
  if (!t.markdown) return;
  const n = gs.get(e) ?? { markdown: "" };
  n.markdown = t.markdown, gs.set(e, n);
  const o = nd(e, n);
  o.dataset.status = t.status ?? "", o.innerHTML = Qu(t.markdown), od(e), e.setDirtyCanvas?.(!0, !0);
}
function ws(e, t, n, o) {
  const s = e.properties?.[Qe], i = (s?.markdown ?? "").split(`
`), r = i.findIndex((c) => c.startsWith(t));
  r >= 0 ? i[r] = n : i.push(n);
  const a = { markdown: i.join(`
`).trim(), status: o ?? s?.status ?? "" };
  e.properties = e.properties ?? {}, e.properties[Qe] = a, jn(e, a);
}
function sd(e) {
  e.prototype.onExecuted = K(e.prototype.onExecuted, function(t) {
    const n = t?.[Qe], o = n?.[n.length - 1];
    o?.markdown && (this.properties = this.properties ?? {}, this.properties[Qe] = { markdown: o.markdown, status: o.status ?? "" }, jn(this, o));
  }), e.prototype.onConfigure = K(e.prototype.onConfigure, function() {
    const t = this.properties?.[Qe];
    t?.markdown && jn(this, t);
  });
}
const id = "Plenio.Core", V = Ki;
au(V);
const O = Ss, St = { app: O, fetcher: V }, _t = { app: O, fetcher: V }, Fe = () => O.graph;
async function rd() {
  const e = (t) => O.extensionManager?.toast?.add({ ...t, life: 2e4 });
  try {
    const t = O.graph?.serialize?.();
    if (!t) return;
    const n = await Ms(V, t, !0), o = O.extensionManager?.workflow?.activeWorkflow ?? null;
    n.workflow && O.loadGraphData && await O.loadGraphData(n.workflow, !1, !0, o);
    for (const s of lr(n)) e(s);
  } catch (t) {
    const n = t instanceof J && t.hint ? `${t.message} ${t.hint}` : String(t);
    e({ severity: "error", summary: "Model blocks not brought up to date", detail: n });
  }
}
const ke = new ja(V);
let ys;
function bs() {
  window.clearTimeout(ys), ys = window.setTimeout(() => {
    Rt();
  }, 1500);
}
async function Rt() {
  await ke.refresh(), qi(), rt(Fe());
}
function qi() {
  for (const e of Fe()?.nodes ?? []) {
    e.type === ze && ke.label(e);
    for (const t of e.subgraph?.nodes ?? []) t.type === ze && ke.label(t);
    e.subgraph && ke.labelBlock(e);
  }
  O.graph?.setDirtyCanvas?.(!0, !0);
}
function ad() {
  const e = (Fe()?.nodes ?? []).filter((t) => t.mode !== 4 && t.mode !== 2);
  return js(e, (t) => ke.info(t)) === !0;
}
let Mt = null;
const Gn = "Plenio.Sheet.ApproveContinues";
function cd() {
  const e = O.extensionManager?.setting?.get(Gn);
  Ys(e !== !1), Xs("waiting", !0, e) && (O.queuePrompt?.(0, 1)?.catch((t) => console.error("Plenio: the run could not go on", t)), O.extensionManager?.toast?.add({ severity: "info", summary: "Approved", detail: "The run goes on.", life: 5e3 }));
}
async function ld(e) {
  if (e === Ut) return;
  const t = O.graph, n = t?.extra?.plenio_api?.id, o = O.extensionManager?.toast;
  if (!t || !n) {
    o?.add({ severity: "info", summary: "Performance Preset", detail: "This workflow is not a Plenio template: the preset sets nothing here.", life: 8e3 });
    return;
  }
  try {
    const s = (await Ii(V, n))[e] ?? [], i = vu(t, s, (a, c) => {
      if (a !== "cover") return;
      const l = t;
      if (c && Vt(l)) return !1;
      io(l, c);
    });
    rt(t), O.graph?.setDirtyCanvas?.(!0, !0), O.extensionManager?.workflow?.activeWorkflow?.changeTracker?.checkState?.(), o?.add({ severity: "success", summary: "Performance Preset", detail: i.length ? `Set: ${i.join(", ")} (Ctrl+Z takes it back)` : "Everything was set already.", life: 6e3 });
  } catch (s) {
    console.error("Plenio: the preset could not be applied", s);
  }
}
let vs = null;
function Vn(e) {
  if (e == null) return null;
  const t = String(e);
  return Fe()?.getNodeById?.(t.includes(":") ? t : Number(t)) ?? null;
}
async function ud(e, t) {
  const n = `Your own ${e.replace("_", " ")} - any text; the list holds the style templates' values.`, o = O.extensionManager?.dialog;
  return o?.prompt ? o.prompt({ title: "Plenio · your own value", message: n, defaultValue: t }) : window.prompt(n, t);
}
const xs = new ic(
  (e) => O.extensionManager?.toast?.add({ severity: "warn", summary: e.summary, detail: e.detail, life: 2e4 })
), dd = {
  scale: () => O.canvas?.ds?.scale ?? 1,
  toast: (e, t) => O.extensionManager?.toast?.add({ severity: "info", summary: e, detail: t, life: 12e3 })
}, Di = () => Qn(import.meta.url, Jn), fd = {
  fetcher: V,
  async draw(e, t, n, o) {
    const { notationPdf: s, renderLines: i } = await Pe(
      () => import("./notationExport-DkCMgjck.mjs").then((a) => a.c),
      Di,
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
function pd(e, t) {
  const n = Vn(e), o = n?.properties?.plenio_summary;
  return n?.type === "PlenioExportRelease" && o?.markdown?.includes(`- sheet music: ${t}`) ? n : null;
}
function hd(e, t) {
  const n = `- sheet music: ${e.job.file}`, o = pd(t, e.job.file);
  if ("saved" in e) {
    o && ws(o, n, `${n} - saved (${Math.max(1, Math.round(e.saved.bytes / 1024))} KB)`), O.extensionManager?.toast?.add({ severity: "success", summary: "Sheet music saved", detail: e.saved.file, life: 6e3 });
    return;
  }
  const { error: s } = e, i = s instanceof J && s.hint ? `${s.message} ${s.hint}` : String(s instanceof Error ? s.message : s);
  if (e.quiet) {
    console.info(`Plenio: ${e.job.file} was saved by another page`);
    return;
  }
  o && ws(o, n, `${n} - not saved: ${i}`, "warning"), O.extensionManager?.toast?.add({ severity: "error", summary: "Sheet music not saved", detail: `${e.job.file}: ${i}`, life: 15e3 });
}
const Un = /* @__PURE__ */ new Map(), ks = new $l(fd, (e) => {
  hd(e, Un.get(e.job.token)), Un.delete(e.job.token);
});
Ss.registerExtension({
  name: id,
  // ComfyUI's About page (Settings › About): the credit ACE Music v1 Flash's licence asks for - its ABC composer writes
  // a YuE2 song's score by default, its templates make songs (2.5)
  aboutPageBadges: [{ label: "Plenio · music generation powered by ACE Music", url: "https://acemusic.ai", icon: "pi pi-external-link" }],
  getCustomWidgets: () => ({ [Ci]: cu, [Ni]: hu }),
  // a song's release record opens its workflow again, its documents kept (continueSong.ts)
  commands: [
    {
      id: hn,
      label: "Continue a Plenio song…",
      icon: "pi pi-history",
      function: () => _o(St).catch((e) => {
        console.error("Plenio: the Continue a song dialog could not open", e), O.extensionManager?.toast?.add({
          severity: "error",
          summary: "Continue a song",
          detail: String(e instanceof Error ? e.message : e),
          life: 15e3
        });
      })
    },
    { id: Do, label: "Plenio Player", icon: "pi pi-play-circle", function: () => Lt(_t) },
    { id: ts, label: "Plenio Setup", icon: "pi pi-box", function: () => Mt?.open() },
    {
      id: cn,
      label: "Bring the model blocks up to date",
      icon: "pi pi-sync",
      function: () => {
        rd();
      }
    }
  ],
  settings: [
    {
      id: Gn,
      name: "Approve goes on with the run",
      type: "boolean",
      defaultValue: !0,
      category: ["Plenio", "Song Sheet", "Approve"],
      tooltip: "On: Approve on a Song Sheet the run stopped at queues the continuing run. Off: approve, then press Run (as before 2.0)."
    }
  ],
  menuCommands: [
    { path: ["File"], commands: [hn, cn] },
    { path: ["Plenio"], commands: [ts, Do, hn, cn] }
  ],
  // the Plenio Player, one click away beside Run (player.ts): started as a program of its own when none runs
  actionBarButtons: [
    {
      icon: "pi pi-play-circle",
      label: "Plenio Player",
      tooltip: "Open the Plenio Player: your songs with live lyrics, sheet music and visuals (starts it if needed)",
      onClick: () => {
        Lt(_t);
      }
    }
  ],
  // a workflow saved before its blocks followed the brief's creativity: they are brought up to date before
  // the frontend configures it (blocks.ts); loading goes on as it was when that fails
  async beforeConfigureGraph(e) {
    const t = mr(e);
    t.length && console.info(`Plenio: longer LLM answers (${Tn} tokens) in ${t.join(", ")}`);
    const n = cr(e);
    n && O.extensionManager?.toast?.add({ ...n, life: 2e4 });
    try {
      const o = await ir(e, V);
      for (const s of ur(o)) O.extensionManager?.toast?.add({ ...s, life: 2e4 });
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
    qi(), uc(), rt(Fe());
  },
  async beforeRegisterNodeDef(e, t) {
    if (!t.name.startsWith("Plenio")) return;
    bo.has(t.name) && await Er(e, t, V, ud), sd(e), yc(e, dd);
    const n = ha(t.input);
    if (n.size || t.name in eo) {
      const o = e.prototype.configure;
      e.prototype.configure = function(s) {
        const i = Ia(t, s), r = la(i), a = o?.call(this, i);
        return pa(this, r, n), Ca(t.name, this.widgets), a;
      };
    }
    if (t.name === "PlenioTranscribeLyrics" && (e.prototype.onExecuted = K(e.prototype.onExecuted, function(o) {
      for (const s of o?.plenio_asr ?? []) Ua(s);
    })), t.name === wu) {
      const o = e.prototype.onNodeCreated;
      e.prototype.onNodeCreated = function() {
        o?.call(this);
        const r = this.widgets?.find((c) => c.name === "preset");
        if (!r) return;
        const a = r.callback;
        r.callback = (c) => {
          a?.(c), ld(String(c));
        };
      };
      const s = e.prototype, i = s.getTitle;
      s.getTitle = function() {
        const r = i?.call(this) ?? this.title ?? "", a = String(this.widgets?.find((f) => f.name === "preset")?.value ?? Ut), c = O.graph, l = c?.extra?.plenio_api?.id;
        let d = !1;
        if (l && c && a !== Ut) {
          const f = Su(l);
          f === void 0 ? Ii(V, l).catch(() => {
          }) : d = xu(c, f[a] ?? []);
        }
        return ku(r, a, d);
      };
    }
    if (t.name === "PlenioEQ") {
      const o = /* @__PURE__ */ new WeakMap(), s = e.prototype.onNodeCreated;
      e.prototype.onNodeCreated = function() {
        s?.call(this), o.set(this, Ma(this, V));
      }, e.prototype.onExecuted = K(e.prototype.onExecuted, function(i) {
        o.get(this)?.showExecuted(i);
      });
    }
    if (t.name === ze) {
      const o = e.prototype.onNodeCreated;
      e.prototype.onNodeCreated = function() {
        o?.call(this), ke.label(this);
        const s = this.widgets?.find((i) => i.name === "component");
        s && (s.callback = K(s.callback, () => window.setTimeout(() => ke.label(this), 0)));
      }, e.prototype.onExecuted = K(e.prototype.onExecuted, function() {
        bs();
      });
    }
    if (t.name === "PlenioExportRelease" && Qa(e, _t), t.name === ki && Pl(e), bo.has(t.name)) {
      Fr(e, V);
      const o = e.prototype.onNodeCreated;
      e.prototype.onNodeCreated = function() {
        o?.call(this), xs.watch(this), Ul(
          this,
          (s, i) => O.extensionManager?.toast?.add({ severity: "info", summary: s, detail: i, life: 1e4 })
        );
      };
    }
    if (t.name === "PlenioStemMixer") {
      const o = /* @__PURE__ */ new WeakMap(), s = e.prototype.onNodeCreated;
      e.prototype.onNodeCreated = function() {
        s?.call(this), o.set(this, Hu(this));
      }, e.prototype.onExecuted = K(e.prototype.onExecuted, function(i) {
        o.get(this)?.showExecuted(i);
      });
    }
    t.name === "PlenioSongSheet" && (e.prototype.onExecuted = K(e.prototype.onExecuted, function(o) {
      const s = o?.plenio_sheet, i = s?.[s.length - 1];
      i && qo(String(this.id), i);
    }));
  },
  // R: the lists are read again - and the facts behind the labels (ComfyUI then copies the inner fields' options,
  // labels included, to the blocks' promoted fields)
  async refreshComboInNodes() {
    await Rt();
  },
  setup() {
    Xu(), ru(cd), Ys(O.extensionManager?.setting?.get(Gn) !== !1), du({
      lacks: (n) => js(n, (o) => ke.info(o)),
      refresh: Rt,
      open: () => Mt?.open("flux2-klein")
    }), Rt(), V.addEventListener(Ei, (n) => {
      n.detail?.state === "installed" && bs();
    }), Mt = Fl({
      app: O,
      fetcher: V,
      openPlayer: (n) => {
        Lt(_t, n ?? null);
      },
      openContinue: () => {
        _o(St).catch(
          (n) => console.error("Plenio: the Continue a song dialog could not open", n)
        );
      },
      problemContext: () => ({
        workflow: O.graph?.serialize?.() ?? null,
        error: vs
      }),
      lacksFiles: ad
    }), V.addEventListener(Ra, (n) => {
      const o = n.detail ?? {};
      O.extensionManager?.toast?.add({ severity: "warn", ...za(o), life: 3e4 }), o.variant && Mt?.open(o.component ?? null);
    }), Vu(() => O.canvas), aa(St), ec(St), V.addEventListener("plenio.sheet", (n) => {
      const o = n.detail;
      if (!o?.node_id) return;
      qo(String(o.node_id), o);
      const s = Vn(o.node_id);
      s && Ie(s, Ks(o));
    }), V.addEventListener("status", (n) => {
      xs.status(n.detail?.exec_info?.queue_remaining);
    }), V.addEventListener("execution_start", () => {
      lc(Fe()?.nodes ?? []);
    }), V.addEventListener("execution_error", (n) => {
      vs = n.detail ?? null;
      const o = Vn(n.detail?.node_id);
      o && String(o.type).startsWith("Plenio") && Ie(o, "error");
    }), V.addEventListener("executed", (n) => {
      const o = n.detail, s = Sl(o?.output), i = o?.display_node ?? o?.node;
      for (const r of s) Un.set(r.token, i);
      ks.take(s);
    });
    const e = () => {
      ks.recover();
    };
    let t = !1;
    V.addEventListener("reconnected", () => {
      Di().then((n) => {
        n ? t || (t = !0, O.extensionManager?.toast?.add({ severity: "warn", summary: "Plenio was updated", detail: Cn })) : e();
      });
    }), document.addEventListener("visibilitychange", () => {
      document.visibilityState === "visible" && e();
    }), window.setTimeout(e, 3e3);
  }
});
export {
  He as $,
  Wd as A,
  Sc as B,
  Vd as C,
  jt as D,
  so as E,
  Ud as F,
  no as G,
  Of as H,
  Dn as I,
  Yd as J,
  st as K,
  ii as L,
  Hc as M,
  Wc as N,
  Fc as O,
  J as P,
  Wt as Q,
  pf as R,
  $f as S,
  ne as T,
  ri as U,
  Gd as V,
  af as W,
  sl as X,
  Jd as Y,
  Zd as Z,
  Qd as _,
  Pf as a,
  Ac as a$,
  hf as a0,
  ci as a1,
  Xd as a2,
  Kd as a3,
  tl as a4,
  df as a5,
  tf as a6,
  ef as a7,
  Uo as a8,
  of as a9,
  Mc as aA,
  vl as aB,
  wi as aC,
  Jt as aD,
  _f as aE,
  Mf as aF,
  Lc as aG,
  ui as aH,
  li as aI,
  hi as aJ,
  pi as aK,
  fi as aL,
  di as aM,
  Ee as aN,
  mf as aO,
  ff as aP,
  si as aQ,
  xf as aR,
  yf as aS,
  Xo as aT,
  vf as aU,
  _d as aV,
  kd as aW,
  Sd as aX,
  Pc as aY,
  Cc as aZ,
  Rc as a_,
  nf as aa,
  jd as ab,
  sf as ac,
  rf as ad,
  ol as ae,
  lf as af,
  nl as ag,
  Vc as ah,
  Uc as ai,
  cf as aj,
  Oc as ak,
  Ic as al,
  Id as am,
  Bd as an,
  Rd as ao,
  zd as ap,
  Hd as aq,
  qd as ar,
  Dd as as,
  Ft as at,
  vc as au,
  Ae as av,
  _c as aw,
  Fd as ax,
  yi as ay,
  gt as az,
  Il as b,
  Dc as b0,
  oi as b1,
  Nc as b2,
  to as b3,
  Bc as b4,
  qc as b5,
  fl as b6,
  gf as b7,
  bf as b8,
  Od as b9,
  yd as ba,
  kf as bb,
  wd as bc,
  Ld as bd,
  Pd as be,
  Td as bf,
  Nd as bg,
  Je as bh,
  Cd as bi,
  Qi as bj,
  Xr as bk,
  Yr as bl,
  wf as bm,
  yl as bn,
  Sf as bo,
  bd as bp,
  Is as bq,
  id as br,
  Rl as c,
  Tf as d,
  Af as e,
  Ot as f,
  Ef as g,
  Rf as h,
  Os as i,
  If as j,
  Ed as k,
  Ad as l,
  rl as m,
  uf as n,
  Kc as o,
  Ns as p,
  vd as q,
  Lf as r,
  Cf as s,
  Nf as t,
  Qc as u,
  $d as v,
  Ol as w,
  xd as x,
  Md as y,
  ei as z
};
