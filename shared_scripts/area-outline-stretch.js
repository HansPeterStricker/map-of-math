// Stretched outlines of areas and subareas (todo B546.10, plan reports/B546 2026-11-19 Varianz der Umrisse/plan-B546.9.md,
// section 1; user, 19 November 2026: "Area outlines (normal, stretched, random, stretched + random) Subarea outlines (normal,
// stretched)"). Every unit (area or subarea) with the site s gets an axis u towards its closest neighbours, the direction v
// across it and a factor f ≥ 1; the cost of a cell x for the unit is
//   c(x, k) = f · ((x − s) · u)² + ((x − s) · v)² / f
// (determinant 1: without neighbours an ellipse of the same area as the circle, the short half axis along u). The cells of
// the grid are then dealt by the transportation problem of area-chrono-layout.js with this cost instead of the power
// distance, so that a unit lies along the border to its closest neighbours and shares a long border with them; the sites
// and the numbers of cells stay those of the convex layout.
//   axes(points, S, rho0, o)  per unit { ux, uy, f, c }: the o.near (default 3) units j with the largest closeness S[k][j] > 0,
//                             φ the angle of points[j] − points[k]; T = Σ S · (cos 2φ, sin 2φ) (a stretch has no sign, so
//                             neighbours on opposite sides add up), u at the angle ½ · atan2(T); concentration c = |T| / Σ S
//                             (0: neighbours all round, 1: all on one axis); f = min(1 + (o.max − 1) · c, max(1, 2.7 / rho0[k]))
//                             (rho0: ρ of the unit in the convex layout, so that an elongated unit does not pass ρ = 3).
//                             A unit without closeness to others keeps f = 1.
//   cost(sites, ax)           the cost (cell, k) => … of the formula above for the sites and axes (index k into both)
//   roughness(nb, lab, list)  { rough, channel }: cells of the list with more neighbours of other labels than of their own,
//                             and cells with at least four neighbours of one other label (neighbours outside the grid, −1,
//                             do not count)
//   smoothOk(nb, lab, list, ref)  true if there are no more channels (spikes or bays one cell wide) than in the labels ref
//                             (the convex layout of the same cells; without ref: none) and at most 1.5 times its rough
//                             cells plus 2 (a stretched layout has a few more teeth where three labels meet). The
//                             convex layout itself has rough cells where three labels meet and single teeth of the grid
//                             (todo B546.10: on the invented map of test-chrono-layout.js 66 of 817 cells), and after
//                             roundOff some subareas have channels, so that the plain condition "no rough cell" of the plan
//                             would always fall back to the convex layout.
//   levels(F)                 the factors tried in turn: F, 1 + (F − 1) · 0.6, 1 + (F − 1) · 0.3 (then the convex layout)
// Classic script; in Node require("./area-outline-stretch.js"), in the browser window.AREA_OUTLINE_STRETCH.
(function (root) {
  "use strict";
  const RHO_ROOM = 2.7;

  function axes(points, S, rho0, o = {}) {
    const F = o.max == null ? 2 : o.max, near = o.near == null ? 3 : o.near, n = points.length;
    return points.map((p, k) => {
      const js = [...Array(n).keys()].filter((j) => j !== k && ((S[k] && S[k][j]) || 0) > 0)
        .sort((i, j) => S[k][j] - S[k][i] || i - j).slice(0, near);
      let tx = 0, ty = 0, sum = 0;
      js.forEach((j) => {
        const phi = Math.atan2(points[j].y - p.y, points[j].x - p.x), s = S[k][j];
        tx += s * Math.cos(2 * phi); ty += s * Math.sin(2 * phi); sum += s;
      });
      if (!(sum > 0)) return { ux: 1, uy: 0, f: 1, c: 0 };
      const th = 0.5 * Math.atan2(ty, tx), c = Math.hypot(tx, ty) / sum;
      const room = rho0 && rho0[k] > 0 ? Math.max(1, RHO_ROOM / rho0[k]) : Infinity;
      return { ux: Math.cos(th), uy: Math.sin(th), f: Math.max(1, Math.min(1 + (F - 1) * c, room)), c };
    });
  }

  const cost = (sites, ax) => (cell, k) => {
    const dx = cell.x - sites[k].x, dy = cell.y - sites[k].y, a = ax[k];
    const along = dx * a.ux + dy * a.uy, across = -dx * a.uy + dy * a.ux;
    return a.f * along * along + (across * across) / a.f;
  };

  // { rough, channel }: cells of the list with more foreign than own neighbours (rough), and cells with at least four
  // neighbours of one other label (channel: a spike or a bay one cell wide)
  function roughness(nb, lab, list) {
    let rough = 0, channel = 0;
    for (const c of list) {
      let own = 0, other = 0;
      const per = new Map();
      for (const d of nb[c]) {
        if (d < 0 || lab[d] < 0) continue;
        if (lab[d] === lab[c]) own++;
        else { other++; per.set(lab[d], (per.get(lab[d]) || 0) + 1); }
      }
      if (other > own) rough++;
      if (Math.max(0, ...per.values()) >= 4) channel++;
    }
    return { rough, channel };
  }
  function smoothOk(nb, lab, list, ref) {
    const r = roughness(nb, lab, list), r0 = ref ? roughness(nb, ref, list) : { rough: 0, channel: 0 };
    return r.channel <= r0.channel && r.rough <= 1.5 * r0.rough + 2;
  }

  const levels = (F) => [F, 1 + (F - 1) * 0.6, 1 + (F - 1) * 0.3];

  const api = { axes, cost, roughness, smoothOk, levels };
  if (typeof module !== "undefined" && module.exports) module.exports = api;
  else root.AREA_OUTLINE_STRETCH = api;
})(typeof window !== "undefined" ? window : this);
