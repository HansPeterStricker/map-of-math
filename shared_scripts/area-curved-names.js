// Names along a gentle curve that follows the shape of their region, as names of countries on maps: the one drawer of the
// curved names of areas (area-graph-view.js, todo B874) and of subareas (area-subareas.js, todo B1136; user, 10 December 2026:
// "Subarea-Namen sind auch nicht geschwungen"), moved out of area-graph-view.js (R3). The direction is the main axis of the
// outline (its points sampled, principal axis, at most 20° from the horizontal and only as far as the region is elongated,
// always read from left to right); the bend comes from the middles of the region across that axis at the two ends of the
// name, at least a twentieth and at most a tenth of the length of the name.
//   window.AREA_CURVED_NAMES: outlineSamples(key, path) (the outline sampled once per key while its attribute d stays),
//   measureCurve(samples, toP, box, lines) → { th, bend, W, lh } or null (pure arithmetic), writeCurve(idBase, t, lines, cv),
//   MAX_BEND (the largest bend as a share of the length of the name)
(function () {
  "use strict";
  const CURVE_MAX_ANGLE = 20 * Math.PI / 180, CURVE_MIN_BEND = 0.05, CURVE_MAX_BEND = 0.1, CURVE_N = 96;
  const samplesOf = new Map();
  function outlineSamples(key, outline) {
    const d = outline.getAttribute("d"), had = samplesOf.get(key);
    if (had && had.d === d) return had.pts;
    const len = outline.getTotalLength(), pts = [];
    if (len) for (let i = 0; i < CURVE_N; i++) { const q = outline.getPointAtLength((i / CURVE_N) * len); pts.push([q.x, q.y]); }
    samplesOf.set(key, { d, pts });
    return pts;
  }
  // samples: the outline in its own units; toP: from the units of the outline to those of the group of the name; box: the
  // straight name (getBBox); returns null when the region has no outline or the name no width (the name stays straight)
  function measureCurve(samples, toP, box, lines) {
    const N = samples.length;
    if (!N) return null;
    const pts = samples.map(([x, y]) => { const p = new DOMPoint(x, y).matrixTransform(toP); return [p.x, p.y]; });
    // the principal axis of the points
    const mx = pts.reduce((a, p) => a + p[0], 0) / N, my = pts.reduce((a, p) => a + p[1], 0) / N;
    let sxx = 0, syy = 0, sxy = 0;
    pts.forEach(([x, y]) => { sxx += (x - mx) ** 2; syy += (y - my) ** 2; sxy += (x - mx) * (y - my); });
    let th = 0.5 * Math.atan2(2 * sxy, sxx - syy);
    if (th > Math.PI / 2) th -= Math.PI; else if (th < -Math.PI / 2) th += Math.PI;
    // a round region has no direction: the angle grows with the elongation (ratio of the axes 1.05 → straight, 1.55 and more → full)
    const l1 = (sxx + syy + Math.hypot(sxx - syy, 2 * sxy)) / 2, l2 = Math.max(1e-9, (sxx + syy - Math.hypot(sxx - syy, 2 * sxy)) / 2);
    const elong = Math.max(0, Math.min(1, (Math.sqrt(l1 / l2) - 1.05) / 0.5));
    th = Math.max(-CURVE_MAX_ANGLE, Math.min(CURVE_MAX_ANGLE, th)) * elong;
    const c = Math.cos(th), s = Math.sin(th);
    const W = box.width * 1.08, lh = box.height / lines.length;
    if (!W) return null;
    // the middle of the region across the axis at the position a along it (in the frame of the name: a along, v across)
    const frame = pts.map(([x, y]) => [x * c + y * s, -x * s + y * c]);
    const middle = (a) => {
      const vs = [];
      for (let i = 0; i < N; i++) { const [a1, v1] = frame[i], [a2, v2] = frame[(i + 1) % N]; if ((a1 - a) * (a2 - a) <= 0 && a1 !== a2) vs.push(v1 + ((a - a1) / (a2 - a1)) * (v2 - v1)); }
      return vs.length >= 2 ? (Math.min(...vs) + Math.max(...vs)) / 2 : null;
    };
    const m0 = middle(0), mL = middle(-W / 2), mR = middle(W / 2);
    let bend = m0 == null || mL == null || mR == null ? 0 : ((mL - m0) + (mR - m0)) / 2;
    // every name swings a little (at least CURVE_MIN_BEND of its length), in the direction the region gives, else as an arch
    bend = Math.sign(bend || 1) * Math.max(CURVE_MIN_BEND * W, Math.min(CURVE_MAX_BEND * W, Math.abs(bend)));
    return { th, bend, W, lh };
  }
  // the curves of the lines: a quadratic arc through the place of the point (its middle at 0), the ends bent by `bend`;
  // idBase: the start of the ids of the paths of the lines (unique per name)
  function writeCurve(idBase, t, lines, cv) {
    const NS = "http://www.w3.org/2000/svg", P = t.parentNode, { bend, W, lh } = cv;
    const c = Math.cos(cv.th), s = Math.sin(cv.th);
    const at = (a, v) => [(a * c - v * s).toFixed(2), (a * s + v * c).toFixed(2)];
    t.textContent = "";
    t.setAttribute("x", 0); t.setAttribute("y", 0); t.removeAttribute("text-anchor");
    t.setAttribute("dominant-baseline", "central");
    lines.forEach((line, k) => {
      const off = (k - (lines.length - 1) / 2) * lh * 1.05, id = `${idBase}-${k}`;
      let path = P.querySelector(`#${CSS.escape(id)}`);
      if (!path) { path = document.createElementNS(NS, "path"); path.setAttribute("id", id); path.setAttribute("fill", "none"); path.setAttribute("stroke", "none"); P.insertBefore(path, t); }
      const [x0, y0] = at(-W, bend + off), [cx, cy] = at(0, -bend + off), [x1, y1] = at(W, bend + off);
      // the arc twice as long as the name, so that the name in its middle has room at both ends
      path.setAttribute("d", `M${x0},${y0} Q${cx},${cy} ${x1},${y1}`);
      const tp = document.createElementNS(NS, "textPath");
      tp.setAttribute("href", "#" + id); tp.setAttribute("startOffset", "50%"); tp.setAttribute("text-anchor", "middle");
      tp.textContent = line;
      t.appendChild(tp);
    });
  }
  window.AREA_CURVED_NAMES = { outlineSamples, measureCurve, writeCurve, MAX_BEND: CURVE_MAX_BEND };
})();
