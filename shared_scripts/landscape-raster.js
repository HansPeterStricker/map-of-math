// Raster terrain of the landscapes (todo B1060; decisions of the user, 8 December 2026, 13:15): runs once in a Web Worker and
// returns the picture of the terrain as an ImageBitmap (2048 × 2048, about 16 MB) and the ID buffer (one byte per pixel: the
// region under it, 0 outside). Used by the landscape of graphs/areas.html (the regions are the subareas, their types the
// landscapes of LANDSCAPE_RULES), by the sketches of B1060 and by the test page playground/canvas-map-generator/.
//
// Message in: { cmd: "generate", size, seed, regions: [{ id 1..254, type, polygon | rings, clip? }], scale?, sea?, palette?, relief?,
//   lakeShare? }
//   id: regions may share an id (then they must share the type); clip: rings the region is clipped to (the outline of its
//   area, todo B1233), non-zero as the mask of area-landscape.js
//   type: a landscape key (fields, uplands, alpine, lakes, hills) or one of the six types of the test page
//   lakeShare: how much of a lake district is water (1.1 as on the test page; 0.85 about a quarter, areas.html, todo B1060)
// Messages out: { type: "progress", step, label }, { type: "error", message }, { type: "done", bitmap, ids, typeOfId, times }
//
// The whole worker is the one function landscapeRasterWorker. A page loads this file as a classic script and starts the
// worker from the source of the function (a Blob URL), because browsers refuse new Worker("file.js") under file://; served
// over HTTP the file can also be the worker itself (the last lines start the function inside a worker).
//
// Pipeline (no SVG, no filters, no grids of placed symbols):
//   1 ID buffer    the polygons drawn on an OffscreenCanvas, region i in rgb(i, 0, (i·37) & 255); a pixel whose blue does not
//                  match its red is an anti-aliased mix of two regions and takes the id of a valid neighbour
//   2 weights      the share of each landscape type in cells of 8 px, blurred over about 50 px: smooth fields for the height
//                  and for the masks of forests, lakes and the sea, so that neighbouring landscapes run into each other
//   3 coarse noise every 4 px (bilinear in between): the domain warp of the lookup (±12 px), the large height waves
//   4 fields       per pixel: height (ridged fBm in mountains, soft waves in hills), water score (sea and lakes), forest score
//   5 colour       per pixel: the colour of the landscape at the warped position, hillshading from the height gradient (light
//                  from the north-west, 315°, 45° high), shorelines and forest rims from score / |gradient| (a distance in px),
//                  parcels of the fields (Voronoi cells of seeds placed by dart throwing), paper grain ±4
//   6 contours     marching squares on the height every 4 px, drawn as faint lines in hills and mountains
// The pixels are written as 32-bit words (little endian: 0xAABBGGRR) into the buffer of one ImageData.
function landscapeRasterWorker() {
  "use strict";
  const T = { MOUNTAIN: 0, HILLS: 1, FOREST: 2, FARM: 3, LAKES: 4, PLAIN: 5, SEA: 6 };
  // the six types of the test page and the five landscapes of areas.html (LANDSCAPE_RULES): high mountains are mountains,
  // uplands wooded heights, fields parcels, the lake district lakes, hill country hills
  const TYPE_INDEX = { "Gebirge": 0, "Hügelland": 1, "Wald": 2, "Landwirtschaft": 3, "Seenlandschaft": 4, "Offenland/Ebene": 5,
    alpine: 0, hills: 1, uplands: 2, fields: 3, lakes: 4 };
  const NT = 7;

  // ---- seeded random numbers and 2D simplex noise (after S. Gustavson; one permutation per seed)
  function mulberry(seed) {
    let a = seed >>> 0;
    return () => { a = (a + 0x6d2b79f5) >>> 0; let t = a; t = Math.imul(t ^ (t >>> 15), t | 1); t ^= t + Math.imul(t ^ (t >>> 7), t | 61); return ((t ^ (t >>> 14)) >>> 0) / 4294967296; };
  }
  function makeSimplex(rand) {
    const p = new Uint8Array(256);
    for (let i = 0; i < 256; i++) p[i] = i;
    for (let i = 255; i > 0; i--) { const j = Math.floor(rand() * (i + 1)), t = p[i]; p[i] = p[j]; p[j] = t; }
    const perm = new Uint8Array(512), pm12 = new Uint8Array(512);
    for (let i = 0; i < 512; i++) { perm[i] = p[i & 255]; pm12[i] = perm[i] % 12; }
    const GX = new Float32Array([1, -1, 1, -1, 1, -1, 1, -1, 0, 0, 0, 0]), GY = new Float32Array([1, 1, -1, -1, 0, 0, 0, 0, 1, -1, 1, -1]);
    const F2 = 0.5 * (Math.sqrt(3) - 1), G2 = (3 - Math.sqrt(3)) / 6;
    return function noise(xin, yin) {
      const s = (xin + yin) * F2, i = Math.floor(xin + s), j = Math.floor(yin + s), t = (i + j) * G2;
      const x0 = xin - (i - t), y0 = yin - (j - t);
      const i1 = x0 > y0 ? 1 : 0, j1 = 1 - i1;
      const x1 = x0 - i1 + G2, y1 = y0 - j1 + G2, x2 = x0 - 1 + 2 * G2, y2 = y0 - 1 + 2 * G2;
      const ii = i & 255, jj = j & 255;
      let n = 0, tt = 0.5 - x0 * x0 - y0 * y0;
      if (tt > 0) { const g = pm12[ii + perm[jj]]; tt *= tt; n += tt * tt * (GX[g] * x0 + GY[g] * y0); }
      tt = 0.5 - x1 * x1 - y1 * y1;
      if (tt > 0) { const g = pm12[ii + i1 + perm[jj + j1]]; tt *= tt; n += tt * tt * (GX[g] * x1 + GY[g] * y1); }
      tt = 0.5 - x2 * x2 - y2 * y2;
      if (tt > 0) { const g = pm12[ii + 1 + perm[jj + 1]]; tt *= tt; n += tt * tt * (GX[g] * x2 + GY[g] * y2); }
      return 70 * n; // about [-1, 1]
    };
  }
  // fractional Brownian motion: octaves of halving amplitude and doubling frequency, normalised to about [-1, 1]
  function fbm(noise, x, y, oct) {
    let s = 0, a = 1, f = 1, norm = 0;
    for (let o = 0; o < oct; o++) { s += a * noise(x * f, y * f); norm += a; a *= 0.5; f *= 2.03; }
    return s / norm;
  }
  // ridged fBm for mountains: sharp crests where the noise crosses zero, [0, 1]
  function ridged(noise, x, y, oct) {
    let s = 0, a = 1, f = 1, norm = 0, w = 1;
    for (let o = 0; o < oct; o++) {
      let r = 1 - Math.abs(noise(x * f, y * f));
      r *= r;
      s += a * r * w; norm += a;
      w = Math.min(1, r * 1.6); // later octaves only on the crests (as in Musgrave's ridged multifractal)
      a *= 0.5; f *= 2.1;
    }
    return s / norm;
  }
  const smooth = (e0, e1, x) => { const t = Math.min(1, Math.max(0, (x - e0) / (e1 - e0))); return t * t * (3 - 2 * t); };
  const hex = (h) => [parseInt(h.slice(1, 3), 16), parseInt(h.slice(3, 5), 16), parseInt(h.slice(5, 7), 16)];

  // ---- the palette: muted atlas tones (Swiss and Michelin maps)
  const C = {
    seaDeep: hex("#8fa9b6"), seaShallow: hex("#b4c8cd"), shore: hex("#e7eee6"), coastLine: hex("#6f8a95"),
    lake: hex("#9db5bd"), lakeDeep: hex("#8aa5b0"),
    rockLow: hex("#c9c4a3"), rockMid: hex("#c7b9a1"), rockHigh: hex("#ece8de"),
    hills: hex("#d2d6a8"), hillsHigh: hex("#c6cb98"),
    forest: hex("#93a983"), forestDark: hex("#7d9670"),
    plain: hex("#e7e0c0"), plainGreen: hex("#dadcb3"),
    paper: hex("#f1ead6"),
  };
  const FARM = ["#e2d4a4", "#d8cf9b", "#cfd6a3", "#e7dbb7", "#c9cb93", "#dccb98", "#d3d9ae"].map(hex);

  self.onmessage = (ev) => {
    const msg = ev.data;
    if (!msg || msg.cmd !== "generate") return;
    try { generate(msg); } catch (err) { self.postMessage({ type: "error", message: String(err && err.stack || err) }); }
  };
  const progress = (step, label) => self.postMessage({ type: "progress", step, label });

  function generate({ size, regions, seed, scale, sea, palette, relief, lakeShare }) {
    // scale: the size of the features (1 for a map of about ten regions on 2048 px, smaller for many small regions);
    // sea false: no sea outside the regions (the pixels outside take the strongest land type nearby); palette: overrides of C and FARM
    // relief: the strength of the hillshade and of the contour lines (1 as on the test page)
    const Z = scale || 1, SEA_ON = sea !== false, RELIEF = relief == null ? 1 : relief;
    if (palette) for (const k in palette) { if (k === "farm") FARM.splice(0, FARM.length, ...palette.farm.map(hex)); else if (C[k]) C[k] = hex(palette[k]); }
    const t0 = performance.now(), times = {};
    const mark = (k) => { times[k] = Math.round(performance.now() - t0); };
    const N = size, NN = N * N;
    const rand = mulberry(seed), nA = makeSimplex(rand), nB = makeSimplex(rand), nC = makeSimplex(rand), nD = makeSimplex(rand), nE = makeSimplex(rand);

    // ---- 1 ID buffer
    progress(1, "ID buffer");
    const idCanvas = new OffscreenCanvas(N, N), ictx = idCanvas.getContext("2d", { willReadFrequently: true });
    ictx.fillStyle = "#000";
    ictx.fillRect(0, 0, N, N);
    const typeOfId = new Uint8Array(256).fill(T.SEA);
    for (const r of regions) {
      typeOfId[r.id] = TYPE_INDEX[r.type] ?? T.PLAIN;
      ictx.fillStyle = `rgb(${r.id},0,${(r.id * 37) & 255})`;
      ictx.save();
      if (r.clip && r.clip.length) {
        ictx.beginPath();
        for (const ring of r.clip) { ring.forEach(([x, y], i) => (i ? ictx.lineTo(x, y) : ictx.moveTo(x, y))); ictx.closePath(); }
        ictx.clip();
      }
      ictx.beginPath();
      // a region is one polygon or several rings (filled even-odd, so a ring inside another is a hole)
      for (const ring of r.rings || [r.polygon]) { ring.forEach(([x, y], i) => (i ? ictx.lineTo(x, y) : ictx.moveTo(x, y))); ictx.closePath(); }
      ictx.fill("evenodd");
      ictx.restore();
    }
    const raw = new Uint32Array(ictx.getImageData(0, 0, N, N).data.buffer);
    const ids = new Uint8Array(NN), BAD = 255;
    for (let i = 0; i < NN; i++) {
      const v = raw[i], r = v & 255, b = (v >>> 16) & 255;
      ids[i] = b === ((r * 37) & 255) && typeOfId[r] !== undefined ? r : BAD;
    }
    // anti-aliased edge pixels: take a valid neighbour (left or above, then right or below)
    for (let i = 0; i < NN; i++) if (ids[i] === BAD) { const l = i % N ? ids[i - 1] : BAD, u = i >= N ? ids[i - N] : BAD; ids[i] = l !== BAD ? l : u; }
    for (let i = NN - 1; i >= 0; i--) if (ids[i] === BAD) { const r = (i + 1) % N ? ids[i + 1] : BAD, d = i + N < NN ? ids[i + N] : BAD; ids[i] = r !== BAD ? r : d === BAD ? 0 : d; }
    mark("idBuffer");

    // ---- 2 weights of the landscape types on cells of 8 px, blurred
    progress(2, "Weights");
    const CELL = 8, G = N / CELL, W = new Float32Array(NT * G * G);
    for (let cy = 0; cy < G; cy++) for (let cx = 0; cx < G; cx++) {
      const o = cy * G + cx;
      for (let sy = 1; sy < CELL; sy += 2) for (let sx = 1; sx < CELL; sx += 2) W[typeOfId[ids[(cy * CELL + sy) * N + cx * CELL + sx]] * G * G + o] += 1 / 16;
    }
    const tmp = new Float32Array(G * G);
    const blur = (plane, R) => { // separable box blur with clamped edges
      const off = plane * G * G;
      for (let y = 0; y < G; y++) { let acc = 0; for (let x = -R; x <= R; x++) acc += W[off + y * G + Math.min(G - 1, Math.max(0, x))];
        for (let x = 0; x < G; x++) { tmp[y * G + x] = acc / (2 * R + 1); acc += W[off + y * G + Math.min(G - 1, x + R + 1)] - W[off + y * G + Math.max(0, x - R)]; } }
      for (let x = 0; x < G; x++) { let acc = 0; for (let y = -R; y <= R; y++) acc += tmp[Math.min(G - 1, Math.max(0, y)) * G + x];
        for (let y = 0; y < G; y++) { W[off + y * G + x] = acc / (2 * R + 1); acc += tmp[Math.min(G - 1, y + R + 1) * G + x] - tmp[Math.max(0, y - R) * G + x]; } }
    };
    const BR = Math.max(1, Math.round(3 * Z));
    for (let t = 0; t < NT; t++) { blur(t, BR); blur(t, BR); }
    if (!SEA_ON) W.fill(0, T.SEA * G * G, (T.SEA + 1) * G * G);
    // the weights at a pixel, bilinear between the centres of the cells, into w[0..6]
    const w = new Float32Array(NT);
    const weightsAt = (x, y) => {
      let fx = x / CELL - 0.5, fy = y / CELL - 0.5;
      fx = Math.min(G - 1.001, Math.max(0, fx)); fy = Math.min(G - 1.001, Math.max(0, fy));
      const ix = fx | 0, iy = fy | 0, ax = fx - ix, ay = fy - iy, o = iy * G + ix;
      for (let t = 0; t < NT; t++) {
        const b = t * G * G + o;
        w[t] = (W[b] * (1 - ax) + W[b + 1] * ax) * (1 - ay) + (W[b + G] * (1 - ax) + W[b + G + 1] * ax) * ay;
      }
    };
    mark("weights");

    // ---- 3 coarse noise every 4 px: domain warp and the large height waves
    progress(3, "Coarse noise");
    const S = 4, CG = N / S + 1, warpX = new Float32Array(CG * CG), warpY = new Float32Array(CG * CG), base = new Float32Array(CG * CG), wave = new Float32Array(CG * CG), swell = new Float32Array(CG * CG);
    const WARP = Math.max(6, 12 * Z);
    for (let gy = 0; gy < CG; gy++) for (let gx = 0; gx < CG; gx++) {
      const x = gx * S, y = gy * S, o = gy * CG + gx;
      warpX[o] = WARP * fbm(nA, x / (150 * Z), y / (150 * Z), 2);
      warpY[o] = WARP * fbm(nA, x / (150 * Z) + 31.7, y / (150 * Z) - 12.3, 2);
      base[o] = fbm(nB, x / (380 * Z), y / (380 * Z), 3);
      wave[o] = fbm(nC, x / (430 * Z), y / (430 * Z), 3);
      swell[o] = fbm(nE, x / (165 * Z) + 17.1, y / (165 * Z) - 3.4, 2);
    }
    const coarse = (A, x, y) => {
      const fx = x / S, fy = y / S, ix = fx | 0, iy = fy | 0, ax = fx - ix, ay = fy - iy, o = iy * CG + ix;
      return (A[o] * (1 - ax) + A[o + 1] * ax) * (1 - ay) + (A[o + CG] * (1 - ax) + A[o + CG + 1] * ax) * ay;
    };
    mark("coarse");

    // ---- 4 fields per pixel: height, water score, forest score; the crisp type at the warped position
    progress(4, "Height and masks");
    const elev = new Float32Array(NN), water = new Float32Array(NN), forest = new Float32Array(NN), tid = new Uint8Array(NN);
    for (let y = 0; y < N; y++) {
      for (let x = 0; x < N; x++) {
        const i = y * N + x;
        weightsAt(x, y);
        const b = coarse(base, x, y);
        let e = (w[2] + w[3] + w[5]) * (0.12 + 0.05 * b) + w[4] * (0.09 + 0.03 * b) + w[6] * 0.02;
        if (w[2] > 0.02) e += w[2] * (0.04 + 0.08 * (0.5 + 0.5 * coarse(wave, x, y)) + 0.05 * coarse(swell, x, y)); // wooded heights
        if (w[0] > 0.02) { const r = ridged(nD, x / (270 * Z), y / (270 * Z), 4); e += w[0] * (0.2 + (0.35 + 0.65 * r * r) * (0.75 + 0.25 * b)); }
        if (w[1] > 0.02) { const h = 0.5 + 0.5 * coarse(wave, x, y); e += w[1] * (0.16 + 0.17 * h + 0.07 * coarse(swell, x, y) + 0.006 * nE(x / (45 * Z), y / (45 * Z))); }
        elev[i] = e;
        // water: the sea from its smooth weight with a noisy coast; lakes from noise pushed up by the weight of the lake district
        let ws = w[6] - 0.5 + 0.16 * fbm(nE, x / (110 * Z), y / (110 * Z), 2);
        if (w[4] > 0.04) ws = Math.max(ws, fbm(nC, x / (140 * Z) + 50, y / (140 * Z), 3) + (lakeShare ?? 1.1) * w[4] - 1.0);
        water[i] = ws;
        // forest: noise pushed up by the weight of the forest, a few groves in hills, fields and plains
        const fw = 1.2 * w[2] + 0.35 * w[1] + 0.2 * w[3] + 0.15 * w[5];
        forest[i] = fw > 0.25 ? 0.7 * fbm(nB, x / (130 * Z) + 90, y / (130 * Z), 3) + fw - 0.85 : -1;
        // the crisp type: the region at the warped position; land outside the polygons takes the strongest land type
        const wx = Math.min(N - 1, Math.max(0, Math.round(x + coarse(warpX, x, y)))), wy = Math.min(N - 1, Math.max(0, Math.round(y + coarse(warpY, x, y))));
        let t = typeOfId[ids[wy * N + wx]];
        if (t === T.SEA) { let m = -1; for (let k = 0; k < 6; k++) if (w[k] > m) { m = w[k]; t = k; } }
        tid[i] = t;
      }
      if ((y & 255) === 0) progress(4 + y / N, "Height and masks");
    }
    mark("fields");

    // ---- the seeds of the parcels: dart throwing with a least distance (no grid), in a hash of buckets
    const PB = 64, PG = Math.ceil(N / PB), buckets = Array.from({ length: PG * PG }, () => []), seeds = [];
    const MIN = 30 * Z;
    for (let k = 0; k < 9000; k++) {
      const x = rand() * N, y = rand() * N, bx = (x / PB) | 0, by = (y / PB) | 0;
      let ok = true;
      for (let j = Math.max(0, by - 1); ok && j <= Math.min(PG - 1, by + 1); j++) for (let i = Math.max(0, bx - 1); ok && i <= Math.min(PG - 1, bx + 1); i++)
        for (const s of buckets[j * PG + i]) if ((s.x - x) ** 2 + (s.y - y) ** 2 < MIN * MIN) { ok = false; break; }
      if (!ok) continue;
      const s = { x, y, c: (rand() * FARM.length) | 0, a: rand() * Math.PI, f: 5 + rand() * 4, k: 0.6 + rand() * 0.4 };
      seeds.push(s); buckets[by * PG + bx].push(s);
    }

    // ---- 5 colour per pixel
    progress(5, "Colour");
    const img = new ImageData(N, N), out = new Uint32Array(img.data.buffer);
    const le = new Uint8Array(new Uint32Array([0x11223344]).buffer)[0] === 0x44;
    const pack = le ? (r, g, b) => 0xff000000 | (b << 16) | (g << 8) | r : (r, g, b) => (r << 24) | (g << 16) | (b << 8) | 0xff;
    const LX = -0.5, LY = -0.5, LZ = Math.SQRT1_2, FLAT = LZ, HEIGHT = 340 * Z;
    let px = 0x9e3779b9; // xorshift state of the paper grain
    let cr = 0, cg = 0, cb = 0;
    const set = (c) => { cr = c[0]; cg = c[1]; cb = c[2]; };
    const mix = (a, b, t) => { cr = a[0] + (b[0] - a[0]) * t; cg = a[1] + (b[1] - a[1]) * t; cb = a[2] + (b[2] - a[2]) * t; };
    const mixTo = (c, t) => { cr += (c[0] - cr) * t; cg += (c[1] - cg) * t; cb += (c[2] - cb) * t; };
    for (let y = 0; y < N; y++) {
      for (let x = 0; x < N; x++) {
        const i = y * N + x, xl = x > 0 ? i - 1 : i, xr = x < N - 1 ? i + 1 : i, yu = y > 0 ? i - N : i, yd = y < N - 1 ? i + N : i;
        const e = elev[i], t = tid[i], ws = water[i];
        // the distance to the shore in px: score / |gradient of the score|
        const gwx = (water[xr] - water[xl]) * 0.5, gwy = (water[yd] - water[yu]) * 0.5, gw = Math.hypot(gwx, gwy) + 1e-6;
        const dShore = ws / gw;
        // an antialiased shore: water and land colour are blended across about 1.5 px
        const aW = smooth(-0.75, 0.75, dShore);
        let wr = 0, wg = 0, wb = 0;
        if (aW > 0) {
          // water: the sea darker with depth, a light shallow band, a fine dark line at the shore
          const sea = typeOfId[ids[i]] === T.SEA || t === T.SEA;
          if (sea) mix(C.seaShallow, C.seaDeep, smooth(4, 70, dShore)); else mix(C.lake, C.lakeDeep, smooth(3, 30, dShore));
          // ripple lines along the coast, as on engraved maps: two thin lighter lines parallel to the shore
          if (sea && dShore > 0 && dShore < 26) { const d = dShore % 9; if (d < 0.9) mixTo(C.shore, 0.35 * (1 - dShore / 26)); }
          if (dShore < 1.1) mixTo(C.coastLine, 0.55 * Math.min(1, 1 - dShore / 1.1));
          wr = cr; wg = cg; wb = cb;
        }
        if (aW < 1) {
          weightsAt(x, y);
          // land: the colour of the landscape
          if (t === T.MOUNTAIN) {
            const h = smooth(0.35, 1.05, e);
            if (h < 0.5) mix(C.rockLow, C.rockMid, h * 2); else mix(C.rockMid, C.rockHigh, (h - 0.5) * 2);
          } else if (t === T.HILLS) {
            mix(C.hills, C.hillsHigh, smooth(0.25, 0.42, e));
          } else if (t === T.FARM) {
            // the parcel: the nearest seed (Voronoi), hedges where the two nearest seeds are about equally near, furrows inside
            const qx = x + 0.6 * coarse(warpX, x, y), qy = y + 0.6 * coarse(warpY, x, y), bx = (qx / PB) | 0, by = (qy / PB) | 0;
            let d1 = 1e12, d2 = 1e12, s1 = null;
            for (let j = Math.max(0, by - 1); j <= Math.min(PG - 1, by + 1); j++) for (let k = Math.max(0, bx - 1); k <= Math.min(PG - 1, bx + 1); k++)
              for (const s of buckets[j * PG + k]) { const d = (s.x - qx) ** 2 + (s.y - qy) ** 2; if (d < d1) { d2 = d1; d1 = d; s1 = s; } else if (d < d2) d2 = d; }
            if (s1) {
              set(FARM[s1.c]);
              const stripe = Math.sin(((qx * Math.cos(s1.a) + qy * Math.sin(s1.a)) / s1.f) * 6.2832);
              const k = 1 + 0.025 * s1.k * stripe; cr *= k; cg *= k; cb *= k;
              const edge = Math.sqrt(d2) - Math.sqrt(d1);
              if (edge < 1.6) mixTo([150, 142, 102], 0.32 * (1 - edge / 1.6));
            } else set(FARM[0]);
          } else if (t === T.PLAIN) {
            mix(C.plain, C.plainGreen, smooth(-0.4, 0.5, coarse(wave, x, y)));
          } else if (t === T.LAKES) {
            mix(C.plain, C.hills, 0.55);
          } else if (t === T.FOREST) {
            mix(C.plain, C.plainGreen, 0.7);
          } else set(C.plain);
          // forest on top: a closed area with a darker inner rim and a fine grain
          const fs = forest[i];
          if (fs > 0) {
            const gfx = (forest[xr] - forest[xl]) * 0.5, gfy = (forest[yd] - forest[yu]) * 0.5, dIn = fs / (Math.hypot(gfx, gfy) + 1e-6);
            const grain = 0.5 * nE(x / 3.2, y / 3.2) + 0.5 * nD(x / 11, y / 11);
            mix(C.forest, C.forestDark, Math.min(1, 0.55 * (1 - smooth(0, 5, dIn)) + 0.18 + 0.22 * grain));
            if (dIn < 1) mixTo(C.forestDark, 0.5 * (1 - dIn));
          }
          // the light shore band on land and the hillshade
          if (dShore > -6) mixTo(C.shore, 0.7 * smooth(-6, -0.5, dShore));
          const dzx = (elev[xr] - elev[xl]) * 0.5 * HEIGHT, dzy = (elev[yd] - elev[yu]) * 0.5 * HEIGHT;
          const shade = (-dzx * LX - dzy * LY + LZ) / Math.sqrt(dzx * dzx + dzy * dzy + 1) / FLAT;
          const k = RELIEF * (0.15 + 0.5 * w[0] + 0.3 * w[1] + 0.2 * w[2]);
          const f = Math.min(1.16, Math.max(0.7, 1 + k * (shade - 1)));
          cr *= f; cg *= f; cb *= f;
          // a warm touch on the lit and a cool one on the shaded slopes
          if (shade > 1) { cr += (shade - 1) * 10 * k; } else { cb += (1 - shade) * 14 * k; }
        }
        if (aW >= 1) { cr = wr; cg = wg; cb = wb; } else if (aW > 0) { cr += (wr - cr) * aW; cg += (wg - cg) * aW; cb += (wb - cb) * aW; }
        // the paper: a fine monochrome grain of ±4 and a faint large-scale tint
        px ^= px << 13; px ^= px >>> 17; px ^= px << 5;
        const g = ((px >>> 0) % 9) - 4 + 2 * coarse(base, x, y);
        const r = cr + g, gg = cg + g, bb = cb + g;
        out[i] = pack(r < 0 ? 0 : r > 255 ? 255 : r | 0, gg < 0 ? 0 : gg > 255 ? 255 : gg | 0, bb < 0 ? 0 : bb > 255 ? 255 : bb | 0);
      }
      if ((y & 255) === 0) progress(5 + y / N, "Colour");
    }
    mark("colour");

    // ---- 6 contour lines by marching squares on the height every 4 px, in hills and mountains
    progress(6, "Contours");
    const canvas = new OffscreenCanvas(N, N), ctx = canvas.getContext("2d");
    ctx.putImageData(img, 0, 0);
    const levelsOf = [
      { step: 0.022, from: 0.18, alpha: 0.2, width: 0.8, need: (wm, wh) => wh > 0.45 && wm < 0.3, colour: "92,86,52" },
      { step: 0.06, from: 0.3, alpha: 0.16, width: 0.7, need: (wm) => wm > 0.5, colour: "88,74,58" },
    ];
    const CS = 4, CN = N / CS;
    const hAt = (gx, gy) => elev[Math.min(N - 1, gy * CS) * N + Math.min(N - 1, gx * CS)];
    const wetAt = (gx, gy) => water[Math.min(N - 1, gy * CS) * N + Math.min(N - 1, gx * CS)] > -0.02;
    for (const L of levelsOf) {
      ctx.beginPath();
      for (let gy = 0; gy < CN; gy++) for (let gx = 0; gx < CN; gx++) {
        weightsAt(gx * CS + 2, gy * CS + 2);
        if (!L.need(w[0], w[1]) || wetAt(gx, gy) || wetAt(gx + 1, gy + 1)) continue;
        const a = hAt(gx, gy), b = hAt(gx + 1, gy), c = hAt(gx + 1, gy + 1), d = hAt(gx, gy + 1);
        const lo = Math.min(a, b, c, d), hi = Math.max(a, b, c, d);
        for (let lv = L.from + Math.max(0, Math.ceil((lo - L.from) / L.step)) * L.step; lv < hi; lv += L.step) {
          const code = (a > lv ? 8 : 0) | (b > lv ? 4 : 0) | (c > lv ? 2 : 0) | (d > lv ? 1 : 0);
          if (code === 0 || code === 15) continue;
          const X = gx * CS, Y = gy * CS, it = (p, q) => (lv - p) / (q - p);
          const top = [X + CS * it(a, b), Y], right = [X + CS, Y + CS * it(b, c)], bottom = [X + CS * it(d, c), Y + CS], left = [X, Y + CS * it(a, d)];
          const seg = (p, q) => { ctx.moveTo(p[0], p[1]); ctx.lineTo(q[0], q[1]); };
          switch (code) {
            case 1: case 14: seg(left, bottom); break;
            case 2: case 13: seg(bottom, right); break;
            case 3: case 12: seg(left, right); break;
            case 4: case 11: seg(top, right); break;
            case 6: case 9: seg(top, bottom); break;
            case 7: case 8: seg(left, top); break;
            case 5: seg(left, top); seg(bottom, right); break;
            case 10: seg(top, right); seg(left, bottom); break;
          }
        }
      }
      ctx.strokeStyle = `rgba(${L.colour},${L.alpha * Math.min(1, RELIEF)})`;
      ctx.lineWidth = L.width;
      ctx.stroke();
    }
    mark("contours");

    const bitmap = canvas.transferToImageBitmap();
    mark("total");
    self.postMessage({ type: "done", bitmap, ids, typeOfId, times, seeds: seeds.length }, [bitmap, ids.buffer]);
  }
}
// started directly as a worker file (served over HTTP); as a classic script of the page it only defines the function
if (typeof WorkerGlobalScope !== "undefined" && typeof self !== "undefined" && self instanceof WorkerGlobalScope) landscapeRasterWorker();
