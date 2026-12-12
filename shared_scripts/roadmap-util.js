// Small helpers of the road map view (todo B490.6; plan reports/B490 2026-11-17 Kartenansicht/plan.md, tasks 2 to 6), shared
// by roadmap-terrain.js and roadmap-ground.js. Pure functions; in
// the browser window.ROADMAP_UTIL, in Node module.exports.
//   heap(less)              a binary heap: push(v), pop(), size(); less(a, b) decides the order (ties by the caller)
//   cmpKey(a, b)            order of two strings (keys of nodes) independent of the locale
//   hash(i, j, k)           a number in [0, 1) from three integers
//   strHash(s)              FNV-1a of a string, an unsigned 32-bit integer
//   noise(x, y, cell, k)    smooth value noise in [0, 1] with cells of size cell
//   fbm(x, y, cell, k)      four turned octaves of noise; ridge(x, y, cell, k) the same as sharp ridges
//   smooth(a, b, v)         smoothstep
//   blur(a, w, h, r, times) box blur of a Float32Array grid, times passes
//   rng(seed)               a sequence of numbers in [0, 1) from a string or number
(function (root) {
  "use strict";
  function heap(less) {
    const a = [];
    return {
      size: () => a.length,
      push(v) { a.push(v); let k = a.length - 1; while (k > 0) { const u = (k - 1) >> 1; if (!less(a[k], a[u])) break; [a[u], a[k]] = [a[k], a[u]]; k = u; } },
      pop() {
        const top = a[0], last = a.pop();
        if (a.length) { a[0] = last; let k = 0; for (;;) { const l = 2 * k + 1, r = l + 1; let m = k; if (l < a.length && less(a[l], a[m])) m = l; if (r < a.length && less(a[r], a[m])) m = r; if (m === k) break; [a[m], a[k]] = [a[k], a[m]]; k = m; } }
        return top;
      },
    };
  }
  const cmpKey = (a, b) => (a < b ? -1 : a > b ? 1 : 0);
  const hash = (i, j, k) => { let h = (Math.round(i) * 374761393 + Math.round(j) * 668265263 + (k || 0) * 2147483647) | 0; h = Math.imul(h ^ (h >>> 13), 1274126177); return ((h ^ (h >>> 16)) >>> 0) / 4294967296; };
  const strHash = (s) => { let h = 2166136261; for (let i = 0; i < s.length; i++) h = Math.imul(h ^ s.charCodeAt(i), 16777619); return h >>> 0; };
  function noise(x, y, cell, k) {
    const gx = x / cell, gy = y / cell, i = Math.floor(gx), j = Math.floor(gy), u = gx - i, v = gy - j;
    const su = u * u * u * (u * (u * 6 - 15) + 10), sv = v * v * v * (v * (v * 6 - 15) + 10);
    return (hash(i, j, k) * (1 - su) + hash(i + 1, j, k) * su) * (1 - sv) + (hash(i, j + 1, k) * (1 - su) + hash(i + 1, j + 1, k) * su) * sv;
  }
  // every octave turned, so that no streaks follow the grid
  const ROT = [[0.8, 0.6], [-0.28, 0.96], [0.96, 0.28], [-0.6, 0.8]];
  const oct = (x, y, cell, k, q) => noise(x * ROT[q][0] - y * ROT[q][1] + q * 131, x * ROT[q][1] + y * ROT[q][0] + q * 57, cell, k + q);
  const fbm = (x, y, cell, k) => 0.5 * oct(x, y, cell, k, 0) + 0.27 * oct(x, y, cell / 2.07, k, 1) + 0.15 * oct(x, y, cell / 4.3, k, 2) + 0.08 * oct(x, y, cell / 8.9, k, 3);
  const ridge = (x, y, cell, k) => { const r = (c, q) => { const v = 1 - Math.abs(2 * oct(x, y, c, k, q) - 1); return v * v; }; return 0.52 * r(cell, 0) + 0.28 * r(cell / 2.1, 1) + 0.14 * r(cell / 4.4, 2) + 0.06 * r(cell / 9, 3); };
  const smooth = (a, b, v) => { const t = Math.min(1, Math.max(0, (v - a) / (b - a))); return t * t * (3 - 2 * t); };
  function blur(src, w, h, r, times) {
    let a = src;
    for (let t = 0; t < (times || 3); t++) {
      const tmp = new Float32Array(w * h), out = new Float32Array(w * h), n = 2 * r + 1;
      for (let j = 0; j < h; j++) { let s = 0; const o = j * w; for (let i = -r; i <= r; i++) s += a[o + Math.min(w - 1, Math.max(0, i))];
        for (let i = 0; i < w; i++) { tmp[o + i] = s / n; s += a[o + Math.min(w - 1, i + r + 1)] - a[o + Math.max(0, i - r)]; } }
      for (let i = 0; i < w; i++) { let s = 0; for (let j = -r; j <= r; j++) s += tmp[Math.min(h - 1, Math.max(0, j)) * w + i];
        for (let j = 0; j < h; j++) { out[j * w + i] = s / n; s += tmp[Math.min(h - 1, j + r + 1) * w + i] - tmp[Math.max(0, j - r) * w + i]; } }
      a = out;
    }
    return a;
  }
  const rng = (seed) => { let n = 0; const k = typeof seed === "number" ? seed : strHash(String(seed)) % 1048573; return () => hash(n++, k, 900); };

  const api = { heap, cmpKey, hash, strHash, noise, fbm, ridge, smooth, blur, rng };
  if (typeof module !== "undefined" && module.exports) module.exports = api;
  else root.ROADMAP_UTIL = api;
})(typeof window !== "undefined" ? window : globalThis);
