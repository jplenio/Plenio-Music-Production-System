import { api } from "../../../../scripts/api.js";
import { app } from "../../../../scripts/app.js";
class PlenioApiError extends Error {
  constructor(message, hint = null) {
    super(message);
    this.hint = hint;
  }
  hint;
}
async function post(fetcher2, route, body) {
  const response = await fetcher2.fetchApi(route, {
    method: "POST",
    headers: { "Content-Type": "application/json" },
    body: JSON.stringify(body)
  });
  const data = await response.json();
  if (!response.ok) {
    const error = data?.error ?? {};
    throw new PlenioApiError(error.message ?? `Request failed (${response.status})`, error.hint ?? null);
  }
  return data;
}
function resolveSheet(fetcher2, request) {
  return post(fetcher2, "/plenio/sheet/resolve", request);
}
async function getAsrNote$1(fetcher2, draftSha256) {
  if (!/^[0-9a-f]{64}$/.test(draftSha256)) return null;
  const response = await fetcher2.fetchApi(`/plenio/asr/notes/${draftSha256}`);
  if (!response.ok) return null;
  const data = await response.json();
  return data?.note ?? null;
}
const OWN_TAGS_SETTING = "Plenio.SectionTags";
async function getOwnTags(fetcher2) {
  try {
    const response = await fetcher2.fetchApi(`/settings/${OWN_TAGS_SETTING}`);
    if (!response.ok) return [];
    const data = await response.json();
    return Array.isArray(data) ? data.filter((tag) => typeof tag === "string") : [];
  } catch {
    return [];
  }
}
async function saveOwnTags(fetcher2, tags) {
  const response = await fetcher2.fetchApi(`/settings/${OWN_TAGS_SETTING}`, {
    method: "POST",
    headers: { "Content-Type": "application/json" },
    body: JSON.stringify(tags)
  });
  if (!response.ok) throw new PlenioApiError(`Your section tags could not be kept (HTTP ${response.status}).`);
}
function withLyrics(body, lyrics, spans) {
  if (!lyrics) return body;
  return spans?.length ? { ...body, lyrics, lyric_spans: spans } : { ...body, lyrics };
}
function analyzeScore(fetcher2, abc, lyrics, spans) {
  return post(fetcher2, "/plenio/score/analyze", withLyrics({ abc }, lyrics, spans));
}
function transformScore(fetcher2, abc, operation, lyrics, spans) {
  return post(fetcher2, "/plenio/score/transform", withLyrics({ abc, operation }, lyrics, spans));
}
function exportMusicXml(fetcher2, request) {
  const { lyrics, spans, ...rest } = request;
  return post(fetcher2, "/plenio/score/musicxml/export", withLyrics(rest, lyrics, spans));
}
function importMusicXml(fetcher2, request) {
  const { lyrics, ...rest } = request;
  return post(fetcher2, "/plenio/score/musicxml/import", lyrics ? { ...rest, lyrics } : rest);
}
function exportMidi(fetcher2, request) {
  return post(fetcher2, "/plenio/score/midi/export", request);
}
function importMidi(fetcher2, request) {
  return post(fetcher2, "/plenio/score/midi/import", request);
}
function analyzeLyrics(fetcher2, request) {
  return post(fetcher2, "/plenio/lyrics/analyze", request);
}
function viewUrl(fetcher2, file) {
  const query = new URLSearchParams({ filename: file.filename, subfolder: file.subfolder, type: file.type });
  const route = `/view?${query.toString()}`;
  return fetcher2.apiURL ? fetcher2.apiURL(route) : `/api${route}`;
}
function eqResponse(fetcher2, settings, sampleRate, points = 200) {
  return post(fetcher2, "/plenio/eq/response", { settings, sample_rate: sampleRate, points });
}
function briefFields(fetcher2, request) {
  return post(fetcher2, "/plenio/brief/fields", request);
}
async function eqPresets(fetcher2) {
  const response = await fetcher2.fetchApi("/plenio/presets/eq");
  if (!response.ok) throw new PlenioApiError(`Request failed (${response.status})`);
  return await response.json();
}
async function listRecords(fetcher2) {
  const response = await fetcher2.fetchApi("/plenio/records");
  const data = await response.json();
  if (!response.ok) {
    const error = data?.error ?? {};
    throw new PlenioApiError(error.message ?? `Request failed (${response.status})`, error.hint ?? null);
  }
  return data?.records ?? [];
}
function continueRecord(fetcher2, request) {
  return post(fetcher2, "/plenio/records/continue", request);
}
function upgradeBlocks(fetcher2, workflow, models = false) {
  return post(fetcher2, "/plenio/workflow/blocks", models ? { workflow, models: true } : { workflow });
}
function chain(original, added) {
  return function(...args) {
    original?.apply(this, args);
    added.apply(this, args);
  };
}
const BLOCK_PREFIX$1 = "Plenio · ";
const STEERED = /* @__PURE__ */ new Set([
  "YuE2GenerateABC",
  "YuE2GenerateMusic",
  "AceMusicFlashGenerateABC",
  "TextEncodeAceMusicFlash",
  "PlenioComposePrompt",
  "PlenioComposeArrangement"
]);
const CREATIVITY_NODE = "PlenioCreativity";
const COMPOSER_NODE = "PlenioAbcComposer";
function definitions(graph2) {
  const subgraphs = graph2?.definitions?.subgraphs;
  return Array.isArray(subgraphs) ? subgraphs : [];
}
function mayBeOutdated(graph2) {
  return definitions(graph2).some((definition) => {
    if (typeof definition?.name !== "string" || !definition.name.startsWith(BLOCK_PREFIX$1)) return false;
    const nodes = definition.nodes ?? [];
    const types = new Set(nodes.map((node) => node?.type));
    const composers = nodes.filter((node) => node?.type === COMPOSER_NODE);
    if (composers.some((node) => !node.inputs?.some((slot) => slot?.name === "creativity" && slot.link != null))) return true;
    return !types.has(CREATIVITY_NODE) && [...types].some((type) => STEERED.has(String(type)));
  });
}
async function bringBlocksUpToDate(graph2, fetcher2) {
  if (!graph2 || typeof graph2 !== "object" || !mayBeOutdated(graph2)) return null;
  const answer = await upgradeBlocks(fetcher2, graph2);
  if (answer.workflow) {
    const target = graph2;
    for (const key of Object.keys(target)) delete target[key];
    Object.assign(target, answer.workflow);
  }
  return answer;
}
const short = (name) => name.startsWith(BLOCK_PREFIX$1) ? name.slice(BLOCK_PREFIX$1.length) : name;
const list = (names) => names.map(short).join(", ");
const MODEL_BLOCKS = /* @__PURE__ */ new Set(["Plenio · YuE2 Model", "Plenio · MiniMax Model", "Plenio · Cover Art"]);
const MODEL_BLOCKS_COMMAND = "Plenio.ModelBlocksUpToDate";
function oldModelBlocks(graph2) {
  return definitions(graph2).filter((definition) => typeof definition?.name === "string" && MODEL_BLOCKS.has(definition.name)).filter((definition) => !(definition.nodes ?? []).some((node) => node?.type === "PlenioModelChoice")).map((definition) => String(definition.name));
}
function oldModelBlocksMessage(graph2) {
  const old = oldModelBlocks(graph2);
  if (!old.length) return null;
  return {
    severity: "info",
    summary: "Model blocks of Plenio 1.x",
    detail: `${list(old)} load the files they name, as before. Plenio › Bring the model blocks up to date gives them Model Choice - the field shows what the file is and what auto would take - and keeps your files.`
  };
}
function modelBlocksMessages(answer) {
  if (!answer) return [];
  const out = [];
  if (answer.updated.length) {
    out.push({
      severity: "info",
      summary: "Model blocks brought up to date",
      detail: `${list(answer.updated)} choose their files with Model Choice now; each keeps the file it loaded. Set a field to auto to let Plenio choose for the computer that runs it. Save the workflow to keep it.`
    });
  }
  if (answer.kept.length) {
    out.push({
      severity: "warn",
      summary: "Some model blocks were kept as they were",
      detail: `${answer.kept.map(([name, why]) => `${short(name)} (${why})`).join("; ")}. They load the files they name.`
    });
  }
  if (!answer.updated.length && !answer.kept.length) {
    out.push({ severity: "info", summary: "Nothing to bring up to date", detail: "The model blocks are the current ones." });
  }
  return out;
}
function blocksMessages(answer) {
  if (!answer) return [];
  const out = [];
  if (answer.updated.length) {
    const linked = answer.linked.length ? ` The creativity of ${list(answer.linked)} now comes from the brief.` : "";
    out.push({
      severity: "info",
      summary: "Plenio blocks brought up to date",
      detail: `This workflow was saved before its blocks followed the brief's creativity: ${list(answer.updated)} are the current blocks now.${linked} At creativity 50 (ACE Music: 100) they work exactly as before. Save the workflow to keep it.`
    });
  }
  const missed = [
    ...answer.kept.map(([name, why]) => `${short(name)} was kept as it was (${why}) - its sampling stays fixed`),
    ...answer.unlinked.map(([name, why]) => `${short(name)} has its own creativity slider (${why})`)
  ];
  if (missed.length) {
    out.push({
      severity: "warn",
      summary: "The brief's creativity does not reach every block",
      detail: `${missed.join("; ")}. The template, opened again from the template browser, has the current blocks.`
    });
  }
  return out;
}
const BLOCK_PREFIX = "Plenio · ";
const MAX_TOKENS = 16384;
const CONTEXT = 24576;
const OLD_MAX_TOKENS = [1024, 2048, 6144];
const OLD_CONTEXTS = [8192, 12288];
const LIMITS = {
  TextGenerate: [[1, OLD_MAX_TOKENS, MAX_TOKENS]],
  PlenioLocalLLM: [
    [4, OLD_MAX_TOKENS, MAX_TOKENS],
    [7, OLD_CONTEXTS, CONTEXT]
  ]
};
function raiseLlmLimits(graph2) {
  const subgraphs = graph2?.definitions?.subgraphs;
  if (!Array.isArray(subgraphs)) return [];
  const changed = [];
  for (const definition of subgraphs) {
    if (typeof definition?.name !== "string" || !definition.name.startsWith(BLOCK_PREFIX)) continue;
    let raised = false;
    for (const node of definition.nodes ?? []) {
      const values = node?.widgets_values;
      const limits = LIMITS[String(node?.type)];
      if (!limits || !Array.isArray(values)) continue;
      for (const [index, old, now2] of limits) {
        if (typeof values[index] === "number" && old.includes(values[index])) {
          values[index] = now2;
          raised = true;
        }
      }
    }
    if (raised) changed.push(definition.name);
  }
  return changed;
}
const OWN_VALUE = "✎ type your own …";
const LIST_FIELDS = ["genre", "mood", "tempo", "key", "meter", "language", "voice", "theme", "lead_instrument"];
const KEYS = ["C", "G", "D", "A", "E", "B", "F#", "F", "Bb", "Eb", "Ab", "Db"].flatMap((root) => [`${root} major`]);
const MINOR_KEYS = ["A", "E", "B", "F#", "C#", "G#", "D", "G", "C", "F", "Bb", "Eb"].map((root) => `${root} minor`);
const EXTRA_VALUES = {
  key: [...KEYS, ...MINOR_KEYS],
  meter: ["4/4", "3/4", "6/8", "2/4", "12/8", "5/4", "7/8"],
  language: ["English", "German", "Spanish", "French", "Italian", "Portuguese", "Dutch", "Japanese", "Korean", "Chinese"],
  tempo: ["60 BPM", "80 BPM", "90 BPM", "100 BPM", "110 BPM", "120 BPM", "128 BPM", "140 BPM", "174 BPM"]
};
function listOptions(field, values) {
  const seen = /* @__PURE__ */ new Map();
  for (const value of [...values[field] ?? [], ...EXTRA_VALUES[field] ?? []]) {
    const text2 = String(value).replace(/\s+/g, " ").trim();
    if (text2 && !seen.has(text2.toLowerCase())) seen.set(text2.toLowerCase(), text2);
  }
  const sorted = [...seen.values()].sort((a, b) => a.localeCompare(b, void 0, { sensitivity: "base" }));
  return ["", OWN_VALUE, ...sorted];
}
function asList(spec, options) {
  if (!Array.isArray(spec) || spec[0] !== "STRING") return spec;
  const config = spec[1] ?? {};
  if (config.multiline) return spec;
  return ["COMBO", { ...config, options, default: typeof config.default === "string" ? config.default : "" }];
}
function listBriefFields(nodeData, values) {
  const changed = [];
  const visit = (section, prefix) => {
    if (!section) return;
    for (const [name, spec] of Object.entries(section)) {
      if (LIST_FIELDS.includes(name)) {
        const list2 = asList(spec, listOptions(name, values));
        if (list2 !== spec) {
          section[name] = list2;
          changed.push(prefix + name);
        }
        continue;
      }
      const config = Array.isArray(spec) ? spec[1] : void 0;
      const options = config?.options;
      if (Array.isArray(options)) {
        for (const option of options) {
          const inputs = option?.inputs;
          visit(inputs?.required, `${name}.`);
          visit(inputs?.optional, `${name}.`);
        }
      }
    }
  };
  visit(nodeData.input?.required, "");
  visit(nodeData.input?.optional, "");
  return [...new Set(changed)];
}
const fieldOf = (widget2) => widget2.name.split(".").pop() ?? widget2.name;
function isList(widget2) {
  return LIST_FIELDS.includes(fieldOf(widget2)) && Array.isArray(widget2.options?.values);
}
function showValue(widget2) {
  const values = widget2.options.values;
  const value = typeof widget2.value === "string" ? widget2.value : "";
  if (value && value !== OWN_VALUE && !values.includes(value)) values.splice(2, 0, value);
}
function installOwnValues(node, ask) {
  asks.set(node, ask);
  const done = installed.get(node) ?? /* @__PURE__ */ new WeakSet();
  installed.set(node, done);
  for (const widget2 of node.widgets ?? []) {
    if (!isList(widget2)) continue;
    showValue(widget2);
    if (done.has(widget2)) continue;
    done.add(widget2);
    let previous = typeof widget2.value === "string" && widget2.value !== OWN_VALUE ? widget2.value : "";
    const original = widget2.callback;
    widget2.callback = function(value) {
      if (value !== OWN_VALUE) {
        previous = typeof value === "string" ? value : "";
        original?.call(this, value);
        return;
      }
      widget2.value = previous;
      void ask(fieldOf(widget2), previous).then((typed) => {
        const text2 = typed?.replace(/\s+/g, " ").trim();
        if (!text2) return;
        widget2.value = text2;
        showValue(widget2);
        widget2.callback?.(text2);
        node.setDirtyCanvas?.(true, true);
      });
    };
  }
}
const installed = /* @__PURE__ */ new WeakMap();
const asks = /* @__PURE__ */ new WeakMap();
function refreshOwnValues(node) {
  const ask = asks.get(node);
  if (ask) installOwnValues(node, ask);
}
let lists = null;
const LISTS_WAIT_MS = 8e3;
function briefLists(fetcher2) {
  const answer = fetcher2.fetchApi("/plenio/brief/choices").then(async (response) => response.ok ? (await response.json()).values ?? {} : {}).catch(() => ({}));
  lists ??= Promise.race([answer, new Promise((resolve) => setTimeout(() => resolve({}), LISTS_WAIT_MS))]);
  return lists;
}
async function installBriefLists(nodeType, nodeData, fetcher2, ask) {
  const values = await briefLists(fetcher2);
  if (!Object.keys(values).length) return;
  listBriefFields(nodeData, values);
  const prototype = nodeType.prototype;
  prototype.onNodeCreated = chain(prototype.onNodeCreated, function() {
    installOwnValues(this, ask);
  });
  prototype.onConfigure = chain(prototype.onConfigure, function() {
    installOwnValues(this, ask);
  });
}
const TEXT_FIELDS = [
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
];
const CHOICE_FIELDS = ["length", "vocals", "melody"];
const WIDGET_OF = {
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
};
const OWN_LYRICS = "my own, sung as written below";
const LEGACY_PLACEHOLDER = "custom";
function isLegacyPlaceholder(value) {
  return typeof value === "string" && value.trim().toLowerCase() === LEGACY_PLACEHOLDER;
}
function widgetOf(node, field) {
  const name = WIDGET_OF[field];
  if (!name) return void 0;
  return (node.widgets ?? []).find((widget2) => widget2.name === name);
}
function briefValues(node) {
  const values = {};
  for (const field of [...TEXT_FIELDS, ...CHOICE_FIELDS, "lyrics_from"]) {
    const widget2 = widgetOf(node, field);
    if (widget2) values[field] = typeof widget2.value === "string" ? widget2.value : String(widget2.value ?? "");
  }
  return values;
}
function briefKind(node) {
  const type = node.comfyClass ?? node.type;
  return type === "PlenioCoverBrief" ? "cover" : "song";
}
const text = (value) => typeof value === "string" ? value : String(value ?? "");
function answeredFields(answer) {
  return Object.keys(answer.sources).filter((field) => TEXT_FIELDS.includes(field));
}
function templatePlan(node, answer, shown = {}) {
  const plan = [];
  for (const field of answeredFields(answer)) {
    const widget2 = widgetOf(node, field);
    if (!widget2) continue;
    const value = text(widget2.value);
    const target = answer.fields[field] ?? "";
    const stale2 = (shown[field] ?? []).includes(value);
    if ((!value.trim() || stale2) && value !== target) plan.push({ field, value: target });
  }
  const lyrics = widgetOf(node, "lyrics");
  const ideas = [...shown.lyrics ?? [], answer.fields.lyrics ?? ""].filter(Boolean);
  if (lyrics && text(widgetOf(node, "lyrics_from")?.value) === OWN_LYRICS && ideas.includes(text(lyrics.value))) {
    plan.push({ field: "lyrics", value: "" });
  }
  return plan;
}
function refillPlan(node, answer) {
  const plan = [];
  for (const field of answeredFields(answer)) {
    const widget2 = widgetOf(node, field);
    const target = answer.fields[field] ?? "";
    if (widget2 && text(widget2.value) !== target) plan.push({ field, value: target });
  }
  return plan;
}
function fieldOrigins(node, answer) {
  const origins = { template: [], own: [] };
  for (const field of answeredFields(answer)) {
    const value = text(widgetOf(node, field)?.value).trim();
    if (!value) continue;
    origins[value === (answer.fields[field] ?? "").trim() ? "template" : "own"].push(field);
  }
  return origins;
}
function choicePlan(answer) {
  return answer.choices.filter((choice) => choice.suggested && choice.suggested !== choice.current).map((choice) => ({ field: choice.field, value: choice.suggested }));
}
function originsLine(node, answer, answered) {
  if (!answered || !answer || answer.template === "none") return null;
  const { template, own } = fieldOrigins(node, answer);
  const parts = [
    template.length ? `From the style: ${template.join(", ")}` : "",
    own.length ? `your own: ${own.join(", ")}` : ""
  ].filter(Boolean);
  return parts.length ? parts.join(" · ") : "The style has no text for these fields.";
}
function choicesLine(answer) {
  const plan = answer ? choicePlan(answer) : [];
  if (!plan.length) return null;
  return `The style suggests: ${plan.map((item) => `${item.field} = ${item.value}`).join(", ")}`;
}
function notesLine(answer) {
  return answer?.notes.length ? answer.notes.join("; ") : null;
}
function modeLine(answer) {
  const mode = answer?.mode;
  return mode?.description ? `Creative mode ${mode.name} (experimental): ${mode.description}` : null;
}
function writeValues(node, changes) {
  for (const change of changes) {
    const widget2 = widgetOf(node, change.field);
    if (!widget2) continue;
    widget2.value = change.value;
    widget2.callback?.(change.value);
  }
  node.setDirtyCanvas?.(true, true);
}
function clearLegacyPlaceholders(node) {
  const cleared = [];
  for (const field of TEXT_FIELDS) {
    const widget2 = widgetOf(node, field);
    if (!widget2 || !isLegacyPlaceholder(widget2.value)) continue;
    widget2.value = "";
    widget2.callback?.("");
    cleared.push(field);
  }
  if (cleared.length) node.setDirtyCanvas?.(true, true);
  return cleared;
}
const PANEL = "plenio_brief_template";
const REFRESH_MS = 400;
const RESTORE_MS = 250;
function addBriefTemplatePanel(node, fetcher2) {
  let current = null;
  let filled = null;
  const shown = {};
  const own = /* @__PURE__ */ new Set();
  let writing = false;
  const touched = {};
  const write = (changes) => {
    writing = true;
    try {
      writeValues(node, changes);
      for (const change of changes) touched[change.field] = Date.now();
    } finally {
      writing = false;
    }
  };
  const templateShown = () => Object.fromEntries(Object.entries(shown).filter(([field]) => !own.has(field)));
  let answered = false;
  let problem = null;
  let timer;
  const element2 = document.createElement("div");
  element2.className = "plenio-brief-template";
  const line = document.createElement("div");
  line.className = "line";
  const hint = document.createElement("div");
  hint.className = "hint";
  const mode = document.createElement("div");
  mode.className = "mode";
  const buttons = document.createElement("div");
  buttons.className = "actions";
  element2.append(line, hint, mode, buttons);
  const make = (label, title, action) => {
    const button2 = document.createElement("button");
    button2.textContent = label;
    button2.title = title;
    button2.addEventListener("click", (event) => {
      event.stopPropagation();
      action();
    });
    buttons.append(button2);
    return button2;
  };
  const choices = make("Use the style’s choices", "Set length, vocals and melody to the style’s choices", () => {
    if (!current) return;
    const plan = choicePlan(current);
    write(plan);
    for (const item of plan) own.delete(item.field);
    render();
  });
  const refill = make("Refill from the style", "Put the style’s value back into every text field you changed", () => {
    if (!current) return;
    const plan = refillPlan(node, current);
    if (!plan.length) return;
    const names = plan.map((item) => item.field).join(", ");
    if (!window.confirm(`Replace your values in ${names} with the style's?`)) return;
    write(plan);
    for (const item of plan) own.delete(item.field);
    render();
  });
  const again = make("↻", "Ask again what the style fills", () => void refresh());
  const render = () => {
    line.textContent = problem ?? originsLine(node, current, answered) ?? "No style: the fields hold your values only.";
    line.dataset.state = problem ? "error" : answered && current ? "ok" : "empty";
    const suggestions = choicesLine(current);
    const notes = notesLine(current);
    hint.textContent = [suggestions, notes].filter(Boolean).join(" · ");
    hint.style.display = hint.textContent ? "" : "none";
    mode.textContent = modeLine(current) ?? "";
    mode.style.display = mode.textContent ? "" : "none";
    buttons.style.display = answered && current && current.template !== "none" ? "" : "none";
    choices.disabled = !current || !choicePlan(current).length;
    refill.disabled = !current || !refillPlan(node, current).length;
    again.disabled = false;
    node.setDirtyCanvas?.(true, true);
  };
  const fill = (answer) => {
    const chosen = String(node.widgets?.find((widget22) => widget22.name === "template")?.value ?? "none");
    if (answer.template !== (chosen || "none")) return;
    if (filled !== null && filled !== answer.template) {
      const cover = briefKind(node) === "cover";
      const follow = (field) => !own.has(field) && (cover || (shown[field] ?? []).includes(text(widgetOf(node, field)?.value)));
      write(choicePlan(answer).filter((choice) => follow(choice.field)));
    }
    const plan = templatePlan(node, answer, templateShown()).filter((item) => !own.has(item.field) || !text(widgetOf(node, item.field)?.value).trim());
    if (plan.length) write(plan);
    for (const field of [...answeredFields(answer), ...CHOICE_FIELDS]) {
      const value = text(widgetOf(node, field)?.value);
      if (value && value === (answer.fields[field] ?? "") && !(shown[field] ??= []).includes(value)) shown[field].push(value);
    }
    filled = answer.template;
  };
  const wired = /* @__PURE__ */ new WeakSet();
  const wire = () => {
    labelWidgets(node);
    for (const name of ["template", "arrangement", ...Object.keys(WIDGET_OF)]) {
      const widget22 = name === "template" || name === "arrangement" ? node.widgets?.find((candidate) => candidate.name === name) : widgetOf(node, name);
      if (!widget22 || wired.has(widget22)) continue;
      wired.add(widget22);
      touched[name] = Date.now();
      widget22.callback = chain(widget22.callback, () => {
        const restoring = Date.now() - (touched[name] ?? 0) < RESTORE_MS;
        if (!writing && !restoring && name !== "template" && name !== "arrangement") own.add(name);
        wire();
        refresh();
      });
    }
    refreshOwnValues(node);
  };
  const ask = async () => {
    wire();
    const template = String(node.widgets?.find((widget22) => widget22.name === "template")?.value ?? "none");
    try {
      const arrangement = String(node.widgets?.find((widget22) => widget22.name === "arrangement")?.value ?? "");
      current = await briefFields(fetcher2, { fields: briefValues(node), template, kind: briefKind(node), arrangement });
      problem = null;
      fill(current);
    } catch (error) {
      current = null;
      problem = `The style’s fields could not be read: ${error instanceof Error ? error.message : String(error)}`;
    }
    answered = true;
    render();
  };
  function refresh() {
    clearTimeout(timer);
    timer = setTimeout(() => void ask(), REFRESH_MS);
  }
  wire();
  const widget2 = node.addDOMWidget(PANEL, PANEL, element2, {
    serialize: false,
    getValue: () => "",
    setValue: () => {
    },
    getMinHeight: () => 64,
    getMaxHeight: () => 128
  });
  widget2.serialize = false;
  writing = true;
  try {
    clearLegacyPlaceholders(node);
  } finally {
    writing = false;
  }
  render();
  refresh();
  return {
    widget: widget2,
    refresh,
    answer: () => current,
    dispose: () => clearTimeout(timer)
  };
}
const WIDGET_LABELS = {
  "vocals.lyrics_from": "lyrics",
  "vocals.lyrics": "lyrics idea or text"
};
function labelWidgets(node) {
  for (const widget2 of node.widgets ?? []) {
    const label = WIDGET_LABELS[widget2.name];
    if (label && widget2.label !== label) widget2.label = label;
  }
}
const STYLE_ROOM = 108;
function makeRoomForStyle(node) {
  if (node.properties?.plenio_style_card || !node.size) return;
  node.properties = { ...node.properties, plenio_style_card: true };
  const size = [node.size[0], node.size[1] + STYLE_ROOM];
  if (node.setSize) node.setSize(size);
  else node.size = size;
}
const BRIEF_NODES = /* @__PURE__ */ new Set(["PlenioSongBrief", "PlenioCoverBrief"]);
function installBriefTemplatePanel(nodeType, fetcher2) {
  const panels = /* @__PURE__ */ new WeakMap();
  const prototype = nodeType.prototype;
  const created = prototype.onNodeCreated;
  prototype.onNodeCreated = function() {
    created?.call(this);
    panels.set(this, addBriefTemplatePanel(this, fetcher2));
  };
  const configured = prototype.onConfigure;
  prototype.onConfigure = function(info) {
    configured?.call(this, info);
    makeRoomForStyle(this);
    clearLegacyPlaceholders(this);
    panels.get(this)?.refresh();
  };
}
const RECORD_SCHEMA$1 = "plenio.record/1";
const APPLICATION = 2;
const PROJECT_ID = "PLNO";
const PREFIX = new TextEncoder().encode(`${PROJECT_ID}plenio.project/1\0`);
const MAX_PROJECT_BYTES = 32 * 2 ** 20;
class FlacProjectError extends Error {
}
async function read(file, start, length) {
  return new Uint8Array(await file.slice(start, start + length).arrayBuffer());
}
function startsWith(data, prefix) {
  return data.length >= prefix.length && prefix.every((byte, i) => data[i] === byte);
}
async function unpack(packed) {
  const reader = packed.stream().pipeThrough(new DecompressionStream("gzip")).getReader();
  const chunks = [];
  let total = 0;
  for (; ; ) {
    const { done, value } = await reader.read();
    if (done) break;
    total += value.length;
    if (total > MAX_PROJECT_BYTES) {
      await reader.cancel();
      throw new FlacProjectError(`its Plenio project is larger than ${MAX_PROJECT_BYTES / 2 ** 20} MB`);
    }
    chunks.push(value);
  }
  const all = new Uint8Array(total);
  let offset = 0;
  for (const chunk of chunks) {
    all.set(chunk, offset);
    offset += chunk.length;
  }
  return new TextDecoder().decode(all);
}
async function projectOfFlac(file) {
  if (!startsWith(await read(file, 0, 4), new TextEncoder().encode("fLaC"))) throw new FlacProjectError("it is not a FLAC file");
  let at2 = 4;
  for (; ; ) {
    const header = await read(file, at2, 4);
    if (header.length < 4) throw new FlacProjectError("the file ends inside its metadata");
    const length = header[1] << 16 | header[2] << 8 | header[3];
    if ((header[0] & 127) === APPLICATION && length >= 4) {
      const head = await read(file, at2 + 4, Math.min(length, PREFIX.length));
      if (startsWith(head, PREFIX.subarray(0, 4))) {
        if (!startsWith(head, PREFIX)) throw new FlacProjectError("it holds a Plenio project of an unknown layout (made by a newer Plenio)");
        let text2;
        try {
          text2 = await unpack(file.slice(at2 + 4 + PREFIX.length, at2 + 4 + length));
        } catch (error) {
          if (error instanceof FlacProjectError) throw error;
          throw new FlacProjectError(`its Plenio project is damaged (${error instanceof Error ? error.message : String(error)})`);
        }
        let record;
        try {
          record = JSON.parse(text2);
        } catch {
          throw new FlacProjectError("its Plenio project is damaged (no JSON)");
        }
        if (record?.schema !== RECORD_SCHEMA$1) {
          throw new FlacProjectError(`its Plenio project is no release record (${RECORD_SCHEMA$1})`);
        }
        return record;
      }
    }
    if (header[0] & 128) return null;
    at2 += 4 + length;
  }
}
function isFlac(file) {
  return /\.flac$/i.test(file.name ?? "") || file.type === "audio/flac" || file.type === "audio/x-flac";
}
const SHEET_STATE_SCHEMA = "plenio.sheet_state/1";
const DOCUMENT_KINDS = ["title", "style", "lyrics", "score", "artwork_prompt", "plan"];
function emptyState() {
  return { schema: SHEET_STATE_SCHEMA, docs: {} };
}
function parseState(value) {
  if (value === void 0 || value === null || typeof value === "string" && value.trim() === "") {
    return emptyState();
  }
  if (typeof value !== "string") return null;
  try {
    const data = JSON.parse(value);
    if (data?.schema !== SHEET_STATE_SCHEMA || typeof data.docs !== "object" || data.docs === null) return null;
    return data;
  } catch {
    return null;
  }
}
function serializeState(state) {
  const docs = {};
  for (const kind of DOCUMENT_KINDS) {
    const entry = state.docs[kind];
    if (entry) docs[kind] = entry;
  }
  const result = { schema: SHEET_STATE_SCHEMA, docs };
  if (state.review?.approved_fingerprint) result.review = { approved_fingerprint: state.review.approved_fingerprint };
  return JSON.stringify(result);
}
function docState(state, kind) {
  return state.docs[kind]?.state ?? "auto";
}
function summarize(state) {
  if (state === null) return "Song Sheet state is unreadable - open the editor to repair it.";
  const parts = DOCUMENT_KINDS.filter((kind) => docState(state, kind) !== "auto").map(
    (kind) => kind === "lyrics" && docState(state, kind) === "manual" ? "lyrics: yours (manual)" : `${kind.replace("_", " ")} ${docState(state, kind)}`
  );
  const approved = state.review?.approved_fingerprint ? " · approved" : "";
  return (parts.length ? parts.join(" · ") : "all documents automatic") + approved;
}
function harmonyLabel(arrangement) {
  const after = arrangement.harmony?.after;
  if (!after) return "";
  const percent = (value) => `${Math.round(value * 100)} %`;
  const parts = [
    `melody ${percent(after.melody_on_chord)} on chord tones`,
    `${after.accented_avoid} accented clash${after.accented_avoid === 1 ? "" : "es"} with a chord`,
    `${after.clashes} between voice and line`,
    `chords ${percent(after.chords_in_key)} in the key`
  ];
  return `Harmony check (${arrangement.harmony?.genre ?? "pop"}): ${parts.join(" · ")}`;
}
const ARRANGEMENT_EXPERIMENTAL = "Creative modes are experimental: the writer’s plan can surprise - listen, change the score here, or run again with another arrangement seed; arrangement off keeps the music model’s own plan.";
function countedNotes(notes) {
  const counts = /* @__PURE__ */ new Map();
  for (const note of notes) counts.set(note, (counts.get(note) ?? 0) + 1);
  return [...counts].map(([note, count]) => count > 1 ? `${note} (${count} times)` : note);
}
function arrangementLabel(arrangement) {
  const closeness = arrangement.kind === "cover" ? "song flow closeness" : "genre closeness";
  return `${arrangement.mode} (${closeness} ${arrangement.closeness})`;
}
function clock(seconds) {
  const time = Math.max(0, seconds);
  const minutes = Math.floor(time / 60);
  const rest = Math.round(time - minutes * 60);
  return `${minutes}:${String(rest).padStart(2, "0")}`;
}
function sectionTimes(timeline) {
  if (!timeline?.bars?.length) return [];
  return (timeline.sections ?? []).map(([label, startBar, bars]) => {
    const first = timeline.bars[Math.max(0, startBar - 1)];
    const last = timeline.bars[Math.min(timeline.bars.length - 1, startBar - 1 + bars - 1)];
    return { label, bars, start: clock(first?.[0] ?? 0), end: clock(last?.[1] ?? timeline.duration_s) };
  });
}
function normalize(text2) {
  const lines = text2.replace(/\r\n?/g, "\n").split("\n").map((line) => line.replace(/\s+$/, ""));
  let start = 0;
  let end = lines.length;
  while (start < end && !lines[start]) start++;
  while (end > start && !lines[end - 1]) end--;
  return lines.slice(start, end).join("\n");
}
function initialText(state, payload, kind) {
  const entry = state.docs[kind];
  if (entry) return entry.text;
  return payload?.docs[kind]?.upstream ?? "";
}
function startSession(state, payload, owned) {
  return owned.map((kind) => ({ kind, text: initialText(state, payload, kind), intent: "keep" }));
}
function nextState(state, payload, working) {
  const docs = { ...state.docs };
  for (const doc of working) {
    const current = state.docs[doc.kind];
    const upstream2 = payload?.docs[doc.kind];
    const text2 = normalize(doc.text);
    if (doc.intent === "auto") {
      delete docs[doc.kind];
    } else if (doc.intent === "manual") {
      docs[doc.kind] = { state: "manual", text: text2 };
    } else if (doc.intent === "rebase") {
      if (!upstream2?.upstream_sha256) {
        docs[doc.kind] = { state: "manual", text: text2 };
      } else {
        docs[doc.kind] = { state: "edited", text: text2, base_sha256: upstream2.upstream_sha256 };
      }
    } else if (!current) {
      const draft = normalize(upstream2?.upstream ?? "");
      if (text2 === draft) continue;
      docs[doc.kind] = upstream2?.upstream_sha256 ? { state: "edited", text: text2, base_sha256: upstream2.upstream_sha256 } : { state: "manual", text: text2 };
    } else if (normalize(current.text) !== text2) {
      docs[doc.kind] = { ...current, text: text2 };
    }
  }
  const result = { ...emptyState(), docs };
  if (state.review?.approved_fingerprint) result.review = { approved_fingerprint: state.review.approved_fingerprint };
  return result;
}
function withApproval(state, fingerprint) {
  if (!fingerprint) return { ...state, review: void 0 };
  return { ...state, review: { approved_fingerprint: fingerprint } };
}
function ownedBeforeRun(connected, state) {
  return DOCUMENT_KINDS.filter((kind) => connected.includes(kind) || state.docs[kind]?.state === "manual");
}
function upstreamOf(payload) {
  const result = {};
  for (const kind of payload?.owned ?? []) result[kind] = payload?.docs[kind]?.upstream ?? null;
  return result;
}
const SHEET_NODE = "PlenioSongSheet";
function nodesOf$1(graph2) {
  return graph2.nodes ?? graph2._nodes ?? [];
}
function byId(graph2, id) {
  const found = graph2.getNodeById?.(id) ?? graph2.getNodeById?.(Number(id));
  return found ?? nodesOf$1(graph2).find((node) => String(node.id) === id) ?? null;
}
function nodeAt(graph2, executionId) {
  let current = graph2;
  let node = null;
  for (const part of executionId.split(":")) {
    if (!current) return null;
    node = byId(current, part);
    if (!node) return null;
    current = node.subgraph;
  }
  return node;
}
function applyValues(node, inputs) {
  const missing = [];
  const names = Object.keys(inputs).sort((a, b) => a.split(".").length - b.split(".").length);
  for (const name of names) {
    const widget2 = node.widgets?.find((w) => w.name === name);
    if (!widget2) {
      missing.push(name);
      continue;
    }
    const value = inputs[name];
    if (widget2.value === value) continue;
    widget2.value = value;
    widget2.callback?.(value);
  }
  return missing;
}
function applyContinuation(graph2, plan) {
  const applied = { values: 0, missing: [], sheets: 0, activated: 0 };
  for (const id of plan.activate) {
    const node = nodeAt(graph2, id);
    if (node && node.mode !== 0) {
      node.mode = 0;
      applied.activated++;
    }
  }
  for (const [id, inputs] of Object.entries(plan.values)) {
    const node = nodeAt(graph2, id);
    if (!node) {
      applied.missing.push(...Object.keys(inputs).map((name) => `${id}: ${name}`));
      continue;
    }
    const missing = applyValues(node, inputs);
    applied.values += Object.keys(inputs).length - missing.length;
    applied.missing.push(...missing.map((name) => `${node.type}: ${name}`));
  }
  for (const [id, state] of Object.entries(plan.sheets)) {
    const widget2 = nodeAt(graph2, id)?.widgets?.find((w) => w.name === "sheet_state");
    if (!widget2) continue;
    widget2.value = state;
    widget2.callback?.(state);
    applied.sheets++;
  }
  return applied;
}
function documentsIntoSheets(graph2, documents) {
  let count = 0;
  for (const node of nodesOf$1(graph2)) {
    if (node.type !== SHEET_NODE) continue;
    const widget2 = node.widgets?.find((w) => w.name === "sheet_state");
    if (!widget2) continue;
    const current = parseState(widget2.value) ?? { schema: "plenio.sheet_state/1", docs: {} };
    const connected = (node.inputs ?? []).filter((slot) => slot.link != null).map((slot) => slot.name);
    const owned = ownedBeforeRun(connected, current);
    const kinds = (owned.length ? owned : [...DOCUMENT_KINDS]).filter((kind) => !!documents[kind]);
    if (!kinds.length) continue;
    const docs = { ...current.docs };
    for (const kind of kinds) docs[kind] = { state: "manual", text: documents[kind] };
    const next = serializeState({ ...current, docs, review: void 0 });
    widget2.value = next;
    widget2.callback?.(next);
    count++;
  }
  return count;
}
function workflowName(source, title) {
  const base = source.split(/[\\/]/).pop() ?? "";
  const name = base.replace(/\.plenio\.json$/i, "").replace(/\.(json|flac)$/i, "");
  return name || title || "Plenio song";
}
function describe(plan, applied) {
  const made = [plan.plenio && `Plenio ${plan.plenio}`, plan.created.slice(0, 10)].filter(Boolean).join(", ");
  const kept = applied?.sheets ? " Its title, style, lyrics and score are kept in the Song Sheets (manual): a new take seed gives new takes of the same song, the editor changes the score, Back to auto lets the workflow write a document again." : "";
  if (plan.from === "record") return `"${plan.title}" opened in the workflow it was made with (${made}).${kept}`;
  if (plan.from === "template") {
    const lost2 = plan.unplaced.length ? ` ${plan.unplaced.length} node(s) of the song have no place in today's template: ${plan.unplaced.join(", ")}.` : "";
    return `"${plan.title}" (${made}) opened in today's template "${plan.template}" with the song's settings.${kept}${lost2}`;
  }
  return `The workflow "${plan.title}" was made with cannot be rebuilt (a workflow of your own, from before records kept it).`;
}
const RELOAD_HINT = "Plenio was updated while this page was open: reload the page (F5).";
function runningChunk(moduleUrl) {
  const match = /\/chunks\/(main-[^/?#]+\.mjs)(?:[?#].*)?$/.exec(moduleUrl);
  return match ? match[1] : null;
}
function importedChunk(entry) {
  return /chunks\/(main-[^"'?#\s]+\.mjs)/.exec(entry)?.[1] ?? null;
}
async function codeIsStale(moduleUrl, load) {
  const running = runningChunk(moduleUrl);
  if (!running) return false;
  try {
    const entry = await load(new URL("../plenio.js", moduleUrl).href);
    const current = entry ? importedChunk(entry) : null;
    return current !== null && current !== running;
  } catch {
    return false;
  }
}
async function loadFresh(url) {
  const response = await fetch(url, { cache: "no-store" });
  return response.ok ? await response.text() : null;
}
async function importOrReload(load, stale2, then = "") {
  try {
    return await load();
  } catch (error) {
    if (await stale2()) throw new Error(then ? `${RELOAD_HINT} ${then}` : RELOAD_HINT);
    throw error;
  }
}
const CONTINUE_COMMAND = "Plenio.ContinueSong";
const RECORD_SCHEMA = "plenio.record/1";
function toast$1(host, severity, summary, detail, life = 2e4) {
  host.app.extensionManager?.toast?.add({ severity, summary, detail, life });
}
async function continueSong(host, request) {
  const plan = await continueRecord(host.fetcher, request);
  if (plan.workflow) {
    if (!host.app.loadGraphData) throw new Error("This ComfyUI frontend cannot load a workflow for Plenio.");
    await host.app.loadGraphData(plan.workflow, true, true, workflowName("path" in request ? request.path : request.name, plan.title));
    const graph22 = host.app.graph;
    if (!graph22) throw new Error("The workflow did not load.");
    const applied = applyContinuation(graph22, plan);
    graph22.setDirtyCanvas?.(true, true);
    if (applied.missing.length) console.warn("Plenio: settings of the song without a field in this workflow", applied.missing);
    toast$1(host, "success", "Song opened", describe(plan, applied));
    return;
  }
  const graph2 = host.app.graph;
  const sheets = graph2 ? documentsIntoSheets(graph2, plan.documents) : 0;
  if (!sheets) {
    throw new PlenioApiError(
      describe(plan, null),
      "Open a workflow with a Song Sheet (a Plenio template) and continue again: the song's texts and score then go into its Song Sheets."
    );
  }
  toast$1(host, "success", "Song texts taken", `${describe(plan, null)} Its texts and score went into this workflow's Song Sheets (${sheets}, manual).`);
}
async function recordOf$1(file) {
  if (isFlac(file)) return projectOfFlac(file);
  if (!/\.json$/i.test(file.name ?? "")) return null;
  try {
    const data = JSON.parse(await file.text());
    return data?.schema === RECORD_SCHEMA ? data : null;
  } catch {
    return null;
  }
}
function droppedRecord(event) {
  const files = [...event.dataTransfer?.files ?? []];
  return files.length === 1 && /\.plenio\.json$/i.test(files[0].name) ? files[0] : null;
}
function droppedFlac(event, app2) {
  const files = [...event.dataTransfer?.files ?? []];
  if (files.length !== 1 || !isFlac(files[0]) || event.shiftKey) return null;
  const canvas = app2.canvas;
  const graph2 = app2.graph;
  if (!canvas?.canvas || event.target !== canvas.canvas || !canvas.convertEventToCanvasOffset || !graph2?.getNodeOnPos) return null;
  const [x, y] = canvas.convertEventToCanvasOffset(event);
  return graph2.getNodeOnPos(x, y) ? null : files[0];
}
function installRecordDrop(host, target = window) {
  const onDrop = (event) => {
    const flac = droppedRecord(event) ? null : droppedFlac(event, host.app);
    const file = flac ?? droppedRecord(event);
    if (!file) return;
    event.preventDefault();
    event.stopImmediatePropagation();
    void (async () => {
      if (flac) {
        const carried = await projectOfFlac(flac);
        if (carried) return continueSong(host, { record: carried, name: flac.name });
        if (!host.app.handleFile) throw new PlenioApiError(`${flac.name} carries no Plenio project.`, "Drop it with Shift held to give it to ComfyUI.");
        return host.app.handleFile(flac);
      }
      const record = await recordOf$1(file);
      if (!record) throw new PlenioApiError(`${file.name} is no Plenio release record.`, "Drop the <name>.plenio.json that Export Release wrote next to the song.");
      await continueSong(host, { record, name: file.name });
    })().catch((error) => {
      const detail = error instanceof FlacProjectError ? `${file.name}: ${error.message}.` : error instanceof PlenioApiError && error.hint ? `${error.message} ${error.hint}` : String(error instanceof Error ? error.message : error);
      toast$1(host, "error", "Song not opened", detail, 3e4);
    });
  };
  target.addEventListener("drop", onDrop, true);
  return () => target.removeEventListener("drop", onDrop, true);
}
async function openContinueSong(host) {
  const stale2 = () => codeIsStale(import.meta.url, loadFresh);
  const { openContinueDialog } = await importOrReload(() => import("./openContinue-B2K9uckL.mjs"), stale2);
  openContinueDialog(host.fetcher, (request) => continueSong(host, request));
}
const DYNAMIC_COMBO = "COMFY_DYNAMICCOMBO_V3";
function savedWidgetValues(info) {
  const named = info?.widgets_values_named;
  if (named && typeof named === "object" && !Array.isArray(named)) return { ...named };
  return Array.isArray(info?.widgets_values) ? [...info.widgets_values] : void 0;
}
function serializable(node) {
  return (node.widgets ?? []).filter((widget2) => widget2.serialize !== false);
}
function matches(node, saved) {
  const widgets = serializable(node);
  if (Array.isArray(saved)) {
    return widgets.length === saved.length && widgets.every((widget2, index) => widget2.value === saved[index]);
  }
  return widgets.every((widget2) => !(widget2.name in saved) || widget2.value === saved[widget2.name]);
}
function offers(widget2, value) {
  const options = widget2.options?.values ?? [];
  return options.includes(value);
}
function restoreWidgetValues(node, saved, combos) {
  if (!saved || !node.widgets || matches(node, saved)) return false;
  let index = 0;
  for (let position = 0; position < node.widgets.length; position++) {
    const widget2 = node.widgets[position];
    if (widget2.serialize === false) continue;
    let value;
    if (Array.isArray(saved)) {
      if (index >= saved.length) break;
      value = saved[index++];
    } else if (widget2.name in saved) {
      value = saved[widget2.name];
    } else {
      continue;
    }
    if (combos.has(widget2.name) && !offers(widget2, value)) return true;
    if (widget2.value !== value) widget2.value = value;
  }
  return true;
}
function dynamicComboNames(input) {
  const names = /* @__PURE__ */ new Set();
  for (const section of Object.values(input ?? {})) {
    for (const [name, spec] of Object.entries(section ?? {})) {
      if (Array.isArray(spec) && spec[0] === DYNAMIC_COMBO) names.add(name);
    }
  }
  return names;
}
const SCHEMA = "plenio.eq/1";
const MAX_BANDS = 8;
const MIN_HZ = 20;
const MAX_HZ = 2e4;
const MAX_GAIN_DB$1 = 12;
const PLOT_DB = 15;
const GAIN_TYPES = ["peak", "low_shelf", "high_shelf"];
const Q_TYPES = ["peak", "notch", "highpass", "lowpass"];
const Q_RANGE = [0.2, 10];
const SLOPE_RANGE = [0.25, 1];
function flat() {
  return { schema: SCHEMA, preamp_db: 0, bands: [] };
}
function parseSettings(text2) {
  if (typeof text2 !== "string" || !text2.trim()) return flat();
  try {
    const data = JSON.parse(text2);
    if (typeof data !== "object" || data === null || !Array.isArray(data.bands)) return null;
    return {
      schema: SCHEMA,
      preamp_db: typeof data.preamp_db === "number" ? data.preamp_db : 0,
      bands: data.bands.map((band, index) => ({
        id: typeof band.id === "string" && band.id ? band.id : `band-${index + 1}`,
        enabled: band.enabled !== false,
        type: band.type ?? "peak",
        frequency_hz: Number(band.frequency_hz ?? 1e3),
        gain_db: Number(band.gain_db ?? 0),
        q: Number(band.q ?? Math.SQRT1_2),
        slope: Number(band.slope ?? 1)
      }))
    };
  } catch {
    return null;
  }
}
function serialize(settings) {
  return JSON.stringify(settings);
}
const round = (value, digits) => Number(value.toFixed(digits));
function clamp$2(value, low, high) {
  return Math.min(high, Math.max(low, value));
}
function plotDb(plot) {
  return plot.db ?? PLOT_DB;
}
const GAIN_RANGES = [6, 12, 18];
const PLOT_DB_BY_RANGE = { 6: 8, 12: 14, 18: 20 };
function withRange$1(plot, range) {
  return { ...plot, db: PLOT_DB_BY_RANGE[range] ?? PLOT_DB };
}
function xOf$1(plot, hz) {
  return Math.log(clamp$2(hz, MIN_HZ, plot.maxHz) / MIN_HZ) / Math.log(plot.maxHz / MIN_HZ) * plot.width;
}
function hzOf(plot, x) {
  return MIN_HZ * (plot.maxHz / MIN_HZ) ** clamp$2(x / plot.width, 0, 1);
}
function yOf$1(plot, db) {
  const span = plotDb(plot);
  return (1 - (clamp$2(db, -span, span) + span) / (2 * span)) * plot.height;
}
function dbOf(plot, y) {
  const span = plotDb(plot);
  return (1 - clamp$2(y / plot.height, 0, 1)) * 2 * span - span;
}
function fineValue(from, to, fine) {
  return fine ? from + (to - from) * 0.2 : to;
}
function curvePath(plot, frequencies, response) {
  return frequencies.map((hz, index) => `${index ? "L" : "M"}${xOf$1(plot, hz).toFixed(1)},${yOf$1(plot, response[index] ?? 0).toFixed(1)}`).join(" ");
}
function maxBandHz(sampleRate) {
  return Math.min(MAX_HZ, 0.45 * sampleRate);
}
function nextId(settings) {
  const used = new Set(settings.bands.map((band) => band.id));
  let index = settings.bands.length + 1;
  while (used.has(`band-${index}`)) index++;
  return `band-${index}`;
}
function addBand(settings, hz, gainDb = 0, sampleRate = 48e3) {
  if (settings.bands.length >= MAX_BANDS) return null;
  const band = {
    id: nextId(settings),
    enabled: true,
    type: "peak",
    frequency_hz: round(clamp$2(hz, MIN_HZ, maxBandHz(sampleRate)), 1),
    gain_db: round(clamp$2(gainDb, -MAX_GAIN_DB$1, MAX_GAIN_DB$1), 1),
    q: 1,
    slope: 1
  };
  return { ...settings, bands: [...settings.bands, band] };
}
function moveBand(settings, id, hz, gainDb, sampleRate = 48e3) {
  return {
    ...settings,
    bands: settings.bands.map(
      (band) => band.id !== id ? band : {
        ...band,
        frequency_hz: round(clamp$2(hz, MIN_HZ, maxBandHz(sampleRate)), 1),
        gain_db: GAIN_TYPES.includes(band.type) ? round(clamp$2(gainDb, -MAX_GAIN_DB$1, MAX_GAIN_DB$1), 1) : band.gain_db
      }
    )
  };
}
function scaleQ(settings, id, factor) {
  return {
    ...settings,
    bands: settings.bands.map((band) => band.id === id ? { ...band, q: round(clamp$2(band.q * factor, 0.2, 10), 3) } : band)
  };
}
function removeBand(settings, id) {
  return { ...settings, bands: settings.bands.filter((band) => band.id !== id) };
}
function describeBand(band) {
  const hz = band.frequency_hz >= 1e3 ? `${round(band.frequency_hz / 1e3, 2)} kHz` : `${Math.round(band.frequency_hz)} Hz`;
  const gain = GAIN_TYPES.includes(band.type) ? ` ${band.gain_db > 0 ? "+" : ""}${round(band.gain_db, 1)} dB` : "";
  return `${band.type.replace("_", " ")} ${hz}${gain}, Q ${round(band.q, 2)}`;
}
function bandChip(band, index) {
  const name = BAND_NAMES[band.type] ?? band.type;
  const hz = band.frequency_hz >= 1e3 ? `${(band.frequency_hz / 1e3).toFixed(2)} kHz` : `${Math.round(band.frequency_hz)} Hz`;
  const gain = GAIN_TYPES.includes(band.type) ? ` ${band.gain_db > 0 ? "+" : ""}${band.gain_db.toFixed(1)} dB` : "";
  const shape = Q_TYPES.includes(band.type) ? ` Q ${round(band.q, 2)}` : "";
  return `● ${index + 1} ${name} ${hz}${gain}${shape}${band.enabled ? "" : " (off)"}`;
}
const BAND_NAMES = {
  peak: "Bell",
  low_shelf: "Low shelf",
  high_shelf: "High shelf",
  highpass: "Low cut",
  lowpass: "High cut",
  notch: "Notch"
};
function parseField(text2, { kilo = false } = {}) {
  let value = text2.trim().replace(",", ".").replace(/\s*(hz|db)$/i, "");
  let factor = 1;
  if (kilo && /k$/i.test(value)) {
    factor = 1e3;
    value = value.slice(0, -1).trim();
  }
  if (!/^[+-]?(\d+\.?\d*|\.\d+)(e[+-]?\d+)?$/i.test(value)) return null;
  const number = Number(value) * factor;
  return Number.isFinite(number) ? number : null;
}
function finiteOr(value, fallback) {
  const number = Number(value);
  return Number.isFinite(number) ? number : fallback;
}
function editBand(settings, id, patch, sampleRate = 48e3) {
  return {
    ...settings,
    bands: settings.bands.map((band) => {
      if (band.id !== id) return band;
      const next = { ...band, ...patch };
      return {
        ...next,
        frequency_hz: round(clamp$2(finiteOr(next.frequency_hz, band.frequency_hz), MIN_HZ, maxBandHz(sampleRate)), 1),
        gain_db: round(clamp$2(finiteOr(next.gain_db, band.gain_db), -MAX_GAIN_DB$1, MAX_GAIN_DB$1), 1),
        q: round(clamp$2(finiteOr(next.q, band.q), Q_RANGE[0], Q_RANGE[1]), 3),
        slope: round(clamp$2(finiteOr(next.slope, band.slope), SLOPE_RANGE[0], SLOPE_RANGE[1]), 2),
        enabled: next.enabled !== false
      };
    })
  };
}
function resetBandGain(settings, id) {
  return editBand(settings, id, { gain_db: 0 });
}
function spectrumPath(plot, frequencies, powerDb, { heightFraction = 0.7 } = {}) {
  if (!frequencies.length || frequencies.length !== powerDb.length) return "";
  const values = powerDb.filter((value) => Number.isFinite(value));
  if (!values.length) return "";
  const high = Math.max(...values);
  const low = Math.min(...values);
  const span = Math.max(high - low, 1e-6);
  const bottom = plot.height - 4;
  const top = bottom - Math.max(12, plot.height * clamp$2(heightFraction, 0.1, 0.95));
  const points = frequencies.map((hz, index) => {
    const value = powerDb[index];
    const norm = Number.isFinite(value) ? (value - low) / span : 0;
    return `${xOf$1(plot, hz).toFixed(1)},${(bottom - norm * (bottom - top)).toFixed(1)}`;
  });
  return `M${points.join(" L")} L${plot.width.toFixed(1)},${bottom.toFixed(1)} L0,${bottom.toFixed(1)} Z`;
}
class EqHistory {
  constructor(initial, limit = 50) {
    this.limit = limit;
    this.entries = [initial];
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
  push(settings) {
    if (serialize(settings) === serialize(this.current)) return;
    this.entries = this.entries.slice(0, this.index + 1);
    this.entries.push(settings);
    if (this.entries.length > this.limit) this.entries.shift();
    this.index = this.entries.length - 1;
  }
  undo() {
    if (!this.canUndo) return null;
    this.index -= 1;
    return this.current;
  }
  redo() {
    if (!this.canRedo) return null;
    this.index += 1;
    return this.current;
  }
  reset(settings) {
    this.entries = [settings];
    this.index = 0;
  }
}
const SVG = "http://www.w3.org/2000/svg";
const WIDGET$1 = "plenio_eq_panel";
const BANDS_WIDGET = "mode.bands";
const CAPTURE = { capture: true };
const PLOT_SIZE = { width: 560, height: 260 };
const BAND_COLORS = ["#4aa3ff", "#f0a35e", "#6fbf73", "#d873c8", "#e0c65a", "#5ac8c8", "#b28df0", "#e08a8a"];
let presets$1 = null;
function svg(name, attributes) {
  const element2 = document.createElementNS(SVG, name);
  for (const [key, value] of Object.entries(attributes)) element2.setAttribute(key, String(value));
  return element2;
}
function element$1(tag, className, text2) {
  const node = document.createElement(tag);
  if (className) node.className = className;
  if (text2 !== void 0) node.textContent = text2;
  return node;
}
function button(className, text2, label) {
  const node = document.createElement("button");
  node.className = className;
  node.textContent = text2;
  node.setAttribute("aria-label", label);
  node.title = label;
  return node;
}
function widget$1(node, name) {
  return node.widgets?.find((w) => w.name === name);
}
function sameBands(one, other) {
  return one.bands.length === other.bands.length && one.bands.every((band, index) => {
    const twin = other.bands[index];
    return twin !== void 0 && band.type === twin.type && band.enabled === twin.enabled && Math.abs(band.frequency_hz - twin.frequency_hz) < 0.5 && Math.abs(band.gain_db - twin.gain_db) < 0.05 && Math.abs(band.q - twin.q) < 0.01;
  });
}
function addEqCurve(node, fetcher2) {
  const root = element$1("div", "plenio-eq");
  const toolbar = element$1("div", "plenio-eq-tools");
  const presetSelect = element$1("select");
  presetSelect.setAttribute("aria-label", "EQ preset");
  presetSelect.title = "EQ preset: sets every band at once (the list comes from resources/presets/eq.json)";
  const rangeSelect = element$1("select");
  rangeSelect.setAttribute("aria-label", "Gain range");
  rangeSelect.title = "Gain range: the dB axis of the curve and how far a drag may go";
  for (const range2 of GAIN_RANGES) rangeSelect.append(new Option(`±${range2} dB`, String(range2)));
  const undoButton = button("", "↶", "Undo the last band change");
  const redoButton = button("", "↷", "Redo the last band change");
  const resetButton = button("", "reset", "Remove every band");
  const compareButton = button("", "compare", "Show the curve without the EQ (bypass)");
  const textButton = button("", "bands as text", "Show or hide the plenio.eq/1 JSON widget");
  const info = element$1("span", "plenio-eq-info");
  info.setAttribute("aria-live", "polite");
  info.title = "What the panel is showing right now (the selected band, a note, or a hint)";
  toolbar.append(presetSelect, rangeSelect, undoButton, redoButton, resetButton, compareButton, textButton, info);
  const modeRow = element$1("div", "plenio-eq-mode");
  const plot = svg("svg", {
    viewBox: `0 0 ${PLOT_SIZE.width} ${PLOT_SIZE.height}`,
    class: "plenio-eq-plot",
    role: "img",
    preserveAspectRatio: "none"
  });
  plot.setAttribute("aria-label", "EQ response curve");
  plot.setAttribute("tabindex", "0");
  plot.setAttribute("title", "Drag a handle to move a band (Shift = fine), wheel = Q, double-click = new band, Delete = remove");
  const strip = element$1("div", "plenio-eq-strip");
  const editor = element$1("div", "plenio-eq-editor");
  const editorFields = element$1("div", "plenio-eq-fields");
  editor.append(editorFields);
  root.append(toolbar, modeRow, plot, strip, editor);
  const panel = node.addDOMWidget(WIDGET$1, WIDGET$1, root, {
    serialize: false,
    getValue: () => "",
    setValue: () => {
    },
    getMinHeight: () => 420,
    getMaxHeight: () => 620
  });
  panel.serialize = false;
  let shown = { sampleRate: 48e3, frequencies: [], response: [], settings: flat(), readonly: true, note: "" };
  let proposalMode = null;
  let selected = null;
  let compare = false;
  let range = 12;
  let presetName = null;
  let presetItems = [];
  let request = 0;
  let timer;
  let liveTimer;
  let dragStart = null;
  let restoreFocus = false;
  const handles = /* @__PURE__ */ new Map();
  let curve = null;
  const history = new EqHistory(flat());
  const bandsWidget = () => widget$1(node, BANDS_WIDGET);
  const currentRange = () => range;
  const limit = () => withRange$1({ ...PLOT_SIZE, maxHz: Math.min(2e4, shown.sampleRate / 2) }, currentRange());
  function writeBands(settings, { record = true } = {}) {
    const target = bandsWidget();
    if (!target) return;
    const text2 = serialize(settings);
    target.value = text2;
    target.callback?.(text2);
    if (record) history.push(settings);
    shown = { ...shown, settings };
    draw();
    refresh(0);
  }
  async function refresh(delay = 120) {
    clearTimeout(timer);
    timer = setTimeout(async () => {
      const current = String(widget$1(node, "mode")?.value ?? "flat");
      if (current !== "manual") {
        if (current === "flat") {
          shown = {
            ...shown,
            settings: flat(),
            response: shown.frequencies.map(() => 0),
            readonly: true,
            note: "flat: no change"
          };
        } else if (proposalMode !== current) {
          shown = {
            ...shown,
            settings: flat(),
            response: shown.frequencies.map(() => 0),
            readonly: true,
            note: `${current}: the bands are fitted to your audio when the workflow runs - run once to see the proposal here`
          };
        } else {
          shown = { ...shown, readonly: true };
        }
        draw();
        return;
      }
      const settings = parseSettings(bandsWidget()?.value);
      if (!settings) {
        shown = { ...shown, readonly: true, note: "the bands are not valid JSON" };
        draw();
        return;
      }
      if (serialize(settings) !== serialize(history.current)) history.reset(settings);
      const id = ++request;
      try {
        const result = await eqResponse(fetcher2, settings, shown.sampleRate);
        if (id !== request) return;
        shown = {
          ...shown,
          frequencies: result.frequency_hz,
          response: result.response_db,
          settings: result.settings,
          readonly: false,
          note: ""
        };
      } catch (error) {
        shown = { ...shown, readonly: false, note: error instanceof Error ? error.message : String(error) };
      }
      draw();
    }, delay);
  }
  const presetSettings = (item) => ({
    ...item.settings,
    bands: item.settings.bands.slice(0, MAX_BANDS)
  });
  function activePreset() {
    if (!presetName) return "";
    const item = presetItems.find((candidate) => candidate.name === presetName);
    return item && sameBands(presetSettings(item), shown.settings) ? presetName : "";
  }
  function draw() {
    plot.replaceChildren();
    handles.clear();
    curve = null;
    const box = limit();
    for (const db of [-box.db, -box.db / 2, 0, box.db / 2, box.db]) {
      plot.append(
        svg("line", { x1: 0, x2: box.width, y1: yOf$1(box, db), y2: yOf$1(box, db), class: db ? "grid" : "grid zero" })
      );
    }
    for (const hz of [100, 1e3, 1e4]) {
      plot.append(svg("line", { x1: xOf$1(box, hz), x2: xOf$1(box, hz), y1: 0, y2: box.height, class: "grid" }));
    }
    if (shown.beforeDb?.length === shown.frequencies.length) {
      plot.append(svg("path", { d: spectrumPath(box, shown.frequencies, shown.beforeDb), class: "spectrum before" }));
    }
    if (shown.afterDb?.length === shown.frequencies.length) {
      plot.append(svg("path", { d: spectrumPath(box, shown.frequencies, shown.afterDb), class: "spectrum after" }));
    }
    if (compare) {
      plot.append(svg("line", { x1: 0, x2: box.width, y1: yOf$1(box, 0), y2: yOf$1(box, 0), class: "curve flat" }));
    } else if (shown.frequencies.length) {
      curve = svg("path", { d: curvePath(box, shown.frequencies, shown.response), class: "curve" });
      plot.append(curve);
    }
    if (!shown.readonly && !compare) {
      shown.settings.bands.forEach((band2, index) => {
        const colour = BAND_COLORS[index % BAND_COLORS.length];
        const gain = GAIN_TYPES.includes(band2.type) ? band2.gain_db : 0;
        const handle = svg("circle", {
          cx: xOf$1(box, band2.frequency_hz),
          cy: yOf$1(box, gain),
          r: band2.id === selected ? 9 : 7,
          class: band2.id === selected ? "handle selected" : "handle",
          style: `stroke: ${colour}`,
          tabindex: 0,
          "data-band": band2.id
        });
        handle.setAttribute("aria-label", `Band ${index + 1}: ${describeBand(band2)}`);
        if (!band2.enabled) handle.classList.add("disabled");
        handle.append(svg("title", {}));
        handle.lastChild.textContent = `Band ${index + 1}: ${describeBand(band2)}`;
        handle.addEventListener("pointerdown", (event) => startDrag(event, band2.id));
        handle.addEventListener("dblclick", (event) => {
          event.stopPropagation();
          writeBands(resetBandGain(shown.settings, band2.id));
        });
        handle.addEventListener("focus", () => select(band2.id));
        handle.addEventListener("keydown", (event) => onKey(event, band2.id));
        handle.addEventListener("wheel", (event) => {
          event.preventDefault();
          const factor = event.deltaY < 0 ? 1.15 : 1 / 1.15;
          writeBands(scaleQ(shown.settings, band2.id, factor));
        });
        handle.addEventListener("contextmenu", (event) => {
          event.preventDefault();
          writeBands(removeBand(shown.settings, band2.id));
        });
        plot.append(handle);
        handles.set(band2.id, handle);
      });
    }
    drawStrip();
    drawEditor();
    drawModeRow();
    const band = shown.settings.bands.find((b) => b.id === selected);
    info.textContent = shown.note || (compare ? "compare: the curve is off (the node still applies it)" : band ? describeBand(band) : shown.readonly ? `${shown.settings.bands.length} band(s)` : `drag a handle, Shift = fine, wheel = Q, double-click = add · ${shown.settings.bands.length}/${MAX_BANDS}`);
    presetSelect.disabled = shown.readonly;
    undoButton.disabled = !history.canUndo;
    redoButton.disabled = !history.canRedo;
    resetButton.disabled = shown.readonly || !shown.settings.bands.length;
    if (restoreFocus) {
      restoreFocus = false;
      if (selected) handles.get(selected)?.focus({ preventScroll: true });
    }
    rangeSelect.value = String(range);
    presetSelect.value = activePreset();
    compareButton.classList.toggle("active", compare);
    textButton.hidden = !widget$1(node, BANDS_WIDGET);
    textButton.classList.toggle("active", isTextShown());
    node.setDirtyCanvas?.(true, true);
  }
  function drawStrip() {
    strip.replaceChildren();
    if (shown.readonly && !shown.settings.bands.length) {
      strip.append(element$1("span", "plenio-eq-hint", shown.note || "no bands"));
      return;
    }
    shown.settings.bands.forEach((band, index) => {
      const chip = element$1("button", "plenio-eq-chip", bandChip(band, index));
      chip.style.borderLeftColor = BAND_COLORS[index % BAND_COLORS.length];
      chip.classList.toggle("selected", band.id === selected);
      chip.classList.toggle("disabled", !band.enabled);
      chip.setAttribute("aria-label", `Edit band ${index + 1}`);
      chip.title = `Band ${index + 1}: ${describeBand(band)} - click to open its fields`;
      chip.addEventListener("click", (event) => {
        event.stopPropagation();
        selected = selected === band.id ? null : band.id;
        draw();
      });
      strip.append(chip);
    });
  }
  function drawEditor() {
    editorFields.replaceChildren();
    const band = shown.settings.bands.find((b) => b.id === selected);
    if (!band || shown.readonly) {
      editor.style.display = "none";
      return;
    }
    editor.style.display = "";
    const label = element$1("span", "name", `Band ${shown.settings.bands.indexOf(band) + 1}`);
    label.title = "The selected band";
    const type = element$1("select");
    type.setAttribute("aria-label", "Band type");
    type.title = "Band type: bell and shelves change the gain, the cuts and the notch do not";
    for (const [value, name] of Object.entries(BAND_NAMES)) type.append(new Option(name, value));
    type.value = band.type;
    type.addEventListener("change", () => writeBands(editBand(shown.settings, band.id, { type: type.value })));
    const enabled = element$1("input");
    enabled.type = "checkbox";
    enabled.checked = band.enabled;
    enabled.setAttribute("aria-label", "Band enabled");
    enabled.title = "Band enabled: off keeps the band in the list but out of the response";
    enabled.addEventListener("change", () => writeBands(editBand(shown.settings, band.id, { enabled: enabled.checked })));
    const fields = [
      [
        "Hz",
        `${band.frequency_hz}`,
        70,
        (value) => commitField(band.id, "frequency_hz", parseField(value, { kilo: true }))
      ],
      ["dB", `${band.gain_db}`, 60, (value) => commitField(band.id, "gain_db", parseField(value))],
      ["Q", `${band.q}`, 60, (value) => commitField(band.id, "q", parseField(value))]
    ];
    editorFields.append(label, type, enabled);
    for (const [name, value, width, commit] of fields) {
      const field = element$1("input", "number");
      field.value = value;
      field.style.width = `${width}px`;
      field.setAttribute("aria-label", `Band ${name}`);
      field.title = name === "Hz" ? "Frequency of the band in Hz (the centre of a bell, the corner of a shelf)" : name === "dB" ? "Gain in dB (bell and shelves; the cuts and the notch have none)" : "Q: how narrow the band is - higher Q, smaller range";
      const apply = () => {
        if (!commit(field.value)) field.value = value;
      };
      field.addEventListener("keydown", (event) => {
        if (event.key === "Enter") apply();
      });
      field.addEventListener("blur", apply);
      if (name === "dB" && !GAIN_TYPES.includes(band.type) || name === "Q" && !Q_TYPES.includes(band.type)) {
        field.disabled = true;
      }
      editorFields.append(field);
    }
    const remove = button("", "remove", "Remove this band");
    remove.addEventListener("click", (event) => {
      event.stopPropagation();
      selected = null;
      writeBands(removeBand(shown.settings, band.id));
    });
    editorFields.append(remove);
  }
  function drawModeRow() {
    modeRow.replaceChildren();
    const name = String(widget$1(node, "mode")?.value ?? "flat");
    if (name === "manual" || name === "flat") {
      modeRow.style.display = "none";
      return;
    }
    modeRow.style.display = "";
    modeRow.append(
      element$1(
        "span",
        "plenio-eq-hint",
        proposalMode === name ? `applied proposal (${shown.settings.bands.length} band(s), ${name})` : `${name}: no proposal yet - it is computed on the next run`
      )
    );
    const edit = button("", "Edit these bands", "Copy the proposal into manual bands and edit it");
    edit.disabled = !shown.settings.bands.length;
    edit.addEventListener("click", (event) => {
      event.stopPropagation();
      const combo = widget$1(node, "mode");
      if (!combo) return;
      combo.value = "manual";
      combo.callback?.("manual");
      const created = bandsWidget();
      if (created) {
        const text2 = serialize(shown.settings);
        created.value = text2;
        created.callback?.(text2);
      }
      history.reset(shown.settings);
      watch();
      void refresh(0);
    });
    modeRow.append(edit);
  }
  function select(id) {
    selected = id;
    restoreFocus = true;
    draw();
  }
  function selectLive(id) {
    selected = id;
    paintLive();
  }
  function paintLive() {
    const box = limit();
    shown.settings.bands.forEach((band2) => {
      const handle = handles.get(band2.id);
      if (!handle) return;
      const gain = GAIN_TYPES.includes(band2.type) ? band2.gain_db : 0;
      handle.setAttribute("cx", String(xOf$1(box, band2.frequency_hz)));
      handle.setAttribute("cy", String(yOf$1(box, gain)));
      handle.classList.toggle("selected", band2.id === selected);
      handle.setAttribute("r", band2.id === selected ? "9" : "7");
    });
    if (curve && shown.frequencies.length) curve.setAttribute("d", curvePath(box, shown.frequencies, shown.response));
    const band = shown.settings.bands.find((b) => b.id === selected);
    if (band) info.textContent = describeBand(band);
  }
  function refreshLive() {
    clearTimeout(liveTimer);
    liveTimer = setTimeout(async () => {
      const settings = shown.settings;
      const id = ++request;
      try {
        const result = await eqResponse(fetcher2, settings, shown.sampleRate);
        if (id !== request) return;
        shown = { ...shown, frequencies: result.frequency_hz, response: result.response_db };
        paintLive();
      } catch {
      }
    }, 60);
  }
  function isTextShown() {
    const target = widget$1(node, BANDS_WIDGET);
    return Boolean(target) && !target?.plenioHidden;
  }
  function setTextShown(shown_) {
    const target = widget$1(node, BANDS_WIDGET);
    if (!target) return;
    target.plenioHidden = !shown_;
    if (shown_) {
      delete target.computeSize;
    } else {
      target.computeSize = () => [0, -4];
    }
    node.setDirtyCanvas?.(true, true);
  }
  function commitField(id, key, value) {
    if (value === null) return false;
    const band = shown.settings.bands.find((b) => b.id === id);
    if (band && band[key] === value) return true;
    writeBands(editBand(shown.settings, id, { [key]: value }));
    return true;
  }
  function startDrag(event, id) {
    event.preventDefault();
    event.stopPropagation();
    if (selected !== id) selectLive(id);
    const band = shown.settings.bands.find((b) => b.id === id);
    if (!band) return;
    dragStart = { hz: band.frequency_hz, db: band.gain_db };
    let moved = false;
    let done = false;
    const origin = event.currentTarget;
    try {
      origin?.setPointerCapture?.(event.pointerId);
    } catch {
    }
    const box = plot.getBoundingClientRect();
    const left = box.width ? box.left : 0;
    const top = box.height ? box.top : 0;
    const width = box.width || PLOT_SIZE.width;
    const height = box.height || PLOT_SIZE.height;
    const inside = (x, y) => x >= left - 1 && x <= left + width + 1 && y >= top - 1 && y <= top + height + 1;
    function finish() {
      if (done) return;
      done = true;
      try {
        origin?.releasePointerCapture?.(event.pointerId);
      } catch {
      }
      window.removeEventListener("pointermove", move, CAPTURE);
      window.removeEventListener("pointerup", finish, CAPTURE);
      window.removeEventListener("pointercancel", finish, CAPTURE);
      window.removeEventListener("blur", finish, CAPTURE);
      dragStart = null;
      if (moved) writeBands(shown.settings);
    }
    const move = (e) => {
      if (done || !dragStart) return;
      if (e.buttons === 0) {
        finish();
        return;
      }
      if (!inside(e.clientX, e.clientY)) return;
      const scaleX = PLOT_SIZE.width / width;
      const scaleY = PLOT_SIZE.height / height;
      const x = (e.clientX - left) * scaleX;
      const y = (e.clientY - top) * scaleY;
      const grabX = xOf$1(limit(), dragStart.hz);
      const grabY = yOf$1(limit(), dragStart.db);
      const hz = hzOf(limit(), fineValue(grabX, x, e.shiftKey));
      const db = dbOf(limit(), fineValue(grabY, y, e.shiftKey));
      shown = { ...shown, settings: moveBand(shown.settings, id, hz, db, shown.sampleRate) };
      moved = true;
      paintLive();
      refreshLive();
    };
    window.addEventListener("pointermove", move, CAPTURE);
    window.addEventListener("pointerup", finish, CAPTURE);
    window.addEventListener("pointercancel", finish, CAPTURE);
    window.addEventListener("blur", finish, CAPTURE);
  }
  function onKey(event, id) {
    const band = shown.settings.bands.find((b) => b.id === id);
    if (!band) return;
    const step = event.shiftKey ? 0.1 : 0.5;
    const ratio = event.shiftKey ? 1.01 : 1.06;
    let next = null;
    if (event.key === "ArrowUp") next = moveBand(shown.settings, id, band.frequency_hz, band.gain_db + step, shown.sampleRate);
    else if (event.key === "ArrowDown") next = moveBand(shown.settings, id, band.frequency_hz, band.gain_db - step, shown.sampleRate);
    else if (event.key === "ArrowRight") next = moveBand(shown.settings, id, band.frequency_hz * ratio, band.gain_db, shown.sampleRate);
    else if (event.key === "ArrowLeft") next = moveBand(shown.settings, id, band.frequency_hz / ratio, band.gain_db, shown.sampleRate);
    else if (event.key === "+") next = scaleQ(shown.settings, id, 1.15);
    else if (event.key === "-") next = scaleQ(shown.settings, id, 1 / 1.15);
    else if (event.key === "0") next = resetBandGain(shown.settings, id);
    else if (event.key === "Delete" || event.key === "Backspace") next = removeBand(shown.settings, id);
    if (next) {
      event.preventDefault();
      writeBands(next);
    }
  }
  plot.addEventListener("keydown", (event) => {
    if (selected && event.target === plot) onKey(event, selected);
  });
  plot.addEventListener("dblclick", (event) => {
    if (shown.readonly || compare) return;
    const box = plot.getBoundingClientRect();
    const scaleX = PLOT_SIZE.width / (box.width || PLOT_SIZE.width);
    const scaleY = PLOT_SIZE.height / (box.height || PLOT_SIZE.height);
    const x = (event.clientX - box.left) * scaleX;
    const y = (event.clientY - box.top) * scaleY;
    const next = addBand(shown.settings, hzOf(limit(), x), dbOf(limit(), y), shown.sampleRate);
    if (next) {
      selected = next.bands[next.bands.length - 1].id;
      writeBands(next);
    } else {
      shown = { ...shown, note: `the EQ has at most ${MAX_BANDS} bands` };
      draw();
    }
  });
  presetSelect.append(new Option("preset…", ""));
  presets$1 ??= eqPresets(fetcher2).then((data) => data.manual).catch(() => []);
  void presets$1.then((items) => {
    presetItems = items;
    for (const item of items) presetSelect.append(new Option(item.name, item.name));
    presetSelect.value = activePreset();
  });
  presetSelect.addEventListener("change", async () => {
    const item = (await presets$1)?.find((p) => p.name === presetSelect.value);
    if (!item) return;
    presetName = item.name;
    writeBands(presetSettings(item));
  });
  rangeSelect.addEventListener("change", () => {
    const value = Number(rangeSelect.value);
    range = GAIN_RANGES.find((candidate) => candidate === value) ?? 12;
    draw();
  });
  undoButton.addEventListener("click", () => {
    const previous = history.undo();
    if (previous) writeBands(previous, { record: false });
  });
  redoButton.addEventListener("click", () => {
    const next = history.redo();
    if (next) writeBands(next, { record: false });
  });
  resetButton.addEventListener("click", () => {
    selected = null;
    writeBands(flat());
  });
  compareButton.addEventListener("click", () => {
    compare = !compare;
    draw();
  });
  textButton.addEventListener("click", () => {
    setTextShown(!isTextShown());
    draw();
  });
  function watch() {
    for (const name of ["mode", BANDS_WIDGET]) {
      const target = widget$1(node, name);
      if (!target || target.plenioWatched) continue;
      target.plenioWatched = true;
      const original = target.callback;
      target.callback = (value) => {
        original?.(value);
        setTimeout(() => {
          if (!isTextShown()) setTextShown(false);
          void refresh();
        });
      };
    }
  }
  watch();
  setTextShown(false);
  void refresh(0);
  let watchedMode = null;
  let watchedBands = null;
  const follow = setInterval(() => {
    if (!root.isConnected) {
      clearInterval(follow);
      return;
    }
    const mode = String(widget$1(node, "mode")?.value ?? "flat");
    const bands = String(bandsWidget()?.value ?? "");
    if (mode === watchedMode && bands === watchedBands) return;
    watchedMode = mode;
    watchedBands = bands;
    watch();
    void refresh(0);
  }, 700);
  return {
    showExecuted(output) {
      const items = output?.plenio_eq;
      const last = items?.[items.length - 1];
      if (!last) return;
      const mode = String(widget$1(node, "mode")?.value ?? "flat");
      const manual = mode === "manual";
      proposalMode = manual || mode === "flat" ? null : mode;
      shown = {
        sampleRate: last.sample_rate,
        frequencies: last.frequency_hz,
        response: last.response_db,
        settings: last.settings,
        readonly: !manual,
        note: manual ? "" : `applied: ${last.settings.bands.length} band(s)`,
        beforeDb: last.spectrum_before_db,
        afterDb: last.spectrum_after_db
      };
      if (!manual) draw();
      else void refresh(0);
    }
  };
}
const MODE_BEFORE_0_2_2 = {
  PlenioSongBrief: "one song, stop to review",
  PlenioCoverBrief: "one cover, stop to review"
};
const TEXT_WIDGETS = new Set(TEXT_FIELDS.map((field) => WIDGET_OF[field]));
function legacyPlaceholderFields(name, values) {
  if (!(name in MODE_BEFORE_0_2_2) || !values || typeof values !== "object" || Array.isArray(values)) return [];
  return Object.entries(values).filter(([widget2, value]) => TEXT_WIDGETS.has(widget2) && isLegacyPlaceholder(value)).map(([widget2]) => widget2);
}
const LYRICS_FROM = ["written from the idea below", "my own, sung as written below"];
const SONG_VOCALS_INDEX = 7;
const LYRICS_INDEX = SONG_VOCALS_INDEX + 4;
function migrateSongLyrics(values) {
  if (!["sung", "sparse vocals"].includes(String(values[SONG_VOCALS_INDEX]))) return values;
  if (LYRICS_FROM.includes(values[LYRICS_INDEX])) return values;
  return [...values.slice(0, LYRICS_INDEX), LYRICS_FROM[0], "", ...values.slice(LYRICS_INDEX)];
}
function comboOptions(nodeData, name) {
  for (const section of Object.values(nodeData.input ?? {})) {
    const spec = section?.[name];
    if (!Array.isArray(spec)) continue;
    if (Array.isArray(spec[0])) return spec[0];
    const options = spec[1]?.options;
    return Array.isArray(options) ? options : [];
  }
  return [];
}
const RENAMED_VALUES = {
  PlenioSongBrief: { arrangement: { simple: "off" } },
  PlenioCoverBrief: { arrangement: { simple: "off" } }
};
function renameWidgetValues(type, widgets) {
  const renamed = RENAMED_VALUES[type];
  if (!renamed) return [];
  const changed = [];
  for (const widget2 of widgets ?? []) {
    const value = renamed[widget2.name]?.[String(widget2.value)];
    if (value === void 0) continue;
    widget2.value = value;
    changed.push(widget2.name);
  }
  return changed;
}
const TAGS_INDEX = 6;
const TAG_FIELDS_BEFORE_0_8_1 = 8;
const EXPORT_VALUES_BEFORE_0_8_1 = 18;
function migrateExportTags(values) {
  if (values[TAGS_INDEX] !== "tags" || values.length > EXPORT_VALUES_BEFORE_0_8_1) return values;
  const at2 = TAGS_INDEX + 1 + TAG_FIELDS_BEFORE_0_8_1;
  return [...values.slice(0, at2), "", ...values.slice(at2)];
}
function migrateWidgetValues(nodeData, info) {
  if (nodeData.name === "PlenioExportRelease" && info && Array.isArray(info.widgets_values)) {
    const values2 = migrateExportTags(info.widgets_values);
    return values2 === info.widgets_values ? info : { ...info, widgets_values: values2 };
  }
  const legacy2 = MODE_BEFORE_0_2_2[nodeData.name];
  if (!legacy2 || !info) return info;
  const modes = comboOptions(nodeData, "mode");
  const values = info.widgets_values;
  const named = info.widgets_values_named;
  let migrated = info;
  if (Array.isArray(values) && values.length && !modes.includes(values[0])) {
    migrated = { ...migrated, widgets_values: [legacy2, ...values] };
  }
  if (named && typeof named === "object" && !Array.isArray(named) && !("mode" in named)) {
    migrated = { ...migrated, widgets_values_named: { mode: legacy2, ...named } };
  }
  const cleared = legacyPlaceholderFields(nodeData.name, migrated.widgets_values_named);
  if (cleared.length) {
    const named2 = { ...migrated.widgets_values_named };
    for (const widget2 of cleared) named2[widget2] = "";
    migrated = { ...migrated, widgets_values_named: named2 };
  }
  if (nodeData.name === "PlenioSongBrief" && Array.isArray(migrated.widgets_values)) {
    const lyrics = migrateSongLyrics(migrated.widgets_values);
    if (lyrics !== migrated.widgets_values) migrated = { ...migrated, widgets_values: lyrics };
  }
  return migrated;
}
const MODEL_CHOICE = "PlenioModelChoice";
const MISSING_EVENT = "plenio.models_missing";
const AUTO = "auto";
const FILE_WIDGET = "component.file";
function stem(file) {
  return file.replace(/\.(safetensors|ckpt|bin|gguf|pt|pth)$/i, "");
}
function shortReason(reason) {
  const after = reason.includes(": ") ? reason.slice(reason.indexOf(": ") + 2) : reason;
  return after.split(",")[0].trim();
}
function optionLabel(value, info) {
  const text2 = String(value ?? "");
  if (text2 === AUTO) {
    const pick = info?.pick;
    if (!pick?.file) return AUTO;
    const how = pick.source === "config" ? "pinned in config.toml" : shortReason(pick.reason);
    return `${AUTO} · ${stem(pick.file)} · ${how}${pick.installed ? "" : " · to download"}`;
  }
  const problem = info?.files?.[text2];
  return problem ? `${text2} · does not fit: ${problem}` : text2;
}
function missingNotice(detail) {
  const file = detail.file || "a model file";
  const folder = detail.folder ? `models/${detail.folder}` : "its model folder";
  const where = detail.url ? `Download it from ${detail.url} into ${folder}, then run again.` : `It is a file of your own: put it into ${folder}, or set the field to auto.`;
  return { summary: `Model missing: ${file}`, detail: where };
}
function lacksFile(value, info) {
  if (!info) return false;
  const text2 = String(value ?? "");
  if (text2 === AUTO) return info.pick ? !info.pick.installed : false;
  return !(text2 in info.files);
}
function componentOf(node) {
  return String(node.widgets?.find((w) => w.name === "component")?.value ?? "");
}
function feedsOnlyBypassed(choice) {
  const { outputs, graph: graph2 } = choice;
  const links = (Array.isArray(outputs) ? outputs : []).flatMap((output) => output.links ?? []);
  return links.length > 0 && links.every((id) => {
    const link = graph2?.getLink?.(id);
    const mode = link ? graph2?.getNodeById?.(link.target_id)?.mode : void 0;
    return mode === 4 || mode === 2;
  });
}
function blocksLackFiles(nodes, info) {
  let known2 = false;
  for (const node of nodes) {
    for (const choice of [node, ...node.subgraph?.nodes ?? []]) {
      if (choice.type !== MODEL_CHOICE || feedsOnlyBypassed(choice)) continue;
      const facts = info(componentOf(choice));
      if (!facts) continue;
      known2 = true;
      if (lacksFile(choice.widgets?.find((w) => w.name === FILE_WIDGET)?.value, facts)) return true;
    }
  }
  return known2 ? false : null;
}
function labelWidget(widget2, info) {
  const getOptionLabel = (value) => optionLabel(value, info());
  if (widget2.options && typeof widget2.options === "object") {
    try {
      ;
      widget2.options.getOptionLabel = getOptionLabel;
      return;
    } catch {
    }
  }
  try {
    widget2.options = { ...widget2.options, getOptionLabel };
  } catch {
  }
}
async function loadModelFiles(fetcher2) {
  try {
    const response = await fetcher2.fetchApi("/plenio/models/files");
    if (!response.ok) return {};
    const data = await response.json();
    return data.components ?? {};
  } catch {
    return {};
  }
}
class ModelChoiceLabels {
  constructor(fetcher2) {
    this.fetcher = fetcher2;
  }
  fetcher;
  files = {};
  info(component) {
    return this.files[component];
  }
  async refresh() {
    this.files = await loadModelFiles(this.fetcher);
  }
  /** The node's file field shows the labels of its current component (its child widget is made anew when the
   * component changes: called again then). */
  label(node) {
    const widget2 = node.widgets?.find((w) => w.name === FILE_WIDGET);
    if (widget2) labelWidget(widget2, () => this.info(componentOf(node)));
  }
  /** A block's promoted fields that show a Model Choice inside it: the field whose list is that node's list. */
  labelBlock(block) {
    const inner = (block.subgraph?.nodes ?? []).filter((n) => n.type === MODEL_CHOICE || n.comfyClass === MODEL_CHOICE);
    const taken = /* @__PURE__ */ new Set();
    for (const choice of inner) {
      const own = choice.widgets?.find((w) => w.name === FILE_WIDGET);
      const values = own?.options?.values;
      if (!Array.isArray(values)) continue;
      const host = (block.widgets ?? []).find(
        (w) => !taken.has(w) && w.type === "combo" && sameList(w.options?.values, values)
      );
      if (!host) continue;
      taken.add(host);
      const component = componentOf(choice);
      labelWidget(host, () => this.info(component));
    }
  }
}
function sameList(a, b) {
  return Array.isArray(a) && a.length === b.length && a.every((value, index) => value === b[index]);
}
const payloads = /* @__PURE__ */ new Map();
const listeners$1 = /* @__PURE__ */ new Set();
function setPayload(nodeId, payload) {
  payloads.set(nodeId, payload);
  for (const listener of listeners$1) listener(nodeId);
}
function getPayload(nodeId) {
  return payloads.get(nodeId) ?? null;
}
function onPayload(listener) {
  listeners$1.add(listener);
  return () => listeners$1.delete(listener);
}
const asrNotes = /* @__PURE__ */ new Map();
function setAsrNote(note) {
  if (note?.draft_sha256) asrNotes.set(note.draft_sha256, note);
}
function getAsrNote(draftSha256) {
  return draftSha256 ? asrNotes.get(draftSha256) ?? null : null;
}
const PLAYER_COMMAND = "Plenio.OpenPlayer";
const PLAYER_TAB = "plenio-player";
const BUTTON = "▶ Open in the Plenio Player";
function toast(app2, severity, summary, detail, life = 12e3) {
  app2.extensionManager?.toast?.add({ severity, summary, detail, life });
}
async function startPlayer(fetcher2) {
  const response = await fetcher2.fetchApi("/plenio/player/open", {
    method: "POST",
    headers: { "Content-Type": "application/json" },
    body: "{}"
  });
  const data = await response.json().catch(() => ({}));
  if (!response.ok) {
    const error = data?.error ?? {};
    throw new PlenioApiError(error.message ?? `The Plenio Player did not start (${response.status})`, error.hint ?? null);
  }
  return data;
}
function playerAddress(url, record) {
  const base = url.endsWith("/") ? url : `${url}/`;
  return record ? `${base}#/record/${encodeURIComponent(record)}` : `${base}#/`;
}
async function openPlayer(host, record = null, opener = window) {
  const tab = opener.open("", PLAYER_TAB);
  let fresh = true;
  try {
    fresh = !tab || tab.location.href === "about:blank";
  } catch {
    fresh = false;
  }
  if (tab && fresh) {
    try {
      tab.document.title = "Plenio Player";
      tab.document.body.style.cssText = "margin:0;height:100vh;display:grid;place-items:center;background:#0a0910;color:#a99fc0;font:600 18px system-ui,sans-serif";
      tab.document.body.textContent = "Starting the Plenio Player …";
    } catch {
    }
  }
  try {
    const answer = await startPlayer(host.fetcher);
    if (tab) {
      if (fresh || record) tab.location.href = playerAddress(answer.url, record);
      tab.focus();
    } else {
      opener.open(playerAddress(answer.url, record), PLAYER_TAB);
    }
    if (answer.started) {
      toast(host.app, "success", "Plenio Player started", `${answer.url} - it keeps running when ComfyUI stops; stop it on its Settings page.`);
    }
  } catch (error) {
    if (tab && fresh) tab.close();
    const hint = error instanceof PlenioApiError && error.hint ? ` ${error.hint}` : "";
    toast(host.app, "error", "Plenio Player", `${error instanceof Error ? error.message : String(error)}${hint}`, 2e4);
  }
}
function installPlayerButton(nodeType, host) {
  const records = /* @__PURE__ */ new WeakMap();
  const proto = nodeType.prototype;
  const created = proto.onNodeCreated;
  proto.onNodeCreated = function() {
    created?.call(this);
    const node = this;
    const button2 = node.addWidget?.("button", BUTTON, null, () => void openPlayer(host, records.get(this) ?? null), { serialize: false });
    if (button2) button2.serialize = false;
  };
  nodeType.prototype.onExecuted = chain(nodeType.prototype.onExecuted, function(output) {
    const items = output?.plenio_player;
    const record = items?.[items.length - 1]?.record;
    if (record) records.set(this, record);
  });
}
const LOOPBACK = /* @__PURE__ */ new Set(["127.0.0.1", "localhost", "[::1]"]);
function trustedOrigin(origin, own) {
  if (origin === own) return true;
  try {
    const url = new URL(origin);
    if (url.protocol !== "http:" && url.protocol !== "https:") return false;
    return LOOPBACK.has(url.hostname) || url.hostname === new URL(own).hostname;
  } catch {
    return false;
  }
}
function installContinueFromPlayer(host, win = window, settle2 = 1500) {
  const params = new URLSearchParams(win.location.search);
  if (params.get("plenio") !== "continue") return false;
  params.delete("plenio");
  const rest = params.toString();
  win.history.replaceState(win.history.state, "", `${win.location.pathname}${rest ? `?${rest}` : ""}${win.location.hash}`);
  const opener = win.opener;
  if (!opener) return true;
  const onMessage = (event) => {
    const data = event.data;
    if (data?.type !== "plenio-continue" || event.source !== opener || !trustedOrigin(event.origin, win.location.origin)) return;
    win.removeEventListener("message", onMessage);
    continueSong(host, { record: data.record, name: String(data.name || "the Plenio Player") }).catch((error) => {
      const hint = error instanceof PlenioApiError && error.hint ? ` ${error.hint}` : "";
      toast(host.app, "error", "Continue a song", `${error instanceof Error ? error.message : String(error)}${hint}`, 2e4);
    });
  };
  win.addEventListener("message", onMessage);
  win.setTimeout(() => opener.postMessage({ type: "plenio-ready" }, "*"), settle2);
  return true;
}
const REVIEW_MODES$1 = {
  "one song, stop to review": "new song every run",
  "one cover, stop to review": "new cover every run"
};
const BATCH_MS = 2e3;
const QUIET_MS = 3e4;
function reviewNotice(brief, mode, queued, batch) {
  const through = REVIEW_MODES$1[mode];
  if (!through || queued <= 0 && batch <= 1) return null;
  return {
    summary: "These runs stop for your review",
    detail: `${brief}: "${mode}" - each run waits at the Song Sheets until you press Approve, so queued runs render nothing by themselves. For runs that go through, choose "${through}" in the brief's mode.`
  };
}
class ReviewQueue {
  constructor(notify, now2 = Date.now) {
    this.notify = notify;
    this.now = now2;
  }
  notify;
  now;
  /** Runs the server has (running and waiting), from its ``status`` events. */
  queued = 0;
  recent = [];
  lastNotice = -Infinity;
  status(remaining) {
    if (typeof remaining === "number" && Number.isFinite(remaining)) this.queued = Math.max(0, remaining);
  }
  /** A run of a brief in ``mode`` is being queued. */
  queuing(brief, mode) {
    const now2 = this.now();
    this.recent = [...this.recent.filter((t) => now2 - t < BATCH_MS), now2];
    const notice = reviewNotice(brief, mode, this.queued, this.recent.length);
    if (!notice || now2 - this.lastNotice < QUIET_MS) return;
    this.lastNotice = now2;
    this.notify(notice);
  }
  /** Hear of every run queued with this brief node (its *mode* widget's ``beforeQueued``). */
  watch(node) {
    const mode = node.widgets?.find((w) => w.name === "mode");
    if (!mode) return;
    const before = mode.beforeQueued;
    mode.beforeQueued = (options) => {
      before?.(options);
      if (!options?.isPartialExecution) this.queuing(String(node.title || node.type), String(mode.value ?? ""));
    };
  }
}
const LOOKS$1 = {
  stop: { icon: "⏸", label: "review stop", color: "#2f6fb0", frame: false },
  waiting: { icon: "⏸", label: "waiting for your approval", color: "#c98a12", frame: true },
  approved: { icon: "✓", label: "approved", color: "#2f8a55", frame: false },
  ok: { icon: "✓", label: "", color: "#2f8a55", frame: false },
  warning: { icon: "⚠", label: "warning", color: "#b87a0a", frame: false },
  error: { icon: "✖", label: "error", color: "#c0392b", frame: true },
  skipped: { icon: "–", label: "not needed", color: "#5d6b80", frame: false }
};
function summaryState(status) {
  return status === "ok" || status === "warning" || status === "error" || status === "skipped" ? status : null;
}
function stopsForReview(review, briefMode2) {
  if (review === "stop for review") return true;
  if (review === "as the brief says") return !!briefMode2 && briefMode2.includes("stop to review");
  return false;
}
let approveContinues = true;
function setApproveContinues(on) {
  approveContinues = on;
}
function continuesAfterApproval(before, approved, setting) {
  return before === "waiting" && approved && setting !== false;
}
function sheetState(payload) {
  if (/^(conflict|invalid)/.test(payload.status)) return "error";
  if (payload.waiting) return "waiting";
  if (payload.review === "stop for review" && payload.approved) return "approved";
  const severities = new Set(payload.findings.map((finding) => finding.severity));
  return severities.has("error") ? "error" : severities.has("warning") ? "warning" : "ok";
}
function sheetLine(state) {
  switch (state) {
    case "stop":
      return "⏸ stops here for review";
    case "waiting":
      return approveContinues ? "⏸ waiting for your approval: Edit, Approve - the run goes on" : "⏸ waiting for your approval: Edit, Approve, run again";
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
const states = /* @__PURE__ */ new WeakMap();
const listeners = /* @__PURE__ */ new Set();
function runState(node) {
  return states.get(node) ?? null;
}
function setRunState(node, state) {
  if (state) states.set(node, state);
  else states.delete(node);
  node.setDirtyCanvas?.(true, true);
  for (const listener of listeners) listener(node);
}
function clearRunStates(nodes) {
  for (const node of nodes) states.delete(node);
  for (const listener of listeners) listener(null);
}
function refreshRunStatus() {
  for (const listener of listeners) listener(null);
}
function onRunState(listener) {
  listeners.add(listener);
  return () => listeners.delete(listener);
}
const FONT = "600 12px sans-serif";
const HEIGHT = 20;
const PADDING$1 = 7;
function badgeText(look) {
  return look.label ? `${look.icon} ${look.label}` : look.icon;
}
function badge(look) {
  const text2 = look ? badgeText(look) : "";
  return {
    height: look ? HEIGHT : 0,
    getWidth(ctx) {
      if (!look) return 0;
      ctx.save();
      ctx.font = FONT;
      const width = ctx.measureText(text2).width + 2 * PADDING$1;
      ctx.restore();
      return width;
    },
    draw(ctx, x, y) {
      if (!look) return;
      ctx.save();
      ctx.font = FONT;
      const width = ctx.measureText(text2).width + 2 * PADDING$1;
      ctx.fillStyle = look.color;
      ctx.beginPath();
      if (typeof ctx.roundRect === "function") ctx.roundRect(x, y, width, HEIGHT, 5);
      else ctx.rect(x, y, width, HEIGHT);
      ctx.fill();
      ctx.fillStyle = "#ffffff";
      ctx.textBaseline = "middle";
      ctx.fillText(text2, x + PADDING$1, y + HEIGHT / 2 + 0.5);
      ctx.restore();
    }
  };
}
const SHEET_TYPE = "PlenioSongSheet";
const TITLE_HEIGHT$1 = 30;
function widgetValue(node, name) {
  const widget2 = node.widgets?.find((w) => w.name === name);
  return widget2 ? String(widget2.value ?? "") : null;
}
function briefMode(node) {
  const index = node.inputs?.findIndex((slot) => slot.name === "brief") ?? -1;
  if (index < 0) return null;
  try {
    const brief = node.getInputNode?.(index);
    return brief ? widgetValue(brief, "mode") : null;
  } catch {
    return null;
  }
}
function displayState(node) {
  const state = runState(node);
  if (state) return state;
  if (node.type !== SHEET_TYPE) return null;
  if (node.mode === 2 || node.mode === 4) return null;
  return stopsForReview(widgetValue(node, "review") ?? "continue", briefMode(node)) ? "stop" : null;
}
function outputState(output) {
  const sheets = output?.plenio_sheet;
  const sheet = sheets?.[sheets.length - 1];
  if (sheet) return sheetState(sheet);
  const summaries = output?.plenio_summary;
  return summaryState(summaries?.[summaries.length - 1]?.status);
}
function installRunStatus(nodeType, host) {
  const prototype = nodeType.prototype;
  const created = prototype.onNodeCreated;
  prototype.onNodeCreated = function() {
    created?.call(this);
    const node = this;
    node.badges?.push(() => {
      const state = displayState(node);
      return badge(state ? LOOKS$1[state] : null);
    });
  };
  prototype.onDrawForeground = chain(prototype.onDrawForeground, function(ctx) {
    const state = displayState(this);
    if (!state || !LOOKS$1[state].frame || this.flags?.collapsed || !this.size) return;
    drawFrame(ctx, LOOKS$1[state], this.size, TITLE_HEIGHT$1, host.scale());
  });
  prototype.onExecuted = chain(prototype.onExecuted, function(output) {
    const state = outputState(output);
    if (!state) return;
    setRunState(this, state);
    if (state === "waiting") {
      host.toast(
        `Stopped at ${this.title || "the Song Sheet"}`,
        `Waiting for your approval: open it with its Edit button, check the documents and press Approve${approveContinues ? ": the run goes on by itself." : ", then run again."}`
      );
    }
  });
}
function drawFrame(ctx, look, size, titleHeight, scale) {
  const width = Math.max(3, 3 / Math.max(scale, 0.05));
  ctx.save();
  ctx.strokeStyle = look.color;
  ctx.lineWidth = width;
  ctx.beginPath();
  const inset = width / 2 + 3;
  if (typeof ctx.roundRect === "function") {
    ctx.roundRect(-inset, -titleHeight - inset, size[0] + 2 * inset, size[1] + titleHeight + 2 * inset, 10);
  } else {
    ctx.rect(-inset, -titleHeight - inset, size[0] + 2 * inset, size[1] + titleHeight + 2 * inset);
  }
  ctx.stroke();
  ctx.restore();
}
function playClock(view, sourceBars) {
  const clock2 = [];
  let real = 0;
  view.bars.forEach((bar, i) => {
    const source = sourceBars?.[i] ?? null;
    const span = source && source[1] > source[0] ? [source[0], source[1]] : null;
    const realDur = span ? span[1] - span[0] : bar.duration_s;
    clock2.push({ scoreStart: bar.start_s, scoreDur: bar.duration_s, realStart: real, realDur, source: span });
    real += realDur;
  });
  return clock2;
}
function clockBarAt(clock2, second, key) {
  let found = null;
  for (const bar of clock2) {
    if (bar[key] <= second + TIME_TOLERANCE) found = bar;
    else break;
  }
  return found ?? clock2[0] ?? null;
}
function toReal(clock2, second) {
  const bar = clockBarAt(clock2, second, "scoreStart");
  if (!bar) return second;
  const part = bar.scoreDur > 0 ? (second - bar.scoreStart) / bar.scoreDur : 0;
  return bar.realStart + part * bar.realDur;
}
function toScore(clock2, second) {
  const bar = clockBarAt(clock2, second, "realStart");
  if (!bar) return second;
  const part = bar.realDur > 0 ? (second - bar.realStart) / bar.realDur : 0;
  return bar.scoreStart + part * bar.scoreDur;
}
function sourceSegments(clock2, from, to) {
  const begin = toReal(clock2, from);
  const end = to === null || to === void 0 ? Infinity : toReal(clock2, to);
  const segments = [];
  for (const bar of clock2) {
    if (!bar.source) continue;
    const barEnd = bar.realStart + bar.realDur;
    const start = Math.max(bar.realStart, begin);
    const stop = Math.min(barEnd, end);
    if (stop <= start + TIME_TOLERANCE) continue;
    let offset = bar.source[0] + (start - bar.realStart) / bar.realDur * (bar.source[1] - bar.source[0]);
    let at2 = start - begin;
    let duration = stop - start;
    if (offset < 0) {
      at2 -= offset;
      duration += offset;
      offset = 0;
      if (duration <= TIME_TOLERANCE) continue;
    }
    const last = segments.at(-1);
    if (last && Math.abs(last.at + last.duration - at2) < TIME_TOLERANCE && Math.abs(last.offset + last.duration - offset) < 0.01) {
      last.duration += duration;
    } else segments.push({ at: at2, offset, duration });
  }
  return segments;
}
const CLICK_SECONDS = 0.04;
const TIME_TOLERANCE = 1e-3;
const MIN_SPEED = 0.25;
const MAX_SPEED = 2;
function clampSpeed(speed) {
  return Math.min(MAX_SPEED, Math.max(MIN_SPEED, Number.isFinite(speed) ? speed : 1));
}
function schedule(view, options) {
  const speed = clampSpeed(options.speed);
  const end = options.to ?? view.duration_s;
  const events = [];
  const clock2 = options.clock?.length ? options.clock : null;
  const origin = clock2 ? toReal(clock2, options.from) : options.from;
  const real = (second) => (clock2 ? toReal(clock2, second) : second) - origin;
  for (const voice of ["Vocal", "Ins"]) {
    if (!options.voices[voice]) continue;
    for (const note of view.notes?.[voice] ?? []) {
      if (note.start_s < options.from - TIME_TOLERANCE || note.start_s >= end - TIME_TOLERANCE) continue;
      const stop = Math.min(note.start_s + note.duration_s, end);
      const at2 = Math.max(0, real(note.start_s));
      events.push({ at: at2 / speed, duration: (real(stop) - at2) / speed, midi: note.midi, part: voice });
    }
  }
  if (options.voices.chords) {
    for (const chord of view.chords ?? []) {
      const chordEnd = Math.min(chord.start_s + chord.duration_s, end);
      const start = Math.max(chord.start_s, options.from);
      if (chordEnd <= start + TIME_TOLERANCE) continue;
      for (const midi of chord.pitches) {
        events.push({ at: real(start) / speed, duration: (real(chordEnd) - real(start)) / speed, midi, part: "chord" });
      }
    }
  }
  if (options.voices.guide) {
    for (const note of options.guide ?? []) {
      if (note.start_s < options.from - TIME_TOLERANCE || note.start_s >= end - TIME_TOLERANCE) continue;
      const stop = Math.min(note.start_s + note.duration_s, end);
      const at2 = Math.max(0, real(note.start_s));
      events.push({ at: at2 / speed, duration: (real(stop) - at2) / speed, midi: note.midi, part: "guide" });
    }
  }
  if (options.metronome) {
    for (const bar of view.bars) {
      const beats = Number(bar.meter.split("/")[0]) || 1;
      for (let beat = 0; beat < beats; beat++) {
        const time = bar.start_s + beat * bar.duration_s / beats;
        if (time < options.from - TIME_TOLERANCE || time >= end - TIME_TOLERANCE) continue;
        events.push({
          at: Math.max(0, real(time)) / speed,
          duration: CLICK_SECONDS,
          midi: beat === 0 ? 96 : 89,
          part: "click"
        });
      }
    }
  }
  return events.sort((a, b) => a.at - b.at || a.midi - b.midi);
}
function playLength(view, options) {
  const end = Math.max(options.from, options.to ?? view.duration_s);
  const clock2 = options.clock?.length ? options.clock : null;
  const real = clock2 ? toReal(clock2, end) - toReal(clock2, options.from) : end - options.from;
  return Math.max(0, real) / clampSpeed(options.speed);
}
function countInClicks(bar, beats, second, bars, lead, beat) {
  const scoreBeat = bar && beats > 0 ? bar.duration_s / beats : 0;
  const into = bar && scoreBeat > 0 ? Math.max(0, second - bar.start_s) : 0;
  const index = scoreBeat > 0 ? Math.floor(into / scoreBeat + 1e-6) : 0;
  const phase = scoreBeat > 0 ? (into - index * scoreBeat) / scoreBeat * beat : 0;
  const first = phase > 1e-3 ? 0 : 1;
  const count = Math.max(0, bars * beats);
  return Array.from({ length: count }, (_, i) => {
    const back = first + count - 1 - i;
    const accent = ((index - back) % beats + beats) % beats === 0;
    return { at: Math.max(0, lead - phase - back * beat), duration: CLICK_SECONDS, midi: accent ? 96 : 89, part: "click" };
  });
}
function scoreTime(options, elapsed) {
  const clock2 = options.clock?.length ? options.clock : null;
  if (!clock2) return options.from + elapsed * clampSpeed(options.speed);
  return toScore(clock2, toReal(clock2, options.from) + elapsed * clampSpeed(options.speed));
}
function sounding(view, time, voices) {
  return (view.elements ?? []).filter(
    (e) => e.kind === "note" && voices[e.voice] && e.start_s <= time + TIME_TOLERANCE && time < e.start_s + e.duration_s - TIME_TOLERANCE
  ).map((e) => e.id);
}
function frequency(midi) {
  return 440 * 2 ** ((midi - 69) / 12);
}
const INSTRUMENT_IDS = [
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
];
const INSTRUMENTS = {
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
function isInstrument(value) {
  return typeof value === "string" && INSTRUMENT_IDS.includes(value);
}
function defaultSounds() {
  return { Vocal: "soft", Ins: "plain", chord: "plain", guide: "plain" };
}
function soundsOf(value) {
  const defaults = defaultSounds();
  const data = typeof value === "object" && value !== null ? value : {};
  return {
    Vocal: isInstrument(data.Vocal) ? data.Vocal : defaults.Vocal,
    Ins: isInstrument(data.Ins) ? data.Ins : defaults.Ins,
    chord: isInstrument(data.chord) ? data.chord : defaults.chord,
    guide: isInstrument(data.guide) ? data.guide : defaults.guide
  };
}
const GAIN = {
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
};
const waves = /* @__PURE__ */ new WeakMap();
function harmonics(ctx, name, amplitudes) {
  let cache2 = waves.get(ctx);
  if (!cache2) waves.set(ctx, cache2 = /* @__PURE__ */ new Map());
  let wave = cache2.get(name);
  if (!wave) {
    const real = new Float32Array(amplitudes.length + 1);
    const imag = new Float32Array(amplitudes.length + 1);
    amplitudes.forEach((a, i) => imag[i + 1] = a);
    wave = ctx.createPeriodicWave(real, imag);
    cache2.set(name, wave);
  }
  return wave;
}
const noises = /* @__PURE__ */ new WeakMap();
function noise(ctx) {
  let buffer = noises.get(ctx);
  if (!buffer) {
    buffer = ctx.createBuffer(1, ctx.sampleRate, ctx.sampleRate);
    const data = buffer.getChannelData(0);
    let seed = 1;
    for (let i = 0; i < data.length; i++) {
      seed = seed * 16807 % 2147483647;
      data[i] = seed / 2147483647 * 2 - 1;
    }
    noises.set(ctx, buffer);
  }
  return buffer;
}
function osc(ctx, type, f, cents = 0) {
  const node = ctx.createOscillator();
  if (typeof type === "string") node.type = type;
  else node.setPeriodicWave(type);
  node.frequency.value = f;
  node.detune.value = cents;
  return node;
}
function gainOf(ctx, value) {
  const node = ctx.createGain();
  node.gain.value = value;
  return node;
}
function filter(ctx, type, f, q = 0.7) {
  const node = ctx.createBiquadFilter();
  node.type = type;
  node.frequency.value = Math.min(f, ctx.sampleRate / 2 - 100);
  node.Q.value = q;
  return node;
}
function vibrato(ctx, targets, at2, rate, cents, delay) {
  const lfo = osc(ctx, "sine", rate);
  const depth = ctx.createGain();
  depth.gain.setValueAtTime(0, at2);
  depth.gain.setValueAtTime(0, at2 + delay);
  depth.gain.linearRampToValueAtTime(cents, at2 + delay + 0.4);
  lfo.connect(depth);
  for (const target of targets) depth.connect(target.detune);
  return lfo;
}
function burst(ctx, into, at2, centre, level, length) {
  const source = ctx.createBufferSource();
  source.buffer = noise(ctx);
  const band = filter(ctx, "bandpass", centre, 1.2);
  const env = ctx.createGain();
  env.gain.setValueAtTime(level, at2);
  env.gain.setTargetAtTime(0, at2, length);
  source.connect(band).connect(env).connect(into);
  return source;
}
const ring = (midi, base) => Math.min(base * 2.5, Math.max(base * 0.3, base * 2 ** ((60 - midi) / 24)));
const RECIPES = {
  plain: {
    attack: 0.012,
    sustain: 0.85,
    decay: 0.4,
    release: 0.015,
    build: (ctx, into, f) => [connect(osc(ctx, "sine", f), into)]
  },
  soft: {
    attack: 0.012,
    sustain: 0.85,
    decay: 0.4,
    release: 0.015,
    build: (ctx, into, f) => [connect(osc(ctx, "triangle", f), into)]
  },
  piano: {
    attack: 3e-3,
    sustain: 0,
    decay: 1.4,
    release: 0.09,
    build(ctx, into, f, at2, velocity, midi) {
      const wave = harmonics(ctx, "piano", [1, 0.62, 0.36, 0.27, 0.16, 0.12, 0.07, 0.06, 0.035, 0.02, 0.012, 8e-3]);
      const tone = filter(ctx, "lowpass", Math.min(f * (5 + 7 * velocity), 14e3), 0.5);
      tone.frequency.setTargetAtTime(Math.max(f * 2.2, 400), at2 + 0.01, ring(midi, 0.35));
      tone.connect(into);
      const a = osc(ctx, wave, f, -1.5);
      const b = osc(ctx, wave, f, 1.5);
      const pair = gainOf(ctx, 0.5);
      a.connect(pair);
      b.connect(pair);
      pair.connect(tone);
      const hammer = burst(ctx, into, at2, Math.min(f * 6, 7e3), 0.12 * velocity, 8e-3);
      return [a, b, hammer];
    }
  },
  epiano: {
    attack: 2e-3,
    sustain: 0,
    decay: 1.6,
    release: 0.12,
    build(ctx, into, f, at2, velocity, midi) {
      const carrier = osc(ctx, "sine", f);
      const modulator = osc(ctx, "sine", f);
      const index = ctx.createGain();
      const peak = f * (1.2 + 2.2 * velocity);
      index.gain.setValueAtTime(peak, at2);
      index.gain.setTargetAtTime(f * 0.25, at2, ring(midi, 0.25));
      modulator.connect(index).connect(carrier.frequency);
      const clean = filter(ctx, "highpass", 25, 0.7);
      clean.connect(into);
      const tine = osc(ctx, "sine", f * 4);
      const tineLevel = ctx.createGain();
      tineLevel.gain.setValueAtTime(0.18 * velocity, at2);
      tineLevel.gain.setTargetAtTime(0, at2, 0.06);
      tine.connect(tineLevel).connect(clean);
      carrier.connect(clean);
      return [carrier, modulator, tine];
    }
  },
  strings: {
    attack: 0.22,
    sustain: 0.9,
    decay: 0.6,
    release: 0.2,
    build(ctx, into, f, at2) {
      const tone = filter(ctx, "lowpass", Math.min(f * 5 + 800, 6e3), 0.6);
      tone.connect(into);
      const voices = [-9, 0, 8].map((cents) => osc(ctx, "sawtooth", f, cents));
      for (const v of voices) v.connect(tone);
      const lfo = vibrato(ctx, voices, at2, 5.3, 7, 0.3);
      return [...voices, lfo];
    }
  },
  pad: {
    attack: 0.5,
    sustain: 0.95,
    decay: 1,
    release: 0.45,
    build(ctx, into, f, at2) {
      const cutoff = Math.min(f * 3 + 500, 4500);
      const tone = filter(ctx, "lowpass", cutoff, 0.8);
      tone.connect(into);
      const sweep = osc(ctx, "sine", 0.25);
      const sweepDepth = gainOf(ctx, cutoff * 0.3);
      sweep.connect(sweepDepth).connect(tone.frequency);
      const voices = [osc(ctx, "sawtooth", f, -12), osc(ctx, "sawtooth", f, 11), osc(ctx, "triangle", f / 2)];
      for (const v of voices) v.connect(tone);
      return [...voices, sweep];
    }
  },
  organ: {
    attack: 6e-3,
    sustain: 1,
    decay: 1,
    release: 0.025,
    build(ctx, into, f, at2) {
      const wave = harmonics(ctx, "organ", [1, 0.75, 0.55, 0.5, 0.18, 0.3, 0, 0.22, 0, 0.08, 0, 0.1]);
      const tone = osc(ctx, wave, f);
      const sub = osc(ctx, "sine", f / 2);
      const subLevel = gainOf(ctx, 0.35);
      sub.connect(subLevel).connect(into);
      tone.connect(into);
      const lfo = vibrato(ctx, [tone, sub], at2, 6.6, 4, 0);
      const click = burst(ctx, into, at2, 3e3, 0.05, 4e-3);
      return [tone, sub, lfo, click];
    }
  },
  flute: {
    attack: 0.07,
    sustain: 0.85,
    decay: 0.5,
    release: 0.06,
    build(ctx, into, f, at2) {
      const wave = harmonics(ctx, "flute", [1, 0.13, 0.06, 0.02]);
      const tone = osc(ctx, wave, f);
      tone.connect(into);
      const breath = ctx.createBufferSource();
      breath.buffer = noise(ctx);
      breath.loop = true;
      const band = filter(ctx, "bandpass", Math.min(f * 2, 8e3), 1.5);
      const air = gainOf(ctx, 0.06);
      breath.connect(band).connect(air).connect(into);
      const lfo = vibrato(ctx, [tone], at2, 4.9, 9, 0.25);
      return [tone, breath, lfo];
    }
  },
  voice: {
    attack: 0.08,
    sustain: 0.9,
    decay: 0.5,
    release: 0.09,
    build(ctx, into, f, at2) {
      const source = osc(ctx, "sawtooth", f);
      const smooth = filter(ctx, "lowpass", 5e3, 0.5);
      source.connect(smooth);
      for (const [centre, q, level] of [
        [800, 6, 1],
        [1150, 8, 0.55],
        [2900, 12, 0.18]
      ]) {
        const band = filter(ctx, "bandpass", centre, q);
        const amount = gainOf(ctx, level);
        smooth.connect(band).connect(amount).connect(into);
      }
      const body = gainOf(ctx, 0.15);
      smooth.connect(body).connect(into);
      const lfo = vibrato(ctx, [source], at2, 5.4, 18, 0.22);
      return [source, lfo];
    }
  },
  pluck: {
    attack: 2e-3,
    sustain: 0,
    decay: 0.7,
    release: 0.07,
    build(ctx, into, f, at2, velocity, midi) {
      const tone = filter(ctx, "lowpass", Math.min(f * (6 + 6 * velocity), 9e3), 0.9);
      tone.frequency.setTargetAtTime(Math.max(f * 1.5, 250), at2 + 5e-3, ring(midi, 0.12));
      tone.connect(into);
      const a = osc(ctx, "sawtooth", f);
      const b = osc(ctx, "triangle", f, 4);
      a.connect(tone);
      b.connect(tone);
      const pick = burst(ctx, into, at2, Math.min(f * 8, 8e3), 0.1 * velocity, 5e-3);
      return [a, b, pick];
    }
  },
  lead: {
    attack: 0.01,
    sustain: 0.8,
    decay: 0.3,
    release: 0.06,
    build(ctx, into, f, at2) {
      const tone = filter(ctx, "lowpass", Math.min(f * 8, 7e3), 2);
      tone.frequency.setTargetAtTime(Math.min(f * 4, 4e3), at2 + 0.02, 0.2);
      tone.connect(into);
      const a = osc(ctx, "square", f);
      const b = osc(ctx, "sawtooth", f, 6);
      a.connect(tone);
      b.connect(tone);
      const lfo = vibrato(ctx, [a, b], at2, 5.6, 10, 0.3);
      return [a, b, lfo];
    }
  },
  bass: {
    attack: 4e-3,
    sustain: 0.45,
    decay: 0.5,
    release: 0.06,
    build(ctx, into, f, at2) {
      const round2 = osc(ctx, "sine", f);
      const body = osc(ctx, "triangle", f);
      const bodyLevel = gainOf(ctx, 0.5);
      round2.connect(into);
      body.connect(bodyLevel).connect(into);
      const edge = osc(ctx, "sawtooth", f);
      const edgeTone = filter(ctx, "lowpass", Math.min(f * 6, 2500), 1);
      edgeTone.frequency.setTargetAtTime(f * 2, at2 + 0.01, 0.12);
      const edgeLevel = gainOf(ctx, 0.25);
      edge.connect(edgeTone).connect(edgeLevel).connect(into);
      return [round2, body, edge];
    }
  },
  mallets: {
    attack: 2e-3,
    sustain: 0,
    decay: 0.8,
    release: 0.1,
    build(ctx, into, f, at2, velocity, midi) {
      const carrier = osc(ctx, "sine", f);
      const modulator = osc(ctx, "sine", f * 3.5);
      const index = ctx.createGain();
      index.gain.setValueAtTime(f * (1 + 1.5 * velocity), at2);
      index.gain.setTargetAtTime(0, at2, 0.05);
      modulator.connect(index).connect(carrier.frequency);
      carrier.connect(into);
      return [carrier, modulator];
    }
  }
};
function connect(node, into) {
  node.connect(into);
  return node;
}
function startVoice(ctx, out, id, midi, at2, { velocity = 0.8, level = 1 } = {}) {
  const recipe = RECIPES[id] ?? RECIPES.plain;
  const f = frequency(midi);
  const decay = recipe.sustain === 0 ? ring(midi, recipe.decay) : recipe.decay;
  const peak = level * GAIN[id] * (0.55 + 0.45 * Math.max(0, Math.min(1, velocity)));
  const envelope = ctx.createGain();
  envelope.gain.setValueAtTime(0, at2);
  envelope.gain.linearRampToValueAtTime(peak, at2 + recipe.attack);
  envelope.gain.setTargetAtTime(peak * recipe.sustain, at2 + recipe.attack, decay);
  envelope.connect(out);
  const sources = recipe.build(ctx, envelope, f, at2, velocity, midi);
  for (const source of sources) source.start(at2);
  let released = false;
  let done = false;
  const finish = (when) => {
    for (const source of sources) {
      try {
        source.stop(when);
      } catch {
      }
    }
  };
  sources[0].onended = () => {
    done = true;
    envelope.disconnect();
  };
  if (recipe.sustain === 0) {
    finish(at2 + recipe.attack + decay * 7);
  }
  return {
    release(when) {
      if (released || done) return;
      released = true;
      const from = Math.max(when, at2 + recipe.attack);
      envelope.gain.setTargetAtTime(0, from, recipe.release);
      finish(from + recipe.release * 7);
    },
    stop() {
      if (done) return;
      done = true;
      released = true;
      const now2 = ctx.currentTime;
      try {
        envelope.gain.cancelScheduledValues(now2);
        envelope.gain.setValueAtTime(0, now2);
      } catch {
      }
      finish(now2);
      envelope.disconnect();
    }
  };
}
function parseShift(value) {
  return typeof value === "number" && Number.isFinite(value) && Math.abs(value) <= 10 ? Math.round(value * 1e3) / 1e3 : 0;
}
function lineKey(block, line) {
  return `${block}:${line}`;
}
function parseLineKey(key) {
  const match = /^(\d+):(\d+)$/.exec(key);
  return match ? { block: Number(match[1]), line: Number(match[2]) } : null;
}
const MAX_ONSETS = 512;
function parseSpans(value) {
  if (!Array.isArray(value)) return [];
  const spans = [];
  for (const item of value) {
    if (!Array.isArray(item) || item.length === 3 || item.length < 2 || item.length > 4 + MAX_ONSETS) continue;
    if (!item.every((x) => Number.isInteger(x) && x >= 0)) continue;
    const [start, end] = item;
    if (end <= start) continue;
    if (item.length === 2) {
      spans.push([start, end]);
      continue;
    }
    const onsets = item.slice(4);
    const fits = onsets.every((x, i) => x >= start && x < end && (i === 0 || x >= onsets[i - 1]));
    spans.push([start, end, item[2], item[3], ...fits ? onsets : []]);
  }
  return spans.sort((a, b) => a[0] - b[0] || a[1] - b[1] || (a[2] ?? -1) - (b[2] ?? -1) || (a[3] ?? -1) - (b[3] ?? -1));
}
function sameSpans(a, b) {
  return a.length === b.length && a.every((span, i) => span.length === b[i].length && span.every((x, k) => x === b[i][k]));
}
function partOf(layout, block) {
  return layout.parts.find((p) => p.block === block);
}
function partAt(layout, unit) {
  return layout.parts.find((p) => unit >= p.start && unit < p.end);
}
function placedHere(line) {
  return line.syllables.length > 0 || line.pinned;
}
function editRange(layout, block, total) {
  let low = 0;
  let high = total;
  for (const part of layout.parts) {
    const lines = part.lines.filter(placedHere);
    if (!lines.length || part.block === block) continue;
    if (part.block < block) low = Math.max(low, ...lines.map((l) => Math.max(l.end, l.start + 1)));
    else high = Math.min(high, ...lines.map((l) => l.start));
  }
  return [low, Math.max(high, low + 1)];
}
function placedLines(layout, block, lines, range, _beat) {
  const part = partOf(layout, block);
  const [start, end] = range;
  const byLine = new Map((part?.lines ?? []).map((l) => [l.line, l]));
  const placed = [];
  let cursor = part ? Math.max(part.start, start) : start;
  lines.forEach((text2, index) => {
    const at2 = byLine.get(index);
    if (at2 && placedHere(at2)) {
      const from = Math.min(Math.max(at2.start, start), end - 1);
      const to = Math.min(Math.max(at2.end, from + 1), end);
      placed.push({ id: String(index), text: text2, start: from, end: to });
      cursor = to;
    } else {
      const here = Math.min(Math.max(cursor, start), end);
      placed.push({ id: String(index), text: text2, start: here, end: here });
    }
  });
  return placed;
}
function settle(lines, range) {
  const [low, high] = range;
  const items = lines.map((line, index) => {
    const start = Math.min(Math.max(line.start, low), Math.max(low, high - 1));
    const end = line.end > line.start ? Math.min(Math.max(line.end, start + 1), high) : start;
    return { line: { ...line, start, end }, index, placed: line.id.startsWith("*") };
  });
  const sorted = items.sort((a, b) => a.line.start - b.line.start || Number(b.placed) - Number(a.placed) || a.index - b.index).map((item) => item.line);
  for (let i = 0; i + 1 < sorted.length; i++) {
    const next = sorted[i + 1];
    if (sorted[i].end > next.start) sorted[i].end = Math.max(next.start, sorted[i].start);
  }
  return sorted;
}
function laneLines(layout) {
  return (layout?.parts ?? []).flatMap(
    (p) => p.lines.filter((l) => placedHere(l) && l.end > l.start).map((l) => ({ key: lineKey(l.block, l.line), block: l.block, line: l.line, start: l.start, end: l.end, text: l.text }))
  ).sort((a, b) => a.start - b.start || a.block - b.block || a.line - b.line);
}
function overlap(lines, spans, except = /* @__PURE__ */ new Set()) {
  for (const span of spans) {
    const hit = lines.find((l) => !except.has(l.key) && l.start < span.end && span.start < l.end);
    if (hit) return hit;
  }
  return null;
}
function fitLyricGesture(layout, gesture, total, beat = 1) {
  const all = layout.parts.flatMap((p) => p.lines.map((l) => ({ ...l, key: lineKey(l.block, l.line) })));
  const moving = gesture.kind === "move" ? new Set(gesture.keys) : /* @__PURE__ */ new Set([gesture.key]);
  const picked = all.filter((l) => moving.has(l.key) && l.text).map((l) => ({ key: l.key, block: l.block, start: l.start, end: l.end > l.start ? l.end : Math.min(total, l.start + Math.max(1, beat)) }));
  const others = laneLines(layout).filter((l) => !moving.has(l.key));
  const none = { moves: [], free: true, stoppedAt: null };
  if (!picked.length) return none;
  const range = (block) => {
    let low = 0;
    let high = total;
    for (const other of others) {
      if (other.block < block) low = Math.max(low, other.end);
      else if (other.block > block) high = Math.min(high, other.start);
    }
    return [low, Math.max(low, high)];
  };
  if (gesture.kind !== "move") {
    const line = picked[0];
    const [low, high] = range(line.block);
    if (gesture.kind === "end") {
      const next = others.filter((o) => o.start >= line.start).sort((a, b) => a.start - b.start)[0];
      const limit2 = Math.min(high, next ? next.start : total);
      const wanted3 = line.end + gesture.delta;
      const end = Math.max(line.start + 1, Math.min(wanted3, limit2));
      return { moves: [{ key: line.key, start: line.start, end }], free: end === wanted3, stoppedAt: wanted3 > limit2 && next && next.start === limit2 ? next : null };
    }
    const before = others.filter((o) => o.end <= line.end).sort((a, b) => b.end - a.end)[0];
    const limit = Math.max(low, before ? before.end : 0);
    const wanted2 = line.start + gesture.delta;
    const start = Math.min(line.end - 1, Math.max(wanted2, limit));
    return {
      moves: [{ key: line.key, start, end: line.end }],
      free: start === wanted2,
      stoppedAt: wanted2 < limit && before && before.end === limit ? before : null
    };
  }
  let lowest = -Infinity;
  let highest = Infinity;
  for (const line of picked) {
    const [low, high] = range(line.block);
    lowest = Math.max(lowest, low - line.start);
    highest = Math.min(highest, high - line.end);
  }
  const blocked = others.flatMap((other) => picked.map((line) => ({ other, from: other.start - line.end, to: other.end - line.start })));
  const fits = (delta2) => delta2 >= lowest && delta2 <= highest && !blocked.some((b) => delta2 > b.from && delta2 < b.to);
  const wanted = gesture.delta;
  const candidates = [wanted, 0, lowest, highest, ...blocked.flatMap((b) => [b.from, b.to])].filter((d) => Number.isFinite(d) && fits(d));
  if (!candidates.length) return { moves: [], free: false, stoppedAt: null };
  const delta = candidates.reduce((best, d) => {
    const closer = Math.abs(d - wanted) - Math.abs(best - wanted);
    return closer < 0 || closer === 0 && Math.abs(d) < Math.abs(best) ? d : best;
  });
  const stoppedAt = delta === wanted ? null : blocked.find((b) => wanted > b.from && wanted < b.to)?.other ?? null;
  return {
    moves: delta ? picked.map((line) => ({ key: line.key, start: line.start + delta, end: line.end + delta })) : [],
    free: delta === wanted,
    stoppedAt
  };
}
function newLineAt(layout, unit, snap, total, beat = 4 * Math.max(1, snap)) {
  const part = partAt(layout, Math.min(Math.max(0, unit), Math.max(0, total - 1)));
  if (!part) return null;
  const lines = laneLines(layout);
  if (lines.some((l) => unit >= l.start && unit < l.end)) return null;
  const room = [
    Math.max(0, ...lines.filter((l) => l.end <= unit).map((l) => l.end)),
    Math.min(total, ...lines.filter((l) => l.start > unit).map((l) => l.start))
  ];
  const [, high] = editRange(layout, part.block, total);
  const step = Math.max(1, snap);
  let start = Math.max(room[0], Math.floor(unit / step) * step);
  const phrase = part.phrases.find(([a, b]) => unit >= a && unit < b);
  if (phrase && !lines.some((l) => l.start < phrase[1] && l.end > phrase[0])) start = Math.max(room[0], phrase[0]);
  const ahead = part.phrases.find(([a, b]) => b > start && a <= start) ?? part.phrases.find(([a]) => a > start);
  const end = Math.min(ahead ? ahead[1] : start + Math.max(1, beat), room[1], high, total);
  if (end <= start) return null;
  const count = part.lines.length ? Math.max(...part.lines.map((l) => l.line)) + 1 : 0;
  return { block: part.block, line: count, start, end };
}
function withBlockSpans(spans, layout, edited, pinAll = false) {
  const kept = spans.filter((s) => s.length >= 4 && !edited.has(s[2]));
  const known2 = new Set(kept.map((s) => lineKey(s[2], s[3])));
  const migrated = pinAll || spans.some((s) => s.length === 2) ? layout.parts.flatMap(
    (p) => p.lines.filter((l) => (pinAll ? placedHere(l) : l.pinned) && l.end > l.start && !edited.has(l.block) && !known2.has(lineKey(l.block, l.line))).map((l) => [l.start, l.end, l.block, l.line])
  ) : [];
  const onsets = new Map(spans.filter((s) => s.length > 4).map((s) => [`${s[0]}:${s[1]}:${s[2]}`, s.slice(4)]));
  const added = [...edited].flatMap(
    ([block, lines]) => lines.map((line, index) => [line.start, line.end, block, index, ...onsets.get(`${line.start}:${line.end}:${block}`) ?? []])
  );
  return parseSpans([...kept, ...migrated, ...added]);
}
function remapSpans(spans, timeMap) {
  const result = [];
  for (const span of spans) {
    const [start, end] = span;
    for (const [oldStart, oldEnd, newStart] of timeMap) {
      if (start < oldStart || start >= oldEnd) continue;
      const shift = newStart - oldStart;
      const onsets = span.slice(4);
      const kept = onsets.every((x) => x >= oldStart && x < oldEnd) ? onsets.map((x) => x + shift) : [];
      const moved = span.length >= 4 ? [start + shift, Math.min(end, oldEnd) + shift, span[2], span[3], ...kept] : [start + shift, Math.min(end, oldEnd) + shift];
      result.push(moved);
    }
  }
  return parseSpans(result);
}
function followSpans(spans, sources, oldLabelled, newLabelled, newStarts) {
  const result = [];
  for (const span of spans) {
    if (span.length < 4) {
      result.push(span);
      continue;
    }
    const section = oldLabelled[span[2]];
    const candidates = newLabelled.map((index, block) => ({ index, block })).filter(({ index }) => section !== void 0 && sources[index] === section);
    if (!candidates.length) continue;
    const nearest = candidates.reduce((best, c) => Math.abs(newStarts[c.index] - span[0]) < Math.abs(newStarts[best.index] - span[0]) ? c : best);
    result.push([span[0], span[1], nearest.block, span[3], ...span.slice(4)]);
  }
  return parseSpans(result);
}
function clipOfLines(lines) {
  const sorted = [...lines].sort((a, b) => a.start - b.start);
  const first = sorted[0]?.start ?? 0;
  return sorted.map((line) => ({ text: line.text, offset: line.start - first, length: Math.max(1, line.end - line.start) }));
}
const lyricPlacement = /* @__PURE__ */ Object.freeze(/* @__PURE__ */ Object.defineProperty({
  __proto__: null,
  clipOfLines,
  editRange,
  fitLyricGesture,
  followSpans,
  laneLines,
  lineKey,
  newLineAt,
  overlap,
  parseLineKey,
  parseShift,
  parseSpans,
  partAt,
  partOf,
  placedLines,
  remapSpans,
  sameSpans,
  settle,
  withBlockSpans
}, Symbol.toStringTag, { value: "Module" }));
const HEADER = 18;
const LANE = 24;
const TOP = HEADER + LANE;
const LYRICS_LANE = 22;
const SOURCE_LANE = 34;
const KEYS_WIDTH = 36;
const EDGE_PX = 6;
const MOVE_THRESHOLD_PX = 3;
const ROW_HEIGHT = 12;
const ROW_MIN = 6;
const ROW_MAX = 28;
const PIANO_LOW = 21;
const PIANO_HIGH = 108;
function notesOf(model) {
  return [
    ...model.tracks.vocal.map((n) => ({ ...n, track: "vocal" })),
    ...model.tracks.ins.map((n) => ({ ...n, track: "ins" }))
  ];
}
function unitDenominator(model) {
  const denominator = Number(model.unit.split("/")[1]);
  return Number.isFinite(denominator) && denominator > 0 ? denominator : 32;
}
function snapUnits(model, choice) {
  if (choice === "auto") return Math.max(1, model.grid.snap);
  return Math.max(1, Math.round(unitDenominator(model) / choice));
}
function pitchRange(notes, pad = 4, span = 24) {
  let low = notes.length ? Math.min(...notes.map((n) => n.pitch)) - pad : 60;
  let high = notes.length ? Math.max(...notes.map((n) => n.pitch)) + pad : 79;
  if (high - low + 1 < span) {
    const missing = span - (high - low + 1);
    low -= Math.floor(missing / 2);
    high += Math.ceil(missing / 2);
  }
  if (low < 0) [low, high] = [0, Math.min(127, high - low)];
  if (high > 127) [low, high] = [Math.max(0, low - (high - 127)), 127];
  return [low, high];
}
function rollRange(notes) {
  const pitches = notes.map((n) => n.pitch);
  const low = Math.max(0, Math.min(PIANO_LOW, ...pitches.map((p) => p - 2)));
  const high = Math.min(127, Math.max(PIANO_HIGH, ...pitches.map((p) => p + 2)));
  return [low, high];
}
function geometry(model, options) {
  const lanes = TOP + (options.lyrics ? LYRICS_LANE : 0);
  const top = lanes + (options.source ? SOURCE_LANE : 0);
  const notes = notesOf(model);
  const [low, high] = rollRange(notes);
  const rows = high - low + 1;
  const pxPerUnit = options.pxPerQuarter / Math.max(model.grid.units_per_quarter, 1e-9);
  const rowHeight = Math.max(ROW_MIN, Math.min(ROW_MAX, Math.round(options.rowHeight ?? ROW_HEIGHT)));
  const snap = snapUnits(model, options.snap);
  const beat = Math.max(1, Math.round(model.grid.units_per_quarter));
  return {
    pxPerUnit,
    rowHeight,
    high,
    low,
    focus: pitchRange(notes),
    total: model.total,
    snap,
    drawLength: Math.max(snap, Math.round(beat / snap) * snap),
    width: KEYS_WIDTH + model.total * pxPerUnit + 40,
    height: top + rows * rowHeight,
    top,
    sourceTop: options.source ? lanes : null
  };
}
const xOf = (unit, geo) => KEYS_WIDTH + unit * geo.pxPerUnit;
const unitAt = (x, geo) => (x - KEYS_WIDTH) / geo.pxPerUnit;
const yOf = (pitch, geo) => geo.top + (geo.high - pitch) * geo.rowHeight;
function scrollTopFor(geo, viewportHeight, low, high) {
  const middle = (yOf(high, geo) + yOf(low, geo) + geo.rowHeight) / 2;
  const visible = Math.max(0, viewportHeight - geo.top);
  const top = middle - geo.top - visible / 2;
  return Math.round(Math.max(0, Math.min(Math.max(0, geo.height - viewportHeight), top)));
}
function scrollTopToShow(geo, scrollTop, viewportHeight, pitch) {
  const y = yOf(pitch, geo);
  if (y >= scrollTop + geo.top && y + geo.rowHeight <= scrollTop + viewportHeight) return null;
  return scrollTopFor(geo, viewportHeight, pitch, pitch);
}
function pitchAt(y, geo) {
  const pitch = geo.high - Math.floor((y - geo.top) / geo.rowHeight);
  return Math.max(geo.low, Math.min(geo.high, pitch));
}
const snapFloor = (unit, snap) => Math.floor(unit / snap) * snap;
const snapRound = (unit, snap) => Math.round(unit / snap) * snap;
function noteRect(note, geo) {
  return {
    x: xOf(note.onset, geo),
    y: yOf(note.pitch, geo) + 0.5,
    width: Math.max(2, note.duration * geo.pxPerUnit - 1),
    height: Math.max(2, geo.rowHeight - 1)
  };
}
function chordWidth(chord, next, geo) {
  const text2 = chord.name.length * 7 + 10;
  const room = next ? (next.onset - chord.onset) * geo.pxPerUnit - 2 : text2;
  return Math.max(12, Math.min(text2, room));
}
const isBlackKey = (pitch) => [1, 3, 6, 8, 10].includes((pitch % 12 + 12) % 12);
function pitchLabel(pitch) {
  return `C${Math.floor(pitch / 12) - 1}`;
}
function gridLines(model) {
  const lines = [];
  for (const measure of model.measures) {
    lines.push({ unit: measure.onset, kind: "bar", bar: measure.n });
    const beats = Number(measure.meter.split("/")[0]) || 1;
    const step = measure.length / beats;
    for (let i = 1; i < beats; i++) lines.push({ unit: measure.onset + i * step, kind: "beat" });
  }
  return lines;
}
function hitTest(x, y, notes, chords, geo, prefer, scrollTop = 0, scrollLeft = 0) {
  const unit = Math.max(0, Math.min(geo.total, unitAt(x, geo)));
  const inPane = y - scrollTop;
  if (inPane < HEADER) return { area: "header", unit };
  if (geo.sourceTop !== null && inPane >= geo.sourceTop && inPane < geo.top) return { area: "source", unit };
  if (inPane >= TOP && inPane < geo.top) return { area: "lyrics", unit };
  if (inPane < TOP) {
    for (let i = chords.length - 1; i >= 0; i--) {
      const chord = chords[i];
      const left = xOf(chord.onset, geo);
      if (x >= left && x <= left + chordWidth(chord, chords[i + 1], geo)) return { area: "chord", chord };
    }
    return { area: "lane", unit };
  }
  if (x - scrollLeft < KEYS_WIDTH) return { area: "keys", pitch: pitchAt(y, geo) };
  const hits = notes.filter((note2) => {
    const rect = noteRect(note2, geo);
    return x >= rect.x && x <= rect.x + rect.width && y >= rect.y - 0.5 && y <= rect.y + rect.height + 0.5;
  });
  const note = hits.find((n) => n.track === prefer) ?? hits[0];
  if (note) {
    const rect = noteRect(note, geo);
    const edge = x >= rect.x + rect.width - Math.min(EDGE_PX, rect.width / 3) ? "end" : "body";
    return { area: "note", note, edge };
  }
  return { area: "grid", unit, pitch: pitchAt(y, geo) };
}
function inLanes(band, below, scrollTop) {
  return band.y0 < (band.from?.scrollTop ?? scrollTop) + below || band.y1 < scrollTop + below;
}
function bandRect(band, geo, scrollTop = 0, scrollLeft = 0) {
  const fromTop = band.from?.scrollTop ?? scrollTop;
  const fromLeft = band.from?.scrollLeft ?? scrollLeft;
  const clampX = (x, left2) => Math.max(left2 + KEYS_WIDTH, Math.min(geo.width, x));
  const clampY = (y, top2) => Math.max(top2 + geo.top, Math.min(geo.height, y));
  const xs = [clampX(band.x0, fromLeft), clampX(band.x1, scrollLeft)];
  const ys = [clampY(band.y0, fromTop), clampY(band.y1, scrollTop)];
  const left = Math.min(...xs);
  const top = Math.min(...ys);
  return { x: left, y: top, width: Math.max(...xs) - left, height: Math.max(...ys) - top };
}
function bandInLane(band, scrollTop = 0, below = TOP) {
  return inLanes(band, below, scrollTop);
}
function notesInRect(notes, rect, geo) {
  if (rect.width <= 0 || rect.height <= 0) return [];
  return notes.filter((note) => {
    const box = noteRect(note, geo);
    return box.x < rect.x + rect.width && box.x + box.width > rect.x && box.y < rect.y + rect.height && box.y + box.height > rect.y;
  });
}
function chordsInBand(chords, band, geo, scrollTop = 0, scrollLeft = 0) {
  if (!inLanes(band, geo.top, scrollTop)) return [];
  const rect = bandRect(band, geo, scrollTop, scrollLeft);
  if (rect.width <= 0) return [];
  return chords.filter((chord, index) => {
    const left = xOf(chord.onset, geo);
    return left < rect.x + rect.width && left + chordWidth(chord, chords[index + 1], geo) > rect.x;
  });
}
function startMove(notes, anchor, unit, pitch) {
  return { kind: "move", notes, anchor, fromUnit: unit, fromPitch: pitch, delta: 0, semitones: 0 };
}
function startResize(note, notes = [], total = Infinity) {
  const next = notes.filter((n) => n.track === note.track && n.onset > note.onset).map((n) => n.onset);
  const limit = Math.min(total, ...next);
  return { kind: "resize", note, end: note.onset + note.duration, overwrite: false, limit };
}
function startDraw(track, unit, pitch, geo) {
  const start = Math.max(0, Math.min(snapFloor(unit, geo.snap), geo.total - 1));
  return { kind: "draw", track, start, end: Math.min(geo.total, start + geo.snap), pitch };
}
function startChord(chord, unit = chord.onset) {
  return { kind: "chord", chord, fromUnit: unit, to: chord.onset };
}
const clamp$1 = (value, low, high) => Math.max(low, Math.min(high, value));
function dragTo(drag, unit, pitch, geo, modifiers) {
  switch (drag.kind) {
    case "move": {
      const raw = drag.anchor.onset + (unit - drag.fromUnit);
      const earliest = Math.min(...drag.notes.map((n) => n.onset));
      const latest = Math.max(...drag.notes.map((n) => n.onset + n.duration));
      const delta = clamp$1(snapRound(raw, geo.snap) - drag.anchor.onset, -earliest, geo.total - latest);
      const lowest = Math.min(...drag.notes.map((n) => n.pitch));
      const highest = Math.max(...drag.notes.map((n) => n.pitch));
      const semitones = clamp$1(pitch - drag.fromPitch, -lowest, 127 - highest);
      return { ...drag, delta, semitones, copy: modifiers.alt };
    }
    case "resize": {
      const shortest = Math.min(geo.snap, geo.total - drag.note.onset);
      const high = modifiers.alt ? geo.total : Math.max(drag.note.onset + drag.note.duration, Math.min(geo.total, drag.limit));
      const end = clamp$1(snapRound(unit, geo.snap), drag.note.onset + Math.max(1, shortest), high);
      return { ...drag, end: Math.min(end, high), overwrite: modifiers.alt };
    }
    case "draw": {
      const end = unit <= drag.start ? drag.start + geo.snap : Math.max(drag.start + geo.snap, snapRound(unit, geo.snap));
      return { ...drag, end: Math.min(geo.total, end) };
    }
    case "chord":
      return { ...drag, to: clamp$1(snapRound(drag.chord.onset + unit - drag.fromUnit, geo.snap), 0, geo.total - 1) };
  }
}
function dragOp(drag, resizeMode) {
  switch (drag.kind) {
    case "move": {
      if (drag.copy) {
        const start = Math.min(...drag.notes.map((n) => n.onset));
        const end = Math.max(...drag.notes.map((n) => n.onset + n.duration));
        if (!drag.delta && !drag.semitones) return null;
        return {
          op: "paste",
          at: start + drag.delta,
          mode: "overwrite",
          span: end - start,
          tracks: [...new Set(drag.notes.map((n) => n.track))],
          with_chords: false,
          notes: drag.notes.map((n) => ({ track: n.track, onset: n.onset - start, duration: n.duration, pitch: n.pitch + drag.semitones })),
          chords: [],
          sections: []
        };
      }
      if (!drag.delta && !drag.semitones) return null;
      return { op: "move_notes", ids: drag.notes.map((n) => n.id), delta: drag.delta, semitones: drag.semitones };
    }
    case "resize": {
      const duration = drag.end - drag.note.onset;
      if (duration === drag.note.duration) return null;
      return { op: "resize_note", id: drag.note.id, duration, mode: drag.overwrite ? "overwrite" : resizeMode };
    }
    case "draw":
      return { op: "insert_note", track: drag.track, onset: drag.start, duration: drag.end - drag.start, pitch: drag.pitch };
    case "chord":
      return drag.to === drag.chord.onset ? null : { op: "move_chord", onset: drag.chord.onset, to: drag.to };
  }
}
function ghosts(drag) {
  if (!drag) return [];
  switch (drag.kind) {
    case "move":
      return drag.notes.map((n) => ({
        track: n.track,
        onset: n.onset + drag.delta,
        duration: n.duration,
        pitch: n.pitch + drag.semitones
      }));
    case "resize":
      return [{ track: drag.note.track, onset: drag.note.onset, duration: drag.end - drag.note.onset, pitch: drag.note.pitch }];
    case "draw":
      return [{ track: drag.track, onset: drag.start, duration: drag.end - drag.start, pitch: drag.pitch }];
    case "chord":
      return [];
  }
}
function draggedIds(drag) {
  if (!drag) return /* @__PURE__ */ new Set();
  if (drag.kind === "move") return drag.copy ? /* @__PURE__ */ new Set() : new Set(drag.notes.map((n) => n.id));
  if (drag.kind === "resize") return /* @__PURE__ */ new Set([drag.note.id]);
  return /* @__PURE__ */ new Set();
}
function keyOp(key, modifiers, selected, chords, geo, resizeMode) {
  const ids = selected.map((n) => n.id);
  switch (key) {
    case "ArrowUp":
    case "ArrowDown": {
      if (!selected.length && !chords.length) return void 0;
      const semitones = (modifiers.shift ? 12 : 1) * (key === "ArrowUp" ? 1 : -1);
      const pitches = selected.map((n) => n.pitch + semitones);
      if (pitches.length && (Math.min(...pitches) < 0 || Math.max(...pitches) > 127)) return null;
      return { op: "set_note_pitch", ids: [...ids, ...chords.map((c) => c.id)], semitones };
    }
    case "ArrowLeft":
    case "ArrowRight": {
      if (!selected.length) return void 0;
      const sign = key === "ArrowRight" ? 1 : -1;
      if (modifiers.alt) {
        const note = selected[0];
        const duration = note.duration + sign * geo.snap;
        if (duration < 1 || note.onset + duration > geo.total) return null;
        return { op: "resize_note", id: note.id, duration, mode: resizeMode };
      }
      const step = modifiers.shift ? geo.drawLength : geo.snap;
      const earliest = Math.min(...selected.map((n) => n.onset));
      const latest = Math.max(...selected.map((n) => n.onset + n.duration));
      const delta = clamp$1(sign * step, -earliest, geo.total - latest);
      return delta ? { op: "move_notes", ids, delta } : null;
    }
    case "Delete":
    case "Backspace": {
      const all = [...ids, ...chords.map((c) => c.id)];
      if (!all.length) return void 0;
      return { op: modifiers.shift ? "delete_close_gap" : "delete", ids: all };
    }
    default:
      return void 0;
  }
}
const CANONICAL_NOTE = /^(vocal|ins):\d+$/;
function selectedNoteIds(view, ids) {
  const tracks = view?.model?.tracks;
  const result = /* @__PURE__ */ new Set();
  if (!tracks) return result;
  const bySegment = /* @__PURE__ */ new Map();
  for (const note of [...tracks.vocal, ...tracks.ins]) for (const segment of note.segments) bySegment.set(segment, note.id);
  for (const id of ids) {
    if (CANONICAL_NOTE.test(id)) result.add(id);
    else {
      const note = bySegment.get(id);
      if (note) result.add(note);
    }
  }
  return result;
}
function selectedChordIds(ids) {
  return new Set(ids.filter((id) => id.startsWith("chord:")));
}
function selectionFor(notes, chords = []) {
  return [...notes.flatMap((n) => n.segments.length ? n.segments : [n.id]), ...chords.map((c) => c.id)];
}
const FIT_SURPLUS = ["auto", "omit", "ins"];
function lineOff(line) {
  if (!line.wanted) return 0;
  return line.wanted - (new Set(line.syllables.map((s) => s.onset)).size + line.holds.length);
}
function linesOff(layout) {
  return (layout?.parts ?? []).flatMap((part) => part.lines.filter((line) => lineOff(line) !== 0));
}
function offLabel(off) {
  return off > 0 ? `+${off}` : `−${-off}`;
}
function offHint(line) {
  const off = lineOff(line);
  if (!off) return "";
  const syllables = line.wanted === 1 ? "1 syllable" : `${line.wanted} syllables`;
  const notes = line.wanted - off;
  return `${syllables} on ${notes === 1 ? "1 note" : `${notes} notes`}`;
}
function fitRange(view, selection, lyricKeys) {
  const spans = [];
  const notes = selectedNoteIds(view ?? null, selection);
  for (const note of [...view?.model?.tracks.vocal ?? [], ...view?.model?.tracks.ins ?? []]) {
    if (notes.has(note.id)) spans.push([note.onset, note.onset + note.duration]);
  }
  if (lyricKeys.length) {
    const keys = new Set(lyricKeys);
    for (const part of view?.lyrics?.parts ?? []) {
      for (const line of part.lines) {
        if (keys.has(lineKey(line.block, line.line))) spans.push([line.start, Math.max(line.end, line.start + 1)]);
      }
    }
  }
  if (!spans.length) return null;
  return [Math.min(...spans.map((s) => s[0])), Math.max(...spans.map((s) => s[1]))];
}
const NO_LOCKS = { vocal: false, ins: false };
const NAMES = { vocal: "Vocal", ins: "Instrument" };
const TRACK_OF_VOICE = { Vocal: "vocal", Ins: "ins" };
function parseLocks(value) {
  const data = typeof value === "object" && value !== null ? value : {};
  return { vocal: data.vocal === true, ins: data.ins === true };
}
const lockedMessage = (track) => `The ${NAMES[track]} track is locked: unlock it to edit it.`;
function lockedIds(view, locks) {
  const ids = /* @__PURE__ */ new Set();
  if (!locks.vocal && !locks.ins) return ids;
  for (const track of ["vocal", "ins"]) {
    if (!locks[track]) continue;
    for (const note of view?.model?.tracks[track] ?? []) {
      ids.add(note.id);
      for (const segment of note.segments) ids.add(segment);
    }
  }
  for (const element2 of view?.elements ?? []) {
    const track = TRACK_OF_VOICE[element2.voice];
    if (track && locks[track]) ids.add(element2.id);
  }
  return ids;
}
function unlockedIds(view, ids, locks) {
  const locked = lockedIds(view, locks);
  return locked.size ? ids.filter((id) => !locked.has(id)) : [...ids];
}
function trackName(value) {
  const text2 = String(value ?? "").toLowerCase();
  return text2 === "vocal" ? "vocal" : text2 === "ins" ? "ins" : null;
}
const BY_IDS = /* @__PURE__ */ new Set(["delete", "delete_close_gap", "move_notes", "set_note_pitch", "join_notes", "quantize", "set_pitch", "shift_pitch", "note_to_rest"]);
const BY_ID = /* @__PURE__ */ new Set(["resize_note", "split_note", "set_duration", "rest_to_note"]);
const INTO_TRACK = /* @__PURE__ */ new Set(["insert_note", "fill_rest", "place_notes", "shift_track"]);
function pass(operation) {
  return { operation, note: null };
}
function guardOperation(operation, view, locks) {
  if (!locks.vocal && !locks.ins) return pass(operation);
  const op = operation.op;
  const blocked = (track) => ({ operation: null, note: lockedMessage(track) });
  const firstLocked = locks.vocal ? "vocal" : "ins";
  if (INTO_TRACK.has(op)) {
    const track = trackName(operation.track);
    if (track && locks[track]) return blocked(track);
  }
  if (op === "silence_voice") {
    const track = trackName(operation.voice ?? "Vocal");
    return track && locks[track] ? blocked(track) : pass(operation);
  }
  if (op === "move_vocal_to_ins") return blocked(firstLocked);
  if (op === "fit_notes") {
    if (locks.vocal) return blocked("vocal");
    if (!locks.ins || operation.surplus === "omit") return pass(operation);
    return { operation: { ...operation, surplus: "omit" }, note: `${lockedMessage("ins")} Surplus notes were left out instead of moved there.` };
  }
  if (op === "paste") return guardPaste(operation, locks);
  if (BY_ID.has(op)) {
    const id = String(operation.id ?? (Array.isArray(operation.ids) ? operation.ids[0] : ""));
    return lockedIds(view, locks).has(id) ? blocked(firstLockedOf(id, view, locks)) : pass(operation);
  }
  if (!BY_IDS.has(op) || !Array.isArray(operation.ids)) return pass(operation);
  const target = trackName(operation.track);
  if (op === "move_notes" && target && locks[target]) return blocked(target);
  const ids = operation.ids;
  const kept = unlockedIds(view, ids, locks);
  if (kept.length === ids.length) return pass(operation);
  if (!kept.length) return blocked(firstLockedOf(ids[0], view, locks));
  return { operation: { ...operation, ids: kept }, note: `${lockedMessage(firstLocked)} Its selected notes stayed as they are.` };
}
function firstLockedOf(id, view, locks) {
  if (locks.vocal && lockedIds(view, { vocal: true, ins: false }).has(id)) return "vocal";
  return locks.ins ? "ins" : "vocal";
}
function guardPaste(operation, locks) {
  if (operation.mode === "insert") return pass(operation);
  const notes = Array.isArray(operation.notes) ? operation.notes : [];
  const open = (track) => {
    const name = trackName(track);
    return !name || !locks[name];
  };
  const kept = notes.filter((note) => open(note.track));
  const tracks = Array.isArray(operation.tracks) ? operation.tracks.filter(open) : operation.tracks;
  const chords = Array.isArray(operation.chords) ? operation.chords.length : 0;
  const touched = kept.length !== notes.length || Array.isArray(operation.tracks) && tracks.length !== operation.tracks.length;
  if (!touched) return pass(operation);
  const firstLocked = locks.vocal ? "vocal" : "ins";
  if (!kept.length && !chords) return { operation: null, note: lockedMessage(firstLocked) };
  return { operation: { ...operation, notes: kept, tracks }, note: `${lockedMessage(firstLocked)} Only the other notes were pasted.` };
}
const DIALOG_MARGIN = 12;
const DIALOG_MIN = { width: 640, height: 420 };
const DIALOG_DEFAULT = { width: 1280, height: 900 };
const ROLL_MIN = 120;
const ROLL_MAX = 720;
const NOTATION_MIN = 0.25;
const NOTATION_MAX = 0.85;
const SIDE_MIN = 160;
const SIDE_MAX = 460;
const KEY$1 = "plenio.sheet.dialog";
function clamp(value, min, max) {
  if (!Number.isFinite(value)) return min;
  return Math.min(Math.max(value, min), Math.max(min, max));
}
function clampDialog(size, viewport) {
  const width = clamp(size.width, DIALOG_MIN.width, Math.max(DIALOG_MIN.width, viewport.width - 16));
  const height = clamp(size.height, DIALOG_MIN.height, Math.max(DIALOG_MIN.height, viewport.height - 16));
  return { width: Math.round(width), height: Math.round(height) };
}
function rollHeightAfter(start, dy) {
  return Math.round(clamp(start + dy, ROLL_MIN, ROLL_MAX));
}
function shareAfter(startShare, dy, containerHeight) {
  if (!Number.isFinite(containerHeight) || containerHeight <= 0) return shareValue(startShare);
  return shareValue(startShare + dy / containerHeight);
}
function shareValue(share) {
  return Math.round(clamp(share, NOTATION_MIN, NOTATION_MAX) * 1e3) / 1e3;
}
function sideWidthAfter(start, dx) {
  return Math.round(clamp(start + dx, SIDE_MIN, SIDE_MAX));
}
function beginDrag(event, update, done) {
  const startX = event.clientX;
  const startY = event.clientY;
  const target = event.currentTarget;
  let finished = false;
  try {
    target?.setPointerCapture?.(event.pointerId);
  } catch {
  }
  const end = () => {
    if (finished) return;
    finished = true;
    try {
      target?.releasePointerCapture?.(event.pointerId);
    } catch {
    }
    window.removeEventListener("pointermove", move);
    window.removeEventListener("pointerup", end);
    window.removeEventListener("pointercancel", end);
    window.removeEventListener("blur", end);
    done?.();
  };
  const move = (moveEvent) => {
    if (moveEvent.buttons === 0) {
      end();
      return;
    }
    update({ dx: moveEvent.clientX - startX, dy: moveEvent.clientY - startY });
  };
  window.addEventListener("pointermove", move);
  window.addEventListener("pointerup", end);
  window.addEventListener("pointercancel", end);
  window.addEventListener("blur", end);
}
function defaultGeometry() {
  return { ...DIALOG_DEFAULT, maximized: false };
}
function loadGeometry(storage = safeStorage$1()) {
  const defaults = defaultGeometry();
  try {
    const raw = storage?.getItem(KEY$1);
    if (!raw) return defaults;
    const data = JSON.parse(raw);
    const size = clampDialog(
      {
        width: typeof data.width === "number" ? data.width : defaults.width,
        height: typeof data.height === "number" ? data.height : defaults.height
      },
      { width: window.innerWidth, height: window.innerHeight }
    );
    return { ...size, maximized: data.maximized === true };
  } catch {
    return defaults;
  }
}
function saveGeometry(geometry2, storage = safeStorage$1()) {
  try {
    storage?.setItem(KEY$1, JSON.stringify(geometry2));
  } catch {
  }
}
function safeStorage$1() {
  try {
    return window.localStorage;
  } catch {
    return null;
  }
}
function isNotationSize(value) {
  return value === "large" || value === "standard" || value === "smaller" || value === "compact";
}
function defaultRecord() {
  return { countIn: 1, quantize: 16, mode: "replace", mute: true, thru: true, stepLength: 8 };
}
function recordOf(value) {
  const defaults = defaultRecord();
  const data = typeof value === "object" && value !== null ? value : {};
  const pick = (candidate, allowed, fallback) => allowed.includes(candidate) ? candidate : fallback;
  return {
    countIn: pick(data.countIn, [0, 1, 2], defaults.countIn),
    quantize: pick(data.quantize, [0, 4, 8, 16, 32], defaults.quantize),
    mode: pick(data.mode, ["replace", "merge"], defaults.mode),
    mute: typeof data.mute === "boolean" ? data.mute : defaults.mute,
    thru: typeof data.thru === "boolean" ? data.thru : defaults.thru,
    stepLength: pick(data.stepLength, [1, 2, 4, 8, 16], defaults.stepLength)
  };
}
const KEY = "plenio.score-editor.prefs";
function firstRollHeight(windowHeight = typeof window === "undefined" ? 0 : window.innerHeight) {
  return Math.round(Math.min(460, Math.max(280, windowHeight * 0.36)));
}
function defaultPrefs() {
  return {
    layout: "review",
    advanced: false,
    zoom: 1,
    voices: { Vocal: true, Ins: true, chords: true, guide: true },
    locks: { ...NO_LOCKS },
    fitSurplus: "auto",
    speed: 1,
    roll: true,
    rollZoom: 48,
    rollHeight: firstRollHeight(),
    notationShare: 0.6,
    sideWidth: 230,
    metronome: false,
    hear: "both",
    sourceLevel: 0.7,
    audition: true,
    rowHeight: 12,
    follow: true,
    sung: true,
    wave: true,
    sounds: defaultSounds(),
    paper: "a4",
    notationSize: "standard",
    record: defaultRecord(),
    midiInput: "all"
  };
}
function layoutOf(data) {
  const layout = data.layout;
  if (layout === "text") return { layout: "text", advanced: data.advanced === true };
  if (layout === "daw") return { layout: "daw", advanced: data.advanced === true };
  if (layout === "both") return { layout: "review", advanced: true };
  return { layout: "review", advanced: data.advanced === true };
}
function loadPrefs(storage = safeStorage()) {
  const defaults = defaultPrefs();
  try {
    const raw = storage?.getItem(KEY);
    if (!raw) return defaults;
    const data = JSON.parse(raw);
    return {
      ...layoutOf(data),
      zoom: typeof data.zoom === "number" && data.zoom >= 0.6 && data.zoom <= 1.8 ? data.zoom : defaults.zoom,
      locks: parseLocks(data.locks),
      fitSurplus: FIT_SURPLUS.includes(data.fitSurplus) ? data.fitSurplus : defaults.fitSurplus,
      voices: {
        Vocal: data.voices?.Vocal !== false,
        Ins: data.voices?.Ins !== false,
        chords: data.voices?.chords !== false,
        guide: data.voices?.guide !== false
      },
      speed: typeof data.speed === "number" && data.speed >= 0.25 && data.speed <= 2 ? data.speed : defaults.speed,
      roll: data.roll !== false,
      rollZoom: typeof data.rollZoom === "number" && data.rollZoom >= 12 && data.rollZoom <= 240 ? data.rollZoom : defaults.rollZoom,
      rollHeight: typeof data.rollHeight === "number" && data.rollHeight >= ROLL_MIN && data.rollHeight <= ROLL_MAX ? Math.round(data.rollHeight) : defaults.rollHeight,
      notationShare: typeof data.notationShare === "number" && data.notationShare >= NOTATION_MIN && data.notationShare <= NOTATION_MAX ? data.notationShare : defaults.notationShare,
      sideWidth: typeof data.sideWidth === "number" && data.sideWidth >= SIDE_MIN && data.sideWidth <= SIDE_MAX ? Math.round(data.sideWidth) : defaults.sideWidth,
      metronome: data.metronome === true,
      hear: data.hear === "notes" || data.hear === "source" ? data.hear : defaults.hear,
      sourceLevel: typeof data.sourceLevel === "number" && data.sourceLevel >= 0 && data.sourceLevel <= 1 ? data.sourceLevel : defaults.sourceLevel,
      audition: data.audition !== false,
      rowHeight: typeof data.rowHeight === "number" && data.rowHeight >= 6 && data.rowHeight <= 28 ? Math.round(data.rowHeight) : defaults.rowHeight,
      follow: data.follow !== false,
      sung: data.sung !== false,
      wave: data.wave !== false,
      sounds: soundsOf(data.sounds),
      paper: data.paper === "letter" ? "letter" : "a4",
      notationSize: isNotationSize(data.notationSize) ? data.notationSize : defaults.notationSize,
      record: recordOf(data.record),
      midiInput: typeof data.midiInput === "string" && data.midiInput ? data.midiInput : "all"
    };
  } catch {
    return defaults;
  }
}
function savePrefs(prefs, storage = safeStorage()) {
  try {
    storage?.setItem(KEY, JSON.stringify(prefs));
  } catch {
  }
}
function safeStorage() {
  try {
    return window.localStorage;
  } catch {
    return null;
  }
}
function parseJobs(items) {
  if (!Array.isArray(items)) return [];
  const text2 = (value) => typeof value === "string" ? value : "";
  return items.filter((item) => !!item && typeof item === "object").map((item) => ({
    token: text2(item.token),
    file: text2(item.file),
    title: text2(item.title),
    paper: item.paper === "letter" ? "letter" : "a4",
    size: isNotationSize(item.size) ? item.size : "standard",
    display_abc: text2(item.display_abc)
  })).filter((job) => job.token && job.file && job.display_abc);
}
function sheetMusicJobs(output) {
  return parseJobs(output?.plenio_notation);
}
async function pendingSheetMusic(fetcher2) {
  const response = await fetcher2.fetchApi("/plenio/export/sheet-music/pending", { cache: "no-store" });
  if (!response.ok) return [];
  const data = await response.json().catch(() => ({}));
  return parseJobs(data.jobs);
}
async function saveSheetMusic(job, host) {
  const pdf = await host.draw(job.display_abc, job.title, job.paper, job.size);
  const buffer = new ArrayBuffer(pdf.length);
  new Uint8Array(buffer).set(pdf);
  const response = await host.fetcher.fetchApi(`/plenio/export/sheet-music?token=${encodeURIComponent(job.token)}`, {
    method: "POST",
    headers: { "Content-Type": "application/pdf" },
    body: new Blob([buffer], { type: "application/pdf" })
  });
  const data = await response.json().catch(() => ({}));
  if (!response.ok) {
    throw new PlenioApiError(data.error?.message ?? `Saving the sheet music failed (${response.status})`, data.error?.hint ?? null);
  }
  return { file: data.file ?? job.file, bytes: data.bytes ?? pdf.length };
}
let queue = Promise.resolve();
function enqueue(work) {
  const next = queue.then(work, work);
  queue = next.catch(() => void 0);
  return next;
}
class SheetMusicJobs {
  constructor(host, report) {
    this.host = host;
    this.report = report;
  }
  host;
  report;
  seen = /* @__PURE__ */ new Set();
  take(jobs, recovered = false) {
    const started2 = [];
    for (const job of jobs) {
      if (this.seen.has(job.token)) continue;
      this.seen.add(job.token);
      started2.push(
        enqueue(() => saveSheetMusic(job, this.host)).then(
          (saved) => this.report({ job, saved }),
          (error) => {
            const usedUp = error instanceof PlenioApiError && /can no longer be saved/.test(error.message);
            this.report({ job, error, quiet: recovered && usedUp });
          }
        )
      );
    }
    return started2;
  }
  /** Ask the server for the jobs still waiting and draw the new ones (a failed request draws nothing). */
  async recover() {
    let jobs = [];
    try {
      jobs = await pendingSheetMusic(this.host.fetcher);
    } catch {
      return;
    }
    await Promise.all(this.take(jobs, true));
  }
}
const SEED_NODE = "PlenioSeed";
const SEED_LIMIT = 2 ** 32;
const PART_PROPERTY = "plenio_part";
const HINT_WIDGET = "plenio_seed_hint";
const HINT_HEIGHT = 56;
const LOOKS = {
  fresh: { color: "#7a5418", bgcolor: "#3b2a10" },
  keep: { color: "#1f4e6e", bgcolor: "#14304a" }
};
function drawSeed(random = Math.random) {
  return Math.floor(random() * SEED_LIMIT);
}
function seedHint(keep, part) {
  const what = part.trim() || "result";
  return keep ? `🔒 Every run uses this seed again: the same ${what}.` : `🎲 Every run draws a new seed: a new ${what}. Liked it? Switch to 🔒.`;
}
function widget(node, name) {
  return node.widgets?.find((w) => w.name === name);
}
function seedLinked(node) {
  const input = node.inputs?.find((slot) => slot.name === "seed");
  return input?.link !== void 0 && input?.link !== null;
}
function restyle(node) {
  const keep = Boolean(widget(node, "keep_seed")?.value);
  const host = node;
  const look = keep ? LOOKS.keep : LOOKS.fresh;
  host.color = look.color;
  host.bgcolor = look.bgcolor;
  const hint = widget(node, HINT_WIDGET)?.element;
  if (hint) hint.textContent = seedHint(keep, String(node.properties?.[PART_PROPERTY] ?? ""));
  node.setDirtyCanvas?.(true, true);
}
function newSeed(node, random = Math.random) {
  const seed = widget(node, "seed");
  if (!seed || seedLinked(node)) return;
  seed.value = drawSeed(random);
  seed.callback?.(seed.value);
  node.setDirtyCanvas?.(true, true);
}
function setUpSeed(node, random = Math.random) {
  const seed = widget(node, "seed");
  const keep = widget(node, "keep_seed");
  if (!seed || !keep) return;
  seed.beforeQueued = () => {
    if (!keep.value) newSeed(node, random);
  };
  keep.callback = chain(keep.callback, () => restyle(node));
  const host = node;
  const button2 = host.addWidget?.("button", "🎲 new seed now", null, () => newSeed(node, random), { serialize: false });
  if (button2) button2.serialize = false;
  if (!widget(node, HINT_WIDGET)) {
    const element2 = document.createElement("div");
    element2.className = "plenio-seed-hint";
    const hint = node.addDOMWidget(HINT_WIDGET, HINT_WIDGET, element2, {
      serialize: false,
      getValue: () => "",
      setValue: () => {
      },
      // two lines of text and the frontend's margin of 10 px above and below a DOM widget
      getMinHeight: () => HINT_HEIGHT,
      getMaxHeight: () => HINT_HEIGHT
    });
    hint.serialize = false;
  }
  restyle(node);
}
function installSeedNode(nodeType) {
  const proto = nodeType.prototype;
  const created = proto.onNodeCreated;
  proto.onNodeCreated = function() {
    created?.call(this);
    setUpSeed(this);
  };
  nodeType.prototype.onConfigure = chain(nodeType.prototype.onConfigure, function() {
    restyle(this);
  });
}
const STEPS = ["computer", "wants", "plan", "downloads", "test", "go"];
const STEP_TITLES = {
  computer: "This computer",
  wants: "What do you want?",
  plan: "Your plan",
  downloads: "Downloading",
  test: "Test song",
  go: "Go"
};
const FIRST_TEMPLATE = "1 · YuE2 · Song";
const EXTRAS = [
  {
    id: "cover-art",
    label: "Cover art",
    about: "an image model paints a picture for every song; without it the songs have none",
    components: ["flux2-klein", "flux2-text-encoder", "flux2-vae"]
  },
  { id: "hq", label: "HQ mastering", about: "new highs, less AI shimmer", components: ["audio-sr"] },
  { id: "stems", label: "Stems", about: "vocals, drums, bass and the rest as files of their own", components: ["stems"] }
];
function extrasShown(extras, ...components) {
  return EXTRAS.filter((e) => extras.includes(e.id) || components.some((c) => !!c && e.components.includes(c))).map((e) => e.id);
}
function formatBytes(size) {
  if (!(size > 0)) return "0 MB";
  if (size >= 1e9) return `${(size / 1e9).toFixed(1)} GB`;
  return `${Math.round(size / 1e6)} MB`;
}
function formatSeconds(seconds) {
  if (seconds === null || !Number.isFinite(seconds)) return "";
  const whole = Math.max(0, Math.round(seconds));
  if (whole >= 3600) return `${Math.floor(whole / 3600)} h ${Math.round(whole % 3600 / 60)} min`;
  if (whole >= 60) return `${Math.floor(whole / 60)} min ${whole % 60} s`;
  return `${whole} s`;
}
function wantedTemplates(state) {
  return state.templates.length ? state.templates : [FIRST_TEMPLATE];
}
function planRows(plan, templates, extras, choices = {}) {
  const wantedComponents = new Set(EXTRAS.filter((e) => extras.includes(e.id)).flatMap((e) => e.components));
  const rows = /* @__PURE__ */ new Map();
  for (const template of plan.templates) {
    if (!templates.includes(template.template)) continue;
    for (const pick of template.picks) {
      if (pick.optional && !wantedComponents.has(pick.component)) continue;
      const known2 = rows.get(pick.component);
      if (known2) {
        if (!known2.templates.includes(template.template)) known2.templates.push(template.template);
        known2.optional = known2.optional && pick.optional;
        continue;
      }
      const chosen = choices[pick.component];
      const variant = pick.variants.find((v) => v.id === chosen) ?? pick.variants.find((v) => v.id === pick.variant) ?? null;
      if (!variant) continue;
      rows.set(pick.component, {
        component: pick.component,
        title: pick.title,
        folder: pick.folder,
        variant,
        variants: pick.variants,
        planned: pick.variant,
        reason: variant.id === pick.variant ? pick.reason : "your choice",
        warning: variant.id === pick.variant ? pick.warning : "",
        templates: [template.template],
        optional: pick.optional
      });
    }
  }
  return [...rows.values()];
}
function extraView(plan, templates, id) {
  const own = EXTRAS.find((e) => e.id === id)?.components ?? [];
  const rows = planRows(plan, templates, [id]).filter((row) => own.includes(row.component));
  if (!rows.length) return { state: "unused", line: "" };
  const { files, bytes } = planTotals(rows);
  return files ? { state: "missing", line: `${formatBytes(bytes)} to download` } : { state: "installed", line: "installed" };
}
function planTotals(rows) {
  const missing = rows.filter((row) => !row.variant.installed);
  return {
    files: missing.length,
    bytes: missing.reduce((sum, row) => sum + row.variant.bytes, 0),
    nonCommercial: rows.filter((row) => row.variant.non_commercial).map((row) => row.title)
  };
}
const BLOCKED_KINDS = /* @__PURE__ */ new Set(["gated", "pending", "token"]);
function rowView(installed2, download) {
  if (download?.state === "installed" || installed2 && !download) {
    return { status: "Installed ✓", progress: null, detail: "verified", actions: [], tone: "ok" };
  }
  if (!download || download.state === "cancelled") {
    return { status: "Not installed", progress: null, detail: "", actions: ["download"], tone: "idle" };
  }
  const part = download.bytes > 0 ? Math.min(1, download.done / download.bytes) : 0;
  const amount = `${formatBytes(download.done)} of ${formatBytes(download.bytes)}`;
  switch (download.state) {
    case "queued":
      return { status: "Waiting", progress: part, detail: amount, actions: ["cancel"], tone: "busy" };
    case "downloading": {
      const speed = download.speed > 0 ? ` · ${formatBytes(download.speed)}/s` : "";
      const left = download.seconds_left !== null ? ` · ${formatSeconds(download.seconds_left)} left` : "";
      return { status: "Downloading", progress: part, detail: `${amount}${speed}${left}`, actions: ["pause", "cancel"], tone: "busy" };
    }
    case "paused":
      return { status: "Paused", progress: part, detail: amount, actions: ["resume", "cancel"], tone: "idle" };
    case "verifying":
      return { status: "Checking the file", progress: 1, detail: "size and SHA-256", actions: [], tone: "busy" };
    case "blocked": {
      const refusal = download.refusal;
      const actions = refusal && BLOCKED_KINDS.has(refusal.kind) ? ["access", "retry"] : ["retry"];
      return { status: "Needs you", progress: part || null, detail: refusalText(refusal), actions, tone: "warn" };
    }
    case "failed":
      return { status: "Failed", progress: null, detail: refusalText(download.refusal), actions: ["retry"], tone: "error" };
    default:
      return { status: download.state, progress: part, detail: amount, actions: [], tone: "idle" };
  }
}
function refusalText(refusal) {
  if (!refusal) return "";
  return refusal.fix ? `${refusal.message} ${refusal.fix}` : refusal.message;
}
function shouldOpen(state, version, plan) {
  if (state.opened_for === version) return false;
  if (!state.templates.length && plan.templates.some((t) => t.ready && t.picks.some((p) => !p.optional))) return false;
  const wanted = wantedTemplates(state);
  return plan.templates.some((t) => wanted.includes(t.template) && !t.ready);
}
function startStep(state, rows) {
  if (state.done) return "go";
  if ((state.step === "plan" || state.step === "downloads") && rows.length && rows.every((r) => r.variant.installed)) {
    return "test";
  }
  return state.step;
}
function accessSteps(check) {
  if (!check) return { accept: null, token: null, pending: false };
  switch (check.step) {
    case "ready":
      return { accept: true, token: true, pending: false };
    case "accept":
      return { accept: false, token: null, pending: false };
    case "pending":
      return { accept: true, token: true, pending: true };
    case "token":
      return { accept: null, token: false, pending: false };
    default:
      return { accept: null, token: null, pending: false };
  }
}
function testView(job, refused = null) {
  if (refused) {
    return {
      state: "failed",
      text: "The test song did not start.",
      audio: null,
      finding: {
        id: "test.model",
        severity: "error",
        text: refused.hint ? `${refused.message} ${refused.hint}` : refused.message,
        fix: { label: "Show the plan", action: "refresh", payload: {} }
      }
    };
  }
  if (!job) return { state: "idle", text: "", audio: null, finding: null };
  if (job.status === "succeeded") {
    const seconds = job.started_at && job.finished_at ? Math.round(job.finished_at - job.started_at) : null;
    const audio2 = job.result?.files?.find((f) => /\.(flac|mp3|wav)$/i.test(f.name))?.url ?? null;
    return { state: "ok", text: `It works ✓${seconds !== null ? ` - the test song took ${formatSeconds(seconds)}` : ""}`, audio: audio2, finding: null };
  }
  if (job.status === "failed" || job.status === "cancelled") {
    const error = job.error;
    const model = /model|not on this computer|does not find/i.test(`${error?.type ?? ""} ${error?.message ?? ""}`);
    return {
      state: "failed",
      text: job.status === "cancelled" ? "The test song was cancelled." : "The test song failed.",
      audio: null,
      finding: {
        id: model ? "test.model" : "test.failed",
        severity: "error",
        text: `${error?.title ? `${error.title}: ` : ""}${error?.message ?? "the run stopped"}`,
        fix: model ? { label: "Show the plan", action: "refresh", payload: {} } : null
      }
    };
  }
  const stage = job.stage?.text ? ` - ${job.stage.text}` : "";
  return { state: "running", text: `${job.status === "queued" ? "Waiting in the queue" : "Making the test song"}${stage}`, audio: null, finding: null };
}
const HOME_TEMPLATES = [
  { label: "Make a song", template: "1 · YuE2 · Song" },
  { label: "Cover a recording", template: "2 · YuE2 · Cover" },
  { label: "A song with MiniMax", template: "3 · MiniMax · Song" },
  { label: "Compose it yourself", template: "5 · YuE2 · DAW" },
  { label: "Master a file", template: "4 · Enhance & Master" }
];
const REPOSITORY = "https://github.com/jplenio/Plenio-Music-Production-System";
const HOME_LINKS = [
  { label: "New in 2.0", url: `${REPOSITORY}/blob/main/CHANGELOG.md` },
  { label: "Tutorials", url: "https://www.youtube.com/playlist?list=PLAFqTtP59fgE" },
  { label: "Documentation", url: `${REPOSITORY}/blob/main/docs/user/getting-started.md` },
  { label: "Where to report it", url: `${REPOSITORY}/issues` }
];
function homeModels(plan, templates) {
  const needed = /* @__PURE__ */ new Map();
  const optional = /* @__PURE__ */ new Map();
  for (const template of plan.templates) {
    if (!templates.includes(template.template)) continue;
    for (const pick of template.picks) {
      const into = pick.optional ? optional : needed;
      into.set(pick.component, (into.get(pick.component) ?? false) || pick.installed);
    }
  }
  for (const component of needed.keys()) optional.delete(component);
  const have = [...needed.values()].filter(Boolean).length;
  const missingOptional = [...optional.values()].filter((installed2) => !installed2).length;
  const line = `${have} of ${needed.size} files for your templates` + (missingOptional ? ` · ${missingOptional} optional not installed` : "");
  return { line, ready: have === needed.size };
}
const SETUP_TAB = "plenio-setup";
const SETUP_COMMAND = "Plenio.OpenSetup";
const DOWNLOAD_EVENT = "plenio.download";
async function templateUrl(fetcher2, title) {
  const response = await fetcher2.fetchApi("/workflow_templates");
  if (!response.ok) return null;
  const listing = await response.json();
  for (const [pack, names] of Object.entries(listing)) {
    if (names.includes(title)) return `/workflow_templates/${encodeURIComponent(pack)}/${encodeURIComponent(title)}.json`;
  }
  return null;
}
async function openTemplate(host, title) {
  const url = await templateUrl(host.fetcher, title);
  if (!url) throw new Error(`ComfyUI does not list the template ${title}.`);
  const response = await host.fetcher.fetchApi(url);
  if (!response.ok) throw new Error(`The template ${title} could not be read (${response.status}).`);
  await host.app.loadGraphData?.(await response.json(), true, true, title);
}
async function opensItself(fetcher2) {
  const [stateAnswer, planAnswer] = await Promise.all([
    fetcher2.fetchApi("/plenio/setup/state"),
    fetcher2.fetchApi("/plenio/setup/plan")
  ]);
  if (!stateAnswer.ok || !planAnswer.ok) return false;
  const { state, version } = await stateAnswer.json();
  const plan = await planAnswer.json();
  if (!shouldOpen(state, version, plan)) return false;
  await fetcher2.fetchApi("/plenio/setup/state", {
    method: "POST",
    headers: { "Content-Type": "application/json" },
    body: JSON.stringify({ opened_for: version })
  });
  return true;
}
function installSetupTab(host) {
  let mounted = null;
  let focus = null;
  const listeners2 = /* @__PURE__ */ new Set();
  host.fetcher.addEventListener(DOWNLOAD_EVENT, (event) => {
    for (const listener of listeners2) listener(event.detail);
  });
  const setupHost = {
    fetcher: host.fetcher,
    onDownloads: (listener) => {
      listeners2.add(listener);
      return () => listeners2.delete(listener);
    },
    openTemplate: (title) => void openTemplate(host, title).catch(
      (error) => host.app.extensionManager?.toast?.add({
        severity: "error",
        summary: "Plenio Setup",
        detail: String(error instanceof Error ? error.message : error),
        life: 12e3
      })
    ),
    openPlayer: host.openPlayer,
    openContinue: host.openContinue,
    problemContext: host.problemContext
  };
  const manager = host.app.extensionManager;
  manager?.registerSidebarTab?.({
    id: SETUP_TAB,
    icon: "pi pi-box",
    title: "Plenio",
    tooltip: "Plenio Setup: the model files for your card, downloads, your first song",
    type: "custom",
    iconBadge: () => host.lacksFiles() ? "•" : null,
    render: (element2) => {
      void import("./mount-CwTtHJPr.mjs").then(({ mountSetup }) => {
        mounted = mountSetup(element2, setupHost, focus);
      });
    },
    destroy: () => {
      mounted?.unmount();
      mounted = null;
    }
  });
  const open = (component = null) => {
    focus = component;
    mounted?.focus(component);
    if (manager?.sidebarTab?.activeSidebarTabId !== SETUP_TAB) {
      void manager?.command?.execute(`Workspace.ToggleSidebarTab.${SETUP_TAB}`);
    }
  };
  void opensItself(host.fetcher).then((yes) => {
    if (yes) open();
  }).catch((error) => console.warn("Plenio: Setup could not check the plan", error));
  return { open };
}
const THROUGH_MODES = /* @__PURE__ */ new Set(["new song every run", "new cover every run"]);
const REVIEW_MODES = /* @__PURE__ */ new Set(["one song, stop to review", "one cover, stop to review"]);
function keepIn(mode, part) {
  if (THROUGH_MODES.has(mode)) return false;
  if (REVIEW_MODES.has(mode)) return part.trim() !== "take";
  return null;
}
function followMode(nodes, mode) {
  let changed = 0;
  for (const node of nodes) {
    if (node.type !== SEED_NODE || seedLinked(node)) continue;
    const keep = keepIn(mode, String(node.properties?.[PART_PROPERTY] ?? ""));
    const widget2 = node.widgets?.find((w) => w.name === "keep_seed");
    if (keep === null || !widget2 || Boolean(widget2.value) === keep) continue;
    widget2.value = keep;
    restyle(node);
    changed++;
  }
  return changed;
}
function followNote(mode, changed) {
  const seeds = `${changed} seed${changed === 1 ? "" : "s"}`;
  return THROUGH_MODES.has(mode) ? { summary: `${seeds} now 🎲 new seed`, detail: `"${mode}": every run draws all its seeds anew - a new song each time. Switch a seed to 🔒 to keep that part.` } : { summary: `${seeds} now 🔒 same seed`, detail: `"${mode}": the song's draft, plan, arrangement and cover stay while you review it; the take seed still draws anew.` };
}
function installSeedsFollowMode(node, notify) {
  const mode = node.widgets?.find((w) => w.name === "mode");
  if (!mode) return;
  mode.callback = chain(mode.callback, (value) => {
    const graph2 = node.graph;
    const chosen = String(value ?? mode.value ?? "");
    const changed = followMode(graph2?.nodes ?? graph2?._nodes ?? [], chosen);
    if (changed) {
      const note = followNote(chosen, changed);
      notify(note.summary, note.detail);
    }
  });
}
const SONG_SHEET = "PlenioSongSheet";
function stateWidget(node) {
  return node.widgets?.find((w) => w.name === "sheet_state") ?? null;
}
function inputNode(node, slot) {
  const id = node.inputs?.[slot]?.link;
  if (id == null) return null;
  try {
    const graph2 = node.graph;
    const table = graph2?.links;
    const link = graph2?.getLink?.(id) ?? (table instanceof Map ? table.get(id) : table?.[String(id)]);
    if (link && graph2?.getNodeById) return graph2.getNodeById(link.origin_id) ?? null;
    return node.getInputNode?.(slot) ?? null;
  } catch {
    return null;
  }
}
function upstream(node, name) {
  const slot = (node.inputs ?? []).findIndex((input) => input.name === name && input.link != null);
  return slot < 0 ? null : inputNode(node, slot);
}
function contextOwner(node, name) {
  const source = upstream(node, name);
  return source && (source.comfyClass ?? source.type) === SONG_SHEET && stateWidget(source) ? source : null;
}
function lyricsOwner(node) {
  return contextOwner(node, "context_lyrics");
}
function scoreOwner(node) {
  return contextOwner(node, "context_score");
}
function feeds(ancestor, node, name) {
  const queue2 = [];
  const first = upstream(node, name);
  if (first) queue2.push(first);
  const seen = /* @__PURE__ */ new Set();
  while (queue2.length && seen.size < 1e3) {
    const current = queue2.shift();
    const id = String(current.id);
    if (seen.has(id)) continue;
    seen.add(id);
    if (current === ancestor || id === String(ancestor.id)) return true;
    (current.inputs ?? []).forEach((_input, slot) => {
      const next = inputNode(current, slot);
      if (next) queue2.push(next);
    });
  }
  return false;
}
function lyricsTargetOf(node, payload, payloadOf) {
  const owner = lyricsOwner(node);
  const base = payload?.context?.lyrics;
  if (!owner || !base) return null;
  const title = owner.title || "Song Sheet";
  const state = parseState(stateWidget(owner)?.value);
  const current = state?.docs.lyrics?.text ?? payloadOf(String(owner.id))?.docs.lyrics?.upstream ?? null;
  let blocked = null;
  if (state === null) blocked = `The state of ${title} is unreadable - open that sheet and apply it first.`;
  else if (current !== null && normalize(current) !== normalize(base)) {
    blocked = `The lyrics in ${title} changed after the last run. Run the workflow again; then they can follow the sections.`;
  }
  return { owner, target: { title, blocked, replans: feeds(owner, node, "score") } };
}
function writeLyrics(owner, lyrics, ownerPayload) {
  const widget2 = stateWidget(owner);
  if (!widget2) return;
  const state = parseState(widget2.value) ?? emptyState();
  widget2.value = serializeState(nextState(state, ownerPayload, [{ kind: "lyrics", text: lyrics, intent: "keep" }]));
  owner.setDirtyCanvas?.(true, true);
}
function scoreTargetOf(node, payload, payloadOf) {
  const owner = scoreOwner(node);
  const shown = payload?.context?.score;
  if (!owner || !shown) return null;
  const title = owner.title || "Song Sheet";
  const state = parseState(stateWidget(owner)?.value);
  const current = state?.docs.score?.text ?? payloadOf(String(owner.id))?.docs.score?.upstream ?? null;
  let blocked = null;
  if (state === null) blocked = `The state of ${title} is unreadable - open that sheet and apply it first.`;
  else if (current !== null && normalize(current) !== normalize(shown)) {
    blocked = `The score in ${title} changed after the last run. Run the workflow again; then it can be edited here.`;
  }
  return { owner, target: { title, blocked } };
}
function reviewOf(owner, ownerPayload) {
  const setting = String(owner.widgets?.find((w) => w.name === "review")?.value ?? "continue");
  return setting === "as the brief says" ? ownerPayload?.review ?? "continue" : setting;
}
async function writeScore(owner, score, ownerPayload, approve = null) {
  const widget2 = stateWidget(owner);
  if (!widget2) return null;
  const before = parseState(widget2.value) ?? emptyState();
  const state = nextState(before, ownerPayload, [{ kind: "score", text: score, intent: "keep" }]);
  widget2.value = serializeState(state);
  owner.setDirtyCanvas?.(true, true);
  if (!approve || !ownerPayload) return state;
  try {
    const resolved = await resolveSheet(approve.fetcher, {
      sheet_state: state,
      upstream: upstreamOf(ownerPayload),
      owned: ownerPayload.owned,
      review: reviewOf(owner, ownerPayload),
      engine: ownerPayload.engine,
      instrumental: ownerPayload.instrumental,
      context: ownerPayload.context,
      target_seconds: ownerPayload.target_seconds ?? null,
      sparse: ownerPayload.sparse ?? false
    });
    const clean = !resolved.findings.some((f) => f.severity === "error");
    if (!clean || !resolved.fingerprint) return state;
    const approved = withApproval(state, resolved.fingerprint);
    widget2.value = serializeState(approved);
    owner.setDirtyCanvas?.(true, true);
    return approved;
  } catch {
    return state;
  }
}
const SHEET_LOOKS = {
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
function sheetKind(node) {
  if (node.properties?.plenio_editor_layout === "daw") return "daw";
  const inputs = node.inputs ?? [];
  return inputs.some((slot) => slot.name === "score" && slot.link != null) ? "score" : "text";
}
let started = false;
function preloadOnIdle(load, idle) {
  if (started) return false;
  started = true;
  const schedule2 = globalThis.requestIdleCallback?.bind(globalThis) ?? ((run) => setTimeout(run, 2e3));
  schedule2(() => void load().catch(() => {
  }), { timeout: 1e4 });
  return true;
}
const SHEET_STATE_TYPE = "PLENIO_SHEET_STATE";
const SHEET_WIDGET_HEIGHT = 128;
let fetcher$1 = null;
let approvedWhileWaiting$1 = null;
function onApprovedWhileWaiting(hook) {
  approvedWhileWaiting$1 = hook;
}
function setFetcher(value) {
  fetcher$1 = value;
}
const sheetStateWidget = (node, inputName, inputData) => {
  let value = typeof inputData?.[1]?.default === "string" ? inputData[1].default : "";
  preloadOnIdle(() => import("./open-DKoOl1Bs.mjs"));
  const element2 = document.createElement("div");
  element2.className = "plenio-sheet-state";
  const summary = document.createElement("div");
  summary.className = "plenio-sheet-summary";
  const button2 = document.createElement("button");
  button2.type = "button";
  button2.className = "plenio-sheet-open";
  button2.innerHTML = '<span class="icon"></span><span class="text"><span class="name"></span><span class="what"></span></span><span class="go">Edit</span>';
  const status = document.createElement("div");
  status.className = "plenio-sheet-status";
  element2.append(button2, summary, status);
  let hookedReview = false;
  let kind = null;
  const paintKind = () => {
    const next = sheetKind(node);
    if (next === kind) return;
    kind = next;
    const look = SHEET_LOOKS[next];
    button2.dataset.kind = next;
    button2.title = `${look.name} - opens the Song Sheet editor (${look.what.toLowerCase()})`;
    button2.querySelector(".icon").innerHTML = look.icon;
    button2.querySelector(".name").textContent = look.name;
    button2.querySelector(".what").textContent = look.what;
  };
  const render = () => {
    paintKind();
    const payload = getPayload(String(node.id));
    const state = displayState(node);
    summary.textContent = summarize(parseState(value)) + (payload && state !== "approved" ? ` · ${payload.status}` : "");
    status.textContent = sheetLine(state);
    status.dataset.state = state ?? "";
    const review = hookedReview ? null : node.widgets?.find((w) => w.name === "review");
    if (review) {
      hookedReview = true;
      const original = review.callback;
      review.callback = (next) => {
        original?.(next);
        render();
      };
    }
  };
  const widget2 = node.addDOMWidget(inputName, SHEET_STATE_TYPE, element2, {
    getValue: () => value,
    setValue: (next) => {
      value = typeof next === "string" ? next : "";
      render();
    },
    // two rows, always: the frontend lays a DOM widget out once, so a height that changes later is cut;
    // it also keeps a 10 px margin above and below the element (68 - 20 = the rows' 48 px)
    getMinHeight: () => SHEET_WIDGET_HEIGHT,
    getMaxHeight: () => SHEET_WIDGET_HEIGHT
  });
  button2.addEventListener("click", (event) => {
    event.stopPropagation();
    void openEditor().catch((error) => {
      console.error("Plenio: the Song Sheet editor could not open", error);
      summary.textContent = `The editor could not open: ${error instanceof Error ? error.message : String(error)}`;
    });
  });
  async function openEditor() {
    const state = parseState(value);
    if (state === null) {
      summary.textContent = "The stored state is unreadable; it will be replaced when you apply.";
    }
    const payload = getPayload(String(node.id));
    const inputs = node.inputs ?? [];
    const connected = inputs.filter((slot) => slot.link != null).map((slot) => slot.name);
    const current = state ?? { schema: "plenio.sheet_state/1", docs: {} };
    const owned = payload?.owned ?? ownedBeforeRun(connected, current);
    const setting = String(node.widgets?.find((w) => w.name === "review")?.value ?? "continue");
    const review = setting === "as the brief says" ? payload?.review ?? "continue" : setting;
    const stale2 = () => codeIsStale(import.meta.url, loadFresh);
    const { openSheetDialog } = await importOrReload(() => import("./open-DKoOl1Bs.mjs"), stale2);
    const { parseGuide, serializeGuide } = await importOrReload(() => import("./tracks-DK8CO-6J.mjs"), stale2);
    const { parseShift: parseShift2, parseSpans: parseSpans2 } = await importOrReload(() => Promise.resolve().then(() => lyricPlacement), stale2);
    const { parseBarSources } = await importOrReload(() => import("./barSources-CD5EhpIt.mjs"), stale2);
    if (!fetcher$1) throw new Error("Plenio: API not initialised");
    let lyrics = null;
    try {
      lyrics = lyricsTargetOf(node, payload, getPayload);
    } catch (error) {
      console.warn("Plenio: the lyrics sheet of this score was not found", error);
    }
    let score = null;
    try {
      score = scoreTargetOf(node, payload, getPayload);
    } catch (error) {
      console.warn("Plenio: the score sheet of these lyrics was not found", error);
    }
    const api2 = fetcher$1;
    const scoreHolder = score?.owner ?? node;
    openSheetDialog({
      title: node.title || "Song Sheet",
      state: current,
      payload,
      asrNote: getAsrNote(payload?.docs.lyrics?.upstream_sha256),
      owned: owned.length ? owned : [...DOCUMENT_KINDS],
      review,
      fetcher: fetcher$1,
      // a template's choice of the score editor's layout (review, text; daw with the DAW template)
      layout: typeof node.properties?.plenio_editor_layout === "string" ? node.properties.plenio_editor_layout : null,
      // the Guide track (playback and MIDI only), kept in the node's properties with the workflow
      guide: parseGuide(node.properties?.plenio_guide),
      // the lyrics lines placed by hand in the lyrics lane, kept like the Guide notes
      lyricSpans: parseSpans2(node.properties?.plenio_lyric_spans),
      // how far a cover's source recording is moved against the bars (the beat grid corrected by hand)
      sourceShift: parseShift2(node.properties?.plenio_source_shift),
      barSources: parseBarSources(scoreHolder.properties?.plenio_bar_sources),
      lyricsTarget: lyrics?.target ?? null,
      scoreTarget: score?.target ?? null,
      onApply: (next, guide, arranged, changedScore, approved, extras) => {
        const before = String(widget2.value ?? "");
        const stateBefore = runState(node);
        widget2.value = serializeState(next);
        node.properties = {
          ...node.properties ?? {},
          plenio_guide: serializeGuide(guide),
          plenio_lyric_spans: (extras?.lyricSpans ?? []).map((span) => [...span]),
          plenio_source_shift: extras?.sourceShift ?? 0
        };
        if (extras?.barSources && !score?.target.blocked) {
          scoreHolder.properties = { ...scoreHolder.properties ?? {}, plenio_bar_sources: extras.barSources };
        }
        if (approved) setRunState(node, "approved");
        else if (String(widget2.value) !== before) unapprove(node);
        if (arranged !== null && lyrics && !lyrics.target.blocked) {
          writeLyrics(lyrics.owner, arranged, getPayload(String(lyrics.owner.id)));
          unapprove(lyrics.owner);
        }
        if (changedScore && score && !score.target.blocked) {
          const owner = score.owner;
          void writeScore(owner, changedScore.text, getPayload(String(owner.id)), changedScore.approved ? { fetcher: api2 } : null).then(
            (written) => {
              if (written?.review?.approved_fingerprint) setRunState(owner, "approved");
              else unapprove(owner);
            }
          );
        }
        node.setDirtyCanvas?.(true, true);
        if (continuesAfterApproval(stateBefore, approved, true)) approvedWhileWaiting$1?.(node);
      }
    });
  }
  function unapprove(sheet) {
    if (runState(sheet) === "approved") setRunState(sheet, null);
  }
  const unsubscribe = [
    onPayload((nodeId) => {
      if (nodeId === String(node.id)) render();
    }),
    onRunState((changed) => {
      if (changed === null || changed === node) render();
    })
  ];
  const draw = node.onDrawForeground;
  node.onDrawForeground = function(ctx) {
    draw?.call(this, ctx);
    paintKind();
  };
  const removed = node.onRemoved;
  node.onRemoved = function() {
    for (const stop of unsubscribe) stop();
    removed?.call(this);
  };
  render();
  return { widget: widget2 };
};
const COVER_COLUMNS = 16;
const COVER_ROWS = 16;
const COVER_ORDER = [
  "african/afrobeat-classic-instrumental",
  "african/afrobeats-vocal",
  "african/amapiano-instrumental",
  "african/desert-blues-vocal",
  "african/ethio-jazz-instrumental",
  "african/gqom-instrumental",
  "african/highlife-instrumental",
  "african/soukous-instrumental",
  "alternative/alternative-rock-vocal",
  "alternative/britpop-vocal",
  "alternative/new-wave-vocal",
  "alternative/uk-garage-vocal",
  "ambient/ambient-choir-vocalise",
  "ambient/ambient-guitar",
  "ambient/chillout-pads-strings",
  "ambient/dark-ambient-drone",
  "asian/anime-opening-vocal",
  "asian/bollywood-vocal",
  "asian/chinese-traditional-instrumental",
  "asian/city-pop-vocal",
  "asian/enka-vocal",
  "asian/game-jrpg-orchestral",
  "asian/indian-classical-instrumental",
  "asian/j-rock-vocal",
  "asian/kpop-vocal",
  "asian/mandopop-ballad-vocal",
  "blues/blues-ballad-vocal",
  "blues/boogie-woogie-instrumental",
  "blues/chicago-blues-vocal",
  "blues/delta-blues-vocal",
  "blues/electric-blues-instrumental",
  "cinematic/corporate-uplifting-instrumental",
  "cinematic/documentary-underscore-instrumental",
  "cinematic/emotional-piano-underscore",
  "cinematic/epic-trailer-instrumental",
  "cinematic/fantasy-adventure-orchestral",
  "cinematic/horror-suspense-instrumental",
  "cinematic/orchestral-action-instrumental",
  "cinematic/sports-stadium-anthem",
  "classical/baroque-concerto-instrumental",
  "classical/cello-and-piano",
  "classical/choral-sacred-vocal",
  "classical/cinematic-romance",
  "classical/gregorian-chant-vocal",
  "classical/impressionist-piano-instrumental",
  "classical/minimalism-instrumental",
  "classical/mystical-neoclassical",
  "classical/neoclassical-piano",
  "classical/opera-aria-vocal",
  "classical/piano-and-strings",
  "classical/romantic-string-ensemble",
  "classical/string-quartet-instrumental",
  "classical/symphonic-orchestral-instrumental",
  "comedy/comedy-rap-vocal",
  "comedy/english-parody-pop-vocal",
  "comedy/german-absurd-novelty",
  "country/americana-vocal",
  "country/bluegrass-instrumental",
  "country/country-ballad-vocal",
  "country/honky-tonk-vocal",
  "country/modern-country-pop-vocal",
  "country/outlaw-country-vocal",
  "disco/classic-disco-vocal",
  "disco/italo-disco-vocal",
  "edm/big-room-festival-instrumental",
  "edm/breakbeat-instrumental",
  "edm/dance-anthem-instrumental",
  "edm/drum-and-bass-instrumental",
  "edm/dubstep-instrumental",
  "edm/eurodance-vocal",
  "edm/future-bass-vocal",
  "edm/future-rave-sparse-vocals",
  "edm/goa-trance-instrumental",
  "edm/hardgroove-techno-instrumental",
  "edm/hardstyle-instrumental",
  "edm/jungle-instrumental",
  "edm/liquid-drum-and-bass-sparse-vocals",
  "edm/melodic-techno-instrumental",
  "edm/neurofunk-dnb-instrumental",
  "edm/progressive-trance-instrumental",
  "edm/psytrance-instrumental",
  "edm/uplifting-trance-instrumental",
  "electronic/analog-space-electronic",
  "electronic/berlin-school-sequencer",
  "electronic/chiptune-instrumental",
  "electronic/cinematic-electronica",
  "electronic/downtempo-electronica",
  "electronic/ebm-darkwave-vocal",
  "electronic/electro-swing-vocal",
  "electronic/idm-experimental-instrumental",
  "electronic/lofi-hiphop-instrumental",
  "electronic/minimal-electronic-german-vocals",
  "electronic/peak-time-techno-sparse-vocals",
  "electronic/synth-pop-vocal",
  "electronic/synthwave",
  "electronic/trip-hop",
  "electronic/vaporwave-instrumental",
  "european/alpine-volksmusik-instrumental",
  "european/balkan-brass-instrumental",
  "european/chanson-vocal",
  "european/fado-vocal",
  "european/flamenco-instrumental",
  "european/carnival-song-vocal",
  "european/irish-pub-session-instrumental",
  "european/italian-pop-vocal",
  "european/klezmer-instrumental",
  "european/party-schlager-vocal",
  "european/polka-instrumental",
  "european/russian-folk-vocal",
  "european/schlager-vocal",
  "european/viennese-waltz-instrumental",
  "folk/appalachian-folk-instrumental",
  "folk/celtic-folk-vocal",
  "folk/dark-fairytale-folk-vocal",
  "folk/folk-punk-vocal",
  "folk/german-liedermacher-vocal",
  "folk/melancholic-folk-ballad-vocal",
  "folk/mystical-medieval-folk-vocal",
  "folk/nordic-folk-vocal",
  "folk/romantic-solo-guitar",
  "folk/sea-shanty-vocal",
  "funk/classic-funk-instrumental",
  "funk/nu-disco-funk",
  "gospel/contemporary-worship-vocal",
  "gospel/german-worship-vocal",
  "gospel/gospel-choir-vocal",
  "gospel/hymn-choir-vocal",
  "hiphop/boom-bap-hiphop-vocal",
  "hiphop/cloud-rap-vocal",
  "hiphop/drill-instrumental",
  "hiphop/german-rap-vocal",
  "hiphop/melodic-trap-vocal",
  "hiphop/old-school-hiphop-vocal",
  "hiphop/phonk-instrumental",
  "hiphop/rnb-vocal",
  "hiphop/trap-instrumental",
  "house/acid-house-instrumental",
  "house/afro-house-vocal",
  "house/bass-house-instrumental",
  "house/deep-house",
  "house/disco-house-vocal",
  "house/electro-house-instrumental",
  "house/french-house-instrumental",
  "house/melodic-house",
  "house/organic-house",
  "house/progressive-house-dreamy-bittersweet",
  "house/progressive-house-melodic-trance",
  "house/progressive-house-sparse-vocals",
  "house/tech-house-instrumental",
  "jazz/bebop-instrumental",
  "jazz/cool-jazz-instrumental",
  "jazz/dixieland-instrumental",
  "jazz/gypsy-jazz-instrumental",
  "jazz/jazz-funk",
  "jazz/smooth-jazz-instrumental",
  "jazz/smooth-jazz-vocal-late-night",
  "jazz/smooth-jazz-vocal-positive-resolution",
  "jazz/swing-big-band-instrumental",
  "jazz/vocal-jazz-crooner",
  "kids/birthday-song-vocal",
  "kids/children-song-vocal",
  "kids/german-birthday-song-vocal",
  "kids/kids-adventure-song-vocal",
  "kids/lullaby-vocal",
  "kids/nursery-rhyme-german-vocal",
  "latin/bachata-vocal",
  "latin/bossa-nova-vocal",
  "latin/cumbia-instrumental",
  "latin/latin-pop-vocal",
  "latin/merengue-instrumental",
  "latin/norteno-corrido-vocal",
  "latin/reggaeton-vocal",
  "latin/salsa-vocal",
  "latin/samba-instrumental",
  "latin/son-cubano-vocal",
  "latin/tango-instrumental",
  "meditation/focus-study-instrumental",
  "meditation/meditation-healing-instrumental",
  "meditation/nature-soundscape-instrumental",
  "meditation/sleep-music-instrumental",
  "metal/black-metal-instrumental",
  "metal/death-metal-vocal",
  "metal/doom-metal-instrumental",
  "metal/folk-metal-vocal",
  "metal/grunge-vocal",
  "metal/heavy-metal-vocal",
  "metal/industrial-metal-vocal",
  "metal/melodic-metal-instrumental",
  "metal/metalcore-vocal",
  "metal/nu-metal-vocal",
  "metal/power-metal-vocal",
  "metal/progressive-djent-instrumental",
  "metal/sludge-post-metal-instrumental",
  "metal/symphonic-metal-vocal",
  "metal/thrash-metal-vocal",
  "musical/broadway-ballad-vocal",
  "musical/german-musical-vocal",
  "musical/musical-theatre-ensemble-vocal",
  "pop/art-pop-vocal",
  "pop/bedroom-pop-vocal",
  "pop/dance-pop-vocal",
  "pop/dream-pop-electronic-vocal",
  "pop/german-pop-vocal",
  "pop/hyperpop-vocal",
  "pop/indie-pop-vocal",
  "pop/power-ballad-vocal",
  "pop/singer-songwriter-acoustic-vocal",
  "punk/pop-punk-vocal",
  "punk/post-punk-vocal",
  "punk/punk-rock-vocal",
  "punk/ska-punk-vocal",
  "reggae/dancehall-vocal",
  "reggae/dub-instrumental",
  "reggae/rocksteady-vocal",
  "reggae/roots-reggae-vocal",
  "reggae/ska-jamaican-instrumental",
  "rock/blues-rock-instrumental",
  "rock/classic-rock-vocal",
  "rock/garage-rock-vocal",
  "rock/hard-rock-vocal",
  "rock/indie-rock-vocal",
  "rock/pop-rock-vocal",
  "rock/post-rock-instrumental",
  "rock/progressive-rock-instrumental",
  "rock/psychedelic-rock-instrumental",
  "rock/rockabilly-vocal",
  "rock/shoegaze-vocal",
  "rock/southern-rock-vocal",
  "rock/stoner-rock-instrumental",
  "rock/surf-rock-instrumental",
  "seasonal/christmas-carol-vocal",
  "seasonal/christmas-pop-vocal",
  "seasonal/german-christmas-vocal",
  "seasonal/wedding-ceremony-instrumental",
  "seasonal/wedding-first-dance-vocal",
  "soul/doo-wop-vocal",
  "soul/motown-soul-vocal",
  "soul/neo-soul-vocal",
  "soul/soul-ballad-vocal",
  "world/andean-folk-instrumental",
  "world/arabic-pop-vocal",
  "world/bhangra-instrumental",
  "world/calypso-soca-vocal",
  "world/gamelan-instrumental",
  "world/gnawa-instrumental",
  "world/hawaiian-slack-key-instrumental",
  "world/mariachi-vocal",
  "world/mongolian-throat-singing-instrumental",
  "world/qawwali-vocal",
  "world/turkish-folk-instrumental"
];
const DEMO_PAGE = "https://jplenio.github.io/Plenio-Music-Production-System/";
const STYLE_COUNT = COVER_ORDER.length;
const at = new Map(COVER_ORDER.map((id, i) => [id, i]));
const hasDemo = (id) => at.has(id);
const hearUrl = (id) => id && hasDemo(id) ? `${DEMO_PAGE}#style=${id}` : `${DEMO_PAGE}#pmps-251`;
function coverStyle(id, sheet) {
  const i = at.get(id);
  if (i === void 0) return null;
  const share = (n, of) => `${(n / (of - 1) * 100).toFixed(4)}%`;
  return {
    backgroundImage: `url("${sheet}")`,
    backgroundSize: `${COVER_COLUMNS * 100}% ${COVER_ROWS * 100}%`,
    backgroundPosition: `${share(i % COVER_COLUMNS, COVER_COLUMNS)} ${share(Math.floor(i / COVER_COLUMNS), COVER_ROWS)}`
  };
}
function nameOf(id) {
  const words = (id.split("/").pop() ?? id).replace(/-(vocal|instrumental)$/, "").replace(/-/g, " ");
  return words.charAt(0).toUpperCase() + words.slice(1);
}
const SPELLING = {
  children: "Children's",
  dnb: "DnB",
  ebm: "EBM",
  german: "German",
  idm: "IDM",
  jamaican: "Jamaican",
  jrpg: "JRPG",
  kpop: "K-pop",
  norteno: "Norteño",
  rnb: "R&B",
  uk: "UK"
};
const spelled = (name) => name.replace(/[A-Za-z]+/g, (word) => SPELLING[word.toLowerCase()] ?? word);
function shortName(style) {
  const name = style.name.replace(/\s*\(instrumental\)\s*$/i, "");
  return hasDemo(style.id) ? spelled(name) : name;
}
const isInstrumental = (style) => style.vocals === "instrumental" || !style.vocals && /-instrumental$/.test(style.id);
const pace = (tempo) => /\(([^)]*BPM)\)/.exec(tempo ?? "")?.[1] ?? tempo ?? "";
function factsOf(style) {
  const sung = isInstrumental(style) ? "instrumental" : style.vocals === "sparse vocals" ? "sparse vocals" : "sung";
  return [style.group, sung, pace(style.tempo)].filter(Boolean).join(" · ");
}
function wall(styles2, query = "", sung = "all") {
  const words = query.toLowerCase().split(/\s+/).filter(Boolean);
  const out = /* @__PURE__ */ new Map();
  for (const style of styles2) {
    if (sung !== "all" && sung === "instrumental" !== isInstrumental(style)) continue;
    const text2 = [style.name, shortName(style), style.group, style.genre, style.tempo].join(" ").toLowerCase();
    if (!words.every((word) => text2.includes(word))) continue;
    const list2 = out.get(style.group);
    if (list2) list2.push(style);
    else out.set(style.group, [style]);
  }
  return [...out];
}
const SAMPLE_HINT = "Plays 20 seconds of a song in this style, from Plenio’s page on GitHub";
const FAILED_HINT = "The sample could not be played here. Opens the demo page with this style’s song";
const sampleUrl = (id) => `${DEMO_PAGE}assets/samples/${id}.webm`;
let audio = null;
let now = { id: "", state: "idle" };
const failed = /* @__PURE__ */ new Set();
const watchers = /* @__PURE__ */ new Set();
const starters = /* @__PURE__ */ new Set();
function be(id, state) {
  now = { id, state };
  for (const tell of [...watchers]) tell();
}
function watchSample(tell) {
  watchers.add(tell);
  return () => void watchers.delete(tell);
}
const sampleState = (id) => now.id === id && now.state !== "idle" ? now.state : failed.has(id) ? "failed" : "idle";
const samplePlayed = () => audio && now.state === "playing" && audio.duration > 0 ? audio.currentTime / audio.duration : 0;
function stopSample() {
  if (!audio) return;
  const old = audio;
  audio = null;
  old.pause();
  old.removeAttribute("src");
  old.load();
  be("", "idle");
}
function lost(id) {
  failed.add(id);
  stopSample();
}
async function toggleSample(id) {
  const again = now.id === id && now.state !== "idle";
  stopSample();
  if (again || !hasDemo(id)) return;
  const mine = new Audio();
  audio = mine;
  mine.volume = 0.8;
  mine.addEventListener("playing", () => audio === mine && be(id, "playing"));
  mine.addEventListener("timeupdate", () => audio === mine && now.state === "playing" && be(id, "playing"));
  mine.addEventListener("ended", () => audio === mine && stopSample());
  mine.addEventListener("error", () => void (audio === mine && lost(id)));
  failed.delete(id);
  be(id, "loading");
  for (const tell of starters) tell();
  mine.src = sampleUrl(id);
  try {
    await mine.play();
  } catch {
    if (audio !== mine) return;
    lost(id);
  }
}
const STYLE_CARD_TYPE = "PLENIO_STYLE";
const STYLE_CARD_HEIGHT = 132;
let fetcher = null;
let known$1 = null;
function useStyles(api2) {
  fetcher = api2;
  known$1 = null;
}
const sheetUrl = () => {
  const path = "/plenio/styles/covers";
  const api2 = fetcher;
  return api2?.apiURL?.(path) ?? path;
};
function styles(again = false) {
  if (!known$1 || again) {
    const asked = (async () => {
      const response = await fetcher?.fetchApi("/plenio/templates");
      if (!response?.ok) throw new Error("the styles could not be read");
      const data = await response.json();
      return new Map((data.templates ?? []).map((style) => [style.id, style]));
    })();
    asked.catch(() => {
      if (known$1 === asked) known$1 = null;
    });
    known$1 = asked;
  }
  return known$1;
}
const styleCardWidget = (node, inputName, inputData) => {
  const config = inputData?.[1] ?? {};
  const options = Array.isArray(config.options) ? config.options.map(String) : [];
  let value = String(config.default ?? "none") || "none";
  let info = null;
  const element2 = document.createElement("div");
  element2.className = "plenio-style-card";
  element2.innerHTML = '<button type="button" class="art" tabindex="-1" aria-hidden="true"></button><div class="text"><span class="top"><span class="kicker"></span><a class="hear" target="_blank" rel="noopener"></a></span><b class="name"></b><span class="facts"></span><span class="actions"><button type="button" class="choose"></button><button type="button" class="listen"></button></span></div>';
  const part = (name) => element2.querySelector(`.${name}`);
  const art = part("art");
  const choose = part("choose");
  const listen = part("listen");
  const hear = part("hear");
  hear.textContent = `All ${STYLE_COUNT} songs ↗`;
  hear.title = "Opens Plenio’s demo page on GitHub: a whole song made from every style";
  hear.href = hearUrl();
  function sound() {
    const state = sampleState(value);
    listen.hidden = !hasDemo(value);
    listen.className = `listen ${state}`;
    listen.textContent = { idle: "▶ Listen", loading: "▶ …", playing: "■ Stop", failed: "▶ Demo page ↗" }[state];
    listen.title = state === "failed" ? FAILED_HINT : SAMPLE_HINT;
    listen.style.setProperty("--played", `${(samplePlayed() * 100).toFixed(1)}%`);
  }
  function render() {
    const none = value === "none";
    const gone = !none && options.length > 0 && !options.includes(value);
    const style = info?.id === value ? info : { id: value, name: nameOf(value), group: "" };
    element2.classList.toggle("none", none);
    art.removeAttribute("style");
    Object.assign(art.style, coverStyle(value, sheetUrl()) ?? {});
    art.textContent = none ? "?" : hasDemo(value) ? "" : "♪";
    part("kicker").textContent = none ? "Start here" : "Style";
    part("name").textContent = none ? "Choose a style" : shortName(style);
    part("facts").textContent = none ? "It decides how your song sounds." : gone ? "This style is not installed here. Choose another one." : factsOf(style);
    part("name").title = none ? "" : `${style.name}
${value}`;
    choose.textContent = none ? `Choose from ${STYLE_COUNT} styles` : "Change style";
    sound();
  }
  function look() {
    const asked = value;
    if (asked === "none" || info?.id === asked) return;
    void styles().then((all) => {
      if (value !== asked) return;
      info = all.get(asked) ?? null;
      render();
    }).catch(() => void 0);
  }
  function set(next) {
    if (sampleState(value) === "playing" && value !== next) stopSample();
    value = String(next ?? "none") || "none";
    render();
    look();
  }
  async function open() {
    const { openStyleWall } = await import("./openStyleWall-CmB0nEl1.mjs");
    const all = await styles(true).catch(() => /* @__PURE__ */ new Map());
    const offered = [...all.values()].filter((style) => !options.length || options.includes(style.id));
    openStyleWall({ styles: offered, chosen: value, sheet: sheetUrl() }, (id) => {
      set(id);
      widget2.callback?.(value);
      node.setDirtyCanvas?.(true, true);
    });
  }
  for (const button2 of [art, choose]) {
    button2.addEventListener("click", (event) => {
      event.stopPropagation();
      void open();
    });
  }
  hear.addEventListener("click", (event) => event.stopPropagation());
  listen.addEventListener("click", (event) => {
    event.stopPropagation();
    if (sampleState(value) === "failed") window.open(hearUrl(value), "_blank", "noopener");
    else void toggleSample(value);
  });
  const unwatch = watchSample(sound);
  const removed = node.onRemoved;
  node.onRemoved = function() {
    unwatch();
    if (sampleState(value) === "playing") stopSample();
    removed?.call(this);
  };
  const widget2 = node.addDOMWidget(inputName, STYLE_CARD_TYPE, element2, {
    getValue: () => value,
    setValue: set,
    getMinHeight: () => STYLE_CARD_HEIGHT,
    getMaxHeight: () => STYLE_CARD_HEIGHT
  });
  widget2.options = Object.assign(widget2.options ?? {}, { values: options });
  render();
  look();
  return { widget: widget2 };
};
const FINISH_SWITCH_TYPE = "PLENIO_FINISH_SWITCH";
const SWITCH_PROPERTY = "plenio_switch";
const FINISH_SWITCH_HEIGHT = 148;
const ALWAYS = 0;
const BYPASS = 4;
const CARDS = [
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
function nodesOf(graph2) {
  return graph2?.nodes ?? graph2?._nodes ?? [];
}
function coverNodes(graph2) {
  return nodesOf(graph2).filter((n) => n.properties?.[SWITCH_PROPERTY] === "cover");
}
function coverOn(graph2) {
  const nodes = coverNodes(graph2);
  return nodes.length ? nodes.some((n) => (n.mode ?? ALWAYS) === ALWAYS) : null;
}
function setCover(graph2, on) {
  for (const node of coverNodes(graph2)) node.mode = on ? ALWAYS : BYPASS;
  graph2?.setDirtyCanvas?.(true, true);
}
let coverModel = null;
const held = /* @__PURE__ */ new WeakSet();
function useCoverModel(model) {
  coverModel = model;
}
function coverLocked(graph2) {
  const nodes = coverNodes(graph2);
  return nodes.length > 0 && coverModel?.lacks(nodes) === true;
}
function holdCover(graph2) {
  const nodes = coverNodes(graph2);
  const lacks = nodes.length ? coverModel?.lacks(nodes) ?? null : null;
  let changed = false;
  for (const node of lacks === null ? [] : nodes) {
    if (lacks && (node.mode ?? ALWAYS) === ALWAYS) {
      node.mode = BYPASS;
      held.add(node);
      changed = true;
    } else if (!lacks && held.delete(node) && node.mode === BYPASS) {
      node.mode = ALWAYS;
      changed = true;
    }
  }
  if (changed) graph2?.setDirtyCanvas?.(true, true);
  refreshFinishSwitches();
}
async function askForCover(graph2) {
  await coverModel?.refresh();
  if (coverLocked(graph2)) coverModel?.open();
  else setCover(graph2, true);
  holdCover(graph2);
}
function asBoolean(value) {
  return value === true || typeof value === "string" && ["true", "1", "on"].includes(value.trim().toLowerCase());
}
const cards = /* @__PURE__ */ new Set();
function refreshFinishSwitches() {
  for (const render of cards) render();
}
const finishSwitchWidget = (node, inputName, inputData) => {
  let value = asBoolean(inputData?.[1]?.default);
  const host = node;
  const element2 = document.createElement("div");
  element2.className = "plenio-switches";
  const buttons = /* @__PURE__ */ new Map();
  for (const card of CARDS) {
    const button2 = document.createElement("button");
    button2.type = "button";
    button2.className = "plenio-switch";
    button2.dataset.switch = card.id;
    button2.innerHTML = `<span class="icon">${card.icon}</span><span class="text"><span class="name"></span><span class="what"></span></span><span class="pill"></span>`;
    button2.addEventListener("click", (event) => {
      event.stopPropagation();
      if (card.id === "hq") {
        value = !value;
        widget2.value = value;
        widget2.callback?.(value);
      } else if (coverLocked(host.graph)) void askForCover(host.graph);
      else setCover(host.graph, !coverOn(host.graph));
      render();
    });
    buttons.set(card.id, button2);
    element2.append(button2);
  }
  function paint(card, on, locked = false) {
    const button2 = buttons.get(card.id);
    if (!button2) return;
    const what = locked && card.locked || (on ? card.on : card.off);
    button2.hidden = on === null;
    button2.classList.toggle("on", !!on);
    button2.classList.toggle("locked", locked);
    button2.setAttribute("aria-pressed", String(!!on));
    button2.title = `${card.name}: ${on ? "on" : "off"} - ${what}${locked ? "" : ` - click to switch it ${on ? "off" : "on"}`}`;
    button2.querySelector(".name").textContent = card.name;
    button2.querySelector(".what").textContent = what;
    button2.querySelector(".pill").textContent = on ? "ON" : "OFF";
  }
  function render() {
    paint(CARDS[0], value);
    paint(CARDS[1], coverOn(host.graph), coverLocked(host.graph));
  }
  const widget2 = node.addDOMWidget(inputName, FINISH_SWITCH_TYPE, element2, {
    getValue: () => value,
    setValue: (next) => {
      value = asBoolean(next);
      render();
    },
    getMinHeight: () => FINISH_SWITCH_HEIGHT,
    getMaxHeight: () => FINISH_SWITCH_HEIGHT
  });
  cards.add(render);
  let shown = coverOn(host.graph);
  const draw = node.onDrawForeground;
  node.onDrawForeground = function(ctx) {
    draw?.call(this, ctx);
    const now2 = coverOn(host.graph);
    if (now2 !== shown) {
      shown = now2;
      holdCover(host.graph);
    }
  };
  const removed = node.onRemoved;
  node.onRemoved = function() {
    cards.delete(render);
    removed?.call(this);
  };
  render();
  return { widget: widget2 };
};
const presets = [{ "id": "draft", "name": "Draft", "text": "The fastest way to hear an idea", "icon": "bolt", "fields": {}, "studio": { "fields": { "abc_loop": 1, "yue2_steps": 16, "lyrics_fidelity": "standard", "finish.hq_mastering": false } } }, { "id": "standard", "name": "Standard", "text": "What the templates do - a good song in a few minutes", "icon": "music", "fields": {}, "studio": { "fields": { "abc_loop": 3, "yue2_steps": 32, "lyrics_fidelity": "standard", "finish.hq_mastering": false } } }, { "id": "high", "name": "High Quality", "text": "A cleaner take, and the better of two for the words - takes about twice as long", "icon": "star", "fields": {}, "studio": { "fields": { "abc_loop": 3, "yue2_steps": 48, "lyrics_fidelity": "high - best of 2 takes", "finish.hq_mastering": false } } }, { "id": "ultra", "name": "Ultra (experimental)", "text": "Everything at its most careful, with HQ mastering - takes longest", "icon": "layers", "fields": {}, "studio": { "fields": { "abc_loop": 4, "yue2_steps": 64, "lyrics_fidelity": "highest - best of 3 takes", "finish.hq_mastering": true } } }];
const legacy = [{ "id": "best", "name": "Best quality", "text": "HQ mastering, cover art, the best of three takes for the words, FLAC and MP3 - takes longest", "icon": "star", "fields": {}, "studio": { "fields": { "finish.hq_mastering": true, "finish.cover_art": true, "lyrics_fidelity": "highest - best of 3 takes" }, "release": { "flac": true, "mp3": true } } }, { "id": "party", "name": "Party - fast", "text": "About 1:30 with cover art, ready in a few minutes", "icon": "live", "fields": { "length": "short (about 1:30)" }, "studio": { "fields": { "finish.hq_mastering": false, "finish.cover_art": true, "lyrics_fidelity": "standard" } } }, { "id": "sketch", "name": "Quick sketch", "text": "About 1:00, no cover art - the fastest way to hear an idea", "icon": "bolt", "fields": { "length": "very short (about 1:00)" }, "studio": { "fields": { "finish.hq_mastering": false, "finish.cover_art": false, "lyrics_fidelity": "standard" } } }, { "id": "full", "name": "Full song", "text": "About 3:00, HQ mastering, cover art, the better of two takes", "icon": "music", "fields": { "length": "standard (about 3:00)" }, "studio": { "fields": { "finish.hq_mastering": true, "finish.cover_art": true, "lyrics_fidelity": "high - best of 2 takes" } } }, { "id": "takes", "name": "Three takes", "text": "One song, sung and played three times - keep the take you like best", "icon": "layers", "fields": {}, "studio": { "fields": { "finish.cover_art": true } }, "takes": 3 }, { "id": "instrumental", "name": "Instrumental", "text": "No singing - for the background, a video, a game", "icon": "wave", "fields": { "vocals": "instrumental" }, "studio": { "fields": { "finish.cover_art": true } } }];
const makePresets = {
  presets,
  legacy
};
const PRESET_NODE = "PlenioPreset";
const NONE = "none";
const PRESET_TITLE = "Performance Preset";
const PRESET_NAMES = Object.fromEntries(
  [...makePresets.presets, ...makePresets.legacy].map((preset) => [preset.id, preset.name])
);
function applyChanges(graph2, changes, setSwitch) {
  const changed = [];
  for (const change of changes) {
    if (change.switch) {
      if (setSwitch(change.switch, Boolean(change.value)) !== false) changed.push(change.field);
      continue;
    }
    if (change.node === void 0 || !change.input) continue;
    const node = graph2.getNodeById?.(change.node) ?? graph2.nodes?.find((n) => n.id === change.node);
    const widget2 = node?.widgets?.find((w) => w.name === change.input);
    if (!widget2) continue;
    if (widget2.value === change.value) continue;
    widget2.value = change.value;
    widget2.callback?.(change.value);
    changed.push(change.field);
  }
  return changed;
}
function presetModified(graph2, changes, switchOn) {
  for (const change of changes) {
    if (change.switch) {
      continue;
    }
    if (change.node === void 0 || !change.input) continue;
    const node = graph2.getNodeById?.(change.node) ?? graph2.nodes?.find((n) => n.id === change.node);
    const widget2 = node?.widgets?.find((w) => w.name === change.input);
    if (widget2 && widget2.value !== change.value) return true;
  }
  return false;
}
function presetTitle(base, preset, modified) {
  const own = !base || base === "Preset" ? PRESET_TITLE : base;
  if (!preset || preset === NONE) return own;
  return `${own} · ${PRESET_NAMES[preset] ?? preset}${modified ? " (modified)" : ""}`;
}
const known = /* @__PURE__ */ new Map();
function changesKnown(template) {
  return known.get(template);
}
const cache = /* @__PURE__ */ new Map();
function changesFor(fetcher2, template) {
  let found = cache.get(template);
  if (!found) {
    found = fetcher2.fetchApi(`/plenio/presets?template=${encodeURIComponent(template)}`).then(async (response) => response.ok ? (await response.json()).changes ?? {} : {}).then((changes) => {
      known.set(template, changes);
      return changes;
    });
    cache.set(template, found);
    found.catch(() => cache.delete(template));
  }
  return found;
}
const MIX_SCHEMA = "plenio.stem_mix/1";
const REST = "rest";
const BUSES = ["reverb", "delay"];
const MIN_GAIN_DB = -60;
const MAX_GAIN_DB = 12;
function emptyStrip() {
  return { gain_db: 0, mute: false, solo: false, compression: 0, muted: [], reverb: 0, delay: 0, save: false };
}
function stripOf(mix, name) {
  const raw = mix?.strips?.[name] ?? {};
  return {
    gain_db: typeof raw.gain_db === "number" ? raw.gain_db : 0,
    mute: raw.mute === true,
    solo: raw.solo === true,
    compression: typeof raw.compression === "number" ? raw.compression : 0,
    muted: Array.isArray(raw.muted) ? raw.muted.map((range) => [range[0], range[1]]) : [],
    reverb: typeof raw.reverb === "number" ? raw.reverb : 0,
    delay: typeof raw.delay === "number" ? raw.delay : 0,
    save: raw.save === true
  };
}
function isNeutral(strip) {
  const defaults = emptyStrip();
  return strip.gain_db === defaults.gain_db && strip.mute === defaults.mute && strip.solo === defaults.solo && strip.compression === defaults.compression && strip.muted.length === 0 && strip.reverb === defaults.reverb && strip.delay === defaults.delay && strip.save === defaults.save;
}
const DEFAULT_STEMS = ["vocals", "drums", "bass", "other"];
function defaultNames() {
  return [...DEFAULT_STEMS, REST];
}
function parseMix(text2) {
  if (typeof text2 !== "string" || !text2.trim()) return { schema: MIX_SCHEMA, strips: {} };
  try {
    const data = JSON.parse(text2);
    if (data?.schema !== MIX_SCHEMA || typeof data.strips !== "object" || data.strips === null) return null;
    return data;
  } catch {
    return null;
  }
}
function serializeMix(mix) {
  const strips = {};
  for (const name of Object.keys(mix.strips)) {
    if (!name) continue;
    if (isNeutral(stripOf(mix, name))) continue;
    const value = {};
    const full = stripOf(mix, name);
    if (full.gain_db) value.gain_db = full.gain_db;
    if (full.mute) value.mute = true;
    if (full.solo) value.solo = true;
    if (full.compression) value.compression = full.compression;
    if (full.muted.length) value.muted = full.muted;
    if (full.reverb) value.reverb = full.reverb;
    if (full.delay) value.delay = full.delay;
    if (full.save) value.save = true;
    strips[name] = value;
  }
  const result = { schema: MIX_SCHEMA, strips };
  if (mix.reverb && Object.keys(mix.reverb).length) result.reverb = mix.reverb;
  if (mix.delay && Object.keys(mix.delay).length) result.delay = mix.delay;
  return JSON.stringify(result);
}
function withStrip(mix, name, strip) {
  const strips = { ...mix.strips };
  if (isNeutral(strip)) delete strips[name];
  else strips[name] = strip;
  return { ...mix, strips };
}
function isAudible(mix, name, names) {
  const soloing = names.some((other) => stripOf(mix, other).solo);
  const strip = stripOf(mix, name);
  return soloing ? strip.solo : !strip.mute;
}
function formatGain(gainDb) {
  if (gainDb <= MIN_GAIN_DB) return "-∞";
  return `${gainDb > 0 ? "+" : ""}${gainDb.toFixed(1)}`;
}
function normalizeRanges(ranges, duration = null) {
  const clean = ranges.filter((range) => Array.isArray(range) && range.length === 2 && Number.isFinite(range[0]) && Number.isFinite(range[1])).map((range) => [Math.max(0, Math.min(range[0], range[1])), Math.max(range[0], range[1])]).filter((range) => range[1] - range[0] > 1e-6).sort((a, b) => a[0] - b[0]);
  const merged = [];
  for (const range of clean) {
    const last = merged[merged.length - 1];
    if (last && range[0] <= last[1] + 1e-6) last[1] = Math.max(last[1], range[1]);
    else merged.push([...range]);
  }
  if (duration !== null && duration > 0) {
    return merged.map(([start, end]) => [Math.min(start, duration), Math.min(end, duration)]).filter(([start, end]) => end - start > 1e-6);
  }
  return merged;
}
function addRange(ranges, start, end) {
  return normalizeRanges([...ranges, [start, end]]);
}
function rangeAt(ranges, time) {
  return ranges.findIndex(([start, end]) => start <= time && time <= end);
}
function removeRange(ranges, index) {
  if (index < 0) return ranges;
  return ranges.filter((_range, position) => position !== index);
}
function withRange(mix, name, start, end) {
  const strip = stripOf(mix, name);
  return withStrip(mix, name, { ...strip, muted: addRange(strip.muted, start, end) });
}
function withoutRange(mix, name, time) {
  const strip = stripOf(mix, name);
  const index = rangeAt(strip.muted, time);
  if (index < 0) return mix;
  return withStrip(mix, name, { ...strip, muted: removeRange(strip.muted, index) });
}
function peaksOf(payload) {
  const items = payload?.plenio_stems;
  const last = items?.[items.length - 1];
  if (!last?.peaks) return {};
  const result = {};
  for (const [name, values] of Object.entries(last.peaks)) {
    if (Array.isArray(values) && values.length) result[name] = values.map((value) => Math.abs(Number(value) || 0));
  }
  return result;
}
function peaksFor(peaks, name, width = 200) {
  const values = peaks[name];
  if (!values?.length) return new Array(width).fill(0);
  if (values.length === width) return values;
  return Array.from({ length: width }, (_unused, index) => values[Math.floor(index * values.length / width)] ?? 0);
}
function stripNames(mix, view) {
  const stems = Array.isArray(view?.stems) && view.stems.length ? view.stems : defaultNames();
  const base = stems.filter((name) => name !== REST);
  const extras = Object.keys(mix?.strips ?? {}).filter((name) => name !== REST && !base.includes(name));
  return [...base, ...extras, REST];
}
const WIDGET = "plenio_stem_mixer";
const MIX_WIDGET = "mix";
const BAR_WIDTH = 200;
const PRESETS = ["room", "plate", "hall"];
function element(tag, className, text2) {
  const node = document.createElement(tag);
  if (className) node.className = className;
  if (text2 !== void 0) node.textContent = text2;
  return node;
}
function slider(min, max, step, value, label) {
  const input = element("input");
  input.type = "range";
  input.min = String(min);
  input.max = String(max);
  input.step = String(step);
  input.value = String(value);
  input.setAttribute("aria-label", label);
  return input;
}
function addStemMixer(node) {
  const root = element("div", "plenio-mix");
  const strips = element("div", "plenio-mix-strips");
  const buses = element("div", "plenio-mix-buses");
  const info = element("div", "plenio-mix-info");
  const owner = element("div", "plenio-mix-advanced");
  root.append(strips, buses, owner, info);
  let shown = {
    mix: { schema: MIX_SCHEMA, strips: {} },
    // the documented stems are there before the first run (owner's request, 2026-09-28); a separation
    // replaces them with what the model actually produced
    names: stripNames(null, null),
    peaks: {},
    seconds: 0
  };
  let advanced = false;
  const mixWidget = () => node.widgets?.find((widget22) => widget22.name === MIX_WIDGET);
  function write(mix, { draw: redraw = true } = {}) {
    const target = mixWidget();
    if (!target) return;
    const text2 = serializeMix(mix);
    target.value = text2;
    target.callback?.(text2);
    shown = { ...shown, mix };
    if (redraw) draw();
  }
  function update(name, patch, options = {}) {
    write(withStrip(shown.mix, name, { ...stripOf(shown.mix, name), ...patch }), options);
  }
  function setSend(name, bus, amount, options = {}) {
    const strip = stripOf(shown.mix, name);
    let mix = withStrip(shown.mix, name, { ...strip, [bus]: amount });
    if (amount > 0 && !(mix[bus] && Object.keys(mix[bus]).length)) {
      mix = bus === "reverb" ? { ...mix, reverb: { preset: "room" } } : { ...mix, delay: { time_ms: 375, feedback: 0.35, lowpass_hz: 4e3 } };
    }
    write(mix, options);
  }
  function setBusSetting(bus, key, value) {
    const current = { ...shown.mix[bus] ?? {} };
    write({ ...shown.mix, [bus]: { ...current, [key]: value } });
  }
  function draw() {
    strips.replaceChildren();
    const audibleNames = shown.names;
    for (const name of shown.names) {
      const strip = stripOf(shown.mix, name);
      const row = element("div", "plenio-mix-strip");
      row.dataset.strip = name;
      const title = element("span", "name", name === REST ? `${name} (missed)` : name);
      title.title = name === REST ? "What the separator missed: keeps a neutral mix exact" : "";
      const fader = slider(MIN_GAIN_DB, MAX_GAIN_DB, 0.5, strip.gain_db, `${name} gain`);
      const gainText = element("span", "gain", `${formatGain(strip.gain_db)} dB`);
      fader.addEventListener("input", () => {
        gainText.textContent = `${formatGain(Number(fader.value))} dB`;
        update(name, { gain_db: Number(fader.value) }, { draw: false });
      });
      fader.addEventListener("change", () => update(name, { gain_db: Number(fader.value) }));
      const mute = element("button", strip.mute ? "toggle active" : "toggle", "M");
      mute.setAttribute("aria-label", `${name} mute`);
      mute.addEventListener("click", (event) => {
        event.stopPropagation();
        update(name, { mute: !strip.mute });
      });
      const solo = element("button", strip.solo ? "toggle active" : "toggle", "S");
      solo.setAttribute("aria-label", `${name} solo`);
      solo.addEventListener("click", (event) => {
        event.stopPropagation();
        update(name, { solo: !strip.solo });
      });
      const comp = slider(0, 1, 0.05, strip.compression, `${name} compression`);
      comp.title = "Compression amount: one knob for the master compressor (threshold and ratio)";
      comp.addEventListener("input", () => update(name, { compression: Number(comp.value) }, { draw: false }));
      comp.addEventListener("change", () => update(name, { compression: Number(comp.value) }));
      const sends = BUSES.map((bus) => {
        const send = slider(0, 1, 0.05, strip[bus], `${name} ${bus} send`);
        send.title = `${bus} send: how much of this stem goes to the shared ${bus} bus`;
        send.addEventListener("input", () => setSend(name, bus, Number(send.value), { draw: false }));
        send.addEventListener("change", () => setSend(name, bus, Number(send.value)));
        return send;
      });
      const save = element("button", strip.save ? "toggle active" : "toggle", "save");
      save.setAttribute("aria-label", `${name} save as its own file`);
      save.setAttribute("aria-pressed", String(strip.save));
      save.title = 'Save this stem as its own 24-bit FLAC file on the next run - next to the song, in the folder "<name>-stems" (without an Export Release: output/plenio/stems); its gain, compression and muted ranges are applied, mute/solo and the buses are not';
      save.addEventListener("click", (event) => {
        event.stopPropagation();
        update(name, { save: !strip.save });
      });
      const audible = isAudible(shown.mix, name, audibleNames);
      row.classList.toggle("silent", !audible);
      const waveform = element("canvas", "plenio-mix-wave");
      waveform.width = BAR_WIDTH;
      waveform.height = 26;
      waveform.setAttribute("aria-label", `${name} waveform (drag to mute a time range)`);
      drawWave(waveform, strip, peaksFor(shown.peaks, name, BAR_WIDTH));
      waveform.addEventListener("pointerdown", (event) => startRange(event, waveform, name));
      row.append(
        title,
        fader,
        gainText,
        mute,
        solo,
        element("span", "label", "comp"),
        comp,
        element("span", "label", "verb"),
        sends[0],
        element("span", "label", "delay"),
        sends[1],
        save,
        waveform
      );
      strips.append(row);
    }
    drawBuses();
    info.textContent = shown.seconds ? `last run: ${shown.seconds.toFixed(1)} s - drag on a strip to mute a time range, click a range to remove it` : "no run yet: the strips show the documented stems (vocals, drums, bass, other and the residual rest); Separate Stems fills them";
    node.setDirtyCanvas?.(true, true);
  }
  function drawWave(canvas, strip, values) {
    const context = canvas.getContext("2d");
    if (!context) return;
    context.clearRect(0, 0, BAR_WIDTH, canvas.height);
    const middle = canvas.height / 2;
    context.strokeStyle = "rgba(180, 190, 205, 0.8)";
    context.beginPath();
    for (let index = 0; index < values.length; index++) {
      const height = Math.max(1, values[index] * (middle - 1));
      context.moveTo(index + 0.5, middle - height);
      context.lineTo(index + 0.5, middle + height);
    }
    context.stroke();
    context.fillStyle = "rgba(224, 104, 94, 0.35)";
    context.strokeStyle = "rgba(224, 104, 94, 0.9)";
    for (const [start, end] of strip.muted) {
      const from = Math.max(0, Math.min(BAR_WIDTH, start / Math.max(shown.seconds, 1e-6) * BAR_WIDTH));
      const to = Math.max(0, Math.min(BAR_WIDTH, end / Math.max(shown.seconds, 1e-6) * BAR_WIDTH));
      context.fillRect(from, 0, Math.max(1, to - from), canvas.height);
      context.strokeRect(from + 0.5, 0.5, Math.max(1, to - from) - 1, canvas.height - 1);
    }
  }
  function startRange(event, canvas, name) {
    event.preventDefault();
    event.stopPropagation();
    if (!shown.seconds) return;
    const box = canvas.getBoundingClientRect();
    const seconds = (x) => {
      const fraction = Math.max(0, Math.min(1, (x - box.left) / (box.width || BAR_WIDTH)));
      return fraction * shown.seconds;
    };
    const start = seconds(event.clientX);
    const strip = stripOf(shown.mix, name);
    if (strip.muted.some(([from, to]) => from <= start && start <= to)) {
      write(withoutRange(shown.mix, name, start));
      return;
    }
    let end = start;
    const move = (moveEvent) => {
      end = seconds(moveEvent.clientX);
    };
    const up = () => {
      window.removeEventListener("pointermove", move);
      window.removeEventListener("pointerup", up);
      write(withRange(shown.mix, name, Math.min(start, end), Math.max(start, end)));
    };
    window.addEventListener("pointermove", move);
    window.addEventListener("pointerup", up);
  }
  function drawBuses() {
    buses.replaceChildren();
    const reverb = { preset: "room", ...shown.mix.reverb ?? {} };
    const delay = { time_ms: 375, feedback: 0.35, ...shown.mix.delay ?? {} };
    const preset = element("select");
    preset.setAttribute("aria-label", "Reverb preset");
    preset.title = "The room the reverb bus adds; the amount per stem is its verb send";
    for (const name of PRESETS) preset.append(new Option(name, name));
    preset.value = String(reverb.preset ?? "room");
    preset.addEventListener("change", () => setBusSetting("reverb", "preset", preset.value));
    const time = element("input");
    time.type = "number";
    time.value = String(delay.time_ms ?? 375);
    time.setAttribute("aria-label", "Delay time in ms");
    time.title = "Delay time in ms: where the first echo of the delay bus sits";
    time.addEventListener("change", () => setBusSetting("delay", "time_ms", Number(time.value)));
    const feedback = slider(0, 0.8, 0.05, Number(delay.feedback ?? 0.35), "Delay feedback");
    feedback.title = "Delay feedback: how much of each echo returns into the delay line";
    feedback.addEventListener("input", () => setBusSetting("delay", "feedback", Number(feedback.value)));
    buses.append(
      element("span", "label", "reverb bus"),
      preset,
      element("span", "label", "delay bus"),
      time,
      element("span", "label", "ms, feedback"),
      feedback
    );
    buses.style.display = "flex";
  }
  const widget2 = node.addDOMWidget(WIDGET, WIDGET, root, {
    serialize: false,
    getValue: () => "",
    setValue: () => {
    },
    getMinHeight: () => 260,
    getMaxHeight: () => 620
  });
  widget2.serialize = false;
  const raw = node.widgets?.find((item) => item.name === MIX_WIDGET);
  const toggle = element("button", "toggle", "JSON");
  toggle.title = "Show or hide the raw mixer value";
  toggle.addEventListener("click", (event) => {
    event.stopPropagation();
    advanced = !advanced;
    toggle.classList.toggle("active", advanced);
    if (raw) {
      raw.plenioHidden = !advanced;
      if (advanced) delete raw.computeSize;
      else raw.computeSize = () => [0, -4];
    }
    node.setDirtyCanvas?.(true, true);
  });
  owner.append(element("span", "label", "Advanced"), toggle);
  if (raw) {
    raw.plenioHidden = true;
    raw.computeSize = () => [0, -4];
  }
  function reload() {
    const parsed = parseMix(mixWidget()?.value);
    shown = { ...shown, mix: parsed ?? { schema: MIX_SCHEMA, strips: {} } };
    if (!parsed) info.textContent = "the mixer value is not readable; it will be replaced on the next edit";
    draw();
  }
  reload();
  return {
    showExecuted(output) {
      const payload = output?.plenio_stems?.at(-1);
      const peaks = peaksOf(output);
      const names = stripNames(shown.mix, payload ?? null);
      shown = { ...shown, names, peaks, seconds: Number(payload?.seconds ?? shown.seconds) || 0 };
      reload();
    }
  };
}
const TIP_CLASS = "plenio-tip";
const GAP = 12;
const MARGIN = 8;
function besideNode(node, pointerY, tip, view) {
  let x = node.right + GAP;
  if (x + tip.width > view.width - MARGIN) x = node.left - GAP - tip.width;
  if (x < MARGIN) return null;
  const y = Math.max(MARGIN, Math.min(pointerY - 14, view.height - MARGIN - tip.height));
  return { x, y };
}
function isPlenioNode(node) {
  return !!node && (String(node.type ?? "").startsWith("Plenio") || String(node.title ?? "").startsWith("Plenio"));
}
const TITLE_HEIGHT = 30;
function nodeBox(canvas) {
  const node = canvas.node_over;
  const ds = canvas.ds;
  const element2 = canvas.canvas;
  if (!node || !ds || !element2) return null;
  const rect = element2.getBoundingClientRect();
  const height = node.flags?.collapsed ? 0 : node.size[1];
  return {
    left: rect.left + (node.pos[0] + ds.offset[0]) * ds.scale,
    top: rect.top + (node.pos[1] - TITLE_HEIGHT + ds.offset[1]) * ds.scale,
    right: rect.left + (node.pos[0] + node.size[0] + ds.offset[0]) * ds.scale,
    bottom: rect.top + (node.pos[1] + height + ds.offset[1]) * ds.scale
  };
}
function installTooltipPlacement(canvas) {
  const body = document.body;
  const off = () => body.classList.remove(TIP_CLASS);
  let pointerY = 0;
  let watched = null;
  const place = (tip) => {
    const current = canvas();
    if (tip.style.display === "none" || !tip.textContent?.trim() || !current || !isPlenioNode(current.node_over)) return off();
    const box = nodeBox(current);
    const size = tip.getBoundingClientRect();
    const spot = box && besideNode(box, pointerY, size, { width: window.innerWidth, height: window.innerHeight });
    if (!spot) return off();
    const parent = tip.offsetParent?.getBoundingClientRect() ?? { left: 0, top: 0 };
    body.style.setProperty("--plenio-tip-x", `${Math.round(spot.x - parent.left)}px`);
    body.style.setProperty("--plenio-tip-y", `${Math.round(spot.y - parent.top)}px`);
    body.classList.add(TIP_CLASS);
  };
  const watch = () => {
    const tip = document.querySelector(".node-tooltip");
    if (!tip) return;
    watched = tip;
    new MutationObserver(() => place(tip)).observe(tip, {
      attributes: true,
      attributeFilter: ["style"],
      childList: true,
      characterData: true,
      subtree: true
    });
  };
  window.addEventListener("mousemove", (event) => {
    pointerY = event.clientY;
    if (!watched?.isConnected) watch();
  });
}
const TOOLTIP_CSS = `
body.${TIP_CLASS} .node-tooltip { left: var(--plenio-tip-x) !important; top: var(--plenio-tip-y) !important;
  transform: none !important; }
`;
const CSS = `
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
.plenio-style-card { display: flex; gap: 14px; height: 100%; padding: 8px; box-sizing: border-box; overflow: hidden; border-radius: 10px;
  background: #0c0c0c; color: #fff; font: 13px/1.3 Inter, var(--font-family, sans-serif); }
.plenio-style-card .art { flex: none; height: 100%; aspect-ratio: 1; padding: 0; border: 0; border-radius: 6px; background: #2b2b2b no-repeat;
  color: #fff; font: 800 44px/1 Inter, sans-serif; cursor: pointer; }
.plenio-style-card .text { flex: 1; min-width: 0; display: flex; flex-direction: column; }
.plenio-style-card .top { display: flex; justify-content: space-between; gap: 10px; }
.plenio-style-card .kicker { color: #a9a9a9; font-size: 11px; }
.plenio-style-card .hear { flex: none; color: #fff; font: 700 12px/1.3 Inter, sans-serif; text-decoration: underline; text-underline-offset: 3px; white-space: nowrap; }
.plenio-style-card .hear:hover { text-decoration-thickness: 2px; }
.plenio-style-card .name { font-size: 21px; line-height: 1.08; font-weight: 800; letter-spacing: -0.03em; display: -webkit-box;
  -webkit-box-orient: vertical; -webkit-line-clamp: 2; line-clamp: 2; overflow: hidden; }
.plenio-style-card .facts { margin-top: 3px; color: #c4c4c4; font-size: 12px; white-space: nowrap; overflow: hidden; text-overflow: ellipsis; }
.plenio-style-card.none .facts { white-space: normal; }
.plenio-style-card .actions { display: flex; gap: 6px; margin-top: auto; }
.plenio-style-card .choose, .plenio-style-card .listen { padding: 5px 11px; border: 1px solid #fff; border-radius: 6px; background: #fff; color: #111;
  font: 700 12px/1.3 Inter, sans-serif; text-decoration: none; white-space: nowrap; cursor: pointer; }
.plenio-style-card .listen { background: transparent; color: #fff; border-color: #6a6a6a; }
.plenio-style-card .listen[hidden] { display: none; }
.plenio-style-card .choose:hover { background: #dcdcdc; }
.plenio-style-card .listen:hover { background: #2b2b2b; }
.plenio-style-card .listen.playing { background: linear-gradient(90deg, #ffc94d var(--played, 0%), #fff var(--played, 0%)); color: #111; border-color: #fff; }
.plenio-style-card.none { background: #ffc94d; color: #111; }
.plenio-style-card.none .art { background: #111; color: #ffc94d; }
.plenio-style-card.none .kicker, .plenio-style-card.none .facts { color: #3a2c00; }
.plenio-style-card.none .choose { background: #111; color: #fff; border-color: #111; }
.plenio-style-card.none .hear { color: #111; }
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
` + TOOLTIP_CSS;
function installStyles() {
  if (document.getElementById("plenio-styles")) return;
  const style = document.createElement("style");
  style.id = "plenio-styles";
  style.textContent = CSS;
  document.head.append(style);
}
function escapeHtml(text2) {
  return text2.replace(/&/g, "&amp;").replace(/</g, "&lt;").replace(/>/g, "&gt;").replace(/"/g, "&quot;").replace(/'/g, "&#39;");
}
function inline(text2) {
  return escapeHtml(text2).replace(/`([^`]+)`/g, "<code>$1</code>").replace(/\*\*([^*]+)\*\*/g, "<strong>$1</strong>").replace(/\[([^\]]+)\]\((https:\/\/[^\s()]+)\)/g, '<a href="$2" target="_blank" rel="noopener noreferrer">$1</a>');
}
function tableCells(line) {
  const cells = line.trim().replace(/^\|/, "").replace(/\|$/, "").split("|").map((cell) => cell.trim());
  return cells.every((cell) => /^:?-{3,}:?$/.test(cell)) ? null : cells;
}
function renderMarkdown(source) {
  const out = [];
  let list2 = false;
  let code = null;
  let table = null;
  const closeList = () => {
    if (list2) {
      out.push("</ul>");
      list2 = false;
    }
  };
  const closeTable = () => {
    if (table) {
      const [head, ...body] = table;
      const row = (cells, tag) => `<tr>${cells.map((cell) => `<${tag}>${inline(cell)}</${tag}>`).join("")}</tr>`;
      out.push(`<table><thead>${row(head, "th")}</thead><tbody>${body.map((cells) => row(cells, "td")).join("")}</tbody></table>`);
      table = null;
    }
  };
  for (const line of source.replace(/\r\n?/g, "\n").split("\n")) {
    if (code !== null) {
      if (line.startsWith("```")) {
        out.push(`<pre><code>${escapeHtml(code.join("\n"))}</code></pre>`);
        code = null;
      } else {
        code.push(line);
      }
      continue;
    }
    if (line.trim().startsWith("|")) {
      closeList();
      const cells = tableCells(line);
      if (cells) (table ??= []).push(cells);
      continue;
    }
    closeTable();
    if (line.startsWith("```")) {
      closeList();
      code = [];
      continue;
    }
    const heading = /^(#{1,4})\s+(.*)$/.exec(line);
    if (heading) {
      closeList();
      const level = Math.min(heading[1].length + 2, 6);
      out.push(`<h${level}>${inline(heading[2])}</h${level}>`);
      continue;
    }
    const item = /^\s*[-*]\s+(.*)$/.exec(line);
    if (item) {
      if (!list2) {
        out.push("<ul>");
        list2 = true;
      }
      out.push(`<li>${inline(item[1])}</li>`);
      continue;
    }
    closeList();
    if (line.trim()) out.push(`<p>${inline(line)}</p>`);
  }
  closeList();
  closeTable();
  if (code !== null) out.push(`<pre><code>${escapeHtml(code.join("\n"))}</code></pre>`);
  return out.join("");
}
const SUMMARY_KEY = "plenio_summary";
const WIDGET_NAME = "plenio_summary";
const SUMMARY_MIN_HEIGHT = 84;
const LINE_HEIGHT = 18;
const CHARS_PER_LINE = 55;
const PADDING = 16;
const DOM_WIDGET_MARGIN = 10;
function estimatedHeight(markdown) {
  const lines = markdown.split("\n").filter((line) => line.trim()).reduce((sum, line) => sum + Math.max(1, Math.ceil(line.length / CHARS_PER_LINE)), 0);
  return PADDING + lines * LINE_HEIGHT;
}
function summaryElement(node, text2) {
  const existing = node.widgets?.find((widget22) => widget22.name === WIDGET_NAME);
  if (existing?.element) return existing.element;
  const element2 = document.createElement("div");
  element2.className = "plenio-summary";
  let margin = DOM_WIDGET_MARGIN;
  const widget2 = node.addDOMWidget(WIDGET_NAME, "plenio_summary", element2, {
    serialize: false,
    getValue: () => "",
    setValue: () => {
    },
    getMinHeight: () => SUMMARY_MIN_HEIGHT,
    // as tall as its text: a short summary leaves the rest of the node to the other widgets. The margins
    // count too - without them the element stayed 20 px short of its text and hid the last line
    getMaxHeight: () => Math.max(SUMMARY_MIN_HEIGHT, (element2.scrollHeight ? element2.scrollHeight + 2 : estimatedHeight(text2.markdown)) + 2 * margin)
  });
  margin = widget2.margin ?? DOM_WIDGET_MARGIN;
  widget2.serialize = false;
  return element2;
}
function fitNode(node) {
  const needed = node.computeSize?.();
  if (needed && node.size && node.size[1] < needed[1]) node.setSize?.([node.size[0], needed[1]]);
}
const texts = /* @__PURE__ */ new WeakMap();
function show(node, item) {
  if (!item.markdown) return;
  const text2 = texts.get(node) ?? { markdown: "" };
  text2.markdown = item.markdown;
  texts.set(node, text2);
  const element2 = summaryElement(node, text2);
  element2.dataset.status = item.status ?? "";
  element2.innerHTML = renderMarkdown(item.markdown);
  fitNode(node);
  node.setDirtyCanvas?.(true, true);
}
function setSummaryLine(node, prefix, line, status) {
  const saved = node.properties?.[SUMMARY_KEY];
  const lines = (saved?.markdown ?? "").split("\n");
  const index = lines.findIndex((text2) => text2.startsWith(prefix));
  if (index >= 0) lines[index] = line;
  else lines.push(line);
  const item = { markdown: lines.join("\n").trim(), status: status ?? saved?.status ?? "" };
  node.properties = node.properties ?? {};
  node.properties[SUMMARY_KEY] = item;
  show(node, item);
}
function addSummaryDisplay(nodeType) {
  nodeType.prototype.onExecuted = chain(nodeType.prototype.onExecuted, function(output) {
    const items = output?.[SUMMARY_KEY];
    const item = items?.[items.length - 1];
    if (!item?.markdown) return;
    this.properties = this.properties ?? {};
    this.properties[SUMMARY_KEY] = { markdown: item.markdown, status: item.status ?? "" };
    show(this, item);
  });
  nodeType.prototype.onConfigure = chain(nodeType.prototype.onConfigure, function() {
    const saved = this.properties?.[SUMMARY_KEY];
    if (saved?.markdown) show(this, saved);
  });
}
const EXTENSION_NAME = "Plenio.Core";
const comfyApi = api;
setFetcher(comfyApi);
const comfyApp = app;
const continueHost = { app: comfyApp, fetcher: comfyApi };
const playerHost = { app: comfyApp, fetcher: comfyApi };
const graph = () => comfyApp.graph;
async function modelBlocksUpToDate() {
  const toast2 = (message) => comfyApp.extensionManager?.toast?.add({ ...message, life: 2e4 });
  try {
    const current = comfyApp.graph?.serialize?.();
    if (!current) return;
    const answer = await upgradeBlocks(comfyApi, current, true);
    const active = comfyApp.extensionManager?.workflow?.activeWorkflow ?? null;
    if (answer.workflow && comfyApp.loadGraphData) await comfyApp.loadGraphData(answer.workflow, false, true, active);
    for (const message of modelBlocksMessages(answer)) toast2(message);
  } catch (error) {
    const detail = error instanceof PlenioApiError && error.hint ? `${error.message} ${error.hint}` : String(error);
    toast2({ severity: "error", summary: "Model blocks not brought up to date", detail });
  }
}
const modelLabels = new ModelChoiceLabels(comfyApi);
let labelsTimer;
function refreshLabelsSoon() {
  window.clearTimeout(labelsTimer);
  labelsTimer = window.setTimeout(() => void readModelFacts(), 1500);
}
async function readModelFacts() {
  await modelLabels.refresh();
  labelModelChoices();
  holdCover(graph());
}
function labelModelChoices() {
  for (const node of graph()?.nodes ?? []) {
    if (node.type === MODEL_CHOICE) modelLabels.label(node);
    for (const inner of node.subgraph?.nodes ?? []) if (inner.type === MODEL_CHOICE) modelLabels.label(inner);
    if (node.subgraph) modelLabels.labelBlock(node);
  }
  comfyApp.graph?.setDirtyCanvas?.(true, true);
}
function workflowLacksFiles() {
  const run = (graph()?.nodes ?? []).filter((n) => n.mode !== 4 && n.mode !== 2);
  return blocksLackFiles(run, (component) => modelLabels.info(component)) === true;
}
let setupTab = null;
const APPROVE_SETTING = "Plenio.Sheet.ApproveContinues";
function approvedWhileWaiting() {
  const setting = comfyApp.extensionManager?.setting?.get(APPROVE_SETTING);
  setApproveContinues(setting !== false);
  if (!continuesAfterApproval("waiting", true, setting)) return;
  void comfyApp.queuePrompt?.(0, 1)?.catch((error) => console.error("Plenio: the run could not go on", error));
  comfyApp.extensionManager?.toast?.add({ severity: "info", summary: "Approved", detail: "The run goes on.", life: 5e3 });
}
async function applyPresetChoice(preset) {
  if (preset === NONE) return;
  const graphNow = comfyApp.graph;
  const template = graphNow?.extra?.plenio_api?.id;
  const toast2 = comfyApp.extensionManager?.toast;
  if (!graphNow || !template) {
    toast2?.add({ severity: "info", summary: "Performance Preset", detail: "This workflow is not a Plenio template: the preset sets nothing here.", life: 8e3 });
    return;
  }
  try {
    const changes = (await changesFor(comfyApi, template))[preset] ?? [];
    const changed = applyChanges(graphNow, changes, (name, on) => {
      if (name !== "cover") return;
      const cover = graphNow;
      if (on && coverLocked(cover)) return false;
      setCover(cover, on);
    });
    holdCover(graphNow);
    comfyApp.graph?.setDirtyCanvas?.(true, true);
    const workflow = comfyApp.extensionManager?.workflow?.activeWorkflow;
    workflow?.changeTracker?.checkState?.();
    toast2?.add({ severity: "success", summary: "Performance Preset", detail: changed.length ? `Set: ${changed.join(", ")} (Ctrl+Z takes it back)` : "Everything was set already.", life: 6e3 });
  } catch (error) {
    console.error("Plenio: the preset could not be applied", error);
  }
}
let lastRunError = null;
function nodeById(id) {
  if (id === null || id === void 0) return null;
  const text2 = String(id);
  return graph()?.getNodeById?.(text2.includes(":") ? text2 : Number(text2)) ?? null;
}
async function askOwnValue(field, current) {
  const message = `Your own ${field.replace("_", " ")} - any text; the list holds the style templates' values.`;
  const dialog = comfyApp.extensionManager?.dialog;
  if (dialog?.prompt) return dialog.prompt({ title: "Plenio · your own value", message, defaultValue: current });
  return window.prompt(message, current);
}
const reviewQueue = new ReviewQueue(
  (notice) => comfyApp.extensionManager?.toast?.add({ severity: "warn", summary: notice.summary, detail: notice.detail, life: 2e4 })
);
const statusHost = {
  scale: () => comfyApp.canvas?.ds?.scale ?? 1,
  toast: (summary, detail) => comfyApp.extensionManager?.toast?.add({ severity: "info", summary, detail, life: 12e3 })
};
const stale = () => codeIsStale(import.meta.url, loadFresh);
const sheetHost = {
  fetcher: comfyApi,
  async draw(abc, title, paper, size) {
    const { notationPdf, renderLines } = await importOrReload(
      () => import("./notationExport-BLlbxj8C.mjs").then((n) => n.c),
      stale,
      "The sheet music is drawn and saved then."
    );
    const drawing = renderLines(abc, title, paper, size);
    try {
      if (!drawing.lines.length) throw new Error("the score has no music to draw");
      return await notationPdf(drawing.lines, paper, title);
    } finally {
      drawing.dispose();
    }
  }
};
function exportNodeOf(nodeId, file) {
  const node = nodeById(nodeId);
  const summary = node?.properties?.plenio_summary;
  return node?.type === "PlenioExportRelease" && summary?.markdown?.includes(`- sheet music: ${file}`) ? node : null;
}
function sheetOutcome(outcome, nodeId) {
  const prefix = `- sheet music: ${outcome.job.file}`;
  const node = exportNodeOf(nodeId, outcome.job.file);
  if ("saved" in outcome) {
    if (node) setSummaryLine(node, prefix, `${prefix} - saved (${Math.max(1, Math.round(outcome.saved.bytes / 1024))} KB)`);
    comfyApp.extensionManager?.toast?.add({ severity: "success", summary: "Sheet music saved", detail: outcome.saved.file, life: 6e3 });
    return;
  }
  const { error } = outcome;
  const message = error instanceof PlenioApiError && error.hint ? `${error.message} ${error.hint}` : String(error instanceof Error ? error.message : error);
  if (outcome.quiet) {
    console.info(`Plenio: ${outcome.job.file} was saved by another page`);
    return;
  }
  if (node) setSummaryLine(node, prefix, `${prefix} - not saved: ${message}`, "warning");
  comfyApp.extensionManager?.toast?.add({ severity: "error", summary: "Sheet music not saved", detail: `${outcome.job.file}: ${message}`, life: 15e3 });
}
const jobNodes = /* @__PURE__ */ new Map();
const sheetJobs = new SheetMusicJobs(sheetHost, (outcome) => {
  sheetOutcome(outcome, jobNodes.get(outcome.job.token));
  jobNodes.delete(outcome.job.token);
});
useStyles(comfyApi);
app.registerExtension({
  name: EXTENSION_NAME,
  // ComfyUI's About page (Settings › About): the credit ACE Music v1 Flash's licence asks for - its ABC composer writes
  // a YuE2 song's score by default, its templates make songs (2.5)
  aboutPageBadges: [{ label: "Plenio · music generation powered by ACE Music", url: "https://acemusic.ai", icon: "pi pi-external-link" }],
  getCustomWidgets: () => ({ [SHEET_STATE_TYPE]: sheetStateWidget, [FINISH_SWITCH_TYPE]: finishSwitchWidget, [STYLE_CARD_TYPE]: styleCardWidget }),
  // a song's release record opens its workflow again, its documents kept (continueSong.ts)
  commands: [
    {
      id: CONTINUE_COMMAND,
      label: "Continue a Plenio song…",
      icon: "pi pi-history",
      function: () => openContinueSong(continueHost).catch((error) => {
        console.error("Plenio: the Continue a song dialog could not open", error);
        comfyApp.extensionManager?.toast?.add({
          severity: "error",
          summary: "Continue a song",
          detail: String(error instanceof Error ? error.message : error),
          life: 15e3
        });
      })
    },
    { id: PLAYER_COMMAND, label: "Plenio Player", icon: "pi pi-play-circle", function: () => openPlayer(playerHost) },
    { id: SETUP_COMMAND, label: "Plenio Setup", icon: "pi pi-box", function: () => setupTab?.open() },
    {
      id: MODEL_BLOCKS_COMMAND,
      label: "Bring the model blocks up to date",
      icon: "pi pi-sync",
      function: () => void modelBlocksUpToDate()
    }
  ],
  settings: [
    {
      id: APPROVE_SETTING,
      name: "Approve goes on with the run",
      type: "boolean",
      defaultValue: true,
      category: ["Plenio", "Song Sheet", "Approve"],
      tooltip: "On: Approve on a Song Sheet the run stopped at queues the continuing run. Off: approve, then press Run (as before 2.0)."
    }
  ],
  menuCommands: [
    { path: ["File"], commands: [CONTINUE_COMMAND, MODEL_BLOCKS_COMMAND] },
    { path: ["Plenio"], commands: [SETUP_COMMAND, PLAYER_COMMAND, CONTINUE_COMMAND, MODEL_BLOCKS_COMMAND] }
  ],
  // the Plenio Player, one click away beside Run (player.ts): started as a program of its own when none runs
  actionBarButtons: [
    {
      icon: "pi pi-play-circle",
      label: "Plenio Player",
      tooltip: "Open the Plenio Player: your songs with live lyrics, sheet music and visuals (starts it if needed)",
      onClick: () => void openPlayer(playerHost)
    }
  ],
  // a workflow saved before its blocks followed the brief's creativity: they are brought up to date before
  // the frontend configures it (blocks.ts); loading goes on as it was when that fails
  async beforeConfigureGraph(graphData) {
    const raised = raiseLlmLimits(graphData);
    if (raised.length) console.info(`Plenio: longer LLM answers (${MAX_TOKENS} tokens) in ${raised.join(", ")}`);
    const models = oldModelBlocksMessage(graphData);
    if (models) comfyApp.extensionManager?.toast?.add({ ...models, life: 2e4 });
    try {
      const answer = await bringBlocksUpToDate(graphData, comfyApi);
      for (const message of blocksMessages(answer)) comfyApp.extensionManager?.toast?.add({ ...message, life: 2e4 });
    } catch (error) {
      console.error("Plenio: the blocks of this workflow could not be brought up to date", error);
      const detail = error instanceof PlenioApiError && error.hint ? `${error.message} ${error.hint}` : String(error instanceof Error ? error.message : error);
      comfyApp.extensionManager?.toast?.add({
        severity: "warn",
        summary: "Plenio blocks not brought up to date - the brief's creativity may not reach their sampling",
        detail,
        life: 2e4
      });
    }
  },
  // the sheets' review stops depend on the linked brief's mode: known once the links are in place
  afterConfigureGraph: () => {
    labelModelChoices();
    refreshRunStatus();
    holdCover(graph());
  },
  async beforeRegisterNodeDef(nodeType, nodeData) {
    if (!nodeData.name.startsWith("Plenio")) return;
    if (BRIEF_NODES.has(nodeData.name)) await installBriefLists(nodeType, nodeData, comfyApi, askOwnValue);
    addSummaryDisplay(nodeType);
    installRunStatus(nodeType, statusHost);
    const combos = dynamicComboNames(nodeData.input);
    if (combos.size || nodeData.name in MODE_BEFORE_0_2_2) {
      const configure = nodeType.prototype.configure;
      nodeType.prototype.configure = function(info) {
        const current = migrateWidgetValues(nodeData, info);
        const saved = savedWidgetValues(current);
        const result = configure?.call(this, current);
        restoreWidgetValues(this, saved, combos);
        renameWidgetValues(nodeData.name, this.widgets);
        return result;
      };
    }
    if (nodeData.name === "PlenioTranscribeLyrics") {
      nodeType.prototype.onExecuted = chain(nodeType.prototype.onExecuted, function(output) {
        for (const note of output?.plenio_asr ?? []) setAsrNote(note);
      });
    }
    if (nodeData.name === PRESET_NODE) {
      const created = nodeType.prototype.onNodeCreated;
      nodeType.prototype.onNodeCreated = function() {
        created?.call(this);
        const widget2 = this.widgets?.find((w) => w.name === "preset");
        if (!widget2) return;
        const own = widget2.callback;
        widget2.callback = (value) => {
          own?.(value);
          void applyPresetChoice(String(value));
        };
      };
      const proto = nodeType.prototype;
      const ownTitle = proto.getTitle;
      proto.getTitle = function() {
        const base = ownTitle?.call(this) ?? this.title ?? "";
        const preset = String(this.widgets?.find((w) => w.name === "preset")?.value ?? NONE);
        const graphNow = comfyApp.graph;
        const template = graphNow?.extra?.plenio_api?.id;
        let modified = false;
        if (template && graphNow && preset !== NONE) {
          const changes = changesKnown(template);
          if (changes === void 0) void changesFor(comfyApi, template).catch(() => void 0);
          else modified = presetModified(graphNow, changes[preset] ?? []);
        }
        return presetTitle(base, preset, modified);
      };
    }
    if (nodeData.name === "PlenioEQ") {
      const curves = /* @__PURE__ */ new WeakMap();
      const created = nodeType.prototype.onNodeCreated;
      nodeType.prototype.onNodeCreated = function() {
        created?.call(this);
        curves.set(this, addEqCurve(this, comfyApi));
      };
      nodeType.prototype.onExecuted = chain(nodeType.prototype.onExecuted, function(output) {
        curves.get(this)?.showExecuted(output);
      });
    }
    if (nodeData.name === MODEL_CHOICE) {
      const created = nodeType.prototype.onNodeCreated;
      nodeType.prototype.onNodeCreated = function() {
        created?.call(this);
        modelLabels.label(this);
        const component = this.widgets?.find((w) => w.name === "component");
        if (component) {
          component.callback = chain(component.callback, () => window.setTimeout(() => modelLabels.label(this), 0));
        }
      };
      nodeType.prototype.onExecuted = chain(nodeType.prototype.onExecuted, function() {
        refreshLabelsSoon();
      });
    }
    if (nodeData.name === "PlenioExportRelease") {
      installPlayerButton(nodeType, playerHost);
    }
    if (nodeData.name === SEED_NODE) {
      installSeedNode(nodeType);
    }
    if (BRIEF_NODES.has(nodeData.name)) {
      installBriefTemplatePanel(nodeType, comfyApi);
      const created = nodeType.prototype.onNodeCreated;
      nodeType.prototype.onNodeCreated = function() {
        created?.call(this);
        reviewQueue.watch(this);
        installSeedsFollowMode(
          this,
          (summary, detail) => comfyApp.extensionManager?.toast?.add({ severity: "info", summary, detail, life: 1e4 })
        );
      };
    }
    if (nodeData.name === "PlenioStemMixer") {
      const mixers = /* @__PURE__ */ new WeakMap();
      const created = nodeType.prototype.onNodeCreated;
      nodeType.prototype.onNodeCreated = function() {
        created?.call(this);
        mixers.set(this, addStemMixer(this));
      };
      nodeType.prototype.onExecuted = chain(nodeType.prototype.onExecuted, function(output) {
        mixers.get(this)?.showExecuted(output);
      });
    }
    if (nodeData.name === "PlenioSongSheet") {
      nodeType.prototype.onExecuted = chain(nodeType.prototype.onExecuted, function(output) {
        const items = output?.plenio_sheet;
        const payload = items?.[items.length - 1];
        if (payload) setPayload(String(this.id), payload);
      });
    }
  },
  // R: the lists are read again - and the facts behind the labels (ComfyUI then copies the inner fields' options,
  // labels included, to the blocks' promoted fields)
  async refreshComboInNodes() {
    await readModelFacts();
  },
  setup() {
    installStyles();
    onApprovedWhileWaiting(approvedWhileWaiting);
    setApproveContinues(comfyApp.extensionManager?.setting?.get(APPROVE_SETTING) !== false);
    useCoverModel({
      lacks: (nodes) => blocksLackFiles(nodes, (component) => modelLabels.info(component)),
      refresh: readModelFacts,
      open: () => setupTab?.open("flux2-klein")
    });
    void readModelFacts();
    comfyApi.addEventListener(DOWNLOAD_EVENT, (event) => {
      if (event.detail?.state === "installed") refreshLabelsSoon();
    });
    setupTab = installSetupTab({
      app: comfyApp,
      fetcher: comfyApi,
      openPlayer: (record) => void openPlayer(playerHost, record ?? null),
      openContinue: () => void openContinueSong(continueHost).catch(
        (error) => console.error("Plenio: the Continue a song dialog could not open", error)
      ),
      problemContext: () => ({
        workflow: comfyApp.graph?.serialize?.() ?? null,
        error: lastRunError
      }),
      lacksFiles: workflowLacksFiles
    });
    comfyApi.addEventListener(MISSING_EVENT, (event) => {
      const detail = event.detail ?? {};
      comfyApp.extensionManager?.toast?.add({ severity: "warn", ...missingNotice(detail), life: 3e4 });
      if (detail.variant) setupTab?.open(detail.component ?? null);
    });
    installTooltipPlacement(() => comfyApp.canvas);
    installRecordDrop(continueHost);
    installContinueFromPlayer(continueHost);
    comfyApi.addEventListener("plenio.sheet", (event) => {
      const payload = event.detail;
      if (!payload?.node_id) return;
      setPayload(String(payload.node_id), payload);
      const node = nodeById(payload.node_id);
      if (node) setRunState(node, sheetState(payload));
    });
    comfyApi.addEventListener("status", (event) => {
      reviewQueue.status(event.detail?.exec_info?.queue_remaining);
    });
    comfyApi.addEventListener("execution_start", () => {
      clearRunStates(graph()?.nodes ?? []);
    });
    comfyApi.addEventListener("execution_error", (event) => {
      lastRunError = event.detail ?? null;
      const node = nodeById(event.detail?.node_id);
      if (node && String(node.type).startsWith("Plenio")) setRunState(node, "error");
    });
    comfyApi.addEventListener("executed", (event) => {
      const detail = event.detail;
      const jobs = sheetMusicJobs(detail?.output);
      const nodeId = detail?.display_node ?? detail?.node;
      for (const job of jobs) jobNodes.set(job.token, nodeId);
      sheetJobs.take(jobs);
    });
    const recover = () => void sheetJobs.recover();
    let warned = false;
    comfyApi.addEventListener("reconnected", () => {
      void stale().then((old) => {
        if (!old) recover();
        else if (!warned) {
          warned = true;
          comfyApp.extensionManager?.toast?.add({ severity: "warn", summary: "Plenio was updated", detail: RELOAD_HINT });
        }
      });
    });
    document.addEventListener("visibilitychange", () => {
      if (document.visibilityState === "visible") recover();
    });
    window.setTimeout(recover, 3e3);
  }
});
export {
  noteRect as $,
  startVoice as A,
  frequency as B,
  hitTest as C,
  unitAt as D,
  EXTRAS as E,
  selectionFor as F,
  startResize as G,
  HOME_TEMPLATES as H,
  startMove as I,
  pitchAt as J,
  startChord as K,
  startDraw as L,
  MOVE_THRESHOLD_PX as M,
  dragTo as N,
  dragOp as O,
  PlenioApiError as P,
  snapFloor as Q,
  keyOp as R,
  STEP_TITLES as S,
  TIME_TOLERANCE as T,
  scrollTopFor as U,
  xOf as V,
  KEYS_WIDTH as W,
  ROW_MIN as X,
  ROW_MAX as Y,
  yOf as Z,
  isBlackKey as _,
  accessSteps as a,
  normalize as a$,
  pitchLabel as a0,
  HEADER as a1,
  LANE as a2,
  SOURCE_LANE as a3,
  LYRICS_LANE as a4,
  TOP as a5,
  offLabel as a6,
  chordWidth as a7,
  fitLyricGesture as a8,
  lineKey as a9,
  recordOf as aA,
  isNotationSize as aB,
  defaultRecord as aC,
  parseSpans as aD,
  loadPrefs as aE,
  beginDrag as aF,
  rollHeightAfter as aG,
  shareValue as aH,
  sideWidthAfter as aI,
  exportMidi as aJ,
  exportMusicXml as aK,
  importMusicXml as aL,
  sameSpans as aM,
  clipOfLines as aN,
  partAt as aO,
  editRange as aP,
  overlap as aQ,
  laneLines as aR,
  placedLines as aS,
  settle as aT,
  withBlockSpans as aU,
  parseLineKey as aV,
  remapSpans as aW,
  followSpans as aX,
  unlockedIds as aY,
  guardOperation as aZ,
  savePrefs as a_,
  newLineAt as aa,
  geometry as ab,
  draggedIds as ac,
  ghosts as ad,
  bandRect as ae,
  notesInRect as af,
  chordsInBand as ag,
  bandInLane as ah,
  offHint as ai,
  lineOff as aj,
  gridLines as ak,
  scrollTopToShow as al,
  playClock as am,
  schedule as an,
  sourceSegments as ao,
  scoreTime as ap,
  sounding as aq,
  playLength as ar,
  countInClicks as as,
  clampSpeed as at,
  toScore as au,
  toReal as av,
  INSTRUMENT_IDS as aw,
  INSTRUMENTS as ax,
  isInstrument as ay,
  soundsOf as az,
  planRows as b,
  fitRange as b0,
  linesOff as b1,
  shareAfter as b2,
  ROLL_MAX as b3,
  ROLL_MIN as b4,
  SIDE_MAX as b5,
  SIDE_MIN as b6,
  NOTATION_MAX as b7,
  NOTATION_MIN as b8,
  startSession as b9,
  shortName as bA,
  factsOf as bB,
  coverStyle as bC,
  hasDemo as bD,
  wall as bE,
  EXTENSION_NAME as bF,
  getOwnTags as ba,
  loadGeometry as bb,
  getAsrNote$1 as bc,
  resolveSheet as bd,
  upstreamOf as be,
  withApproval as bf,
  clampDialog as bg,
  saveGeometry as bh,
  sectionTimes as bi,
  nextState as bj,
  serializeState as bk,
  countedNotes as bl,
  DIALOG_MARGIN as bm,
  ARRANGEMENT_EXPERIMENTAL as bn,
  arrangementLabel as bo,
  harmonyLabel as bp,
  saveOwnTags as bq,
  watchSample as br,
  FAILED_HINT as bs,
  hearUrl as bt,
  toggleSample as bu,
  SAMPLE_HINT as bv,
  sampleState as bw,
  samplePlayed as bx,
  stopSample as by,
  STYLE_COUNT as bz,
  planTotals as c,
  extraView as d,
  extrasShown as e,
  formatBytes as f,
  STEPS as g,
  homeModels as h,
  isFlac as i,
  HOME_LINKS as j,
  analyzeLyrics as k,
  listRecords as l,
  selectedNoteIds as m,
  selectedChordIds as n,
  notesOf as o,
  projectOfFlac as p,
  analyzeScore as q,
  rowView as r,
  startStep as s,
  testView as t,
  unitDenominator as u,
  viewUrl as v,
  wantedTemplates as w,
  transformScore as x,
  importMidi as y,
  defaultSounds as z
};
