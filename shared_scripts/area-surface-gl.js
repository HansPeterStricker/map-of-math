// The one drawer of the surfaces drawn with WebGL on the page areas.html (todo B1068, plan reports/B1068 2026-12-09 Flaechen
// scharf beim Zoomen/plan-einbau.md, E1 to E5): the washes, the glazes and the hatching Ink, drawn in every frame of the view
// on a <canvas class="flaeche-gl"> under the <svg>, so that they are sharp at every zoom and follow it without waiting.
// probe() recognises the graphics card once per page (WEBGL_debug_renderer_info, failIfMajorPerformanceCaveat); only with a
// graphics card ("gpu") does area-landscape.js create the drawer, otherwise it keeps the pictures of the workers.
// The layers: "map" (the regions of the map), "focus" (the regions of the inside of the area in focus) and "land" (the land
// of the groups and the tones under the regions); each with its own matrix from getScreenCTM, given in every frame. The map
// and the area in focus differ only in their layer (R3). Drawing changes neither the state nor the view nor the classes of
// the <svg> (R2); the drawer reads only what it is given.
//   probe() -> { status: "gpu" | "software" | "none" | "off", renderer }  (the parameter ?gpu=off|force|software of the address)
//   create({ host, before, onLost, onRestore, onResize }) -> { setLayer, draw, regionAt, hide, info }
//     setLayer("map" | "focus", { key, regions, sub, organic } | null): regions as AREA_SURFACE_REGIONS.collect gives them
//     setLayer("land" | "ground", { key, items } | null): items as AREA_SURFACE_REGIONS.landOf and groundOf give them (a new
//       key: new fans; the same key: only the colours); ground: the light ground of the area in focus, over the land
//     draw({ style, layers: [{ name, m: [a, e, f] }], land: [a, e, f] | null, ground: [a, e, f] | null, borders: 0 | 1 | 2, scale: 1 | 0.5, dpr,
//       skipFolder, onTime }) -> true if drawn; m: px of the canvas = a · unit + (e, f); skipFolder: the area in focus, left out on the map;
//       onTime(ms, scale): when the graphics card has finished the frame, the time from the start of draw (a fence polled every
//       few ms, without stopping the page; one frame at a time, the frames drawn meanwhile are not timed)
//     regionAt(clientX, clientY) -> { id, layer, folder } | null (the number of pass 1 under a point; for tests)
//     hide(): the canvas hidden, nothing deleted
//     info(): { status, renderer, lost, scale, ms, frames, buildMs, regions }
// Loaded by areas.html after surface-gl-rules.js, surface-gl-geometry.js, surface-gl-shaders.js and before area-landscape.js.
(function () {
  "use strict";
  const MARGIN = 32;
  const ATTRS = { powerPreference: "high-performance", alpha: true, premultipliedAlpha: true, antialias: false, stencil: true, depth: false };
  let probed = null;

  function probe() {
    if (probed) return { status: probed.status, renderer: probed.renderer };
    const RULES = window.SURFACE_GL_RULES;
    let override = "";
    try { override = new URLSearchParams(location.search).get("gpu") || ""; } catch (e) { override = ""; }
    if (!["off", "force", "software"].includes(override)) override = "";
    let canvas = null, gl = null, caveatOk = false, anyOk = false, renderer = "";
    if (override !== "off") {
      try {
        canvas = document.createElement("canvas");
        gl = canvas.getContext("webgl2", Object.assign({ failIfMajorPerformanceCaveat: true }, ATTRS));
        caveatOk = !!gl;
        // a second probe without the caveat, to read the renderer (and for ?gpu=force)
        if (!gl) { canvas = document.createElement("canvas"); gl = canvas.getContext("webgl2", ATTRS); }
        anyOk = !!gl;
        if (gl) { const dbg = gl.getExtension("WEBGL_debug_renderer_info"); renderer = String(dbg ? gl.getParameter(dbg.UNMASKED_RENDERER_WEBGL) : gl.getParameter(gl.RENDERER)); }
      } catch (e) { gl = null; }
    }
    const status = RULES.classify({ override, caveatOk, anyOk, renderer });
    if (status !== "gpu" && gl) { const lc = gl.getExtension("WEBGL_lose_context"); if (lc) lc.loseContext(); canvas = null; gl = null; }
    probed = { status, renderer, canvas, gl };
    return { status, renderer };
  }

  function create(opts) {
    probe();
    const GEO = window.SURFACE_GL_GEOMETRY, SH = window.SURFACE_GL_SHADERS, RULES = window.SURFACE_GL_RULES;
    const canvas = probed.canvas, gl = probed.gl;
    canvas.className = "flaeche-gl";
    canvas.setAttribute("aria-hidden", "true");
    opts.host.insertBefore(canvas, opts.before);
    let R = null, lost = !gl, failed = false, W = 0, H = 0, lastScale = 1, lastMs = 0, frames = 0, buildMs = 0, warned = false, fence = null;
    const layers = { map: null, focus: null, land: null, ground: null };
    let tableDirty = true, idOffset = 0;

    // ---------- programs and resources (again after a lost context) ----------
    function shader(type, src) {
      const s = gl.createShader(type); gl.shaderSource(s, src); gl.compileShader(s);
      if (!gl.getShaderParameter(s, gl.COMPILE_STATUS) && !gl.isContextLost()) throw new Error(gl.getShaderInfoLog(s));
      return s;
    }
    function program(vs, fs) {
      const p = gl.createProgram();
      gl.attachShader(p, shader(gl.VERTEX_SHADER, vs)); gl.attachShader(p, shader(gl.FRAGMENT_SHADER, fs));
      gl.bindAttribLocation(p, 0, "aPos"); gl.linkProgram(p);
      if (!gl.getProgramParameter(p, gl.LINK_STATUS) && !gl.isContextLost()) throw new Error(gl.getProgramInfoLog(p));
      const u = {}, n = gl.getProgramParameter(p, gl.ACTIVE_UNIFORMS) || 0;
      for (let i = 0; i < n; i++) { const name = gl.getActiveUniform(p, i).name; u[name] = gl.getUniformLocation(p, name); }
      return { p, u };
    }
    function texture(unit, internal, format, type) {
      const t = gl.createTexture(); gl.activeTexture(gl.TEXTURE0 + unit); gl.bindTexture(gl.TEXTURE_2D, t);
      gl.texParameteri(gl.TEXTURE_2D, gl.TEXTURE_MIN_FILTER, gl.NEAREST); gl.texParameteri(gl.TEXTURE_2D, gl.TEXTURE_MAG_FILTER, gl.NEAREST);
      gl.texParameteri(gl.TEXTURE_2D, gl.TEXTURE_WRAP_S, gl.CLAMP_TO_EDGE); gl.texParameteri(gl.TEXTURE_2D, gl.TEXTURE_WRAP_T, gl.CLAMP_TO_EDGE);
      t.spec = [internal, format, type];
      return t;
    }
    function vao(data) {
      const b = gl.createBuffer(); gl.bindBuffer(gl.ARRAY_BUFFER, b); gl.bufferData(gl.ARRAY_BUFFER, data, gl.STATIC_DRAW);
      const v = gl.createVertexArray(); gl.bindVertexArray(v); gl.enableVertexAttribArray(0); gl.vertexAttribPointer(0, 2, gl.FLOAT, false, 0, 0); gl.bindVertexArray(null);
      return { v, b };
    }
    function init() {
      try {
        R = {
          fill: program(SH.VS_FILL, SH.FS_FILL), land: program(SH.VS_FILL, SH.FS_LAND),
          close: program(SH.VS_FULL, SH.FS_CLOSE), paint: program(SH.VS_FULL, SH.FS_PAINT),
          full: vao(new Float32Array([-1, -1, 3, -1, -1, 3])),
          close0: texture(0, gl.RGBA16UI, gl.RGBA_INTEGER, gl.UNSIGNED_SHORT), info: texture(1, gl.RGBA32F, gl.RGBA, gl.FLOAT),
          ids: texture(2, gl.RGBA16UI, gl.RGBA_INTEGER, gl.UNSIGNED_SHORT),
          idFbo: gl.createFramebuffer(), closeFbo: gl.createFramebuffer(), idRb: gl.createRenderbuffer(),
          halfFbo: gl.createFramebuffer(), halfColor: gl.createRenderbuffer(), halfRb: gl.createRenderbuffer(),
        };
        W = H = 0; tableDirty = true;
        Object.values(layers).forEach((L) => { if (L) L.gpu = new Map(); });
      } catch (e) {
        failed = true; R = null;
        console.warn("surface-gl: " + (e && e.message || e));
      }
    }
    // the buffers of pass 1 at full size (half resolution uses a corner of them) and the picture of half resolution
    function size(dpr) {
      const w = Math.max(1, Math.round(canvas.clientWidth * dpr)), h = Math.max(1, Math.round(canvas.clientHeight * dpr));
      if (w === W && h === H) return;
      W = w; H = h; canvas.width = W; canvas.height = H;
      const bw = W + 2 * MARGIN, bh = H + 2 * MARGIN;
      [R.ids, R.close0].forEach((t, k) => { gl.activeTexture(gl.TEXTURE0 + (k ? 0 : 2)); gl.bindTexture(gl.TEXTURE_2D, t); gl.texImage2D(gl.TEXTURE_2D, 0, t.spec[0], bw, bh, 0, t.spec[1], t.spec[2], null); });
      gl.bindRenderbuffer(gl.RENDERBUFFER, R.idRb); gl.renderbufferStorage(gl.RENDERBUFFER, gl.DEPTH24_STENCIL8, bw, bh);
      gl.bindFramebuffer(gl.FRAMEBUFFER, R.idFbo);
      gl.framebufferTexture2D(gl.FRAMEBUFFER, gl.COLOR_ATTACHMENT0, gl.TEXTURE_2D, R.ids, 0);
      gl.framebufferRenderbuffer(gl.FRAMEBUFFER, gl.DEPTH_STENCIL_ATTACHMENT, gl.RENDERBUFFER, R.idRb);
      gl.bindFramebuffer(gl.FRAMEBUFFER, R.closeFbo);
      gl.framebufferTexture2D(gl.FRAMEBUFFER, gl.COLOR_ATTACHMENT0, gl.TEXTURE_2D, R.close0, 0);
      const hw = Math.ceil(W / 2), hh = Math.ceil(H / 2);
      gl.bindRenderbuffer(gl.RENDERBUFFER, R.halfColor); gl.renderbufferStorage(gl.RENDERBUFFER, gl.RGBA8, hw, hh);
      gl.bindRenderbuffer(gl.RENDERBUFFER, R.halfRb); gl.renderbufferStorage(gl.RENDERBUFFER, gl.DEPTH24_STENCIL8, hw, hh);
      gl.bindFramebuffer(gl.FRAMEBUFFER, R.halfFbo);
      gl.framebufferRenderbuffer(gl.FRAMEBUFFER, gl.COLOR_ATTACHMENT0, gl.RENDERBUFFER, R.halfColor);
      gl.framebufferRenderbuffer(gl.FRAMEBUFFER, gl.DEPTH_STENCIL_ATTACHMENT, gl.RENDERBUFFER, R.halfRb);
      gl.bindFramebuffer(gl.FRAMEBUFFER, null);
    }
    canvas.addEventListener("webglcontextlost", (e) => { e.preventDefault(); lost = true; R = null; W = H = 0; if (opts.onLost) opts.onLost(); });
    canvas.addEventListener("webglcontextrestored", () => { lost = false; failed = false; init(); if (opts.onRestore) opts.onRestore(); });
    if (gl) init();
    if (window.ResizeObserver && opts.onResize) new ResizeObserver(() => opts.onResize()).observe(opts.host);

    // ---------- layers ----------
    function freeGpu(L) {
      if (!L || !L.gpu || !gl || lost) return;
      L.gpu.forEach((G) => [G.fans, G.clip, G.quads].forEach((x) => { gl.deleteBuffer(x.b); gl.deleteVertexArray(x.v); }));
      L.gpu.clear();
    }
    function setLayer(name, geo) {
      const old = layers[name];
      if (!geo) { if (old) { freeGpu(old); layers[name] = null; tableDirty = true; } return; }
      const flat = name === "land" || name === "ground";
      if (old && old.key === geo.key) { if (flat) old.items = geo.items; return; }
      freeGpu(old);
      const t0 = performance.now();
      let L;
      if (flat) {
        L = { key: geo.key, items: geo.items, built: GEO.build(geo.items.map((it, i) => ({ rings: it.rings, clip: null, folder: "l" + i }))), gpu: new Map() };
      } else {
        const regions = GEO.smooth(geo.regions, geo.organic !== false);
        L = { key: geo.key, regions, sub: !!geo.sub, built: GEO.build(regions), gpu: new Map() };
        tableDirty = true;
      }
      buildMs = performance.now() - t0;
      layers[name] = L;
    }
    function gpuOf(L, warp) {
      const k = warp ? warp.join(",") : "-";
      let G = L.gpu.get(k);
      if (G) return G;
      const t0 = performance.now();
      const fans = warp ? GEO.flow(L.built.fans, warp) : L.built.fans, clip = warp ? GEO.flow(L.built.clipFans, warp) : L.built.clipFans;
      const boxes = GEO.boxes(fans, L.built.draws), q = new Float32Array(boxes.length * 12);
      boxes.forEach(([x0, y0, x1, y1], i) => q.set([x0, y0, x1, y0, x1, y1, x0, y0, x1, y1, x0, y1], i * 12));
      G = { fans: vao(fans), clip: vao(clip.length ? clip : new Float32Array(6)), quads: vao(q), boxes };
      L.gpu.set(k, G);
      buildMs += performance.now() - t0;
      return G;
    }
    // the table of the regions of map and focus: the map first, the focus after it (its numbers offset, its area the number
    // of its folder on the map)
    function syncTable() {
      if (!tableDirty) return;
      tableDirty = false;
      const M = layers.map, F = layers.focus, T = new Float32Array(2048 * 4 * 4);
      const nm = M ? Math.min(M.regions.length, GEO.MAX_REGIONS) : 0;
      if (M) T.set(GEO.table(M.regions, { sub: M.sub }));
      idOffset = nm;
      if (F) {
        const TF = GEO.table(F.regions, { sub: F.sub }), areas = M ? M.built.areas : [];
        const n = Math.min(F.regions.length, GEO.MAX_REGIONS - nm);
        if (n < F.regions.length && !warned) { warned = true; console.warn("surface-gl: more than " + GEO.MAX_REGIONS + " regions, the rest is not drawn"); }
        for (let i = 1; i <= n; i++) {
          const id = nm + i, folder = F.regions[i - 1].folder, ai = areas.indexOf(folder);
          for (let row = 0; row < 4; row++) T.set(TF.subarray((row * 2048 + i) * 4, (row * 2048 + i + 1) * 4), (row * 2048 + id) * 4);
          T[(0 * 2048 + id) * 4 + 3] = ai >= 0 ? ai + 1 : areas.length + 1;
          T[(1 * 2048 + id) * 4 + 2] = id;
        }
      }
      gl.activeTexture(gl.TEXTURE1); gl.bindTexture(gl.TEXTURE_2D, R.info);
      gl.texImage2D(gl.TEXTURE_2D, 0, gl.RGBA32F, 2048, 4, 0, gl.RGBA, gl.FLOAT, T);
    }

    // ---------- drawing ----------
    const MASKS = [[true, false, false, false], [false, true, false, false], [false, false, true, false], [false, false, false, true]];
    function invert(bits, vaoObj, first, count) {
      gl.colorMask(false, false, false, false); gl.stencilMask(bits);
      gl.stencilFunc(gl.ALWAYS, 0, 0xff); gl.stencilOp(gl.KEEP, gl.KEEP, gl.INVERT);
      gl.bindVertexArray(vaoObj.v); gl.drawArrays(gl.TRIANGLES, first, count);
    }
    // the regions of a layer into one channel of the buffer of pass 1: per area its outline (bit 2), per region its fans
    // (bit 1), its box writes its number where both bits are set and clears bit 1; the outline is cleared after the area
    function drawRegions(L, mm, ch, warp, skipArea, bw, bh, offset) {
      const G = gpuOf(L, warp), u = R.fill.u, clips = new Map(L.built.clips.map((c) => [c.area, c]));
      gl.uniform3f(u.uM, mm[0], mm[1], mm[2]);
      let cur = -1, clipped = null;
      const endArea = () => { if (clipped) invert(2, G.clip, clipped.first, clipped.count); clipped = null; };
      L.built.draws.forEach((d, i) => {
        if (d.area === skipArea) return;
        const b = G.boxes[i], x0 = b[0] * mm[0] + mm[1] + MARGIN, x1 = b[2] * mm[0] + mm[1] + MARGIN, y0 = b[1] * mm[0] + mm[2] + MARGIN, y1 = b[3] * mm[0] + mm[2] + MARGIN;
        if (x1 < 0 || x0 > bw || y1 < 0 || y0 > bh || !d.count) return;
        if (d.area !== cur) {
          endArea();
          cur = d.area;
          const c = clips.get(d.area);
          if (c && c.count) { clipped = c; invert(2, G.clip, c.first, c.count); }
        }
        invert(1, G.fans, d.first, d.count);
        gl.colorMask(...MASKS[ch]); gl.stencilMask(1);
        const ref = clipped ? 3 : 1;
        gl.stencilFunc(gl.EQUAL, ref, ref); gl.stencilOp(gl.ZERO, gl.ZERO, gl.ZERO);
        gl.uniform1ui(u.uId, d.id + offset);
        gl.bindVertexArray(G.quads.v); gl.drawArrays(gl.TRIANGLES, i * 6, 6);
      });
      endArea();
    }
    function drawLand(L, mm, w, h) {
      const G = gpuOf(L, null), u = R.land.u;
      gl.useProgram(R.land.p);
      gl.uniform3f(u.uM, mm[0], mm[1], mm[2]); gl.uniform2f(u.uOff, 0, 0); gl.uniform2f(u.uBuf, w, h); gl.uniform1f(u.uFlip, -1);
      gl.enable(gl.BLEND); gl.blendFunc(gl.ONE, gl.ONE_MINUS_SRC_ALPHA);
      L.built.draws.forEach((d, i) => {
        const it = L.items[i];
        if (!it || it.alpha <= 0.002 || !d.count) return;
        invert(1, G.fans, d.first, d.count);
        gl.colorMask(true, true, true, true); gl.stencilMask(1);
        gl.stencilFunc(gl.EQUAL, 1, 1); gl.stencilOp(gl.ZERO, gl.ZERO, gl.ZERO);
        const a = Math.min(1, it.alpha);
        gl.uniform4f(u.uColor, it.rgb[0] / 255 * a, it.rgb[1] / 255 * a, it.rgb[2] / 255 * a, a);
        gl.bindVertexArray(G.quads.v); gl.drawArrays(gl.TRIANGLES, i * 6, 6);
      });
      gl.disable(gl.BLEND);
    }
    function draw(frame) {
      if (lost || failed || !R || gl.isContextLost()) return false;
      const t0 = performance.now(), M = layers.map;
      const mapLayer = frame.layers.find((l) => l.name === "map");
      if (!M || !mapLayer) return false;
      canvas.style.display = "";
      size(frame.dpr);
      syncTable();
      const s = frame.scale === 0.5 ? 0.5 : 1, w = s === 1 ? W : Math.ceil(W / 2), h = s === 1 ? H : Math.ceil(H / 2);
      const bw = w + 2 * MARGIN, bh = h + 2 * MARGIN, sc = (m) => [m[0] * s, m[1] * s, m[2] * s];
      const style = frame.style, warp0 = GEO.WARP[style] || GEO.WARP.wash;
      const skipArea = frame.skipFolder ? M.built.areas.indexOf(frame.skipFolder) + 1 : 0;
      // pass 1: the regions
      gl.bindFramebuffer(gl.FRAMEBUFFER, R.idFbo); gl.viewport(0, 0, bw, bh);
      gl.colorMask(true, true, true, true); gl.stencilMask(0xff);
      gl.clearBufferuiv(gl.COLOR, 0, new Uint32Array([0, 0, 0, 0])); gl.clearStencil(0); gl.clear(gl.STENCIL_BUFFER_BIT);
      gl.useProgram(R.fill.p); gl.enable(gl.STENCIL_TEST); gl.disable(gl.BLEND);
      gl.uniform2f(R.fill.u.uOff, MARGIN, MARGIN); gl.uniform2f(R.fill.u.uBuf, bw, bh); gl.uniform1f(R.fill.u.uFlip, 1);
      const channels = style === "glaze" ? [0, 1, 2, 3] : [0];
      for (const l of frame.layers) {
        const L = layers[l.name];
        if (!L || !l.m) continue;
        const offset = l.name === "focus" ? idOffset : 0;
        for (const ch of channels) drawRegions(L, sc(l.m), ch, ch ? [warp0[0], warp0[1], warp0[2] + ch] : warp0, l.name === "map" ? skipArea : 0, bw, bh, offset);
      }
      // pass 1b: narrow gaps closed
      gl.disable(gl.STENCIL_TEST); gl.colorMask(true, true, true, true);
      gl.bindFramebuffer(gl.FRAMEBUFFER, R.closeFbo);
      gl.useProgram(R.close.p);
      gl.activeTexture(gl.TEXTURE2); gl.bindTexture(gl.TEXTURE_2D, R.ids);
      gl.uniform1i(R.close.u.uSrc, 2); gl.uniform2i(R.close.u.uSize, bw, bh);
      const a = mapLayer.m[0] * s, dp = frame.dpr * s;
      gl.uniform1f(R.close.u.uG, Math.min(48 * dp, Math.max(1.5 * dp, 1.5 * a)));
      gl.bindVertexArray(R.full.v); gl.drawArrays(gl.TRIANGLES, 0, 3);
      // the picture: pass 0, the land
      gl.bindFramebuffer(gl.FRAMEBUFFER, s === 1 ? null : R.halfFbo); gl.viewport(0, 0, w, h);
      gl.clearColor(0, 0, 0, 0); gl.clearStencil(0); gl.stencilMask(0xff); gl.clear(gl.COLOR_BUFFER_BIT | gl.STENCIL_BUFFER_BIT);
      gl.enable(gl.STENCIL_TEST);
      if (layers.land && frame.land) drawLand(layers.land, sc(frame.land), w, h);
      if (layers.ground && frame.ground) drawLand(layers.ground, sc(frame.ground), w, h);
      gl.disable(gl.STENCIL_TEST);
      // pass 2: the paint
      const u = R.paint.u;
      gl.useProgram(R.paint.p);
      gl.activeTexture(gl.TEXTURE0); gl.bindTexture(gl.TEXTURE_2D, R.close0);
      gl.activeTexture(gl.TEXTURE1); gl.bindTexture(gl.TEXTURE_2D, R.info);
      gl.uniform1i(u.uIds, 0); gl.uniform1i(u.uInfo, 1);
      const mv = sc(mapLayer.m);
      gl.uniform3f(u.uView, mv[0], mv[1], mv[2]); gl.uniform2f(u.uScreen, w, h); gl.uniform2i(u.uBufSize, bw, bh);
      gl.uniform1f(u.uM, MARGIN); gl.uniform1f(u.uDpr, dp);
      gl.uniform4f(u.uWarp, warp0[0], warp0[1], GEO.MIN_WARP_PERIOD, warp0[2]);
      gl.uniform1i(u.uStyle, RULES.STYLE[style] == null ? 0 : RULES.STYLE[style]); gl.uniform1i(u.uBorders, frame.borders || 0);
      gl.uniform3f(u.uPaper, GEO.PAPER[0] / 255, GEO.PAPER[1] / 255, GEO.PAPER[2] / 255);
      gl.enable(gl.BLEND); gl.blendFunc(gl.ONE, gl.ONE_MINUS_SRC_ALPHA);
      gl.bindVertexArray(R.full.v); gl.drawArrays(gl.TRIANGLES, 0, 3);
      gl.disable(gl.BLEND);
      if (s !== 1) {
        gl.bindFramebuffer(gl.READ_FRAMEBUFFER, R.halfFbo); gl.bindFramebuffer(gl.DRAW_FRAMEBUFFER, null);
        gl.blitFramebuffer(0, 0, w, h, 0, 0, W, H, gl.COLOR_BUFFER_BIT, gl.LINEAR);
        gl.bindFramebuffer(gl.READ_FRAMEBUFFER, null);
      }
      gl.bindVertexArray(null);
      lastScale = s; frames++; lastMs = performance.now() - t0;
      if (frame.onTime && !fence) timeFrame(frame.onTime, t0, s);
      return true;
    }
    // the time until the graphics card has finished a frame: a fence, polled every few ms (no finish, no readPixels)
    function timeFrame(cb, t0, s) {
      const f = gl.fenceSync(gl.SYNC_GPU_COMMANDS_COMPLETE, 0);
      if (!f) return;
      gl.flush();
      fence = f;
      const poll = () => {
        if (fence !== f) return;
        if (gl.isContextLost()) { fence = null; return; }
        const ms = performance.now() - t0;
        if (gl.getSyncParameter(f, gl.SYNC_STATUS) === gl.SIGNALED || ms > 2000) { gl.deleteSync(f); fence = null; cb(ms, s); } else setTimeout(poll, 2);
      };
      setTimeout(poll, 2);
    }
    function regionAt(x, y) {
      if (lost || failed || !R || !W) return null;
      const r = canvas.getBoundingClientRect(), dpr = canvas.width / Math.max(1, r.width);
      const bx = Math.floor((x - r.left) * dpr * lastScale) + MARGIN, by = Math.floor((y - r.top) * dpr * lastScale) + MARGIN;
      const out = new Uint32Array(4);
      gl.bindFramebuffer(gl.FRAMEBUFFER, R.closeFbo);
      gl.readPixels(bx, by, 1, 1, gl.RGBA_INTEGER, gl.UNSIGNED_INT, out);
      gl.bindFramebuffer(gl.FRAMEBUFFER, null);
      const id = out[0];
      if (!id) return { id: 0, layer: "", folder: "" };
      const focus = id > idOffset, L = focus ? layers.focus : layers.map, reg = L && L.regions[focus ? id - idOffset - 1 : id - 1];
      return { id, layer: focus ? "focus" : "map", folder: reg ? reg.folder : "", i: reg ? reg.i : 0 };
    }
    function hide() { canvas.style.display = "none"; }
    function info() {
      const n = (layers.map ? layers.map.regions.length : 0) + (layers.focus ? layers.focus.regions.length : 0);
      return { status: probed.status, renderer: probed.renderer, lost: lost || failed, scale: lastScale, ms: lastMs, frames, buildMs, regions: n, shown: canvas.style.display !== "none" };
    }
    return { setLayer, draw, regionAt, hide, info, canvas };
  }

  window.AREA_SURFACE_GL = { probe, create };
})();
