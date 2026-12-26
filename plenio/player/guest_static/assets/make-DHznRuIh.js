(function polyfill() {
  const relList = document.createElement("link").relList;
  if (relList && relList.supports && relList.supports("modulepreload")) return;
  for (const link of document.querySelectorAll('link[rel="modulepreload"]')) processPreload(link);
  new MutationObserver((mutations) => {
    for (const mutation of mutations) {
      if (mutation.type !== "childList") continue;
      for (const node of mutation.addedNodes) if (node.tagName === "LINK" && node.rel === "modulepreload") processPreload(node);
    }
  }).observe(document, {
    childList: true,
    subtree: true
  });
  function getFetchOpts(link) {
    const fetchOpts = {};
    if (link.integrity) fetchOpts.integrity = link.integrity;
    if (link.referrerPolicy) fetchOpts.referrerPolicy = link.referrerPolicy;
    if (link.crossOrigin === "use-credentials") fetchOpts.credentials = "include";
    else if (link.crossOrigin === "anonymous") fetchOpts.credentials = "omit";
    else fetchOpts.credentials = "same-origin";
    return fetchOpts;
  }
  function processPreload(link) {
    if (link.ep) return;
    link.ep = true;
    const fetchOpts = getFetchOpts(link);
    fetch(link.href, fetchOpts);
  }
})();
// @__NO_SIDE_EFFECTS__
function makeMap(str) {
  const map = /* @__PURE__ */ Object.create(null);
  for (const key of str.split(",")) map[key] = 1;
  return (val) => val in map;
}
const EMPTY_OBJ = {};
const EMPTY_ARR = [];
const NOOP = () => {
};
const NO = () => false;
const isOn = (key) => key.charCodeAt(0) === 111 && key.charCodeAt(1) === 110 && // uppercase letter
(key.charCodeAt(2) > 122 || key.charCodeAt(2) < 97);
const isModelListener = (key) => key.startsWith("onUpdate:");
const extend = Object.assign;
const remove = (arr, el) => {
  const i = arr.indexOf(el);
  if (i > -1) {
    arr.splice(i, 1);
  }
};
const hasOwnProperty$1 = Object.prototype.hasOwnProperty;
const hasOwn = (val, key) => hasOwnProperty$1.call(val, key);
const isArray = Array.isArray;
const isMap = (val) => toTypeString(val) === "[object Map]";
const isSet = (val) => toTypeString(val) === "[object Set]";
const isDate = (val) => toTypeString(val) === "[object Date]";
const isFunction = (val) => typeof val === "function";
const isString = (val) => typeof val === "string";
const isSymbol = (val) => typeof val === "symbol";
const isObject = (val) => val !== null && typeof val === "object";
const isPromise = (val) => {
  return (isObject(val) || isFunction(val)) && isFunction(val.then) && isFunction(val.catch);
};
const objectToString = Object.prototype.toString;
const toTypeString = (value) => objectToString.call(value);
const toRawType = (value) => {
  return toTypeString(value).slice(8, -1);
};
const isPlainObject = (val) => toTypeString(val) === "[object Object]";
const isIntegerKey = (key) => isString(key) && key !== "NaN" && key[0] !== "-" && "" + parseInt(key, 10) === key;
const isReservedProp = /* @__PURE__ */ makeMap(
  // the leading comma is intentional so empty string "" is also included
  ",key,ref,ref_for,ref_key,onVnodeBeforeMount,onVnodeMounted,onVnodeBeforeUpdate,onVnodeUpdated,onVnodeBeforeUnmount,onVnodeUnmounted"
);
const cacheStringFunction = (fn) => {
  const cache = /* @__PURE__ */ Object.create(null);
  return ((str) => {
    const hit = cache[str];
    return hit || (cache[str] = fn(str));
  });
};
const camelizeRE = /-\w/g;
const camelize = cacheStringFunction(
  (str) => {
    return str.replace(camelizeRE, (c) => c.slice(1).toUpperCase());
  }
);
const hyphenateRE = /\B([A-Z])/g;
const hyphenate = cacheStringFunction(
  (str) => str.replace(hyphenateRE, "-$1").toLowerCase()
);
const capitalize = cacheStringFunction((str) => {
  return str.charAt(0).toUpperCase() + str.slice(1);
});
const toHandlerKey = cacheStringFunction(
  (str) => {
    const s = str ? `on${capitalize(str)}` : ``;
    return s;
  }
);
const hasChanged = (value, oldValue) => !Object.is(value, oldValue);
const invokeArrayFns = (fns, ...arg) => {
  for (let i = 0; i < fns.length; i++) {
    fns[i](...arg);
  }
};
const def = (obj, key, value, writable = false) => {
  Object.defineProperty(obj, key, {
    configurable: true,
    enumerable: false,
    writable,
    value
  });
};
const looseToNumber = (val) => {
  const n = parseFloat(val);
  return isNaN(n) ? val : n;
};
let _globalThis;
const getGlobalThis = () => {
  return _globalThis || (_globalThis = typeof globalThis !== "undefined" ? globalThis : typeof self !== "undefined" ? self : typeof window !== "undefined" ? window : typeof global !== "undefined" ? global : {});
};
function normalizeStyle(value) {
  if (isArray(value)) {
    const res = {};
    for (let i = 0; i < value.length; i++) {
      const item = value[i];
      const normalized = isString(item) ? parseStringStyle(item) : normalizeStyle(item);
      if (normalized) {
        for (const key in normalized) {
          res[key] = normalized[key];
        }
      }
    }
    return res;
  } else if (isString(value) || isObject(value)) {
    return value;
  }
}
const listDelimiterRE = /;(?![^(]*\))/g;
const propertyDelimiterRE = /:([^]+)/;
const styleCommentRE = /"(?:[^"\\]|\\[^])*"|'(?:[^'\\]|\\[^])*'|\\[^]|\/\*[^]*?\*\//g;
function parseStringStyle(cssText) {
  const ret = {};
  cssText.replace(styleCommentRE, (match) => match.startsWith("/*") ? "" : match).split(listDelimiterRE).forEach((item) => {
    if (item) {
      const tmp = item.split(propertyDelimiterRE);
      tmp.length > 1 && (ret[tmp[0].trim()] = tmp[1].trim());
    }
  });
  return ret;
}
function normalizeClass(value) {
  let res = "";
  if (isString(value)) {
    res = value;
  } else if (isArray(value)) {
    for (let i = 0; i < value.length; i++) {
      const normalized = normalizeClass(value[i]);
      if (normalized) {
        res += normalized + " ";
      }
    }
  } else if (isObject(value)) {
    for (const name in value) {
      if (value[name]) {
        res += name + " ";
      }
    }
  }
  return res.trim();
}
const specialBooleanAttrs = `itemscope,allowfullscreen,formnovalidate,ismap,nomodule,novalidate,readonly`;
const isSpecialBooleanAttr = /* @__PURE__ */ makeMap(specialBooleanAttrs);
function includeBooleanAttr(value) {
  return !!value || value === "";
}
function looseCompareArrays(a, b, seen) {
  if (a.length !== b.length) return false;
  let equal = true;
  for (let i = 0; equal && i < a.length; i++) {
    equal = looseEqual(a[i], b[i], seen);
  }
  return equal;
}
function looseCompareCollections(a, b, seen) {
  if (a.size !== b.size) return false;
  const candidates = Array.from(b);
  const matched = new Uint8Array(candidates.length);
  for (const item of a) {
    let index = -1;
    for (let i = 0; i < candidates.length; i++) {
      if (!matched[i] && looseEqual(item, candidates[i], seen)) {
        index = i;
        break;
      }
    }
    if (index < 0) return false;
    matched[index] = 1;
  }
  return true;
}
function looseCompareObjects(a, b, seen) {
  let aValidType = isMap(a);
  let bValidType = isMap(b);
  if (aValidType || bValidType) {
    return aValidType && bValidType ? looseCompareCollections(a, b, seen) : false;
  }
  aValidType = isSet(a);
  bValidType = isSet(b);
  if (aValidType || bValidType) {
    return aValidType && bValidType ? looseCompareCollections(a, b, seen) : false;
  }
  const aKeysCount = Object.keys(a).length;
  const bKeysCount = Object.keys(b).length;
  if (aKeysCount !== bKeysCount) {
    return false;
  }
  for (const key in a) {
    const aHasKey = a.hasOwnProperty(key);
    const bHasKey = b.hasOwnProperty(key);
    if (aHasKey && !bHasKey || !aHasKey && bHasKey || !looseEqual(a[key], b[key], seen)) {
      return false;
    }
  }
  return String(a) === String(b);
}
function looseCompareNested(a, b, seen, compare) {
  if (!seen) {
    seen = [/* @__PURE__ */ new Map(), /* @__PURE__ */ new Map()];
  }
  const [seenA, seenB] = seen;
  if (seenA.has(a) || seenB.has(b)) {
    return seenA.get(a) === b && seenB.get(b) === a;
  }
  seenA.set(a, b);
  seenB.set(b, a);
  const equal = compare(a, b, seen);
  seenA.delete(a);
  seenB.delete(b);
  return equal;
}
function looseEqual(a, b, seen) {
  if (a === b) return true;
  let aValidType = isDate(a);
  let bValidType = isDate(b);
  if (aValidType || bValidType) {
    return aValidType && bValidType ? a.getTime() === b.getTime() : false;
  }
  aValidType = isSymbol(a);
  bValidType = isSymbol(b);
  if (aValidType || bValidType) {
    return a === b;
  }
  aValidType = isArray(a);
  bValidType = isArray(b);
  if (aValidType || bValidType) {
    return aValidType && bValidType ? looseCompareNested(a, b, seen, looseCompareArrays) : false;
  }
  aValidType = isObject(a);
  bValidType = isObject(b);
  if (aValidType || bValidType) {
    if (!aValidType || !bValidType) {
      return false;
    }
    return looseCompareNested(a, b, seen, looseCompareObjects);
  }
  return String(a) === String(b);
}
function looseIndexOf(arr, val) {
  return arr.findIndex((item) => looseEqual(item, val));
}
const isRef$1 = (val) => {
  return !!(val && val["__v_isRef"] === true);
};
const toDisplayString = (val) => {
  return isString(val) ? val : val == null ? "" : isArray(val) || isObject(val) && (val.toString === objectToString || !isFunction(val.toString)) ? isRef$1(val) ? toDisplayString(val.value) : JSON.stringify(val, replacer, 2) : String(val);
};
const replacer = (_key, val) => {
  if (isRef$1(val)) {
    return replacer(_key, val.value);
  } else if (isMap(val)) {
    return {
      [`Map(${val.size})`]: [...val.entries()].reduce(
        (entries, [key, val2], i) => {
          entries[stringifySymbol(key, i) + " =>"] = val2;
          return entries;
        },
        {}
      )
    };
  } else if (isSet(val)) {
    return {
      [`Set(${val.size})`]: [...val.values()].map((v) => stringifySymbol(v))
    };
  } else if (isSymbol(val)) {
    return stringifySymbol(val);
  } else if (isObject(val) && !isArray(val) && !isPlainObject(val)) {
    return String(val);
  }
  return val;
};
const stringifySymbol = (v, i = "") => {
  var _a;
  return (
    // Symbol.description in es2019+ so we need to cast here to pass
    // the lib: es2016 check
    isSymbol(v) ? `Symbol(${(_a = v.description) != null ? _a : i})` : v
  );
};
let activeEffectScope;
class EffectScope {
  // TODO isolatedDeclarations "__v_skip"
  constructor(detached = false) {
    this.detached = detached;
    this._active = true;
    this._on = 0;
    this.effects = [];
    this.cleanups = [];
    this._isPaused = false;
    this._warnOnRun = true;
    this.__v_skip = true;
    if (!detached && activeEffectScope) {
      if (activeEffectScope.active) {
        this.parent = activeEffectScope;
        this.index = (activeEffectScope.scopes || (activeEffectScope.scopes = [])).push(
          this
        ) - 1;
      } else {
        this._active = false;
        this._warnOnRun = false;
      }
    }
  }
  get active() {
    return this._active;
  }
  pause() {
    if (this._active) {
      this._isPaused = true;
      let i, l;
      if (this.scopes) {
        const scopes = this.scopes.slice();
        for (i = 0, l = scopes.length; i < l; i++) {
          scopes[i].pause();
        }
      }
      for (i = 0, l = this.effects.length; i < l; i++) {
        this.effects[i].pause();
      }
    }
  }
  /**
   * Resumes the effect scope, including all child scopes and effects.
   */
  resume() {
    if (this._active) {
      if (this._isPaused) {
        this._isPaused = false;
        let i, l;
        if (this.scopes) {
          const scopes = this.scopes.slice();
          for (i = 0, l = scopes.length; i < l; i++) {
            scopes[i].resume();
          }
        }
        const effects = this.effects.slice();
        for (i = 0, l = effects.length; i < l; i++) {
          effects[i].resume();
        }
      }
    }
  }
  run(fn) {
    if (this._active) {
      const currentEffectScope = activeEffectScope;
      try {
        activeEffectScope = this;
        return fn();
      } finally {
        activeEffectScope = currentEffectScope;
      }
    }
  }
  /**
   * This should only be called on non-detached scopes
   * @internal
   */
  on() {
    if (++this._on === 1) {
      this.prevScope = activeEffectScope;
      activeEffectScope = this;
    }
  }
  /**
   * This should only be called on non-detached scopes
   * @internal
   */
  off() {
    if (this._on > 0 && --this._on === 0) {
      if (activeEffectScope === this) {
        activeEffectScope = this.prevScope;
      } else {
        let current = activeEffectScope;
        while (current) {
          if (current.prevScope === this) {
            current.prevScope = this.prevScope;
            break;
          }
          current = current.prevScope;
        }
      }
      this.prevScope = void 0;
    }
  }
  stop(fromParent) {
    if (this._active) {
      this._active = false;
      let i, l;
      for (i = 0, l = this.effects.length; i < l; i++) {
        this.effects[i].stop();
      }
      this.effects.length = 0;
      for (i = 0, l = this.cleanups.length; i < l; i++) {
        this.cleanups[i]();
      }
      this.cleanups.length = 0;
      if (this.scopes) {
        const scopes = this.scopes.slice();
        for (i = 0, l = scopes.length; i < l; i++) {
          scopes[i].stop(true);
        }
        this.scopes.length = 0;
      }
      if (!this.detached && this.parent && !fromParent) {
        const last = this.parent.scopes.pop();
        if (last && last !== this) {
          this.parent.scopes[this.index] = last;
          last.index = this.index;
        }
      }
      this.parent = void 0;
    }
  }
}
function getCurrentScope() {
  return activeEffectScope;
}
let activeSub;
const pausedQueueEffects = /* @__PURE__ */ new WeakSet();
class ReactiveEffect {
  constructor(fn) {
    this.fn = fn;
    this.deps = void 0;
    this.depsTail = void 0;
    this.flags = 1 | 4;
    this.next = void 0;
    this.cleanup = void 0;
    this.scheduler = void 0;
    if (activeEffectScope) {
      if (activeEffectScope.active) {
        activeEffectScope.effects.push(this);
      } else {
        this.flags &= -2;
      }
    }
  }
  pause() {
    this.flags |= 64;
  }
  resume() {
    if (this.flags & 64) {
      this.flags &= -65;
      if (pausedQueueEffects.has(this)) {
        pausedQueueEffects.delete(this);
        this.trigger();
      }
    }
  }
  /**
   * @internal
   */
  notify() {
    if (this.flags & 2 && !(this.flags & 32)) {
      return;
    }
    if (!(this.flags & 8)) {
      batch(this);
    }
  }
  run() {
    if (!(this.flags & 1)) {
      return this.fn();
    }
    this.flags |= 2;
    cleanupEffect(this);
    prepareDeps(this);
    const prevEffect = activeSub;
    const prevShouldTrack = shouldTrack;
    activeSub = this;
    shouldTrack = true;
    try {
      return this.fn();
    } finally {
      cleanupDeps(this);
      activeSub = prevEffect;
      shouldTrack = prevShouldTrack;
      this.flags &= -3;
    }
  }
  stop() {
    if (this.flags & 1) {
      for (let link = this.deps; link; link = link.nextDep) {
        removeSub(link);
      }
      this.deps = this.depsTail = void 0;
      cleanupEffect(this);
      this.onStop && this.onStop();
      this.flags &= -2;
    }
  }
  trigger() {
    if (this.flags & 64) {
      pausedQueueEffects.add(this);
    } else if (this.scheduler) {
      this.scheduler();
    } else {
      this.runIfDirty();
    }
  }
  /**
   * @internal
   */
  runIfDirty() {
    if (isDirty(this)) {
      this.run();
    }
  }
  get dirty() {
    return isDirty(this);
  }
}
let batchDepth = 0;
let batchedSub;
let batchedComputed;
function batch(sub, isComputed = false) {
  sub.flags |= 8;
  if (isComputed) {
    sub.next = batchedComputed;
    batchedComputed = sub;
    return;
  }
  sub.next = batchedSub;
  batchedSub = sub;
}
function startBatch() {
  batchDepth++;
}
function endBatch() {
  if (--batchDepth > 0) {
    return;
  }
  if (batchedComputed) {
    let e = batchedComputed;
    batchedComputed = void 0;
    while (e) {
      const next = e.next;
      e.next = void 0;
      e.flags &= -9;
      e = next;
    }
  }
  let error;
  while (batchedSub) {
    let e = batchedSub;
    batchedSub = void 0;
    while (e) {
      const next = e.next;
      e.next = void 0;
      e.flags &= -9;
      if (e.flags & 1) {
        try {
          ;
          e.trigger();
        } catch (err) {
          if (!error) error = err;
        }
      }
      e = next;
    }
  }
  if (error) throw error;
}
function prepareDeps(sub) {
  for (let link = sub.deps; link; link = link.nextDep) {
    link.version = -1;
    link.prevActiveLink = link.dep.activeLink;
    link.dep.activeLink = link;
  }
}
function cleanupDeps(sub) {
  let head;
  let tail = sub.depsTail;
  let link = tail;
  while (link) {
    const prev = link.prevDep;
    if (link.version === -1) {
      if (link === tail) tail = prev;
      removeSub(link);
      removeDep(link);
    } else {
      head = link;
    }
    link.dep.activeLink = link.prevActiveLink;
    link.prevActiveLink = void 0;
    link = prev;
  }
  sub.deps = head;
  sub.depsTail = tail;
}
function isDirty(sub) {
  for (let link = sub.deps; link; link = link.nextDep) {
    if (link.dep.version !== link.version || link.dep.computed && (refreshComputed(link.dep.computed) || link.dep.version !== link.version)) {
      return true;
    }
  }
  if (sub._dirty) {
    return true;
  }
  return false;
}
function refreshComputed(computed2) {
  if (computed2.flags & 4 && !(computed2.flags & 16)) {
    return;
  }
  computed2.flags &= -17;
  if (computed2.globalVersion === globalVersion) {
    return;
  }
  computed2.globalVersion = globalVersion;
  if (!computed2.isSSR && computed2.flags & 128 && (!computed2.deps && !computed2._dirty || !isDirty(computed2))) {
    return;
  }
  computed2.flags |= 2;
  const dep = computed2.dep;
  const prevSub = activeSub;
  const prevShouldTrack = shouldTrack;
  activeSub = computed2;
  shouldTrack = true;
  try {
    prepareDeps(computed2);
    const value = computed2.fn(computed2._value);
    if (dep.version === 0 || hasChanged(value, computed2._value)) {
      computed2.flags |= 128;
      computed2._value = value;
      dep.version++;
    }
  } catch (err) {
    dep.version++;
    throw err;
  } finally {
    activeSub = prevSub;
    shouldTrack = prevShouldTrack;
    cleanupDeps(computed2);
    computed2.flags &= -3;
  }
}
function removeSub(link, soft = false) {
  const { dep, prevSub, nextSub } = link;
  if (prevSub) {
    prevSub.nextSub = nextSub;
    link.prevSub = void 0;
  }
  if (nextSub) {
    nextSub.prevSub = prevSub;
    link.nextSub = void 0;
  }
  if (dep.subs === link) {
    dep.subs = prevSub;
    if (!prevSub && dep.computed) {
      dep.computed.flags &= -5;
      for (let l = dep.computed.deps; l; l = l.nextDep) {
        removeSub(l, true);
      }
    }
  }
  if (!soft && !--dep.sc && dep.map) {
    dep.map.delete(dep.key);
  }
}
function removeDep(link) {
  const { prevDep, nextDep } = link;
  if (prevDep) {
    prevDep.nextDep = nextDep;
    link.prevDep = void 0;
  }
  if (nextDep) {
    nextDep.prevDep = prevDep;
    link.nextDep = void 0;
  }
}
let shouldTrack = true;
const trackStack = [];
function pauseTracking() {
  trackStack.push(shouldTrack);
  shouldTrack = false;
}
function resetTracking() {
  const last = trackStack.pop();
  shouldTrack = last === void 0 ? true : last;
}
function cleanupEffect(e) {
  const { cleanup } = e;
  e.cleanup = void 0;
  if (cleanup) {
    const prevSub = activeSub;
    activeSub = void 0;
    try {
      cleanup();
    } finally {
      activeSub = prevSub;
    }
  }
}
let globalVersion = 0;
class Link {
  constructor(sub, dep) {
    this.sub = sub;
    this.dep = dep;
    this.version = dep.version;
    this.nextDep = this.prevDep = this.nextSub = this.prevSub = this.prevActiveLink = void 0;
  }
}
class Dep {
  // TODO isolatedDeclarations "__v_skip"
  constructor(computed2) {
    this.computed = computed2;
    this.version = 0;
    this.activeLink = void 0;
    this.subs = void 0;
    this.map = void 0;
    this.key = void 0;
    this.sc = 0;
    this.__v_skip = true;
  }
  track(debugInfo) {
    if (!activeSub || !shouldTrack || activeSub === this.computed) {
      return;
    }
    let link = this.activeLink;
    if (link === void 0 || link.sub !== activeSub) {
      link = this.activeLink = new Link(activeSub, this);
      if (!activeSub.deps) {
        activeSub.deps = activeSub.depsTail = link;
      } else {
        link.prevDep = activeSub.depsTail;
        activeSub.depsTail.nextDep = link;
        activeSub.depsTail = link;
      }
      addSub(link);
    } else if (link.version === -1) {
      link.version = this.version;
      if (link.nextDep) {
        const next = link.nextDep;
        next.prevDep = link.prevDep;
        if (link.prevDep) {
          link.prevDep.nextDep = next;
        }
        link.prevDep = activeSub.depsTail;
        link.nextDep = void 0;
        activeSub.depsTail.nextDep = link;
        activeSub.depsTail = link;
        if (activeSub.deps === link) {
          activeSub.deps = next;
        }
      }
    }
    return link;
  }
  trigger(debugInfo) {
    this.version++;
    globalVersion++;
    this.notify(debugInfo);
  }
  notify(debugInfo) {
    startBatch();
    try {
      if (false) ;
      for (let link = this.subs; link; link = link.prevSub) {
        if (link.sub.notify()) {
          ;
          link.sub.dep.notify();
        }
      }
    } finally {
      endBatch();
    }
  }
}
function addSub(link) {
  link.dep.sc++;
  if (link.sub.flags & 4) {
    const computed2 = link.dep.computed;
    if (computed2 && !link.dep.subs) {
      computed2.flags |= 4 | 16;
      for (let l = computed2.deps; l; l = l.nextDep) {
        addSub(l);
      }
    }
    const currentTail = link.dep.subs;
    if (currentTail !== link) {
      link.prevSub = currentTail;
      if (currentTail) currentTail.nextSub = link;
    }
    link.dep.subs = link;
  }
}
const targetMap = /* @__PURE__ */ new WeakMap();
const ITERATE_KEY = /* @__PURE__ */ Symbol(
  ""
);
const MAP_KEY_ITERATE_KEY = /* @__PURE__ */ Symbol(
  ""
);
const ARRAY_ITERATE_KEY = /* @__PURE__ */ Symbol(
  ""
);
function track(target, type, key) {
  if (shouldTrack && activeSub) {
    let depsMap = targetMap.get(target);
    if (!depsMap) {
      targetMap.set(target, depsMap = /* @__PURE__ */ new Map());
    }
    let dep = depsMap.get(key);
    if (!dep) {
      depsMap.set(key, dep = new Dep());
      dep.map = depsMap;
      dep.key = key;
    }
    {
      dep.track();
    }
  }
}
function trigger(target, type, key, newValue, oldValue, oldTarget) {
  const depsMap = targetMap.get(target);
  if (!depsMap) {
    globalVersion++;
    return;
  }
  const run = (dep) => {
    if (dep) {
      {
        dep.trigger();
      }
    }
  };
  startBatch();
  if (type === "clear") {
    depsMap.forEach(run);
  } else {
    const targetIsArray = isArray(target);
    const isArrayIndex = targetIsArray && isIntegerKey(key);
    if (targetIsArray && key === "length") {
      const newLength = Number(newValue);
      depsMap.forEach((dep, key2) => {
        if (key2 === "length" || key2 === ARRAY_ITERATE_KEY || !isSymbol(key2) && key2 >= newLength) {
          run(dep);
        }
      });
    } else {
      if (key !== void 0 || depsMap.has(void 0)) {
        run(depsMap.get(key));
      }
      if (isArrayIndex) {
        run(depsMap.get(ARRAY_ITERATE_KEY));
      }
      switch (type) {
        case "add":
          if (!targetIsArray) {
            run(depsMap.get(ITERATE_KEY));
            if (isMap(target)) {
              run(depsMap.get(MAP_KEY_ITERATE_KEY));
            }
          } else if (isArrayIndex) {
            run(depsMap.get("length"));
          }
          break;
        case "delete":
          if (!targetIsArray) {
            run(depsMap.get(ITERATE_KEY));
            if (isMap(target)) {
              run(depsMap.get(MAP_KEY_ITERATE_KEY));
            }
          }
          break;
        case "set":
          if (isMap(target)) {
            run(depsMap.get(ITERATE_KEY));
          }
          break;
      }
    }
  }
  endBatch();
}
function reactiveReadArray(array) {
  const raw = /* @__PURE__ */ toRaw(array);
  if (raw === array) return raw;
  track(raw, "iterate", ARRAY_ITERATE_KEY);
  if (/* @__PURE__ */ isShallow(array)) return raw;
  if (!/* @__PURE__ */ isReadonly(array)) return raw.map(toReactive);
  return /* @__PURE__ */ isReactive(array) ? raw.map((item) => toReadonly(toReactive(item))) : raw.map(toReadonly);
}
function shallowReadArray(arr) {
  track(arr = /* @__PURE__ */ toRaw(arr), "iterate", ARRAY_ITERATE_KEY);
  return arr;
}
function toWrapped(target, item) {
  if (/* @__PURE__ */ isReadonly(target)) {
    return /* @__PURE__ */ isReactive(target) ? toReadonly(toReactive(item)) : toReadonly(item);
  }
  return toReactive(item);
}
const arrayInstrumentations = {
  __proto__: null,
  [Symbol.iterator]() {
    return iterator(this, Symbol.iterator, (item) => toWrapped(this, item));
  },
  concat(...args) {
    return reactiveReadArray(this).concat(
      ...args.map((x) => isArray(x) ? reactiveReadArray(x) : x)
    );
  },
  entries() {
    return iterator(this, "entries", (value) => {
      value[1] = toWrapped(this, value[1]);
      return value;
    });
  },
  every(fn, thisArg) {
    return apply(this, "every", fn, thisArg, void 0, arguments);
  },
  filter(fn, thisArg) {
    return apply(
      this,
      "filter",
      fn,
      thisArg,
      (v) => v.map((item) => toWrapped(this, item)),
      arguments
    );
  },
  find(fn, thisArg) {
    return apply(
      this,
      "find",
      fn,
      thisArg,
      (item) => toWrapped(this, item),
      arguments
    );
  },
  findIndex(fn, thisArg) {
    return apply(this, "findIndex", fn, thisArg, void 0, arguments);
  },
  findLast(fn, thisArg) {
    return apply(
      this,
      "findLast",
      fn,
      thisArg,
      (item) => toWrapped(this, item),
      arguments
    );
  },
  findLastIndex(fn, thisArg) {
    return apply(this, "findLastIndex", fn, thisArg, void 0, arguments);
  },
  // flat, flatMap could benefit from ARRAY_ITERATE but are not straight-forward to implement
  forEach(fn, thisArg) {
    return apply(this, "forEach", fn, thisArg, void 0, arguments);
  },
  includes(...args) {
    return searchProxy(this, "includes", args);
  },
  indexOf(...args) {
    return searchProxy(this, "indexOf", args);
  },
  join(separator) {
    return reactiveReadArray(this).join(separator);
  },
  // keys() iterator only reads `length`, no optimization required
  lastIndexOf(...args) {
    return searchProxy(this, "lastIndexOf", args);
  },
  map(fn, thisArg) {
    return apply(this, "map", fn, thisArg, void 0, arguments);
  },
  pop() {
    return noTracking(this, "pop");
  },
  push(...args) {
    return noTracking(this, "push", args);
  },
  reduce(fn, ...args) {
    return reduce(this, "reduce", fn, args);
  },
  reduceRight(fn, ...args) {
    return reduce(this, "reduceRight", fn, args);
  },
  shift() {
    return noTracking(this, "shift");
  },
  // slice could use ARRAY_ITERATE but also seems to beg for range tracking
  some(fn, thisArg) {
    return apply(this, "some", fn, thisArg, void 0, arguments);
  },
  splice(...args) {
    return noTracking(this, "splice", args);
  },
  toReversed() {
    return reactiveReadArray(this).toReversed();
  },
  toSorted(comparer) {
    return reactiveReadArray(this).toSorted(comparer);
  },
  toSpliced(...args) {
    return reactiveReadArray(this).toSpliced(...args);
  },
  unshift(...args) {
    return noTracking(this, "unshift", args);
  },
  values() {
    return iterator(this, "values", (item) => toWrapped(this, item));
  }
};
function iterator(self2, method, wrapValue) {
  const arr = shallowReadArray(self2);
  const iter = arr[method]();
  if (arr !== self2 && !/* @__PURE__ */ isShallow(self2)) {
    iter._next = iter.next;
    iter.next = () => {
      const result = iter._next();
      if (!result.done) {
        result.value = wrapValue(result.value);
      }
      return result;
    };
  }
  return iter;
}
const arrayProto = Array.prototype;
function apply(self2, method, fn, thisArg, wrappedRetFn, args) {
  const arr = shallowReadArray(self2);
  const needsWrap = arr !== self2 && !/* @__PURE__ */ isShallow(self2);
  const methodFn = arr[method];
  if (methodFn !== arrayProto[method]) {
    const result2 = methodFn.apply(self2, args);
    return needsWrap ? toReactive(result2) : result2;
  }
  let wrappedFn = fn;
  if (arr !== self2) {
    if (needsWrap) {
      wrappedFn = function(item, index) {
        return fn.call(this, toWrapped(self2, item), index, self2);
      };
    } else if (fn.length > 2) {
      wrappedFn = function(item, index) {
        return fn.call(this, item, index, self2);
      };
    }
  }
  const result = methodFn.call(arr, wrappedFn, thisArg);
  return needsWrap && wrappedRetFn ? wrappedRetFn(result) : result;
}
function reduce(self2, method, fn, args) {
  const arr = shallowReadArray(self2);
  const needsWrap = arr !== self2 && !/* @__PURE__ */ isShallow(self2);
  let wrappedFn = fn;
  let wrapInitialAccumulator = false;
  if (arr !== self2) {
    if (needsWrap) {
      wrapInitialAccumulator = args.length === 0;
      wrappedFn = function(acc, item, index) {
        if (wrapInitialAccumulator) {
          wrapInitialAccumulator = false;
          acc = toWrapped(self2, acc);
        }
        return fn.call(this, acc, toWrapped(self2, item), index, self2);
      };
    } else if (fn.length > 3) {
      wrappedFn = function(acc, item, index) {
        return fn.call(this, acc, item, index, self2);
      };
    }
  }
  const result = arr[method](wrappedFn, ...args);
  return wrapInitialAccumulator ? toWrapped(self2, result) : result;
}
function searchProxy(self2, method, args) {
  const arr = /* @__PURE__ */ toRaw(self2);
  track(arr, "iterate", ARRAY_ITERATE_KEY);
  const res = arr[method](...args);
  if ((res === -1 || res === false) && /* @__PURE__ */ isProxy(args[0])) {
    args[0] = /* @__PURE__ */ toRaw(args[0]);
    return arr[method](...args);
  }
  return res;
}
function noTracking(self2, method, args = []) {
  pauseTracking();
  startBatch();
  const res = (/* @__PURE__ */ toRaw(self2))[method].apply(self2, args);
  endBatch();
  resetTracking();
  return res;
}
const isNonTrackableKeys = /* @__PURE__ */ makeMap(`__proto__,__v_isRef,__isVue`);
const builtInSymbols = new Set(
  /* @__PURE__ */ Object.getOwnPropertyNames(Symbol).filter((key) => key !== "arguments" && key !== "caller").map((key) => Symbol[key]).filter(isSymbol)
);
function hasOwnProperty(key) {
  if (!isSymbol(key)) key = String(key);
  const obj = /* @__PURE__ */ toRaw(this);
  track(obj, "has", key);
  return obj.hasOwnProperty(key);
}
class BaseReactiveHandler {
  constructor(_isReadonly = false, _isShallow = false) {
    this._isReadonly = _isReadonly;
    this._isShallow = _isShallow;
  }
  get(target, key, receiver) {
    if (key === "__v_skip") return target["__v_skip"];
    const isReadonly2 = this._isReadonly, isShallow2 = this._isShallow;
    if (key === "__v_isReactive") {
      return !isReadonly2;
    } else if (key === "__v_isReadonly") {
      return isReadonly2;
    } else if (key === "__v_isShallow") {
      return isShallow2;
    } else if (key === "__v_raw") {
      if (receiver === (isReadonly2 ? isShallow2 ? shallowReadonlyMap : readonlyMap : isShallow2 ? shallowReactiveMap : reactiveMap).get(target) || // receiver is not the reactive proxy, but has the same prototype
      // this means the receiver is a user proxy of the reactive proxy
      Object.getPrototypeOf(target) === Object.getPrototypeOf(receiver)) {
        return target;
      }
      return;
    }
    const targetIsArray = isArray(target);
    if (!isReadonly2) {
      let fn;
      if (targetIsArray && (fn = arrayInstrumentations[key])) {
        return fn;
      }
      if (key === "hasOwnProperty") {
        return hasOwnProperty;
      }
    }
    const res = Reflect.get(
      target,
      key,
      // if this is a proxy wrapping a ref, return methods using the raw ref
      // as receiver so that we don't have to call `toRaw` on the ref in all
      // its class methods
      /* @__PURE__ */ isRef(target) ? target : receiver
    );
    if (isSymbol(key) ? builtInSymbols.has(key) : isNonTrackableKeys(key)) {
      return res;
    }
    if (!isReadonly2) {
      track(target, "get", key);
    }
    if (isShallow2) {
      return res;
    }
    if (/* @__PURE__ */ isRef(res)) {
      const value = targetIsArray && isIntegerKey(key) ? res : res.value;
      return isReadonly2 && isObject(value) ? /* @__PURE__ */ readonly(value) : value;
    }
    if (isObject(res)) {
      return isReadonly2 ? /* @__PURE__ */ readonly(res) : /* @__PURE__ */ reactive(res);
    }
    return res;
  }
}
class MutableReactiveHandler extends BaseReactiveHandler {
  constructor(isShallow2 = false) {
    super(false, isShallow2);
  }
  set(target, key, value, receiver) {
    let oldValue = target[key];
    const isArrayWithIntegerKey = isArray(target) && isIntegerKey(key);
    if (!this._isShallow) {
      const isOldValueReadonly = /* @__PURE__ */ isReadonly(oldValue);
      if (!/* @__PURE__ */ isShallow(value) && !/* @__PURE__ */ isReadonly(value)) {
        oldValue = /* @__PURE__ */ toRaw(oldValue);
        value = /* @__PURE__ */ toRaw(value);
      }
      if (!isArrayWithIntegerKey && /* @__PURE__ */ isRef(oldValue) && !/* @__PURE__ */ isRef(value)) {
        if (isOldValueReadonly) {
          return true;
        } else {
          oldValue.value = value;
          return true;
        }
      }
    }
    const hadKey = isArrayWithIntegerKey ? Number(key) < target.length : hasOwn(target, key);
    const result = Reflect.set(
      target,
      key,
      value,
      /* @__PURE__ */ isRef(target) ? target : receiver
    );
    if (target === /* @__PURE__ */ toRaw(receiver) && result) {
      if (!hadKey) {
        trigger(target, "add", key, value);
      } else if (hasChanged(value, oldValue)) {
        trigger(target, "set", key, value);
      }
    }
    return result;
  }
  deleteProperty(target, key) {
    const hadKey = hasOwn(target, key);
    target[key];
    const result = Reflect.deleteProperty(target, key);
    if (result && hadKey) {
      trigger(target, "delete", key, void 0);
    }
    return result;
  }
  has(target, key) {
    const result = Reflect.has(target, key);
    if (!isSymbol(key) || !builtInSymbols.has(key)) {
      track(target, "has", key);
    }
    return result;
  }
  ownKeys(target) {
    track(
      target,
      "iterate",
      isArray(target) ? "length" : ITERATE_KEY
    );
    return Reflect.ownKeys(target);
  }
}
class ReadonlyReactiveHandler extends BaseReactiveHandler {
  constructor(isShallow2 = false) {
    super(true, isShallow2);
  }
  set(target, key) {
    return true;
  }
  deleteProperty(target, key) {
    return true;
  }
}
const mutableHandlers = /* @__PURE__ */ new MutableReactiveHandler();
const readonlyHandlers = /* @__PURE__ */ new ReadonlyReactiveHandler();
const shallowReactiveHandlers = /* @__PURE__ */ new MutableReactiveHandler(true);
const shallowReadonlyHandlers = /* @__PURE__ */ new ReadonlyReactiveHandler(true);
const toShallow = (value) => value;
const getProto = (v) => Reflect.getPrototypeOf(v);
function createIterableMethod(method, isReadonly2, isShallow2) {
  return function(...args) {
    const target = this["__v_raw"];
    const rawTarget = /* @__PURE__ */ toRaw(target);
    const targetIsMap = isMap(rawTarget);
    const isPair = method === "entries" || method === Symbol.iterator && targetIsMap;
    const isKeyOnly = method === "keys" && targetIsMap;
    const innerIterator = target[method](...args);
    const wrap = isShallow2 ? toShallow : isReadonly2 ? toReadonly : toReactive;
    !isReadonly2 && track(
      rawTarget,
      "iterate",
      isKeyOnly ? MAP_KEY_ITERATE_KEY : ITERATE_KEY
    );
    return extend(
      // inheriting all iterator properties
      Object.create(innerIterator),
      {
        // iterator protocol
        next() {
          const { value, done } = innerIterator.next();
          return done ? { value, done } : {
            value: isPair ? [wrap(value[0]), wrap(value[1])] : wrap(value),
            done
          };
        }
      }
    );
  };
}
function createReadonlyMethod(type) {
  return function(...args) {
    return type === "delete" ? false : type === "clear" ? void 0 : this;
  };
}
function createInstrumentations(readonly2, shallow) {
  const instrumentations = {
    get(key) {
      const target = this["__v_raw"];
      const rawTarget = /* @__PURE__ */ toRaw(target);
      const rawKey = /* @__PURE__ */ toRaw(key);
      if (!readonly2) {
        if (hasChanged(key, rawKey)) {
          track(rawTarget, "get", key);
        }
        track(rawTarget, "get", rawKey);
      }
      const { has } = getProto(rawTarget);
      const wrap = shallow ? toShallow : readonly2 ? toReadonly : toReactive;
      if (has.call(rawTarget, key)) {
        return wrap(target.get(key));
      } else if (has.call(rawTarget, rawKey)) {
        return wrap(target.get(rawKey));
      } else if (target !== rawTarget) {
        target.get(key);
      }
    },
    get size() {
      const target = this["__v_raw"];
      !readonly2 && track(/* @__PURE__ */ toRaw(target), "iterate", ITERATE_KEY);
      return target.size;
    },
    has(key) {
      const target = this["__v_raw"];
      const rawTarget = /* @__PURE__ */ toRaw(target);
      const rawKey = /* @__PURE__ */ toRaw(key);
      if (!readonly2) {
        if (hasChanged(key, rawKey)) {
          track(rawTarget, "has", key);
        }
        track(rawTarget, "has", rawKey);
      }
      return key === rawKey ? target.has(key) : target.has(key) || target.has(rawKey);
    },
    forEach(callback, thisArg) {
      const observed = this;
      const target = observed["__v_raw"];
      const rawTarget = /* @__PURE__ */ toRaw(target);
      const wrap = shallow ? toShallow : readonly2 ? toReadonly : toReactive;
      !readonly2 && track(rawTarget, "iterate", ITERATE_KEY);
      return target.forEach((value, key) => {
        return callback.call(thisArg, wrap(value), wrap(key), observed);
      });
    }
  };
  extend(
    instrumentations,
    readonly2 ? {
      add: createReadonlyMethod("add"),
      set: createReadonlyMethod("set"),
      delete: createReadonlyMethod("delete"),
      clear: createReadonlyMethod("clear")
    } : {
      add(value) {
        const target = /* @__PURE__ */ toRaw(this);
        const proto = getProto(target);
        const rawValue = /* @__PURE__ */ toRaw(value);
        const valueToAdd = !shallow && !/* @__PURE__ */ isShallow(value) && !/* @__PURE__ */ isReadonly(value) ? rawValue : value;
        const hadKey = proto.has.call(target, valueToAdd) || hasChanged(value, valueToAdd) && proto.has.call(target, value) || hasChanged(rawValue, valueToAdd) && proto.has.call(target, rawValue);
        if (!hadKey) {
          target.add(valueToAdd);
          trigger(target, "add", valueToAdd, valueToAdd);
        }
        return this;
      },
      set(key, value) {
        if (!shallow && !/* @__PURE__ */ isShallow(value) && !/* @__PURE__ */ isReadonly(value)) {
          value = /* @__PURE__ */ toRaw(value);
        }
        const target = /* @__PURE__ */ toRaw(this);
        const { has, get } = getProto(target);
        let hadKey = has.call(target, key);
        if (!hadKey) {
          key = /* @__PURE__ */ toRaw(key);
          hadKey = has.call(target, key);
        }
        const oldValue = get.call(target, key);
        target.set(key, value);
        if (!hadKey) {
          trigger(target, "add", key, value);
        } else if (hasChanged(value, oldValue)) {
          trigger(target, "set", key, value);
        }
        return this;
      },
      delete(key) {
        const target = /* @__PURE__ */ toRaw(this);
        const { has, get } = getProto(target);
        let hadKey = has.call(target, key);
        if (!hadKey) {
          key = /* @__PURE__ */ toRaw(key);
          hadKey = has.call(target, key);
        }
        get ? get.call(target, key) : void 0;
        const result = target.delete(key);
        if (hadKey) {
          trigger(target, "delete", key, void 0);
        }
        return result;
      },
      clear() {
        const target = /* @__PURE__ */ toRaw(this);
        const hadItems = target.size !== 0;
        const result = target.clear();
        if (hadItems) {
          trigger(
            target,
            "clear",
            void 0,
            void 0
          );
        }
        return result;
      }
    }
  );
  const iteratorMethods = [
    "keys",
    "values",
    "entries",
    Symbol.iterator
  ];
  iteratorMethods.forEach((method) => {
    instrumentations[method] = createIterableMethod(method, readonly2, shallow);
  });
  return instrumentations;
}
function createInstrumentationGetter(isReadonly2, shallow) {
  const instrumentations = createInstrumentations(isReadonly2, shallow);
  return (target, key, receiver) => {
    if (key === "__v_isReactive") {
      return !isReadonly2;
    } else if (key === "__v_isReadonly") {
      return isReadonly2;
    } else if (key === "__v_raw") {
      return target;
    }
    return Reflect.get(
      hasOwn(instrumentations, key) && key in target ? instrumentations : target,
      key,
      receiver
    );
  };
}
const mutableCollectionHandlers = {
  get: /* @__PURE__ */ createInstrumentationGetter(false, false)
};
const shallowCollectionHandlers = {
  get: /* @__PURE__ */ createInstrumentationGetter(false, true)
};
const readonlyCollectionHandlers = {
  get: /* @__PURE__ */ createInstrumentationGetter(true, false)
};
const shallowReadonlyCollectionHandlers = {
  get: /* @__PURE__ */ createInstrumentationGetter(true, true)
};
const reactiveMap = /* @__PURE__ */ new WeakMap();
const shallowReactiveMap = /* @__PURE__ */ new WeakMap();
const readonlyMap = /* @__PURE__ */ new WeakMap();
const shallowReadonlyMap = /* @__PURE__ */ new WeakMap();
function targetTypeMap(rawType) {
  switch (rawType) {
    case "Object":
    case "Array":
      return 1;
    case "Map":
    case "Set":
    case "WeakMap":
    case "WeakSet":
      return 2;
    default:
      return 0;
  }
}
// @__NO_SIDE_EFFECTS__
function reactive(target) {
  if (/* @__PURE__ */ isReadonly(target)) {
    return target;
  }
  return createReactiveObject(
    target,
    false,
    mutableHandlers,
    mutableCollectionHandlers,
    reactiveMap
  );
}
// @__NO_SIDE_EFFECTS__
function shallowReactive(target) {
  return createReactiveObject(
    target,
    false,
    shallowReactiveHandlers,
    shallowCollectionHandlers,
    shallowReactiveMap
  );
}
// @__NO_SIDE_EFFECTS__
function readonly(target) {
  return createReactiveObject(
    target,
    true,
    readonlyHandlers,
    readonlyCollectionHandlers,
    readonlyMap
  );
}
// @__NO_SIDE_EFFECTS__
function shallowReadonly(target) {
  return createReactiveObject(
    target,
    true,
    shallowReadonlyHandlers,
    shallowReadonlyCollectionHandlers,
    shallowReadonlyMap
  );
}
function createReactiveObject(target, isReadonly2, baseHandlers, collectionHandlers, proxyMap) {
  if (!isObject(target)) {
    return target;
  }
  if (target["__v_raw"] && !(isReadonly2 && target["__v_isReactive"])) {
    return target;
  }
  if (target["__v_skip"] || !Object.isExtensible(target)) {
    return target;
  }
  const existingProxy = proxyMap.get(target);
  if (existingProxy) {
    return existingProxy;
  }
  const targetType = targetTypeMap(toRawType(target));
  if (targetType === 0) {
    return target;
  }
  const proxy = new Proxy(
    target,
    targetType === 2 ? collectionHandlers : baseHandlers
  );
  proxyMap.set(target, proxy);
  return proxy;
}
// @__NO_SIDE_EFFECTS__
function isReactive(value) {
  if (/* @__PURE__ */ isReadonly(value)) {
    return /* @__PURE__ */ isReactive(value["__v_raw"]);
  }
  return !!(value && value["__v_isReactive"]);
}
// @__NO_SIDE_EFFECTS__
function isReadonly(value) {
  return !!(value && value["__v_isReadonly"]);
}
// @__NO_SIDE_EFFECTS__
function isShallow(value) {
  return !!(value && value["__v_isShallow"]);
}
// @__NO_SIDE_EFFECTS__
function isProxy(value) {
  return value ? !!value["__v_raw"] : false;
}
// @__NO_SIDE_EFFECTS__
function toRaw(observed) {
  const raw = observed && observed["__v_raw"];
  return raw ? /* @__PURE__ */ toRaw(raw) : observed;
}
function markRaw(value) {
  if (!hasOwn(value, "__v_skip") && Object.isExtensible(value)) {
    def(value, "__v_skip", true);
  }
  return value;
}
const toReactive = (value) => isObject(value) ? /* @__PURE__ */ reactive(value) : value;
const toReadonly = (value) => isObject(value) ? /* @__PURE__ */ readonly(value) : value;
// @__NO_SIDE_EFFECTS__
function isRef(r) {
  return r ? r["__v_isRef"] === true : false;
}
// @__NO_SIDE_EFFECTS__
function ref(value) {
  return createRef(value, false);
}
// @__NO_SIDE_EFFECTS__
function shallowRef(value) {
  return createRef(value, true);
}
function createRef(rawValue, shallow) {
  if (/* @__PURE__ */ isRef(rawValue)) {
    return rawValue;
  }
  return new RefImpl(rawValue, shallow);
}
class RefImpl {
  constructor(value, isShallow2) {
    this.dep = new Dep();
    this["__v_isRef"] = true;
    this["__v_isShallow"] = false;
    this._rawValue = isShallow2 ? value : /* @__PURE__ */ toRaw(value);
    this._value = isShallow2 ? value : toReactive(value);
    this["__v_isShallow"] = isShallow2;
  }
  get value() {
    {
      this.dep.track();
    }
    return this._value;
  }
  set value(newValue) {
    const oldValue = this._rawValue;
    const useDirectValue = this["__v_isShallow"] || /* @__PURE__ */ isShallow(newValue) || /* @__PURE__ */ isReadonly(newValue);
    newValue = useDirectValue ? newValue : /* @__PURE__ */ toRaw(newValue);
    if (hasChanged(newValue, oldValue)) {
      this._rawValue = newValue;
      this._value = useDirectValue ? newValue : toReactive(newValue);
      {
        this.dep.trigger();
      }
    }
  }
}
function unref(ref2) {
  return /* @__PURE__ */ isRef(ref2) ? ref2.value : ref2;
}
const shallowUnwrapHandlers = {
  get: (target, key, receiver) => key === "__v_raw" ? target : unref(Reflect.get(target, key, receiver)),
  set: (target, key, value, receiver) => {
    const oldValue = target[key];
    if (/* @__PURE__ */ isRef(oldValue) && !/* @__PURE__ */ isRef(value)) {
      oldValue.value = value;
      return true;
    } else {
      return Reflect.set(target, key, value, receiver);
    }
  }
};
function proxyRefs(objectWithRefs) {
  return /* @__PURE__ */ isReactive(objectWithRefs) ? objectWithRefs : new Proxy(objectWithRefs, shallowUnwrapHandlers);
}
class ComputedRefImpl {
  constructor(fn, setter, isSSR) {
    this.fn = fn;
    this.setter = setter;
    this._value = void 0;
    this.dep = new Dep(this);
    this.__v_isRef = true;
    this.deps = void 0;
    this.depsTail = void 0;
    this.flags = 16;
    this.globalVersion = globalVersion - 1;
    this.next = void 0;
    this.effect = this;
    this["__v_isReadonly"] = !setter;
    this.isSSR = isSSR;
  }
  /**
   * @internal
   */
  notify() {
    this.flags |= 16;
    if (!(this.flags & 8) && // avoid infinite self recursion
    activeSub !== this) {
      batch(this, true);
      return true;
    }
  }
  get value() {
    const link = this.dep.track();
    refreshComputed(this);
    if (link) {
      link.version = this.dep.version;
    }
    return this._value;
  }
  set value(newValue) {
    if (this.setter) {
      this.setter(newValue);
    }
  }
}
// @__NO_SIDE_EFFECTS__
function computed$1(getterOrOptions, debugOptions, isSSR = false) {
  let getter;
  let setter;
  if (isFunction(getterOrOptions)) {
    getter = getterOrOptions;
  } else {
    getter = getterOrOptions.get;
    setter = getterOrOptions.set;
  }
  const cRef = new ComputedRefImpl(getter, setter, isSSR);
  return cRef;
}
const INITIAL_WATCHER_VALUE = {};
const cleanupMap = /* @__PURE__ */ new WeakMap();
let activeWatcher = void 0;
function onWatcherCleanup(cleanupFn, failSilently = false, owner = activeWatcher) {
  if (owner) {
    let cleanups = cleanupMap.get(owner);
    if (!cleanups) cleanupMap.set(owner, cleanups = []);
    cleanups.push(cleanupFn);
  }
}
function watch$1(source, cb, options = EMPTY_OBJ) {
  const { immediate, deep, once, scheduler, augmentJob, call } = options;
  const reactiveGetter = (source2) => {
    if (deep) return source2;
    if (/* @__PURE__ */ isShallow(source2) || deep === false || deep === 0)
      return traverse(source2, 1);
    return traverse(source2);
  };
  let effect2;
  let getter;
  let cleanup;
  let boundCleanup;
  let forceTrigger = false;
  let isMultiSource = false;
  if (/* @__PURE__ */ isRef(source)) {
    getter = () => source.value;
    forceTrigger = /* @__PURE__ */ isShallow(source);
  } else if (/* @__PURE__ */ isReactive(source)) {
    getter = () => reactiveGetter(source);
    forceTrigger = true;
  } else if (isArray(source)) {
    isMultiSource = true;
    forceTrigger = source.some((s) => /* @__PURE__ */ isReactive(s) || /* @__PURE__ */ isShallow(s));
    getter = () => source.map((s) => {
      if (/* @__PURE__ */ isRef(s)) {
        return s.value;
      } else if (/* @__PURE__ */ isReactive(s)) {
        return reactiveGetter(s);
      } else if (isFunction(s)) {
        return call ? call(s, 2) : s();
      } else ;
    });
  } else if (isFunction(source)) {
    if (cb) {
      getter = call ? () => call(source, 2) : source;
    } else {
      getter = () => {
        if (cleanup) {
          pauseTracking();
          try {
            cleanup();
          } finally {
            resetTracking();
          }
        }
        const currentEffect = activeWatcher;
        activeWatcher = effect2;
        try {
          return call ? call(source, 3, [boundCleanup]) : source(boundCleanup);
        } finally {
          activeWatcher = currentEffect;
        }
      };
    }
  } else {
    getter = NOOP;
  }
  if (cb && deep) {
    const baseGetter = getter;
    const depth = deep === true ? Infinity : deep;
    getter = () => traverse(baseGetter(), depth);
  }
  const scope = getCurrentScope();
  const watchHandle = () => {
    effect2.stop();
    if (scope && scope.active) {
      remove(scope.effects, effect2);
    }
  };
  if (once && cb) {
    const _cb = cb;
    cb = (...args) => {
      const res = _cb(...args);
      watchHandle();
      return res;
    };
  }
  let oldValue = isMultiSource ? new Array(source.length).fill(INITIAL_WATCHER_VALUE) : INITIAL_WATCHER_VALUE;
  const job = (immediateFirstRun) => {
    if (!(effect2.flags & 1) || !effect2.dirty && !immediateFirstRun) {
      return;
    }
    if (cb) {
      const newValue = effect2.run();
      if (immediateFirstRun || deep || forceTrigger || (isMultiSource ? newValue.some((v, i) => hasChanged(v, oldValue[i])) : hasChanged(newValue, oldValue))) {
        if (cleanup) {
          cleanup();
        }
        const currentWatcher = activeWatcher;
        activeWatcher = effect2;
        try {
          const args = [
            newValue,
            // pass undefined as the old value when it's changed for the first time
            oldValue === INITIAL_WATCHER_VALUE ? void 0 : isMultiSource && oldValue[0] === INITIAL_WATCHER_VALUE ? [] : oldValue,
            boundCleanup
          ];
          oldValue = newValue;
          call ? call(cb, 3, args) : (
            // @ts-expect-error
            cb(...args)
          );
        } finally {
          activeWatcher = currentWatcher;
        }
      }
    } else {
      effect2.run();
    }
  };
  if (augmentJob) {
    augmentJob(job);
  }
  effect2 = new ReactiveEffect(getter);
  effect2.scheduler = scheduler ? () => scheduler(job, false) : job;
  boundCleanup = (fn) => onWatcherCleanup(fn, false, effect2);
  cleanup = effect2.onStop = () => {
    const cleanups = cleanupMap.get(effect2);
    if (cleanups) {
      if (call) {
        call(cleanups, 4);
      } else {
        for (const cleanup2 of cleanups) cleanup2();
      }
      cleanupMap.delete(effect2);
    }
  };
  if (cb) {
    if (immediate) {
      job(true);
    } else {
      oldValue = effect2.run();
    }
  } else if (scheduler) {
    scheduler(job.bind(null, true), true);
  } else {
    effect2.run();
  }
  watchHandle.pause = effect2.pause.bind(effect2);
  watchHandle.resume = effect2.resume.bind(effect2);
  watchHandle.stop = watchHandle;
  return watchHandle;
}
function traverse(value, depth = Infinity, seen) {
  if (depth <= 0 || !isObject(value) || value["__v_skip"]) {
    return value;
  }
  seen = seen || /* @__PURE__ */ new Map();
  if ((seen.get(value) || 0) >= depth) {
    return value;
  }
  seen.set(value, depth);
  depth--;
  if (/* @__PURE__ */ isRef(value)) {
    traverse(value.value, depth, seen);
  } else if (isArray(value)) {
    for (let i = 0; i < value.length; i++) {
      traverse(value[i], depth, seen);
    }
  } else if (isSet(value) || isMap(value)) {
    value.forEach((v) => {
      traverse(v, depth, seen);
    });
  } else if (isPlainObject(value)) {
    for (const key in value) {
      traverse(value[key], depth, seen);
    }
    for (const key of Object.getOwnPropertySymbols(value)) {
      if (Object.prototype.propertyIsEnumerable.call(value, key)) {
        traverse(value[key], depth, seen);
      }
    }
  }
  return value;
}
const stack = [];
let isWarning = false;
function warn$1(msg, ...args) {
  if (isWarning) return;
  isWarning = true;
  pauseTracking();
  const instance = stack.length ? stack[stack.length - 1].component : null;
  const appWarnHandler = instance && instance.appContext.config.warnHandler;
  const trace = getComponentTrace();
  if (appWarnHandler) {
    callWithErrorHandling(
      appWarnHandler,
      instance,
      11,
      [
        // eslint-disable-next-line no-restricted-syntax
        msg + args.map((a) => {
          var _a, _b;
          return (_b = (_a = a.toString) == null ? void 0 : _a.call(a)) != null ? _b : JSON.stringify(a);
        }).join(""),
        instance && instance.proxy,
        trace.map(
          ({ vnode }) => `at <${formatComponentName(instance, vnode.type)}>`
        ).join("\n"),
        trace
      ]
    );
  } else {
    const warnArgs = [`[Vue warn]: ${msg}`, ...args];
    if (trace.length && // avoid spamming console during tests
    true) {
      warnArgs.push(`
`, ...formatTrace(trace));
    }
    console.warn(...warnArgs);
  }
  resetTracking();
  isWarning = false;
}
function getComponentTrace() {
  let currentVNode = stack[stack.length - 1];
  if (!currentVNode) {
    return [];
  }
  const normalizedStack = [];
  while (currentVNode) {
    const last = normalizedStack[0];
    if (last && last.vnode === currentVNode) {
      last.recurseCount++;
    } else {
      normalizedStack.push({
        vnode: currentVNode,
        recurseCount: 0
      });
    }
    const parentInstance = currentVNode.component && currentVNode.component.parent;
    currentVNode = parentInstance && parentInstance.vnode;
  }
  return normalizedStack;
}
function formatTrace(trace) {
  const logs = [];
  trace.forEach((entry, i) => {
    logs.push(...i === 0 ? [] : [`
`], ...formatTraceEntry(entry));
  });
  return logs;
}
function formatTraceEntry({ vnode, recurseCount }) {
  const postfix = recurseCount > 0 ? `... (${recurseCount} recursive calls)` : ``;
  const isRoot = vnode.component ? vnode.component.parent == null : false;
  const open = ` at <${formatComponentName(
    vnode.component,
    vnode.type,
    isRoot
  )}`;
  const close = `>` + postfix;
  return vnode.props ? [open, ...formatProps(vnode.props), close] : [open + close];
}
function formatProps(props) {
  const res = [];
  const keys = Object.keys(props);
  keys.slice(0, 3).forEach((key) => {
    res.push(...formatProp(key, props[key]));
  });
  if (keys.length > 3) {
    res.push(` ...`);
  }
  return res;
}
function formatProp(key, value, raw) {
  if (isString(value)) {
    value = JSON.stringify(value);
    return raw ? value : [`${key}=${value}`];
  } else if (typeof value === "number" || typeof value === "boolean" || value == null) {
    return raw ? value : [`${key}=${value}`];
  } else if (/* @__PURE__ */ isRef(value)) {
    value = formatProp(key, /* @__PURE__ */ toRaw(value.value), true);
    return raw ? value : [`${key}=Ref<`, value, `>`];
  } else if (isFunction(value)) {
    return [`${key}=fn${value.name ? `<${value.name}>` : ``}`];
  } else {
    value = /* @__PURE__ */ toRaw(value);
    return raw ? value : [`${key}=`, value];
  }
}
function callWithErrorHandling(fn, instance, type, args) {
  try {
    return args ? fn(...args) : fn();
  } catch (err) {
    handleError(err, instance, type);
  }
}
function callWithAsyncErrorHandling(fn, instance, type, args) {
  if (isFunction(fn)) {
    const res = callWithErrorHandling(fn, instance, type, args);
    if (res && isPromise(res)) {
      res.catch((err) => {
        handleError(err, instance, type);
      });
    }
    return res;
  }
  if (isArray(fn)) {
    const values = [];
    for (let i = 0; i < fn.length; i++) {
      values.push(callWithAsyncErrorHandling(fn[i], instance, type, args));
    }
    return values;
  }
}
function handleError(err, instance, type, throwInDev = true) {
  const contextVNode = instance ? instance.vnode : null;
  const { errorHandler, throwUnhandledErrorInProduction } = instance && instance.appContext.config || EMPTY_OBJ;
  if (instance) {
    let cur = instance.parent;
    const exposedInstance = instance.proxy;
    const errorInfo = `https://vuejs.org/error-reference/#runtime-${type}`;
    while (cur) {
      const errorCapturedHooks = cur.ec;
      if (errorCapturedHooks) {
        for (let i = 0; i < errorCapturedHooks.length; i++) {
          if (errorCapturedHooks[i](err, exposedInstance, errorInfo) === false) {
            return;
          }
        }
      }
      cur = cur.parent;
    }
    if (errorHandler) {
      pauseTracking();
      callWithErrorHandling(errorHandler, null, 10, [
        err,
        exposedInstance,
        errorInfo
      ]);
      resetTracking();
      return;
    }
  }
  logError(err, type, contextVNode, throwInDev, throwUnhandledErrorInProduction);
}
function logError(err, type, contextVNode, throwInDev = true, throwInProd = false) {
  if (throwInProd) {
    throw err;
  } else {
    console.error(err);
  }
}
const queue = [];
let flushIndex = -1;
const pendingPostFlushCbs = [];
let activePostFlushCbs = null;
let postFlushIndex = 0;
const resolvedPromise = /* @__PURE__ */ Promise.resolve();
let currentFlushPromise = null;
function nextTick(fn) {
  const p2 = currentFlushPromise || resolvedPromise;
  return fn ? p2.then(this ? fn.bind(this) : fn) : p2;
}
function findInsertionIndex(id) {
  let start = flushIndex + 1;
  let end = queue.length;
  while (start < end) {
    const middle = start + end >>> 1;
    const middleJob = queue[middle];
    const middleJobId = getId(middleJob);
    if (middleJobId < id || middleJobId === id && middleJob.flags & 2) {
      start = middle + 1;
    } else {
      end = middle;
    }
  }
  return start;
}
function queueJob(job) {
  if (!(job.flags & 1)) {
    const jobId = getId(job);
    const lastJob = queue[queue.length - 1];
    if (!lastJob || // fast path when the job id is larger than the tail
    !(job.flags & 2) && jobId >= getId(lastJob)) {
      queue.push(job);
    } else {
      queue.splice(findInsertionIndex(jobId), 0, job);
    }
    job.flags |= 1;
    queueFlush();
  }
}
function queueFlush() {
  if (!currentFlushPromise) {
    currentFlushPromise = resolvedPromise.then(flushJobs);
  }
}
function queuePostFlushCb(cb) {
  if (!isArray(cb)) {
    if (activePostFlushCbs && cb.id === -1) {
      activePostFlushCbs.splice(postFlushIndex + 1, 0, cb);
    } else if (!(cb.flags & 1)) {
      pendingPostFlushCbs.push(cb);
      cb.flags |= 1;
    }
  } else {
    for (let i = 0; i < cb.length; i++) {
      pendingPostFlushCbs.push(cb[i]);
    }
  }
  queueFlush();
}
function flushPreFlushCbs(instance, seen, i = flushIndex + 1) {
  for (; i < queue.length; i++) {
    const cb = queue[i];
    if (cb && cb.flags & 2) {
      if (instance && cb.id !== instance.uid) {
        continue;
      }
      queue.splice(i, 1);
      i--;
      if (cb.flags & 4) {
        cb.flags &= -2;
      }
      cb();
      if (!(cb.flags & 4)) {
        cb.flags &= -2;
      }
    }
  }
}
function flushPostFlushCbs(seen) {
  if (pendingPostFlushCbs.length) {
    const deduped = [...new Set(pendingPostFlushCbs)].sort(
      (a, b) => getId(a) - getId(b)
    );
    pendingPostFlushCbs.length = 0;
    if (activePostFlushCbs) {
      for (let i = 0; i < deduped.length; i++) {
        activePostFlushCbs.push(deduped[i]);
      }
      return;
    }
    activePostFlushCbs = deduped;
    for (postFlushIndex = 0; postFlushIndex < activePostFlushCbs.length; postFlushIndex++) {
      const cb = activePostFlushCbs[postFlushIndex];
      if (cb.flags & 4) {
        cb.flags &= -2;
      }
      if (!(cb.flags & 8)) cb();
      cb.flags &= -2;
    }
    activePostFlushCbs = null;
    postFlushIndex = 0;
  }
}
const getId = (job) => job.id == null ? job.flags & 2 ? -1 : Infinity : job.id;
function flushJobs(seen) {
  try {
    for (flushIndex = 0; flushIndex < queue.length; flushIndex++) {
      const job = queue[flushIndex];
      if (job && !(job.flags & 8)) {
        if (false) ;
        if (job.flags & 4) {
          job.flags &= ~1;
        }
        callWithErrorHandling(
          job,
          job.i,
          job.i ? 15 : 14
        );
        if (!(job.flags & 4)) {
          job.flags &= ~1;
        }
      }
    }
  } finally {
    for (; flushIndex < queue.length; flushIndex++) {
      const job = queue[flushIndex];
      if (job) {
        job.flags &= -2;
      }
    }
    flushIndex = -1;
    queue.length = 0;
    flushPostFlushCbs();
    currentFlushPromise = null;
    if (queue.length || pendingPostFlushCbs.length) {
      flushJobs();
    }
  }
}
let currentRenderingInstance = null;
let currentScopeId = null;
function setCurrentRenderingInstance(instance) {
  const prev = currentRenderingInstance;
  currentRenderingInstance = instance;
  currentScopeId = instance && instance.type.__scopeId || null;
  return prev;
}
function withCtx(fn, ctx = currentRenderingInstance, isNonScopedSlot) {
  if (!ctx) return fn;
  if (fn._n) {
    return fn;
  }
  const renderFnWithContext = (...args) => {
    if (renderFnWithContext._d) {
      setBlockTracking(-1);
    }
    const prevInstance = setCurrentRenderingInstance(ctx);
    const prevStackSize = blockStack.length;
    let res;
    try {
      res = fn(...args);
    } finally {
      for (let i = blockStack.length; i > prevStackSize; i--) closeBlock();
      setCurrentRenderingInstance(prevInstance);
      if (renderFnWithContext._d) {
        setBlockTracking(1);
      }
    }
    return res;
  };
  renderFnWithContext._n = true;
  renderFnWithContext._c = true;
  renderFnWithContext._d = true;
  return renderFnWithContext;
}
function withDirectives(vnode, directives) {
  if (currentRenderingInstance === null) {
    return vnode;
  }
  const instance = getComponentPublicInstance(currentRenderingInstance);
  const bindings = vnode.dirs || (vnode.dirs = []);
  for (let i = 0; i < directives.length; i++) {
    let [dir, value, arg, modifiers = EMPTY_OBJ] = directives[i];
    if (dir) {
      if (isFunction(dir)) {
        dir = {
          mounted: dir,
          updated: dir
        };
      }
      if (dir.deep) {
        traverse(value);
      }
      bindings.push({
        dir,
        instance,
        value,
        oldValue: void 0,
        arg,
        modifiers
      });
    }
  }
  return vnode;
}
function invokeDirectiveHook(vnode, prevVNode, instance, name) {
  const bindings = vnode.dirs;
  const oldBindings = prevVNode && prevVNode.dirs;
  for (let i = 0; i < bindings.length; i++) {
    const binding = bindings[i];
    if (oldBindings) {
      binding.oldValue = oldBindings[i].value;
    }
    let hook = binding.dir[name];
    if (hook) {
      pauseTracking();
      callWithAsyncErrorHandling(hook, instance, 8, [
        vnode.el,
        binding,
        vnode,
        prevVNode
      ]);
      resetTracking();
    }
  }
}
function inject(key, defaultValue, treatDefaultAsFactory = false) {
  const instance = getCurrentInstance();
  if (instance || currentApp) {
    let provides = currentApp ? currentApp._context.provides : instance ? instance.parent == null || instance.ce ? instance.vnode.appContext && instance.vnode.appContext.provides : instance.parent.provides : void 0;
    if (provides && key in provides) {
      return provides[key];
    } else if (arguments.length > 1) {
      return treatDefaultAsFactory && isFunction(defaultValue) ? defaultValue.call(instance && instance.proxy) : defaultValue;
    } else ;
  }
}
const ssrContextKey = /* @__PURE__ */ Symbol.for("v-scx");
const useSSRContext = () => {
  {
    const ctx = inject(ssrContextKey);
    return ctx;
  }
};
function watch(source, cb, options) {
  return doWatch(source, cb, options);
}
function doWatch(source, cb, options = EMPTY_OBJ) {
  const { immediate, deep, flush, once } = options;
  const baseWatchOptions = extend({}, options);
  const runsImmediately = cb && immediate || !cb && flush !== "post";
  let ssrCleanup;
  if (isInSSRComponentSetup) {
    if (flush === "sync") {
      const ctx = useSSRContext();
      ssrCleanup = ctx.__watcherHandles || (ctx.__watcherHandles = []);
    } else if (!runsImmediately) {
      const watchStopHandle = () => {
      };
      watchStopHandle.stop = NOOP;
      watchStopHandle.resume = NOOP;
      watchStopHandle.pause = NOOP;
      return watchStopHandle;
    }
  }
  const instance = currentInstance;
  baseWatchOptions.call = (fn, type, args) => callWithAsyncErrorHandling(fn, instance, type, args);
  let isPre = false;
  if (flush === "post") {
    baseWatchOptions.scheduler = (job) => {
      queuePostRenderEffect(job, instance && instance.suspense);
    };
  } else if (flush !== "sync") {
    isPre = true;
    baseWatchOptions.scheduler = (job, isFirstRun) => {
      if (isFirstRun) {
        job();
      } else {
        queueJob(job);
      }
    };
  }
  baseWatchOptions.augmentJob = (job) => {
    if (cb) {
      job.flags |= 4;
    }
    if (isPre) {
      job.flags |= 2;
      if (instance) {
        job.id = instance.uid;
        job.i = instance;
      }
    }
  };
  const watchHandle = watch$1(source, cb, baseWatchOptions);
  if (isInSSRComponentSetup) {
    if (ssrCleanup) {
      ssrCleanup.push(watchHandle);
    } else if (runsImmediately) {
      watchHandle();
    }
  }
  return watchHandle;
}
const pendingMounts = /* @__PURE__ */ new WeakMap();
const TeleportEndKey = /* @__PURE__ */ Symbol("_vte");
const isTeleport = (type) => type.__isTeleport;
const isTeleportDisabled = (props) => props && (props.disabled || props.disabled === "");
const isTeleportDeferred = (props) => props && (props.defer || props.defer === "");
const isTargetSVG = (target) => typeof SVGElement !== "undefined" && target instanceof SVGElement;
const isTargetMathML = (target) => typeof MathMLElement === "function" && target instanceof MathMLElement;
const resolveTarget = (props, select) => {
  const targetSelector = props && props.to;
  if (isString(targetSelector)) {
    if (!select) {
      return null;
    } else {
      const target = select(targetSelector);
      return target;
    }
  } else {
    return targetSelector;
  }
};
const TeleportImpl = {
  name: "Teleport",
  __isTeleport: true,
  process(n1, n2, container, anchor, parentComponent, parentSuspense, namespace, slotScopeIds, optimized, internals) {
    const {
      mc: mountChildren,
      pc: patchChildren,
      pbc: patchBlockChildren,
      o: { insert, querySelector, createText, createComment, parentNode }
    } = internals;
    const disabled = isTeleportDisabled(n2.props);
    let { dynamicChildren } = n2;
    const mount = (vnode, container2, anchor2) => {
      if (vnode.shapeFlag & 16) {
        mountChildren(
          vnode.children,
          container2,
          anchor2,
          parentComponent,
          parentSuspense,
          namespace,
          slotScopeIds,
          optimized
        );
      }
    };
    const mountToTarget = (vnode = n2) => {
      const disabled2 = isTeleportDisabled(vnode.props);
      const target = vnode.target = resolveTarget(vnode.props, querySelector);
      const targetAnchor = prepareAnchor(target, vnode, createText, insert);
      if (target) {
        if (namespace !== "svg" && isTargetSVG(target)) {
          namespace = "svg";
        } else if (namespace !== "mathml" && isTargetMathML(target)) {
          namespace = "mathml";
        }
        if (parentComponent && parentComponent.isCE) {
          (parentComponent.ce._teleportTargets || (parentComponent.ce._teleportTargets = /* @__PURE__ */ new Set())).add(target);
        }
        if (!disabled2) {
          mount(vnode, target, targetAnchor);
          updateCssVars(vnode, false);
        }
      }
    };
    const queuePendingMount = (vnode) => {
      const mountJob = () => {
        if (pendingMounts.get(vnode) !== mountJob) return;
        pendingMounts.delete(vnode);
        if (isTeleportDisabled(vnode.props)) {
          const mountContainer = parentNode(vnode.el) || container;
          mount(vnode, mountContainer, vnode.anchor);
          updateCssVars(vnode, true);
        }
        mountToTarget(vnode);
      };
      pendingMounts.set(vnode, mountJob);
      queuePostRenderEffect(mountJob, parentSuspense);
    };
    if (n1 == null) {
      const placeholder = n2.el = createText("");
      const mainAnchor = n2.anchor = createText("");
      insert(placeholder, container, anchor);
      insert(mainAnchor, container, anchor);
      if (isTeleportDeferred(n2.props) || parentSuspense && parentSuspense.pendingBranch) {
        queuePendingMount(n2);
        return;
      }
      if (disabled) {
        mount(n2, container, mainAnchor);
        updateCssVars(n2, true);
      }
      mountToTarget();
    } else {
      n2.el = n1.el;
      const mainAnchor = n2.anchor = n1.anchor;
      const pendingMount = pendingMounts.get(n1);
      if (pendingMount) {
        pendingMount.flags |= 8;
        pendingMounts.delete(n1);
        queuePendingMount(n2);
        return;
      }
      n2.targetStart = n1.targetStart;
      const target = n2.target = n1.target;
      const targetAnchor = n2.targetAnchor = n1.targetAnchor;
      const wasDisabled = isTeleportDisabled(n1.props);
      const currentContainer = wasDisabled ? container : target;
      const currentAnchor = wasDisabled ? mainAnchor : targetAnchor;
      if (namespace === "svg" || isTargetSVG(target)) {
        namespace = "svg";
      } else if (namespace === "mathml" || isTargetMathML(target)) {
        namespace = "mathml";
      }
      if (dynamicChildren) {
        patchBlockChildren(
          n1.dynamicChildren,
          dynamicChildren,
          currentContainer,
          parentComponent,
          parentSuspense,
          namespace,
          slotScopeIds
        );
        traverseStaticChildren(n1, n2, true);
      } else if (!optimized) {
        patchChildren(
          n1,
          n2,
          currentContainer,
          currentAnchor,
          parentComponent,
          parentSuspense,
          namespace,
          slotScopeIds,
          false
        );
      }
      if (disabled) {
        if (!wasDisabled) {
          moveTeleport(
            n2,
            container,
            mainAnchor,
            internals,
            1
          );
        } else {
          if (n2.props && n1.props && n2.props.to !== n1.props.to) {
            n2.props.to = n1.props.to;
          }
        }
      } else {
        if ((n2.props && n2.props.to) !== (n1.props && n1.props.to)) {
          const nextTarget = resolveTarget(n2.props, querySelector);
          if (nextTarget) {
            n2.target = nextTarget;
            moveTeleport(
              n2,
              nextTarget,
              null,
              internals,
              0
            );
          }
        } else if (wasDisabled) {
          moveTeleport(
            n2,
            target,
            targetAnchor,
            internals,
            1
          );
        }
      }
      updateCssVars(n2, disabled);
    }
  },
  remove(vnode, parentComponent, parentSuspense, { um: unmount, o: { remove: hostRemove } }, doRemove) {
    const {
      shapeFlag,
      children,
      anchor,
      targetStart,
      targetAnchor,
      target,
      props
    } = vnode;
    const disabled = isTeleportDisabled(props);
    const shouldRemove = doRemove || !disabled;
    const pendingMount = pendingMounts.get(vnode);
    if (pendingMount) {
      pendingMount.flags |= 8;
      pendingMounts.delete(vnode);
    }
    if (target) {
      hostRemove(targetStart);
      hostRemove(targetAnchor);
    }
    doRemove && hostRemove(anchor);
    if (!pendingMount && (disabled || target) && shapeFlag & 16) {
      for (let i = 0; i < children.length; i++) {
        const child = children[i];
        unmount(
          child,
          parentComponent,
          parentSuspense,
          shouldRemove,
          !!child.dynamicChildren
        );
      }
    }
  },
  move: moveTeleport,
  hydrate: hydrateTeleport
};
function moveTeleport(vnode, container, parentAnchor, { o: { insert }, m: move }, moveType = 2) {
  if (moveType === 0) {
    insert(vnode.targetAnchor, container, parentAnchor);
  }
  const { el, anchor, shapeFlag, children, props } = vnode;
  const isReorder = moveType === 2;
  if (isReorder) {
    insert(el, container, parentAnchor);
  }
  if (!pendingMounts.has(vnode) && (!isReorder || isTeleportDisabled(props))) {
    if (shapeFlag & 16) {
      for (let i = 0; i < children.length; i++) {
        move(
          children[i],
          container,
          parentAnchor,
          2
        );
      }
    }
  }
  if (isReorder) {
    insert(anchor, container, parentAnchor);
  }
}
function hydrateTeleport(node, vnode, parentComponent, parentSuspense, slotScopeIds, optimized, {
  o: { nextSibling, parentNode, querySelector, insert, createText }
}, hydrateChildren) {
  function hydrateAnchor(target2, targetNode) {
    let targetAnchor = targetNode;
    while (targetAnchor) {
      if (targetAnchor && targetAnchor.nodeType === 8) {
        if (targetAnchor.data === "teleport start anchor") {
          vnode.targetStart = targetAnchor;
        } else if (targetAnchor.data === "teleport anchor") {
          vnode.targetAnchor = targetAnchor;
          target2._lpa = vnode.targetAnchor && nextSibling(vnode.targetAnchor);
          break;
        }
      }
      targetAnchor = nextSibling(targetAnchor);
    }
  }
  function hydrateDisabledTeleport(node2, vnode2) {
    vnode2.anchor = hydrateChildren(
      nextSibling(node2),
      vnode2,
      parentNode(node2),
      parentComponent,
      parentSuspense,
      slotScopeIds,
      optimized
    );
  }
  const target = vnode.target = resolveTarget(
    vnode.props,
    querySelector
  );
  const disabled = isTeleportDisabled(vnode.props);
  if (target) {
    const targetNode = target._lpa || target.firstChild;
    if (vnode.shapeFlag & 16) {
      if (disabled) {
        hydrateDisabledTeleport(node, vnode);
        hydrateAnchor(target, targetNode);
        if (!vnode.targetAnchor) {
          prepareAnchor(
            target,
            vnode,
            createText,
            insert,
            // if target is the same as the main view, insert anchors before current node
            // to avoid hydrating mismatch
            parentNode(node) === target ? node : null
          );
        }
      } else {
        vnode.anchor = nextSibling(node);
        hydrateAnchor(target, targetNode);
        if (!vnode.targetAnchor) {
          prepareAnchor(target, vnode, createText, insert);
        }
        hydrateChildren(
          targetNode && nextSibling(targetNode),
          vnode,
          target,
          parentComponent,
          parentSuspense,
          slotScopeIds,
          optimized
        );
      }
    }
    updateCssVars(vnode, disabled);
  } else if (disabled) {
    if (vnode.shapeFlag & 16) {
      hydrateDisabledTeleport(node, vnode);
      vnode.targetStart = node;
      vnode.targetAnchor = nextSibling(node);
    }
  }
  return vnode.anchor && nextSibling(vnode.anchor);
}
const Teleport = TeleportImpl;
function updateCssVars(vnode, isDisabled) {
  const ctx = vnode.ctx;
  if (ctx && ctx.ut) {
    let node, anchor;
    if (isDisabled) {
      node = vnode.el;
      anchor = vnode.anchor;
    } else {
      node = vnode.targetStart;
      anchor = vnode.targetAnchor;
    }
    while (node && node !== anchor) {
      if (node.nodeType === 1) node.setAttribute("data-v-owner", ctx.uid);
      node = node.nextSibling;
    }
    ctx.ut();
  }
}
function prepareAnchor(target, vnode, createText, insert, anchor = null) {
  const targetStart = vnode.targetStart = createText("");
  const targetAnchor = vnode.targetAnchor = createText("");
  targetStart[TeleportEndKey] = targetAnchor;
  if (target) {
    insert(targetStart, target, anchor);
    insert(targetAnchor, target, anchor);
  }
  return targetAnchor;
}
const leaveCbKey = /* @__PURE__ */ Symbol("_leaveCb");
function findNonCommentChild(children) {
  let child = children[0];
  if (children.length > 1) {
    for (const c of children) {
      if (c.type !== Comment) {
        child = c;
        break;
      }
    }
  }
  return child;
}
function getInnerChild$1(vnode) {
  if (!isKeepAlive(vnode)) {
    if (isTeleport(vnode.type) && vnode.children) {
      return findNonCommentChild(vnode.children);
    }
    return vnode;
  }
  if (vnode.component) {
    return vnode.component.subTree;
  }
  const { shapeFlag, children } = vnode;
  if (children) {
    if (shapeFlag & 16) {
      return children[0];
    }
    if (shapeFlag & 32 && isFunction(children.default)) {
      return children.default();
    }
  }
}
function setTransitionHooks(vnode, hooks) {
  if (vnode.shapeFlag & 6 && vnode.component) {
    vnode.transition = hooks;
    const subTree = vnode.component.subTree;
    setTransitionHooks(
      isTeleport(subTree.type) ? getInnerChild$1(subTree) || subTree : subTree,
      hooks
    );
  } else if (vnode.shapeFlag & 128) {
    vnode.ssContent.transition = hooks.clone(vnode.ssContent);
    vnode.ssFallback.transition = hooks.clone(vnode.ssFallback);
  } else {
    vnode.transition = hooks;
  }
}
// @__NO_SIDE_EFFECTS__
function defineComponent(options, extraOptions) {
  return isFunction(options) ? (
    // #8236: extend call and options.name access are considered side-effects
    // by Rollup, so we have to wrap it in a pure-annotated IIFE.
    /* @__PURE__ */ (() => extend({ name: options.name }, extraOptions, { setup: options }))()
  ) : options;
}
function markAsyncBoundary(instance) {
  instance.ids = [instance.ids[0] + instance.ids[2]++ + "-", 0, 0];
}
function isTemplateRefKey(refs, key) {
  let desc;
  return !!((desc = Object.getOwnPropertyDescriptor(refs, key)) && !desc.configurable);
}
const pendingSetRefMap = /* @__PURE__ */ new WeakMap();
function setRef(rawRef, oldRawRef, parentSuspense, vnode, isUnmount = false) {
  if (isArray(rawRef)) {
    rawRef.forEach(
      (r, i) => setRef(
        r,
        oldRawRef && (isArray(oldRawRef) ? oldRawRef[i] : oldRawRef),
        parentSuspense,
        vnode,
        isUnmount
      )
    );
    return;
  }
  if (isAsyncWrapper(vnode) && !isUnmount) {
    if (vnode.shapeFlag & 512 && vnode.type.__asyncResolved && vnode.component.subTree.component) {
      setRef(rawRef, oldRawRef, parentSuspense, vnode.component.subTree);
    }
    return;
  }
  const refValue = vnode.shapeFlag & 4 ? getComponentPublicInstance(vnode.component) : vnode.el;
  const value = isUnmount ? null : refValue;
  const { i: owner, r: ref3 } = rawRef;
  const oldRef = oldRawRef && oldRawRef.r;
  const refs = owner.refs === EMPTY_OBJ ? owner.refs = {} : owner.refs;
  const setupState = owner.setupState;
  const rawSetupState = /* @__PURE__ */ toRaw(setupState);
  const canSetSetupRef = setupState === EMPTY_OBJ ? NO : (key) => {
    if (isTemplateRefKey(refs, key)) {
      return false;
    }
    return hasOwn(rawSetupState, key);
  };
  const canSetRef = (ref22, key) => {
    if (key && isTemplateRefKey(refs, key)) {
      return false;
    }
    return true;
  };
  if (oldRef != null && oldRef !== ref3) {
    invalidatePendingSetRef(oldRawRef);
    if (isString(oldRef)) {
      refs[oldRef] = null;
      if (canSetSetupRef(oldRef)) {
        setupState[oldRef] = null;
      }
    } else if (/* @__PURE__ */ isRef(oldRef)) {
      const oldRawRefAtom = oldRawRef;
      if (canSetRef(oldRef, oldRawRefAtom.k)) {
        oldRef.value = null;
      }
      if (oldRawRefAtom.k) refs[oldRawRefAtom.k] = null;
    }
  }
  if (isFunction(ref3)) {
    callWithErrorHandling(ref3, owner, 12, [value, refs]);
  } else {
    const _isString = isString(ref3);
    const _isRef = /* @__PURE__ */ isRef(ref3);
    if (_isString || _isRef) {
      const doSet = () => {
        if (rawRef.f) {
          const existing = _isString ? canSetSetupRef(ref3) ? setupState[ref3] : refs[ref3] : canSetRef() || !rawRef.k ? ref3.value : refs[rawRef.k];
          if (isUnmount) {
            isArray(existing) && remove(existing, refValue);
          } else {
            if (!isArray(existing)) {
              if (_isString) {
                refs[ref3] = [refValue];
                if (canSetSetupRef(ref3)) {
                  setupState[ref3] = refs[ref3];
                }
              } else {
                const newVal = [refValue];
                if (canSetRef(ref3, rawRef.k)) {
                  ref3.value = newVal;
                }
                if (rawRef.k) refs[rawRef.k] = newVal;
              }
            } else if (!existing.includes(refValue)) {
              existing.push(refValue);
            }
          }
        } else if (_isString) {
          refs[ref3] = value;
          if (canSetSetupRef(ref3)) {
            setupState[ref3] = value;
          }
        } else if (_isRef) {
          if (canSetRef(ref3, rawRef.k)) {
            ref3.value = value;
          }
          if (rawRef.k) refs[rawRef.k] = value;
        } else ;
      };
      if (value) {
        const job = () => {
          doSet();
          pendingSetRefMap.delete(rawRef);
        };
        job.id = -1;
        pendingSetRefMap.set(rawRef, job);
        queuePostRenderEffect(job, parentSuspense);
      } else {
        invalidatePendingSetRef(rawRef);
        doSet();
      }
    }
  }
}
function invalidatePendingSetRef(rawRef) {
  const pendingSetRef = pendingSetRefMap.get(rawRef);
  if (pendingSetRef) {
    pendingSetRef.flags |= 8;
    pendingSetRefMap.delete(rawRef);
  }
}
getGlobalThis().requestIdleCallback || ((cb) => setTimeout(cb, 1));
getGlobalThis().cancelIdleCallback || ((id) => clearTimeout(id));
const isAsyncWrapper = (i) => !!i.type.__asyncLoader;
const isKeepAlive = (vnode) => vnode.type.__isKeepAlive;
function injectHook(type, hook, target = currentInstance, prepend = false) {
  if (target) {
    const hooks = target[type] || (target[type] = []);
    const wrappedHook = hook.__weh || (hook.__weh = (...args) => {
      pauseTracking();
      const reset = setCurrentInstance(target);
      const res = callWithAsyncErrorHandling(hook, target, type, args);
      reset();
      resetTracking();
      return res;
    });
    if (prepend) {
      hooks.unshift(wrappedHook);
    } else {
      hooks.push(wrappedHook);
    }
    return wrappedHook;
  }
}
const createHook = (lifecycle) => (hook, target = currentInstance) => {
  if (!isInSSRComponentSetup || lifecycle === "sp") {
    injectHook(lifecycle, (...args) => hook(...args), target);
  }
};
const onMounted = createHook("m");
const onBeforeUnmount = createHook(
  "bum"
);
const NULL_DYNAMIC_COMPONENT = /* @__PURE__ */ Symbol.for("v-ndc");
function renderList(source, renderItem, cache, index) {
  let ret;
  const cached = cache;
  const sourceIsArray = isArray(source);
  if (sourceIsArray || isString(source)) {
    const sourceIsReactiveArray = sourceIsArray && /* @__PURE__ */ isReactive(source);
    let needsWrap = false;
    let isReadonlySource = false;
    if (sourceIsReactiveArray) {
      needsWrap = !/* @__PURE__ */ isShallow(source);
      isReadonlySource = /* @__PURE__ */ isReadonly(source);
      source = shallowReadArray(source);
    }
    ret = new Array(source.length);
    for (let i = 0, l = source.length; i < l; i++) {
      ret[i] = renderItem(
        needsWrap ? isReadonlySource ? toReadonly(toReactive(source[i])) : toReactive(source[i]) : source[i],
        i,
        void 0,
        cached
      );
    }
  } else if (typeof source === "number") {
    {
      ret = new Array(source);
      for (let i = 0; i < source; i++) {
        ret[i] = renderItem(i + 1, i, void 0, cached);
      }
    }
  } else if (isObject(source)) {
    if (source[Symbol.iterator]) {
      ret = Array.from(
        source,
        (item, i) => renderItem(item, i, void 0, cached)
      );
    } else {
      const keys = Object.keys(source);
      ret = new Array(keys.length);
      for (let i = 0, l = keys.length; i < l; i++) {
        const key = keys[i];
        ret[i] = renderItem(source[key], key, i, cached);
      }
    }
  } else {
    ret = [];
  }
  return ret;
}
function renderSlot(slots, name, props, fallback, noSlotted, branchKey) {
  if (props == null) props = {};
  if (currentRenderingInstance.ce || currentRenderingInstance.parent && isAsyncWrapper(currentRenderingInstance.parent) && currentRenderingInstance.parent.ce) {
    const slotProps = props;
    const hasProps = Object.keys(slotProps).length > 0;
    return openBlock(), createBlock(
      Fragment,
      null,
      [createVNode("slot", slotProps, fallback)],
      hasProps ? -2 : 64
    );
  }
  let slot = slots[name];
  if (slot && slot._c) {
    slot._d = false;
  }
  const prevStackSize = blockStack.length;
  openBlock();
  let rendered;
  try {
    const validSlotContent = slot && ensureValidVNode(slot(props));
    const slotKey = props.key || branchKey || // slot content array of a dynamic conditional slot may have a branch
    // key attached in the `createSlots` helper, respect that
    validSlotContent && validSlotContent.key;
    rendered = createBlock(
      Fragment,
      {
        key: (slotKey && !isSymbol(slotKey) ? slotKey : `_${name}`) + // #7256 force differentiate fallback content from actual content
        (!validSlotContent && fallback ? "_fb" : "")
      },
      validSlotContent || (fallback ? fallback() : []),
      validSlotContent && slots._ === 1 ? 64 : -2
    );
  } catch (err) {
    for (let i = blockStack.length; i > prevStackSize; i--) closeBlock();
    throw err;
  } finally {
    if (slot && slot._c) {
      slot._d = true;
    }
  }
  if (rendered.scopeId) {
    rendered.slotScopeIds = [rendered.scopeId + "-s"];
  }
  return rendered;
}
function ensureValidVNode(vnodes) {
  return vnodes.some((child) => {
    if (!isVNode(child)) return true;
    if (child.type === Comment) return false;
    if (child.type === Fragment && !ensureValidVNode(child.children))
      return false;
    return true;
  }) ? vnodes : null;
}
const getPublicInstance = (i) => {
  if (!i) return null;
  if (isStatefulComponent(i)) return getComponentPublicInstance(i);
  return getPublicInstance(i.parent);
};
const publicPropertiesMap = (
  // Move PURE marker to new line to workaround compiler discarding it
  // due to type annotation
  /* @__PURE__ */ extend(/* @__PURE__ */ Object.create(null), {
    $: (i) => i,
    $el: (i) => i.vnode.el,
    $data: (i) => i.data,
    $props: (i) => i.props,
    $attrs: (i) => i.attrs,
    $slots: (i) => i.slots,
    $refs: (i) => i.refs,
    $parent: (i) => getPublicInstance(i.parent),
    $root: (i) => getPublicInstance(i.root),
    $host: (i) => i.ce,
    $emit: (i) => i.emit,
    $options: (i) => i.type,
    $forceUpdate: (i) => i.f || (i.f = () => {
      queueJob(i.update);
    }),
    $nextTick: (i) => i.n || (i.n = nextTick.bind(i.proxy)),
    $watch: (i) => NOOP
  })
);
const hasSetupBinding = (state, key) => state !== EMPTY_OBJ && !state.__isScriptSetup && hasOwn(state, key);
const PublicInstanceProxyHandlers = {
  get({ _: instance }, key) {
    if (key === "__v_skip") {
      return true;
    }
    const { ctx, setupState, data, props, accessCache, type, appContext } = instance;
    if (key[0] !== "$") {
      const n = accessCache[key];
      if (n !== void 0) {
        switch (n) {
          case 1:
            return setupState[key];
          case 2:
            return data[key];
          case 4:
            return ctx[key];
          case 3:
            return props[key];
        }
      } else if (hasSetupBinding(setupState, key)) {
        accessCache[key] = 1;
        return setupState[key];
      } else if (hasOwn(props, key)) {
        accessCache[key] = 3;
        return props[key];
      } else if (ctx !== EMPTY_OBJ && hasOwn(ctx, key)) {
        accessCache[key] = 4;
        return ctx[key];
      } else {
        accessCache[key] = 0;
      }
    }
    const publicGetter = publicPropertiesMap[key];
    let cssModule, globalProperties;
    if (publicGetter) {
      if (key === "$attrs") {
        track(instance.attrs, "get", "");
      }
      return publicGetter(instance);
    } else if (
      // css module (injected by vue-loader)
      (cssModule = type.__cssModules) && (cssModule = cssModule[key])
    ) {
      return cssModule;
    } else if (ctx !== EMPTY_OBJ && hasOwn(ctx, key)) {
      accessCache[key] = 4;
      return ctx[key];
    } else if (
      // global properties
      globalProperties = appContext.config.globalProperties, hasOwn(globalProperties, key)
    ) {
      {
        return globalProperties[key];
      }
    } else ;
  },
  set({ _: instance }, key, value) {
    const { data, setupState, ctx } = instance;
    if (hasSetupBinding(setupState, key)) {
      setupState[key] = value;
      return true;
    } else if (hasOwn(instance.props, key)) {
      return false;
    }
    if (key[0] === "$" && key.slice(1) in instance) {
      return false;
    } else {
      {
        ctx[key] = value;
      }
    }
    return true;
  },
  has({
    _: { data, setupState, accessCache, ctx, appContext, props, type }
  }, key) {
    let cssModules;
    return !!(accessCache[key] || false || hasSetupBinding(setupState, key) || hasOwn(props, key) || hasOwn(ctx, key) || hasOwn(publicPropertiesMap, key) || hasOwn(appContext.config.globalProperties, key) || (cssModules = type.__cssModules) && cssModules[key]);
  },
  defineProperty(target, key, descriptor) {
    if (descriptor.get != null) {
      target._.accessCache[key] = 0;
    } else if (hasOwn(descriptor, "value")) {
      this.set(target, key, descriptor.value, null);
    }
    return Reflect.defineProperty(target, key, descriptor);
  }
};
function createAppContext() {
  return {
    app: null,
    config: {
      isNativeTag: NO,
      performance: false,
      globalProperties: {},
      optionMergeStrategies: {},
      errorHandler: void 0,
      warnHandler: void 0,
      compilerOptions: {}
    },
    mixins: [],
    components: {},
    directives: {},
    provides: /* @__PURE__ */ Object.create(null),
    optionsCache: /* @__PURE__ */ new WeakMap(),
    propsCache: /* @__PURE__ */ new WeakMap(),
    emitsCache: /* @__PURE__ */ new WeakMap()
  };
}
let uid$1 = 0;
function createAppAPI(render, hydrate) {
  return function createApp2(rootComponent, rootProps = null) {
    if (!isFunction(rootComponent)) {
      rootComponent = extend({}, rootComponent);
    }
    if (rootProps != null && !isObject(rootProps)) {
      rootProps = null;
    }
    const context = createAppContext();
    const installedPlugins = /* @__PURE__ */ new WeakSet();
    const pluginCleanupFns = [];
    let isMounted = false;
    const app = context.app = {
      _uid: uid$1++,
      _component: rootComponent,
      _props: rootProps,
      _container: null,
      _context: context,
      _instance: null,
      version,
      get config() {
        return context.config;
      },
      set config(v) {
      },
      use(plugin, ...options) {
        if (installedPlugins.has(plugin)) ;
        else if (plugin && isFunction(plugin.install)) {
          installedPlugins.add(plugin);
          plugin.install(app, ...options);
        } else if (isFunction(plugin)) {
          installedPlugins.add(plugin);
          plugin(app, ...options);
        } else ;
        return app;
      },
      mixin(mixin) {
        return app;
      },
      component(name, component) {
        if (!component) {
          return context.components[name];
        }
        context.components[name] = component;
        return app;
      },
      directive(name, directive) {
        if (!directive) {
          return context.directives[name];
        }
        context.directives[name] = directive;
        return app;
      },
      mount(rootContainer, isHydrate, namespace) {
        if (!isMounted) {
          const vnode = app._ceVNode || createVNode(rootComponent, rootProps);
          vnode.appContext = context;
          if (namespace === true) {
            namespace = "svg";
          } else if (namespace === false) {
            namespace = void 0;
          }
          {
            render(vnode, rootContainer, namespace);
          }
          isMounted = true;
          app._container = rootContainer;
          rootContainer.__vue_app__ = app;
          return getComponentPublicInstance(vnode.component);
        }
      },
      onUnmount(cleanupFn) {
        pluginCleanupFns.push(cleanupFn);
      },
      unmount() {
        if (isMounted) {
          callWithAsyncErrorHandling(
            pluginCleanupFns,
            app._instance,
            16
          );
          render(null, app._container);
          delete app._container.__vue_app__;
        }
      },
      provide(key, value) {
        context.provides[key] = value;
        return app;
      },
      runWithContext(fn) {
        const lastApp = currentApp;
        currentApp = app;
        try {
          return fn();
        } finally {
          currentApp = lastApp;
        }
      }
    };
    return app;
  };
}
let currentApp = null;
const getModelModifiers = (props, modelName) => {
  return modelName === "modelValue" || modelName === "model-value" ? props.modelModifiers : props[`${modelName}Modifiers`] || props[`${camelize(modelName)}Modifiers`] || props[`${hyphenate(modelName)}Modifiers`];
};
function emit(instance, event, ...rawArgs) {
  if (instance.isUnmounted) return;
  const props = instance.vnode.props || EMPTY_OBJ;
  let args = rawArgs;
  const isModelListener2 = event.startsWith("update:");
  const modifiers = isModelListener2 && getModelModifiers(props, event.slice(7));
  if (modifiers) {
    if (modifiers.trim) {
      args = rawArgs.map((a) => isString(a) ? a.trim() : a);
    }
    if (modifiers.number) {
      args = args.map(looseToNumber);
    }
  }
  let handlerName;
  let handler = props[handlerName = toHandlerKey(event)] || // also try camelCase event handler (#2249)
  props[handlerName = toHandlerKey(camelize(event))];
  if (!handler && isModelListener2) {
    handler = props[handlerName = toHandlerKey(hyphenate(event))];
  }
  if (handler) {
    callWithAsyncErrorHandling(
      handler,
      instance,
      6,
      args
    );
  }
  const onceHandler = props[handlerName + `Once`];
  if (onceHandler) {
    if (!instance.emitted) {
      instance.emitted = {};
    } else if (instance.emitted[handlerName]) {
      return;
    }
    instance.emitted[handlerName] = true;
    callWithAsyncErrorHandling(
      onceHandler,
      instance,
      6,
      args
    );
  }
}
function normalizeEmitsOptions(comp, appContext, asMixin = false) {
  const cache = appContext.emitsCache;
  const cached = cache.get(comp);
  if (cached !== void 0) {
    return cached;
  }
  const raw = comp.emits;
  let normalized = {};
  if (!raw && true) {
    if (isObject(comp)) {
      cache.set(comp, null);
    }
    return null;
  }
  if (isArray(raw)) {
    raw.forEach((key) => normalized[key] = null);
  } else {
    extend(normalized, raw);
  }
  if (isObject(comp)) {
    cache.set(comp, normalized);
  }
  return normalized;
}
function isEmitListener(options, key) {
  if (!options || !isOn(key)) {
    return false;
  }
  key = key.slice(2);
  key = key === "Once" ? key : key.replace(/Once$/, "");
  return hasOwn(options, key[0].toLowerCase() + key.slice(1)) || hasOwn(options, hyphenate(key)) || hasOwn(options, key);
}
function markAttrsAccessed() {
}
function renderComponentRoot(instance) {
  const {
    type: Component,
    vnode,
    proxy,
    withProxy,
    propsOptions: [propsOptions],
    slots,
    attrs,
    emit: emit2,
    render,
    renderCache,
    props,
    data,
    setupState,
    ctx,
    inheritAttrs
  } = instance;
  const prev = setCurrentRenderingInstance(instance);
  let result;
  let fallthroughAttrs;
  try {
    if (vnode.shapeFlag & 4) {
      const proxyToUse = withProxy || proxy;
      const thisProxy = false ? new Proxy(proxyToUse, {
        get(target, key, receiver) {
          warn$1(
            `Property '${String(
              key
            )}' was accessed via 'this'. Avoid using 'this' in templates.`
          );
          return Reflect.get(target, key, receiver);
        }
      }) : proxyToUse;
      result = normalizeVNode(
        render.call(
          thisProxy,
          proxyToUse,
          renderCache,
          false ? /* @__PURE__ */ shallowReadonly(props) : props,
          setupState,
          data,
          ctx
        )
      );
      fallthroughAttrs = attrs;
    } else {
      const render2 = Component;
      if (false) ;
      result = normalizeVNode(
        render2.length > 1 ? render2(
          false ? /* @__PURE__ */ shallowReadonly(props) : props,
          false ? {
            get attrs() {
              markAttrsAccessed();
              return /* @__PURE__ */ shallowReadonly(attrs);
            },
            slots,
            emit: emit2
          } : { attrs, slots, emit: emit2 }
        ) : render2(
          false ? /* @__PURE__ */ shallowReadonly(props) : props,
          null
        )
      );
      fallthroughAttrs = Component.props ? attrs : getFunctionalFallthrough(attrs);
    }
  } catch (err) {
    blockStack.length = 0;
    handleError(err, instance, 1);
    result = createVNode(Comment);
  }
  let root = result;
  if (fallthroughAttrs && inheritAttrs !== false) {
    const keys = Object.keys(fallthroughAttrs);
    const { shapeFlag } = root;
    if (keys.length) {
      if (shapeFlag & (1 | 6)) {
        if (propsOptions && keys.some(isModelListener)) {
          fallthroughAttrs = filterModelListeners(
            fallthroughAttrs,
            propsOptions
          );
        }
        root = cloneVNode(root, fallthroughAttrs, false, true);
      }
    }
  }
  if (vnode.dirs) {
    root = cloneVNode(root, null, false, true);
    root.dirs = root.dirs ? root.dirs.concat(vnode.dirs) : vnode.dirs;
  }
  if (vnode.transition) {
    const child = isTeleport(root.type) ? getInnerChild$1(root) || root : root;
    setTransitionHooks(child, vnode.transition);
  }
  {
    result = root;
  }
  setCurrentRenderingInstance(prev);
  return result;
}
const getFunctionalFallthrough = (attrs) => {
  let res;
  for (const key in attrs) {
    if (key === "class" || key === "style" || isOn(key)) {
      (res || (res = {}))[key] = attrs[key];
    }
  }
  return res;
};
const filterModelListeners = (attrs, props) => {
  const res = {};
  for (const key in attrs) {
    if (!isModelListener(key) || !(key.slice(9) in props)) {
      res[key] = attrs[key];
    }
  }
  return res;
};
function shouldUpdateComponent(prevVNode, nextVNode, optimized) {
  const { props: prevProps, children: prevChildren, component } = prevVNode;
  const { props: nextProps, children: nextChildren, patchFlag } = nextVNode;
  const emits = component.emitsOptions;
  if (nextVNode.dirs || nextVNode.transition) {
    return true;
  }
  if (optimized && patchFlag >= 0) {
    if (patchFlag & 1024) {
      return true;
    }
    if (patchFlag & 16) {
      if (!prevProps) {
        return !!nextProps;
      }
      return hasPropsChanged(prevProps, nextProps, emits);
    } else if (patchFlag & 8) {
      const dynamicProps = nextVNode.dynamicProps;
      for (let i = 0; i < dynamicProps.length; i++) {
        const key = dynamicProps[i];
        if (hasPropValueChanged(nextProps, prevProps, key) && !isEmitListener(emits, key)) {
          return true;
        }
      }
    }
  } else {
    if (prevChildren || nextChildren) {
      if (!nextChildren || !nextChildren.$stable) {
        return true;
      }
    }
    if (prevProps === nextProps) {
      return false;
    }
    if (!prevProps) {
      return !!nextProps;
    }
    if (!nextProps) {
      return true;
    }
    return hasPropsChanged(prevProps, nextProps, emits);
  }
  return false;
}
function hasPropsChanged(prevProps, nextProps, emitsOptions) {
  const nextKeys = Object.keys(nextProps);
  if (nextKeys.length !== Object.keys(prevProps).length) {
    return true;
  }
  for (let i = 0; i < nextKeys.length; i++) {
    const key = nextKeys[i];
    if (hasPropValueChanged(nextProps, prevProps, key) && !isEmitListener(emitsOptions, key)) {
      return true;
    }
  }
  return false;
}
function hasPropValueChanged(nextProps, prevProps, key) {
  const nextProp = nextProps[key];
  const prevProp = prevProps[key];
  if (key === "style" && isObject(nextProp) && isObject(prevProp)) {
    return !looseEqual(nextProp, prevProp);
  }
  return nextProp !== prevProp;
}
function updateHOCHostEl({ vnode, parent, suspense }, el) {
  while (parent) {
    const root = parent.subTree;
    if (root.suspense && root.suspense.activeBranch === vnode) {
      root.suspense.vnode.el = root.el = el;
      vnode = root;
    }
    if (root === vnode) {
      (vnode = parent.vnode).el = el;
      parent = parent.parent;
    } else {
      break;
    }
  }
  if (suspense && suspense.activeBranch === vnode) {
    suspense.vnode.el = el;
  }
}
const internalObjectProto = {};
const createInternalObject = () => Object.create(internalObjectProto);
const isInternalObject = (obj) => Object.getPrototypeOf(obj) === internalObjectProto;
function initProps(instance, rawProps, isStateful, isSSR = false) {
  const props = {};
  const attrs = createInternalObject();
  instance.propsDefaults = /* @__PURE__ */ Object.create(null);
  setFullProps(instance, rawProps, props, attrs);
  for (const key in instance.propsOptions[0]) {
    if (!(key in props)) {
      props[key] = void 0;
    }
  }
  if (isStateful) {
    instance.props = isSSR ? props : /* @__PURE__ */ shallowReactive(props);
  } else {
    if (!instance.type.props) {
      instance.props = attrs;
    } else {
      instance.props = props;
    }
  }
  instance.attrs = attrs;
}
function updateProps(instance, rawProps, rawPrevProps, optimized) {
  const {
    props,
    attrs,
    vnode: { patchFlag }
  } = instance;
  const rawCurrentProps = /* @__PURE__ */ toRaw(props);
  const [options] = instance.propsOptions;
  let hasAttrsChanged = false;
  if (
    // always force full diff in dev
    // - #1942 if hmr is enabled with sfc component
    // - vite#872 non-sfc component used by sfc component
    (optimized || patchFlag > 0) && !(patchFlag & 16)
  ) {
    if (patchFlag & 8) {
      const propsToUpdate = instance.vnode.dynamicProps;
      for (let i = 0; i < propsToUpdate.length; i++) {
        let key = propsToUpdate[i];
        if (isEmitListener(instance.emitsOptions, key)) {
          continue;
        }
        const value = rawProps[key];
        if (options) {
          if (hasOwn(attrs, key)) {
            if (value !== attrs[key]) {
              attrs[key] = value;
              hasAttrsChanged = true;
            }
          } else {
            const camelizedKey = camelize(key);
            props[camelizedKey] = resolvePropValue(
              options,
              rawCurrentProps,
              camelizedKey,
              value,
              instance,
              false
            );
          }
        } else {
          if (value !== attrs[key]) {
            attrs[key] = value;
            hasAttrsChanged = true;
          }
        }
      }
    }
  } else {
    if (setFullProps(instance, rawProps, props, attrs)) {
      hasAttrsChanged = true;
    }
    let kebabKey;
    for (const key in rawCurrentProps) {
      if (!rawProps || // for camelCase
      !hasOwn(rawProps, key) && // it's possible the original props was passed in as kebab-case
      // and converted to camelCase (#955)
      ((kebabKey = hyphenate(key)) === key || !hasOwn(rawProps, kebabKey))) {
        if (options) {
          if (rawPrevProps && // for camelCase
          (rawPrevProps[key] !== void 0 || // for kebab-case
          rawPrevProps[kebabKey] !== void 0)) {
            props[key] = resolvePropValue(
              options,
              rawCurrentProps,
              key,
              void 0,
              instance,
              true
            );
          }
        } else {
          delete props[key];
        }
      }
    }
    if (attrs !== rawCurrentProps) {
      for (const key in attrs) {
        if (!rawProps || !hasOwn(rawProps, key) && true) {
          delete attrs[key];
          hasAttrsChanged = true;
        }
      }
    }
  }
  if (hasAttrsChanged) {
    trigger(instance.attrs, "set", "");
  }
}
function setFullProps(instance, rawProps, props, attrs) {
  const [options, needCastKeys] = instance.propsOptions;
  let hasAttrsChanged = false;
  let rawCastValues;
  if (rawProps) {
    for (let key in rawProps) {
      if (isReservedProp(key)) {
        continue;
      }
      const value = rawProps[key];
      let camelKey;
      if (options && hasOwn(options, camelKey = camelize(key))) {
        if (!needCastKeys || !needCastKeys.includes(camelKey)) {
          props[camelKey] = value;
        } else {
          (rawCastValues || (rawCastValues = {}))[camelKey] = value;
        }
      } else if (!isEmitListener(instance.emitsOptions, key)) {
        if (!(key in attrs) || value !== attrs[key]) {
          attrs[key] = value;
          hasAttrsChanged = true;
        }
      }
    }
  }
  if (needCastKeys) {
    const rawCurrentProps = /* @__PURE__ */ toRaw(props);
    const castValues = rawCastValues || EMPTY_OBJ;
    for (let i = 0; i < needCastKeys.length; i++) {
      const key = needCastKeys[i];
      props[key] = resolvePropValue(
        options,
        rawCurrentProps,
        key,
        castValues[key],
        instance,
        !hasOwn(castValues, key)
      );
    }
  }
  return hasAttrsChanged;
}
function resolvePropValue(options, props, key, value, instance, isAbsent) {
  const opt = options[key];
  if (opt != null) {
    const hasDefault = hasOwn(opt, "default");
    if (hasDefault && value === void 0) {
      const defaultValue = opt.default;
      if (opt.type !== Function && !opt.skipFactory && isFunction(defaultValue)) {
        const { propsDefaults } = instance;
        if (key in propsDefaults) {
          value = propsDefaults[key];
        } else {
          const reset = setCurrentInstance(instance);
          value = propsDefaults[key] = defaultValue.call(
            null,
            props
          );
          reset();
        }
      } else {
        value = defaultValue;
      }
      if (instance.ce) {
        instance.ce._setProp(key, value);
      }
    }
    if (opt[
      0
      /* shouldCast */
    ]) {
      if (isAbsent && !hasDefault) {
        value = false;
      } else if (opt[
        1
        /* shouldCastTrue */
      ] && (value === "" || value === hyphenate(key))) {
        value = true;
      }
    }
  }
  return value;
}
function normalizePropsOptions(comp, appContext, asMixin = false) {
  const cache = appContext.propsCache;
  const cached = cache.get(comp);
  if (cached) {
    return cached;
  }
  const raw = comp.props;
  const normalized = {};
  const needCastKeys = [];
  if (!raw && true) {
    if (isObject(comp)) {
      cache.set(comp, EMPTY_ARR);
    }
    return EMPTY_ARR;
  }
  if (isArray(raw)) {
    for (let i = 0; i < raw.length; i++) {
      const normalizedKey = camelize(raw[i]);
      if (validatePropName(normalizedKey)) {
        normalized[normalizedKey] = EMPTY_OBJ;
      }
    }
  } else if (raw) {
    for (const key in raw) {
      const normalizedKey = camelize(key);
      if (validatePropName(normalizedKey)) {
        const opt = raw[key];
        const prop = normalized[normalizedKey] = isArray(opt) || isFunction(opt) ? { type: opt } : extend({}, opt);
        const propType = prop.type;
        let shouldCast = false;
        let shouldCastTrue = true;
        if (isArray(propType)) {
          for (let index = 0; index < propType.length; ++index) {
            const type = propType[index];
            const typeName = isFunction(type) && type.name;
            if (typeName === "Boolean") {
              shouldCast = true;
              break;
            } else if (typeName === "String") {
              shouldCastTrue = false;
            }
          }
        } else {
          shouldCast = isFunction(propType) && propType.name === "Boolean";
        }
        prop[
          0
          /* shouldCast */
        ] = shouldCast;
        prop[
          1
          /* shouldCastTrue */
        ] = shouldCastTrue;
        if (shouldCast || hasOwn(prop, "default")) {
          needCastKeys.push(normalizedKey);
        }
      }
    }
  }
  const res = [normalized, needCastKeys];
  if (isObject(comp)) {
    cache.set(comp, res);
  }
  return res;
}
function validatePropName(key) {
  if (key[0] !== "$" && !isReservedProp(key)) {
    return true;
  }
  return false;
}
const isInternalKey = (key) => key === "_" || key === "_ctx" || key === "$stable";
const normalizeSlotValue = (value) => isArray(value) ? value.map(normalizeVNode) : [normalizeVNode(value)];
const normalizeSlot = (key, rawSlot, ctx) => {
  if (rawSlot._n) {
    return rawSlot;
  }
  const normalized = withCtx((...args) => {
    if (false) ;
    return normalizeSlotValue(rawSlot(...args));
  }, ctx);
  normalized._c = false;
  return normalized;
};
const normalizeObjectSlots = (rawSlots, slots, instance) => {
  const ctx = rawSlots._ctx;
  for (const key in rawSlots) {
    if (isInternalKey(key)) continue;
    const value = rawSlots[key];
    if (isFunction(value)) {
      slots[key] = normalizeSlot(key, value, ctx);
    } else if (value != null) {
      const normalized = normalizeSlotValue(value);
      slots[key] = () => normalized;
    }
  }
};
const normalizeVNodeSlots = (instance, children) => {
  const normalized = normalizeSlotValue(children);
  instance.slots.default = () => normalized;
};
const assignSlots = (slots, children, optimized) => {
  for (const key in children) {
    if (optimized || !isInternalKey(key)) {
      slots[key] = children[key];
    }
  }
};
const initSlots = (instance, children, optimized) => {
  const slots = instance.slots = createInternalObject();
  if (instance.vnode.shapeFlag & 32) {
    const type = children._;
    if (type) {
      assignSlots(slots, children, optimized);
      if (optimized) {
        def(slots, "_", type, true);
      }
    } else {
      normalizeObjectSlots(children, slots);
    }
  } else if (children) {
    normalizeVNodeSlots(instance, children);
  }
};
const updateSlots = (instance, children, optimized) => {
  const { vnode, slots } = instance;
  let needDeletionCheck = true;
  let deletionComparisonTarget = EMPTY_OBJ;
  if (vnode.shapeFlag & 32) {
    const type = children._;
    if (type) {
      if (optimized && type === 1) {
        needDeletionCheck = false;
      } else {
        assignSlots(slots, children, optimized);
      }
    } else {
      needDeletionCheck = !children.$stable;
      normalizeObjectSlots(children, slots);
    }
    deletionComparisonTarget = children;
  } else if (children) {
    normalizeVNodeSlots(instance, children);
    deletionComparisonTarget = { default: 1 };
  }
  if (needDeletionCheck) {
    for (const key in slots) {
      if (!isInternalKey(key) && deletionComparisonTarget[key] == null) {
        delete slots[key];
      }
    }
  }
};
const queuePostRenderEffect = queueEffectWithSuspense;
function createRenderer(options) {
  return baseCreateRenderer(options);
}
function baseCreateRenderer(options, createHydrationFns) {
  const target = getGlobalThis();
  target.__VUE__ = true;
  const {
    insert: hostInsert,
    remove: hostRemove,
    patchProp: hostPatchProp,
    createElement: hostCreateElement,
    createText: hostCreateText,
    createComment: hostCreateComment,
    setText: hostSetText,
    setElementText: hostSetElementText,
    parentNode: hostParentNode,
    nextSibling: hostNextSibling,
    setScopeId: hostSetScopeId = NOOP,
    insertStaticContent: hostInsertStaticContent
  } = options;
  const patch = (n1, n2, container, anchor = null, parentComponent = null, parentSuspense = null, namespace = void 0, slotScopeIds = null, optimized = !!n2.dynamicChildren) => {
    if (n1 === n2) {
      return;
    }
    if (n1 && !isSameVNodeType(n1, n2)) {
      anchor = getNextHostNode(n1);
      unmount(n1, parentComponent, parentSuspense, true);
      n1 = null;
    }
    if (n2.patchFlag === -2) {
      optimized = false;
      n2.dynamicChildren = null;
    }
    if (n2.dynamicChildren && n1 && n1.dynamicChildren && n1.dynamicChildren.hasOnce) {
      if (n2.dynamicChildren === EMPTY_ARR) {
        n2.dynamicChildren = [];
      }
      n2.dynamicChildren.hasOnce = true;
    }
    const { type, ref: ref3, shapeFlag } = n2;
    switch (type) {
      case Text:
        processText(n1, n2, container, anchor);
        break;
      case Comment:
        processCommentNode(n1, n2, container, anchor);
        break;
      case Static:
        if (n1 == null) {
          mountStaticNode(n2, container, anchor, namespace);
        }
        break;
      case Fragment:
        processFragment(
          n1,
          n2,
          container,
          anchor,
          parentComponent,
          parentSuspense,
          namespace,
          slotScopeIds,
          optimized
        );
        break;
      default:
        if (shapeFlag & 1) {
          processElement(
            n1,
            n2,
            container,
            anchor,
            parentComponent,
            parentSuspense,
            namespace,
            slotScopeIds,
            optimized
          );
        } else if (shapeFlag & 6) {
          processComponent(
            n1,
            n2,
            container,
            anchor,
            parentComponent,
            parentSuspense,
            namespace,
            slotScopeIds,
            optimized
          );
        } else if (shapeFlag & 64) {
          type.process(
            n1,
            n2,
            container,
            anchor,
            parentComponent,
            parentSuspense,
            namespace,
            slotScopeIds,
            optimized,
            internals
          );
        } else if (shapeFlag & 128) {
          type.process(
            n1,
            n2,
            container,
            anchor,
            parentComponent,
            parentSuspense,
            namespace,
            slotScopeIds,
            optimized,
            internals
          );
        } else ;
    }
    if (ref3 != null && parentComponent) {
      setRef(ref3, n1 && n1.ref, parentSuspense, n2 || n1, !n2);
    } else if (ref3 == null && n1 && n1.ref != null) {
      setRef(n1.ref, null, parentSuspense, n1, true);
    }
  };
  const processText = (n1, n2, container, anchor) => {
    if (n1 == null) {
      hostInsert(
        n2.el = hostCreateText(n2.children),
        container,
        anchor
      );
    } else {
      const el = n2.el = n1.el;
      if (n2.children !== n1.children) {
        hostSetText(el, n2.children);
      }
    }
  };
  const processCommentNode = (n1, n2, container, anchor) => {
    if (n1 == null) {
      hostInsert(
        n2.el = hostCreateComment(n2.children || ""),
        container,
        anchor
      );
    } else {
      n2.el = n1.el;
    }
  };
  const mountStaticNode = (n2, container, anchor, namespace) => {
    [n2.el, n2.anchor] = hostInsertStaticContent(
      n2.children,
      container,
      anchor,
      namespace,
      n2.el,
      n2.anchor
    );
  };
  const moveStaticNode = ({ el, anchor }, container, nextSibling) => {
    let next;
    while (el && el !== anchor) {
      next = hostNextSibling(el);
      hostInsert(el, container, nextSibling);
      el = next;
    }
    hostInsert(anchor, container, nextSibling);
  };
  const removeStaticNode = ({ el, anchor }) => {
    let next;
    while (el && el !== anchor) {
      next = hostNextSibling(el);
      hostRemove(el);
      el = next;
    }
    hostRemove(anchor);
  };
  const processElement = (n1, n2, container, anchor, parentComponent, parentSuspense, namespace, slotScopeIds, optimized) => {
    if (n2.type === "svg") {
      namespace = "svg";
    } else if (n2.type === "math") {
      namespace = "mathml";
    }
    if (n1 == null) {
      mountElement(
        n2,
        container,
        anchor,
        parentComponent,
        parentSuspense,
        namespace,
        slotScopeIds,
        optimized
      );
    } else {
      const customElement = n1.el && n1.el._isVueCE ? n1.el : null;
      try {
        if (customElement) {
          customElement._beginPatch();
        }
        patchElement(
          n1,
          n2,
          parentComponent,
          parentSuspense,
          namespace,
          slotScopeIds,
          optimized
        );
      } finally {
        if (customElement) {
          customElement._endPatch();
        }
      }
    }
  };
  const mountElement = (vnode, container, anchor, parentComponent, parentSuspense, namespace, slotScopeIds, optimized) => {
    let el;
    let vnodeHook;
    const { props, shapeFlag, transition, dirs } = vnode;
    el = vnode.el = hostCreateElement(
      vnode.type,
      namespace,
      props && props.is,
      props
    );
    if (shapeFlag & 8) {
      hostSetElementText(el, vnode.children);
    } else if (shapeFlag & 16) {
      mountChildren(
        vnode.children,
        el,
        null,
        parentComponent,
        parentSuspense,
        resolveChildrenNamespace(vnode, namespace),
        slotScopeIds,
        optimized
      );
    }
    if (dirs) {
      invokeDirectiveHook(vnode, null, parentComponent, "created");
    }
    setScopeId(el, vnode, vnode.scopeId, slotScopeIds, parentComponent);
    if (props) {
      for (const key in props) {
        if (key !== "value" && !isReservedProp(key)) {
          hostPatchProp(el, key, null, props[key], namespace, parentComponent);
        }
      }
      if ("value" in props) {
        hostPatchProp(el, "value", null, props.value, namespace);
      }
      if (vnodeHook = props.onVnodeBeforeMount) {
        invokeVNodeHook(vnodeHook, parentComponent, vnode);
      }
    }
    if (dirs) {
      invokeDirectiveHook(vnode, null, parentComponent, "beforeMount");
    }
    const needCallTransitionHooks = needTransition(parentSuspense, transition);
    if (needCallTransitionHooks) {
      transition.beforeEnter(el);
    }
    hostInsert(el, container, anchor);
    if ((vnodeHook = props && props.onVnodeMounted) || needCallTransitionHooks || dirs) {
      queuePostRenderEffect(() => {
        try {
          vnodeHook && invokeVNodeHook(vnodeHook, parentComponent, vnode);
          needCallTransitionHooks && transition.enter(el);
          dirs && invokeDirectiveHook(vnode, null, parentComponent, "mounted");
        } finally {
        }
      }, parentSuspense);
    }
  };
  const setScopeId = (el, vnode, scopeId, slotScopeIds, parentComponent) => {
    if (scopeId) {
      hostSetScopeId(el, scopeId);
    }
    if (slotScopeIds) {
      for (let i = 0; i < slotScopeIds.length; i++) {
        hostSetScopeId(el, slotScopeIds[i]);
      }
    }
    if (parentComponent) {
      let subTree = parentComponent.subTree;
      if (vnode === subTree || isSuspense(subTree.type) && (subTree.ssContent === vnode || subTree.ssFallback === vnode)) {
        const parentVNode = parentComponent.vnode;
        setScopeId(
          el,
          parentVNode,
          parentVNode.scopeId,
          parentVNode.slotScopeIds,
          parentComponent.parent
        );
      }
    }
  };
  const mountChildren = (children, container, anchor, parentComponent, parentSuspense, namespace, slotScopeIds, optimized, start = 0) => {
    for (let i = start; i < children.length; i++) {
      const child = children[i] = optimized ? cloneIfMounted(children[i]) : normalizeVNode(children[i]);
      patch(
        null,
        child,
        container,
        anchor,
        parentComponent,
        parentSuspense,
        namespace,
        slotScopeIds,
        optimized
      );
    }
  };
  const patchElement = (n1, n2, parentComponent, parentSuspense, namespace, slotScopeIds, optimized) => {
    const el = n2.el = n1.el;
    let { patchFlag, dynamicChildren, dirs } = n2;
    patchFlag |= n1.patchFlag & 16;
    const oldProps = n1.props || EMPTY_OBJ;
    const newProps = n2.props || EMPTY_OBJ;
    let vnodeHook;
    parentComponent && toggleRecurse(parentComponent, false);
    if (vnodeHook = newProps.onVnodeBeforeUpdate) {
      invokeVNodeHook(vnodeHook, parentComponent, n2, n1);
    }
    if (dirs) {
      invokeDirectiveHook(n2, n1, parentComponent, "beforeUpdate");
    }
    parentComponent && toggleRecurse(parentComponent, true);
    if (
      // #6385 the old vnode may be a user-wrapped non-isomorphic block
      // Force full diff when block metadata is unstable.
      dynamicChildren && (!n1.dynamicChildren || n1.dynamicChildren.length !== dynamicChildren.length)
    ) {
      patchFlag = 0;
      optimized = false;
      dynamicChildren = null;
    }
    if (oldProps.innerHTML && newProps.innerHTML == null || oldProps.textContent && newProps.textContent == null) {
      hostSetElementText(el, "");
    }
    if (dynamicChildren) {
      patchBlockChildren(
        n1.dynamicChildren,
        dynamicChildren,
        el,
        parentComponent,
        parentSuspense,
        resolveChildrenNamespace(n2, namespace),
        slotScopeIds
      );
    } else if (!optimized) {
      patchChildren(
        n1,
        n2,
        el,
        null,
        parentComponent,
        parentSuspense,
        resolveChildrenNamespace(n2, namespace),
        slotScopeIds,
        false
      );
    }
    if (patchFlag > 0) {
      if (patchFlag & 16) {
        patchProps(el, oldProps, newProps, parentComponent, namespace);
      } else {
        if (patchFlag & 2) {
          if (oldProps.class !== newProps.class) {
            hostPatchProp(el, "class", null, newProps.class, namespace);
          }
        }
        if (patchFlag & 4) {
          hostPatchProp(el, "style", oldProps.style, newProps.style, namespace);
        }
        if (patchFlag & 8) {
          const propsToUpdate = n2.dynamicProps;
          for (let i = 0; i < propsToUpdate.length; i++) {
            const key = propsToUpdate[i];
            const prev = oldProps[key];
            const next = newProps[key];
            if (next !== prev || key === "value") {
              hostPatchProp(el, key, prev, next, namespace, parentComponent);
            }
          }
        }
      }
      if (patchFlag & 1) {
        if (n1.children !== n2.children) {
          hostSetElementText(el, n2.children);
        }
      }
    } else if (!optimized && dynamicChildren == null) {
      patchProps(el, oldProps, newProps, parentComponent, namespace);
    }
    if ((vnodeHook = newProps.onVnodeUpdated) || dirs) {
      queuePostRenderEffect(() => {
        vnodeHook && invokeVNodeHook(vnodeHook, parentComponent, n2, n1);
        dirs && invokeDirectiveHook(n2, n1, parentComponent, "updated");
      }, parentSuspense);
    }
  };
  const patchBlockChildren = (oldChildren, newChildren, fallbackContainer, parentComponent, parentSuspense, namespace, slotScopeIds) => {
    for (let i = 0; i < newChildren.length; i++) {
      const oldVNode = oldChildren[i];
      const newVNode = newChildren[i];
      const container = (
        // oldVNode may be an errored async setup() component inside Suspense
        // which will not have a mounted element
        oldVNode.el && // - In the case of a Fragment, we need to provide the actual parent
        // of the Fragment itself so it can move its children.
        (oldVNode.type === Fragment || // - In the case of different nodes, there is going to be a replacement
        // which also requires the correct parent container
        !isSameVNodeType(oldVNode, newVNode) || // - In the case of a component, it could contain anything.
        oldVNode.shapeFlag & (6 | 64 | 128)) ? hostParentNode(oldVNode.el) : (
          // In other cases, the parent container is not actually used so we
          // just pass the block element here to avoid a DOM parentNode call.
          fallbackContainer
        )
      );
      patch(
        oldVNode,
        newVNode,
        container,
        null,
        parentComponent,
        parentSuspense,
        namespace,
        slotScopeIds,
        true
      );
    }
  };
  const patchProps = (el, oldProps, newProps, parentComponent, namespace) => {
    if (oldProps !== newProps) {
      if (oldProps !== EMPTY_OBJ) {
        for (const key in oldProps) {
          if (!isReservedProp(key) && !(key in newProps)) {
            hostPatchProp(
              el,
              key,
              oldProps[key],
              null,
              namespace,
              parentComponent
            );
          }
        }
      }
      for (const key in newProps) {
        if (isReservedProp(key)) continue;
        const next = newProps[key];
        const prev = oldProps[key];
        if (next !== prev && key !== "value") {
          hostPatchProp(el, key, prev, next, namespace, parentComponent);
        }
      }
      if ("value" in newProps) {
        hostPatchProp(el, "value", oldProps.value, newProps.value, namespace);
      }
    }
  };
  const processFragment = (n1, n2, container, anchor, parentComponent, parentSuspense, namespace, slotScopeIds, optimized) => {
    const fragmentStartAnchor = n2.el = n1 ? n1.el : hostCreateText("");
    const fragmentEndAnchor = n2.anchor = n1 ? n1.anchor : hostCreateText("");
    let { patchFlag, dynamicChildren, slotScopeIds: fragmentSlotScopeIds } = n2;
    if (fragmentSlotScopeIds) {
      slotScopeIds = slotScopeIds ? slotScopeIds.concat(fragmentSlotScopeIds) : fragmentSlotScopeIds;
    }
    if (n1 == null) {
      hostInsert(fragmentStartAnchor, container, anchor);
      hostInsert(fragmentEndAnchor, container, anchor);
      mountChildren(
        // #10007
        // such fragment like `<></>` will be compiled into
        // a fragment which doesn't have a children.
        // In this case fallback to an empty array
        n2.children || [],
        container,
        fragmentEndAnchor,
        parentComponent,
        parentSuspense,
        namespace,
        slotScopeIds,
        optimized
      );
    } else {
      if (patchFlag > 0 && patchFlag & 64 && dynamicChildren && // #2715 the previous fragment could've been a BAILed one as a result
      // of renderSlot() with no valid children
      n1.dynamicChildren && n1.dynamicChildren.length === dynamicChildren.length) {
        patchBlockChildren(
          n1.dynamicChildren,
          dynamicChildren,
          container,
          parentComponent,
          parentSuspense,
          namespace,
          slotScopeIds
        );
        if (
          // #2080 if the stable fragment has a key, it's a <template v-for> that may
          //  get moved around. Make sure all root level vnodes inherit el.
          // #2134 or if it's a component root, it may also get moved around
          // as the component is being moved.
          n2.key != null || parentComponent && n2 === parentComponent.subTree
        ) {
          traverseStaticChildren(
            n1,
            n2,
            true
            /* shallow */
          );
        }
      } else {
        patchChildren(
          n1,
          n2,
          container,
          fragmentEndAnchor,
          parentComponent,
          parentSuspense,
          namespace,
          slotScopeIds,
          optimized
        );
      }
    }
  };
  const processComponent = (n1, n2, container, anchor, parentComponent, parentSuspense, namespace, slotScopeIds, optimized) => {
    n2.slotScopeIds = slotScopeIds;
    if (n1 == null) {
      if (n2.shapeFlag & 512) {
        parentComponent.ctx.activate(
          n2,
          container,
          anchor,
          namespace,
          optimized
        );
      } else {
        mountComponent(
          n2,
          container,
          anchor,
          parentComponent,
          parentSuspense,
          namespace,
          optimized
        );
      }
    } else {
      updateComponent(n1, n2, optimized);
    }
  };
  const mountComponent = (initialVNode, container, anchor, parentComponent, parentSuspense, namespace, optimized) => {
    const instance = initialVNode.component = createComponentInstance(
      initialVNode,
      parentComponent,
      parentSuspense
    );
    if (isKeepAlive(initialVNode)) {
      instance.ctx.renderer = internals;
    }
    {
      setupComponent(instance, false, optimized);
    }
    if (instance.asyncDep) {
      parentSuspense && parentSuspense.registerDep(instance, setupRenderEffect, optimized);
      if (!initialVNode.el) {
        const placeholder = instance.subTree = createVNode(Comment);
        processCommentNode(null, placeholder, container, anchor);
        initialVNode.placeholder = placeholder.el;
      }
    } else {
      setupRenderEffect(
        instance,
        initialVNode,
        container,
        anchor,
        parentSuspense,
        namespace,
        optimized
      );
    }
  };
  const updateComponent = (n1, n2, optimized) => {
    const instance = n2.component = n1.component;
    if (shouldUpdateComponent(n1, n2, optimized)) {
      if (instance.asyncDep && !instance.asyncResolved) {
        n2.el = n1.el;
        updateComponentPreRender(instance, n2, optimized);
        return;
      } else {
        instance.next = n2;
        instance.update();
      }
    } else {
      n2.el = n1.el;
      instance.vnode = n2;
    }
  };
  const setupRenderEffect = (instance, initialVNode, container, anchor, parentSuspense, namespace, optimized) => {
    const componentUpdateFn = () => {
      if (!instance.isMounted) {
        let vnodeHook;
        const { el, props } = initialVNode;
        const { bm, m, parent, root, type } = instance;
        const isAsyncWrapperVNode = isAsyncWrapper(initialVNode);
        toggleRecurse(instance, false);
        if (bm) {
          invokeArrayFns(bm);
        }
        if (!isAsyncWrapperVNode && (vnodeHook = props && props.onVnodeBeforeMount)) {
          invokeVNodeHook(vnodeHook, parent, initialVNode);
        }
        toggleRecurse(instance, true);
        {
          if (root.ce && root.ce._hasShadowRoot()) {
            root.ce._injectChildStyle(
              type,
              instance.parent ? instance.parent.type : void 0
            );
          }
          const subTree = instance.subTree = renderComponentRoot(instance);
          patch(
            null,
            subTree,
            container,
            anchor,
            instance,
            parentSuspense,
            namespace
          );
          initialVNode.el = subTree.el;
        }
        if (m) {
          queuePostRenderEffect(m, parentSuspense);
        }
        if (!isAsyncWrapperVNode && (vnodeHook = props && props.onVnodeMounted)) {
          const scopedInitialVNode = initialVNode;
          queuePostRenderEffect(
            () => invokeVNodeHook(vnodeHook, parent, scopedInitialVNode),
            parentSuspense
          );
        }
        if (initialVNode.shapeFlag & 256 || parent && isAsyncWrapper(parent.vnode) && parent.vnode.shapeFlag & 256) {
          instance.a && queuePostRenderEffect(instance.a, parentSuspense);
        }
        instance.isMounted = true;
        initialVNode = container = anchor = null;
      } else {
        let { next, bu, u, parent, vnode } = instance;
        {
          const nonHydratedAsyncRoot = locateNonHydratedAsyncRoot(instance);
          if (nonHydratedAsyncRoot) {
            if (next) {
              next.el = vnode.el;
              updateComponentPreRender(instance, next, optimized);
            }
            nonHydratedAsyncRoot.asyncDep.then(() => {
              queuePostRenderEffect(() => {
                if (!instance.isUnmounted) update();
              }, parentSuspense);
            });
            return;
          }
        }
        let originNext = next;
        let vnodeHook;
        toggleRecurse(instance, false);
        if (next) {
          next.el = vnode.el;
          updateComponentPreRender(instance, next, optimized);
        } else {
          next = vnode;
        }
        if (bu) {
          invokeArrayFns(bu);
        }
        if (vnodeHook = next.props && next.props.onVnodeBeforeUpdate) {
          invokeVNodeHook(vnodeHook, parent, next, vnode);
        }
        toggleRecurse(instance, true);
        const nextTree = renderComponentRoot(instance);
        const prevTree = instance.subTree;
        instance.subTree = nextTree;
        patch(
          prevTree,
          nextTree,
          // parent may have changed if it's in a teleport
          hostParentNode(prevTree.el),
          // anchor may have changed if it's in a fragment
          getNextHostNode(prevTree),
          instance,
          parentSuspense,
          namespace
        );
        next.el = nextTree.el;
        if (originNext === null) {
          updateHOCHostEl(instance, nextTree.el);
        }
        if (u) {
          queuePostRenderEffect(u, parentSuspense);
        }
        if (vnodeHook = next.props && next.props.onVnodeUpdated) {
          queuePostRenderEffect(
            () => invokeVNodeHook(vnodeHook, parent, next, vnode),
            parentSuspense
          );
        }
      }
    };
    instance.scope.on();
    const effect2 = instance.effect = new ReactiveEffect(componentUpdateFn);
    instance.scope.off();
    const update = instance.update = effect2.run.bind(effect2);
    const job = instance.job = effect2.runIfDirty.bind(effect2);
    job.i = instance;
    job.id = instance.uid;
    effect2.scheduler = () => queueJob(job);
    toggleRecurse(instance, true);
    update();
  };
  const updateComponentPreRender = (instance, nextVNode, optimized) => {
    nextVNode.component = instance;
    const prevProps = instance.vnode.props;
    instance.vnode = nextVNode;
    instance.next = null;
    updateProps(instance, nextVNode.props, prevProps, optimized);
    updateSlots(instance, nextVNode.children, optimized);
    pauseTracking();
    flushPreFlushCbs(instance);
    resetTracking();
  };
  const patchChildren = (n1, n2, container, anchor, parentComponent, parentSuspense, namespace, slotScopeIds, optimized = false) => {
    const c1 = n1 && n1.children;
    const prevShapeFlag = n1 ? n1.shapeFlag : 0;
    const c2 = n2.children;
    const { patchFlag, shapeFlag } = n2;
    if (patchFlag > 0) {
      if (patchFlag & 128) {
        patchKeyedChildren(
          c1,
          c2,
          container,
          anchor,
          parentComponent,
          parentSuspense,
          namespace,
          slotScopeIds,
          optimized
        );
        return;
      } else if (patchFlag & 256) {
        patchUnkeyedChildren(
          c1,
          c2,
          container,
          anchor,
          parentComponent,
          parentSuspense,
          namespace,
          slotScopeIds,
          optimized
        );
        return;
      }
    }
    if (shapeFlag & 8) {
      if (prevShapeFlag & 16) {
        unmountChildren(c1, parentComponent, parentSuspense);
      }
      if (c2 !== c1) {
        hostSetElementText(container, c2);
      }
    } else {
      if (prevShapeFlag & 16) {
        if (shapeFlag & 16) {
          patchKeyedChildren(
            c1,
            c2,
            container,
            anchor,
            parentComponent,
            parentSuspense,
            namespace,
            slotScopeIds,
            optimized
          );
        } else {
          unmountChildren(c1, parentComponent, parentSuspense, true);
        }
      } else {
        if (prevShapeFlag & 8) {
          hostSetElementText(container, "");
        }
        if (shapeFlag & 16) {
          mountChildren(
            c2,
            container,
            anchor,
            parentComponent,
            parentSuspense,
            namespace,
            slotScopeIds,
            optimized
          );
        }
      }
    }
  };
  const patchUnkeyedChildren = (c1, c2, container, anchor, parentComponent, parentSuspense, namespace, slotScopeIds, optimized) => {
    c1 = c1 || EMPTY_ARR;
    c2 = c2 || EMPTY_ARR;
    const oldLength = c1.length;
    const newLength = c2.length;
    const commonLength = Math.min(oldLength, newLength);
    let i;
    for (i = 0; i < commonLength; i++) {
      const nextChild = c2[i] = optimized ? cloneIfMounted(c2[i]) : normalizeVNode(c2[i]);
      patch(
        c1[i],
        nextChild,
        container,
        null,
        parentComponent,
        parentSuspense,
        namespace,
        slotScopeIds,
        optimized
      );
    }
    if (oldLength > newLength) {
      unmountChildren(
        c1,
        parentComponent,
        parentSuspense,
        true,
        false,
        commonLength
      );
    } else {
      mountChildren(
        c2,
        container,
        anchor,
        parentComponent,
        parentSuspense,
        namespace,
        slotScopeIds,
        optimized,
        commonLength
      );
    }
  };
  const patchKeyedChildren = (c1, c2, container, parentAnchor, parentComponent, parentSuspense, namespace, slotScopeIds, optimized) => {
    let i = 0;
    const l2 = c2.length;
    let e1 = c1.length - 1;
    let e2 = l2 - 1;
    while (i <= e1 && i <= e2) {
      const n1 = c1[i];
      const n2 = c2[i] = optimized ? cloneIfMounted(c2[i]) : normalizeVNode(c2[i]);
      if (isSameVNodeType(n1, n2)) {
        patch(
          n1,
          n2,
          container,
          null,
          parentComponent,
          parentSuspense,
          namespace,
          slotScopeIds,
          optimized
        );
      } else {
        break;
      }
      i++;
    }
    while (i <= e1 && i <= e2) {
      const n1 = c1[e1];
      const n2 = c2[e2] = optimized ? cloneIfMounted(c2[e2]) : normalizeVNode(c2[e2]);
      if (isSameVNodeType(n1, n2)) {
        patch(
          n1,
          n2,
          container,
          null,
          parentComponent,
          parentSuspense,
          namespace,
          slotScopeIds,
          optimized
        );
      } else {
        break;
      }
      e1--;
      e2--;
    }
    if (i > e1) {
      if (i <= e2) {
        const nextPos = e2 + 1;
        const anchor = nextPos < l2 ? c2[nextPos].el : parentAnchor;
        while (i <= e2) {
          patch(
            null,
            c2[i] = optimized ? cloneIfMounted(c2[i]) : normalizeVNode(c2[i]),
            container,
            anchor,
            parentComponent,
            parentSuspense,
            namespace,
            slotScopeIds,
            optimized
          );
          i++;
        }
      }
    } else if (i > e2) {
      while (i <= e1) {
        unmount(c1[i], parentComponent, parentSuspense, true);
        i++;
      }
    } else {
      const s1 = i;
      const s2 = i;
      const keyToNewIndexMap = /* @__PURE__ */ new Map();
      for (i = s2; i <= e2; i++) {
        const nextChild = c2[i] = optimized ? cloneIfMounted(c2[i]) : normalizeVNode(c2[i]);
        if (nextChild.key != null) {
          keyToNewIndexMap.set(nextChild.key, i);
        }
      }
      let j;
      let patched = 0;
      const toBePatched = e2 - s2 + 1;
      let moved = false;
      let maxNewIndexSoFar = 0;
      const newIndexToOldIndexMap = new Array(toBePatched);
      for (i = 0; i < toBePatched; i++) newIndexToOldIndexMap[i] = 0;
      for (i = s1; i <= e1; i++) {
        const prevChild = c1[i];
        if (patched >= toBePatched) {
          unmount(prevChild, parentComponent, parentSuspense, true);
          continue;
        }
        let newIndex;
        if (prevChild.key != null) {
          newIndex = keyToNewIndexMap.get(prevChild.key);
        } else {
          for (j = s2; j <= e2; j++) {
            if (newIndexToOldIndexMap[j - s2] === 0 && isSameVNodeType(prevChild, c2[j])) {
              newIndex = j;
              break;
            }
          }
        }
        if (newIndex === void 0) {
          unmount(prevChild, parentComponent, parentSuspense, true);
        } else {
          newIndexToOldIndexMap[newIndex - s2] = i + 1;
          if (newIndex >= maxNewIndexSoFar) {
            maxNewIndexSoFar = newIndex;
          } else {
            moved = true;
          }
          patch(
            prevChild,
            c2[newIndex],
            container,
            null,
            parentComponent,
            parentSuspense,
            namespace,
            slotScopeIds,
            optimized
          );
          patched++;
        }
      }
      const increasingNewIndexSequence = moved ? getSequence(newIndexToOldIndexMap) : EMPTY_ARR;
      j = increasingNewIndexSequence.length - 1;
      for (i = toBePatched - 1; i >= 0; i--) {
        const nextIndex = s2 + i;
        const nextChild = c2[nextIndex];
        const anchorVNode = c2[nextIndex + 1];
        const anchor = nextIndex + 1 < l2 ? (
          // #13559, #14173 fallback to el placeholder for unresolved async component
          anchorVNode.el || resolveAsyncComponentPlaceholder(anchorVNode)
        ) : parentAnchor;
        if (newIndexToOldIndexMap[i] === 0) {
          patch(
            null,
            nextChild,
            container,
            anchor,
            parentComponent,
            parentSuspense,
            namespace,
            slotScopeIds,
            optimized
          );
        } else if (moved) {
          if (j < 0 || i !== increasingNewIndexSequence[j]) {
            move(nextChild, container, anchor, 2);
          } else {
            j--;
          }
        }
      }
    }
  };
  const move = (vnode, container, anchor, moveType, parentSuspense = null) => {
    const { el, type, transition, children, shapeFlag } = vnode;
    if (shapeFlag & 6) {
      move(vnode.component.subTree, container, anchor, moveType);
      return;
    }
    if (shapeFlag & 128) {
      vnode.suspense.move(container, anchor, moveType);
      return;
    }
    if (shapeFlag & 64) {
      type.move(vnode, container, anchor, internals);
      return;
    }
    if (type === Fragment) {
      hostInsert(el, container, anchor);
      for (let i = 0; i < children.length; i++) {
        move(children[i], container, anchor, moveType);
      }
      hostInsert(vnode.anchor, container, anchor);
      return;
    }
    if (type === Static) {
      moveStaticNode(vnode, container, anchor);
      return;
    }
    const needTransition2 = moveType !== 2 && shapeFlag & 1 && transition;
    if (needTransition2) {
      if (moveType === 0) {
        if (transition.persisted && !el[leaveCbKey]) {
          hostInsert(el, container, anchor);
        } else {
          transition.beforeEnter(el);
          hostInsert(el, container, anchor);
          queuePostRenderEffect(() => transition.enter(el), parentSuspense);
        }
      } else {
        const { leave, delayLeave, afterLeave } = transition;
        const remove22 = () => {
          if (vnode.ctx.isUnmounted) {
            hostRemove(el);
          } else {
            hostInsert(el, container, anchor);
          }
        };
        const performLeave = () => {
          const wasLeaving = el._isLeaving || !!el[leaveCbKey];
          if (el._isLeaving) {
            el[leaveCbKey](
              true
              /* cancelled */
            );
          }
          if (transition.persisted && !wasLeaving) {
            remove22();
          } else {
            leave(el, () => {
              remove22();
              afterLeave && afterLeave();
            });
          }
        };
        if (delayLeave) {
          delayLeave(el, remove22, performLeave);
        } else {
          performLeave();
        }
      }
    } else {
      hostInsert(el, container, anchor);
    }
  };
  const unmount = (vnode, parentComponent, parentSuspense, doRemove = false, optimized = false) => {
    const {
      type,
      props,
      ref: ref3,
      children,
      dynamicChildren,
      shapeFlag,
      patchFlag,
      dirs,
      cacheIndex,
      memo
    } = vnode;
    if (patchFlag === -2 || dynamicChildren && dynamicChildren.hasOnce) {
      optimized = false;
    }
    if (ref3 != null) {
      pauseTracking();
      setRef(ref3, null, parentSuspense, vnode, true);
      resetTracking();
    }
    if (cacheIndex != null && (!vnode.ctx || vnode.ctx === parentComponent)) {
      parentComponent.renderCache[cacheIndex] = void 0;
    }
    if (shapeFlag & 256) {
      parentComponent.ctx.deactivate(vnode);
      return;
    }
    const shouldInvokeDirs = shapeFlag & 1 && dirs;
    const shouldInvokeVnodeHook = !isAsyncWrapper(vnode);
    let vnodeHook;
    if (shouldInvokeVnodeHook && (vnodeHook = props && props.onVnodeBeforeUnmount)) {
      invokeVNodeHook(vnodeHook, parentComponent, vnode);
    }
    if (shapeFlag & 6) {
      unmountComponent(vnode.component, parentSuspense, doRemove);
    } else {
      if (shapeFlag & 128) {
        vnode.suspense.unmount(parentSuspense, doRemove);
        return;
      }
      if (shouldInvokeDirs) {
        invokeDirectiveHook(vnode, null, parentComponent, "beforeUnmount");
      }
      if (shapeFlag & 64) {
        vnode.type.remove(
          vnode,
          parentComponent,
          parentSuspense,
          internals,
          doRemove
        );
      } else if (dynamicChildren && // #5154
      // when v-once is used inside a block, setBlockTracking(-1) marks the
      // parent block with hasOnce: true
      // so that it doesn't take the fast path during unmount - otherwise
      // components nested in v-once are never unmounted.
      !dynamicChildren.hasOnce && // #1153: fast path should not be taken for non-stable (v-for) fragments
      (type !== Fragment || patchFlag > 0 && patchFlag & 64)) {
        unmountChildren(
          dynamicChildren,
          parentComponent,
          parentSuspense,
          false,
          true
        );
      } else if (type === Fragment && patchFlag & (128 | 256) || !optimized && shapeFlag & 16) {
        unmountChildren(children, parentComponent, parentSuspense);
      }
      if (doRemove) {
        remove2(vnode);
      }
    }
    const shouldInvalidateMemo = memo != null && cacheIndex == null;
    if (shouldInvokeVnodeHook && (vnodeHook = props && props.onVnodeUnmounted) || shouldInvokeDirs || shouldInvalidateMemo) {
      queuePostRenderEffect(() => {
        vnodeHook && invokeVNodeHook(vnodeHook, parentComponent, vnode);
        shouldInvokeDirs && invokeDirectiveHook(vnode, null, parentComponent, "unmounted");
        if (shouldInvalidateMemo) {
          vnode.el = null;
        }
      }, parentSuspense);
    }
  };
  const remove2 = (vnode) => {
    const { type, el, anchor, transition } = vnode;
    if (type === Fragment) {
      {
        removeFragment(el, anchor);
      }
      return;
    }
    if (type === Static) {
      removeStaticNode(vnode);
      if (transition && !transition.persisted && transition.afterLeave) {
        transition.afterLeave();
      }
      return;
    }
    const performRemove = () => {
      hostRemove(el);
      if (transition && !transition.persisted && transition.afterLeave) {
        transition.afterLeave();
      }
    };
    if (vnode.shapeFlag & 1 && transition && !transition.persisted) {
      const { leave, delayLeave } = transition;
      const performLeave = () => leave(el, performRemove);
      if (delayLeave) {
        delayLeave(vnode.el, performRemove, performLeave);
      } else {
        performLeave();
      }
    } else {
      performRemove();
    }
  };
  const removeFragment = (cur, end) => {
    let next;
    while (cur !== end) {
      next = hostNextSibling(cur);
      hostRemove(cur);
      cur = next;
    }
    hostRemove(end);
  };
  const unmountComponent = (instance, parentSuspense, doRemove) => {
    const { bum, scope, job, subTree, um, m, a } = instance;
    invalidateMount(m);
    invalidateMount(a);
    if (bum) {
      invokeArrayFns(bum);
    }
    scope.stop();
    if (job) {
      job.flags |= 8;
      unmount(subTree, instance, parentSuspense, doRemove);
    } else if (instance.vnode.el && subTree) {
      subTree.transition = instance.vnode.transition;
      unmount(subTree, instance, parentSuspense, doRemove);
    }
    if (um) {
      queuePostRenderEffect(um, parentSuspense);
    }
    queuePostRenderEffect(() => {
      instance.isUnmounted = true;
    }, parentSuspense);
  };
  const unmountChildren = (children, parentComponent, parentSuspense, doRemove = false, optimized = false, start = 0) => {
    for (let i = start; i < children.length; i++) {
      unmount(children[i], parentComponent, parentSuspense, doRemove, optimized);
    }
  };
  const getNextHostNode = (vnode) => {
    if (vnode.shapeFlag & 6) {
      return getNextHostNode(vnode.component.subTree);
    }
    if (vnode.shapeFlag & 128) {
      return vnode.suspense.next();
    }
    const el = hostNextSibling(vnode.anchor || vnode.el);
    const teleportEnd = el && el[TeleportEndKey];
    return teleportEnd ? hostNextSibling(teleportEnd) : el;
  };
  let isFlushing = false;
  const render = (vnode, container, namespace) => {
    let instance;
    if (vnode == null) {
      if (container._vnode) {
        unmount(container._vnode, null, null, true);
        instance = container._vnode.component;
      }
    } else {
      patch(
        container._vnode || null,
        vnode,
        container,
        null,
        null,
        null,
        namespace
      );
    }
    container._vnode = vnode;
    if (!isFlushing) {
      isFlushing = true;
      flushPreFlushCbs(instance);
      flushPostFlushCbs();
      isFlushing = false;
    }
  };
  const internals = {
    p: patch,
    um: unmount,
    m: move,
    r: remove2,
    mt: mountComponent,
    mc: mountChildren,
    pc: patchChildren,
    pbc: patchBlockChildren,
    n: getNextHostNode,
    o: options
  };
  let hydrate;
  return {
    render,
    hydrate,
    createApp: createAppAPI(render)
  };
}
function resolveChildrenNamespace({ type, props }, currentNamespace) {
  return currentNamespace === "svg" && type === "foreignObject" || currentNamespace === "mathml" && type === "annotation-xml" && props && props.encoding && props.encoding.includes("html") ? void 0 : currentNamespace;
}
function toggleRecurse({ effect: effect2, job }, allowed) {
  if (allowed) {
    effect2.flags |= 32;
    job.flags |= 4;
  } else {
    effect2.flags &= -33;
    job.flags &= -5;
  }
}
function needTransition(parentSuspense, transition) {
  return (!parentSuspense || parentSuspense && !parentSuspense.pendingBranch) && transition && !transition.persisted;
}
function traverseStaticChildren(n1, n2, shallow = false) {
  const ch1 = n1.children;
  const ch2 = n2.children;
  if (isArray(ch1) && isArray(ch2)) {
    for (let i = 0; i < ch1.length; i++) {
      const c1 = ch1[i];
      let c2 = ch2[i];
      if (c2.shapeFlag & 1 && !c2.dynamicChildren) {
        if (c2.patchFlag <= 0 || c2.patchFlag === 32) {
          c2 = ch2[i] = cloneIfMounted(ch2[i]);
          c2.el = c1.el;
        }
        if (!shallow && c2.patchFlag !== -2)
          traverseStaticChildren(c1, c2);
      }
      if (c2.type === Text) {
        if (c2.patchFlag === -1) {
          c2 = ch2[i] = cloneIfMounted(c2);
        }
        c2.el = c1.el;
      }
      if (c2.type === Comment && !c2.el) {
        c2.el = c1.el;
      }
    }
  }
}
function getSequence(arr) {
  const p2 = arr.slice();
  const result = [0];
  let i, j, u, v, c;
  const len = arr.length;
  for (i = 0; i < len; i++) {
    const arrI = arr[i];
    if (arrI !== 0) {
      j = result[result.length - 1];
      if (arr[j] < arrI) {
        p2[i] = j;
        result.push(i);
        continue;
      }
      u = 0;
      v = result.length - 1;
      while (u < v) {
        c = u + v >> 1;
        if (arr[result[c]] < arrI) {
          u = c + 1;
        } else {
          v = c;
        }
      }
      if (arrI < arr[result[u]]) {
        if (u > 0) {
          p2[i] = result[u - 1];
        }
        result[u] = i;
      }
    }
  }
  u = result.length;
  v = result[u - 1];
  while (u-- > 0) {
    result[u] = v;
    v = p2[v];
  }
  return result;
}
function locateNonHydratedAsyncRoot(instance) {
  const subComponent = instance.subTree.component;
  if (subComponent) {
    if (subComponent.asyncDep && !subComponent.asyncResolved) {
      return subComponent;
    } else {
      return locateNonHydratedAsyncRoot(subComponent);
    }
  }
}
function invalidateMount(hooks) {
  if (hooks) {
    for (let i = 0; i < hooks.length; i++)
      hooks[i].flags |= 8;
  }
}
function resolveAsyncComponentPlaceholder(anchorVnode) {
  if (anchorVnode.placeholder) {
    return anchorVnode.placeholder;
  }
  const instance = anchorVnode.component;
  if (instance) {
    return resolveAsyncComponentPlaceholder(instance.subTree);
  }
  return null;
}
const isSuspense = (type) => type.__isSuspense;
function queueEffectWithSuspense(fn, suspense) {
  if (suspense && suspense.pendingBranch) {
    if (isArray(fn)) {
      suspense.effects.push(...fn);
    } else {
      suspense.effects.push(fn);
    }
  } else {
    queuePostFlushCb(fn);
  }
}
const Fragment = /* @__PURE__ */ Symbol.for("v-fgt");
const Text = /* @__PURE__ */ Symbol.for("v-txt");
const Comment = /* @__PURE__ */ Symbol.for("v-cmt");
const Static = /* @__PURE__ */ Symbol.for("v-stc");
const blockStack = [];
let currentBlock = null;
function openBlock(disableTracking = false) {
  blockStack.push(currentBlock = disableTracking ? null : []);
}
function closeBlock() {
  blockStack.pop();
  currentBlock = blockStack[blockStack.length - 1] || null;
}
let isBlockTreeEnabled = 1;
function setBlockTracking(value, inVOnce = false) {
  isBlockTreeEnabled += value;
  if (value < 0 && currentBlock && inVOnce) {
    currentBlock.hasOnce = true;
  }
}
function setupBlock(vnode) {
  vnode.dynamicChildren = isBlockTreeEnabled > 0 ? currentBlock || EMPTY_ARR : null;
  closeBlock();
  if (isBlockTreeEnabled > 0 && currentBlock) {
    currentBlock.push(vnode);
  }
  return vnode;
}
function createElementBlock(type, props, children, patchFlag, dynamicProps, shapeFlag) {
  return setupBlock(
    createBaseVNode(
      type,
      props,
      children,
      patchFlag,
      dynamicProps,
      shapeFlag,
      true
    )
  );
}
function createBlock(type, props, children, patchFlag, dynamicProps) {
  return setupBlock(
    createVNode(
      type,
      props,
      children,
      patchFlag,
      dynamicProps,
      true
    )
  );
}
function isVNode(value) {
  return value ? value.__v_isVNode === true : false;
}
function isSameVNodeType(n1, n2) {
  return n1.type === n2.type && n1.key === n2.key;
}
const normalizeKey = ({ key }) => key != null ? key : null;
const normalizeRef = ({
  ref: ref3,
  ref_key,
  ref_for
}) => {
  if (typeof ref3 === "number") {
    ref3 = "" + ref3;
  }
  return ref3 != null ? isString(ref3) || /* @__PURE__ */ isRef(ref3) || isFunction(ref3) ? { i: currentRenderingInstance, r: ref3, k: ref_key, f: !!ref_for } : ref3 : null;
};
function createBaseVNode(type, props = null, children = null, patchFlag = 0, dynamicProps = null, shapeFlag = type === Fragment ? 0 : 1, isBlockNode = false, needFullChildrenNormalization = false) {
  const vnode = {
    __v_isVNode: true,
    __v_skip: true,
    type,
    props,
    key: props && normalizeKey(props),
    ref: props && normalizeRef(props),
    scopeId: currentScopeId,
    slotScopeIds: null,
    children,
    component: null,
    suspense: null,
    ssContent: null,
    ssFallback: null,
    dirs: null,
    transition: null,
    el: null,
    anchor: null,
    target: null,
    targetStart: null,
    targetAnchor: null,
    staticCount: 0,
    shapeFlag,
    patchFlag,
    dynamicProps,
    dynamicChildren: null,
    appContext: null,
    ctx: currentRenderingInstance
  };
  if (needFullChildrenNormalization) {
    normalizeChildren(vnode, children);
    if (shapeFlag & 128) {
      type.normalize(vnode);
    }
  } else if (children) {
    vnode.shapeFlag |= isString(children) ? 8 : 16;
  }
  if (isBlockTreeEnabled > 0 && // avoid a block node from tracking itself
  !isBlockNode && // has current parent block
  currentBlock && // presence of a patch flag indicates this node needs patching on updates.
  // component nodes also should always be patched, because even if the
  // component doesn't need to update, it needs to persist the instance on to
  // the next vnode so that it can be properly unmounted later.
  (vnode.patchFlag > 0 || shapeFlag & 6) && // the EVENTS flag is only for hydration and if it is the only flag, the
  // vnode should not be considered dynamic due to handler caching.
  vnode.patchFlag !== 32) {
    currentBlock.push(vnode);
  }
  return vnode;
}
const createVNode = _createVNode;
function _createVNode(type, props = null, children = null, patchFlag = 0, dynamicProps = null, isBlockNode = false) {
  if (!type || type === NULL_DYNAMIC_COMPONENT) {
    type = Comment;
  }
  if (isVNode(type)) {
    const cloned = cloneVNode(
      type,
      props,
      true
      /* mergeRef: true */
    );
    if (children) {
      normalizeChildren(cloned, children);
    }
    if (isBlockTreeEnabled > 0 && !isBlockNode && currentBlock) {
      if (cloned.shapeFlag & 6) {
        currentBlock[currentBlock.indexOf(type)] = cloned;
      } else {
        currentBlock.push(cloned);
      }
    }
    cloned.patchFlag = -2;
    return cloned;
  }
  if (isClassComponent(type)) {
    type = type.__vccOpts;
  }
  if (props) {
    props = guardReactiveProps(props);
    let { class: klass, style } = props;
    if (klass && !isString(klass)) {
      props.class = normalizeClass(klass);
    }
    if (isObject(style)) {
      if (/* @__PURE__ */ isProxy(style) && !isArray(style)) {
        style = extend({}, style);
      }
      props.style = normalizeStyle(style);
    }
  }
  const shapeFlag = isString(type) ? 1 : isSuspense(type) ? 128 : isTeleport(type) ? 64 : isObject(type) ? 4 : isFunction(type) ? 2 : 0;
  return createBaseVNode(
    type,
    props,
    children,
    patchFlag,
    dynamicProps,
    shapeFlag,
    isBlockNode,
    true
  );
}
function guardReactiveProps(props) {
  if (!props) return null;
  return /* @__PURE__ */ isProxy(props) || isInternalObject(props) ? extend({}, props) : props;
}
function cloneVNode(vnode, extraProps, mergeRef = false, cloneTransition = false) {
  const { props, ref: ref3, patchFlag, children, transition } = vnode;
  const mergedProps = extraProps ? mergeProps(props || {}, extraProps) : props;
  const cloned = {
    __v_isVNode: true,
    __v_skip: true,
    type: vnode.type,
    props: mergedProps,
    key: mergedProps && normalizeKey(mergedProps),
    ref: extraProps && extraProps.ref ? (
      // #2078 in the case of <component :is="vnode" ref="extra"/>
      // if the vnode itself already has a ref, cloneVNode will need to merge
      // the refs so the single vnode can be set on multiple refs
      mergeRef && ref3 ? isArray(ref3) ? ref3.concat(normalizeRef(extraProps)) : [ref3, normalizeRef(extraProps)] : normalizeRef(extraProps)
    ) : ref3,
    scopeId: vnode.scopeId,
    slotScopeIds: vnode.slotScopeIds,
    children,
    target: vnode.target,
    targetStart: vnode.targetStart,
    targetAnchor: vnode.targetAnchor,
    staticCount: vnode.staticCount,
    shapeFlag: vnode.shapeFlag,
    // if the vnode is cloned with extra props, we can no longer assume its
    // existing patch flag to be reliable and need to add the FULL_PROPS flag.
    // note: preserve flag for fragments since they use the flag for children
    // fast paths only.
    patchFlag: extraProps && vnode.type !== Fragment ? patchFlag === -1 ? 16 : patchFlag | 16 : patchFlag,
    dynamicProps: vnode.dynamicProps,
    dynamicChildren: vnode.dynamicChildren,
    appContext: vnode.appContext,
    dirs: vnode.dirs,
    transition,
    // These should technically only be non-null on mounted VNodes. However,
    // they *should* be copied for kept-alive vnodes. So we just always copy
    // them since them being non-null during a mount doesn't affect the logic as
    // they will simply be overwritten.
    component: vnode.component,
    suspense: vnode.suspense,
    ssContent: vnode.ssContent && cloneVNode(vnode.ssContent),
    ssFallback: vnode.ssFallback && cloneVNode(vnode.ssFallback),
    placeholder: vnode.placeholder,
    el: vnode.el,
    anchor: vnode.anchor,
    ctx: vnode.ctx,
    ce: vnode.ce,
    cacheIndex: vnode.cacheIndex
  };
  if (transition && cloneTransition) {
    setTransitionHooks(
      cloned,
      transition.clone(cloned)
    );
  }
  return cloned;
}
function createTextVNode(text = " ", flag = 0) {
  return createVNode(Text, null, text, flag);
}
function createCommentVNode(text = "", asBlock = false) {
  return asBlock ? (openBlock(), createBlock(Comment, null, text)) : createVNode(Comment, null, text);
}
function normalizeVNode(child) {
  if (child == null || typeof child === "boolean") {
    return createVNode(Comment);
  } else if (isArray(child)) {
    return createVNode(
      Fragment,
      null,
      // #3666, avoid reference pollution when reusing vnode
      child.slice()
    );
  } else if (isVNode(child)) {
    return cloneIfMounted(child);
  } else {
    return createVNode(Text, null, String(child));
  }
}
function cloneIfMounted(child) {
  return child.el === null && child.patchFlag !== -1 || child.memo ? child : cloneVNode(child);
}
function normalizeChildren(vnode, children) {
  let type = 0;
  const { shapeFlag } = vnode;
  if (children == null) {
    children = null;
  } else if (isArray(children)) {
    type = 16;
  } else if (typeof children === "object") {
    if (shapeFlag & (1 | 64)) {
      const slot = children.default;
      if (slot) {
        slot._c && (slot._d = false);
        normalizeChildren(vnode, slot());
        slot._c && (slot._d = true);
      }
      return;
    } else {
      type = 32;
      const slotFlag = children._;
      if (!slotFlag && !isInternalObject(children)) {
        children._ctx = currentRenderingInstance;
      } else if (slotFlag === 3 && currentRenderingInstance) {
        if (currentRenderingInstance.slots._ === 1) {
          children._ = 1;
        } else {
          children._ = 2;
          vnode.patchFlag |= 1024;
        }
      }
    }
  } else if (isFunction(children)) {
    if (shapeFlag & (1 | 64)) {
      normalizeChildren(vnode, { default: children });
      return;
    }
    children = { default: children, _ctx: currentRenderingInstance };
    type = 32;
  } else {
    children = String(children);
    if (shapeFlag & 64) {
      type = 16;
      children = [createTextVNode(children)];
    } else {
      type = 8;
    }
  }
  vnode.children = children;
  vnode.shapeFlag |= type;
}
function mergeProps(...args) {
  const ret = {};
  for (let i = 0; i < args.length; i++) {
    const toMerge = args[i];
    for (const key in toMerge) {
      if (key === "class") {
        if (ret.class !== toMerge.class) {
          ret.class = normalizeClass([ret.class, toMerge.class]);
        }
      } else if (key === "style") {
        ret.style = normalizeStyle([ret.style, toMerge.style]);
      } else if (isOn(key)) {
        const existing = ret[key];
        const incoming = toMerge[key];
        if (incoming && existing !== incoming && !(isArray(existing) && existing.includes(incoming))) {
          ret[key] = existing ? [].concat(existing, incoming) : incoming;
        } else if (incoming == null && existing == null && // mergeProps({ 'onUpdate:modelValue': undefined }) should not retain
        // the model listener.
        !isModelListener(key)) {
          ret[key] = incoming;
        }
      } else if (key !== "") {
        ret[key] = toMerge[key];
      }
    }
  }
  return ret;
}
function invokeVNodeHook(hook, instance, vnode, prevVNode = null) {
  callWithAsyncErrorHandling(hook, instance, 7, [
    vnode,
    prevVNode
  ]);
}
const emptyAppContext = createAppContext();
let uid = 0;
function createComponentInstance(vnode, parent, suspense) {
  const type = vnode.type;
  const appContext = (parent ? parent.appContext : vnode.appContext) || emptyAppContext;
  const instance = {
    uid: uid++,
    vnode,
    type,
    parent,
    appContext,
    root: null,
    // to be immediately set
    next: null,
    subTree: null,
    // will be set synchronously right after creation
    effect: null,
    update: null,
    // will be set synchronously right after creation
    job: null,
    scope: new EffectScope(
      true
      /* detached */
    ),
    render: null,
    proxy: null,
    exposed: null,
    exposeProxy: null,
    withProxy: null,
    provides: parent ? parent.provides : Object.create(appContext.provides),
    ids: parent ? parent.ids : ["", 0, 0],
    accessCache: null,
    renderCache: [],
    // local resolved assets
    components: null,
    directives: null,
    // resolved props and emits options
    propsOptions: normalizePropsOptions(type, appContext),
    emitsOptions: normalizeEmitsOptions(type, appContext),
    // emit
    emit: null,
    // to be set immediately
    emitted: null,
    // props default value
    propsDefaults: EMPTY_OBJ,
    // inheritAttrs
    inheritAttrs: type.inheritAttrs,
    // state
    ctx: EMPTY_OBJ,
    data: EMPTY_OBJ,
    props: EMPTY_OBJ,
    attrs: EMPTY_OBJ,
    slots: EMPTY_OBJ,
    refs: EMPTY_OBJ,
    setupState: EMPTY_OBJ,
    setupContext: null,
    // suspense related
    suspense,
    suspenseId: suspense ? suspense.pendingId : 0,
    asyncDep: null,
    asyncResolved: false,
    // lifecycle hooks
    // not using enums here because it results in computed properties
    isMounted: false,
    isUnmounted: false,
    isDeactivated: false,
    bc: null,
    c: null,
    bm: null,
    m: null,
    bu: null,
    u: null,
    um: null,
    bum: null,
    da: null,
    a: null,
    rtg: null,
    rtc: null,
    ec: null,
    sp: null
  };
  {
    instance.ctx = { _: instance };
  }
  instance.root = parent ? parent.root : instance;
  instance.emit = emit.bind(null, instance);
  if (vnode.ce) {
    vnode.ce(instance);
  }
  return instance;
}
let currentInstance = null;
const getCurrentInstance = () => currentInstance || currentRenderingInstance;
let internalSetCurrentInstance;
let setInSSRSetupState;
{
  const g = getGlobalThis();
  const registerGlobalSetter = (key, setter) => {
    let setters;
    if (!(setters = g[key])) setters = g[key] = [];
    setters.push(setter);
    return (v) => {
      if (setters.length > 1) setters.forEach((set) => set(v));
      else setters[0](v);
    };
  };
  internalSetCurrentInstance = registerGlobalSetter(
    `__VUE_INSTANCE_SETTERS__`,
    (v) => currentInstance = v
  );
  setInSSRSetupState = registerGlobalSetter(
    `__VUE_SSR_SETTERS__`,
    (v) => isInSSRComponentSetup = v
  );
}
const setCurrentInstance = (instance) => {
  const prev = currentInstance;
  internalSetCurrentInstance(instance);
  instance.scope.on();
  return () => {
    instance.scope.off();
    internalSetCurrentInstance(prev);
  };
};
const unsetCurrentInstance = () => {
  currentInstance && currentInstance.scope.off();
  internalSetCurrentInstance(null);
};
function isStatefulComponent(instance) {
  return instance.vnode.shapeFlag & 4;
}
let isInSSRComponentSetup = false;
function setupComponent(instance, isSSR = false, optimized = false) {
  isSSR && setInSSRSetupState(isSSR);
  const { props, children } = instance.vnode;
  const isStateful = isStatefulComponent(instance);
  initProps(instance, props, isStateful, isSSR);
  initSlots(instance, children, optimized || isSSR);
  const setupResult = isStateful ? setupStatefulComponent(instance, isSSR) : void 0;
  isSSR && setInSSRSetupState(false);
  return setupResult;
}
function setupStatefulComponent(instance, isSSR) {
  const Component = instance.type;
  instance.accessCache = /* @__PURE__ */ Object.create(null);
  instance.proxy = new Proxy(instance.ctx, PublicInstanceProxyHandlers);
  const { setup } = Component;
  if (setup) {
    pauseTracking();
    const setupContext = instance.setupContext = setup.length > 1 ? createSetupContext(instance) : null;
    const reset = setCurrentInstance(instance);
    const setupResult = callWithErrorHandling(
      setup,
      instance,
      0,
      [
        instance.props,
        setupContext
      ]
    );
    const isAsyncSetup = isPromise(setupResult);
    resetTracking();
    reset();
    if ((isAsyncSetup || instance.sp) && !isAsyncWrapper(instance)) {
      markAsyncBoundary(instance);
    }
    if (isAsyncSetup) {
      setupResult.then(unsetCurrentInstance, unsetCurrentInstance);
      if (isSSR) {
        return setupResult.then((resolvedResult) => {
          setInSSRSetupState(true);
          try {
            handleSetupResult(instance, resolvedResult, isSSR);
          } finally {
            setInSSRSetupState(false);
          }
        }).catch((e) => {
          handleError(e, instance, 0);
        });
      } else {
        instance.asyncDep = setupResult;
      }
    } else {
      handleSetupResult(instance, setupResult);
    }
  } else {
    finishComponentSetup(instance);
  }
}
function handleSetupResult(instance, setupResult, isSSR) {
  if (isFunction(setupResult)) {
    if (instance.type.__ssrInlineRender) {
      instance.ssrRender = setupResult;
    } else {
      instance.render = setupResult;
    }
  } else if (isObject(setupResult)) {
    instance.setupState = proxyRefs(setupResult);
  } else ;
  finishComponentSetup(instance);
}
function finishComponentSetup(instance, isSSR, skipOptions) {
  const Component = instance.type;
  if (!instance.render) {
    instance.render = Component.render || NOOP;
  }
}
const attrsProxyHandlers = {
  get(target, key) {
    track(target, "get", "");
    return target[key];
  }
};
function createSetupContext(instance) {
  const expose = (exposed) => {
    instance.exposed = exposed || {};
  };
  {
    return {
      attrs: new Proxy(instance.attrs, attrsProxyHandlers),
      slots: instance.slots,
      emit: instance.emit,
      expose
    };
  }
}
function getComponentPublicInstance(instance) {
  if (instance.exposed) {
    return instance.exposeProxy || (instance.exposeProxy = new Proxy(proxyRefs(markRaw(instance.exposed)), {
      get(target, key) {
        if (key in target) {
          return target[key];
        } else if (key in publicPropertiesMap) {
          return publicPropertiesMap[key](instance);
        }
      },
      has(target, key) {
        return key in target || key in publicPropertiesMap;
      }
    }));
  } else {
    return instance.proxy;
  }
}
const classifyRE = /(?:^|[-_])\w/g;
const classify = (str) => str.replace(classifyRE, (c) => c.toUpperCase()).replace(/[-_]/g, "");
function getComponentName(Component, includeInferred = true) {
  return isFunction(Component) ? Component.displayName || Component.name : Component.name || includeInferred && Component.__name;
}
function formatComponentName(instance, Component, isRoot = false) {
  let name = getComponentName(Component);
  if (!name && Component.__file) {
    const match = Component.__file.match(/([^/\\]+)\.\w+$/);
    if (match) {
      name = match[1];
    }
  }
  if (!name && instance) {
    const inferFromRegistry = (registry) => {
      for (const key in registry) {
        if (registry[key] === Component) {
          return key;
        }
      }
    };
    name = inferFromRegistry(instance.components) || instance.parent && inferFromRegistry(
      instance.parent.type.components
    ) || inferFromRegistry(instance.appContext.components);
  }
  return name ? classify(name) : isRoot ? `App` : `Anonymous`;
}
function isClassComponent(value) {
  return isFunction(value) && "__vccOpts" in value;
}
const computed = (getterOrOptions, debugOptions) => {
  const c = /* @__PURE__ */ computed$1(getterOrOptions, debugOptions, isInSSRComponentSetup);
  return c;
};
const version = "3.5.43";
let policy = void 0;
const tt = typeof window !== "undefined" && window.trustedTypes;
if (tt) {
  try {
    policy = /* @__PURE__ */ tt.createPolicy("vue", {
      createHTML: (val) => val
    });
  } catch (e) {
  }
}
const unsafeToTrustedHTML = policy ? (val) => policy.createHTML(val) : (val) => val;
const svgNS = "http://www.w3.org/2000/svg";
const mathmlNS = "http://www.w3.org/1998/Math/MathML";
const doc = typeof document !== "undefined" ? document : null;
const templateContainer = doc && /* @__PURE__ */ doc.createElement("template");
const nodeOps = {
  insert: (child, parent, anchor) => {
    parent.insertBefore(child, anchor || null);
  },
  remove: (child) => {
    const parent = child.parentNode;
    if (parent) {
      parent.removeChild(child);
    }
  },
  createElement: (tag, namespace, is, props) => {
    const el = namespace === "svg" ? doc.createElementNS(svgNS, tag) : namespace === "mathml" ? doc.createElementNS(mathmlNS, tag) : is ? doc.createElement(tag, { is }) : doc.createElement(tag);
    if (tag === "select" && props && props.multiple != null) {
      el.setAttribute("multiple", props.multiple);
    }
    return el;
  },
  createText: (text) => doc.createTextNode(text),
  createComment: (text) => doc.createComment(text),
  setText: (node, text) => {
    node.nodeValue = text;
  },
  setElementText: (el, text) => {
    el.textContent = text;
  },
  parentNode: (node) => node.parentNode,
  nextSibling: (node) => node.nextSibling,
  querySelector: (selector) => doc.querySelector(selector),
  setScopeId(el, id) {
    el.setAttribute(id, "");
  },
  // __UNSAFE__
  // Reason: innerHTML.
  // Static content here can only come from compiled templates.
  // As long as the user only uses trusted templates, this is safe.
  insertStaticContent(content, parent, anchor, namespace, start, end) {
    const before = anchor ? anchor.previousSibling : parent.lastChild;
    if (start && (start === end || start.nextSibling)) {
      while (true) {
        parent.insertBefore(start.cloneNode(true), anchor);
        if (start === end || !(start = start.nextSibling)) break;
      }
    } else {
      templateContainer.innerHTML = unsafeToTrustedHTML(
        namespace === "svg" ? `<svg>${content}</svg>` : namespace === "mathml" ? `<math>${content}</math>` : content
      );
      const template = templateContainer.content;
      if (namespace === "svg" || namespace === "mathml") {
        const wrapper = template.firstChild;
        while (wrapper.firstChild) {
          template.appendChild(wrapper.firstChild);
        }
        template.removeChild(wrapper);
      }
      parent.insertBefore(template, anchor);
    }
    return [
      // first
      before ? before.nextSibling : parent.firstChild,
      // last
      anchor ? anchor.previousSibling : parent.lastChild
    ];
  }
};
const vtcKey = /* @__PURE__ */ Symbol("_vtc");
function patchClass(el, value, isSVG) {
  const transitionClasses = el[vtcKey];
  if (transitionClasses) {
    value = (value ? [value, ...transitionClasses] : [...transitionClasses]).join(" ");
  }
  if (value == null) {
    el.removeAttribute("class");
  } else if (isSVG) {
    el.setAttribute("class", value);
  } else {
    el.className = value;
  }
}
const vShowOriginalDisplay = /* @__PURE__ */ Symbol("_vod");
const vShowHidden = /* @__PURE__ */ Symbol("_vsh");
const vShow = {
  // used for prop mismatch check during hydration
  name: "show",
  beforeMount(el, { value }, { transition }) {
    el[vShowOriginalDisplay] = el.style.display === "none" ? "" : el.style.display;
    if (transition && value) {
      transition.beforeEnter(el);
    } else {
      setDisplay(el, value);
    }
  },
  mounted(el, { value }, { transition }) {
    if (transition && value) {
      transition.enter(el);
    }
  },
  updated(el, { value, oldValue }, { transition }) {
    if (!value === !oldValue) return;
    if (transition) {
      if (value) {
        transition.beforeEnter(el);
        setDisplay(el, true);
        transition.enter(el);
      } else {
        transition.leave(el, () => {
          setDisplay(el, false);
        });
      }
    } else {
      setDisplay(el, value);
    }
  },
  beforeUnmount(el, { value }) {
    setDisplay(el, value);
  }
};
function setDisplay(el, value) {
  el.style.display = value ? el[vShowOriginalDisplay] : "none";
  el[vShowHidden] = !value;
}
const CSS_VAR_TEXT = /* @__PURE__ */ Symbol("");
const displayRE = /(?:^|;)\s*display\s*:/;
function patchStyle(el, prev, next) {
  const style = el.style;
  const isCssString = isString(next);
  let hasControlledDisplay = false;
  if (next && !isCssString) {
    if (prev) {
      if (!isString(prev)) {
        for (const key in prev) {
          if (next[key] == null) {
            setStyle(style, key, "");
          }
        }
      } else {
        for (const prevStyle of prev.split(";")) {
          const key = prevStyle.slice(0, prevStyle.indexOf(":")).trim();
          if (next[key] == null) {
            setStyle(style, key, "");
          }
        }
      }
    }
    for (const key in next) {
      if (key === "display") {
        hasControlledDisplay = true;
      }
      const value = next[key];
      if (value != null) {
        if (!shouldPreserveTextareaResizeStyle(
          el,
          key,
          !isString(prev) && prev ? prev[key] : void 0,
          value
        )) {
          setStyle(style, key, value);
        }
      } else {
        setStyle(style, key, "");
      }
    }
  } else {
    if (isCssString) {
      if (prev !== next) {
        const cssVarText = style[CSS_VAR_TEXT];
        if (cssVarText) {
          next += ";" + cssVarText;
        }
        style.cssText = next;
        hasControlledDisplay = displayRE.test(next);
      }
    } else if (prev) {
      el.removeAttribute("style");
    }
  }
  if (vShowOriginalDisplay in el) {
    el[vShowOriginalDisplay] = hasControlledDisplay ? style.display : "";
    if (el[vShowHidden]) {
      style.display = "none";
    }
  }
}
const importantRE = /\s*!important$/;
function setStyle(style, name, val) {
  if (isArray(val)) {
    val.forEach((v) => setStyle(style, name, v));
  } else {
    if (val == null) val = "";
    if (name.startsWith("--")) {
      if (importantRE.test(val)) {
        style.setProperty(name, val.replace(importantRE, ""), "important");
      } else {
        style.setProperty(name, val);
      }
    } else {
      const prefixed = autoPrefix(style, name);
      if (importantRE.test(val)) {
        style.setProperty(
          hyphenate(prefixed),
          val.replace(importantRE, ""),
          "important"
        );
      } else {
        style[prefixed] = val;
      }
    }
  }
}
const prefixes = ["Webkit", "Moz", "ms"];
const prefixCache = {};
function autoPrefix(style, rawName) {
  const cached = prefixCache[rawName];
  if (cached) {
    return cached;
  }
  let name = camelize(rawName);
  if (name !== "filter" && name in style) {
    return prefixCache[rawName] = name;
  }
  name = capitalize(name);
  for (let i = 0; i < prefixes.length; i++) {
    const prefixed = prefixes[i] + name;
    if (prefixed in style) {
      return prefixCache[rawName] = prefixed;
    }
  }
  return rawName;
}
function shouldPreserveTextareaResizeStyle(el, key, prev, next) {
  return el.tagName === "TEXTAREA" && (key === "width" || key === "height") && isString(next) && prev === next;
}
const xlinkNS = "http://www.w3.org/1999/xlink";
function patchAttr(el, key, value, isSVG, instance, isBoolean = isSpecialBooleanAttr(key)) {
  if (isSVG && key.startsWith("xlink:")) {
    if (value == null) {
      el.removeAttributeNS(xlinkNS, key.slice(6, key.length));
    } else {
      el.setAttributeNS(xlinkNS, key, value);
    }
  } else {
    if (value == null || isBoolean && !includeBooleanAttr(value)) {
      el.removeAttribute(key);
    } else {
      el.setAttribute(
        key,
        isBoolean ? "" : isSymbol(value) ? String(value) : value
      );
    }
  }
}
function patchDOMProp(el, key, value, parentComponent, attrName) {
  if (key === "innerHTML" || key === "textContent") {
    if (value != null) {
      el[key] = key === "innerHTML" ? unsafeToTrustedHTML(value) : value;
    }
    return;
  }
  const tag = el.tagName;
  if (key === "value" && tag !== "PROGRESS" && // custom elements may use _value internally
  !tag.includes("-")) {
    const oldValue = tag === "OPTION" ? el.getAttribute("value") || "" : el.value;
    const newValue = value == null ? (
      // #11647: value should be set as empty string for null and undefined,
      // but <input type="checkbox"> should be set as 'on'.
      el.type === "checkbox" ? "on" : ""
    ) : String(value);
    if (oldValue !== newValue || !("_value" in el)) {
      el.value = newValue;
    }
    if (value == null) {
      el.removeAttribute(key);
    }
    el._value = value;
    return;
  }
  let needRemove = false;
  if (value === "" || value == null) {
    const type = typeof el[key];
    if (type === "boolean") {
      value = includeBooleanAttr(value);
    } else if (value == null && type === "string") {
      value = "";
      needRemove = true;
    } else if (type === "number") {
      value = 0;
      needRemove = true;
    }
  }
  try {
    el[key] = value;
  } catch (e) {
  }
  needRemove && el.removeAttribute(attrName || key);
}
function addEventListener(el, event, handler, options) {
  el.addEventListener(event, handler, options);
}
function removeEventListener(el, event, handler, options) {
  el.removeEventListener(event, handler, options);
}
const veiKey = /* @__PURE__ */ Symbol("_vei");
function patchEvent(el, rawName, prevValue, nextValue, instance = null) {
  const invokers = el[veiKey] || (el[veiKey] = {});
  const existingInvoker = invokers[rawName];
  if (nextValue && existingInvoker) {
    existingInvoker.value = nextValue;
  } else {
    const [name, options] = parseName(rawName);
    if (nextValue) {
      const invoker = invokers[rawName] = createInvoker(
        nextValue,
        instance
      );
      addEventListener(el, name, invoker, options);
    } else if (existingInvoker) {
      removeEventListener(el, name, existingInvoker, options);
      invokers[rawName] = void 0;
    }
  }
}
const optionsModifierRE = /(Once|Passive|Capture)$/;
const optionsModifierEventRE = /^on:?(?:Once|Passive|Capture)$/;
function parseName(name) {
  let options;
  let m;
  while ((m = name.match(optionsModifierRE)) && !optionsModifierEventRE.test(name)) {
    if (!options) options = {};
    name = name.slice(0, name.length - m[1].length);
    options[m[1].toLowerCase()] = true;
  }
  const event = name[2] === ":" ? name.slice(3) : hyphenate(name.slice(2));
  return [event, options];
}
let cachedNow = 0;
const p = /* @__PURE__ */ Promise.resolve();
const getNow = () => cachedNow || (p.then(() => cachedNow = 0), cachedNow = Date.now());
function createInvoker(initialValue, instance) {
  const invoker = (e) => {
    if (!e._vts) {
      e._vts = Date.now();
    } else if (e._vts <= invoker.attached) {
      return;
    }
    const value = invoker.value;
    if (isArray(value)) {
      const originalStop = e.stopImmediatePropagation;
      e.stopImmediatePropagation = () => {
        originalStop.call(e);
        e._stopped = true;
      };
      const handlers = value.slice();
      const args = [e];
      for (let i = 0; i < handlers.length; i++) {
        if (e._stopped) {
          break;
        }
        const handler = handlers[i];
        if (handler) {
          callWithAsyncErrorHandling(
            handler,
            instance,
            5,
            args
          );
        }
      }
    } else {
      callWithAsyncErrorHandling(
        value,
        instance,
        5,
        [e]
      );
    }
  };
  invoker.value = initialValue;
  invoker.attached = getNow();
  return invoker;
}
const isNativeOn = (key) => key.charCodeAt(0) === 111 && key.charCodeAt(1) === 110 && // lowercase letter
key.charCodeAt(2) > 96 && key.charCodeAt(2) < 123;
const patchProp = (el, key, prevValue, nextValue, namespace, parentComponent) => {
  const isSVG = namespace === "svg";
  if (key === "class") {
    patchClass(el, nextValue, isSVG);
  } else if (key === "style") {
    patchStyle(el, prevValue, nextValue);
  } else if (isOn(key)) {
    if (!isModelListener(key)) {
      patchEvent(el, key, prevValue, nextValue, parentComponent);
    }
  } else if (key[0] === "." ? (key = key.slice(1), true) : key[0] === "^" ? (key = key.slice(1), false) : shouldSetAsProp(el, key, nextValue, isSVG)) {
    patchDOMProp(el, key, nextValue);
    if (!el.tagName.includes("-") && (key === "value" || key === "checked" || key === "selected")) {
      patchAttr(el, key, nextValue, isSVG, parentComponent, key !== "value");
    }
  } else if (
    // #11081 force set props for possible async custom element
    el._isVueCE && // #12408 check if it's declared prop or it's async custom element
    (shouldSetAsPropForVueCE(el, key) || // @ts-expect-error _def is private
    el._def.__asyncLoader && (/[A-Z]/.test(key) || !isString(nextValue)))
  ) {
    patchDOMProp(el, camelize(key), nextValue, parentComponent, key);
  } else {
    if (key === "true-value") {
      el._trueValue = nextValue;
    } else if (key === "false-value") {
      el._falseValue = nextValue;
    }
    patchAttr(el, key, nextValue, isSVG);
  }
};
function shouldSetAsProp(el, key, value, isSVG) {
  if (isSVG) {
    if (key === "innerHTML" || key === "textContent") {
      return true;
    }
    if (key in el && isNativeOn(key) && isFunction(value)) {
      return true;
    }
    return false;
  }
  if (key === "spellcheck" || key === "draggable" || key === "translate" || key === "autocorrect") {
    return false;
  }
  if (key === "sandbox" && el.tagName === "IFRAME") {
    return false;
  }
  if (key === "form") {
    return false;
  }
  if (key === "list" && el.tagName === "INPUT") {
    return false;
  }
  if (key === "type" && el.tagName === "TEXTAREA") {
    return false;
  }
  if (key === "width" || key === "height") {
    const tag = el.tagName;
    if (tag === "IMG" || tag === "VIDEO" || tag === "CANVAS" || tag === "SOURCE") {
      return false;
    }
  }
  if (isNativeOn(key) && isString(value)) {
    return false;
  }
  return key in el;
}
function shouldSetAsPropForVueCE(el, key) {
  const props = (
    // @ts-expect-error _def is private
    el._def.props
  );
  if (!props) {
    return false;
  }
  const camelKey = camelize(key);
  return Array.isArray(props) ? props.some((prop) => camelize(prop) === camelKey) : Object.keys(props).some((prop) => camelize(prop) === camelKey);
}
const getModelAssigner = (vnode) => {
  const fn = vnode.props["onUpdate:modelValue"] || false;
  return isArray(fn) ? (value) => invokeArrayFns(fn, value) : fn;
};
function onCompositionStart(e) {
  e.target.composing = true;
}
function onCompositionEnd(e) {
  const target = e.target;
  if (target.composing) {
    target.composing = false;
    target.dispatchEvent(new Event("input"));
  }
}
const assignKey = /* @__PURE__ */ Symbol("_assign");
const initialValueKey = /* @__PURE__ */ Symbol("_initialValue");
function castValue(value, trim, number) {
  if (trim) value = value.trim();
  if (number) value = looseToNumber(value);
  return value;
}
const vModelText = {
  created(el, { modifiers: { lazy, trim, number } }, vnode) {
    if (el.parentNode) {
      if (el.type === "text") {
        el[initialValueKey] = el.defaultValue.replace(/[\r\n]/g, "");
      } else if (el.type === "textarea") {
        el[initialValueKey] = el.defaultValue.replace(/\r\n?/g, "\n");
      }
    }
    el[assignKey] = getModelAssigner(vnode);
    const castToNumber = number || vnode.props && vnode.props.type === "number";
    addEventListener(el, lazy ? "change" : "input", (e) => {
      if (e.target.composing) return;
      el[assignKey](castValue(el.value, trim, castToNumber));
    });
    if (trim || castToNumber) {
      addEventListener(el, "change", () => {
        el.value = castValue(el.value, trim, castToNumber);
      });
    }
    if (!lazy) {
      addEventListener(el, "compositionstart", onCompositionStart);
      addEventListener(el, "compositionend", onCompositionEnd);
      addEventListener(el, "change", onCompositionEnd);
    }
  },
  // set value on mounted so it's after min/max for type="range"
  mounted(el, { value, modifiers: { trim, number } }) {
    const newValue = value == null ? "" : value;
    const initialValue = el[initialValueKey];
    delete el[initialValueKey];
    if (initialValue !== void 0 && (el.type === "text" || el.type === "textarea") && el.value !== initialValue) {
      el[assignKey](castValue(el.value, trim, number));
    } else {
      el.value = newValue;
    }
  },
  beforeUpdate(el, { value, oldValue, modifiers: { lazy, trim, number } }, vnode) {
    el[assignKey] = getModelAssigner(vnode);
    if (el.composing) return;
    const elValue = (number || el.type === "number") && !/^0\d/.test(el.value) ? looseToNumber(el.value) : el.value;
    const newValue = value == null ? "" : value;
    if (elValue === newValue) {
      return;
    }
    const rootNode = el.getRootNode();
    if ((rootNode instanceof Document || rootNode instanceof ShadowRoot) && rootNode.activeElement === el && el.type !== "range") {
      if (lazy && value === oldValue) {
        return;
      }
      if (trim && el.value.trim() === newValue) {
        return;
      }
    }
    el.value = newValue;
  }
};
const vModelCheckbox = {
  // #4096 array checkboxes need to be deep traversed
  deep: true,
  created(el, _, vnode) {
    el[assignKey] = getModelAssigner(vnode);
    addEventListener(el, "change", () => {
      const modelValue = el._modelValue;
      const elementValue = getValue(el);
      const checked = el.checked;
      const assign = el[assignKey];
      if (isArray(modelValue)) {
        const index = looseIndexOf(modelValue, elementValue);
        const found = index !== -1;
        if (checked && !found) {
          assign(modelValue.concat(elementValue));
        } else if (!checked && found) {
          const filtered = [...modelValue];
          filtered.splice(index, 1);
          assign(filtered);
        }
      } else if (isSet(modelValue)) {
        const cloned = new Set(modelValue);
        if (checked) {
          cloned.add(elementValue);
        } else {
          cloned.delete(elementValue);
        }
        assign(cloned);
      } else {
        assign(getCheckboxValue(el, checked));
      }
    });
  },
  // set initial checked on mount to wait for true-value/false-value
  mounted: setChecked,
  beforeUpdate(el, binding, vnode) {
    el[assignKey] = getModelAssigner(vnode);
    setChecked(el, binding, vnode);
  }
};
function setChecked(el, { value, oldValue }, vnode) {
  el._modelValue = value;
  let checked;
  if (isArray(value)) {
    checked = looseIndexOf(value, vnode.props.value) > -1;
  } else if (isSet(value)) {
    checked = value.has(vnode.props.value);
  } else {
    if (value === oldValue) return;
    checked = looseEqual(value, getCheckboxValue(el, true));
  }
  if (el.checked !== checked) {
    el.checked = checked;
  }
}
function getValue(el) {
  return "_value" in el ? el._value : el.value;
}
function getCheckboxValue(el, checked) {
  const key = checked ? "_trueValue" : "_falseValue";
  return key in el ? el[key] : checked;
}
const systemModifiers = ["ctrl", "shift", "alt", "meta"];
const modifierGuards = {
  stop: (e) => e.stopPropagation(),
  prevent: (e) => e.preventDefault(),
  self: (e) => e.target !== e.currentTarget,
  ctrl: (e) => !e.ctrlKey,
  shift: (e) => !e.shiftKey,
  alt: (e) => !e.altKey,
  meta: (e) => !e.metaKey,
  left: (e) => "button" in e && e.button !== 0,
  middle: (e) => "button" in e && e.button !== 1,
  right: (e) => "button" in e && e.button !== 2,
  exact: (e, modifiers) => systemModifiers.some((m) => e[`${m}Key`] && !modifiers.includes(m))
};
const withModifiers = (fn, modifiers) => {
  if (!fn) return fn;
  const cache = fn._withMods || (fn._withMods = {});
  const cacheKey = modifiers.join(".");
  return cache[cacheKey] || (cache[cacheKey] = ((event, ...args) => {
    for (let i = 0; i < modifiers.length; i++) {
      const guard = modifierGuards[modifiers[i]];
      if (guard && guard(event, modifiers)) return;
    }
    return fn(event, ...args);
  }));
};
const keyNames = {
  esc: "escape",
  space: " ",
  up: "arrow-up",
  left: "arrow-left",
  right: "arrow-right",
  down: "arrow-down",
  delete: "backspace"
};
const withKeys = (fn, modifiers) => {
  const cache = fn._withKeys || (fn._withKeys = {});
  const cacheKey = modifiers.join(".");
  return cache[cacheKey] || (cache[cacheKey] = ((event) => {
    if (!("key" in event)) {
      return;
    }
    const eventKey = hyphenate(event.key);
    if (modifiers.some(
      (k) => k === eventKey || keyNames[k] === eventKey
    )) {
      return fn(event);
    }
  }));
};
const rendererOptions = /* @__PURE__ */ extend({ patchProp }, nodeOps);
let renderer;
function ensureRenderer() {
  return renderer || (renderer = createRenderer(rendererOptions));
}
const createApp = ((...args) => {
  const app = ensureRenderer().createApp(...args);
  const { mount } = app;
  app.mount = (containerOrSelector) => {
    const container = normalizeContainer(containerOrSelector);
    if (!container) return;
    const component = app._component;
    if (!isFunction(component) && !component.render && !component.template) {
      component.template = container.innerHTML;
    }
    if (container.nodeType === 1) {
      container.textContent = "";
    }
    const proxy = mount(container, false, resolveRootNamespace(container));
    if (container instanceof Element) {
      container.removeAttribute("v-cloak");
      container.setAttribute("data-v-app", "");
    }
    return proxy;
  };
  return app;
});
function resolveRootNamespace(container) {
  if (container instanceof SVGElement) {
    return "svg";
  }
  if (typeof MathMLElement === "function" && container instanceof MathMLElement) {
    return "mathml";
  }
}
function normalizeContainer(container) {
  if (isString(container)) {
    const res = document.querySelector(container);
    return res;
  }
  return container;
}
const _hoisted_1$9 = ["width", "height", "fill", "stroke-width"];
const _hoisted_2$8 = ["d"];
const _sfc_main$9 = /* @__PURE__ */ defineComponent({
  __name: "Icon",
  props: {
    name: {},
    size: {},
    filled: { type: Boolean }
  },
  setup(__props) {
    const props = __props;
    const PATHS = {
      play: "M7 4.5v15l12.5-7.5z",
      live: "M10.5 12a1.5 1.5 0 103 0 1.5 1.5 0 10-3 0M8.5 8.5a5 5 0 000 7M15.5 8.5a5 5 0 010 7M5.6 5.6a9 9 0 000 12.8M18.4 5.6a9 9 0 010 12.8",
      grip: "M9 6h.01M9 12h.01M9 18h.01M15 6h.01M15 12h.01M15 18h.01",
      up: "M12 19V5M6 11l6-6 6 6",
      down: "M12 5v14M6 13l6 6 6-6",
      wand: "M15 4V2M15 16v-2M8 9h2M20 9h2M17.8 11.8L19 13M17.8 6.2L19 5M12.2 6.2L11 5M3 21l9-9",
      pause: "M7 4h3.5v16H7zM13.5 4H17v16h-3.5z",
      next: "M5 5l10 7-10 7zM17 5h2.5v14H17z",
      prev: "M19 5L9 12l10 7zM4.5 5H7v14H4.5z",
      shuffle: "M3 7h3.5c4.5 0 6.5 10 11 10H21M3 17h3.5c1.8 0 3-1.6 4.1-3.6M14 9c1-1.3 2.1-2 3.5-2H21M18 4l3 3-3 3M18 14l3 3-3 3",
      repeat: "M4 11V9a3 3 0 013-3h12M17 3l3 3-3 3M20 13v2a3 3 0 01-3 3H5M7 21l-3-3 3-3",
      heart: "M12 20.5s-8-4.9-8-11A4.5 4.5 0 0112 7a4.5 4.5 0 018 2.5c0 6.1-8 11-8 11z",
      plus: "M12 5v14M5 12h14",
      grid: "M4 4h7v7H4zM13 4h7v7h-7zM4 13h7v7H4zM13 13h7v7h-7z",
      list: "M8 6h12M8 12h12M8 18h12M4 6h.01M4 12h.01M4 18h.01",
      search: "M10.5 18a7.5 7.5 0 110-15 7.5 7.5 0 010 15zM16 16l5 5",
      music: "M9 18V5l11-2v13M9 18a3 3 0 11-6 0 3 3 0 016 0zM20 16a3 3 0 11-6 0 3 3 0 016 0z",
      sheet: "M6 3h9l4 4v14H6zM14 3v5h5M9 13h7M9 17h7M9 9h3",
      close: "M6 6l12 12M18 6L6 18",
      expand: "M4 9V4h5M20 9V4h-5M4 15v5h5M20 15v5h-5",
      collapse: "M9 4v5H4M15 4v5h5M9 20v-5H4M15 20v-5h5",
      volume: "M4 9h4l5-4v14l-5-4H4zM16.5 8.5a5 5 0 010 7M19 6a8.5 8.5 0 010 12",
      mute: "M4 9h4l5-4v14l-5-4H4zM17 9l5 6M22 9l-5 6",
      queue: "M4 6h11M4 11h11M4 16h7M17 14v7l5-3.5z",
      sparkles: "M12 3l1.8 4.7L18.5 9.5l-4.7 1.8L12 16l-1.8-4.7L5.5 9.5l4.7-1.8zM19 15l.9 2.1L22 18l-2.1.9L19 21l-.9-2.1L16 18l2.1-.9zM5 15l.7 1.6 1.6.7-1.6.7L5 19.6l-.7-1.6-1.6-.7 1.6-.7z",
      ab: "M3 18l3.5-12h1L11 18M4.5 14h5M14 6h4a3 3 0 010 6h-4zM14 12h4.5a3 3 0 010 6H14z",
      speed: "M12 14l4-5M4.5 18a9 9 0 1115 0",
      download: "M12 4v11M7 10l5 5 5-5M5 20h14",
      trash: "M4 7h16M10 11v6M14 11v6M6 7l1 13h10l1-13M9 7V4h6v3",
      edit: "M4 20h4L19 9l-4-4L4 16zM13.5 6.5l4 4",
      more: "M5 12h.01M12 12h.01M19 12h.01",
      back: "M15 5l-7 7 7 7",
      user: "M12 12a4 4 0 100-8 4 4 0 000 8zM4 21a8 8 0 0116 0",
      logout: "M14 4h4a2 2 0 012 2v12a2 2 0 01-2 2h-4M9 16l-4-4 4-4M5 12h10",
      playlist: "M4 6h12M4 11h12M4 16h8M18 13v8M14 17h8",
      mic: "M12 3a3 3 0 013 3v6a3 3 0 01-6 0V6a3 3 0 013-3zM5 11a7 7 0 0014 0M12 18v3",
      wave: "M2 12h2M6 8v8M10 4v16M14 7v10M18 10v4M22 12h0",
      folder: "M3 6h6l2 2h10v11H3z",
      refresh: "M20 11a8 8 0 10-2.3 5.7M20 4v7h-7",
      timer: "M12 8v5l3 2M9 2h6M12 21a8 8 0 110-16 8 8 0 010 16z",
      dice: "M5 3h14v18H5zM9 7h.01M15 7h.01M12 12h.01M9 17h.01M15 17h.01",
      star: "M12 3l2.8 5.8 6.2.9-4.5 4.4 1.1 6.2L12 17.4 6.4 20.3l1.1-6.2L3 9.7l6.2-.9z",
      clock: "M12 21a9 9 0 110-18 9 9 0 010 18zM12 7v5l3 2",
      layers: "M12 3l9 5-9 5-9-5zM3 13l9 5 9-5",
      copy: "M8 8h12v12H8zM4 16V4h12",
      info: "M12 21a9 9 0 110-18 9 9 0 010 18zM12 11v6M12 7h.01",
      guests: "M9 11a3.5 3.5 0 100-7 3.5 3.5 0 000 7zM2.5 20a6.5 6.5 0 0113 0M16 4.5a3.5 3.5 0 010 6.5M18 14a5.5 5.5 0 013.5 6",
      qr: "M4 4h6v6H4zM14 4h6v6h-6zM4 14h6v6H4zM14 14h2.5v2.5H14zM17.5 17.5H20V20h-2.5zM14 20h2M20 14v2",
      gear: "M12 15a3 3 0 100-6 3 3 0 000 6zM19.4 15a1.7 1.7 0 00.3 1.8l.1.1a2 2 0 11-2.8 2.8l-.1-.1a1.7 1.7 0 00-1.8-.3 1.7 1.7 0 00-1 1.5V21a2 2 0 11-4 0v-.1a1.7 1.7 0 00-1.1-1.5 1.7 1.7 0 00-1.8.3l-.1.1a2 2 0 11-2.8-2.8l.1-.1a1.7 1.7 0 00.3-1.8 1.7 1.7 0 00-1.5-1H3a2 2 0 110-4h.1a1.7 1.7 0 001.5-1.1 1.7 1.7 0 00-.3-1.8l-.1-.1a2 2 0 112.8-2.8l.1.1a1.7 1.7 0 001.8.3H9a1.7 1.7 0 001-1.5V3a2 2 0 114 0v.1a1.7 1.7 0 001 1.5 1.7 1.7 0 001.8-.3l.1-.1a2 2 0 112.8 2.8l-.1.1a1.7 1.7 0 00-.3 1.8V9a1.7 1.7 0 001.5 1H21a2 2 0 110 4h-.1a1.7 1.7 0 00-1.5 1z",
      external: "M14 4h6v6M20 4l-9 9M18 14v5a1 1 0 01-1 1H5a1 1 0 01-1-1V7a1 1 0 011-1h5",
      check: "M5 12.5l4.5 4.5L19 7",
      tag: "M3.5 12.5V4h8.5l9 9-8.5 8.5zM8 8h.01",
      filter: "M4 5h16l-6 7.5V19l-4 1.5v-8z",
      thumbdown: "M10 15v4a3 3 0 003 3l4-9V2H5.7a2 2 0 00-2 1.7l-1.4 9a2 2 0 002 2.3zM17 2h2.7A2.3 2.3 0 0122 4v7a2.3 2.3 0 01-2.3 2H17",
      help: "M12 21a9 9 0 100-18 9 9 0 000 18zM9.1 9.2a3 3 0 015.8.8c0 2-3 2.6-3 4.5M12 17.2h.01",
      home: "M3.5 11L12 3.5l8.5 7.5M5.5 9.5V20h4.5v-5.5h4V20h4.5V9.5",
      video: "M3 6.5h18v11H3zM10 9.5v5l4.5-2.5z",
      chevron: "M6 9l6 6 6-6",
      sliders: "M4 6h9M17 6h3M15 4v4M4 12h3M11 12h9M9 10v4M4 18h11M19 18h1M17 16v4",
      power: "M12 3v8M6.3 6.3a8 8 0 1011.4 0",
      book: "M5 4.5A1.5 1.5 0 016.5 3H19v15H6.5A1.5 1.5 0 005 19.5zM5 19.5A1.5 1.5 0 006.5 21H19",
      smile: "M12 21a9 9 0 100-18 9 9 0 000 18zM8.5 14.5s1.3 2 3.5 2 3.5-2 3.5-2M9 9.5h.01M15 9.5h.01",
      studio: "M5 4h14v6H5zM5 14h14v6H5zM8 7h.01M8 17h.01M12 7h4M12 17h4",
      bolt: "M13 2L4 14h7l-1 8 9-12h-7z",
      save: "M5 4h11l3 3v13H5zM8 4v5h7V4M8 20v-6h8v6"
    };
    const SOLID = /* @__PURE__ */ new Set(["play", "pause", "next", "prev"]);
    return (_ctx, _cache) => {
      return openBlock(), createElementBlock("svg", {
        class: "icon",
        width: props.size ?? 20,
        height: props.size ?? 20,
        viewBox: "0 0 24 24",
        fill: unref(SOLID).has(props.name) || props.filled ? "currentColor" : "none",
        stroke: "currentColor",
        "stroke-width": unref(SOLID).has(props.name) ? 0 : 1.8,
        "stroke-linecap": "round",
        "stroke-linejoin": "round",
        "aria-hidden": "true"
      }, [
        createBaseVNode("path", {
          d: PATHS[props.name] ?? PATHS.music
        }, null, 8, _hoisted_2$8)
      ], 8, _hoisted_1$9);
    };
  }
});
const _hoisted_1$8 = { class: "name" };
const _hoisted_2$7 = ["value"];
const _hoisted_3$6 = {
  key: 0,
  value: ""
};
const _hoisted_4$5 = ["value"];
const _hoisted_5$5 = {
  key: 0,
  class: "own"
};
const _hoisted_6$5 = ["value", "placeholder", "maxlength", "aria-label"];
const _hoisted_7$5 = ["title"];
const _hoisted_8$5 = { class: "hint" };
const OWN$1 = "own";
const _sfc_main$8 = /* @__PURE__ */ defineComponent({
  __name: "ComboField",
  props: {
    label: {},
    hint: {},
    placeholder: {},
    options: {},
    modelValue: {},
    own: { type: Boolean },
    describe: { type: Function },
    limit: {},
    lit: { type: Boolean },
    required: { type: Boolean },
    epoch: {}
  },
  emits: ["update:modelValue"],
  setup(__props, { emit: __emit }) {
    const props = __props;
    const emit2 = __emit;
    const typing = /* @__PURE__ */ ref(false);
    const input = /* @__PURE__ */ ref(null);
    const inList = computed(() => !props.modelValue || props.options.includes(props.modelValue));
    const shown = computed(() => props.own && (typing.value || !inList.value) ? OWN$1 : props.modelValue);
    watch(
      () => props.modelValue,
      (value) => {
        if (value && props.options.includes(value) && document.activeElement !== input.value) typing.value = false;
      }
    );
    watch(
      () => props.epoch,
      () => typing.value = false
    );
    function choose(value) {
      if (value === OWN$1) {
        typing.value = true;
        emit2("update:modelValue", "");
        void nextTick(() => input.value?.focus());
        return;
      }
      typing.value = false;
      emit2("update:modelValue", value);
    }
    function back() {
      typing.value = false;
      emit2("update:modelValue", "");
    }
    return (_ctx, _cache) => {
      return openBlock(), createElementBlock("div", {
        class: normalizeClass(["combo", { lit: __props.lit }])
      }, [
        createBaseVNode("label", _hoisted_1$8, [
          createBaseVNode("span", null, toDisplayString(__props.label), 1),
          createBaseVNode("select", {
            value: shown.value,
            class: normalizeClass({ empty: !shown.value }),
            onChange: _cache[0] || (_cache[0] = ($event) => choose($event.target.value))
          }, [
            !__props.required ? (openBlock(), createElementBlock("option", _hoisted_3$6, "-")) : createCommentVNode("", true),
            (openBlock(true), createElementBlock(Fragment, null, renderList(__props.options, (o) => {
              return openBlock(), createElementBlock("option", {
                key: o,
                value: o
              }, toDisplayString(__props.describe ? __props.describe(o) : o), 9, _hoisted_4$5);
            }), 128)),
            __props.own ? (openBlock(), createElementBlock("option", {
              key: 1,
              value: OWN$1
            }, "✎ Your own …")) : createCommentVNode("", true)
          ], 42, _hoisted_2$7)
        ]),
        shown.value === OWN$1 ? (openBlock(), createElementBlock("div", _hoisted_5$5, [
          createBaseVNode("input", {
            ref_key: "input",
            ref: input,
            value: __props.modelValue,
            placeholder: __props.placeholder,
            maxlength: __props.limit,
            "aria-label": `${__props.label}: your own`,
            onInput: _cache[1] || (_cache[1] = ($event) => emit2("update:modelValue", $event.target.value))
          }, null, 40, _hoisted_6$5),
          createBaseVNode("button", {
            type: "button",
            class: "back",
            title: `Back to the list of ${__props.label.toLowerCase()}s`,
            onClick: back
          }, "List", 8, _hoisted_7$5)
        ])) : createCommentVNode("", true),
        createBaseVNode("small", _hoisted_8$5, toDisplayString(__props.hint), 1)
      ], 2);
    };
  }
});
const _export_sfc = (sfc, props) => {
  const target = sfc.__vccOpts || sfc;
  for (const [key, val] of props) {
    target[key] = val;
  }
  return target;
};
const ComboField = /* @__PURE__ */ _export_sfc(_sfc_main$8, [["__scopeId", "data-v-a4b61f35"]]);
const SONG_FIELDS = ["template", "description", "genre", "mood", "tempo", "length", "vocals", "language", "voice", "theme", "lyrics_from", "lyrics", "key", "meter"];
const COVER_FIELDS = ["template", "description", "genre", "mood", "vocals", "language", "voice", "theme"];
const LIST_FIELDS = ["genre", "mood", "tempo", "length", "vocals", "language", "voice", "theme", "key", "meter"];
const LABELS = {
  genre: { label: "Genre", hint: "The kind of music - indie pop, synthwave, salsa …", placeholder: "e.g. synthwave" },
  mood: { label: "Mood", hint: "How it should feel", placeholder: "e.g. warm, hopeful" },
  tempo: { label: "Tempo", hint: "How fast: a feel or beats per minute", placeholder: "e.g. 110 BPM, upbeat" },
  length: { label: "Length", hint: "About how long the song is", placeholder: "e.g. 2:30" },
  vocals: { label: "Vocals", hint: "Sung, only a few phrases, or no singing at all", placeholder: "" },
  language: { label: "Language", hint: "The language of the lyrics", placeholder: "e.g. English" },
  voice: { label: "Voice", hint: "Who sings, and how", placeholder: "e.g. warm female vocal" },
  theme: { label: "Theme", hint: "What the lyrics are about", placeholder: "e.g. a summer night" },
  key: { label: "Key", hint: "Optional: the key it is in", placeholder: "e.g. A minor" },
  meter: { label: "Meter", hint: "Optional: the beats in a bar", placeholder: "e.g. 4/4, 6/8" }
};
const VOCALS_TEXT = {
  sung: "Sung - a song with lyrics",
  "sparse vocals": "Mostly music - a few sung phrases",
  instrumental: "Instrumental - no singing",
  "original lyrics": "The original lyrics, sung anew",
  "new lyrics": "New lyrics on the original melody"
};
const SUNG = /* @__PURE__ */ new Set(["sung", "sparse vocals", "original lyrics", "new lyrics"]);
const LYRICS_IDEA = "written from the idea below";
const OWN_LYRICS = "my own, sung as written below";
function applies(name, draft) {
  const list = draft.kind === "cover" ? COVER_FIELDS : SONG_FIELDS;
  if (!list.includes(name)) return false;
  const vocals = draft.fields.vocals || (draft.kind === "cover" ? "original lyrics" : "sung");
  if (["language", "voice", "theme", "lyrics_from", "lyrics"].includes(name) && !SUNG.has(vocals)) return false;
  if (draft.kind === "cover" && name === "theme" && vocals !== "new lyrics") return false;
  if (draft.kind === "cover" && name === "language" && vocals !== "new lyrics") return false;
  return true;
}
function fromTemplate(template, kind, form, keep = {}) {
  const given = template?.fields ?? {};
  const out = { template: template?.id ?? "none" };
  const names = kind === "cover" ? COVER_FIELDS : SONG_FIELDS;
  for (const name of names) if (name !== "template") out[name] = name === "description" ? (given[name] ?? "").trim() : (given[name] ?? "").split(/\s+/).join(" ").trim();
  if (kind === "song") {
    if (keep.lyrics_from === OWN_LYRICS) Object.assign(out, { lyrics_from: OWN_LYRICS, lyrics: keep.lyrics ?? "" });
    else out.lyrics_from = LYRICS_IDEA;
    const lengths = form.song.choices.length;
    if (!lengths.includes(out.length)) out.length = keep.length && lengths.includes(keep.length) ? keep.length : nearestLength(out.length || form.song.defaults.length || "", lengths);
    if (!form.song.choices.vocals.includes(out.vocals)) out.vocals = form.song.defaults.vocals || "sung";
  } else {
    out.vocals = given.vocals === "instrumental" ? "instrumental" : keep.vocals && form.cover.choices.vocals.includes(keep.vocals) ? keep.vocals : "original lyrics";
  }
  return out;
}
function lengthSeconds(option) {
  const match = /(\d+):(\d{2})/.exec(option);
  return match ? Number(match[1]) * 60 + Number(match[2]) : 0;
}
function nearestLength(wanted, lengths) {
  if (lengths.includes(wanted)) return wanted;
  const seconds = lengthSeconds(wanted);
  if (!lengths.length) return wanted;
  if (!seconds) return lengths.find((l) => l.startsWith("standard")) ?? lengths[Math.min(4, lengths.length - 1)];
  return lengths.reduce((best, l) => Math.abs(lengthSeconds(l) - seconds) < Math.abs(lengthSeconds(best) - seconds) ? l : best, lengths[0]);
}
function optionsFor(name, draft, form) {
  let list;
  if (name === "length") list = form.song.choices.length;
  else if (name === "vocals") list = draft.kind === "cover" ? form.cover.choices.vocals : form.song.choices.vocals;
  else list = form.values[name] ?? [];
  return list;
}
const ownAllowed = (name) => name !== "vocals";
function surprise(templates, kind, random = Math.random) {
  const pool = kind === "cover" ? templates.filter((t) => t.fields.vocals !== "instrumental" || random() < 0.3) : templates;
  if (!pool.length) return null;
  return pool[Math.floor(random() * pool.length)];
}
function missing(draft) {
  const out = [];
  if (draft.again === "take") return draft.documents?.title.trim() ? out : ["a title"];
  if (draft.kind === "cover" && !draft.source && draft.again !== "cover") out.push("the original recording");
  const template = draft.fields.template;
  if ((!template || template === "none") && !draft.fields.genre?.trim() && !draft.fields.description?.trim()) out.push("a style, a genre or a description");
  if (draft.fields.lyrics_from === OWN_LYRICS && applies("lyrics", draft) && !draft.fields.lyrics?.trim()) out.push("your lyrics");
  return out;
}
function requestOf(draft, studio = null, original = null) {
  const fields = {};
  if (draft.again !== "take") {
    for (const [name, value] of Object.entries(draft.fields)) if (name === "template" || name === "description" || applies(name, draft)) fields[name] = value;
  }
  const body = { fields };
  if (draft.again && draft.base) body.from = { song: draft.base.id, as: draft.again };
  else if (draft.kind === "cover" && draft.source) body.source = draft.source.id;
  if (draft.again === "take" && draft.documents) {
    const changed = {};
    for (const key of ["title", "style", "lyrics"]) {
      const text = draft.documents[key].trim();
      if (text && text !== (original?.[key] ?? "").trim()) changed[key] = text;
    }
    body.documents = changed;
  }
  if (studio && draft.studio) body.studio = studioRequest(studio, draft.studio, draft);
  if (draft.releaseNow !== void 0) body.release_now = draft.releaseNow;
  return body;
}
function retryRequest(job) {
  const body = { fields: job.fields ?? {} };
  if (job.again && job.from) body.from = { song: job.from.song, as: job.again };
  else if (job.source?.id) body.source = job.source.id;
  if (job.documents && Object.keys(job.documents).length) body.documents = job.documents;
  if (job.studio) body.studio = job.studio;
  if (job.release_now) body.release_now = true;
  if (job.engine && job.engine.id !== "yue2") body.engine = job.engine.id;
  return body;
}
const OWN = /* @__PURE__ */ new Set(["mode", "template", "description", "genre", "mood", "tempo", "length", "vocals", "language", "voice", "theme", "lyrics_from", "lyrics", "key", "meter", "source.audio"]);
const STUDIO_FIRST = ["writer.model", "score.composer", "abc_loop", "yue2_steps", "lyrics_fidelity", "finish.hq_mastering", "finish.cover_art"];
function studioGroups(spec) {
  const own = spec.fields.filter((f) => !OWN.has(f.id) && !f.fixed && f.type !== "upload");
  const groups = [
    { title: "The studio", part: "fields", fields: STUDIO_FIRST.map((id) => own.find((f) => f.id === id)).filter((f) => !!f) },
    { title: "The Song Brief", part: "fields", fields: own.filter((f) => !STUDIO_FIRST.includes(f.id) && !f.id.includes(".")) },
    { title: "An excerpt of the original", part: "fields", fields: own.filter((f) => f.id.startsWith("excerpt.")) },
    { title: "Export Release - folder, formats, tags", part: "release", fields: spec.release.filter((f) => !f.fixed) }
  ];
  return groups.filter((g) => g.fields.length);
}
function studioValue(field, values) {
  if (field.unavailable) return false;
  return field.id in values ? values[field.id] : field.default;
}
function studioApplies(field, values, draft, siblings = []) {
  for (const [parent, choices] of Object.entries(field.when ?? {})) {
    const sibling = siblings.find((f) => f.id === parent);
    const chosen = parent in values ? values[parent] : draft && parent in draft.fields ? draft.fields[parent] : sibling ? sibling.default : void 0;
    if (chosen !== void 0 && chosen !== "" && !choices.includes(String(chosen))) return false;
  }
  return true;
}
function studioStart(spec, defaults, song = null) {
  const fields = {};
  const release = {};
  for (const g of studioGroups(spec)) for (const f of g.fields) (g.part === "fields" ? fields : release)[f.id] = f.default;
  Object.assign(fields, pick(defaults?.fields, fields), pick(song?.fields, fields));
  Object.assign(release, pick(defaults?.release, release), pick(song?.release, release));
  for (const f of spec.fields) if (f.unavailable) delete fields[f.id];
  return { fields, release };
}
function againStudio(mode, remake) {
  if (!remake.studio || mode === "cover") return null;
  return mode === "take" ? remake.studio : { fields: remake.studio.fields, release: {} };
}
function pick(from, known2) {
  return Object.fromEntries(Object.entries(from ?? {}).filter(([k]) => k in known2));
}
function studioRequest(spec, values, draft) {
  const out = { fields: {}, release: {} };
  for (const g of studioGroups(spec)) {
    const own = values[g.part];
    for (const f of g.fields) if (!f.unavailable && studioApplies(f, own, draft, g.part === "release" ? spec.release : spec.fields)) out[g.part][f.id] = studioValue(f, own);
  }
  return out;
}
function studioSummary(values, spec) {
  if (!values) return "";
  const noCover = values.fields["finish.cover_art"] === false || !!spec?.fields.find((f2) => f2.id === "finish.cover_art")?.unavailable;
  const f = values.fields;
  const r = values.release;
  const formats = ["flac", "mp3", "wav"].filter((k) => r[k] === true).map((k) => k.toUpperCase());
  return [
    typeof f.abc_loop === "number" ? `ABC loop ${f.abc_loop}` : "",
    typeof f.yue2_steps === "number" ? `YuE2 ${f.yue2_steps} steps` : "",
    f["finish.hq_mastering"] === true ? "HQ mastering on" : "HQ mastering off",
    noCover ? "no cover art" : "cover art on",
    typeof f["writer.model"] === "string" ? String(f["writer.model"]).replace(/\.(gguf|safetensors)$/i, "") : "",
    typeof r.folder === "string" ? `output/${r.folder}` : "",
    formats.join(" + ")
  ].filter(Boolean).join(" · ");
}
function fieldsOf(remake, kind, form) {
  if (kind === "cover") return fromTemplate(null, "cover", form);
  const out = { ...fromTemplate(null, "song", form), ...remake.fields };
  out.template = remake.fields.template && form.templates.some((t) => t.id === remake.fields.template) ? remake.fields.template : "none";
  out.length = nearestLength(out.length || form.song.defaults.length || "", form.song.choices.length);
  if (!form.song.choices.vocals.includes(out.vocals)) out.vocals = form.song.defaults.vocals || "sung";
  return out;
}
const AGAIN_TEXT = {
  take: { title: "A new take", text: "The same song - title, words, notes - sung and played anew" },
  song: { title: "A new song like it", text: "Its style and brief - new words and music" },
  cover: { title: "A cover of it", text: "Its melody, in another style" }
};
function summary(draft) {
  const f = draft.fields;
  const parts = [f.genre, draft.kind === "song" ? f.length?.replace(/^.*\(about ([^)]*)\).*$/, "about $1") : `cover of ${draft.source?.title || "your song"}`];
  if (applies("voice", draft) && f.voice) parts.push(f.voice);
  else if (f.vocals === "instrumental") parts.push("instrumental");
  if (applies("language", draft) && f.language) parts.push(f.language);
  return parts.filter(Boolean).join(" · ");
}
function clock(seconds) {
  const s = Math.max(0, Math.floor(seconds));
  const h = Math.floor(s / 3600);
  const m = Math.floor(s % 3600 / 60);
  const rest = String(s % 60).padStart(2, "0");
  return h ? `${h}:${String(m).padStart(2, "0")}:${rest}` : `${m}:${rest}`;
}
function timeOfDay(epoch, rough = false, now2 = Date.now() / 1e3) {
  let t = epoch;
  if (rough) t = Math.max(Math.ceil(now2 / 300) * 300, Math.round(epoch / 300) * 300);
  const date = new Date(t * 1e3);
  return `${String(date.getHours()).padStart(2, "0")}:${String(date.getMinutes()).padStart(2, "0")}`;
}
function untilText(epoch, now2) {
  const minutes = Math.round((epoch - now2) / 60);
  if (minutes <= 1) return "in a moment";
  if (minutes < 60) return `about ${minutes} min`;
  const h = Math.floor(minutes / 60);
  const m = Math.round(minutes % 60 / 5) * 5;
  return `about ${h} h${m ? ` ${m} min` : ""}`;
}
function stateOf(job, now2) {
  switch (job.status) {
    case "waiting":
      return {
        title: job.position ? `#${job.position} in line` : "In line",
        detail: job.eta ? `ready about ${timeOfDay(job.eta, true, now2)}${job.note ? ` · ${job.note}` : ""}` : job.note,
        tone: "wait"
      };
    case "sending":
    case "queued":
      return { title: "Starting …", detail: job.eta ? `ready about ${timeOfDay(job.eta, true, now2)}` : job.note || "in the studio’s queue", tone: "busy" };
    case "running": {
      const elapsed = job.started ? now2 - job.started : 0;
      const stage = job.stage?.text ? `${job.stage.text[0].toUpperCase()}${job.stage.text.slice(1)}` : "Being made";
      return { title: `${stage} …`, detail: `${clock(elapsed)}${job.eta ? ` · ready about ${timeOfDay(job.eta, true, now2)}` : ""}`, tone: "busy" };
    }
    case "done":
      if (job.release === "maker") return { title: "Ready - hear it first", detail: job.mine ? "only you hear it now: release it, or not" : "its maker hears it first", tone: "done" };
      if (job.release === "admin") return { title: "Waiting for approval", detail: "an admin hears it before everybody does", tone: "wait" };
      if (job.release === "discarded") return { title: "Not released", detail: "kept aside - nobody else hears it", tone: "off" };
      if (job.release === "rejected") return { title: "Not approved", detail: "kept aside - nobody else hears it", tone: "off" };
      return { title: `Ready${job.finished ? ` ${timeOfDay(job.finished)}` : ""}`, detail: job.result?.song ? "in the library - and at the party" : "finding it in the library …", tone: "done" };
    case "failed":
      return { title: "That did not work", detail: job.error || "the studio stopped", tone: "bad" };
    default:
      return { title: "Stopped", detail: "", tone: "off" };
  }
}
function progressOf(job, now2) {
  if (job.status === "done") return 1;
  if (job.status !== "running" || !job.started) return 0;
  return Math.min(0.96, Math.max(0.02, (now2 - job.started) / Math.max(30, job.estimate)));
}
const titleOf = (job) => job.result?.title || job.label;
const _hoisted_1$7 = ["aria-expanded"];
const _hoisted_2$6 = { class: "badge" };
const _hoisted_3$5 = { class: "what" };
const _hoisted_4$4 = {
  key: 0,
  class: "body"
};
const _hoisted_5$4 = { class: "grid" };
const _hoisted_6$4 = ["title"];
const _hoisted_7$4 = { class: "name" };
const _hoisted_8$4 = {
  key: 0,
  class: "toggle"
};
const _hoisted_9$4 = ["checked", "disabled", "onChange"];
const _hoisted_10$4 = ["value", "onChange"];
const _hoisted_11$4 = ["value"];
const _hoisted_12$4 = ["value"];
const _hoisted_13$4 = {
  key: 2,
  class: "range"
};
const _hoisted_14$3 = ["min", "max", "step", "value", "onInput"];
const _hoisted_15$2 = ["min", "max", "step", "value", "onChange"];
const _hoisted_16$2 = ["step", "value", "onChange"];
const _hoisted_17$2 = ["value", "onInput"];
const _hoisted_18$2 = ["value", "placeholder", "onInput"];
const _hoisted_19$2 = { key: 6 };
const _hoisted_20$2 = {
  key: 7,
  class: "missing"
};
const _hoisted_21$2 = { key: 8 };
const _hoisted_22$2 = { key: 9 };
const _sfc_main$7 = /* @__PURE__ */ defineComponent({
  __name: "StudioPanel",
  props: {
    spec: {},
    values: {},
    draft: {},
    warnings: {}
  },
  setup(__props) {
    const props = __props;
    const open = /* @__PURE__ */ ref(false);
    const groups = computed(() => studioGroups(props.spec));
    const summary2 = computed(() => studioSummary(props.values, props.spec));
    function set(group, field, value) {
      props.values[group.part][field.id] = value;
    }
    function siblings(group) {
      return group.part === "release" ? props.spec.release : props.spec.fields;
    }
    function shown(group, field) {
      return studioApplies(field, props.values[group.part], props.draft, siblings(group));
    }
    const PLAIN = {
      "writer.model": { label: "Writer model", hint: "The language model that writes the title, the style and the lyrics." }
    };
    const label = (field) => {
      const text = (PLAIN[field.id]?.label ?? field.label.replace(/_/g, " ")).replace(/\b(flac|mp3|wav|srt)\b/gi, (name) => name.toUpperCase());
      return text.charAt(0).toUpperCase() + text.slice(1);
    };
    const ranged = (field) => field.minimum !== void 0 && field.maximum !== void 0 && field.maximum - field.minimum <= 1e3;
    const step = (field) => field.step ?? (field.type === "integer" ? 1 : 0.1);
    function number(group, field, text) {
      const value = Number(text);
      if (text.trim() === "" || Number.isNaN(value)) return;
      set(group, field, field.type === "integer" ? Math.round(value) : value);
    }
    function missingFile(field, value) {
      const text = String(value ?? "");
      return field.type === "choice" && /\.(safetensors|gguf|ckpt|pt|pth|bin|onnx)$/i.test(text) && !(field.choices ?? []).includes(text);
    }
    function hint(field) {
      if (PLAIN[field.id]) return PLAIN[field.id].hint;
      let out = "";
      for (const sentence of field.description.split(/(?<=[^.][.!?])\s/)) {
        out = out ? `${out} ${sentence}` : sentence;
        if (out.length >= 50 && !/\be\.g\.$/.test(out)) break;
      }
      return out;
    }
    return (_ctx, _cache) => {
      return openBlock(), createElementBlock("section", {
        class: normalizeClass(["studio", { open: open.value }])
      }, [
        createBaseVNode("button", {
          type: "button",
          class: "head",
          "aria-expanded": open.value,
          onClick: _cache[0] || (_cache[0] = ($event) => open.value = !open.value)
        }, [
          createBaseVNode("span", _hoisted_2$6, [
            createVNode(_sfc_main$9, {
              name: "gear",
              size: 20
            })
          ]),
          createBaseVNode("span", _hoisted_3$5, [
            _cache[1] || (_cache[1] = createBaseVNode("b", null, "Every setting of the studio", -1)),
            createBaseVNode("small", null, toDisplayString(summary2.value || "the writer model, HQ mastering, cover art, the folder and the formats"), 1)
          ]),
          createVNode(_sfc_main$9, {
            name: open.value ? "up" : "down",
            size: 18
          }, null, 8, ["name"])
        ], 8, _hoisted_1$7),
        open.value ? (openBlock(), createElementBlock("div", _hoisted_4$4, [
          _cache[4] || (_cache[4] = createBaseVNode("p", { class: "lead" }, "You have the whole studio here - from the player in your network or as the admin: every field of the template and of Export Release. What is not changed stays as the template has it.", -1)),
          (openBlock(true), createElementBlock(Fragment, null, renderList(__props.warnings ?? [], (w) => {
            return openBlock(), createElementBlock("p", {
              key: w,
              class: "warn"
            }, [
              createVNode(_sfc_main$9, {
                name: "info",
                size: 13
              }),
              createTextVNode(" " + toDisplayString(w), 1)
            ]);
          }), 128)),
          (openBlock(true), createElementBlock(Fragment, null, renderList(groups.value, (group) => {
            return openBlock(), createElementBlock("div", {
              key: group.title,
              class: "group"
            }, [
              createBaseVNode("h4", null, toDisplayString(group.title), 1),
              createBaseVNode("div", _hoisted_5$4, [
                (openBlock(true), createElementBlock(Fragment, null, renderList(group.fields, (field) => {
                  return openBlock(), createElementBlock(Fragment, {
                    key: field.id
                  }, [
                    shown(group, field) ? (openBlock(), createElementBlock("label", {
                      key: 0,
                      class: normalizeClass(["field", [field.type, { off: !!field.unavailable, wide: field.type === "text" || field.type === "string" && field.id.includes("comment") }]]),
                      title: field.description
                    }, [
                      createBaseVNode("span", _hoisted_7$4, toDisplayString(label(field)), 1),
                      field.type === "boolean" ? (openBlock(), createElementBlock("span", _hoisted_8$4, [
                        createBaseVNode("input", {
                          type: "checkbox",
                          checked: unref(studioValue)(field, __props.values[group.part]) === true,
                          disabled: !!field.unavailable,
                          onChange: ($event) => set(group, field, $event.target.checked)
                        }, null, 40, _hoisted_9$4),
                        _cache[2] || (_cache[2] = createBaseVNode("i", null, null, -1)),
                        createBaseVNode("em", null, toDisplayString(unref(studioValue)(field, __props.values[group.part]) === true ? "on" : "off"), 1)
                      ])) : field.type === "choice" ? (openBlock(), createElementBlock("select", {
                        key: 1,
                        value: String(unref(studioValue)(field, __props.values[group.part]) ?? ""),
                        onChange: ($event) => set(group, field, $event.target.value)
                      }, [
                        !(field.choices ?? []).includes(String(unref(studioValue)(field, __props.values[group.part]) ?? "")) ? (openBlock(), createElementBlock("option", {
                          key: 0,
                          value: String(unref(studioValue)(field, __props.values[group.part]) ?? "")
                        }, toDisplayString(unref(studioValue)(field, __props.values[group.part]) || "-"), 9, _hoisted_11$4)) : createCommentVNode("", true),
                        (openBlock(true), createElementBlock(Fragment, null, renderList(field.choices ?? [], (c) => {
                          return openBlock(), createElementBlock("option", {
                            key: c,
                            value: c
                          }, toDisplayString(c), 9, _hoisted_12$4);
                        }), 128))
                      ], 40, _hoisted_10$4)) : (field.type === "integer" || field.type === "number") && ranged(field) ? (openBlock(), createElementBlock("span", _hoisted_13$4, [
                        createBaseVNode("input", {
                          type: "range",
                          min: field.minimum,
                          max: field.maximum,
                          step: step(field),
                          value: Number(unref(studioValue)(field, __props.values[group.part]) ?? 0),
                          onInput: ($event) => number(group, field, $event.target.value)
                        }, null, 40, _hoisted_14$3),
                        createBaseVNode("input", {
                          type: "number",
                          min: field.minimum,
                          max: field.maximum,
                          step: step(field),
                          value: Number(unref(studioValue)(field, __props.values[group.part]) ?? 0),
                          onChange: ($event) => number(group, field, $event.target.value)
                        }, null, 40, _hoisted_15$2)
                      ])) : field.type === "integer" || field.type === "number" ? (openBlock(), createElementBlock("input", {
                        key: 3,
                        type: "number",
                        step: step(field),
                        value: Number(unref(studioValue)(field, __props.values[group.part]) ?? 0),
                        onChange: ($event) => number(group, field, $event.target.value)
                      }, null, 40, _hoisted_16$2)) : field.type === "text" ? (openBlock(), createElementBlock("textarea", {
                        key: 4,
                        rows: "3",
                        value: String(unref(studioValue)(field, __props.values[group.part]) ?? ""),
                        onInput: ($event) => set(group, field, $event.target.value)
                      }, null, 40, _hoisted_17$2)) : (openBlock(), createElementBlock("input", {
                        key: 5,
                        type: "text",
                        value: String(unref(studioValue)(field, __props.values[group.part]) ?? ""),
                        placeholder: field.id === "folder" ? "plenio/My-Songs" : "",
                        onInput: ($event) => set(group, field, $event.target.value)
                      }, null, 40, _hoisted_18$2)),
                      field.unavailable ? (openBlock(), createElementBlock("small", _hoisted_19$2, [
                        createVNode(_sfc_main$9, {
                          name: "info",
                          size: 12
                        }),
                        createTextVNode(" " + toDisplayString(field.unavailable), 1)
                      ])) : missingFile(field, unref(studioValue)(field, __props.values[group.part])) ? (openBlock(), createElementBlock("small", _hoisted_20$2, [
                        createVNode(_sfc_main$9, {
                          name: "info",
                          size: 12
                        }),
                        _cache[3] || (_cache[3] = createTextVNode(" ComfyUI does not find this model file. Was it started without your models folder? Settings › The studio shows how it starts. ", -1))
                      ])) : field.id === "folder" ? (openBlock(), createElementBlock("small", _hoisted_21$2, "A folder in ComfyUI’s output folder - it is made when it is not there.")) : hint(field) ? (openBlock(), createElementBlock("small", _hoisted_22$2, toDisplayString(hint(field)), 1)) : createCommentVNode("", true)
                    ], 10, _hoisted_6$4)) : createCommentVNode("", true)
                  ], 64);
                }), 128))
              ])
            ]);
          }), 128))
        ])) : createCommentVNode("", true)
      ], 2);
    };
  }
});
const StudioPanel = /* @__PURE__ */ _export_sfc(_sfc_main$7, [["__scopeId", "data-v-c9345416"]]);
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
function wall(styles, query = "", sung = "all") {
  const words = query.toLowerCase().split(/\s+/).filter(Boolean);
  const out = /* @__PURE__ */ new Map();
  for (const style of styles) {
    if (sung !== "all" && sung === "instrumental" !== isInstrumental(style)) continue;
    const text = [style.name, shortName(style), style.group, style.genre, style.tempo].join(" ").toLowerCase();
    if (!words.every((word) => text.includes(word))) continue;
    const list = out.get(style.group);
    if (list) list.push(style);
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
const _hoisted_1$6 = ["href", "title", "aria-label"];
const _hoisted_2$5 = ["title", "aria-label"];
const _sfc_main$6 = /* @__PURE__ */ defineComponent({
  __name: "ListenButton",
  props: {
    id: {},
    name: {}
  },
  setup(__props) {
    const props = __props;
    const tick = /* @__PURE__ */ shallowRef(0);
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
      ], 8, _hoisted_1$6)) : (openBlock(), createElementBlock("button", {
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
      ], 14, _hoisted_2$5));
    };
  }
});
const _hoisted_1$5 = {
  class: "box",
  role: "dialog",
  "aria-modal": "true",
  "aria-label": "Choose a style"
};
const _hoisted_2$4 = ["href"];
const _hoisted_3$4 = { class: "tools" };
const _hoisted_4$3 = {
  class: "seg",
  role: "radiogroup",
  "aria-label": "Sung or instrumental"
};
const _hoisted_5$3 = ["aria-checked", "onClick"];
const _hoisted_6$3 = { class: "columns" };
const _hoisted_7$3 = { "aria-label": "Families" };
const _hoisted_8$3 = ["onClick"];
const _hoisted_9$3 = ["data-family"];
const _hoisted_10$3 = { class: "grid" };
const _hoisted_11$3 = ["aria-pressed", "title", "onClick"];
const _hoisted_12$3 = { key: 0 };
const _hoisted_13$3 = ["href"];
const _hoisted_14$2 = {
  key: 0,
  class: "empty"
};
const _sfc_main$5 = /* @__PURE__ */ defineComponent({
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
    const emit2 = __emit;
    const query = /* @__PURE__ */ ref("");
    const sung = /* @__PURE__ */ ref("all");
    const search = /* @__PURE__ */ ref(null);
    const list = /* @__PURE__ */ ref(null);
    const families = computed(() => wall(props.styles, query.value, sung.value));
    const count = computed(() => families.value.reduce((n, [, styles]) => n + styles.length, 0));
    const initials = (name) => name.split(/\s+/).slice(0, 2).map((word) => word.charAt(0).toUpperCase()).join("");
    function toFamily(name) {
      list.value?.querySelector(`[data-family="${CSS.escape(name)}"]`)?.scrollIntoView({ block: "start", behavior: "smooth" });
    }
    function surprise2() {
      const pool = families.value.flatMap(([, styles]) => styles).filter((style2) => style2.id !== props.chosen);
      const style = pool[Math.floor(Math.random() * pool.length)];
      if (style) emit2("pick", style.id);
    }
    function key(event) {
      if (event.key !== "Escape") return;
      event.stopPropagation();
      if (query.value) query.value = "";
      else emit2("close");
    }
    const heard = /* @__PURE__ */ shallowRef("");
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
        onMousedown: _cache[4] || (_cache[4] = withModifiers(($event) => emit2("close"), ["self"])),
        onKeydown: key
      }, [
        createBaseVNode("div", _hoisted_1$5, [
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
            }, "All " + toDisplayString(unref(STYLE_COUNT)) + " songs ↗", 9, _hoisted_2$4),
            createBaseVNode("button", {
              type: "button",
              class: "close",
              "aria-label": "Close",
              title: "Close",
              onClick: _cache[0] || (_cache[0] = ($event) => emit2("close"))
            }, "✕")
          ]),
          createBaseVNode("div", _hoisted_3$4, [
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
            createBaseVNode("div", _hoisted_4$3, [
              (openBlock(), createElementBlock(Fragment, null, renderList([["all", "All"], ["sung", "Sung"], ["instrumental", "Instrumental"]], ([value, label]) => {
                return createBaseVNode("button", {
                  key: value,
                  type: "button",
                  role: "radio",
                  "aria-checked": sung.value === value,
                  class: normalizeClass({ on: sung.value === value }),
                  onClick: ($event) => sung.value = value
                }, toDisplayString(label), 11, _hoisted_5$3);
              }), 64))
            ]),
            createBaseVNode("button", {
              type: "button",
              class: "surprise",
              onClick: surprise2
            }, "Surprise me"),
            createBaseVNode("button", {
              type: "button",
              class: normalizeClass(["none", { on: !__props.chosen || __props.chosen === "none" }]),
              onClick: _cache[2] || (_cache[2] = ($event) => emit2("pick", "none"))
            }, toDisplayString(__props.none ?? "No style, I describe it myself"), 3)
          ]),
          createBaseVNode("div", _hoisted_6$3, [
            createBaseVNode("nav", _hoisted_7$3, [
              (openBlock(true), createElementBlock(Fragment, null, renderList(families.value, ([name, styles]) => {
                return openBlock(), createElementBlock("button", {
                  key: name,
                  type: "button",
                  onClick: ($event) => toFamily(name)
                }, [
                  createTextVNode(toDisplayString(name) + " ", 1),
                  createBaseVNode("span", null, toDisplayString(styles.length), 1)
                ], 8, _hoisted_8$3);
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
                  createBaseVNode("div", _hoisted_10$3, [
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
                          onClick: ($event) => emit2("pick", style.id)
                        }, [
                          createBaseVNode("span", {
                            class: "art",
                            style: normalizeStyle(unref(coverStyle)(style.id, __props.sheet) ?? void 0)
                          }, [
                            !unref(hasDemo)(style.id) ? (openBlock(), createElementBlock("i", _hoisted_12$3, toDisplayString(initials(style.name)), 1)) : createCommentVNode("", true)
                          ], 4),
                          createBaseVNode("b", null, toDisplayString(unref(shortName)(style)), 1),
                          createBaseVNode("small", null, toDisplayString(unref(factsOf)({ ...style, group: "" })), 1)
                        ], 8, _hoisted_11$3),
                        unref(hasDemo)(style.id) ? (openBlock(), createBlock(_sfc_main$6, {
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
                        }, "Whole song ↗", 8, _hoisted_13$3)) : createCommentVNode("", true)
                      ], 2);
                    }), 128))
                  ])
                ], 8, _hoisted_9$3);
              }), 128)),
              !count.value ? (openBlock(), createElementBlock("p", _hoisted_14$2, toDisplayString(__props.styles.length ? "No style fits. Try a word like “jazz”, or a tempo." : "The styles could not be read."), 1)) : createCommentVNode("", true)
            ], 512)
          ])
        ])
      ], 32);
    };
  }
});
const _hoisted_1$4 = { class: "text" };
const _hoisted_2$3 = { class: "do" };
const _hoisted_3$3 = ["href"];
const _sfc_main$4 = /* @__PURE__ */ defineComponent({
  __name: "StylePick",
  props: {
    templates: {},
    chosen: {},
    sheet: {}
  },
  emits: ["pick"],
  setup(__props, { emit: __emit }) {
    const props = __props;
    const emit2 = __emit;
    const open = /* @__PURE__ */ ref(false);
    const styles = computed(() => props.templates.map((t) => ({ id: t.id, name: t.name, group: t.group, genre: t.fields.genre, vocals: t.fields.vocals, tempo: t.fields.tempo })));
    const style = computed(() => styles.value.find((s) => s.id === props.chosen) ?? null);
    onBeforeUnmount(stopSample);
    function pick2(id) {
      open.value = false;
      emit2("pick", id);
    }
    return (_ctx, _cache) => {
      return openBlock(), createElementBlock("div", {
        class: normalizeClass(["stylepick", { empty: !style.value }])
      }, [
        createBaseVNode("button", {
          type: "button",
          class: "art",
          tabindex: "-1",
          "aria-hidden": "true",
          style: normalizeStyle(style.value ? unref(coverStyle)(style.value.id, __props.sheet) ?? void 0 : void 0),
          onClick: _cache[0] || (_cache[0] = ($event) => open.value = true)
        }, toDisplayString(style.value ? unref(hasDemo)(style.value.id) ? "" : "♪" : "?"), 5),
        createBaseVNode("div", _hoisted_1$4, [
          createBaseVNode("b", null, toDisplayString(style.value ? unref(shortName)(style.value) : "Choose a style"), 1),
          createBaseVNode("span", null, toDisplayString(style.value ? unref(factsOf)(style.value) : "It decides how your song sounds. Or describe it yourself below."), 1),
          createBaseVNode("div", _hoisted_2$3, [
            createBaseVNode("button", {
              type: "button",
              class: "choose",
              onClick: _cache[1] || (_cache[1] = ($event) => open.value = true)
            }, toDisplayString(style.value ? "Change style" : `Choose from ${__props.templates.length || unref(STYLE_COUNT)} styles`), 1),
            style.value && unref(hasDemo)(style.value.id) ? (openBlock(), createBlock(_sfc_main$6, {
              key: 0,
              id: style.value.id,
              name: unref(shortName)(style.value)
            }, null, 8, ["id", "name"])) : createCommentVNode("", true),
            createBaseVNode("a", {
              href: unref(hearUrl)(),
              target: "_blank",
              rel: "noopener noreferrer",
              title: "Opens Plenio’s demo page on GitHub: a whole song made from every style"
            }, "All " + toDisplayString(unref(STYLE_COUNT)) + " songs ↗", 9, _hoisted_3$3),
            renderSlot(_ctx.$slots, "default")
          ])
        ]),
        (openBlock(), createBlock(Teleport, { to: "body" }, [
          open.value ? (openBlock(), createBlock(_sfc_main$5, {
            key: 0,
            styles: styles.value,
            chosen: __props.chosen,
            sheet: __props.sheet,
            onPick: pick2,
            onClose: _cache[2] || (_cache[2] = ($event) => open.value = false)
          }, null, 8, ["styles", "chosen", "sheet"])) : createCommentVNode("", true)
        ]))
      ], 2);
    };
  }
});
const StylePick = /* @__PURE__ */ _export_sfc(_sfc_main$4, [["__scopeId", "data-v-1c9f0f00"]]);
const ACE_MUSIC = { name: "ACE Music", url: "https://acemusic.ai" };
function makeCredit(engine, kind, composer, ace) {
  if (engine === "ace_music_flash") return { lead: "Music generation powered by ", credit: ACE_MUSIC, tail: "" };
  if (kind === "song" && ace && composer !== "YuE2") return { lead: "Composition by ", credit: ACE_MUSIC, tail: " · Audio generation by YuE2" };
  return { lead: "Audio generation by YuE2 · music generation in Plenio powered by ", credit: ACE_MUSIC, tail: "" };
}
const presets = [{ "id": "draft", "name": "Draft", "text": "The fastest way to hear an idea", "icon": "bolt", "fields": {}, "studio": { "fields": { "abc_loop": 1, "yue2_steps": 16, "lyrics_fidelity": "standard", "finish.hq_mastering": false } } }, { "id": "standard", "name": "Standard", "text": "What the templates do - a good song in a few minutes", "icon": "music", "fields": {}, "studio": { "fields": { "abc_loop": 3, "yue2_steps": 32, "lyrics_fidelity": "standard", "finish.hq_mastering": false } } }, { "id": "high", "name": "High Quality", "text": "A cleaner take, and the better of two for the words - takes about twice as long", "icon": "star", "fields": {}, "studio": { "fields": { "abc_loop": 3, "yue2_steps": 48, "lyrics_fidelity": "high - best of 2 takes", "finish.hq_mastering": false } } }, { "id": "ultra", "name": "Ultra (experimental)", "text": "Everything at its most careful, with HQ mastering - takes longest", "icon": "layers", "fields": {}, "studio": { "fields": { "abc_loop": 4, "yue2_steps": 64, "lyrics_fidelity": "highest - best of 3 takes", "finish.hq_mastering": true } } }];
const makePresets = {
  presets
};
const BUILT_IN_PRESETS = makePresets.presets.map((preset) => ({
  ...preset,
  builtIn: true
}));
const PERFORMANCE_FIELDS = ["abc_loop", "yue2_steps", "lyrics_fidelity", "finish.hq_mastering"];
function presetOf(name, draft, id = `my-${Date.now().toString(36)}`) {
  const fields = {};
  for (const key of PERFORMANCE_FIELDS) if (draft.studio && key in draft.studio.fields) fields[key] = draft.studio.fields[key];
  return {
    id,
    name: name.trim().slice(0, 40) || "My preset",
    text: "",
    icon: "save",
    fields: {},
    studio: { fields }
  };
}
function presetLine(preset) {
  const f = preset.studio?.fields ?? {};
  return [
    "abc_loop" in f ? `ABC loop ${f.abc_loop}` : "",
    "yue2_steps" in f ? `YuE2 ${f.yue2_steps} steps` : "",
    "lyrics_fidelity" in f ? `lyrics fidelity ${String(f.lyrics_fidelity).replace(/ - /, ", ")}` : "",
    "finish.hq_mastering" in f ? `HQ mastering ${f["finish.hq_mastering"] ? "on" : "off"}` : ""
  ].filter(Boolean).join(" · ");
}
function presetModified(preset, draft, spec) {
  for (const [name, value] of Object.entries(preset.fields)) {
    if (name in draft.fields && name !== "length" && draft.fields[name] !== value) return true;
  }
  if (!spec || !draft.studio) return false;
  for (const part of ["fields", "release"]) {
    const fields = part === "fields" ? spec.fields : spec.release;
    for (const [id, value] of Object.entries(preset.studio?.[part] ?? {})) {
      const field = fields.find((f) => f.id === id);
      if (!field || field.fixed || field.unavailable) continue;
      const now2 = id in draft.studio[part] ? draft.studio[part][id] : field.default;
      if (now2 !== value) return true;
    }
  }
  return false;
}
function matchingPreset(presets2, draft, spec) {
  if (!spec) return null;
  return presets2.find((p2) => p2.builtIn && Object.keys(p2.studio?.fields ?? {}).length && !presetModified(p2, draft, spec)) ?? null;
}
function applyPreset(preset, draft, form, spec) {
  const set = [];
  for (const [name, value] of Object.entries(preset.fields)) {
    let next = value;
    if (name === "length") {
      if (draft.kind === "cover") continue;
      next = nearestLength(value, form.song.choices.length);
      if (!next) continue;
    }
    if (name === "vocals") {
      const choices = draft.kind === "cover" ? form.cover.choices.vocals : form.song.choices.vocals;
      if (!choices.includes(value)) continue;
    }
    if (name === "template" && value !== "none" && !form.templates.some((t) => t.id === value)) continue;
    draft.fields[name] = next;
    set.push(name);
  }
  if (spec && draft.studio) {
    for (const part of ["fields", "release"]) {
      const fields = part === "fields" ? spec.fields : spec.release;
      for (const [id, value] of Object.entries(preset.studio?.[part] ?? {})) {
        const field = fields.find((f) => f.id === id);
        if (!field || field.fixed || field.unavailable) continue;
        if (field.choices && !field.choices.includes(String(value))) continue;
        if (field.type === "boolean" && typeof value !== "boolean") continue;
        draft.studio[part][id] = value;
        set.push(id);
      }
    }
  }
  return { set, takes: spec ? Math.max(1, Math.min(4, preset.takes ?? 1)) : 1 };
}
const FORMAT_FIELDS = ["length", "vocals"];
function formatOf(preset) {
  const fields = Object.fromEntries(Object.entries(preset.fields).filter(([name]) => FORMAT_FIELDS.includes(name)));
  return Object.keys(fields).length ? { ...preset, fields, studio: void 0, takes: void 0 } : null;
}
function presetMatters(preset, draft, form, full) {
  if (full && (preset.takes || Object.keys(preset.studio?.fields ?? {}).length || Object.keys(preset.studio?.release ?? {}).length)) return true;
  return Object.entries(preset.fields).some(([name, value]) => {
    if (name === "length") return draft.kind !== "cover" && form.song.choices.length.length > 0;
    if (name === "vocals") return (draft.kind === "cover" ? form.cover.choices.vocals : form.song.choices.vocals).includes(value);
    return true;
  });
}
const AT_ONCE = 50;
const FIELD_LIMIT = 2e4;
const known = (values) => !!values && (Object.keys(values.fields).length > 0 || Object.keys(values.release).length > 0);
function studioOver(now2, before) {
  if (!known(now2)) return before;
  return { fields: { ...before?.fields, ...now2.fields }, release: { ...before?.release, ...now2.release } };
}
function rememberOf(draft, choice, before = null) {
  const fresh = !draft.again;
  const kind = fresh ? draft.kind : before?.kind ?? "song";
  const out = {
    kind,
    fields: fresh ? { ...before?.fields, ...draft.fields } : { ...before?.fields },
    releaseNow: choice.releaseNow
  };
  if (before?.quick) out.quick = before.quick;
  if (before?.more !== void 0) out.more = before.more;
  const kept = (which) => !before ? void 0 : before.kind === which ? { vocals: before.fields.vocals, studio: before.studio } : before.other;
  const own = kept(kind);
  const rest = kept(kind === "song" ? "cover" : "song");
  let studio = own?.studio;
  if (fresh) studio = studioOver(draft.studio, own?.studio);
  else if (draft.kind === kind && known(draft.studio)) studio = { fields: { ...own?.studio?.fields, ...draft.studio.fields }, release: { ...own?.studio?.release } };
  if (studio) out.studio = studio;
  const other = { vocals: (fresh ? choice.other?.vocals : void 0) ?? rest?.vocals, studio: studioOver(fresh ? choice.other?.studio : void 0, rest?.studio) };
  if (other.vocals || other.studio) out.other = { ...other.vocals ? { vocals: other.vocals } : {}, ...other.studio ? { studio: other.studio } : {} };
  const source = fresh ? draft.source : before?.source;
  if (source?.id) out.source = { id: source.id, name: source.name, title: source.title, seconds: source.seconds };
  const preset = choice.preset || (fresh ? "" : before?.preset);
  if (preset) out.preset = preset;
  const engine = fresh ? choice.engine : before?.engine;
  if (engine && engine !== "yue2") out.engine = engine;
  const count = fresh ? choice.count : before?.count ?? 1;
  if (count > 1) {
    out.count = count;
    out.several = fresh ? choice.several : before?.several;
  }
  return out;
}
function newSong(before) {
  if (!before) return null;
  const { source: _source, quick: _quick, ...rest } = before;
  return { ...rest, kind: "song", fields: {}, ...before.kind === "song" ? {} : { studio: before.other?.studio, other: before.studio ? { studio: before.studio } : void 0 } };
}
function studioOf(raw) {
  if (!raw || typeof raw !== "object") return void 0;
  const part = (values) => values && typeof values === "object" ? { ...values } : {};
  return { fields: part(raw.fields), release: part(raw.release) };
}
function rememberedOf(raw) {
  if (!raw || typeof raw !== "object") return null;
  const value = raw;
  const kind = value.kind === "cover" ? "cover" : "song";
  const fields = {};
  const names = /* @__PURE__ */ new Set([...SONG_FIELDS, ...COVER_FIELDS]);
  if (value.fields && typeof value.fields === "object") {
    for (const [name, text] of Object.entries(value.fields)) {
      if (names.has(name) && typeof text === "string") fields[name] = text.slice(0, FIELD_LIMIT);
    }
  }
  const out = { kind, fields, releaseNow: value.releaseNow === true };
  const studio = studioOf(value.studio);
  if (studio) out.studio = studio;
  if (value.other && typeof value.other === "object") {
    const other = value.other;
    const values = studioOf(other.studio);
    out.other = { ...typeof other.vocals === "string" ? { vocals: other.vocals.slice(0, 40) } : {}, ...values ? { studio: values } : {} };
  }
  const source = value.source;
  if (source && typeof source === "object" && typeof source.id === "string" && /^[0-9a-f]{16}$/.test(source.id)) {
    out.source = { id: source.id, name: String(source.name ?? "").slice(0, 200), title: String(source.title ?? "").slice(0, 200), seconds: Number(source.seconds) || 0 };
  }
  if (typeof value.engine === "string" && value.engine) out.engine = value.engine.slice(0, 40);
  const quick = value.quick;
  if (quick && typeof quick === "object") out.quick = { about: typeof quick.about === "string" ? quick.about.slice(0, FIELD_LIMIT) : "", style: typeof quick.style === "string" ? quick.style.slice(0, 120) : "none" };
  if (typeof value.more === "boolean") out.more = value.more;
  if (typeof value.preset === "string" && value.preset) out.preset = value.preset.slice(0, 40);
  if (typeof value.count === "number" && Number.isInteger(value.count) && value.count >= 2 && value.count <= AT_ONCE) {
    out.count = value.count;
    out.several = value.several === "songs" ? "songs" : "takes";
  }
  return out;
}
function restoredFields(remembered, kind, form) {
  const kept = remembered.fields;
  const template = form.templates.find((t) => t.id === kept.template) ?? null;
  const out = fromTemplate(template, kind, form);
  for (const name of SONG_FIELDS) {
    const value = kept[name];
    if (value === void 0 || name === "template") continue;
    if (name === "length") {
      if (value) out.length = nearestLength(value, form.song.choices.length);
      continue;
    }
    if (name === "vocals") {
      const choices = kind === "cover" ? form.cover.choices.vocals : form.song.choices.vocals;
      if (choices.includes(value)) out.vocals = value;
      continue;
    }
    if (name === "lyrics_from") {
      if (value === LYRICS_IDEA || value === OWN_LYRICS) out.lyrics_from = value;
      continue;
    }
    out[name] = value;
  }
  return out;
}
function restoredKind(remembered, form) {
  return remembered.kind === "cover" && form.covers ? "cover" : "song";
}
const SECTION_TAGS = ["Intro", "Verse", "Pre-Chorus", "Chorus", "Bridge", "Interlude", "Instrumental", "Outro"];
const MAX_OWN_TAGS = 30;
const OWN_TAG_LENGTH = 40;
function ownTag(text) {
  const tag = text.replace(/[[\]\r\n]+/g, " ").replace(/\s+/g, " ").trim().slice(0, OWN_TAG_LENGTH).trim();
  return tag || null;
}
function ownTags(raw, offered = []) {
  if (!Array.isArray(raw)) return [];
  const seen = new Set(offered.map((tag) => tag.toLowerCase()));
  const out = [];
  for (const item of raw) {
    const tag = typeof item === "string" ? ownTag(item) : null;
    if (!tag || seen.has(tag.toLowerCase())) continue;
    seen.add(tag.toLowerCase());
    out.push(tag);
    if (out.length === MAX_OWN_TAGS) break;
  }
  return out;
}
function insertTag(text, tag, at2 = text.length) {
  const cut = Math.max(0, Math.min(at2, text.length));
  let before = text.slice(0, cut);
  let after = text.slice(cut);
  if (before && !before.endsWith("\n")) {
    before = before.replace(/[ \t]+$/, "") + "\n";
    after = after.replace(/^[ \t]+/, "");
  }
  const lines = before.split("\n");
  const previous = lines.length >= 2 ? lines[lines.length - 2] : "";
  const gap = previous.trim() ? "\n" : "";
  const line = `[${tag}]`;
  const caret = before.length + gap.length + line.length + 1;
  return { text: `${before}${gap}${line}${after.startsWith("\n") ? "" : "\n"}${after}`, caret };
}
const _hoisted_1$3 = {
  key: 0,
  class: "from"
};
const _hoisted_2$2 = { class: "song" };
const _hoisted_3$2 = { class: "art" };
const _hoisted_4$2 = ["src"];
const _hoisted_5$2 = { class: "what" };
const _hoisted_6$2 = { key: 0 };
const _hoisted_7$2 = {
  key: 0,
  class: "kinds again",
  role: "radiogroup",
  "aria-label": "What to make of it"
};
const _hoisted_8$2 = ["aria-checked", "disabled", "title", "onClick"];
const _hoisted_9$2 = { class: "badge" };
const _hoisted_10$2 = {
  key: 1,
  class: "step take"
};
const _hoisted_11$2 = { class: "doc" };
const _hoisted_12$2 = ["maxlength"];
const _hoisted_13$2 = { class: "doc" };
const _hoisted_14$1 = ["maxlength"];
const _hoisted_15$1 = {
  key: 0,
  class: "doc"
};
const _hoisted_16$1 = {
  key: 0,
  class: "new"
};
const _hoisted_17$1 = ["maxlength"];
const _hoisted_18$1 = {
  key: 1,
  class: "tags",
  "aria-label": "Section tags"
};
const _hoisted_19$1 = ["title", "onClick"];
const _hoisted_20$1 = ["title", "onClick"];
const _hoisted_21$1 = {
  key: 2,
  class: "note"
};
const _hoisted_22$1 = {
  key: 2,
  class: "kinds",
  role: "radiogroup",
  "aria-label": "What to make"
};
const _hoisted_23$1 = ["aria-checked"];
const _hoisted_24$1 = { class: "badge" };
const _hoisted_25 = ["aria-checked"];
const _hoisted_26 = { class: "badge" };
const _hoisted_27 = {
  key: 3,
  class: "presets",
  "aria-label": "Performance presets"
};
const _hoisted_28 = { class: "label" };
const _hoisted_29 = { class: "row" };
const _hoisted_30 = ["title", "onClick"];
const _hoisted_31 = ["onClick"];
const _hoisted_32 = {
  key: 0,
  class: "preset-note"
};
const _hoisted_33 = {
  key: 0,
  class: "sets"
};
const _hoisted_34 = {
  key: 1,
  class: "sets"
};
const _hoisted_35 = {
  key: 4,
  class: "note original"
};
const _hoisted_36 = {
  key: 5,
  class: "step"
};
const _hoisted_37 = { class: "file" };
const _hoisted_38 = { class: "file" };
const _hoisted_39 = {
  key: 0,
  class: "listen"
};
const _hoisted_40 = ["src"];
const _hoisted_41 = {
  key: 6,
  class: "step"
};
const _hoisted_42 = {
  key: 0,
  class: "chosen"
};
const _hoisted_43 = { class: "vibes" };
const _hoisted_44 = ["onClick"];
const _hoisted_45 = {
  key: 7,
  class: "step"
};
const _hoisted_46 = ["maxlength", "placeholder"];
const _hoisted_47 = {
  class: "lyricsfrom",
  role: "radiogroup",
  "aria-label": "The lyrics"
};
const _hoisted_48 = ["aria-checked"];
const _hoisted_49 = ["aria-checked"];
const _hoisted_50 = ["rows", "maxlength", "placeholder", "aria-label"];
const _hoisted_51 = {
  key: 0,
  class: "tags",
  "aria-label": "Section tags"
};
const _hoisted_52 = ["title", "onClick"];
const _hoisted_53 = ["title", "onClick"];
const _hoisted_54 = ["title", "onClick"];
const _hoisted_55 = ["maxlength"];
const _hoisted_56 = {
  key: 8,
  class: "step"
};
const _hoisted_57 = { class: "fields" };
const _hoisted_58 = {
  key: 0,
  class: "note"
};
const _hoisted_59 = {
  key: 1,
  class: "note"
};
const _hoisted_60 = {
  key: 10,
  class: "note"
};
const _hoisted_61 = { class: "go" };
const _hoisted_62 = {
  key: 0,
  class: "many",
  role: "group",
  "aria-label": "Music model"
};
const _hoisted_63 = { class: "seg" };
const _hoisted_64 = ["onClick"];
const _hoisted_65 = { class: "note credit" };
const _hoisted_66 = ["href"];
const _hoisted_67 = {
  key: 1,
  class: "hint"
};
const _hoisted_68 = {
  key: 2,
  class: "many",
  role: "group",
  "aria-label": "How many"
};
const _hoisted_69 = { class: "seg" };
const _hoisted_70 = ["onClick"];
const _hoisted_71 = ["title"];
const _hoisted_72 = ["max", "value", "aria-label", "title"];
const _hoisted_73 = {
  key: 1,
  class: "seg kinds-of"
};
const _hoisted_74 = {
  key: 3,
  class: "now"
};
const _hoisted_75 = {
  key: 4,
  class: "what"
};
const _hoisted_76 = {
  key: 5,
  class: "what"
};
const _hoisted_77 = ["disabled"];
const _hoisted_78 = {
  key: 7,
  class: "hint"
};
const _hoisted_79 = {
  key: 8,
  class: "hint"
};
const _hoisted_80 = {
  key: 9,
  class: "hint"
};
const _hoisted_81 = {
  key: 10,
  class: "ordered",
  role: "status"
};
const _hoisted_82 = {
  key: 11,
  class: "error"
};
const ACCEPT = "audio/*,.mp3,.flac,.wav,.ogg,.m4a,.opus,.aac,.aif,.aiff";
const _sfc_main$3 = /* @__PURE__ */ defineComponent({
  __name: "MakeForm",
  props: {
    client: {},
    form: {},
    status: {},
    editing: {},
    remake: {},
    coverOf: { type: Function },
    presets: {},
    remembered: {},
    myTags: {},
    styleFirst: {}
  },
  emits: ["made", "cancel", "savePreset", "deletePreset", "remember", "tags"],
  setup(__props, { emit: __emit }) {
    const props = __props;
    const emit2 = __emit;
    const AGAIN = ["take", "song", "cover"];
    const AGAIN_ICON = { take: "refresh", song: "sparkles", cover: "mic" };
    const NO_DOCUMENTS = { title: "", style: "", lyrics: "" };
    const draft = /* @__PURE__ */ reactive({ kind: "song", fields: {}, source: null, again: null, base: null, documents: { ...NO_DOCUMENTS }, studio: { fields: {}, release: {} } });
    const lit = /* @__PURE__ */ ref(/* @__PURE__ */ new Set());
    const sending = /* @__PURE__ */ ref(false);
    const uploading = /* @__PURE__ */ ref(false);
    const error = /* @__PURE__ */ ref("");
    const listen = /* @__PURE__ */ ref("");
    const dragging = /* @__PURE__ */ ref(false);
    const lastGroup = /* @__PURE__ */ ref("");
    const epoch = /* @__PURE__ */ ref(0);
    let litTimer = 0;
    const templates = computed(() => props.form.templates);
    const vibes = computed(() => [...new Set(templates.value.map((t) => t.group))]);
    const chosen = computed(() => templates.value.find((t) => t.id === draft.fields.template) ?? null);
    const shownFields = computed(() => LIST_FIELDS.filter((name) => applies(name, draft)));
    const engine = /* @__PURE__ */ ref("yue2");
    const engines = computed(() => props.form.engines ?? []);
    const chosenEngine = computed(() => engines.value.find((e) => e.id === engine.value) ?? null);
    const credit = computed(() => makeCredit(isTake.value ? "yue2" : engine.value, draft.kind === "cover" ? "cover" : "song", draft.studio?.fields["score.composer"], !!props.form.ace_composer));
    const engineGone = computed(() => engine.value !== "yue2" && engines.value.length > 0 && !chosenEngine.value);
    const lacking = computed(() => missing(draft));
    const editingNow = computed(() => !!props.editing);
    const isTake = computed(() => draft.again === "take");
    const ownLyrics = computed(() => draft.fields.lyrics_from === OWN_LYRICS);
    function setLyricsFrom(choice2) {
      if (draft.fields.lyrics_from === choice2) return;
      const idea = templates.value.find((t) => t.id === draft.fields.template)?.fields.lyrics ?? "";
      if (choice2 === OWN_LYRICS && draft.fields.lyrics?.trim() === idea.trim()) draft.fields.lyrics = "";
      if (choice2 === LYRICS_IDEA && !draft.fields.lyrics?.trim()) draft.fields.lyrics = idea;
      draft.fields.lyrics_from = choice2;
    }
    const full = computed(() => !!props.status?.me.full);
    const spec = computed(() => full.value ? (draft.kind === "cover" ? props.form.studio?.cover : props.form.studio?.song) ?? null : null);
    const original = computed(() => props.remake?.documents ?? null);
    const changedLyrics = computed(() => isTake.value && !!original.value && (draft.documents?.lyrics ?? "").trim() !== original.value.lyrics.trim());
    const changedDocuments = computed(() => isTake.value && !!original.value && ["title", "style", "lyrics"].some((k) => (draft.documents?.[k] ?? "").trim() !== original.value?.[k].trim()));
    const baseCover = computed(() => draft.base?.id && props.coverOf ? props.coverOf(draft.base.id) : null);
    const docLimit = (name) => props.form.limits.documents?.[name] ?? (name === "lyrics" ? 2e4 : 2e3);
    const ahead = computed(() => props.status?.line.waiting ?? 0);
    const free = computed(() => props.status?.line.free ?? 0);
    const now2 = /* @__PURE__ */ ref(Date.now() / 1e3);
    const clockTimer = window.setInterval(() => now2.value = Date.now() / 1e3, 15e3);
    const releaseNow = /* @__PURE__ */ ref(false);
    const hearsFirst = computed(() => !!props.status?.settings.listen_first && props.status?.me.kind !== "admin");
    const count = /* @__PURE__ */ ref(1);
    const FEW = [1, 2, 3, 4];
    const mostAtOnce = computed(() => props.form.limits.at_once ?? AT_ONCE);
    const counting = /* @__PURE__ */ ref(false);
    const countBox = /* @__PURE__ */ ref(null);
    function countMore() {
      counting.value = true;
      if (count.value <= FEW.length) count.value = Math.min(FEW.length + 1, mostAtOnce.value);
      void nextTick(() => countBox.value?.select());
    }
    function countFew(n) {
      counting.value = false;
      count.value = n;
    }
    function countTyped(event, done = false) {
      const box = event.target;
      const typed = Math.round(Number(box.value));
      if (typed >= 1 && typed <= mostAtOnce.value) count.value = typed;
      else if (done && box.value.trim() && Number.isFinite(typed)) count.value = Math.max(1, Math.min(mostAtOnce.value, typed));
      if (done) box.value = String(count.value);
    }
    const several = /* @__PURE__ */ ref("takes");
    const chosenPreset = /* @__PURE__ */ ref("");
    const naming = /* @__PURE__ */ ref(false);
    const presetName = /* @__PURE__ */ ref("");
    const presets2 = computed(() => [...BUILT_IN_PRESETS, ...props.presets ?? []].filter((p2) => !props.form.templates.length || presetMatters(p2, draft, props.form, full.value)));
    function usePreset(preset) {
      const applied = applyPreset(preset, draft, props.form, spec.value);
      if (full.value && preset.takes) {
        count.value = applied.takes;
        if (applied.takes > 1) several.value = "takes";
      }
      chosenPreset.value = preset.id;
      epoch.value += 1;
      light(applied.set.filter((name) => !name.includes(".")));
    }
    function savePreset() {
      const preset = presetOf(presetName.value, draft);
      emit2("savePreset", preset);
      chosenPreset.value = preset.id;
      naming.value = false;
      presetName.value = "";
    }
    const activePreset = computed(() => presets2.value.find((p2) => p2.id === chosenPreset.value) ?? matchingPreset(presets2.value, draft, spec.value));
    const activeModified = computed(() => !!activePreset.value && presetModified(activePreset.value, draft, spec.value));
    function presetLabel(p2) {
      return p2.id === activePreset.value?.id && activeModified.value ? `${p2.name} (modified)` : p2.name;
    }
    function counts() {
      if (!full.value || count.value <= 1 || editingNow.value) return {};
      if (isTake.value || several.value === "takes") return { takes: count.value };
      return { copies: count.value };
    }
    function light(names) {
      lit.value = new Set(names);
      window.clearTimeout(litTimer);
      litTimer = window.setTimeout(() => lit.value = /* @__PURE__ */ new Set(), 1400);
    }
    function useTemplate(template) {
      if (!template) {
        draft.fields.template = "none";
        return;
      }
      const filled = fromTemplate(template, draft.kind, props.form, draft.fields);
      Object.assign(draft.fields, filled);
      const preset = presets2.value.find((p2) => p2.id === chosenPreset.value);
      const format = preset ? formatOf(preset) : null;
      if (format) applyPreset(format, draft, props.form, null);
      epoch.value += 1;
      light(Object.keys(filled).filter((k) => filled[k]));
    }
    function pick2(id) {
      useTemplate(templates.value.find((t) => t.id === id) ?? null);
    }
    function vibe(group) {
      const all = templates.value.filter((t) => t.group === group);
      const sung = all.filter((t) => t.fields.vocals !== "instrumental");
      const pool = (draft.kind === "song" && sung.length ? sung : all).filter((t) => t.id !== draft.fields.template);
      const found = pool.length ? pool[Math.floor(Math.random() * pool.length)] : all[0];
      lastGroup.value = group;
      useTemplate(found ?? null);
    }
    function surpriseMe() {
      const found = surprise(templates.value, draft.kind);
      lastGroup.value = found?.group ?? "";
      useTemplate(found);
    }
    const other = /* @__PURE__ */ ref({});
    function setKind(kind) {
      if (draft.kind === kind) return;
      const back = other.value;
      other.value = { vocals: draft.fields.vocals, studio: full.value ? draft.studio : back.studio };
      draft.kind = kind;
      const offered = kind === "cover" ? props.form.cover.choices.vocals : props.form.song.choices.vocals;
      if (back.vocals && offered.includes(back.vocals)) draft.fields.vocals = back.vocals;
      else if (kind === "cover") draft.fields.vocals = draft.fields.vocals === "instrumental" ? "instrumental" : "original lyrics";
      else {
        draft.fields.vocals = draft.fields.vocals === "instrumental" ? "instrumental" : "sung";
      }
      if (kind === "song") draft.fields.length = draft.fields.length || props.form.song.defaults.length || props.form.song.choices.length[0];
      studioFor(kind, back.studio ?? null);
    }
    function studioFor(kind, song = null) {
      const found = full.value ? kind === "cover" ? props.form.studio?.cover : props.form.studio?.song : null;
      draft.studio = found ? studioStart(found, props.form.studio?.defaults, song) : { fields: {}, release: {} };
    }
    function setAgain(mode) {
      const remake = props.remake;
      if (!remake || !remake.can[mode]) return;
      error.value = "";
      draft.again = mode;
      draft.base = remake.song;
      draft.documents = { ...remake.documents };
      if (mode === "take") {
        draft.kind = remake.kind;
        draft.fields = { ...remake.fields };
        draft.source = null;
      } else if (mode === "song") {
        draft.kind = "song";
        draft.fields = fieldsOf(remake, "song", props.form);
        draft.source = null;
      } else {
        draft.kind = "cover";
        draft.fields = fieldsOf(remake, "cover", props.form);
        draft.source = { id: "", name: "", title: remake.song.title, seconds: remake.song.seconds };
      }
      studioFor(draft.kind, againFrom(mode, remake));
      epoch.value += 1;
    }
    function againFrom(mode, remake) {
      const song = againStudio(mode, remake);
      const kept = props.remembered;
      const mine = mode === "take" || !kept ? void 0 : kept.kind === draft.kind ? kept.studio : kept.other?.studio;
      return mine ? { fields: song?.fields ?? mine.fields, release: mine.release } : song;
    }
    let opened = null;
    const asText = () => JSON.stringify([draft.kind, draft.fields, draft.source, draft.studio, other.value, chosenPreset.value, count.value, several.value, releaseNow.value, engine.value]);
    function choice() {
      const wanted = props.remembered?.engine;
      const missed = !!wanted && engine.value === "yue2" && !engines.value.some((e) => e.id === wanted);
      return { preset: chosenPreset.value, count: full.value ? count.value : props.remembered?.count ?? 1, several: several.value, releaseNow: releaseNow.value, engine: missed ? wanted : engine.value, other: other.value };
    }
    function keep() {
      opened = null;
      ordered.value = "";
      emit2("remember", rememberOf(draft, choice(), props.remembered ?? null));
    }
    const ordered = /* @__PURE__ */ ref("");
    function start() {
      error.value = "";
      const job = props.editing;
      if (job?.fields) {
        draft.kind = job.kind;
        draft.fields = { ...job.fields };
        draft.source = job.source ?? null;
        draft.again = job.again ?? null;
        draft.base = job.from ? { id: job.from.song, title: job.from.title, seconds: job.from.seconds, genre: "", cover: false, other: false, model: "", kind: job.kind } : null;
        draft.documents = { ...props.remake?.documents ?? NO_DOCUMENTS, ...job.documents ?? {} };
        studioFor(job.kind, job.studio ?? null);
        releaseNow.value = !!job.release_now;
        engine.value = job.engine?.id ?? "yue2";
        return;
      }
      const kept = props.remembered ?? null;
      releaseNow.value = !!kept?.releaseNow;
      if (props.remake?.start) {
        setAgain(props.remake.start);
        return;
      }
      draft.again = null;
      draft.base = null;
      draft.documents = { ...NO_DOCUMENTS };
      draft.source = null;
      engine.value = "yue2";
      other.value = {};
      if (kept) {
        draft.kind = restoredKind(kept, props.form);
        draft.fields = restoredFields(kept, draft.kind, props.form);
        draft.source = kept.source ? { ...kept.source } : null;
        const same = draft.kind === kept.kind;
        studioFor(draft.kind, (same ? kept.studio : kept.other?.studio) ?? null);
        other.value = JSON.parse(JSON.stringify((same ? kept.other : { vocals: kept.fields.vocals, studio: kept.studio }) ?? {}));
        chosenPreset.value = kept.preset && presets2.value.some((p2) => p2.id === kept.preset) ? kept.preset : "";
        count.value = full.value && kept.count ? Math.min(kept.count, mostAtOnce.value) : 1;
        several.value = kept.several ?? "takes";
        if (kept.engine && engines.value.some((e) => e.id === kept.engine)) engine.value = kept.engine;
        return;
      }
      draft.kind = draft.kind === "cover" && props.form.covers ? "cover" : "song";
      draft.fields = fromTemplate(null, draft.kind, props.form);
      studioFor(draft.kind);
    }
    function begin() {
      start();
      opened = asText();
      if (!props.editing && !props.remake && props.styleFirst && props.styleFirst !== "none" && props.styleFirst !== draft.fields.template) {
        pick2(props.styleFirst);
        keep();
      }
    }
    watch(() => [props.editing?.id, props.remake?.song.id, full.value, !!props.form.studio?.song], begin, { immediate: true });
    watch(asText, (text) => {
      ordered.value = "";
      if (props.editing || draft.again || text === opened) return;
      keep();
    });
    function resetDocuments() {
      if (original.value) draft.documents = { ...original.value };
    }
    async function addFile(file) {
      if (!file) return;
      error.value = "";
      if (file.size > props.form.limits.source_mb * 2 ** 20) {
        error.value = `The recording is too large - ${props.form.limits.source_mb} MB at most.`;
        return;
      }
      uploading.value = true;
      try {
        draft.source = await props.client.source(file);
        if (listen.value) URL.revokeObjectURL(listen.value);
        listen.value = URL.createObjectURL(file);
        setKind("cover");
      } catch (e) {
        error.value = e instanceof Error ? e.message : String(e);
      } finally {
        uploading.value = false;
      }
    }
    function dropped(event) {
      dragging.value = false;
      void addFile(event.dataTransfer?.files?.[0]);
    }
    function dropSource() {
      draft.source = null;
      if (listen.value) URL.revokeObjectURL(listen.value);
      listen.value = "";
    }
    async function generate() {
      if (sending.value || lacking.value.length) return;
      sending.value = true;
      error.value = "";
      try {
        draft.releaseNow = hearsFirst.value ? releaseNow.value : void 0;
        const body = { ...requestOf(draft, spec.value, original.value), ...counts(), ...full.value && !isTake.value && engine.value !== "yue2" ? { engine: engine.value } : {} };
        const job = props.editing ? await props.client.update(props.editing.id, body) : await props.client.create(body);
        if (!props.editing) {
          keep();
          ordered.value = "Ordered. The form stays as it is: change what you like and order the next one.";
        }
        emit2("made", job, !!props.editing);
      } catch (e) {
        error.value = e instanceof Error ? e.message : String(e);
        if (/^No such recording/.test(error.value)) dropSource();
      } finally {
        sending.value = false;
      }
    }
    const lyricsBox = /* @__PURE__ */ ref(null);
    const takeBox = /* @__PURE__ */ ref(null);
    const touched = /* @__PURE__ */ new Set();
    const tagging = /* @__PURE__ */ ref(false);
    const newTag = /* @__PURE__ */ ref("");
    const tagBox = /* @__PURE__ */ ref(null);
    function addTag(where, tag) {
      const box = where === "take" ? takeBox.value : lyricsBox.value;
      const text = (where === "take" ? draft.documents?.lyrics : draft.fields.lyrics) ?? "";
      const next = insertTag(text, tag, box && touched.has(where) ? box.selectionStart : text.length);
      if (where === "take" && draft.documents) draft.documents.lyrics = next.text;
      else draft.fields.lyrics = next.text;
      touched.add(where);
      void nextTick(() => {
        box?.focus();
        box?.setSelectionRange(next.caret, next.caret);
      });
    }
    function startTag() {
      tagging.value = true;
      void nextTick(() => tagBox.value?.focus());
    }
    function saveTag(where) {
      const tag = ownTag(newTag.value);
      tagging.value = false;
      newTag.value = "";
      if (!tag) return;
      const mine = props.myTags ?? [];
      const known2 = [...SECTION_TAGS, ...mine].find((other2) => other2.toLowerCase() === tag.toLowerCase());
      if (!known2 && mine.length < MAX_OWN_TAGS) emit2("tags", [...mine, tag]);
      addTag(where, known2 ?? tag);
    }
    function dropTag(tag) {
      emit2("tags", (props.myTags ?? []).filter((other2) => other2 !== tag));
    }
    const seconds = (s) => `${Math.floor(s / 60)}:${String(Math.round(s % 60)).padStart(2, "0")}`;
    const describe = (name) => name === "vocals" ? (value) => VOCALS_TEXT[value] ?? value : void 0;
    onBeforeUnmount(() => {
      window.clearInterval(clockTimer);
      window.clearTimeout(litTimer);
      if (listen.value) URL.revokeObjectURL(listen.value);
    });
    return (_ctx, _cache) => {
      return openBlock(), createElementBlock("form", {
        class: "maker",
        onSubmit: withModifiers(generate, ["prevent"])
      }, [
        __props.remake || draft.again ? (openBlock(), createElementBlock("section", _hoisted_1$3, [
          createBaseVNode("div", _hoisted_2$2, [
            createBaseVNode("span", _hoisted_3$2, [
              baseCover.value ? (openBlock(), createElementBlock("img", {
                key: 0,
                src: baseCover.value,
                alt: ""
              }, null, 8, _hoisted_4$2)) : (openBlock(), createBlock(_sfc_main$9, {
                key: 1,
                name: "music",
                size: 22
              }))
            ]),
            createBaseVNode("span", _hoisted_5$2, [
              createBaseVNode("small", null, toDisplayString(editingNow.value ? "Made again from" : "Again, from"), 1),
              createBaseVNode("b", null, toDisplayString(draft.base?.title || __props.remake?.song.title), 1),
              __props.remake ? (openBlock(), createElementBlock("em", _hoisted_6$2, toDisplayString([__props.remake.song.genre, __props.remake.song.seconds ? unref(clock)(__props.remake.song.seconds) : "", __props.remake.song.other ? "other music" : __props.remake.song.model].filter(Boolean).join(" · ")), 1)) : createCommentVNode("", true)
            ])
          ]),
          __props.remake && !editingNow.value ? (openBlock(), createElementBlock("div", _hoisted_7$2, [
            (openBlock(), createElementBlock(Fragment, null, renderList(AGAIN, (mode) => {
              return createBaseVNode("button", {
                key: mode,
                type: "button",
                class: normalizeClass(["kind", { on: draft.again === mode, off: !__props.remake.can[mode] }]),
                role: "radio",
                "aria-checked": draft.again === mode,
                disabled: !__props.remake.can[mode],
                title: __props.remake.can[mode] ? unref(AGAIN_TEXT)[mode].text : `Not for this song: ${__props.remake.why[mode]}`,
                onClick: ($event) => setAgain(mode)
              }, [
                createBaseVNode("span", _hoisted_9$2, [
                  createVNode(_sfc_main$9, {
                    name: AGAIN_ICON[mode],
                    size: 22
                  }, null, 8, ["name"])
                ]),
                createBaseVNode("span", null, [
                  createBaseVNode("b", null, toDisplayString(unref(AGAIN_TEXT)[mode].title), 1),
                  createBaseVNode("small", null, toDisplayString(__props.remake.can[mode] ? unref(AGAIN_TEXT)[mode].text : `Not for this song: ${__props.remake.why[mode]}`), 1)
                ])
              ], 10, _hoisted_8$2);
            }), 64))
          ])) : createCommentVNode("", true)
        ])) : createCommentVNode("", true),
        isTake.value && draft.documents ? (openBlock(), createElementBlock("section", _hoisted_10$2, [
          _cache[31] || (_cache[31] = createBaseVNode("h3", null, [
            createBaseVNode("i", null, "1"),
            createTextVNode(" The song "),
            createBaseVNode("small", null, "change what you like - everything else stays as it is")
          ], -1)),
          createBaseVNode("label", _hoisted_11$2, [
            _cache[28] || (_cache[28] = createBaseVNode("span", null, "Title", -1)),
            withDirectives(createBaseVNode("input", {
              "onUpdate:modelValue": _cache[0] || (_cache[0] = ($event) => draft.documents.title = $event),
              maxlength: docLimit("title")
            }, null, 8, _hoisted_12$2), [
              [vModelText, draft.documents.title]
            ])
          ]),
          createBaseVNode("label", _hoisted_13$2, [
            _cache[29] || (_cache[29] = createBaseVNode("span", null, [
              createTextVNode("Style "),
              createBaseVNode("small", null, "what the music model is told: genre, instruments, voice")
            ], -1)),
            withDirectives(createBaseVNode("textarea", {
              "onUpdate:modelValue": _cache[1] || (_cache[1] = ($event) => draft.documents.style = $event),
              rows: "2",
              maxlength: docLimit("style")
            }, null, 8, _hoisted_14$1), [
              [vModelText, draft.documents.style]
            ])
          ]),
          draft.kind === "song" ? (openBlock(), createElementBlock("label", _hoisted_15$1, [
            createBaseVNode("span", null, [
              _cache[30] || (_cache[30] = createTextVNode("Lyrics ", -1)),
              changedLyrics.value ? (openBlock(), createElementBlock("small", _hoisted_16$1, "new words - the notes are made anew for them")) : createCommentVNode("", true)
            ]),
            withDirectives(createBaseVNode("textarea", {
              ref_key: "takeBox",
              ref: takeBox,
              "onUpdate:modelValue": _cache[2] || (_cache[2] = ($event) => draft.documents.lyrics = $event),
              rows: "9",
              maxlength: docLimit("lyrics"),
              onFocus: _cache[3] || (_cache[3] = ($event) => unref(touched).add("take"))
            }, null, 40, _hoisted_17$1), [
              [vModelText, draft.documents.lyrics]
            ])
          ])) : createCommentVNode("", true),
          draft.kind === "song" ? (openBlock(), createElementBlock("div", _hoisted_18$1, [
            (openBlock(true), createElementBlock(Fragment, null, renderList(unref(SECTION_TAGS), (tag) => {
              return openBlock(), createElementBlock("button", {
                key: tag,
                type: "button",
                class: "chip tag",
                title: `Insert [${tag}] - a section YuE2 learned`,
                onClick: ($event) => addTag("take", tag)
              }, "[" + toDisplayString(tag) + "]", 9, _hoisted_19$1);
            }), 128)),
            (openBlock(true), createElementBlock(Fragment, null, renderList(__props.myTags ?? [], (tag) => {
              return openBlock(), createElementBlock("button", {
                key: "own-" + tag,
                type: "button",
                class: "chip tag own",
                title: `Insert [${tag}] - a tag of your own`,
                onClick: ($event) => addTag("take", tag)
              }, "[" + toDisplayString(tag) + "]", 9, _hoisted_20$1);
            }), 128))
          ])) : (openBlock(), createElementBlock("p", _hoisted_21$1, "A cover’s words follow the original’s melody - they stay as they are.")),
          changedDocuments.value ? (openBlock(), createElementBlock("button", {
            key: 3,
            type: "button",
            class: "link",
            onClick: resetDocuments
          }, "Back to the song as it is")) : createCommentVNode("", true)
        ])) : createCommentVNode("", true),
        !(__props.remake || draft.again) ? (openBlock(), createElementBlock("div", _hoisted_22$1, [
          createBaseVNode("button", {
            type: "button",
            class: normalizeClass(["kind", { on: draft.kind === "song" }]),
            role: "radio",
            "aria-checked": draft.kind === "song",
            onClick: _cache[4] || (_cache[4] = ($event) => setKind("song"))
          }, [
            createBaseVNode("span", _hoisted_24$1, [
              createVNode(_sfc_main$9, {
                name: "music",
                size: 22
              })
            ]),
            _cache[32] || (_cache[32] = createBaseVNode("span", null, [
              createBaseVNode("b", null, "A new song"),
              createBaseVNode("small", null, "Words and music, made for you")
            ], -1))
          ], 10, _hoisted_23$1),
          __props.form.covers || editingNow.value ? (openBlock(), createElementBlock("button", {
            key: 0,
            type: "button",
            class: normalizeClass(["kind", { on: draft.kind === "cover" }]),
            role: "radio",
            "aria-checked": draft.kind === "cover",
            onClick: _cache[5] || (_cache[5] = ($event) => setKind("cover"))
          }, [
            createBaseVNode("span", _hoisted_26, [
              createVNode(_sfc_main$9, {
                name: "mic",
                size: 22
              })
            ]),
            _cache[33] || (_cache[33] = createBaseVNode("span", null, [
              createBaseVNode("b", null, "A cover"),
              createBaseVNode("small", null, "Your song, in another style")
            ], -1))
          ], 10, _hoisted_25)) : createCommentVNode("", true)
        ])) : createCommentVNode("", true),
        !editingNow.value && presets2.value.length ? (openBlock(), createElementBlock("section", _hoisted_27, [
          createBaseVNode("span", _hoisted_28, [
            createVNode(_sfc_main$9, {
              name: "sliders",
              size: 14
            }),
            _cache[34] || (_cache[34] = createTextVNode(" Performance presets", -1))
          ]),
          createBaseVNode("div", _hoisted_29, [
            (openBlock(true), createElementBlock(Fragment, null, renderList(presets2.value, (p2) => {
              return openBlock(), createElementBlock("button", {
                key: p2.id,
                type: "button",
                class: normalizeClass(["preset", { on: activePreset.value?.id === p2.id, mine: !p2.builtIn, modified: activePreset.value?.id === p2.id && activeModified.value }]),
                title: [p2.text || `Your preset “${p2.name}”`, unref(presetLine)(p2)].filter(Boolean).join(" - "),
                onClick: ($event) => usePreset(p2)
              }, [
                createVNode(_sfc_main$9, {
                  name: p2.icon,
                  size: 15
                }, null, 8, ["name"]),
                createTextVNode(" " + toDisplayString(presetLabel(p2)) + " ", 1),
                !p2.builtIn ? (openBlock(), createElementBlock("span", {
                  key: 0,
                  class: "x",
                  title: "Forget this preset",
                  onClick: withModifiers(($event) => emit2("deletePreset", p2.id), ["stop"])
                }, [
                  createVNode(_sfc_main$9, {
                    name: "close",
                    size: 12
                  })
                ], 8, _hoisted_31)) : createCommentVNode("", true)
              ], 10, _hoisted_30);
            }), 128)),
            props.presets && !naming.value ? (openBlock(), createElementBlock("button", {
              key: 0,
              type: "button",
              class: "preset add",
              title: "Keep the quality settings of the form under a name",
              onClick: _cache[6] || (_cache[6] = ($event) => naming.value = true)
            }, [
              createVNode(_sfc_main$9, {
                name: "plus",
                size: 15
              }),
              _cache[35] || (_cache[35] = createTextVNode(" Save as preset…", -1))
            ])) : createCommentVNode("", true),
            naming.value ? (openBlock(), createElementBlock("form", {
              key: 1,
              class: "name",
              onSubmit: withModifiers(savePreset, ["prevent"])
            }, [
              withDirectives(createBaseVNode("input", {
                "onUpdate:modelValue": _cache[7] || (_cache[7] = ($event) => presetName.value = $event),
                maxlength: "40",
                placeholder: "A name - e.g. My overnight quality",
                "aria-label": "The preset's name",
                onKeydown: _cache[8] || (_cache[8] = withKeys(($event) => naming.value = false, ["esc"]))
              }, null, 544), [
                [vModelText, presetName.value]
              ]),
              _cache[36] || (_cache[36] = createBaseVNode("button", {
                type: "submit",
                class: "ghost small"
              }, "Save", -1))
            ], 32)) : createCommentVNode("", true)
          ]),
          activePreset.value ? (openBlock(), createElementBlock("p", _hoisted_32, [
            createBaseVNode("b", null, toDisplayString(presetLabel(activePreset.value)), 1),
            createTextVNode(toDisplayString(activePreset.value.text ? ` - ${activePreset.value.text}` : "") + " ", 1),
            unref(presetLine)(activePreset.value) ? (openBlock(), createElementBlock("span", _hoisted_33, toDisplayString(unref(presetLine)(activePreset.value)), 1)) : createCommentVNode("", true),
            activeModified.value ? (openBlock(), createElementBlock("span", _hoisted_34, "Changed below - choose the preset again to take its settings.")) : createCommentVNode("", true)
          ])) : createCommentVNode("", true)
        ])) : createCommentVNode("", true),
        draft.again === "cover" ? (openBlock(), createElementBlock("p", _hoisted_35, [
          createVNode(_sfc_main$9, {
            name: "mic",
            size: 15
          }),
          _cache[37] || (_cache[37] = createTextVNode(" The original: ", -1)),
          createBaseVNode("b", null, toDisplayString(draft.base?.title), 1),
          createTextVNode(" from the library" + toDisplayString(draft.base?.seconds ? ` · ${unref(clock)(draft.base.seconds)}` : "") + " - its melody, form and tempo stay.", 1)
        ])) : createCommentVNode("", true),
        draft.kind === "cover" && !draft.again ? (openBlock(), createElementBlock("section", _hoisted_36, [
          _cache[41] || (_cache[41] = createBaseVNode("h3", null, [
            createBaseVNode("i", null, "1"),
            createTextVNode(" The original song")
          ], -1)),
          createBaseVNode("label", {
            class: normalizeClass(["drop", { over: dragging.value, has: !!draft.source }]),
            onDragover: _cache[10] || (_cache[10] = withModifiers(($event) => dragging.value = true, ["prevent"])),
            onDragleave: _cache[11] || (_cache[11] = ($event) => dragging.value = false),
            onDrop: withModifiers(dropped, ["prevent"])
          }, [
            createBaseVNode("input", {
              type: "file",
              accept: ACCEPT,
              onChange: _cache[9] || (_cache[9] = ($event) => addFile($event.target.files?.[0]))
            }, null, 32),
            uploading.value ? (openBlock(), createElementBlock(Fragment, { key: 0 }, [
              createVNode(_sfc_main$9, {
                name: "refresh",
                size: 22,
                class: "spin"
              }),
              _cache[38] || (_cache[38] = createTextVNode(" Sending the recording …", -1))
            ], 64)) : draft.source ? (openBlock(), createElementBlock(Fragment, { key: 1 }, [
              createVNode(_sfc_main$9, {
                name: "check",
                size: 22
              }),
              createBaseVNode("span", _hoisted_37, [
                createBaseVNode("b", null, toDisplayString(draft.source.title || draft.source.name), 1),
                createBaseVNode("small", null, toDisplayString(draft.source.name) + toDisplayString(draft.source.seconds ? ` · ${seconds(draft.source.seconds)}` : "") + " · tap to choose another", 1)
              ])
            ], 64)) : (openBlock(), createElementBlock(Fragment, { key: 2 }, [
              createVNode(_sfc_main$9, {
                name: "download",
                size: 22,
                class: "up"
              }),
              _cache[40] || (_cache[40] = createTextVNode()),
              createBaseVNode("span", _hoisted_38, [
                _cache[39] || (_cache[39] = createBaseVNode("b", null, "Drop the song here, or tap to choose it", -1)),
                createBaseVNode("small", null, "MP3, FLAC, WAV, M4A … up to " + toDisplayString(__props.form.limits.source_mb) + " MB - its melody and form stay", 1)
              ])
            ], 64))
          ], 34),
          draft.source && listen.value ? (openBlock(), createElementBlock("div", _hoisted_39, [
            createBaseVNode("audio", {
              src: listen.value,
              controls: "",
              preload: "none"
            }, null, 8, _hoisted_40),
            createBaseVNode("button", {
              type: "button",
              class: "link",
              onClick: dropSource
            }, "remove")
          ])) : createCommentVNode("", true)
        ])) : createCommentVNode("", true),
        !isTake.value ? (openBlock(), createElementBlock("section", _hoisted_41, [
          createBaseVNode("h3", null, [
            createBaseVNode("i", null, toDisplayString(draft.kind === "cover" && !draft.again ? 2 : 1), 1),
            _cache[42] || (_cache[42] = createTextVNode(" The style ", -1)),
            _cache[43] || (_cache[43] = createBaseVNode("small", null, "it shapes the song more than anything below", -1))
          ]),
          createVNode(StylePick, {
            templates: templates.value,
            chosen: draft.fields.template || "none",
            sheet: __props.client.styles,
            onPick: pick2
          }, {
            default: withCtx(() => [
              createBaseVNode("button", {
                type: "button",
                onClick: surpriseMe
              }, [
                createVNode(_sfc_main$9, {
                  name: "dice",
                  size: 16
                }),
                _cache[44] || (_cache[44] = createTextVNode(" Surprise me", -1))
              ])
            ]),
            _: 1
          }, 8, ["templates", "chosen", "sheet"]),
          chosen.value ? (openBlock(), createElementBlock("p", _hoisted_42, "Every field below is filled from it; change what you like. Or let a word choose one:")) : createCommentVNode("", true),
          createBaseVNode("div", _hoisted_43, [
            (openBlock(true), createElementBlock(Fragment, null, renderList(vibes.value, (g) => {
              return openBlock(), createElementBlock("button", {
                key: g,
                type: "button",
                class: normalizeClass(["chip", { on: chosen.value?.group === g && lastGroup.value === g }]),
                onClick: ($event) => vibe(g)
              }, toDisplayString(g), 11, _hoisted_44);
            }), 128))
          ])
        ])) : createCommentVNode("", true),
        !isTake.value ? (openBlock(), createElementBlock("section", _hoisted_45, [
          createBaseVNode("h3", null, [
            createBaseVNode("i", null, toDisplayString(draft.kind === "cover" && !draft.again ? 3 : 2), 1),
            createTextVNode(" " + toDisplayString(draft.kind === "cover" ? "How should your cover sound?" : "How should it sound - and what is it about?"), 1)
          ]),
          createBaseVNode("div", {
            class: normalizeClass(["describe", { lit: lit.value.has("description") }])
          }, [
            withDirectives(createBaseVNode("textarea", {
              "onUpdate:modelValue": _cache[12] || (_cache[12] = ($event) => draft.fields.description = $event),
              rows: "4",
              maxlength: __props.form.limits.description,
              placeholder: draft.kind === "cover" ? "e.g. a slow acoustic version with warm guitar and soft brushes" : "e.g. warm acoustic guitars, soft drums and a big singalong chorus",
              "aria-label": "How it should sound"
            }, null, 8, _hoisted_46), [
              [vModelText, draft.fields.description]
            ]),
            createBaseVNode("small", null, toDisplayString((draft.fields.description || "").length) + " / " + toDisplayString(__props.form.limits.description), 1)
          ], 2),
          unref(applies)("lyrics", draft) ? (openBlock(), createElementBlock(Fragment, { key: 0 }, [
            createBaseVNode("div", _hoisted_47, [
              createBaseVNode("button", {
                type: "button",
                class: normalizeClass(["chip", { on: !ownLyrics.value }]),
                role: "radio",
                "aria-checked": !ownLyrics.value,
                onClick: _cache[13] || (_cache[13] = ($event) => setLyricsFrom(unref(LYRICS_IDEA)))
              }, "The writer writes them from an idea", 10, _hoisted_48),
              createBaseVNode("button", {
                type: "button",
                class: normalizeClass(["chip", { on: ownLyrics.value }]),
                role: "radio",
                "aria-checked": ownLyrics.value,
                onClick: _cache[14] || (_cache[14] = ($event) => setLyricsFrom(unref(OWN_LYRICS)))
              }, "My own lyrics, sung as written", 10, _hoisted_49)
            ]),
            createBaseVNode("div", {
              class: normalizeClass(["describe", { lit: lit.value.has("lyrics") }])
            }, [
              withDirectives(createBaseVNode("textarea", {
                ref_key: "lyricsBox",
                ref: lyricsBox,
                "onUpdate:modelValue": _cache[15] || (_cache[15] = ($event) => draft.fields.lyrics = $event),
                rows: ownLyrics.value ? 9 : 2,
                maxlength: __props.form.limits.lyrics ?? 6e3,
                placeholder: ownLyrics.value ? "Your lyrics - one line per sung line, a blank line between verse and chorus ([Verse], [Chorus] tags are fine)" : "e.g. about a summer night at the lake with friends",
                "aria-label": ownLyrics.value ? "Your lyrics" : "What the lyrics are about",
                onFocus: _cache[16] || (_cache[16] = ($event) => unref(touched).add("fields"))
              }, null, 40, _hoisted_50), [
                [vModelText, draft.fields.lyrics]
              ]),
              createBaseVNode("small", null, toDisplayString((draft.fields.lyrics || "").length) + " / " + toDisplayString(__props.form.limits.lyrics ?? 6e3), 1)
            ], 2),
            ownLyrics.value ? (openBlock(), createElementBlock("div", _hoisted_51, [
              (openBlock(true), createElementBlock(Fragment, null, renderList(unref(SECTION_TAGS), (tag) => {
                return openBlock(), createElementBlock("button", {
                  key: tag,
                  type: "button",
                  class: "chip tag",
                  title: `Insert [${tag}] - a section YuE2 learned`,
                  onClick: ($event) => addTag("fields", tag)
                }, "[" + toDisplayString(tag) + "]", 9, _hoisted_52);
              }), 128)),
              (openBlock(true), createElementBlock(Fragment, null, renderList(__props.myTags ?? [], (tag) => {
                return openBlock(), createElementBlock("span", {
                  key: "own-" + tag,
                  class: "own"
                }, [
                  createBaseVNode("button", {
                    type: "button",
                    class: "chip tag own",
                    title: `Insert [${tag}] - a tag of your own: with words it is sung, without words an instrumental part`,
                    onClick: ($event) => addTag("fields", tag)
                  }, "[" + toDisplayString(tag) + "]", 9, _hoisted_53),
                  createBaseVNode("button", {
                    type: "button",
                    class: "chip tag x",
                    title: `Forget [${tag}] (your lyrics keep it)`,
                    onClick: ($event) => dropTag(tag)
                  }, [
                    createVNode(_sfc_main$9, {
                      name: "close",
                      size: 11
                    })
                  ], 8, _hoisted_54)
                ]);
              }), 128)),
              tagging.value ? (openBlock(), createElementBlock(Fragment, { key: 0 }, [
                withDirectives(createBaseVNode("input", {
                  ref_key: "tagBox",
                  ref: tagBox,
                  "onUpdate:modelValue": _cache[17] || (_cache[17] = ($event) => newTag.value = $event),
                  class: "newtag",
                  maxlength: unref(OWN_TAG_LENGTH),
                  placeholder: "e.g. Violin Rise",
                  "aria-label": "Your section tag",
                  onKeydown: [
                    _cache[18] || (_cache[18] = withKeys(withModifiers(($event) => saveTag("fields"), ["prevent"]), ["enter"])),
                    _cache[19] || (_cache[19] = withKeys(withModifiers(($event) => tagging.value = false, ["prevent"]), ["esc"]))
                  ]
                }, null, 40, _hoisted_55), [
                  [vModelText, newTag.value]
                ]),
                createBaseVNode("button", {
                  type: "button",
                  class: "ghost small",
                  onClick: _cache[20] || (_cache[20] = ($event) => saveTag("fields"))
                }, "Add")
              ], 64)) : __props.myTags ? (openBlock(), createElementBlock("button", {
                key: 1,
                type: "button",
                class: "link",
                title: "A section tag of your own - kept for your next songs",
                onClick: startTag
              }, "+ your tag")) : createCommentVNode("", true)
            ])) : createCommentVNode("", true)
          ], 64)) : createCommentVNode("", true)
        ])) : createCommentVNode("", true),
        !isTake.value ? (openBlock(), createElementBlock("section", _hoisted_56, [
          createBaseVNode("h3", null, [
            createBaseVNode("i", null, toDisplayString(draft.kind === "cover" && !draft.again ? 4 : 3), 1),
            _cache[45] || (_cache[45] = createTextVNode(" The details ", -1)),
            _cache[46] || (_cache[46] = createBaseVNode("small", null, "pick from the lists, or ✎ type your own", -1))
          ]),
          createBaseVNode("div", _hoisted_57, [
            (openBlock(true), createElementBlock(Fragment, null, renderList(shownFields.value, (name) => {
              return openBlock(), createBlock(ComboField, {
                key: `${draft.kind}-${name}`,
                modelValue: draft.fields[name],
                "onUpdate:modelValue": ($event) => draft.fields[name] = $event,
                label: unref(LABELS)[name].label,
                hint: unref(LABELS)[name].hint,
                placeholder: unref(LABELS)[name].placeholder,
                options: unref(optionsFor)(name, draft, __props.form),
                own: unref(ownAllowed)(name),
                required: name === "vocals" || name === "length",
                describe: describe(name),
                limit: __props.form.limits.text,
                lit: lit.value.has(name),
                epoch: epoch.value
              }, null, 8, ["modelValue", "onUpdate:modelValue", "label", "hint", "placeholder", "options", "own", "required", "describe", "limit", "lit", "epoch"]);
            }), 128))
          ]),
          draft.kind === "cover" ? (openBlock(), createElementBlock("p", _hoisted_58, "A cover keeps the original’s melody, tempo, length and key" + toDisplayString(draft.fields.vocals === "original lyrics" ? " - and its lyrics, sung anew" : "") + ".", 1)) : __props.form.limits.max_length ? (openBlock(), createElementBlock("p", _hoisted_59, "Songs up to " + toDisplayString(__props.form.limits.max_length.replace(/^.*\(about (.*)\).*$/, "$1")) + " here.", 1)) : createCommentVNode("", true)
        ])) : createCommentVNode("", true),
        spec.value && draft.studio ? (openBlock(), createBlock(StudioPanel, {
          key: `${draft.kind}-${draft.again}-${draft.base?.id ?? ""}`,
          spec: spec.value,
          values: draft.studio,
          draft,
          warnings: __props.remake?.studio?.warnings
        }, null, 8, ["spec", "values", "draft", "warnings"])) : full.value && __props.form.studio?.unavailable ? (openBlock(), createElementBlock("p", _hoisted_60, "Every setting of the studio shows here once ComfyUI runs.")) : createCommentVNode("", true),
        createBaseVNode("footer", _hoisted_61, [
          full.value && !isTake.value && engines.value.length > 1 ? (openBlock(), createElementBlock("div", _hoisted_62, [
            _cache[47] || (_cache[47] = createBaseVNode("span", { class: "label" }, "Music model", -1)),
            createBaseVNode("div", _hoisted_63, [
              (openBlock(true), createElementBlock(Fragment, null, renderList(engines.value, (e) => {
                return openBlock(), createElementBlock("button", {
                  key: e.id,
                  type: "button",
                  class: normalizeClass({ on: engine.value === e.id }),
                  onClick: ($event) => engine.value = e.id
                }, toDisplayString(e.name), 11, _hoisted_64);
              }), 128))
            ])
          ])) : createCommentVNode("", true),
          createBaseVNode("p", _hoisted_65, [
            createTextVNode(toDisplayString(credit.value.lead), 1),
            createBaseVNode("a", {
              href: credit.value.credit.url,
              target: "_blank",
              rel: "noopener"
            }, toDisplayString(credit.value.credit.name), 9, _hoisted_66),
            createTextVNode(toDisplayString(credit.value.tail), 1)
          ]),
          engineGone.value ? (openBlock(), createElementBlock("p", _hoisted_67, "This ComfyUI no longer offers the music model chosen before (it needs a ComfyUI newer than 0.48.2 and its model). Choose another one above.")) : createCommentVNode("", true),
          full.value && !editingNow.value ? (openBlock(), createElementBlock("div", _hoisted_68, [
            _cache[48] || (_cache[48] = createBaseVNode("span", { class: "label" }, "How many", -1)),
            createBaseVNode("div", _hoisted_69, [
              (openBlock(), createElementBlock(Fragment, null, renderList(FEW, (n) => {
                return createBaseVNode("button", {
                  key: n,
                  type: "button",
                  class: normalizeClass({ on: count.value === n && !counting.value }),
                  onClick: ($event) => countFew(n)
                }, toDisplayString(n), 11, _hoisted_70);
              }), 64)),
              mostAtOnce.value > FEW.length ? (openBlock(), createElementBlock("button", {
                key: 0,
                type: "button",
                class: normalizeClass({ on: counting.value || count.value > FEW.length }),
                title: `A number of your own, up to ${mostAtOnce.value}`,
                onClick: countMore
              }, "More …", 10, _hoisted_71)) : createCommentVNode("", true)
            ]),
            counting.value || count.value > FEW.length ? (openBlock(), createElementBlock("input", {
              key: 0,
              ref_key: "countBox",
              ref: countBox,
              class: "count",
              type: "number",
              inputmode: "numeric",
              min: "1",
              max: mostAtOnce.value,
              step: "1",
              value: count.value,
              "aria-label": `How many, up to ${mostAtOnce.value}`,
              title: `1 to ${mostAtOnce.value}`,
              onInput: _cache[21] || (_cache[21] = ($event) => countTyped($event)),
              onChange: _cache[22] || (_cache[22] = ($event) => countTyped($event, true)),
              onKeydown: _cache[23] || (_cache[23] = withKeys(withModifiers(($event) => countTyped($event, true), ["prevent"]), ["enter"]))
            }, null, 40, _hoisted_72)) : createCommentVNode("", true),
            count.value > 1 && !isTake.value ? (openBlock(), createElementBlock("div", _hoisted_73, [
              createBaseVNode("button", {
                type: "button",
                class: normalizeClass({ on: several.value === "takes" }),
                title: "One song, sung and played several times - the takes follow when it is made",
                onClick: _cache[24] || (_cache[24] = ($event) => several.value = "takes")
              }, "takes of one song", 2),
              createBaseVNode("button", {
                type: "button",
                class: normalizeClass({ on: several.value === "songs" }),
                title: "Several songs of this form - each its own words and music",
                onClick: _cache[25] || (_cache[25] = ($event) => several.value = "songs")
              }, "different songs", 2)
            ])) : createCommentVNode("", true)
          ])) : createCommentVNode("", true),
          hearsFirst.value ? (openBlock(), createElementBlock("label", _hoisted_74, [
            withDirectives(createBaseVNode("input", {
              "onUpdate:modelValue": _cache[26] || (_cache[26] = ($event) => releaseNow.value = $event),
              type: "checkbox"
            }, null, 512), [
              [vModelCheckbox, releaseNow.value]
            ]),
            createBaseVNode("span", null, [
              _cache[49] || (_cache[49] = createBaseVNode("b", null, "Release at once", -1)),
              _cache[50] || (_cache[50] = createTextVNode(" - without hearing it first ", -1)),
              createBaseVNode("small", null, toDisplayString(__props.status?.settings.approve ? "an admin still approves it before everybody hears it" : "it joins the songs - and the party - as soon as it is ready"), 1)
            ])
          ])) : createCommentVNode("", true),
          isTake.value ? (openBlock(), createElementBlock("p", _hoisted_75, [
            createVNode(_sfc_main$9, {
              name: "refresh",
              size: 15
            }),
            createTextVNode(" " + toDisplayString(count.value > 1 ? `${count.value} new takes` : "A new take") + " of " + toDisplayString(draft.base?.title) + toDisplayString(changedDocuments.value ? " - as changed" : ""), 1)
          ])) : unref(summary)(draft) ? (openBlock(), createElementBlock("p", _hoisted_76, [
            createVNode(_sfc_main$9, {
              name: "music",
              size: 15
            }),
            createTextVNode(" " + toDisplayString(unref(summary)(draft)), 1)
          ])) : createCommentVNode("", true),
          createBaseVNode("button", {
            type: "submit",
            class: "generate",
            disabled: sending.value || uploading.value || engineGone.value || lacking.value.length > 0 || __props.status !== null && !__props.status.may
          }, [
            _cache[51] || (_cache[51] = createBaseVNode("span", { class: "shine" }, null, -1)),
            createVNode(_sfc_main$9, {
              name: editingNow.value ? "check" : isTake.value ? "refresh" : "sparkles",
              size: 22
            }, null, 8, ["name"]),
            createTextVNode(" " + toDisplayString(sending.value ? editingNow.value ? "Saving …" : "Sending …" : editingNow.value ? "Save the changes" : isTake.value ? count.value > 1 && full.value ? `Make ${count.value} takes` : "Make the new take" : count.value > 1 && full.value ? several.value === "takes" ? `Generate · ${count.value} takes` : `Generate ${count.value} songs` : "Generate Song"), 1)
          ], 8, _hoisted_77),
          editingNow.value ? (openBlock(), createElementBlock("button", {
            key: 6,
            type: "button",
            class: "link",
            onClick: _cache[27] || (_cache[27] = ($event) => emit2("cancel"))
          }, "Leave it as it was")) : createCommentVNode("", true),
          lacking.value.length ? (openBlock(), createElementBlock("p", _hoisted_78, "Still needed: " + toDisplayString(lacking.value.join(" and ")) + ".", 1)) : __props.status && !__props.status.may ? (openBlock(), createElementBlock("p", _hoisted_79, toDisplayString(__props.status.why), 1)) : !editingNow.value ? (openBlock(), createElementBlock("p", _hoisted_80, [
            ahead.value ? (openBlock(), createElementBlock(Fragment, { key: 0 }, [
              createTextVNode(toDisplayString(ahead.value) + " " + toDisplayString(ahead.value === 1 ? "song is" : "songs are") + " in line before yours - the studio is free " + toDisplayString(unref(untilText)(free.value, now2.value)) + " (" + toDisplayString(unref(timeOfDay)(free.value, true, now2.value)) + ").", 1)
            ], 64)) : (openBlock(), createElementBlock(Fragment, { key: 1 }, [
              createTextVNode("The studio is free - yours is next.")
            ], 64)),
            createTextVNode(" A song takes a few minutes; when it is ready " + toDisplayString(__props.status?.me.kind === "guest" ? "it plays at the party" : "it is in your songs") + ". ", 1)
          ])) : createCommentVNode("", true),
          ordered.value && !error.value ? (openBlock(), createElementBlock("p", _hoisted_81, [
            createVNode(_sfc_main$9, {
              name: "check",
              size: 15
            }),
            createTextVNode(" " + toDisplayString(ordered.value), 1)
          ])) : createCommentVNode("", true),
          error.value ? (openBlock(), createElementBlock("p", _hoisted_82, toDisplayString(error.value), 1)) : createCommentVNode("", true)
        ])
      ], 32);
    };
  }
});
const MakeForm = /* @__PURE__ */ _export_sfc(_sfc_main$3, [["__scopeId", "data-v-e15f3fde"]]);
const _hoisted_1$2 = { class: "queue" };
const _hoisted_2$1 = ["src"];
const _hoisted_3$1 = {
  key: 2,
  class: "place"
};
const _hoisted_4$1 = {
  key: 3,
  class: "letters"
};
const _hoisted_5$1 = { class: "text" };
const _hoisted_6$1 = ["title"];
const _hoisted_7$1 = {
  key: 0,
  class: "tag"
};
const _hoisted_8$1 = {
  key: 0,
  class: "desc"
};
const _hoisted_9$1 = { class: "meta" };
const _hoisted_10$1 = ["href"];
const _hoisted_11$1 = ["title"];
const _hoisted_12$1 = { class: "state" };
const _hoisted_13$1 = { class: "tools" };
const _hoisted_14 = ["onClick"];
const _hoisted_15 = ["onClick"];
const _hoisted_16 = ["disabled", "onClick"];
const _hoisted_17 = ["disabled", "onClick"];
const _hoisted_18 = ["disabled", "onClick"];
const _hoisted_19 = ["disabled", "onClick"];
const _hoisted_20 = ["title", "disabled", "onClick"];
const _hoisted_21 = {
  key: 0,
  class: "hear"
};
const _hoisted_22 = ["src"];
const _hoisted_23 = ["disabled", "title", "onClick"];
const _hoisted_24 = ["disabled", "onClick"];
const _sfc_main$2 = /* @__PURE__ */ defineComponent({
  __name: "MakeQueue",
  props: {
    jobs: {},
    now: {},
    cover: { type: Function },
    owners: { type: Boolean },
    playable: { type: Boolean },
    busy: {},
    listen: { type: Function }
  },
  emits: ["edit", "move", "remove", "play", "again", "remake", "release", "discard"],
  setup(__props, { emit: __emit }) {
    const props = __props;
    const emit2 = __emit;
    const initials = (text) => text.replace(/[^\p{L}\p{N} ]/gu, "").trim().split(/\s+/).slice(0, 2).map((w) => w[0] ?? "").join("").toUpperCase() || "♪";
    const removeTitle = (job) => job.status === "waiting" ? "Take it out of the line" : ["sending", "queued", "running"].includes(job.status) ? "Stop making it" : "Off the list (the song stays in the library)";
    return (_ctx, _cache) => {
      return openBlock(), createElementBlock("ol", _hoisted_1$2, [
        (openBlock(true), createElementBlock(Fragment, null, renderList(props.jobs, (job) => {
          return openBlock(), createElementBlock("li", {
            key: job.id,
            class: normalizeClass(["row", [unref(stateOf)(job, __props.now).tone, { mine: job.mine }]])
          }, [
            createBaseVNode("div", {
              class: normalizeClass(["art", { eq: job.status === "running" }])
            }, [
              job.status === "done" && __props.cover?.(job) ? (openBlock(), createElementBlock("img", {
                key: 0,
                src: __props.cover(job) ?? "",
                alt: "",
                loading: "lazy"
              }, null, 8, _hoisted_2$1)) : job.status === "running" ? (openBlock(), createElementBlock(Fragment, { key: 1 }, [
                _cache[0] || (_cache[0] = createBaseVNode("i", null, null, -1)),
                _cache[1] || (_cache[1] = createBaseVNode("i", null, null, -1)),
                _cache[2] || (_cache[2] = createBaseVNode("i", null, null, -1)),
                _cache[3] || (_cache[3] = createBaseVNode("i", null, null, -1))
              ], 64)) : job.status === "waiting" && job.position ? (openBlock(), createElementBlock("b", _hoisted_3$1, toDisplayString(job.position), 1)) : (openBlock(), createElementBlock("span", _hoisted_4$1, toDisplayString(initials(unref(titleOf)(job))), 1))
            ], 2),
            createBaseVNode("div", _hoisted_5$1, [
              createBaseVNode("p", {
                class: "title",
                title: unref(titleOf)(job)
              }, [
                job.kind === "cover" ? (openBlock(), createElementBlock("span", _hoisted_7$1, "cover")) : createCommentVNode("", true),
                createTextVNode(toDisplayString(unref(titleOf)(job)), 1)
              ], 8, _hoisted_6$1),
              job.description && job.status !== "done" ? (openBlock(), createElementBlock("p", _hoisted_8$1, "“" + toDisplayString(job.description) + "”", 1)) : createCommentVNode("", true),
              createBaseVNode("p", _hoisted_9$1, [
                __props.owners ? (openBlock(), createElementBlock(Fragment, { key: 0 }, [
                  createTextVNode(toDisplayString(job.owner.name) + toDisplayString(job.owner.kind === "guest" ? "" : ` (${job.owner.kind})`) + " · ", 1)
                ], 64)) : createCommentVNode("", true),
                createTextVNode(" ordered " + toDisplayString(unref(timeOfDay)(job.created)), 1),
                job.result?.title && job.status === "done" ? (openBlock(), createElementBlock(Fragment, { key: 1 }, [
                  createTextVNode(" · " + toDisplayString(job.label), 1)
                ], 64)) : createCommentVNode("", true),
                job.engine?.credit ? (openBlock(), createElementBlock(Fragment, { key: 2 }, [
                  createTextVNode(" · " + toDisplayString(job.engine.name) + " - ", 1),
                  createBaseVNode("a", {
                    href: job.engine.credit.url,
                    target: "_blank",
                    rel: "noopener"
                  }, toDisplayString(job.engine.credit.name), 9, _hoisted_10$1)
                ], 64)) : createCommentVNode("", true)
              ]),
              job.status === "running" ? (openBlock(), createElementBlock("div", {
                key: 1,
                class: "bar",
                title: `about ${Math.round(job.estimate / 60)} minutes for this song`
              }, [
                createBaseVNode("i", {
                  style: normalizeStyle({ width: `${unref(progressOf)(job, __props.now) * 100}%` })
                }, null, 4)
              ], 8, _hoisted_11$1)) : createCommentVNode("", true)
            ]),
            createBaseVNode("div", _hoisted_12$1, [
              createBaseVNode("b", null, toDisplayString(unref(stateOf)(job, __props.now).title), 1),
              createBaseVNode("small", null, toDisplayString(unref(stateOf)(job, __props.now).detail), 1)
            ]),
            createBaseVNode("div", _hoisted_13$1, [
              __props.playable && job.status === "done" && job.result?.song ? (openBlock(), createElementBlock("button", {
                key: 0,
                class: "icon-btn play",
                title: "Play it now",
                onClick: ($event) => emit2("play", job)
              }, [
                createVNode(_sfc_main$9, {
                  name: "play",
                  size: 16
                })
              ], 8, _hoisted_14)) : createCommentVNode("", true),
              job.status === "done" && job.result?.song ? (openBlock(), createElementBlock("button", {
                key: 1,
                class: "icon-btn again",
                title: "Again… - a new take of it, a new song like it, or a cover of it",
                onClick: ($event) => emit2("remake", job)
              }, [
                createVNode(_sfc_main$9, {
                  name: "wand",
                  size: 16
                })
              ], 8, _hoisted_15)) : createCommentVNode("", true),
              job.status === "failed" && job.can.edit !== void 0 && job.fields ? (openBlock(), createElementBlock("button", {
                key: 2,
                class: "icon-btn",
                title: "Try it again",
                disabled: __props.busy === job.id,
                onClick: ($event) => emit2("again", job)
              }, [
                createVNode(_sfc_main$9, {
                  name: "refresh",
                  size: 16
                })
              ], 8, _hoisted_16)) : createCommentVNode("", true),
              job.status === "waiting" ? (openBlock(), createElementBlock(Fragment, { key: 3 }, [
                createBaseVNode("button", {
                  class: "icon-btn",
                  title: "Earlier (past your next song)",
                  disabled: !job.can.up || __props.busy === job.id,
                  onClick: ($event) => emit2("move", job, -1)
                }, [
                  createVNode(_sfc_main$9, {
                    name: "up",
                    size: 16
                  })
                ], 8, _hoisted_17),
                createBaseVNode("button", {
                  class: "icon-btn",
                  title: "Later (past your next song)",
                  disabled: !job.can.down || __props.busy === job.id,
                  onClick: ($event) => emit2("move", job, 1)
                }, [
                  createVNode(_sfc_main$9, {
                    name: "down",
                    size: 16
                  })
                ], 8, _hoisted_18),
                createBaseVNode("button", {
                  class: "icon-btn",
                  title: "Change it - while it waits",
                  disabled: !job.can.edit || __props.busy === job.id,
                  onClick: ($event) => emit2("edit", job)
                }, [
                  createVNode(_sfc_main$9, {
                    name: "edit",
                    size: 16
                  })
                ], 8, _hoisted_19)
              ], 64)) : createCommentVNode("", true),
              job.can.delete ? (openBlock(), createElementBlock("button", {
                key: 4,
                class: "icon-btn",
                title: removeTitle(job),
                disabled: __props.busy === job.id,
                onClick: ($event) => emit2("remove", job)
              }, [
                createVNode(_sfc_main$9, {
                  name: "close",
                  size: 16
                })
              ], 8, _hoisted_20)) : createCommentVNode("", true)
            ]),
            job.can.listen && __props.listen ? (openBlock(), createElementBlock("div", _hoisted_21, [
              createBaseVNode("audio", {
                controls: "",
                preload: "none",
                src: __props.listen(job)
              }, null, 8, _hoisted_22),
              job.can.release ? (openBlock(), createElementBlock("button", {
                key: 0,
                class: "primary small",
                disabled: __props.busy === job.id,
                title: job.release === "admin" ? "Everybody hears it: it joins the songs - and the party" : "It joins the songs - or waits for an admin’s approval where the host asks for it",
                onClick: ($event) => emit2("release", job)
              }, [
                createVNode(_sfc_main$9, {
                  name: "check",
                  size: 15
                }),
                createTextVNode(" " + toDisplayString(job.release === "admin" ? "Approve" : "Release it"), 1)
              ], 8, _hoisted_23)) : createCommentVNode("", true),
              job.can.discard ? (openBlock(), createElementBlock("button", {
                key: 1,
                class: "ghost small",
                disabled: __props.busy === job.id,
                title: "Nobody else hears it: it is kept aside, nothing is deleted",
                onClick: ($event) => emit2("discard", job)
              }, toDisplayString(job.release === "admin" ? "Reject" : "Don’t release"), 9, _hoisted_24)) : createCommentVNode("", true)
            ])) : createCommentVNode("", true)
          ], 2);
        }), 128))
      ]);
    };
  }
});
const MakeQueue = /* @__PURE__ */ _export_sfc(_sfc_main$2, [["__scopeId", "data-v-6e99a15d"]]);
const _hoisted_1$1 = { class: "over" };
const _sfc_main$1 = /* @__PURE__ */ defineComponent({
  __name: "StartOver",
  props: {
    remembered: {}
  },
  emits: ["over"],
  setup(__props, { emit: __emit }) {
    const props = __props;
    const emit2 = __emit;
    function song() {
      if (window.confirm("Start a new song? The style, the words and every field are emptied. Quality, folder, tags and how many stay.")) emit2("over", newSong(props.remembered));
    }
    function all() {
      if (window.confirm("Reset everything? The song and all settings of this form - quality, folder, tags, how many - go back to how Plenio starts. Your own presets and section tags stay.")) emit2("over", null);
    }
    return (_ctx, _cache) => {
      return openBlock(), createElementBlock("div", _hoisted_1$1, [
        createBaseVNode("button", {
          type: "button",
          class: "ghost small",
          title: "Empty the style, the words and every field - quality, folder and tags stay",
          onClick: song
        }, [
          createVNode(_sfc_main$9, {
            name: "plus",
            size: 15
          }),
          _cache[0] || (_cache[0] = createTextVNode(" New song", -1))
        ]),
        createBaseVNode("button", {
          type: "button",
          class: "ghost small",
          title: "Everything in this form as Plenio starts it",
          onClick: all
        }, [
          createVNode(_sfc_main$9, {
            name: "refresh",
            size: 15
          }),
          _cache[1] || (_cache[1] = createTextVNode(" Reset everything", -1))
        ])
      ]);
    };
  }
});
const StartOver = /* @__PURE__ */ _export_sfc(_sfc_main$1, [["__scopeId", "data-v-31fad071"]]);
async function answer(response, what) {
  const data = await response.json().catch(() => null);
  if (!response.ok) throw new Error(typeof data?.error === "string" ? data.error : `${what} (${response.status})`);
  return data;
}
function makeClient(base, uploadHeader) {
  const send = (method, path, body) => fetch(`${base}${path}`, {
    method,
    credentials: "same-origin",
    headers: { "Content-Type": "application/json" },
    body: body === void 0 ? void 0 : JSON.stringify(body)
  });
  return {
    status: async (everyone = false) => answer(await fetch(`${base}${everyone ? "?all=1" : ""}`, { cache: "no-store", credentials: "same-origin" }), "the songs could not be read"),
    form: async () => answer(await fetch(`${base}/form`, { cache: "no-store", credentials: "same-origin" }), "the form could not be read"),
    remake: async (songId) => answer(await fetch(`${base}/from/${encodeURIComponent(songId)}`, { cache: "no-store", credentials: "same-origin" }), "the song could not be read"),
    create: async (body) => answer(await send("POST", "/jobs", body), "the song could not be ordered"),
    update: async (id, body) => answer(await send("PUT", `/jobs/${id}`, body), "the song could not be changed"),
    move: async (id, by) => answer(await send("POST", `/jobs/${id}/move`, { by }), "the song could not move"),
    remove: async (id) => answer(await send("DELETE", `/jobs/${id}`), "the song could not be removed"),
    source: async (file) => answer(
      await fetch(`${base}/sources?name=${encodeURIComponent(file.name)}`, {
        method: "POST",
        credentials: "same-origin",
        headers: { "Content-Type": "application/octet-stream", ...uploadHeader },
        body: file
      }),
      "the recording could not be sent"
    ),
    settings: async (changes) => answer(await send("PUT", "/settings", changes), "the settings could not be saved"),
    release: async (id) => answer(await send("POST", `/jobs/${id}/release`, {}), "the song could not be released"),
    discard: async (id) => answer(await send("POST", `/jobs/${id}/discard`, {}), "the song could not be set aside"),
    styles: `${base}/styles`,
    listen: (id) => `${base}/jobs/${id}/audio`,
    cover: (id) => `${base}/jobs/${id}/cover`
  };
}
const _hoisted_1 = { class: "guest" };
const _hoisted_2 = {
  class: "back",
  href: "../",
  title: "Back to the live playlist"
};
const _hoisted_3 = { class: "hero" };
const _hoisted_4 = {
  key: 0,
  class: "banner bad"
};
const _hoisted_5 = {
  key: 1,
  class: "banner bad"
};
const _hoisted_6 = { class: "tabs" };
const _hoisted_7 = { key: 0 };
const _hoisted_8 = { class: "card" };
const _hoisted_9 = {
  key: 0,
  class: "again-bar"
};
const _hoisted_10 = {
  key: 3,
  class: "empty"
};
const _hoisted_11 = { class: "card" };
const _hoisted_12 = {
  key: 1,
  class: "empty"
};
const _hoisted_13 = {
  key: 3,
  class: "toast"
};
const LAST_KEY = "plenio.make.last";
const TAGS_KEY = "plenio.make.tags";
const _sfc_main = /* @__PURE__ */ defineComponent({
  __name: "GuestMaker",
  setup(__props) {
    const client = makeClient("../api/make", { "X-Plenio-Live": "1" });
    function kept(key) {
      try {
        const raw = window.localStorage.getItem(key);
        return raw ? JSON.parse(raw) : null;
      } catch {
        return null;
      }
    }
    function keep(key, value) {
      try {
        window.localStorage.setItem(key, JSON.stringify(value));
      } catch {
      }
    }
    const remembered = /* @__PURE__ */ shallowRef(rememberedOf(kept(LAST_KEY)));
    const myTags = /* @__PURE__ */ shallowRef(ownTags(kept(TAGS_KEY)));
    function remember(values) {
      remembered.value = values;
      keep(LAST_KEY, values);
    }
    const starts = /* @__PURE__ */ ref(0);
    function startOver(values) {
      remembered.value = values;
      keep(LAST_KEY, values);
      starts.value += 1;
    }
    function keepTags(tags) {
      myTags.value = tags;
      keep(TAGS_KEY, tags);
    }
    const status = /* @__PURE__ */ shallowRef(null);
    const form = /* @__PURE__ */ shallowRef(null);
    const editing = /* @__PURE__ */ ref(null);
    const remake = /* @__PURE__ */ shallowRef(null);
    const reading = /* @__PURE__ */ ref(false);
    const error = /* @__PURE__ */ ref("");
    const note = /* @__PURE__ */ ref("");
    const busy = /* @__PURE__ */ ref("");
    const now2 = /* @__PURE__ */ ref(Date.now() / 1e3);
    const tab = /* @__PURE__ */ ref("make");
    let timer = 0;
    let ticker = 0;
    let noteTimer = 0;
    const told = /* @__PURE__ */ new Set();
    let first = true;
    const mine = computed(() => status.value?.jobs ?? []);
    const making = computed(() => mine.value.filter((j) => !["done", "failed", "cancelled"].includes(j.status)).length);
    function say(text) {
      note.value = text;
      window.clearTimeout(noteTimer);
      noteTimer = window.setTimeout(() => note.value = "", 3500);
    }
    async function load() {
      try {
        const answer2 = await client.status();
        status.value = answer2;
        error.value = "";
        for (const job of answer2.jobs) {
          if (job.status !== "done" || told.has(job.id)) continue;
          told.add(job.id);
          if (!first) say(`“${job.result?.title || job.label}” is ready - it plays at the party`);
        }
        first = false;
        if (!form.value && answer2.may) form.value = await client.form();
      } catch (e) {
        error.value = e instanceof Error ? e.message : "The player cannot be reached - same Wi-Fi?";
      }
    }
    function made(job, edited) {
      if (edited) {
        editing.value = null;
        remake.value = null;
        tab.value = "mine";
      }
      say(edited ? "Changed" : job.position ? `Ordered - #${job.position} in line` : "Ordered");
      void load();
    }
    async function act(job, work) {
      busy.value = job.id;
      try {
        await work();
        await load();
      } catch (e) {
        say(e instanceof Error ? e.message : String(e));
      } finally {
        busy.value = "";
      }
    }
    function remove2(job) {
      if (["sending", "queued", "running"].includes(job.status) && !window.confirm("Stop making this song?")) return;
      void act(job, () => client.remove(job.id));
    }
    function release(job) {
      void act(job, async () => {
        const answer2 = await client.release(job.id);
        say(answer2.release === "admin" ? "Released - the host hears it before everybody does" : "Released - it plays at the party");
      });
    }
    function discard(job) {
      if (!window.confirm("Not release this song? Nobody else hears it.")) return;
      void act(job, () => client.discard(job.id));
    }
    const listenTo = (job) => client.listen(job.id);
    function edit(job) {
      editing.value = job;
      tab.value = "make";
      if (job.again && job.from?.song) void readAgain(job.from.song);
      else remake.value = null;
    }
    async function readAgain(songId) {
      reading.value = true;
      try {
        remake.value = await client.remake(songId);
      } catch (e) {
        remake.value = null;
        say(e instanceof Error ? e.message : String(e));
      } finally {
        reading.value = false;
      }
    }
    async function remakeSong(job) {
      const id = job.result?.song;
      if (!id) return;
      editing.value = null;
      tab.value = "make";
      await readAgain(id);
    }
    const coverOf = (songId) => `../cover/${songId}`;
    const cover = (job) => job.can.listen ? client.cover(job.id) : job.result?.song ? coverOf(job.result.song) : null;
    onMounted(() => {
      void load();
      timer = window.setInterval(() => void load(), 3e3);
      ticker = window.setInterval(() => now2.value = Date.now() / 1e3, 1e3);
    });
    onBeforeUnmount(() => {
      window.clearInterval(timer);
      window.clearInterval(ticker);
    });
    return (_ctx, _cache) => {
      return openBlock(), createElementBlock("main", _hoisted_1, [
        createBaseVNode("header", null, [
          createBaseVNode("a", _hoisted_2, [
            createVNode(_sfc_main$9, {
              name: "back",
              size: 18
            }),
            _cache[6] || (_cache[6] = createTextVNode(" Live", -1))
          ]),
          _cache[7] || (_cache[7] = createBaseVNode("div", { class: "brand" }, [
            createBaseVNode("i", null, [
              createBaseVNode("b"),
              createBaseVNode("b"),
              createBaseVNode("b")
            ]),
            createTextVNode(" Plenio")
          ], -1)),
          status.value ? (openBlock(), createElementBlock("span", {
            key: 0,
            class: normalizeClass(["pill", { ok: status.value.studio.reachable }])
          }, toDisplayString(status.value.studio.reachable ? status.value.line.making ? "studio busy" : "studio ready" : "studio resting"), 3)) : createCommentVNode("", true)
        ]),
        createBaseVNode("section", _hoisted_3, [
          createBaseVNode("h1", null, [
            createVNode(_sfc_main$9, {
              name: "wand",
              size: 26
            }),
            _cache[8] || (_cache[8] = createTextVNode(" Make your own song", -1))
          ]),
          _cache[9] || (_cache[9] = createBaseVNode("p", null, "Pick a style, say what it is about - the studio writes the lyrics, composes and sings it. When it is ready, it plays here at the party.", -1))
        ]),
        error.value ? (openBlock(), createElementBlock("p", _hoisted_4, toDisplayString(error.value), 1)) : status.value && !status.value.may ? (openBlock(), createElementBlock("p", _hoisted_5, toDisplayString(status.value.why), 1)) : createCommentVNode("", true),
        status.value?.may ? (openBlock(), createElementBlock(Fragment, { key: 2 }, [
          createBaseVNode("nav", _hoisted_6, [
            createBaseVNode("button", {
              class: normalizeClass({ on: tab.value === "make" }),
              onClick: _cache[0] || (_cache[0] = ($event) => tab.value = "make")
            }, [
              createVNode(_sfc_main$9, {
                name: "sparkles",
                size: 16
              }),
              createTextVNode(" " + toDisplayString(editing.value ? "Change it" : "New song"), 1)
            ], 2),
            createBaseVNode("button", {
              class: normalizeClass({ on: tab.value === "mine" }),
              onClick: _cache[1] || (_cache[1] = ($event) => tab.value = "mine")
            }, [
              createVNode(_sfc_main$9, {
                name: "music",
                size: 16
              }),
              _cache[10] || (_cache[10] = createTextVNode(" My songs ", -1)),
              making.value ? (openBlock(), createElementBlock("b", _hoisted_7, toDisplayString(making.value), 1)) : createCommentVNode("", true)
            ], 2)
          ]),
          withDirectives(createBaseVNode("section", _hoisted_8, [
            remake.value ? (openBlock(), createElementBlock("p", _hoisted_9, [
              createVNode(_sfc_main$9, {
                name: "wand",
                size: 15
              }),
              _cache[11] || (_cache[11] = createTextVNode(" Again, from ", -1)),
              createBaseVNode("b", null, toDisplayString(remake.value.song.title), 1),
              createBaseVNode("button", {
                type: "button",
                class: "link",
                onClick: _cache[2] || (_cache[2] = ($event) => {
                  remake.value = null;
                  editing.value = null;
                })
              }, "New song instead")
            ])) : createCommentVNode("", true),
            form.value && !remake.value && !editing.value ? (openBlock(), createBlock(StartOver, {
              key: 1,
              remembered: remembered.value,
              onOver: startOver
            }, null, 8, ["remembered"])) : createCommentVNode("", true),
            form.value && (!remake.value || !reading.value) ? (openBlock(), createBlock(MakeForm, {
              key: starts.value,
              client: unref(client),
              form: form.value,
              status: status.value,
              editing: editing.value,
              remake: remake.value,
              "cover-of": coverOf,
              remembered: remembered.value,
              "my-tags": myTags.value,
              onRemember: remember,
              onTags: keepTags,
              onMade: made,
              onCancel: _cache[3] || (_cache[3] = ($event) => {
                editing.value = null;
                remake.value = null;
              })
            }, null, 8, ["client", "form", "status", "editing", "remake", "remembered", "my-tags"])) : (openBlock(), createElementBlock("p", _hoisted_10, toDisplayString(reading.value ? "Reading the song …" : "Reading the styles …"), 1))
          ], 512), [
            [vShow, tab.value === "make"]
          ]),
          withDirectives(createBaseVNode("section", _hoisted_11, [
            mine.value.length ? (openBlock(), createBlock(MakeQueue, {
              key: 0,
              jobs: mine.value,
              now: now2.value,
              cover,
              busy: busy.value,
              listen: listenTo,
              onEdit: edit,
              onMove: _cache[4] || (_cache[4] = (job, by) => act(job, () => unref(client).move(job.id, by))),
              onRemove: remove2,
              onAgain: _cache[5] || (_cache[5] = (job) => act(job, () => unref(client).create(unref(retryRequest)(job)))),
              onRemake: remakeSong,
              onRelease: release,
              onDiscard: discard
            }, null, 8, ["jobs", "now", "busy"])) : (openBlock(), createElementBlock("p", _hoisted_12, [..._cache[12] || (_cache[12] = [
              createTextVNode("Your songs show here - in line, being made, ready. Order one under ", -1),
              createBaseVNode("b", null, "New song", -1),
              createTextVNode(".", -1)
            ])]))
          ], 512), [
            [vShow, tab.value === "mine"]
          ])
        ], 64)) : createCommentVNode("", true),
        note.value ? (openBlock(), createElementBlock("div", _hoisted_13, toDisplayString(note.value), 1)) : createCommentVNode("", true)
      ]);
    };
  }
});
const GuestMaker = /* @__PURE__ */ _export_sfc(_sfc_main, [["__scopeId", "data-v-0a6e6d95"]]);
createApp(GuestMaker).mount("#app");
