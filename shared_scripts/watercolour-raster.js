// Watercolour washes for the regions of the subareas (todo B1063; decisions of the user, 8 December 2026, 23:30: variants
// A, C and D of the sketch skizzen/2026-12-08 2315 b1063-aquarell.html, in the tab Experimental). Runs once in a Web Worker
// per picture and returns it as an ImageBitmap; used by area-landscape.js (one picture of the map, one per area in focus).
//
// Message in: { cmd: "generate", size, style, unit, seed, regions: [{ rgb: [r, g, b], rings, clip? }] }
//   style: "wash" (A: nearly sharp borders with ragged edges, pigment darker at the edge, mottled tone, granulation),
//          "bloom" (C: neighbouring colours run into each other in clouds, light blooms with darker rims),
//          "glaze" (D: three transparent layers, each shifted a little)
//   unit: the size of the features in px of the picture (1 for the map of 2048 px; larger for the picture of an area in focus)
//   rings: in px of the picture; rgb: the fill of the region (its tone on the map); clip: the rings of the outline of its area
// Messages out: { type: "error", message }, { type: "done", bitmap, ms }
//
// The colour is kept as absorbance per channel (A = -ln(c / 255)), so that blurring mixes neighbouring tones subtractively
// as wet paint does; the mean of a wash is the tone of its region. Per pixel: a domain warp of the lookup (borders flow
// irregularly), the absorbance at the warped place, a factor of density from fractal value noise (mottling; the finest octave
// about 2 px), the darker rim of a wash from the difference of the sharp and the slightly blurred absorbance, granulation and
// paper fibre. Alpha is the coverage of the regions (the coast). No filters: blurs are three passes of box blur.
// The whole worker is the one function watercolourRasterWorker; the page starts it from a Blob URL of its source (file://).
function watercolourRasterWorker() {
  "use strict";
  // ---- value noise with a permutation per seed
  const PERM = new Uint8Array(512), GR = new Float32Array(256);
  function seedNoise(seed) {
    let s = seed >>> 0 || 1;
    const rnd = () => ((s = (Math.imul(s, 1664525) + 1013904223) >>> 0) / 4294967296);
    const p = [];
    for (let i = 0; i < 256; i++) p.push(i);
    for (let i = 255; i > 0; i--) { const j = Math.floor(rnd() * (i + 1)); const t = p[i]; p[i] = p[j]; p[j] = t; }
    for (let i = 0; i < 512; i++) PERM[i] = p[i & 255];
    for (let i = 0; i < 256; i++) GR[i] = rnd() * 2 - 1;
  }
  function vnoise(x, y) {
    const xi = Math.floor(x), yi = Math.floor(y), xf = x - xi, yf = y - yi;
    const u = xf * xf * (3 - 2 * xf), v = yf * yf * (3 - 2 * yf);
    const a = PERM[(xi & 255) + PERM[yi & 255]], b = PERM[((xi + 1) & 255) + PERM[yi & 255]];
    const c = PERM[(xi & 255) + PERM[(yi + 1) & 255]], d = PERM[((xi + 1) & 255) + PERM[(yi + 1) & 255]];
    const top = GR[a] + (GR[b] - GR[a]) * u, bot = GR[c] + (GR[d] - GR[c]) * u;
    return top + (bot - top) * v;
  }
  // fractal noise, period in px; octaves down to a period of 2 px; about [-1, 1]
  function fbm(x, y, period, gain, seed) {
    let sum = 0, amp = 1, norm = 0, f = 1 / period;
    for (let o = 0; o < 9 && 1 / f >= 2; o++) {
      sum += amp * vnoise(x * f + seed * 17.3 + o * 31.7, y * f - seed * 9.1 + o * 13.9);
      norm += amp; amp *= gain; f *= 2.03;
    }
    return norm ? (sum / norm) * 1.6 : 0;
  }
  // ---- box blur of one Float32 channel (three passes: close to a Gaussian of sigma about r)
  function blur(src, N, r) {
    const rad = Math.max(1, Math.round(r * 0.9));
    let a = Float32Array.from(src), b = new Float32Array(src.length);
    for (let pass = 0; pass < 3; pass++) {
      for (const horiz of [true, false]) {
        for (let line = 0; line < N; line++) {
          let sum = 0;
          const at = (i) => { const j = Math.min(N - 1, Math.max(0, i)); return horiz ? a[line * N + j] : a[j * N + line]; };
          for (let i = -rad; i <= rad; i++) sum += at(i);
          for (let i = 0; i < N; i++) {
            if (horiz) b[line * N + i] = sum / (2 * rad + 1); else b[i * N + line] = sum / (2 * rad + 1);
            sum += at(i + rad + 1) - at(i - rad);
          }
        }
        const t = a; a = b; b = t;
      }
    }
    return a;
  }
  function sample(D, N, x, y) {
    let fx = x - 0.5, fy = y - 0.5;
    if (fx < 0) fx = 0; if (fy < 0) fy = 0; if (fx > N - 1.001) fx = N - 1.001; if (fy > N - 1.001) fy = N - 1.001;
    const ix = fx | 0, iy = fy | 0, ax = fx - ix, ay = fy - iy, i = iy * N + ix;
    const t = D[i] + (D[i + 1] - D[i]) * ax, bt = D[i + N] + (D[i + N + 1] - D[i + N]) * ax;
    return t + (bt - t) * ay;
  }
  const smooth = (a, b, x) => { const t = Math.min(1, Math.max(0, (x - a) / (b - a))); return t * t * (3 - 2 * t); };

  function generate(msg) {
    const t0 = Date.now(), N = msg.size, U = msg.unit || 1, style = msg.style;
    seedNoise(msg.seed || 1063);
    // 1 the absorbance of every region, drawn with its coverage
    const cv = new OffscreenCanvas(N, N), g = cv.getContext("2d");
    const AMAX = 4;
    for (const r of msg.regions) {
      const A = r.rgb.map((v) => Math.min(AMAX, -Math.log(Math.max(4, v) / 255)));
      const col = `rgb(${A.map((a) => Math.round(a / AMAX * 255)).join(",")})`;
      const path = (rings) => { const p = new Path2D(); rings.forEach((ring) => { ring.forEach(([x, y], i) => (i ? p.lineTo(x, y) : p.moveTo(x, y))); p.closePath(); }); return p; };
      const p = path(r.rings);
      g.save();
      if (r.clip) g.clip(path(r.clip));
      g.fillStyle = col; g.fill(p, "evenodd");
      g.strokeStyle = col; g.lineWidth = 1; g.stroke(p);      // no hairline gaps between neighbours
      g.restore();
    }
    const src = g.getImageData(0, 0, N, N).data, NN = N * N;
    const S = [new Float32Array(NN), new Float32Array(NN), new Float32Array(NN)], M = new Float32Array(NN);
    for (let i = 0, j = 0; i < NN; i++, j += 4) {
      M[i] = src[j + 3] / 255;
      for (let k = 0; k < 3; k++) S[k][i] = src[j + k] / 255 * AMAX * M[i];   // premultiplied by the coverage
    }
    // 2 blurred absorbance (the run of wet paint) and the rim of a wash
    const B2 = S.map((c) => blur(c, N, 2 * U)), Bwide = style === "bloom" ? S.map((c) => blur(c, N, 10 * U)) : null;
    const M2 = blur(M, N, 2 * U);
    const E = new Float32Array(NN);
    for (let i = 0; i < NN; i++) E[i] = Math.abs(S[0][i] - B2[0][i]) + Math.abs(S[1][i] - B2[1][i]) + Math.abs(S[2][i] - B2[2][i]) + Math.abs(M[i] - M2[i]) * 0.8;
    // 3 per pixel
    const img = new ImageData(N, N), out = new Uint32Array(img.data.buffer);
    const warpAmp = (style === "wash" ? 3.7 : style === "bloom" ? 6 : 0) * U, warpP = 100 * U;
    for (let y = 0; y < N; y++) {
      for (let x = 0; x < N; x++) {
        const i = y * N + x;
        if (M2[i] <= 0.001 && M[i] <= 0.001) { out[i] = 0; continue; }
        let ar = 0, ag = 0, ab = 0, dark = 0, cover;
        if (style === "glaze") {
          cover = 0;
          for (let L = 0; L < 3; L++) {
            const lx = x + 6.5 * U * fbm(x, y, 80 * U, 0.5, 10 + L), ly = y + 6.5 * U * fbm(x, y, 80 * U, 0.5, 20 + L);
            const dens = 0.24 + 0.22 * smooth(-0.5, 0.6, fbm(x, y, 65 * U, 0.5, 30 + L));
            ar += sample(B2[0], N, lx, ly) * dens; ag += sample(B2[1], N, lx, ly) * dens; ab += sample(B2[2], N, lx, ly) * dens;
            cover = Math.max(cover, sample(M2, N, lx, ly));
          }
          dark += Math.min(0.3, sample(E, N, x, y) * 0.35);
        } else {
          const wx = x + warpAmp * fbm(x, y, warpP, 0.5, 1), wy = y + warpAmp * fbm(x, y, warpP, 0.5, 2);
          if (style === "wash") {
            ar = sample(S[0], N, wx, wy) * 0.6 + sample(B2[0], N, wx, wy) * 0.4;
            ag = sample(S[1], N, wx, wy) * 0.6 + sample(B2[1], N, wx, wy) * 0.4;
            ab = sample(S[2], N, wx, wy) * 0.6 + sample(B2[2], N, wx, wy) * 0.4;
            dark += Math.min(0.7, sample(E, N, wx, wy) * 0.8);
          } else {
            const m = smooth(-0.1, 0.45, fbm(x, y, 130 * U, 0.55, 4)) * 0.6;   // clouds of the neighbouring colour
            ar = sample(B2[0], N, wx, wy); ag = sample(B2[1], N, wx, wy); ab = sample(B2[2], N, wx, wy);
            ar += (sample(Bwide[0], N, wx, wy) - ar) * m; ag += (sample(Bwide[1], N, wx, wy) - ag) * m; ab += (sample(Bwide[2], N, wx, wy) - ab) * m;
            const b = fbm(x + 300 * U, y, 50 * U, 0.5, 5);                      // blooms: light inside, darker rim
            dark += Math.exp(-Math.pow((b - 0.33) / 0.05, 2)) * 0.35 - smooth(0.25, 0.45, b) * 0.35;
          }
          cover = sample(M2, N, wx, wy);
        }
        // un-premultiply: the absorbance of the paint where it covers, the coverage as alpha
        const c = Math.max(cover, 0.02);
        ar /= c; ag /= c; ab /= c;
        dark += fbm(x, y, 40 * U, 0.58, 6) * 0.32;                                    // mottling
        dark += (vnoise(x / 1.8 + 77, y / 1.8 - 31) * 0.6 + vnoise(x / 0.9 + 5, y / 0.9 + 9) * 0.4) * 0.14;   // granulation
        const k = Math.max(0.2, 1 + dark), fib = vnoise(x * 0.9 + 3, y * 0.13) * 3 + vnoise(x * 0.21, y * 0.7 + 8) * 3;
        const R = Math.max(0, Math.min(255, 255 * Math.exp(-ar * k) + fib)), G = Math.max(0, Math.min(255, 255 * Math.exp(-ag * k) + fib)), B = Math.max(0, Math.min(255, 255 * Math.exp(-ab * k) + fib));
        const alpha = Math.max(0, Math.min(255, Math.round(Math.min(1, cover * 1.15) * 255)));
        out[i] = (alpha << 24 >>> 0) + (Math.round(B) << 16) + (Math.round(G) << 8) + Math.round(R);
      }
    }
    const oc = new OffscreenCanvas(N, N);
    oc.getContext("2d").putImageData(img, 0, 0);
    const bitmap = oc.transferToImageBitmap();
    self.postMessage({ type: "done", bitmap, ms: Date.now() - t0 }, [bitmap]);
  }
  self.onmessage = (ev) => {
    try { if (ev.data && ev.data.cmd === "generate") generate(ev.data); }
    catch (e) { self.postMessage({ type: "error", message: String(e && e.message || e) }); }
  };
}
// started directly as a worker file (served over HTTP); as a classic script of the page it only defines the function
if (typeof WorkerGlobalScope !== "undefined" && typeof self !== "undefined" && self instanceof WorkerGlobalScope) watercolourRasterWorker();
