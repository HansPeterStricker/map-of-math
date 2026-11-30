// The sections of the written proof in the proof graph (todo B699.4, B699.8; plan reports/B699 2026-11-24 Beweisgraph als
// Baum/plan-B699.4.md, sections 1 and 2, and bestandsaufnahme-B699.5.md). Glossary "Abschnitt (eines geschriebenen Beweises)": on
// the page "Section"; in the data and the model the field part (n.part, PROOF_TREE_RECON.partition). Pure, without the DOM
// except measuring text.
//   parts(model) -> P = { names, title(k) (PROOF_GRAPH_TREE.sectionTitle), partOf: Map, members: Map, shared: Set, bundle: Map
//     "a\u0001b" -> the number of nodes of a that b uses, row } or null without any field part in the model. The part of a node
//     is n.part; a node without one (unfolded by a click) takes the part of its first user. shared (todo B699.8, decision F4 a of
//     the user, 25 November 2026): a statement, method or construction without a proof in the graph that steps of several
//     sections use; every such section shows a node of its own for it and no line between sections arises from it. Order of
//     the boxes: by the smallest number (PROOF_TREE_RECON.steps numbers section by section in the order of their
//     dependencies), sections without a number by the rows of the section graph, "Theorem" last.
//   crossing(model, P) -> Map "a\u0001b" -> { a, b, nodes: [ids of a used in b, by number], edges: [[x, y]] }: the one source of
//     the lines between boxes and of the copies in the first row of an open section (the line a -> b means "these n nodes of a
//     are used in b")
//   firstPart(model, P) the section of the core step, else the largest (not "Theorem")
//   facts(model, P, k) -> { nodes, lo, hi, range ("Steps 4–9"), core: [numbers] } of a box; groups(model, P, open) the groups of
//     the column of the steps and of "► Proof steps" (PROOF_STEPS.html, o.groups), open the titles in the list open
//   The pictures of the sections are cards since todo B699.16 (AREA_PROOF_CARDS_VIEW.picture, PROOF_CARDS_LAYOUT); the
//   arrangement of todo B699.8 (layoutSections, layoutWhole with PROOF_GRAPH_ARRANGE) is removed.
// Classic script (window.PROOF_GRAPH_SECTIONS), also module.exports; reads PROOF_GRAPH_TREE at call time.
(function () {
  "use strict";
  const W = typeof window !== "undefined" ? window : globalThis;
  const GT = () => W.PROOF_GRAPH_TREE;
  const SEP = "\u0001";

  // ---- sections ---------------------------------------------------------------------------------------------------
  // the statements, methods and constructions without a proof in the graph that steps of several sections use
  function sharedOf(G, partOf) {
    const out = new Set();
    G.nodes.forEach((n) => { if (n.type !== "proof" && !G.prems.get(n.id).length && new Set(G.users.get(n.id).map((u) => partOf.get(u))).size > 1) out.add(n.id); });
    return out;
  }
  // the nodes of a used by b and the edges, per pair of sections (G the graph of PROOF_GRAPH_TREE.graphOf)
  function crossOf(G, partOf, shared) {
    const out = new Map(), step = (id) => { const n = G.byId.get(id); return n && Number.isInteger(n.step) ? n.step : 1e9; };
    G.edges.forEach(([x, y]) => {
      const a = partOf.get(x), b = partOf.get(y);
      if (a === b || (shared && shared.has(x))) return;
      const k = a + SEP + b;
      if (!out.has(k)) out.set(k, { a, b, nodes: [], edges: [] });
      const c = out.get(k);
      if (!c.nodes.includes(x)) c.nodes.push(x);
      c.edges.push([x, y]);
    });
    out.forEach((c) => c.nodes.sort((p, q) => step(p) - step(q)));
    return out;
  }
  function parts(model) {
    if (!model || !model.nodes.some((n) => n.part)) return null;
    const G = GT().graphOf(model), part = new Map();
    // the section of every node from the model; a node without one (unfolded by a click) the section of its first user, else
    // "Theorem"
    G.nodes.forEach((n) => { if (n.part) part.set(n.id, n.part); });
    for (let pass = 0; pass < 80; pass++) {
      let changed = false;
      G.nodes.forEach((n) => { if (part.has(n.id)) return; const u = G.users.get(n.id).find((x) => part.has(x)); if (u) { part.set(n.id, part.get(u)); changed = true; } });
      if (!changed) break;
    }
    G.nodes.forEach((n) => { if (!part.has(n.id)) part.set(n.id, "Theorem"); });
    const members = new Map(), names = [];
    G.nodes.forEach((n) => { const k = part.get(n.id); if (!members.has(k)) { members.set(k, []); names.push(k); } members.get(k).push(n); });
    const shared = sharedOf(G, part), bundle = new Map();
    crossOf(G, part, shared).forEach((c, k) => bundle.set(k, c.nodes.length));
    const prem = new Map(names.map((k) => [k, []]));
    bundle.forEach((c, k) => { const [a, b] = k.split(SEP); prem.get(b).push(a); });
    const prow = longest(names, (k) => prem.get(k).filter((x) => x !== "Theorem"));
    const low = (k) => Math.min(...members.get(k).map((n) => (Number.isInteger(n.step) ? n.step : 1e9)));
    const order = names.filter((k) => k !== "Theorem").sort((a, b) => low(a) - low(b) || prow.get(a) - prow.get(b) || a.localeCompare(b));
    if (members.has("Theorem")) order.push("Theorem");
    return { names: order, partOf: part, members, shared, bundle, row: prow, title: (k) => GT().sectionTitle(k) };
  }
  function longest(ids, next) {
    const out = new Map(), busy = new Set();
    const f = (id) => { if (out.has(id)) return out.get(id); if (busy.has(id)) return 0; busy.add(id); let v = 0; next(id).forEach((x) => { v = Math.max(v, 1 + f(x)); }); busy.delete(id); out.set(id, v); return v; };
    ids.forEach(f);
    return out;
  }
  const crossing = (model, P) => crossOf(GT().graphOf(model), P.partOf, P.shared);
  function firstPart(model, P) {
    if (!P) return null;
    const core = model.nodes.find((n) => n.type === "proof" && n.stepInfo && n.stepInfo.core && P.partOf.get(n.id) !== "Theorem");
    if (core) return P.partOf.get(core.id);
    return P.names.filter((k) => k !== "Theorem").sort((a, b) => P.members.get(b).length - P.members.get(a).length)[0] || P.names[0];
  }
  // the range of the numbers of a section, the one text of a box and of the heading of its group (A12: no counts)
  const rangeText = (lo, hi) => (lo == null ? "" : lo === hi ? "Step " + lo : "Steps " + lo + "–" + hi);
  function facts(model, P, k) {
    const ms = P.members.get(k) || [], ns = ms.map((n) => n.step).filter((v) => Number.isInteger(v));
    const lo = ns.length ? Math.min(...ns) : null, hi = ns.length ? Math.max(...ns) : null;
    return { nodes: ms.length, lo, hi, range: rangeText(lo, hi), core: ms.filter((n) => n.step && n.stepInfo && n.stepInfo.core).map((n) => n.step) };
  }
  function groups(model, P, open) {
    return P.names.map((k) => {
      const f = facts(model, P, k), ns = [...new Set((P.members.get(k) || []).map((n) => n.step).filter((v) => Number.isInteger(v)))].sort((x, y) => x - y);
      return { key: k, title: GT().sectionTitle(k), open: (open || []).includes(k), sub: f.range, keys: ns.map((n) => "n:" + n) };
    });
  }

  const API = { parts, crossing, firstPart, facts, groups };
  W.PROOF_GRAPH_SECTIONS = API;
  if (typeof module !== "undefined" && module.exports) module.exports = API;
})();
