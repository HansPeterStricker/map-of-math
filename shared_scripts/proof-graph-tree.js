// Small functions of the proof graph shared by the window of areas.html, the sections and the tests (window.PROOF_GRAPH_TREE).
// The window draws cards (proof-cards-layout.js, proof-cards-draw.js); the tree layout that stood here before is in the state
// stand/2026-12-02-vor-P0 (todo B886 P0).
//   graphOf(model)   the nodes of the model without the nodes of cases, the edges with cases contracted ([p, case] and
//                    [case, step] give [p, step]), unique and without loops: { nodes, byId, edges, prems, users, root }
//                    (proof-graph-sections.js)
//   labelOf(n)       the name of a node: the short name of the data with a capital first letter, whole (NAMING.md N6); proof
//                    nodes none
//   sectionTitle(t)  the title of a section on the page ("§5 First estimate", "App. A …")
//   squareOf(max)    { half, font, side }: the radius of the square of a step, the size of its digits for numbers up to max
//                    and the side drawn (PROOF_TREE.numberHtml)
// Classic script (window.PROOF_GRAPH_TREE), also module.exports; reads PROOF_TREE_RECON.displayName at call time when it is
// there.
(function () {
  "use strict";
  const W = typeof window !== "undefined" ? window : globalThis;
  const capFirst = (s) => String(s == null ? "" : s).replace(/^((?:<[^>]+>|\s)*)([a-z])/, (m, a, c) => a + c.toUpperCase());

  // ---- sizes and names ------------------------------------------------------------------------------------------------
  function squareOf(max) {
    const d = String(Math.max(1, max | 0)).length, font = d > 2 ? 6.8 : 7.6;
    const half = +Math.max(5.2, (d * 0.56 * font) / 2 + 1.8).toFixed(2);
    // side: the side of the square drawn (NODE_SHAPES draws a square of radius r with the half side 0.85 r)
    return { half, font, side: +(1.7 * half).toFixed(2) };
  }
  // the name of a node: the short name of the data (the name of the model), with a capital first letter, whole
  // (graphs/NAMING.md N6: never cut; todo B699.9)
  function labelOf(n) {
    if (!n || n.type === "proof") return "";
    const RC = W.PROOF_TREE_RECON;
    return String(RC && RC.displayName ? RC.displayName(String(n.name || ""), "") : capFirst(n.name || "")).replace(/\s+/g, " ").trim();
  }

  // ---- the graph ------------------------------------------------------------------------------------------------------
  // the nodes without cases, the edges with cases contracted, unique and without loops
  function graphOf(model) {
    const all = new Map(model.nodes.map((n) => [n.id, n])), isCase = (id) => !!all.get(id) && all.get(id).type === "case";
    const nodes = model.nodes.filter((n) => n.type !== "case"), byId = new Map(nodes.map((n) => [n.id, n]));
    const caseStep = new Map();
    model.edges.forEach(([a, b]) => { if (isCase(a)) caseStep.set(a, b); });
    const seen = new Set(), edges = [];
    model.edges.forEach(([a, b]) => {
      if (isCase(a)) return;
      const bb = caseStep.has(b) ? caseStep.get(b) : b, k = a + "|" + bb;
      if (a === bb || seen.has(k) || !byId.has(a) || !byId.has(bb)) return;
      seen.add(k);
      edges.push([a, bb]);
    });
    const prems = new Map(nodes.map((n) => [n.id, []])), users = new Map(nodes.map((n) => [n.id, []]));
    edges.forEach(([a, b]) => { prems.get(b).push(a); users.get(a).push(b); });
    return { nodes, byId, edges, prems, users, root: model.root };
  }
  // ---- the title of a section --------------------------------------------------------------------------------
  // the title of a section on the page (todo B699.4, decision 1; glossary "Abschnitt (eines geschriebenen Beweises)"): "§" before
  // the number of the text ("5 First estimate" as "§5 First estimate", "18.2 Dirichlet characters" as "§18.2 Dirichlet
  // characters", "2." as "§2"), "Appendix A" as "App. A", a title without a number and "Theorem" as they are; whole,
  // a long title wraps in its box (graphs/NAMING.md N6; todo B699.9). The one function for the boxes and the groups of the
  // column of the steps
  function sectionTitle(t) {
    return String(t).replace(/^Appendix ([A-Z])\.?/, "App. $1").replace(/^(\d+(?:\.\d+)*)\.?(?=\s|$)/, "§$1");
  }

  const API = { squareOf, labelOf, sectionTitle, graphOf };
  W.PROOF_GRAPH_TREE = API;
  if (typeof module !== "undefined" && module.exports) module.exports = API;
})();
