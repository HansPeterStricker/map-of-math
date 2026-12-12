// The rules of the surfaces drawn with WebGL on the page areas.html (todo B1068, plan reports/B1068 2026-12-09 Flaechen scharf
// beim Zoomen/plan-einbau.md, E3 to E5): which surfaces of the tab Experimental WebGL draws (the washes, the glazes and the
// hatching Ink), how the renderer of the browser is classified (a graphics card, software rendering, no WebGL 2), the choice
// between WebGL and the pictures of the worker, and the rule of the time per frame (half resolution while the view moves when
// a frame takes longer than 25 ms). No DOM, no WebGL: the same file is loaded by the page and by node.
//   GL_PAINTS ["wash", "glaze", "ink"]; STYLE { wash: 0, glaze: 1, ink: 3 } (uStyle of the shaders)
//   usesGl(paint) -> boolean
//   SOFTWARE: the names of software renderers
//   classify({ override, caveatOk, anyOk, renderer }) -> "gpu" | "software" | "none" | "off"
//     override: "" | "off" | "force" | "software" (the parameter ?gpu= of the address, for checks and tests only);
//     caveatOk: a context with failIfMajorPerformanceCaveat; anyOk: a context without it; renderer: UNMASKED_RENDERER_WEBGL
//   choose(paint, status, lost) -> "gl" | "worker" | "none" (none: no paint, i.e. flat or the landscape)
//   frameRule({ slowMs, backMs, size }) -> { add(ms, scale), movingScale(), median(scale) }
// Loaded by areas.html before area-surface-gl.js and area-landscape.js; in node module.exports.
(function (root) {
  "use strict";
  const GL_PAINTS = ["wash", "glaze", "ink"];
  const STYLE = { wash: 0, glaze: 1, ink: 3 };
  const SOFTWARE = /swiftshader|basic render driver|llvmpipe|softpipe|software rasterizer/i;
  const usesGl = (paint) => GL_PAINTS.includes(paint);

  function classify(o) {
    const override = (o && o.override) || "";
    if (override === "off") return "off";
    if (override === "software") return "software";
    if (override === "force") return o.anyOk || o.caveatOk ? "gpu" : "none";
    if (!o.anyOk && !o.caveatOk) return "none";
    if (!o.caveatOk) return "software";
    if (SOFTWARE.test(String(o.renderer || ""))) return "software";
    return "gpu";
  }

  function choose(paint, status, lost) {
    if (!paint) return "none";
    return usesGl(paint) && status === "gpu" && !lost ? "gl" : "worker";
  }

  // the time of a frame drawn while the view moves (area-surface-gl.js: from the start of the drawing until the graphics card
  // has finished it): per resolution the last `size` times; at full resolution a median
  // above slowMs switches to half, at half resolution a median below backMs (a quarter of the pixels) back to full; a decision
  // needs size / 3 times of the resolution in use, and the times of the resolution switched to start afresh
  function frameRule(opts) {
    const slowMs = (opts && opts.slowMs) || 25, backMs = (opts && opts.backMs) || 5, size = (opts && opts.size) || 30;
    const need = Math.floor(size / 3), times = { 1: [], 0.5: [] };
    let cur = 1;
    const median = (scale) => {
      const t = (times[scale] || []).slice().sort((a, b) => a - b);
      return t.length ? t[Math.floor(t.length / 2)] : 0;
    };
    function add(ms, scale) {
      const t = times[scale === 0.5 ? 0.5 : 1];
      t.push(ms);
      if (t.length > size) t.shift();
    }
    function movingScale() {
      const t = times[cur];
      if (t.length >= need) {
        if (cur === 1 && median(1) > slowMs) { cur = 0.5; times[0.5] = []; }
        else if (cur === 0.5 && median(0.5) < backMs) { cur = 1; times[1] = []; }
      }
      return cur;
    }
    return { add, movingScale, median };
  }

  const API = { GL_PAINTS, STYLE, SOFTWARE, usesGl, classify, choose, frameRule };
  if (typeof module !== "undefined" && module.exports) module.exports = API; else root.SURFACE_GL_RULES = API;
})(this);
