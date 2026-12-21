const TRACK_COLORS = {
  Vocal: "#4c9aff",
  Ins: "#f0a35e",
  chords: "#9ecbff",
  guide: "#9aa4b2"
};
const SHIFTABLE = {
  Vocal: { track: "vocal", name: "Vocal" },
  Ins: { track: "ins", name: "Instrument" }
};
function shiftBlock(view, track, semitones) {
  const notes = view?.model?.tracks[track] ?? [];
  const name = track === "vocal" ? "Vocal" : "Instrument";
  if (!notes.length) return `The ${name} track has no notes`;
  if (notes.some((n) => n.pitch + semitones < 0 || n.pitch + semitones > 127)) return `A ${name} note would leave the MIDI range`;
  return null;
}
function trackRows(view, guideCount = 0) {
  const tracks = view?.model?.tracks;
  return [
    {
      voice: "Vocal",
      name: "Vocal",
      destination: "V: Vocal",
      notes: tracks?.vocal.length ?? 0,
      color: TRACK_COLORS.Vocal,
      sent: true
    },
    {
      voice: "Ins",
      name: "Instrument",
      destination: "V: Ins",
      notes: tracks?.ins.length ?? 0,
      color: TRACK_COLORS.Ins,
      sent: true
    },
    {
      voice: "chords",
      name: "Chords",
      destination: "chord symbols",
      notes: tracks?.chords.length ?? 0,
      color: TRACK_COLORS.chords,
      sent: true
    },
    {
      voice: "guide",
      name: "Guide",
      destination: "not sent to YuE2",
      notes: guideCount,
      color: TRACK_COLORS.guide,
      sent: false
    }
  ];
}
function notesLabel(count) {
  return count === 1 ? "1 note" : `${count} notes`;
}
function guideNotes(guide, model) {
  if (!guide?.length || !model) return [];
  const perQuarter = model.grid.units_per_quarter;
  const seconds = 60 / model.tempo;
  if (!perQuarter || !model.tempo) return [];
  return guide.map(([onset, duration, pitch], index) => ({
    id: `guide:${onset}:${index}`,
    segments: [],
    midi: pitch,
    start_s: onset / perQuarter * seconds,
    duration_s: duration / perQuarter * seconds
  }));
}
function parseGuide(value) {
  const raw = typeof value === "string" && value.trim() ? safeJson(value) : value;
  if (!Array.isArray(raw)) return [];
  const notes = [];
  for (const item of raw) {
    if (!Array.isArray(item) || item.length !== 3 || !item.every((part) => typeof part === "number" && Number.isInteger(part)) || item[0] < 0 || item[1] < 1 || item[2] < 0 || item[2] > 127) {
      continue;
    }
    notes.push([item[0], item[1], item[2]]);
  }
  return notes.sort((a, b) => a[0] - b[0] || a[2] - b[2]);
}
function safeJson(text) {
  try {
    return JSON.parse(text);
  } catch {
    return null;
  }
}
function serializeGuide(guide) {
  return guide.map(([onset, duration, pitch]) => [onset, duration, pitch]);
}
function remapGuide(guide, timeMap) {
  const result = [];
  for (const [onset, duration, pitch] of guide) {
    const end = onset + duration;
    const parts = timeMap.map(([oldStart, oldEnd, newStart]) => {
      const from = Math.max(onset, oldStart);
      const to = Math.min(end, oldEnd);
      return to > from ? { start: newStart + from - oldStart, end: newStart + to - oldStart, from, to } : null;
    }).filter((part) => part !== null).sort((a, b) => a.start - b.start);
    const merged = [];
    for (const part of parts) {
      const last = merged[merged.length - 1];
      if (last && last.end === part.start && last.to === part.from) merged[merged.length - 1] = { ...last, end: part.end, to: part.to };
      else merged.push(part);
    }
    for (const part of merged) result.push([part.start, part.end - part.start, pitch]);
  }
  return result.sort((a, b) => a[0] - b[0] || a[2] - b[2]);
}
function sameGuide(a, b) {
  return a.length === b.length && a.every((note, index) => note.every((part, i) => part === b[index][i]));
}
export {
  SHIFTABLE,
  TRACK_COLORS,
  guideNotes,
  notesLabel,
  parseGuide,
  remapGuide,
  sameGuide,
  serializeGuide,
  shiftBlock,
  trackRows
};
