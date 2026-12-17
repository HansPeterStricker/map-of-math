// The bands of the subareas on the map and in focus (todo B1149: moved unchanged out of area-map-nodes.js, rule R6 of
// graphs/CLAUDE.md, at most about 800 lines a module): the bands of a selected subarea (drawSubBands), those of a kind switched
// on between all subareas (syncSubBands) and the count of the context menu (subBandPairs). The comments below are those of
// area-map-nodes.js.
//   window.AREA_SUB_BANDS = { create(deps) -> { drawSubBands(t), syncSubBands(), subBandPairs(sk, dir, kind) } }
//   deps: MN (the state of the nodes of the map: subBands, subPos, subKey, subSig, subScale, subCnt), Z, api (scale, bandList),
//   state, svg, subEdges() (model), areaBandsAllowed() (model), esc (util), analogy() (area-analogy.js, created later),
//   SUB_R (radius of the hexagon of a subarea in px)
// Loaded before area-map-nodes.js.
(function () {
  "use strict";
  window.AREA_SUB_BANDS = { create(deps) {
    const { MN, Z, api, state, svg, subEdges, areaBandsAllowed, esc, analogy, SUB_R } = (window.AREA_DEPS || ((d) => d))(deps, "area-sub-bands.js");
    const ana = () => analogy();
    // for the subarea selected or previewed (t, from area-select.js) a band from every subarea it builds on (edges of the kinds
    // chosen into its nodes; dir "in"), or to every subarea that uses it (dir "out"); one band per pair and kind, width by the
    // number of single edges, colour of the kind, arrow head at the using subarea (todo B198: the same drawer as the bands
    // between areas, bandList). In focus the layer lies above the regions of the subareas (as the bands of the areas, todo
    // B194), else under the hexagons. No bands of subareas while entities are shown (todo B184, rule 4). t null: the bands of
    // the kind switched on again.
    let subShown = null;
    // The end of a band at the hexagon of a subarea (todo B146; user, 19 November 2026, S178: "Show all edges für Subareas: die
    // Kanten enden nicht auf den Knoten"): the hexagon has a fixed size on the screen (radius SUB_R px times "Node size", CSS
    // scale --px · --tgs of .tg-form), so the end lies at that radius in units of the current scale; hex: true keeps the
    // factor of the points of the areas (pointRadius of area-zoom.js) away from it, which made the ends 15 px instead of 7 px
    // from the centre on the whole map. One rule for the bands of a selection and of a kind switched on (R3); with g the
    // hexagon is the end for area-edge-ends.js. subScale: the scale the bands were drawn for, drawn again when it changes.
    const subScale = () => Math.round(Math.log(api.scale() * (state.scale || 1)) * 50);
    const hexEnd = (P, withG) => ({ x: P.x, y: P.y, r: SUB_R * api.scale() * (state.scale || 1), angle: 0, hex: true, g: withG ? P.g : null });
    // The end of a band of a selected subarea while its hexagon is hidden (todo B1166: in focus without "Subareas" the hexagons
    // are not drawn, and area-edge-ends.js hid every band of a subarea selected there): the element of the end is read when
    // area-edge-ends.js decides, the hexagon if it shows, else the region of the subarea inside the area in focus
    // (path.zoom-klasse of area-class-regions.js), else the region of its area (.zoom-region of area-focus.js). The place of
    // the end stays the place of the hexagon.
    const standIn = (sk) => {
      const [f, ci] = String(sk).split("|");
      if (f === Z.folder) { const p = svg.querySelector(`g.zoom-ebene path.zoom-klasse[data-ci="${ci}"]`); if (p) return p; }
      return svg.querySelector(`.zoom-region[data-folder="${f}"]`);
    };
    const selEnd = (P, sk) => {
      const e = hexEnd(P, true), EE = window.AREA_EDGE_ENDS;
      return Object.defineProperty(e, "g", { enumerable: true, get: () => (!Z.folder || !EE || EE.shown(P.g) ? P.g : standIn(sk) || P.g) });
    };
    // the layer of the bands of a selected subarea: in focus above the regions of the subareas, on the map above the bands of
    // the areas (the hexagons may be hidden, button Subareas); the bands of a kind switched on stay under the hexagons
    function placeSubBands() {
      if (!MN.subBands) return;
      if (subShown) {
        const sec = Z.folder ? svg.querySelector(":scope > g.zoom-ebene > g.zoom-sektoren") : svg.querySelector(":scope > g.kanten");
        if (sec) { if (MN.subBands.previousElementSibling !== sec) sec.after(MN.subBands); return; }
      }
      const home = svg.querySelector("g.karte-teilgebiete");
      if (home && MN.subBands.parentNode !== home) home.insertBefore(MN.subBands, home.firstChild);
    }
    // the kinds without a direction (KINDS of area-graph-build.js, field undirected)
    const UNDIRECTED = new Set(((window.AREA_GRAPH_BUILD && window.AREA_GRAPH_BUILD.KINDS) || []).filter((k) => k.undirected).map((k) => k.key));
    // the tooltip of a band between two subareas; the dictionaries are named by their book, not here (todo B486, P12)
    function subBandTip(sa, sb, k) {
      const A = MN.subPos.get(sa), B = MN.subPos.get(sb);
      const join = UNDIRECTED.has(k) ? " and " : " → ";
      const kind = window.AREA_GRAPH_BUILD.KINDS.find((entry) => entry.key === k);
      const meaning = (kind && kind.tip) || "";
      return `<b>${esc(A.name)}${join}${esc(B.name)}</b><div class="tip-grau">${esc(A.area)}${join}${esc(B.area)}</div>` +
        (meaning ? `<div class="tip-satz">${esc(meaning)}</div>` : "");
    }
    // no band of the kind analogy between two subareas joined by the wave of a dictionary (todo B486, P12: one connection, one
    // object)
    const dictBand = (sa, sb, k) => k === "analogy" && !!ana() && ana().joins(sa, sb);
    // the bands of the subarea sk in the direction dir of one kind: pair "<from>><to>" → number of single edges; one rule for
    // drawing (drawSubBands) and counting (the context menu, todo B487, P3)
    function subBandPairs(sk, dir, kind) {
      const cnt = new Map();
      subEdges().forEach(([a, b, k]) => {
        if (k !== kind) return;
        let sa = MN.subKey.get(a), sb = MN.subKey.get(b);
        // an undirected kind (the analogies, todo B377.7) counts at either end, its partner first
        if (UNDIRECTED.has(k) && (dir === "in" ? sa === sk : sb === sk)) [sa, sb] = [sb, sa];
        if (!sa || !sb || sa === sb || (dir === "in" ? sb !== sk : sa !== sk) || dictBand(sa, sb, k)) return;
        const kk = sa + ">" + sb;
        cnt.set(kk, (cnt.get(kk) || 0) + 1);
      });
      return cnt;
    }
    function drawSubBands(t) {
      subShown = t && t.kind === "subarea" && areaBandsAllowed() ? t : null;
      svg.querySelectorAll(".tg-knoten.gewaehlt, .tg-knoten.partner").forEach((x) => x.classList.remove("gewaehlt", "partner"));
      if (!subShown) { MN.subSig = null; if (MN.subBands) while (MN.subBands.firstChild) MN.subBands.removeChild(MN.subBands.firstChild); placeSubBands(); syncSubBands(); return; }
      if (!MN.subBands || !api.bandList) return;
      placeSubBands();
      const S = { sk: subShown.key, dir: subShown.dir === "out" ? "out" : "in" };
      MN.subSig = "sel"; MN.subScale = subScale();
      // the kind of the via of the selection (the context menu, todo B487, P1), else the kind chosen
      const k = window.AREA_SELECTION.viaOf(subShown, [...state.kinds][0]);
      const cnt = subBandPairs(S.sk, S.dir, k);
      const list = [], partners = new Set();
      cnt.forEach((n, kk) => {
        const [sa, sb] = kk.split(">"), A = MN.subPos.get(sa), B = MN.subPos.get(sb);
        if (!A || !B) return;
        partners.add(S.dir === "in" ? sa : sb);
        // the hexagons as the ends (todo B189, 21 November 2026): area-edge-ends.js hides a band without an element at an end,
        // so the bands of a selected subarea never showed; they show while the hexagons show (basic rule 1 of todo B228)
        list.push({ from: selEnd(A, sa), to: selEnd(B, sb), n, kind: k, tip: subBandTip(sa, sb, k) });
      });
      api.bandList(MN.subBands, list, true);
      const me = MN.subPos.get(S.sk);
      if (me) me.g.classList.add("gewaehlt");
      partners.forEach((p) => { const P = MN.subPos.get(p); if (P) P.g.classList.add("partner"); });
    }
    // a kind switched on with the subarea nodes on the map and no other nodes (user, 10 November 2026: "Show all edges sollen
    // zwischen Area oder subarea angezeigt werden, wenn es keine anderen Knoten gibt"): the bands between all subareas, one per
    // pair and kind with at least "Only bands with ≥ n uses"; drawn again only when kinds, threshold or buttons change
    function syncSubBands() {
      if (!MN.subBands || !api.bandList) return;
      // entities switched on after a subarea was selected: its bands go (todo B184, rule 4)
      if (subShown && !areaBandsAllowed()) { subShown = null; MN.subSig = null; svg.querySelectorAll(".tg-knoten.gewaehlt, .tg-knoten.partner").forEach((x) => x.classList.remove("gewaehlt", "partner")); }
      // a selected subarea: its bands again when the scale changed (todo B146)
      if (subShown) { if (MN.subScale !== subScale()) drawSubBands(subShown); return; }
      const on = state.show.has("edges") && window.AREA_SHOW_RULES.subareasChosen(state) && !Z.folder && areaBandsAllowed();
      const sig = on ? [...state.kinds][0] + "|" + state.min.areas : "";
      // counted again only when kinds, threshold or buttons change; drawn again also when the scale changes (todo B146)
      if (MN.subSig === sig && (!on || MN.subScale === subScale())) return;
      if (MN.subSig !== sig || !MN.subCnt) {
        MN.subSig = sig;
        MN.subCnt = new Map();
        if (on) subEdges().forEach(([a, b, k]) => {
          // the first kind switched on, as the bands between areas (todo B1392)
          if (k !== [...state.kinds][0]) return;
          let sa = MN.subKey.get(a), sb = MN.subKey.get(b);
          if (!sa || !sb || sa === sb || dictBand(sa, sb, k)) return;
          // an undirected kind: one band per pair of subareas
          if (UNDIRECTED.has(k) && sb < sa) [sa, sb] = [sb, sa];
          const kk = sa + ">" + sb + ">" + k;
          MN.subCnt.set(kk, (MN.subCnt.get(kk) || 0) + 1);
        });
      }
      MN.subScale = subScale();
      while (MN.subBands.firstChild) MN.subBands.removeChild(MN.subBands.firstChild);
      if (!on) return;
      const list = [];
      MN.subCnt.forEach((n, kk) => {
        if (n < (state.min.areas || 1)) return;
        const [sa, sb, k] = kk.split(">"), A = MN.subPos.get(sa), B = MN.subPos.get(sb);
        // the hexagons as the ends of the band (g; area-edge-ends.js hid every band of the subareas without them, todo B494)
        if (A && B) list.push({ from: hexEnd(A, true), to: hexEnd(B, true), n, kind: k, tip: subBandTip(sa, sb, k) });
      });
      // the same bands as those between areas with a kind switched on: not strong, no arrow heads (todo B198)
      api.bandList(MN.subBands, list, false);
    }
    return { drawSubBands, syncSubBands, subBandPairs };
  } };
})();
