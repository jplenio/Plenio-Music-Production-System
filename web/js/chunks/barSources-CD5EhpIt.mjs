function parseBarSources(value) {
  if (typeof value !== "object" || value === null) return null;
  const { timeline, score, bars } = value;
  if (typeof timeline !== "string" || typeof score !== "string" || !Array.isArray(bars) || !bars.length) return null;
  if (!bars.every((bar) => bar === null || Number.isInteger(bar) && bar >= 0)) return null;
  return { timeline, score, bars };
}
function validBars(state, timeline, score, count) {
  return state && timeline && state.timeline === timeline && state.score === score && state.bars.length === count ? state.bars : null;
}
function measureAt(model, unit) {
  let index = -1;
  for (let i = 0; i < model.measures.length; i++) {
    if (model.measures[i].onset > unit) break;
    index = i;
  }
  return index;
}
function remapBars(bars, from, to, timeMap) {
  return to.measures.map((measure) => {
    for (const [oldStart, oldEnd, newStart] of timeMap) {
      const offset = measure.onset - newStart;
      if (offset < 0 || offset >= oldEnd - oldStart) continue;
      const old = measureAt(from, oldStart + offset);
      return old >= 0 ? bars[old] ?? null : null;
    }
    return null;
  });
}
function keepBars(bars, count) {
  return Array.from({ length: count }, (_, i) => bars[i] ?? null);
}
const whole = (print) => print.join("|");
function commonBars(a, b) {
  const width = b.length + 1;
  const table = new Uint16Array((a.length + 1) * width);
  for (let i2 = a.length - 1; i2 >= 0; i2--) {
    for (let j2 = b.length - 1; j2 >= 0; j2--) {
      table[i2 * width + j2] = a[i2] === b[j2] ? table[(i2 + 1) * width + j2 + 1] + 1 : Math.max(table[(i2 + 1) * width + j2], table[i2 * width + j2 + 1]);
    }
  }
  const pairs = [];
  let i = 0;
  let j = 0;
  while (i < a.length && j < b.length) {
    if (a[i] === b[j]) pairs.push([i++, j++]);
    else if (table[(i + 1) * width + j] >= table[i * width + j + 1]) i++;
    else j++;
  }
  return pairs;
}
function followContent(bars, before, after) {
  const a = before.map(whole);
  const b = after.map(whole);
  const pairs = commonBars(a, b);
  if (a.length !== b.length && pairs.length * 2 < Math.min(a.length, b.length)) return null;
  const result = new Array(b.length).fill(null);
  const taken = /* @__PURE__ */ new Set();
  const given = /* @__PURE__ */ new Set();
  const pair = (i, j) => {
    result[j] = bars[i] ?? null;
    taken.add(i);
    given.add(j);
  };
  for (const [i, j] of pairs) pair(i, j);
  const anchors = [[-1, -1], ...pairs, [a.length, b.length]];
  for (let k = 0; k + 1 < anchors.length; k++) {
    const count = anchors[k + 1][0] - anchors[k][0] - 1;
    if (count > 0 && count === anchors[k + 1][1] - anchors[k][1] - 1) {
      for (let n = 1; n <= count; n++) pair(anchors[k][0] + n, anchors[k][1] + n);
    }
  }
  for (let j = 0; j < b.length; j++) {
    if (given.has(j)) continue;
    const i = a.findIndex((print, index) => !taken.has(index) && print === b[j]);
    if (i >= 0) pair(i, j);
  }
  return result;
}
export {
  followContent,
  keepBars,
  parseBarSources,
  remapBars,
  validBars
};
