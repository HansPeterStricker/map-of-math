// Layout of the map by age and closeness (todo B539.6, plan reports/B539 2026-11-19 Gebiete und Positionen neu berechnen/plan.md,
// tasks T6 to T8; GLOSSAR.md "Alter", "Nähe"). On every level (group, area, subarea) the same method: sites set by age and
// closeness, a capacity-constrained power diagram in the outline of the level above (fitPower of area-cells.js, the method of
// variant E′), its result carried onto the hexagonal grid by a transportation problem with the power distance as cost. The
// nodes of a subarea get equal numbers of cells by recursive halving. The edges of the data play no part.
//   orderGroups(groups, S)                     cyclic order of the groups with the largest closeness of neighbours
//   groupSites(groups, order, ages, frame)     sites of the groups: angle by the order, distance from the centre by age
//   nestedSites(polygon, items, ages, S, centre)  sites inside a polygon: older nearer the centre of the map, across by a
//                                              one-dimensional order of the closeness (Fiedler vector)
//   powerLayout(polygon, sites, targets, opt)  power diagram with the target areas (Lloyd steps, then only the areas)
//   layoutAreas(input, opt)                    the map of the areas in the format of AREA_CELLS.layout (pack, restore)
//   layoutSubareas(polygon, subareas, S, centre, opt)  the subareas inside the outline of an area, on its grid
//   layoutNodes(cells, nodes, centre, opt)     the cells and places of the nodes of one subarea
//   shapeStats(cells, nb, labels, n)           κ, ρ and connectedness of every label; spearman(xs, ys)
//   subareaCaps(weights, nodes, M, per, minPer)  cells of the subareas by weights (todo B549, opt.caps of layoutSubareas)
// The convex layout is the default. With opt.stretch of layoutAreas and layoutSubareas the units are stretched along the
// border to their closest neighbours (area-outline-stretch.js, todo B546.10); with opt.vary of layoutAreas the outlines of
// the areas get irregular borders by random swaps with a fixed seed (rule 2 of area-outline-variety.js, todo B546), after
// the stretch if both are given.
// The same data give the same layout. Classic script; in Node require("./area-chrono-layout.js"), in the browser
// window.AREA_CHRONO_LAYOUT (after area-cells-grid.js, area-cells.js, area-outline-variety.js and area-outline-stretch.js).
(function (root) {
  "use strict";
  const inNode = typeof module !== "undefined" && module.exports;
  const GRID = inNode ? require("./area-cells-grid.js") : root.AREA_CELLS_GRID;
  const CELLS = inNode ? require("./area-cells.js") : root.AREA_CELLS;
  const { hexDisk, quotas, transport, components, cellsByLabel, repair, kappaTools, rhoOf, simple } = GRID;
  const { fitPower, polyArea, polyCentroid } = CELLS;
  const VARY = inNode ? require("./area-outline-variety.js") : root.AREA_OUTLINE_VARIETY;
  const STRETCH = inNode ? require("./area-outline-stretch.js") : root.AREA_OUTLINE_STRETCH;
  const TAU = 2 * Math.PI;

  // ------------------------------------------------------------ small tools
  const ellipsePoly = (a, b, n = 180) => [...Array(n)].map((_, i) => ({ x: a * Math.cos((TAU * i) / n), y: b * Math.sin((TAU * i) / n) }));
  function inside(P, x, y) {
    let c = false;
    for (let i = 0, j = P.length - 1; i < P.length; j = i++) {
      const a = P[i], b = P[j];
      if ((a.y > y) !== (b.y > y) && x < ((b.x - a.x) * (y - a.y)) / (b.y - a.y) + a.x) c = !c;
    }
    return c;
  }
  // distance from the point o to the outline P in the direction phi (the first crossing)
  function rayFrom(P, o, phi) {
    const ux = Math.cos(phi), uy = Math.sin(phi);
    let best = Infinity;
    P.forEach((a, i) => {
      const b = P[(i + 1) % P.length], ex = b.x - a.x, ey = b.y - a.y, den = ux * ey - uy * ex;
      if (Math.abs(den) < 1e-12) return;
      const ax = a.x - o.x, ay = a.y - o.y, t = (ax * ey - ay * ex) / den, s = (ax * uy - ay * ux) / den;
      if (t > 1e-9 && s >= 0 && s <= 1) best = Math.min(best, t);
    });
    return best === Infinity ? 0 : best;
  }
  // ranks 0 … n−1 (ties: mean rank), and Spearman's rank correlation
  function ranks(xs) {
    const idx = xs.map((x, i) => i).sort((i, j) => xs[i] - xs[j] || i - j), r = new Array(xs.length);
    for (let k = 0; k < idx.length;) {
      let m = k;
      while (m + 1 < idx.length && xs[idx[m + 1]] === xs[idx[k]]) m++;
      for (let t = k; t <= m; t++) r[idx[t]] = (k + m) / 2;
      k = m + 1;
    }
    return r;
  }
  function spearman(xs, ys) {
    const n = xs.length;
    if (n < 3) return NaN;
    const a = ranks(xs), b = ranks(ys), ma = a.reduce((s, v) => s + v, 0) / n, mb = b.reduce((s, v) => s + v, 0) / n;
    let sab = 0, saa = 0, sbb = 0;
    for (let i = 0; i < n; i++) { sab += (a[i] - ma) * (b[i] - mb); saa += (a[i] - ma) ** 2; sbb += (b[i] - mb) ** 2; }
    return saa && sbb ? sab / Math.sqrt(saa * sbb) : NaN;
  }
  // order 0 … 1 by value, ties broken by index (so that every item has its own place)
  const order01 = (xs) => {
    const n = xs.length, idx = xs.map((x, i) => i).sort((i, j) => xs[i] - xs[j] || i - j), r = new Array(n);
    idx.forEach((i, k) => { r[i] = n > 1 ? k / (n - 1) : 0.5; });
    return r;
  };
  // eigenvalues and eigenvectors of a symmetric matrix (cyclic Jacobi rotations); vectors as columns V[i][k]
  function jacobi(A0) {
    const n = A0.length, A = A0.map((r) => r.slice()), V = A0.map((r, i) => r.map((_, j) => (i === j ? 1 : 0)));
    for (let sweep = 0; sweep < 100; sweep++) {
      let off = 0;
      for (let i = 0; i < n; i++) for (let j = i + 1; j < n; j++) off += A[i][j] * A[i][j];
      if (off < 1e-22) break;
      for (let p = 0; p < n; p++) for (let q = p + 1; q < n; q++) {
        if (Math.abs(A[p][q]) < 1e-30) continue;
        const th = (A[q][q] - A[p][p]) / (2 * A[p][q]), t = Math.sign(th || 1) / (Math.abs(th) + Math.sqrt(th * th + 1));
        const c = 1 / Math.sqrt(t * t + 1), s = t * c;
        for (let k = 0; k < n; k++) { const akp = A[k][p], akq = A[k][q]; A[k][p] = c * akp - s * akq; A[k][q] = s * akp + c * akq; }
        for (let k = 0; k < n; k++) { const apk = A[p][k], aqk = A[q][k]; A[p][k] = c * apk - s * aqk; A[q][k] = s * apk + c * aqk; }
        for (let k = 0; k < n; k++) { const vkp = V[k][p], vkq = V[k][q]; V[k][p] = c * vkp - s * vkq; V[k][q] = s * vkp + c * vkq; }
      }
    }
    return { values: A.map((r, i) => r[i]), V };
  }
  // seriation: a one-dimensional order of the items by the Fiedler vector of the Laplacian of the closeness S (k × k);
  // returns the place 0 … 1 of every item. Items without any closeness keep their order of index at the end.
  function seriation(S) {
    const n = S.length;
    if (n <= 2) return order01(S.map((_, i) => i));
    const deg = S.map((r, i) => r.reduce((t, v, j) => t + (i === j ? 0 : v), 0));
    const L = S.map((r, i) => r.map((v, j) => (i === j ? deg[i] : -v)));
    const { values, V } = jacobi(L);
    const idx = values.map((v, i) => i).sort((i, j) => values[i] - values[j] || i - j);
    const f = V.map((r) => r[idx[1]]);
    // a fixed sign: the largest component positive (ties: the first)
    let big = 0; f.forEach((v, i) => { if (Math.abs(v) > Math.abs(f[big]) + 1e-12) big = i; });
    const sg = f[big] < 0 ? -1 : 1;
    return order01(f.map((v, i) => (deg[i] > 0 ? sg * Math.round(v * 1e9) / 1e9 : 10 + i)));
  }

  // ------------------------------------------------------------ T6: groups and areas
  // cyclic order of the groups (lists of indices into S) with the largest sum of the closeness of neighbouring groups;
  // closeness of two groups = mean closeness of their areas; exact over all (G−1)!/2 orders, the first group first
  function orderGroups(groups, S) {
    const G = groups.length;
    if (G <= 3) return [...Array(G).keys()];
    const C = groups.map((A) => groups.map((B) => { let s = 0; A.forEach((i) => B.forEach((j) => { s += S[i][j] || 0; })); return A === B ? 0 : s / (A.length * B.length); }));
    let best = null, bestV = -Infinity;
    const rest = [...Array(G - 1).keys()].map((i) => i + 1), used = new Array(G).fill(false), cur = [0];
    const walk = () => {
      if (cur.length === G) {
        if (cur[1] > cur[G - 1]) return; // the reverse of an order counted already
        let v = 0;
        for (let k = 0; k < G; k++) v += C[cur[k]][cur[(k + 1) % G]];
        if (v > bestV + 1e-12) { bestV = v; best = cur.slice(); }
        return;
      }
      for (const g of rest) if (!used[g]) { used[g] = true; cur.push(g); walk(); cur.pop(); used[g] = false; }
    };
    walk();
    return best;
  }
  // sites of the groups in the ellipse frame { a, b }: the angle by the order (width by the number of areas), the distance
  // from the centre rMin + (rMax − rMin) · rank of the age of the group (median of the ages of its areas) / (groups − 1)
  function groupSites(groups, order, ages, frame, o = {}) {
    const rMin = o.rMin == null ? 0.15 : o.rMin, rMax = o.rMax == null ? 0.7 : o.rMax, G = groups.length;
    const med = groups.map((A) => { const s = A.map((i) => ages[i]).sort((x, y) => x - y); return s.length % 2 ? s[(s.length - 1) / 2] : (s[s.length / 2 - 1] + s[s.length / 2]) / 2; });
    const rank = order01(med).map((r) => Math.round(r * (G - 1)));
    const total = groups.reduce((t, A) => t + A.length, 0), sites = new Array(G);
    let pos = 0;
    order.forEach((g) => {
      const th = -Math.PI / 2 + (TAU * (pos + groups[g].length / 2)) / total, r = rMin + ((rMax - rMin) * rank[g]) / Math.max(1, G - 1);
      sites[g] = { x: frame.a * r * Math.cos(th), y: frame.b * r * Math.sin(th) };
      pos += groups[g].length;
    });
    return sites;
  }
  // polar coordinates about the centre c in the metric of an ellipse with the aspect a (x / √a, y · √a; a = 1: Euclidean)
  const toPolar = (p, c, a) => { const x = (p.x - c.x) / Math.sqrt(a), y = (p.y - c.y) * Math.sqrt(a); return { r: Math.hypot(x, y), phi: Math.atan2(y, x) }; };
  const fromPolar = (r, phi, c, a) => ({ x: c.x + r * Math.cos(phi) * Math.sqrt(a), y: c.y + (r * Math.sin(phi)) / Math.sqrt(a) });
  const wrap = (t) => Math.atan2(Math.sin(t), Math.cos(t));
  // the distances from c (in that metric) at which the ray in the direction phi enters and leaves the polygon
  function radialRange(P, c, a, phi) {
    const Q = P.map((p) => { const q = toPolar(p, c, a); return { x: q.r * Math.cos(q.phi), y: q.r * Math.sin(q.phi) }; });
    const ux = Math.cos(phi), uy = Math.sin(phi), hits = [];
    Q.forEach((p, i) => {
      const q = Q[(i + 1) % Q.length], ex = q.x - p.x, ey = q.y - p.y, den = ux * ey - uy * ex;
      if (Math.abs(den) < 1e-12) return;
      const t = (p.x * ey - p.y * ex) / den, s = (p.x * uy - p.y * ux) / den;
      if (t > -1e-9 && s >= 0 && s <= 1) hits.push(Math.max(0, t));
    });
    return hits.length ? { lo: inside(P, c.x, c.y) ? 0 : Math.min(...hits), hi: Math.max(...hits) } : null;
  }
  // sites of the items inside a convex polygon, in polar coordinates about the centre of the map `centre` (metric o.aspect):
  // the angle by the seriation of the closeness S (k × k) within the angles the polygon covers (all angles if it contains the
  // centre), the distance from the centre by the rank of the age between 15 % and 85 % of the range of the polygon along that
  // ray (older nearer the centre).
  function nestedSites(polygon, items, ages, S, centre, o = {}) {
    const n = items.length, c = polyCentroid(polygon), a = o.aspect || 1;
    if (n === 1) return [{ x: c.x, y: c.y }];
    const ra = order01(ages), rs = seriation(S), around = inside(polygon, centre.x, centre.y);
    const phiC = toPolar(c, centre, a).phi, rel = polygon.map((p) => wrap(toPolar(p, centre, a).phi - phiC));
    const f0 = Math.min(...rel), f1 = Math.max(...rel);
    return items.map((_, i) => {
      const phi = around ? -Math.PI / 2 + (TAU * Math.round(rs[i] * (n - 1))) / n : phiC + f0 + (0.15 + 0.7 * rs[i]) * (f1 - f0);
      const R = radialRange(polygon, centre, a, phi);
      if (!R) return { x: c.x, y: c.y };
      return fromPolar(R.lo + (0.15 + 0.7 * ra[i]) * (R.hi - R.lo), phi, centre, a);
    });
  }
  // power diagram with the target areas (fitPower of area-cells.js): o.lloyd damped Lloyd steps (default 300, share o.damp =
  // 0.3, the values of E′; o.fixed: a site that does not move), then only the weights until the largest relative error of the
  // areas is below 0.2 % (at most o.maxIter steps, default 3000)
  function powerLayout(polygon, sites, targets, o = {}) {
    if (sites.length === 1) return { sites: [{ x: sites[0].x, y: sites[0].y }], weights: [0], polygons: [polygon.slice()], areaError: Math.abs(polyArea(polygon) - targets[0]) / targets[0] };
    const lloyd = o.lloyd == null ? 300 : o.lloyd;
    if (lloyd > 0) return fitPower(sites, targets, polygon, { lloyd, damp: o.damp == null ? 0.3 : o.damp, fixed: o.fixed, tol: 0.002, maxIter: o.maxIter || 3000 });
    // without Lloyd steps the sites stay where they are; the weights then get a step of their own per site, halved whenever
    // the error of its area changes sign (sites near each other make the areas very sensitive to the weights)
    // o.turn = { centre, aspect, steps } (optional): in the first steps every site turns about the centre towards the centroid
    // of its cell by the share 0.3 and keeps its distance from the centre
    const n = sites.length, w = new Float64Array(n), eta = new Float64Array(n).fill(0.6), prev = new Float64Array(n), s = sites.map((p) => ({ x: p.x, y: p.y }));
    const turn = o.turn || { steps: 0 };
    let polys = null, err = 1;
    for (let it = 0; it < turn.steps + (o.maxIter || 3000); it++) {
      polys = CELLS.powerCells(s, w, polygon);
      const A = polys.map((q) => (q.length > 2 ? polyArea(q) : 0));
      err = Math.max(...A.map((x, g) => Math.abs(x - targets[g]) / targets[g]));
      if (it >= turn.steps && err < 0.002) break;
      A.forEach((x, g) => { const d = targets[g] - x; eta[g] = d * prev[g] < 0 ? eta[g] * 0.5 : Math.min(0.6, eta[g] * 1.05); prev[g] = d; w[g] += eta[g] * d; });
      if (it < turn.steps) polys.forEach((q, g) => {
        const cg = q.length > 2 ? polyCentroid(q) : null, ps = toPolar(s[g], turn.centre, turn.aspect);
        if (cg && ps.r > 1e-9 && g !== o.fixed) Object.assign(s[g], fromPolar(ps.r, ps.phi + 0.3 * wrap(toPolar(cg, turn.centre, turn.aspect).phi - ps.phi), turn.centre, turn.aspect));
      });
    }
    return { sites: s, weights: Array.from(w), polygons: CELLS.powerCells(s, w, polygon), areaError: err };
  }
  const powerCost = (fit) => (c, k) => (c.x - fit.sites[k].x) ** 2 + (c.y - fit.sites[k].y) ** 2 - fit.weights[k];
  // cells (indices into all) -> targets with the capacities; then every target made connected (repair of area-cells-grid.js)
  function assign(all, nb, list, caps, cost, lab, labels) {
    const t = transport(list.map((c) => all[c]), caps.length, caps, cost);
    list.forEach((c, k) => { lab[c] = labels[t.assign[k]]; });
    const dom = new Uint8Array(all.length); list.forEach((c) => { dom[c] = 1; });
    repair(lab, nb, list, dom, all, null, 4);
    return t.cancelled;
  }
  // the place of a unit: the centroid of its cells, or the centre of its cell nearest to it if the centroid lies in no cell of
  // the unit (ties: lower index)
  function placeOf(all, own) {
    const m = own.reduce((s, c) => ({ x: s.x + all[c].x / own.length, y: s.y + all[c].y / own.length }), { x: 0, y: 0 });
    let near = -1, nd = Infinity;
    own.forEach((c) => { const d = (all[c].x - m.x) ** 2 + (all[c].y - m.y) ** 2; if (d < nd - 1e-12) { nd = d; near = c; } });
    return nd <= 0.25 + 1e-9 ? m : { x: all[near].x, y: all[near].y };
  }

  const median = (xs) => { const s = xs.slice().sort((x, y) => x - y), n = s.length; return n % 2 ? s[(n - 1) / 2] : (s[n / 2 - 1] + s[n / 2]) / 2; };
  // the items (ages, closeness S) to the regions of a power diagram with equal areas (polygons): the region nearer the centre
  // to the older item, the place across (angle about the centre) by the seriation of S; an assignment problem with the
  // cost (Δ rank of the distance)² + ¼ · (Δ place across)². around: the centre lies inside the outline of the regions (then
  // the place across is the angle). -> deal[j] = item of region j
  function dealRegions(polys, ages, S, centre, aspect, around) {
    const n = polys.length;
    if (n === 1) return [0];
    const pol = polys.map((q) => (q.length > 2 ? toPolar(polyCentroid(q), centre, aspect) : { r: 0, phi: 0 }));
    const rr = order01(pol.map((p) => p.r)), ra = order01(ages), rs = seriation(S);
    const mean = Math.atan2(pol.reduce((t, p) => t + Math.sin(p.phi), 0), pol.reduce((t, p) => t + Math.cos(p.phi), 0));
    const rt = order01(pol.map((p) => wrap(p.phi - mean)));
    const across = (i, j) => (around ? wrap(-Math.PI / 2 + (TAU * Math.round(rs[i] * (n - 1))) / n - pol[j].phi) / Math.PI : rs[i] - rt[j]);
    const t = transport(pol.map((p, j) => ({ j })), n, ages.map(() => 1), (c, i) => (ra[i] - rr[c.j]) ** 2 + 0.25 * across(i, c.j) ** 2);
    return Array.from(t.assign);
  }

  // the measures of a stretched layout: mean ρ and least κ of the labels with at least three cells
  const shapeSummary = (st) => { const big = st.filter((x) => x.n >= 3); return { rhoMean: big.reduce((t, x) => t + x.rho, 0) / (big.length || 1), kappaMin: Math.min(1, ...big.map((x) => x.kappa)) }; };
  // the labels `ids` keep the limits: connected, κ ≥ 0.85 and ρ ≤ 3 with at least three cells, the numbers of cells `caps`
  const unitsOk = (st, ids, caps) => ids.every((u, j) => st[u].connected && st[u].n === caps[j] && (st[u].n < 3 || (st[u].kappa >= 0.85 - 1e-9 && st[u].rho <= 3 + 1e-9)));
  // stretched outlines of the areas (todo B546.10, plan B546.9, 1.3 and 1.4). The axes come from the places of the convex
  // areas over the whole map (neighbours in other groups count); per group its cells are dealt again with the cost of
  // area-outline-stretch.js (sites of the convex fit), the cells of the groups stay. Per group the factor is lowered in steps
  // (STRETCH.levels, at last the convex layout) until its areas keep the limits, the cells of the group are about as smooth
  // as in the convex layout (STRETCH.smoothOk) and o.accept(snapshot of the map, areas of the group) agrees (if given); while the rank correlation of age and distance from the centre is below 0.8 (and was not in the convex
  // layout), every group goes one step lower. lab is changed in place. -> stats.stretch
  function stretchMap(all, nb, lab, gUnits, aFits, S, ages, aspect, per, o, groupKeys, snap) {
    const U = ages.length, convex = Int32Array.from(lab), F = o.max == null ? 2.5 : o.max, steps = STRETCH.levels(F);
    const st0 = shapeStats(all, nb, lab, U), own0 = ages.map(() => []); lab.forEach((u, c) => own0[u].push(c));
    const points = own0.map((l) => placeOf(all, l)), axesAt = steps.map((f) => STRETCH.axes(points, S, st0.map((x) => x.rho), { max: f, near: o.near }));
    const gCells = gUnits.map((list) => { const set = new Set(list); return all.map((c, i) => i).filter((i) => set.has(convex[i])); });
    const put = (g, lv) => {
      const list = gUnits[g], cs = gCells[g];
      if (lv >= steps.length) { cs.forEach((c) => { lab[c] = convex[c]; }); return true; }
      const fit = aFits[g], labels = fit.deal.map((k) => list[k]);
      assign(all, nb, cs, list.map(() => per), STRETCH.cost(fit.sites, labels.map((u) => axesAt[lv][u])), lab, labels);
      return unitsOk(shapeStats(all, nb, lab, U), list, list.map(() => per)) && STRETCH.smoothOk(nb, lab, cs, convex) && (!o.accept || o.accept(snap(), list));
    };
    const level = gUnits.map(() => steps.length);
    const settle = (g, from) => { for (let lv = from; lv <= steps.length; lv++) if (put(g, lv)) { level[g] = lv; return; } };
    gUnits.forEach((list, g) => settle(g, 0));
    const er = (p) => Math.sqrt((p.x * p.x) / aspect + p.y * p.y * aspect), sp0 = spearman(ages, points.map(er));
    const spNow = () => { const own = ages.map(() => []); lab.forEach((u, c) => own[u].push(c)); return spearman(ages, own.map((l) => er(placeOf(all, l)))); };
    let sp = spNow();
    while (sp < 0.8 && sp0 >= 0.8 && level.some((lv) => lv < steps.length)) {
      gUnits.forEach((list, g) => { if (level[g] < steps.length) settle(g, level[g] + 1); });
      sp = spNow();
    }
    return Object.assign({ F, groups: gUnits.map((list, g) => ({ group: groupKeys[g], factor: level[g] < steps.length ? Math.round(steps[level[g]] * 1000) / 1000 : 1 })),
      borderSpearmanBefore: VARY.borderPairs(nb, convex, U, S).spearman, borderSpearmanAfter: VARY.borderPairs(nb, lab, U, S).spearman, ageSpearmanBefore: sp0, ageSpearmanAfter: sp },
      shapeSummary(shapeStats(all, nb, lab, U)));
  }

  // input: { units: [{ key, group, age }], S (closeness, U × U), aspect (default 1.7), N (default 800) }. Result as
  // AREA_CELLS.layout: { aspect, R, cells, nb, lab, group, groupKeys, positions, stats } plus sites and polygons of the groups
  function layoutAreas(input, opt = {}) {
    const t0 = Date.now(), units = input.units, U = units.length, S = input.S, aspect = input.aspect || 1.7;
    const per = Math.max(3, Math.round((input.N || 800) / U)), grid = hexDisk(per * U, aspect), all = grid.cells, nb = grid.nb, M = all.length;
    const a = grid.R * Math.sqrt(aspect), b = grid.R / Math.sqrt(aspect), frame = ellipsePoly(a, b);
    const groupKeys = [...new Set(units.map((u) => u.group))], gOf = units.map((u) => groupKeys.indexOf(u.group)), Gn = groupKeys.length;
    const gUnits = groupKeys.map((_, g) => units.map((u, i) => i).filter((i) => gOf[i] === g));
    const ages = units.map((u) => u.age), order = orderGroups(gUnits, S);
    const gCap = gUnits.map((L) => per * L.length), total = polyArea(frame);
    // the oldest group (median age of its areas) in the middle of the map, its site fixed there (as the hub of variant E3).
    // Plain Lloyd steps would carry the sites of the young groups inwards (the cells of a centroidal diagram all reach from
    // the middle ring to the rim); the 300 steps therefore only turn every site about the centre towards the centroid of its
    // cell and keep its distance from the centre, so that the order by age stays (test: Spearman 0.70 … 0.89 against
    // 0.57 … 0.80 with plain Lloyd steps on invented data and the ages of the data)
    const gSites = groupSites(gUnits, order, ages, { a, b }, opt), med = gUnits.map((L) => median(L.map((i) => ages[i])));
    const oldest = med.indexOf(Math.min(...med));
    gSites[oldest] = { x: 0, y: 0 };
    const gFit = powerLayout(frame, gSites, gCap.map((c) => (total * c) / M), { fixed: oldest, lloyd: 0, turn: { centre: { x: 0, y: 0 }, aspect, steps: 300 } });
    const group = new Int32Array(M), lab = new Int32Array(M);
    let cancelled = assign(all, nb, all.map((c, i) => i), gCap, powerCost(gFit), group, gCap.map((c, g) => g));
    const aFits = [];
    gUnits.forEach((list, g) => {
      const cs = all.map((c, i) => i).filter((i) => group[i] === g), poly = gFit.polygons[g], area = polyArea(poly);
      const sub = list.map((i) => list.map((j) => (i === j ? 0 : S[i][j] || 0))), ag = list.map((i) => ages[i]);
      const fit = powerLayout(poly, nestedSites(poly, list, ag, sub, { x: 0, y: 0 }, { aspect }), list.map(() => area / list.length), opt);
      // the Lloyd steps make the regions round but may swap their order; the areas are dealt to the regions again by age
      // (distance from the centre) and closeness (across)
      const deal = dealRegions(fit.polygons, ag, sub, { x: 0, y: 0 }, aspect, inside(poly, 0, 0));
      aFits.push(Object.assign(fit, { deal }));
      cancelled += assign(all, nb, cs, list.map(() => per), powerCost(fit), lab, deal.map((k) => list[k]));
    });
    let own = units.map(() => []); lab.forEach((u, c) => own[u].push(c));
    // stretched outlines (todo B546.10, only with opt.stretch = { max, near }), before rule 2
    const snap = () => ({ aspect, R: grid.R, cells: all, nb, lab: Array.from(lab), group: Array.from(group), groupKeys, positions: [], stats: {} });
    const stretch = opt.stretch ? stretchMap(all, nb, lab, gUnits, aFits, S, ages, aspect, per, opt.stretch, groupKeys, snap) : null;
    if (stretch) { own = units.map(() => []); lab.forEach((u, c) => own[u].push(c)); }
    let positions = own.map((list) => placeOf(all, list)), variety = null;
    // rule 2 of the variety of the outlines (todo B546, only with opt.vary); undone if the rank correlation of age and distance
    // from the centre (metric of the ellipse) falls below o.spearmanMin (default 0.8) while it was at or above it
    if (opt.vary) {
      const er = (p) => Math.sqrt((p.x * p.x) / aspect + p.y * p.y * aspect), sp0 = spearman(ages, positions.map(er)), keep = Int32Array.from(lab);
      variety = VARY.varyOutlines(all, nb, lab, U, S, Object.assign({ groupOf: gOf }, opt.variety || {}));
      own = units.map(() => []); lab.forEach((u, c) => own[u].push(c));
      const pos2 = own.map((list) => placeOf(all, list)), sp1 = spearman(ages, pos2.map(er)), spMin = opt.spearmanMin || 0.8;
      if (sp1 < spMin && sp0 >= spMin) { lab.set(keep); own = units.map(() => []); lab.forEach((u, c) => own[u].push(c)); variety.undone = true; }
      else positions = pos2;
      lab.forEach((u, c) => { group[c] = gOf[u]; });
      variety = { swaps2: variety.swaps2, undone: !!variety.undone, borderSpearmanBefore: variety.before.spearman, borderSpearmanAfter: variety.after.spearman, pairsBefore: variety.before.pairs, pairsAfter: variety.after.pairs, ageSpearmanBefore: sp0, ageSpearmanAfter: sp1 };
    }
    const stats = Object.assign(CELLS.check(all, nb, lab, gOf, Gn, U), { M, U, Gn, cancelled, stretch, variety, order: order.map((g) => groupKeys[g]), areaError: gFit.areaError, ms: Date.now() - t0 });
    return { aspect, R: grid.R, cells: all, nb, lab: Array.from(lab), group: Array.from(group), groupKeys, positions, stats, convex: null, frame, groupSites: gFit.sites, groupPolygons: gFit.polygons, areaFits: aFits, per };
  }

  // Rounding off on the grid: a small region pressed against the outline can come out as a sliver. While a label with at
  // least three cells has ρ > o.rhoMax (default 3), the most elongated one swaps one of its border cells with a cell of a
  // neighbouring label (both stay connected: simple point test of area-cells-grid.js, as the swaps of area-cells.js); kept is
  // the swap that makes its ρ smallest, if the neighbour then stays at or below max(rhoMax, its ρ before) and neither falls
  // below κ = o.kappaMin (default 0.95, or its κ before). The numbers of cells stay. -> number of swaps
  function roundOff(all, nb, lab, k, o = {}) {
    const rhoMax = o.rhoMax || 3, kMin = o.kappaMin || 0.95, M = all.length, full = new Uint8Array(M).fill(1), kt = kappaTools(all, nb);
    const mom = [...Array(k)].map(() => ({ n: 0, sx: 0, sy: 0, sxx: 0, syy: 0, sxy: 0 }));
    const add = (m, c, f) => { const p = all[c]; m.n += f; m.sx += f * p.x; m.sy += f * p.y; m.sxx += f * p.x * p.x; m.syy += f * p.y * p.y; m.sxy += f * p.x * p.y; };
    for (let c = 0; c < M; c++) add(mom[lab[c]], c, 1);
    const has = (c, L, not) => nb[c].some((d) => d >= 0 && d !== not && lab[d] === L);
    const swapOk = (a, b, L1, L2) => {
      if (!simple(a, L1, lab, nb, full) || !has(a, L2, b)) return false;
      lab[a] = L2;
      const good = simple(b, L2, lab, nb, full) && has(b, L1, a);
      lab[a] = L1;
      return good;
    };
    const kappa = (g) => { const list = []; for (let c = 0; c < M; c++) if (lab[c] === g) list.push(c); return kt.kappa(lab, g, list, -1, -1); };
    let swaps = 0;
    const tried = new Set();
    for (let it = 0; it < Math.max(300, 40 * k); it++) {
      let u = -1;
      for (let g = 0; g < k; g++) if (!tried.has(g) && mom[g].n >= 3 && rhoOf(mom[g]) > rhoMax && (u < 0 || rhoOf(mom[g]) > rhoOf(mom[u]))) u = g;
      if (u < 0) break;
      const ru = rhoOf(mom[u]), cands = [];
      for (let a = 0; a < M; a++) {
        if (lab[a] !== u) continue;
        for (const b0 of nb[a]) {
          if (b0 < 0 || lab[b0] === u) continue;
          const v = lab[b0];
          // b: any cell of v next to u (the swap need not be between neighbours)
          for (let b = 0; b < M; b++) {
            if (lab[b] !== v || !has(b, u, a) || !swapOk(a, b, u, v)) continue;
            const mu = Object.assign({}, mom[u]), mv = Object.assign({}, mom[v]);
            add(mu, a, -1); add(mu, b, 1); add(mv, b, -1); add(mv, a, 1);
            const r1 = rhoOf(mu), r2 = rhoOf(mv);
            if (r1 < ru - 1e-9 && r2 <= Math.max(rhoMax, rhoOf(mom[v])) + 1e-9) cands.push({ a, b, v, r1, mu, mv });
          }
        }
      }
      cands.sort((x, y) => x.r1 - y.r1 || x.a - y.a || x.b - y.b);
      let done = false;
      for (const c of cands.slice(0, 20)) {
        const ku = kappa(u), kv = kappa(c.v);
        lab[c.a] = c.v; lab[c.b] = u;
        const ku2 = kappa(u), kv2 = kappa(c.v);
        if ((ku2 >= kMin || ku2 >= ku - 1e-9) && (kv2 >= kMin || kv2 >= kv - 1e-9)) { mom[u] = c.mu; mom[c.v] = c.mv; swaps++; done = true; break; }
        lab[c.a] = u; lab[c.b] = c.v;
      }
      if (!done) tried.add(u);
    }
    return swaps;
  }

  // ------------------------------------------------------------ T7: subareas
  // polygon: the outline of the area in the units of the grid opt.grid ({ cells, nb }: the cells of the area); subareas
  // [{ n (nodes), age }]; S the closeness (k × k); centre: the centre of the map in these units. Cells per subarea in
  // proportion to its nodes (opt.caps: the numbers themselves).
  // The Lloyd steps make the regions round but mix up their order by age. Since the regions differ in size, they cannot simply
  // be dealt again as the areas; so four layouts are made: the plain one, one started from strips across the longer axis of
  // the area in the order of age, and two in which the subareas start again at the centroids of the regions dealt to them by
  // age and closeness (dealRegions), followed by 50 or 150 Lloyd steps; each is rounded off (roundOff). Kept is
  // the one with the highest rank correlation of age and distance from the centre among those whose subareas all have
  // ρ ≤ opt.rhoMax (default 3) and κ ≥ opt.kappaMin (0.85, todo B546); if none has, the one with the smallest largest ρ.
  // -> { polygons, cells (subarea of every cell), sites, weights, areaError, way, spearman, rhoMax, kappaMin }
  function layoutSubareas(polygon, subareas, S, centre, opt = {}) {
    const all = opt.grid.cells, nb = opt.grid.nb, M = all.length, k = subareas.length, rhoMax = opt.rhoMax || 3, kappaMin = opt.kappaMin || 0.85;
    const caps = opt.caps || quotas(subareas.map((s) => s.n), M, 1), total = polyArea(polygon);
    const targets = caps.map((c) => (total * c) / M), ages = subareas.map((s) => s.age), around = inside(polygon, centre.x, centre.y);
    const make = (fit, way) => {
      const cls = new Int32Array(M);
      assign(all, nb, all.map((c, i) => i), caps, powerCost(fit), cls, subareas.map((s, i) => i));
      roundOff(all, nb, cls, k, { rhoMax, kappaMin });
      const st = shapeStats(all, nb, cls, k).filter((x) => x.n >= 3), dist = subareas.map((s, i) => {
        let x = 0, y = 0, n = 0; cls.forEach((c, j) => { if (c === i) { x += all[j].x; y += all[j].y; n++; } });
        return Math.hypot(x / (n || 1) - centre.x, y / (n || 1) - centre.y);
      });
      return { fit, cls, way, rho: Math.max(1, ...st.map((x) => x.rho)), kappa: Math.min(1, ...st.map((x) => x.kappa)), sp: k >= 3 ? spearman(ages, dist) : 1 };
    };
    const plain = powerLayout(polygon, nestedSites(polygon, subareas, ages, S, centre), targets, opt), cands = [make(plain, "plain")];
    // strips along the longer axis of the area, in the order of age, the oldest at the end nearer the centre (a small subarea
    // then lies at an end of the area and not as a sliver along its side)
    {
      let mx = 0, my = 0; all.forEach((c) => { mx += c.x / M; my += c.y / M; });
      let sxx = 0, syy = 0, sxy = 0; all.forEach((c) => { sxx += (c.x - mx) ** 2; syy += (c.y - my) ** 2; sxy += (c.x - mx) * (c.y - my); });
      const th = 0.5 * Math.atan2(2 * sxy, sxx - syy), ux = Math.cos(th), uy = Math.sin(th);
      const sorted = all.map((c, i) => i).sort((p, q) => (all[p].x - all[q].x) * ux + (all[p].y - all[q].y) * uy || p - q);
      const near = Math.hypot(all[sorted[0]].x - centre.x, all[sorted[0]].y - centre.y) <= Math.hypot(all[sorted[M - 1]].x - centre.x, all[sorted[M - 1]].y - centre.y);
      if (!near) sorted.reverse();
      const byAge = subareas.map((x, i) => i).sort((i, j) => ages[i] - ages[j] || i - j), s3 = new Array(k);
      let at = 0;
      byAge.forEach((i) => { const part = sorted.slice(at, at + caps[i]); at += caps[i]; s3[i] = part.reduce((t, c) => ({ x: t.x + all[c].x / part.length, y: t.y + all[c].y / part.length }), { x: 0, y: 0 }); });
      cands.push(make(powerLayout(polygon, s3, targets, opt), "strips"));
    }
    if (k >= 3) {
      const deal = dealRegions(plain.polygons, ages, S, centre, 1, around), s2 = new Array(k);
      deal.forEach((item, j) => { s2[item] = plain.polygons[j].length > 2 ? polyCentroid(plain.polygons[j]) : plain.sites[j]; });
      [50, 150].forEach((n) => cands.push(make(powerLayout(polygon, s2, targets, Object.assign({}, opt, { lloyd: n })), "dealt " + n)));
    }
    const good = cands.filter((c) => c.rho <= rhoMax && c.kappa >= kappaMin);
    const best = good.length ? good.reduce((b, c) => (c.sp > b.sp + 1e-9 ? c : b)) : cands.reduce((b, c) => (c.rho < b.rho - 1e-9 ? c : b));
    // stretched outlines (todo B546.10, opt.stretch = { max, near, accept }): the sites of the best layout, the axes from the
    // places of its subareas; the factor lowered in steps (STRETCH.levels, at last the convex layout) until every subarea
    // keeps the limits, the cells are as smooth as in the convex layout (STRETCH.smoothOk) and opt.stretch.accept(cells) (if
    // given) agrees
    let stretch = null;
    if (opt.stretch && k >= 2) {
      const st0 = shapeStats(all, nb, best.cls, k), own = subareas.map(() => []); best.cls.forEach((u, c) => own[u].push(c));
      const points = own.map((l, i) => (l.length ? placeOf(all, l) : best.fit.sites[i])), F = opt.stretch.max == null ? 2 : opt.stretch.max, idx = all.map((c, i) => i), ids = subareas.map((s, i) => i);
      stretch = Object.assign({ F, factor: 1, borderSpearmanBefore: VARY.borderPairs(nb, best.cls, k, S).spearman }, shapeSummary(st0));
      for (const f of STRETCH.levels(F)) {
        const ax = STRETCH.axes(points, S, st0.map((x) => x.rho), { max: f, near: opt.stretch.near }), cls = new Int32Array(M);
        assign(all, nb, idx, caps, STRETCH.cost(best.fit.sites, ax), cls, ids);
        roundOff(all, nb, cls, k, { rhoMax, kappaMin });
        const st = shapeStats(all, nb, cls, k);
        if (!unitsOk(st, ids, caps) || !STRETCH.smoothOk(nb, cls, idx, best.cls) || (opt.stretch.accept && !opt.stretch.accept(Array.from(cls)))) continue;
        const dist = subareas.map((s, i) => { let x = 0, y = 0, n = 0; cls.forEach((c, j) => { if (c === i) { x += all[j].x; y += all[j].y; n++; } }); return Math.hypot(x / (n || 1) - centre.x, y / (n || 1) - centre.y); });
        const big = st.filter((x) => x.n >= 3);
        Object.assign(best, { cls, sp: k >= 3 ? spearman(ages, dist) : 1, rho: Math.max(1, ...big.map((x) => x.rho)), kappa: Math.min(1, ...big.map((x) => x.kappa)) });
        stretch = Object.assign(stretch, { factor: Math.round(f * 1000) / 1000 }, shapeSummary(st));
        break;
      }
      stretch.borderSpearmanAfter = VARY.borderPairs(nb, best.cls, k, S).spearman;
    }
    return { polygons: best.fit.polygons, cells: Array.from(best.cls), sites: best.fit.sites, weights: best.fit.weights, areaError: best.fit.areaError, way: best.way, spearman: best.sp, rhoMax: best.rho, kappaMin: best.kappa, stretch };
  }

  // ------------------------------------------------------------ T8: nodes
  // cells: [{ x, y }] of one subarea; nodes: [{ age }] (age a number); centre: the centre of the map in the same units.
  // Every node gets the same number of cells (opt.caps: other numbers), the older nodes nearer the centre: the cells are
  // halved again and again across their longer axis, the older half of the nodes (by age, ties by index) into the part
  // nearer the centre, until every part has one node. -> { lab (node of every cell), positions (centroid of its cells) }
  // opt.nb (optional): the neighbours of every cell as indices into cells (−1: none); a node whose cells fell apart (a bent
  // subarea) is made connected along chains of neighbouring nodes, the numbers stay (repair of area-cells-grid.js). If a node
  // is still in pieces (a subarea with capes and bays, todo B546), the halving is done again with connected parts: the older
  // part grows from its end of the axis over neighbouring cells, the cell with the smallest distance along the axis first
  // (or the younger part from the other end; axes turned by 0°, 90°, ±45°; at last other start cells), the first division
  // with both parts in one piece. A neck one cell wide can still leave a node in pieces; make-chrono-layout.js reports it.
  function layoutNodes(cells, nodes, centre, opt = {}) {
    const n = nodes.length, M = cells.length, nb = opt.nb;
    const byAge = nodes.map((x, i) => i).sort((i, j) => nodes[i].age - nodes[j].age || i - j);
    const caps = opt.caps || quotas(nodes.map(() => 1), M, 1), lab = new Int32Array(M);
    const dc = cells.map((c) => Math.hypot(c.x - centre.x, c.y - centre.y));
    // the first `cap` cells of `sorted` grown over neighbours inside cs (in the order of sorted); the rest of sorted if the
    // cells of cs are not connected
    const grow = (sorted, cap) => {
      const at = new Map(sorted.map((c, k) => [c, k])), taken = new Uint8Array(sorted.length), part = [], heap = [];
      const push = (k) => { if (taken[k]) return; taken[k] = 1; heap.push(k); heap.sort((p, q) => q - p); };
      for (let s0 = 0; part.length < cap && s0 < sorted.length; s0++) {
        if (taken[s0]) continue;
        push(s0);
        while (heap.length && part.length < cap) { const k = heap.pop(); part.push(sorted[k]); for (const d of nb[sorted[k]]) if (d >= 0 && at.has(d)) push(at.get(d)); }
        heap.forEach((k) => { taken[k] = 0; }); heap.length = 0;
      }
      const inPart = new Set(part);
      return { part, rest: sorted.filter((c) => !inPart.has(c)) };
    };
    // the cells of `part` form one piece
    const whole = (part) => {
      if (!part.length) return true;
      const inP = new Set(part), seen = new Set([part[0]]), st = [part[0]];
      while (st.length) { const c = st.pop(); for (const d of nb[c]) if (d >= 0 && inP.has(d) && !seen.has(d)) { seen.add(d); st.push(d); } }
      return seen.size === part.length;
    };
    const split = (cs, ns, connected) => {
      if (ns.length === 1) { cs.forEach((c) => { lab[c] = ns[0]; }); return; }
      const h = ns.length >> 1, older = ns.slice(0, h), younger = ns.slice(h), capOld = older.reduce((t, i) => t + caps[i], 0);
      // the longer axis of the cells (principal axis of their spread)
      let mx = 0, my = 0; cs.forEach((c) => { mx += cells[c].x; my += cells[c].y; }); mx /= cs.length; my /= cs.length;
      let sxx = 0, syy = 0, sxy = 0; cs.forEach((c) => { const dx = cells[c].x - mx, dy = cells[c].y - my; sxx += dx * dx; syy += dy * dy; sxy += dx * dy; });
      const th = 0.5 * Math.atan2(2 * sxy, sxx - syy), ux = Math.cos(th), uy = Math.sin(th);
      const sorted = cs.slice().sort((p, q) => (cells[p].x - cells[q].x) * ux + (cells[p].y - cells[q].y) * uy || p - q);
      const lowOld = sorted.slice(0, capOld), highOld = sorted.slice(sorted.length - capOld);
      const mean = (L) => L.reduce((t, c) => t + dc[c], 0) / (L.length || 1);
      const low = mean(lowOld) <= mean(highOld);
      if (connected) {
        // axes 0°, 90°, 45°, 135° from the longer one; per axis the older part grown from its end, or the younger part from
        // the other end; the first division with both parts connected (else the first one)
        let pick = null;
        for (const turn of [0, Math.PI / 2, Math.PI / 4, -Math.PI / 4]) {
          const vx = Math.cos(th + turn), vy = Math.sin(th + turn);
          const sr = cs.slice().sort((p, q) => (cells[p].x - cells[q].x) * vx + (cells[p].y - cells[q].y) * vy || p - q);
          const lo = mean(sr.slice(0, capOld)) <= mean(sr.slice(sr.length - capOld)), oldFirst = lo ? sr : sr.slice().reverse();
          const g1 = grow(oldFirst, capOld), g2 = grow(oldFirst.slice().reverse(), cs.length - capOld);
          for (const [po, py] of [[g1.part, g1.rest], [g2.rest, g2.part]]) {
            const okBoth = whole(po) && whole(py);
            if (!pick || (okBoth && !pick.ok)) pick = { po, py, ok: okBoth };
            if (pick.ok) break;
          }
          if (pick.ok) break;
        }
        // else: the older part grown from every other start cell in turn (along the longer axis, from its older end)
        if (!pick.ok && cs.length <= 400) {
          const oldFirst = mean(lowOld) <= mean(highOld) ? sorted : sorted.slice().reverse();
          for (let s0 = 1; s0 < oldFirst.length && !pick.ok; s0++) {
            const g = grow([oldFirst[s0]].concat(oldFirst.filter((c, i) => i !== s0)), capOld);
            if (whole(g.part) && whole(g.rest)) pick = { po: g.part, py: g.rest, ok: true };
          }
        }
        split(pick.po, older, true); split(pick.py, younger, true);
      } else if (low) { split(lowOld, older); split(sorted.slice(capOld), younger); }
      else { split(highOld, older); split(sorted.slice(0, sorted.length - capOld), younger); }
    };
    const all = cells.map((c, i) => i), full = new Uint8Array(M).fill(1);
    split(all, byAge, false);
    if (nb) {
      repair(lab, nb, all, full, cells, null, 4);
      const pieces = () => [...components(lab, nb, full, cellsByLabel(lab, all)).values()].some((cs) => cs.length > 1);
      if (pieces()) { split(all, byAge, true); repair(lab, nb, all, full, cells, null, 4); }
    }
    const own = nodes.map(() => []); lab.forEach((u, c) => own[u].push(c));
    return { lab: Array.from(lab), positions: own.map((list) => placeOf(cells, list)) };
  }

  // The cells of the subareas of an area for the experimental sizes of todo B549 (choice "Subarea size by" of
  // area-experiments.js; papers2020 is the default since todo B573, the other choices are on hold): M cells in all, per cells per node in the layout by nodes. A subarea with weight null (by nodes,
  // and a subarea without MSC code) keeps nodes[i] · per cells; the rest is divided in proportion to the weights, each subarea
  // at least minPer · nodes[i] cells (the minimum held by fixing such subareas and dividing the rest again). Integers by the
  // largest remainders; the sum is M.
  function subareaCaps(weights, nodes, M, per, minPer) {
    const k = nodes.length, caps = new Array(k).fill(0), fixed = new Array(k).fill(false);
    weights.forEach((w, i) => { if (w == null) { caps[i] = nodes[i] * per; fixed[i] = true; } });
    let rest = M - caps.reduce((t, c) => t + c, 0), raw = new Array(k).fill(0);
    for (let guard = 0; guard <= k; guard++) {
      const free = [...Array(k).keys()].filter((i) => !fixed[i]), W = free.reduce((t, i) => t + Math.max(0, weights[i]), 0);
      free.forEach((i) => { raw[i] = W > 0 ? (rest * Math.max(0, weights[i])) / W : rest / free.length; });
      const low = free.filter((i) => raw[i] < minPer * nodes[i]);
      if (!low.length) break;
      low.forEach((i) => { caps[i] = minPer * nodes[i]; fixed[i] = true; rest -= caps[i]; });
    }
    const free = [...Array(k).keys()].filter((i) => !fixed[i]);
    free.forEach((i) => { caps[i] = Math.floor(raw[i]); });
    let left = M - caps.reduce((t, c) => t + c, 0);
    free.slice().sort((i, j) => raw[j] - Math.floor(raw[j]) - (raw[i] - Math.floor(raw[i])) || i - j).forEach((i) => { if (left > 0) { caps[i]++; left--; } });
    return caps;
  }

  // κ (cells / cells of the grid in the convex hull), ρ and connectedness of the cells of every label 0 … n−1
  function shapeStats(cells, nb, labels, n) {
    const kt = kappaTools(cells, nb), all = cells.map((c, i) => i), full = new Uint8Array(cells.length).fill(1);
    const comps = components(labels, nb, full, cellsByLabel(labels, all));
    return [...Array(n).keys()].map((g) => {
      const list = all.filter((c) => labels[c] === g), m = { n: 0, sx: 0, sy: 0, sxx: 0, syy: 0, sxy: 0 };
      list.forEach((c) => { const p = cells[c]; m.n++; m.sx += p.x; m.sy += p.y; m.sxx += p.x * p.x; m.syy += p.y * p.y; m.sxy += p.x * p.y; });
      return { n: list.length, kappa: list.length ? kt.kappa(labels, g, list, -1, -1) : 1, rho: rhoOf(m), connected: (comps.get(g) || []).length === 1 };
    });
  }

  const api = { roundOff, orderGroups, groupSites, nestedSites, powerLayout, layoutAreas, layoutSubareas, layoutNodes, shapeStats, subareaCaps, spearman, seriation, ellipsePoly, rayFrom, inside };
  if (inNode) module.exports = api;
  else root.AREA_CHRONO_LAYOUT = api;
})(typeof window !== "undefined" ? window : this);
