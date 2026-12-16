// The data of the page areas.html behind one interface (todo B295, point 12; reports/B295 2026-11-14 Code-Review durch
// Fable/bericht-fable.md, section 6): the register of the areas, the data of their folders (the global objects the data
// files set, window.<PREFIX>_CONCEPTS, _THEOREMS, _METHODS) and what follows from them alone: the entity of a key and the
// edges between entities. No DOM and no state of the page; everything is built at the first call and kept (the data do not
// change while the page runs). The modules of the page read the data through it; tests/check-data-access.js reports a
// direct access to the global objects elsewhere.
//   Keys: "c|<prefix>:<id>" a concept, "t|<prefix>:<id>" a theorem, "m|<prefix>:<id>" a method, "y|<prefix>:<id>" a theory
//   or program: the letter of the type of the entity (TYPES), then the prefix of its home folder and its id.
//   Interface (window.AREA_DATA.get() in the page, AREA_DATA.create(W) for a window W; in Node through module.exports):
//     areas()                  the entries of the register (GRAPH_AREAS of areas.js)
//     areaOfFolder(folder), areaOfPrefix(prefix)   the entry of an area, undefined without one
//     data(a, field)           the data object of the area a: field "concepts", "theorems", "methods", "theories" or
//                              "relations" (data/relations.js, todo B377.7) or "proofVariants" (data/proof-variants.js,
//                              todo B540.7); undefined if not loaded
//     conceptById(a, id)       a concept of the area a by its id, undefined without one
//     keyOf(t, prefix, id)     the key of a theorem (t true) or concept; an id with a prefix keeps it
//     lookup(key)              { e, a, t, pre } of a concept or theorem, null without one
//     lookupAny(key)           the same, and { e, a, pre, t: false, m, type, placed: true } of a method (m true) or theory
//     TYPES                    the table of the types of entities (below)
//     typeOfKey(key)           "concept", "theorem", "method" or "theory", null for another key
//     isMethodKey(key), isPlacedKey(key)   a method; a method or theory (an entity without a place of its own in the layout)
//     placedKey(type, prefix, id)          the key of a method or theory; an id with a prefix keeps it
//     placedIndex()            every method and theory by its key (the methods first)
//     entityIndex()            { edges: [[used, user, kind]], into, outOf }: "def" (uses, isA of a concept), "stmt" (concepts of
//                              the statement of a theorem), "proof" (the immediate premises of the standard proof, proofUses with
//                              immediate; todo B678.3), "conditional" (the premises that make some proof of a statement
//                              conditional, FORMAL_AI.conditionalOf; todo B936)
//     conditionalOfProof(tkey, j)  the keys "t|…" of the conjectures and claimed theorems that make proof j of tkey conditional,
//                              in the order of the premises (todo B610.7, B610.11)
//     conditionalKeys(tkey, t)  the same over all proofs of t, each key once (the edges of the kind "conditional", the grey
//                              line "Assumes:" of the tooltip; todo B936, B610.7)
//     proofUses(tkey, i)       { keys, rec } of proof i of the theorem tkey, the keys as "t|…": the premises of
//                              the proof, every node of the data its proof graph uses (PROOF_USES of proof-uses.js, the one
//                              rule; todo B678); without proof-uses.js the field premises; null without the proof.
//                              immediate: only the immediate premises (PROOF_USES.immediate; todo B678.3)
//     proofUsedBy(tkey, i)     { keys, concepts, methods, rec } the list "► Used by the proof" of proof i on the card (todo B680.1): keys
//                              the premises (proofUses), methods the methods with a node ("m|…") of the reconstruction the card
//                              shows (B, else BP, else A); null without the proof
//     proofGraphA(tkey, i, pending)  the proof graph after A of proof i as the proof window unfolds it at first, Map statement ->
//                              statements using it, or null when the card does not show A for the proof (todo B1227)
//     proofOnMap(tkey, i, o)   { root, nodes, partners } the proof graph on the map ("On the map", todo B680.1; user, 25 November
//                              2026: "Es sollen alle Knoten ‚Used by the proof‘ angezeigt werden … durch natürliche Kanten
//                              verbunden"): nodes the keys of proofUsedBy (statements, then methods); partners [key, kind,
//                              users] per node, kind "proof" or "method", users the nodes among the theorem and nodes it is joined
//                              to by the edges the map draws: a premise to a statement whose standard proof uses it immediately
//                              (entityIndex, kind "proof"), a method to a statement one of whose proofs names it (methodIndex),
//                              and to the theorem along proof i itself (its immediate premises and the methods of proofUsedBy);
//                              a node joined to none of them goes to the theorem, since it is a premise of proof i (graphs/
//                              CLAUDE.md, „Prämissen = alle im Beweisgraphen verwendeten Knoten“); null without the proof
//     usersOf(key, std)        the statements using a statement in some proof (all proofs, the full lists; std: only those
//                              whose standard proof uses it immediately, the reverse of the edges "proof" of entityIndex)
//     methodIndex()            { byKey, usedIn, ofStatement, keyOf }: the methods and the statements whose proofs name them
//     proofsUsing(key)         the proofs that name a method or build a concept: [{ theorem, i }]
//     theoryIndex()            { edges: [[x, theory, "theory"]], into, outOf, partners(key), axiomOf, axiomOfObject }: the
//                              edges at theories (below) and the axioms of the theories
//     axiomTheories(x)         the theories (keys "y|…") whose field axioms names the statement x, a key "t|…" or the data
//                              object of the statement; [] without one (todo B333: an axiom is a role in a theory, no kind)
//     theoryArrow(x, y)        "out" | "in" | undefined: the arrow between two theories (partOf to the whole, uses to the user)
//     relationIndex()          { list, of(key) }: the relations and analogies of data/relations.js and wellDefinedBy (below)
//     conjectureState(key)     "refuted" | "partly" | "open" for a conjecture, else null (from the relations, decision T8)
//     analogyIndex()           { byKey, ofNode, ofSub, ofTheory, pairKey }: the analogies with a dictionary (below)
//     analogyPair(pkey)        a single analogy pair by its key "<a>~<b>" (below)
//     analogyShown(a, b)       true when the page shows the analogy pair between the keys a and b as an edge: both ends theories
//                              or programs ("y|…"; todo B566); the other single pairs stand only in the infocards of their nodes
//     analogyEdges()           [[a, b, "analogy"]] every analogy pair shown (analogyShown) once
//     subEdges()               the edges of entityIndex, method → statement, those of theoryIndex and the analogies, for the
//                              bands between subareas
//     reconstructionsOf(tkey, i)  the reconstructions of proof i of the theorem tkey for the card and the proof graph:
//                              PROOF_VARIANTS.cardItems (A, B, C, A′; todo B540.7); [] without the theorem or proof
//     variantEntryOf(tkey, i)  the entry { A?, B?, C? } of proof i of the theorem tkey in data/proof-variants.js, or undefined
//     proofStatus(tkey, i, rec, cite)  the status box of reconstruction rec ("A", "B", "BP", "Bp", "Ap") of proof i: PROOF_GRAPH_STATUS.statusOf
//                              with the proof, the entry of PROOF_CHECKS (proof-checks.js) and the text read in short form
//                              cite; null for C or without the reconstruction; kept per proof and reconstruction when cite
//                              is "" (todo B647.4)
//     coProvedIn(tkey, i)      { theorem, proof } of the proof in whose text proof i was proved along the way: the run of the
//                              origin of the reconstruction shown (B or BP) reconstructs another proof; null otherwise (todo B682)
//     hasReconstruction(tkey, way)  whether a proof of the theorem tkey has the reconstruction way ("B", "C"; todo B617)
//     firstUse()               { byKey, byEntity }: the middle of the year of the earliest use of every concept used
//                              (AREA_TIMELINE_RULES.firstUse, todo B524), computed once
//   Static (window.AREA_DATA, todo B371.7): factsOf(entity, type) the facts that decide the kind drawn ({ claimed, conditional }, { state },
//     { tentative }); drawKindOf(entity, kind, until) that kind, at the year until of the timeline (todo B470) (NODE_SHAPES.drawKind); drawKindsUsed() the derived kinds occurring
//     in the data. They read FORMAL_AI (formal-ai.js) and NODE_SHAPES, loaded before.
// The counting of the graph of the areas (area-graph-build.js) reads the data itself, by other rules (alternative definitions,
// every proof); one source for both is open (report, finding K3).
// Loaded before area-geometry.js and area-model.js.
(function () {
  "use strict";
  // The one table of the types of entities (todo B295, E4): per type
  //   letter   the first letter of its keys
  //   field    the field of the register naming its data object, and the list in that object (data/<field>.js of a folder)
  //   placed   it has no place of its own in the layout of an area: the page puts it on a cell of its home subarea
  //            (area-map-nodes.js, placedEntries)
  //   group    for a placed type the button of the toolbar that shows it (the key of state.show); concepts and theorems are
  //            shown by the group of their kind (NODE_SHAPES.KINDS)
  //   kind     the kind of node of every entity of the type; without it the field kind of the entity (theory, program)
  const TYPES = {
    concept: { letter: "c", field: "concepts" },
    theorem: { letter: "t", field: "theorems" },
    method: { letter: "m", field: "methods", placed: true, group: "methods", kind: "method" },
    theory: { letter: "y", field: "theories", placed: true, group: "theories" },
  };
  const TYPE_OF_LETTER = Object.fromEntries(Object.keys(TYPES).map((t) => [TYPES[t].letter, t]));
  const typeOfKey = (k) => (/^[a-z]\|/.test(k || "") && TYPE_OF_LETTER[k[0]]) || null;
  const isPlacedKey = (k) => { const t = typeOfKey(k); return !!t && !!TYPES[t].placed; };
  // An id with the prefix of its home folder ("ent:prime-number"), the one rule of the page (todo B341, finding R10 of the
  // review B295: until then some places asked for a colon anywhere, others for lower-case letters before the first colon; the
  // ids and references of the data give the same answer to both, tests/test-area-data.js)
  const hasPrefix = (id) => /^[a-z]+:/.test(String(id));
  const placedKey = (type, pre, id) => TYPES[type].letter + "|" + (hasPrefix(id) ? id : pre + ":" + id);
  function create(W) {
    const areas = () => W.GRAPH_AREAS || [];
    const data = (a, field) => (a && a[field] ? W[a[field]] : undefined);
    // the areas by folder and by prefix (the first entry of a name holds)
    let BY = null;
    const by = () => {
      if (!BY) { BY = { folder: new Map(), prefix: new Map() }; areas().forEach((a) => { if (!BY.folder.has(a.folder)) BY.folder.set(a.folder, a); if (!BY.prefix.has(a.prefix)) BY.prefix.set(a.prefix, a); }); }
      return BY;
    };
    const areaOfFolder = (folder) => by().folder.get(folder);
    const areaOfPrefix = (prefix) => by().prefix.get(prefix);
    const conceptMaps = new Map();
    function conceptById(a, id) {
      if (!conceptMaps.has(a.folder)) { const d = data(a, "concepts"); conceptMaps.set(a.folder, new Map(((d && d.concepts) || []).map((c) => [c.id, c]))); }
      return conceptMaps.get(a.folder).get(id);
    }
    const keyOf = (t, pre, id) => (t ? "t|" : "c|") + (hasPrefix(id) ? id : pre + ":" + id);
    // every concept and theorem by its key (the first of two entries with one id holds, as a search through the list did)
    let ENTITIES = null;
    function lookup(key) {
      if (!ENTITIES) {
        ENTITIES = new Map();
        areas().forEach((a) => {
          if (areaOfPrefix(a.prefix) !== a || !/^[a-z]+$/.test(a.prefix)) return;
          Object.values(TYPES).filter((T) => !T.placed).map((T) => [T.letter, T.field]).forEach(([c, field]) => { const D = data(a, field); ((D && D[field]) || []).forEach((e) => { const k = c + "|" + a.prefix + ":" + e.id; if (!ENTITIES.has(k)) ENTITIES.set(k, { e, a, t: c === "t", pre: a.prefix }); }); });
        });
      }
      return ENTITIES.get(key || "") || null;
    }
    // the key of a concept or theorem of the data (todo B1221: the drawn kind of an entity in the group Proofs needs its key)
    let KEY_OF = null;
    function keyOfEntity(e) {
      if (!KEY_OF) { lookup(""); KEY_OF = new WeakMap(); ENTITIES.forEach((v, k) => { if (!KEY_OF.has(v.e)) KEY_OF.set(v.e, k); }); }
      return (e && typeof e === "object" && KEY_OF.get(e)) || null;
    }
    // the premises of proof i of the theorem tkey (todo B678): PROOF_USES, the one rule, with keys "t|…"
    let USES = null;
    function proofUses(tkey, i, immediate) {
      const L = lookup(tkey);
      if (!L || !L.t) return null;
      if (W.PROOF_USES) {
        if (!USES) USES = W.PROOF_USES.get(W);
        const o = USES[immediate ? "immediate" : "of"](L.pre + ":" + L.e.id, i), T = (k) => "t|" + k;
        return o ? { keys: o.keys.map(T), rec: o.rec } : null;
      }
      const p = (L.e.proofs || [])[i];
      return p ? { keys: [...new Set((p.premises || []).map((id) => keyOf(true, L.pre, id)))].filter((k) => k !== tkey), rec: "Ap" } : null;
    }
    // the list "► Used by the proof" of the card (todo B680.1): one rule for the card and the proof graph on the map (R3)
    function proofUsedBy(tkey, i) {
      const u = proofUses(tkey, i);
      if (!u) return null;
      const items = reconstructionsOf(tkey, i), it = items.find((x) => x.key === "B") || items.find((x) => x.key === "BP") || items.find((x) => x.key === "A");
      // methods and auxiliary objects (constructions) with a node, of the whole proof and of every step (user, 26 November 2026:
      // "Die Infokarte führt Methoden und Begriffe bei diesen Graphen nicht unter ‚Used by the proof': das soll nicht sein")
      // the lists of all steps only through PROOF_STEP_DATA (todo B886, P3)
      const v = (it && it.variant) || {}, PSD = W.PROOF_STEP_DATA || (typeof require === "function" ? require("./proof-step-data.js") : null);
      const nodesOf = (xs, letter) => [...new Set(xs.filter((x) => x && typeof x.node === "string" && x.node).map((x) => letter + "|" + x.node))];
      const methods = nodesOf(PSD.allMethods(v), "m"), concepts = nodesOf(PSD.allConstructions(v), "c").filter((k) => !u.keys.includes(k));
      return { keys: u.keys.slice(), concepts, methods, rec: u.rec };
    }
    // The proof graph after A of proof i of tkey as the window of the proof graph unfolds it at first (todo B1227; user,
    // 14 December 2026: "Proof graph on the map für rote Graphen auch rekursiv"): PROOF_TREE_RECON.build with the reconstruction
    // A, the premises with a node of the data unfolded with their reconstruction A, at most A_DEPTH levels and about A_CAP nodes
    // (graphs/CLAUDE.md, „Prämissen“, B678.2). Only when the card shows A for this proof (no B, no BP). Map: card key of a
    // statement -> the card keys of the statements whose proof in the graph uses it; null otherwise. pending (a Set, optional)
    // gets the areas whose reconstructions are not loaded yet (area-proof-load.js); the graph is then not complete.
    function proofGraphA(tkey, i, pending) {
      const R = W.PROOF_TREE_RECON, L = lookup(tkey);
      if (!R || !L || !L.t) return null;
      const items = reconstructionsOf(tkey, i);
      if (!items.some((x) => x.key === "A") || items.some((x) => x.key === "B" || x.key === "BP")) return null;
      const toCard = (id) => { const j = String(id).indexOf(":"), A = j > 0 ? areaOfFolder(id.slice(0, j)) : null; const k = A ? "t|" + A.prefix + ":" + id.slice(j + 1) : null; return k && lookup(k) ? k : null; };
      const recsOf = (k, pi) => { const ck = toCard(k); if (!ck) return []; const pa = pendingProofArea(ck, pi); if (pa && pending) pending.add(pa); return reconstructionsOf(ck, pi); };
      let m = null;
      try { m = R.build(L.a.folder + ":" + L.e.id, i, "A", {}, { recsOf }); } catch (e) { m = null; }
      if (!m || !m.nodes) return null;
      const byId = new Map(m.nodes.map((n) => [n.id, n])), proved = new Map(), out = new Map();
      m.edges.forEach(([a, b]) => { const A = byId.get(a), B = byId.get(b); if (A && A.type === "proof" && B && B.type === "theorem") proved.set(a, b); });
      m.edges.forEach(([a, b]) => {
        const A = byId.get(a), t = proved.get(b);
        if (!A || A.type !== "theorem" || A.external || A.intermediate || !t) return;
        const x = toCard(a), y = toCard(t);
        if (!x || !y || x === y || x === tkey) return;
        if (!out.has(x)) out.set(x, []);
        if (!out.get(x).includes(y)) out.get(x).push(y);
      });
      return out;
    }
    // the proof graph on the map (todo B680.1): see the head of the file; for a proof the card shows after A, its statements and
    // lines are those of the proof graph after A (proofGraphA, todo B1227), the methods and concepts of the card join the theorem
    function proofOnMap(tkey, i, o) {
      const U = proofUsedBy(tkey, i);
      if (!U) return null;
      const GA = proofGraphA(tkey, i, o && o.pending);
      const nodes = [...new Set((GA ? [...GA.keys()] : U.keys).concat(U.concepts || [], U.methods))].filter((k) => k !== tkey), on = new Set(nodes.concat([tkey]));
      const users = new Map(nodes.map((k) => [k, []])), join = (x, y) => { if (x !== y && users.has(x) && !users.get(x).includes(y)) users.get(x).push(y); };
      if (GA) GA.forEach((ys, x) => ys.forEach((y) => join(x, y)));
      (GA ? [] : (proofUses(tkey, i, true) || {}).keys || []).concat(U.concepts || [], U.methods).forEach((x) => join(x, tkey));
      const E = entityIndex(), M = methodIndex();
      nodes.filter((y) => /^t\|/.test(y)).forEach((y) => {
        if (!GA) (E.into.get(y) || []).filter((e) => e[2] === "proof" && on.has(e[0])).forEach((e) => join(e[0], y));
        (M.ofStatement.get(y) || []).filter((x) => on.has(x)).forEach((x) => join(x, y));
      });
      return { root: tkey, nodes, partners: nodes.map((k) => [k, /^m\|/.test(k) ? "method" : "proof", users.get(k).length ? users.get(k) : [tkey]]) };
    }
    // All edges between concepts and theorems from the data of all folders: [used, user, kind] with keys "t|<prefix>:<id>"
    // and "c|<prefix>:<id>"; "def" a concept in the definition (uses, isA) of a concept, "stmt" a concept in the statement of
    // a theorem, "proof" an immediate premise of the standard proof (proofUses, todo B678, B678.3), "conditional" a premise
    // that makes some proof of the statement conditional (conditionalKeys; todo B936).
    // The premises that make proof j of the statement tkey conditional, as keys "t|…" in the order of the premises, without
    // tkey itself: the rule only in FORMAL_AI.conditionalOf, the proof with the full premises of proofUses, as
    // area-graph-build.js counts the kind "conditional" between areas (todo B610.4). The one source of the conjectures a proof
    // assumes, for the edges (conditionalKeys) and the line "Assumes:" of the card and the tooltip (todo B610.7). Without
    // FORMAL_AI (a sketch) or without the proof none.
    function conditionalOfProof(tkey, j) {
      const FA = W.FORMAL_AI, L = lookup(tkey), b = L && L.t && L.e.proofs ? L.e.proofs[j] : null;
      if (!FA || !FA.conditionalOf || !b) return [];
      const ofRef = (r) => { const M = lookup("t|" + r); return M && M.t ? M.e : null; };
      const keys = ((proofUses(tkey, j) || {}).keys || []).map((k) => k.slice(2));
      return FA.conditionalOf(L.e, Object.assign({}, b, { premises: keys }), ofRef).map((r) => "t|" + r).filter((k) => k !== tkey);
    }
    // The premises that make some proof of the statement t (key tkey) conditional, over all its proofs (todo B936: the map had
    // no edges of this kind, so switching the kind on drew none and "Hide orphans" hid every node).
    function conditionalKeys(tkey, t) {
      const out = new Set();
      (t.proofs || []).forEach((b, i) => conditionalOfProof(tkey, i).forEach((k) => out.add(k)));
      return [...out];
    }
    let ENT = null;
    function entityIndex() {
      if (ENT) return ENT;
      const edges = [], into = new Map(), outOf = new Map();
      const key = (t, pre, id) => (hasPrefix(id) ? t + "|" + id : t + "|" + pre + ":" + id);
      areas().forEach((a) => {
        const CD = data(a, "concepts"), TD = data(a, "theorems");
        ((CD && CD.concepts) || []).forEach((c) => { const to = key("c", a.prefix, c.id); [...new Set([].concat(c.uses || [], c.isA || []))].forEach((u) => edges.push([key("c", a.prefix, u), to, "def"])); });
        ((TD && TD.theorems) || []).forEach((t) => {
          const to = key("t", a.prefix, t.id), pr = t.proofs && t.proofs[0] ? proofUses(to, 0, true) : null;
          ((pr && pr.keys) || []).forEach((u) => edges.push([u, to, "proof"]));
          (t.concepts || []).forEach((u) => edges.push([key("c", a.prefix, u), to, "stmt"]));
          conditionalKeys(to, t).forEach((u) => edges.push([u, to, "conditional"]));
        });
      });
      edges.forEach((e) => { if (!into.has(e[1])) into.set(e[1], []); into.get(e[1]).push(e); if (!outOf.has(e[0])) outOf.set(e[0], []); outOf.get(e[0]).push(e); });
      ENT = { edges, into, outOf };
      return ENT;
    }
    var USERS = null;
    // the statements using a statement in some proof (all proofs, not only the standard proof, the full lists; std: only those
    // whose standard proof uses it immediately, decision B681.2, todo B678.3), from proofUses (todo B678)
    function usersOf(key, std) {
      if (!USERS) {
        USERS = { all: new Map(), std: new Map() };
        const put = (M, k, to) => { if (!M.has(k)) M.set(k, []); if (!M.get(k).includes(to)) M.get(k).push(to); };
        areas().forEach((a) => {
          const TD = data(a, "theorems");
          ((TD && TD.theorems) || []).forEach((t) => {
            const to = keyOf(true, a.prefix, t.id);
            (t.proofs || []).forEach((P, i) => ((proofUses(to, i) || {}).keys || []).forEach((k) => put(USERS.all, k, to)));
            if ((t.proofs || []).length) ((proofUses(to, 0, true) || {}).keys || []).forEach((k) => put(USERS.std, k, to));
          });
        });
      }
      return ((std ? USERS.std : USERS.all).get(key) || []).slice();
    }
    // Methods with arrows (user, 10 November 2026: "Methoden anzeigen + Pfeile zwischen Methoden und Statements"): a method
    // (key "m|<prefix>:<id>", data/methods.js of its home folder) → a statement, if some proof of the statement names the
    // method in its field methods. byKey: the methods; usedIn: method → statements; ofStatement: statement → methods.
    let METH = null;
    function methodIndex() {
      if (METH) return METH;
      const byKey = new Map(), usedIn = new Map(), ofStatement = new Map();
      const mk = (pre, id) => placedKey("method", pre, id);
      areas().forEach((a) => {
        const MD = data(a, "methods");
        ((MD && MD.methods) || []).forEach((m) => byKey.set(mk(a.prefix, m.id), { e: m, a, pre: a.prefix, t: false, m: true, type: "method", placed: true }));
      });
      areas().forEach((a) => {
        const TD = data(a, "theorems");
        ((TD && TD.theorems) || []).forEach((t) => {
          const to = keyOf(true, a.prefix, t.id);
          new Set((t.proofs || []).flatMap((P) => (P.methods || []).map((id) => mk(a.prefix, id)))).forEach((k) => {
            if (!byKey.has(k)) return;
            if (!usedIn.has(k)) usedIn.set(k, []);
            usedIn.get(k).push(to);
            if (!ofStatement.has(to)) ofStatement.set(to, []);
            ofStatement.get(to).push(k);
          });
        });
      });
      METH = { byKey, usedIn, ofStatement, keyOf: mk };
      return METH;
    }
    const isMethodKey = (k) => /^m\|/.test(k || "");
    // every entity of a placed type by its key: the methods (the entries of methodIndex), then the theories and programs
    let PLACED = null;
    function placedIndex() {
      if (PLACED) return PLACED;
      PLACED = new Map(methodIndex().byKey);
      Object.keys(TYPES).filter((t) => TYPES[t].placed && t !== "method").forEach((type) => areas().forEach((a) => {
        const D = data(a, TYPES[type].field);
        ((D && D[TYPES[type].field]) || []).forEach((e) => { const k = placedKey(type, a.prefix, e.id); if (!PLACED.has(k)) PLACED.set(k, { e, a, pre: a.prefix, t: false, m: false, type, placed: true }); });
      }));
      return PLACED;
    }
    // The proofs that use a node (click rule, cells B4 and C4 of the matrix of the card): for a method the proofs that name it in
    // methods, for a concept the proofs that build it (constructions); [{ theorem: "t|<prefix>:<id>", i }], i the index of the
    // proof in the list proofs of the theorem
    var PUSE = null;
    function proofsUsing(key) {
      if (!PUSE) {
        PUSE = new Map();
        const add = (k, theorem, i) => { if (!PUSE.has(k)) PUSE.set(k, []); const L = PUSE.get(k); if (!L.some((x) => x.theorem === theorem && x.i === i)) L.push({ theorem, i }); };
        areas().forEach((a) => {
          const TD = data(a, "theorems");
          ((TD && TD.theorems) || []).forEach((t) => {
            const tk = keyOf(true, a.prefix, t.id);
            (t.proofs || []).forEach((P, i) => {
              (P.methods || []).forEach((id) => add(placedKey("method", a.prefix, id), tk, i));
              (P.constructions || []).forEach((id) => add(keyOf(false, a.prefix, id), tk, i));
            });
          });
        });
      }
      return PUSE.get(key) || [];
    }
    // The edges at theories and programs (todo B314, stage 2; user, 14 November 2026: "Die Kanten bündeln alle Beziehungen";
    // "Ein Kantenknopf x -- Theory genügt, kanten müssen keinen Pfeil tragen"): one kind "theory" without a direction shown,
    // x a concept, statement, method or theory. It bundles: x belongs to the theory (members, central), a theory is part of
    // another (partOf), a concept occurs in the definition of a formal system (concepts, isA of the theory), a proof of a
    // statement presupposes the theory or a statement, definition or method names it (fields theories), a theory builds on
    // another (uses). One edge per pair, [x, theory, "theory"] (between two theories the part or the used one first, B377.7); ends
    // without data are left out. into and outOf hold every edge at both of its ends under the other end's direction, so
    // partners(key) is the one reading for a neighbourhood.
    let THEO = null;
    function theoryIndex() {
      if (THEO) return THEO;
      const edges = [], into = new Map(), outOf = new Map(), seen = new Set(), P = placedIndex(), ARROW = new Set();
      const yk = (pre, id) => placedKey("theory", pre, id), mk = (pre, id) => placedKey("method", pre, id);
      const add = (x, y) => {
        const id = x < y ? x + "|" + y : y + "|" + x;
        if (x === y || seen.has(id) || !lookupAny(x) || !lookupAny(y)) return;
        seen.add(id);
        const e = [x, y, "theory"]; edges.push(e);
        if (!into.has(y)) into.set(y, []); into.get(y).push(e);
        if (!outOf.has(x)) outOf.set(x, []); outOf.get(x).push(e);
      };
      P.forEach((L, key) => {
        if (L.type !== "theory") return;
        const e = L.e, pre = L.pre, M = e.members || {};
        (M.concepts || []).concat(e.concepts || [], e.isA || []).forEach((id) => add(keyOf(false, pre, id), key));
        (M.theorems || []).concat(e.central || []).forEach((id) => add(keyOf(true, pre, id), key));
        (M.methods || []).forEach((id) => add(mk(pre, id), key));
        // between two theories the part first, then the whole; the used theory first, then the theory building on it (todo
        // B377.7, plan task 7): the order of the arrow (theoryArrow) and of the bands of the kind "theory"
        [].concat(e.partOf || []).forEach((id) => { add(key, yk(pre, id)); ARROW.add(key + ">" + yk(pre, id)); });
        (e.uses || []).forEach((id) => { add(yk(pre, id), key); ARROW.add(yk(pre, id) + ">" + key); });
      });
      areas().forEach((a) => {
        const CD = data(a, "concepts"), TD = data(a, "theorems"), MD = data(a, "methods");
        ((CD && CD.concepts) || []).forEach((c) => (c.theories || []).forEach((id) => add(keyOf(false, a.prefix, c.id), yk(a.prefix, id))));
        ((MD && MD.methods) || []).forEach((m) => (m.theories || []).forEach((id) => add(mk(a.prefix, m.id), yk(a.prefix, id))));
        ((TD && TD.theorems) || []).forEach((t) => (t.theories || []).concat((t.proofs || []).flatMap((p) => p.theories || [])).forEach((id) => add(keyOf(true, a.prefix, t.id), yk(a.prefix, id))));
      });
      const partners = (key) => (into.get(key) || []).map((e) => e[0]).concat((outOf.get(key) || []).map((e) => e[1]));
      // the axioms of the theories (todo B333, plan part 3, task 2): statement key -> theory keys, in the order of the folders
      // and of the theories; axiomOfObject the same lists by the data object of the statement (the objects of lookup)
      const axiomOf = new Map(), axiomOfObject = new WeakMap();
      P.forEach((L, key) => {
        if (L.type !== "theory" || L.e.kind !== "theory") return;
        (L.e.axioms || []).forEach((id) => {
          const tk = keyOf(true, L.pre, id), hit = lookup(tk);
          if (!axiomOf.has(tk)) axiomOf.set(tk, []);
          if (!axiomOf.get(tk).includes(key)) axiomOf.get(tk).push(key);
          if (hit) axiomOfObject.set(hit.e, axiomOf.get(tk));
        });
      });
      // the direction of the edge between two theories x and y (partOf, uses): "out" when the arrow head points from x to y,
      // "in" when it points from y at x, undefined between other nodes (todo B377.7, plan task 7)
      const arrow = (x, y) => (ARROW.has(x + ">" + y) ? "out" : ARROW.has(y + ">" + x) ? "in" : undefined);
      THEO = { edges, into, outOf, partners, arrow, axiomOf, axiomOfObject };
      return THEO;
    }
    const theoryArrow = (x, y) => theoryIndex().arrow(x, y);
    const lookupAny = (k) => (isPlacedKey(k) ? placedIndex().get(k) || null : lookup(k));
    function axiomTheories(x) {
      const T = theoryIndex(), L = typeof x === "string" ? T.axiomOf.get(x) : x && typeof x === "object" ? T.axiomOfObject.get(x) : null;
      return L ? L.slice() : [];
    }
    // The relations and analogies (todo B377.7; plan reports/B377 2026-11-16 Relationen umsetzen/plan.md, task 6; graphs/CLAUDE.md
    // 2.8): the entries of data/relations.js of every folder (field relations of the register; the pairs of the analogies between
    // subareas too, rel.analogy the key "<prefix>:<id>" of their analogy) and the entries "well-defined" from the fields
    // wellDefinedBy of the concepts (from the theorem to the concept, rel.role). An end "<prefix>:<id>" becomes the key of the
    // page: a statement "t|…", a concept "c|…" or a theory or program "y|…"; an entry with an end without data is left out.
    //   list     [{ kind, from, to, text, rel }]; undirected kinds (RELATION_KINDS, field directed) with from = a, to = b
    //   of(key)  the entries at a node: [{ kind, partner, side, text, rel }], side "from" (the node is from), "to" or null
    //            (undirected), in the order of the kinds in RELATION_KINDS, then of the data
    // Kinds unknown to RELATION_KINDS are left out (check-relations.js reports them).
    let REL = null;
    const KEY_LETTERS = ["t", "c", "y"];
    const endKey = (ref) => { if (!hasPrefix(ref)) return null; for (const l of KEY_LETTERS) { const k = l + "|" + ref; if (lookupAny(k)) return k; } return null; };
    function relationIndex() {
      if (REL) return REL;
      const RK = W.RELATION_KINDS || {}, order = Object.keys(RK);
      const list = [], at = new Map();
      const put = (kind, a, b, text, rel) => {
        const K = RK[kind], from = endKey(a), to = endKey(b);
        if (!K || !from || !to || from === to) return;
        const x = { kind, from, to, text: text || "", rel };
        list.push(x);
        [[from, to, K.directed ? "from" : null], [to, from, K.directed ? "to" : null]].forEach(([k, partner, side]) => { if (!at.has(k)) at.set(k, []); at.get(k).push({ kind, partner, side, text: x.text, rel }); });
      };
      areas().forEach((a) => {
        const R = data(a, "relations");
        if (!R) return;
        (R.relations || []).forEach((r) => (RK[r.kind] && RK[r.kind].directed ? put(r.kind, r.from, r.to, r.text, r) : put(r.kind, r.a, r.b, r.text, r)));
        // the pairs of a dictionary at an analogy between two theories (todo B486, P1), as those of an analogy between subareas
        (R.relations || []).forEach((r) => (r.kind === "analogy" && Array.isArray(r.pairs) ? r.pairs : []).forEach((p) => put("analogy", p.a, p.b, p.text, Object.assign({ analogy: a.prefix + ":" + r.id }, p))));
        (R.subareaAnalogies || []).forEach((A) => (A.pairs || []).forEach((p) => put("analogy", p.a, p.b, p.text, Object.assign({ analogy: a.prefix + ":" + A.id }, p))));
      });
      areas().forEach((a) => {
        const CD = data(a, "concepts");
        ((CD && CD.concepts) || []).forEach((c) => (Array.isArray(c.wellDefinedBy) ? c.wellDefinedBy : []).forEach((w) => {
          if (w && w.theorem) put("well-defined", hasPrefix(w.theorem) ? w.theorem : a.prefix + ":" + w.theorem, hasPrefix(c.id) ? c.id : a.prefix + ":" + c.id, "", { role: w.role });
        }));
      });
      at.forEach((L) => L.sort((x, y) => order.indexOf(x.kind) - order.indexOf(y.kind)));
      REL = { list, of: (key) => at.get(key) || [] };
      return REL;
    }
    // the state of a conjecture (decision T8): "refuted" when a refutation points at it, "partly" when a partial result does,
    // else "open"; null for a key that is no conjecture
    function conjectureState(key) {
      const L = lookup(key);
      if (!L || !L.t || L.e.kind !== "conjecture") return null;
      const into = relationIndex().of(key).filter((x) => x.side === "to");
      return into.some((x) => x.kind === "refutation") ? "refuted" : into.some((x) => x.kind === "partial-result") ? "partly" : "open";
    }
    // The analogies with a dictionary (todo B178, stage 2; todo B486, plan reports/B486 2026-11-17 Woerterbuecher/plan.md, P1,
    // P2; graphs/DATENMODELL.md 2.8): the analogies between subareas (subareaAnalogies) and the analogy pairs between two theories with
    // pairs (relations). byKey "<prefix>:<id>" → { key, folder, name, text, who, year, refs, between: "subareas" | "theories",
    // ends: [E0, E1], pairs: [{ a, b, text, who, year, refs, pkey }] }, E { type: "subarea", folder, cls } or { type: "theory",
    // key: "y|…" }, a and b of a pair keys of the page, pkey the key of the pair (pairKey); ofNode key → [analogy keys]; ofSub
    // "<folder>|<MSC class>" → [analogy keys]; ofTheory "y|…" → [analogy keys]; pairKey(a, b) the key of a single analogy pair
    // from its two ends of the data ("<prefix>:<id>"), sorted, joined by "~" (P2). Pairs with an end without data are left out.
    let ANA = null;
    const pairKey = (x, y) => [String(x), String(y)].sort().join("~");
    function analogyIndex() {
      if (ANA) return ANA;
      const byKey = new Map(), ofNode = new Map(), ofSub = new Map(), ofTheory = new Map(), push = (m, k, v) => { if (!m.has(k)) m.set(k, []); if (!m.get(k).includes(v)) m.get(k).push(v); };
      const add = (a, A, between, ends) => {
        const key = a.prefix + ":" + A.id;
        const pairs = (A.pairs || []).map((p) => ({ a: endKey(p.a), b: endKey(p.b), text: p.text || "", who: p.who, year: p.year, refs: p.refs, pkey: pairKey(p.a, p.b) })).filter((p) => p.a && p.b);
        byKey.set(key, { key, folder: a.folder, name: A.name, text: A.text, who: A.who, year: A.year, refs: A.refs, between, ends, pairs });
        pairs.forEach((p) => { push(ofNode, p.a, key); push(ofNode, p.b, key); });
        ends.forEach((E) => (E.type === "subarea" ? push(ofSub, E.folder + "|" + E.cls, key) : push(ofTheory, E.key, key)));
      };
      areas().forEach((a) => {
        const R = data(a, "relations");
        ((R && R.subareaAnalogies) || []).forEach((A) => {
          const ends = (A.subareas || []).map((s) => { const [pre, cls] = String(s).split("|"), h = areaOfPrefix(pre); return h ? { type: "subarea", folder: h.folder, cls } : null; }).filter(Boolean);
          add(a, A, "subareas", ends);
        });
        ((R && R.relations) || []).forEach((r) => {
          if (r.kind !== "analogy" || !Array.isArray(r.pairs) || !r.id) return;
          const ends = [r.a, r.b].map((x) => { const k = endKey(x); return k && k[0] === "y" ? { type: "theory", key: k } : null; }).filter(Boolean);
          if (ends.length === 2) add(a, r, "theories", ends);
        });
      });
      ANA = { byKey, ofNode, ofSub, ofTheory, pairKey };
      return ANA;
    }
    // a single analogy pair by its key (P2): { a, b, text, who, year, refs, dictionary } with a, b the keys of the page and
    // dictionary the key of its dictionary or null; null for an unknown key
    let APAIR = null;
    function analogyPair(pkey) {
      if (!APAIR) {
        APAIR = new Map();
        relationIndex().list.filter((x) => x.kind === "analogy").forEach((x) => {
          const r = x.rel || {}, k = pairKey(r.a, r.b);
          if (!APAIR.has(k)) APAIR.set(k, { a: x.from, b: x.to, text: x.text, who: r.who, year: r.year, refs: r.refs, dictionary: r.analogy || null });
        });
      }
      return APAIR.get(pkey) || null;
    }
    // The overview also shows pairs among concepts and statements (B726). Dictionaries between subareas have their own waves.
    const analogyShown = (a, b, entityPairs = false) => /^y\|/.test(a) && /^y\|/.test(b) ||
      entityPairs && /^[ct]\|/.test(a) && /^[ct]\|/.test(b);
    // Pair edges [a, b, "analogy"], once per pair. Top-level relations carrying a dictionary use its wave instead.
    const ANE = new Map();
    function analogyEdges(entityPairs = false) {
      if (!ANE.has(entityPairs)) {
        const seen = new Set();
        ANE.set(entityPairs, relationIndex().list.filter((x) => {
          if (x.kind !== "analogy" || Array.isArray(x.rel && x.rel.pairs) || !analogyShown(x.from, x.to, entityPairs)) return false;
          const key = pairKey(x.from, x.to);
          if (seen.has(key)) return false;
          seen.add(key);
          return true;
        }).map((x) => [x.from, x.to, "analogy"]));
      }
      return ANE.get(entityPairs);
    }
    // the edges counted between subareas: those of the entities and, for the kind "method" (todo B152), method → statement
    // from the fields methods of the proofs (the subarea of a method: methodClass, set in drawMapNodes); the analogies once per
    // pair shown (analogyShown; todo B377.7, B566, without a direction)
    // the earliest use of every concept for the timeline (todo B524): AREA_TIMELINE_RULES.firstUse over the data of all
    // folders, computed at the first call and kept; { byKey, byEntity } (Maps to the middle of the year of the first use)
    let FIRST = null;
    function firstUse() {
      if (FIRST) return FIRST;
      const root = typeof window !== "undefined" ? window : globalThis, TLR = root.AREA_TIMELINE_RULES;
      const list = (a, f) => { const d = data(a, f); return (d && d[f]) || []; };
      FIRST = TLR ? TLR.firstUse(areas().map((a) => ({ prefix: a.prefix, concepts: list(a, "concepts"), theorems: list(a, "theorems"), methods: list(a, "methods"), theories: list(a, "theories") })), (pre, id) => keyOf(false, pre, id))
        : { byKey: new Map(), byEntity: new Map() };
      return FIRST;
    }
    let SUBE = null;
    function subEdges() {
      if (SUBE) return SUBE;
      const M = methodIndex(), list = entityIndex().edges.slice();
      M.usedIn.forEach((ts, mk) => ts.forEach((t) => list.push([mk, t, "method"])));
      theoryIndex().edges.forEach((e) => list.push(e));
      analogyEdges().forEach((e) => list.push(e));
      SUBE = list;
      return SUBE;
    }
    // The reconstructions of the proofs (todo B540.7; plan reports/B540 2026-11-19 Rekonstruktionen auf der Infokarte/plan.md,
    // task 2): the rules stand only in PROOF_VARIANTS (proof-variants.js); here only the inputs, the entry of the proof in
    // data/proof-variants.js of its home folder (B′ and C′ play no part, todo B540.10). Kept per proof.
    const RECS = new Map();
    const idOfProof = (proof) => String((proof && proof.id) || "").replace(/^[a-z]+:/, "");
    function variantEntry(a, proof) {
      const V = data(a, "proofVariants") || (W.AREA_PROOF_INDEX || {})[a.proofVariants];
      return V && V.variants ? V.variants[idOfProof(proof)] : undefined;
    }
    function pendingProofArea(tkey, i) {
      const L = lookup(tkey);
      if (!L || !L.t || data(L.a, "proofVariants")) return null;
      const proofs = L.e.proofs || [];
      const candidates = i == null ? proofs : proofs.slice(i, i + 1);
      return candidates.some((p) => variantEntry(L.a, p)) ? L.a : null;
    }
    function reconstructionsOf(tkey, i) {
      const memo = tkey + "#" + i;
      if (RECS.has(memo)) return RECS.get(memo);
      const L = lookup(tkey), PV = W.PROOF_VARIANTS, proof = L && L.t ? (L.e.proofs || [])[i] : null;
      if (!proof || !PV) return [];
      const out = PV.cardItems(proof, variantEntry(L.a, proof));
      if (!pendingProofArea(tkey, i)) RECS.set(memo, out);
      return out;
    }
    function variantEntryOf(tkey, i) {
      const L = lookup(tkey), proof = L && L.t ? (L.e.proofs || [])[i] : null;
      return proof ? variantEntry(L.a, proof) : undefined;
    }
    // the status box of a reconstruction (todo B647.4; plan reports/B647 2026-11-23 Statusbox/plan.md, task 4)
    const STATUS = new Map();
    // the project of LEAN_BLUEPRINTS whose blueprint document a reconstruction BP reads (its source.work; todo B653.4)
    const blueprintOf = (item) => { const w = item.variant && item.variant.source && item.variant.source.work; return (w && Object.values(W.LEAN_BLUEPRINTS || {}).find((p) => p.work === w)) || null; };
    function proofStatus(tkey, i, rec, cite) {
      const memo = tkey + "#" + i + "#" + rec, S = W.PROOF_GRAPH_STATUS, K = W.PROOF_CHECKS || { runs: {}, checks: {}, lean: {} };
      if (!cite && STATUS.has(memo)) return STATUS.get(memo);
      const L = lookup(tkey), proof = L && L.t ? (L.e.proofs || [])[i] : null;
      if (!proof || !S) return null;
      const item = reconstructionsOf(tkey, i).find((x) => x.key === rec);
      if (!item) return null;
      const pkey = L.a.prefix + ":" + idOfProof(proof), origin = item.variant && item.variant.origin;
      const run = origin && typeof origin === "object" ? (K.runs || {})[origin.run] || null : null;
      const out = S.statusOf({ item, proof, check: rec === "B" ? (K.checks || {})[pkey] || null : null, run, cite: cite || "",
        lean: rec === "B" ? (K.lean || {})[pkey] || null : null, blueprint: rec === "BP" ? blueprintOf(item) : null });
      if (!cite && !pendingProofArea(tkey, i)) STATUS.set(memo, out);
      return out;
    }
    // the proof in whose text proof i of the theorem tkey was proved along the way (todo B682; user, 24 November 2026:
    // "Nebenbei bewiesene Sätze wie Modularitätssatz kriegen eigenen Proof Graph"): the reconstruction shown
    // (PROOF_VARIANTS.bestGraph) is read from a text (B or BP) and the run of its origin reconstructs another proof
    // (PROOF_CHECKS.runs[run].proof, "<prefix>:<proof id>", from run.json); { theorem: "t|<prefix>:<id>", proof: <index> } or null.
    // Computed from the data, never from a list of keys.
    const COPROVED = new Map();
    function coProvedIn(tkey, i) {
      const memo = tkey + "#" + i;
      if (COPROVED.has(memo)) return COPROVED.get(memo);
      let out = null;
      const L = lookup(tkey), proof = L && L.t ? (L.e.proofs || [])[i] : null, PV = W.PROOF_VARIANTS, K = W.PROOF_CHECKS || { runs: {} };
      const items = proof && PV ? reconstructionsOf(tkey, i) : [], best = PV ? PV.bestGraph(items) : null;
      const item = best === "B" || best === "BP" ? items.find((x) => x.key === best) : null, origin = item && item.variant && item.variant.origin;
      const run = origin && typeof origin === "object" ? (K.runs || {})[origin.run] : null, other = run && typeof run.proof === "string" ? run.proof : "";
      const m = /^([a-z]+):(.+)$/.exec(other);
      if (m && other !== L.a.prefix + ":" + idOfProof(proof)) {
        const a = areaOfPrefix(m[1]), TD = a ? data(a, "theorems") : null;
        ((TD && TD.theorems) || []).some((t) => {
          const j = (t.proofs || []).findIndex((q) => idOfProof(q) === m[2]);
          if (j >= 0) out = { theorem: keyOf(true, a.prefix, t.id), proof: j };
          return j >= 0;
        });
      }
      COPROVED.set(memo, out);
      return out;
    }
    // whether a proof of the theorem tkey has the reconstruction way ("B", "C") in data/proof-variants.js: the rule
    // withReconstruction of tests/collection-rules.js (todo B617, switches "With proof graphs" and "With formalizations")
    function hasReconstruction(tkey, way) {
      const L = lookup(tkey);
      return !!(L && L.t && (L.e.proofs || []).some((P) => { const v = variantEntry(L.a, P); return !!(v && v[way]); }));
    }
    return { TYPES, typeOfKey, hasPrefix, isPlacedKey, placedKey, placedIndex, theoryIndex, theoryArrow, areas, areaOfFolder, areaOfPrefix, data, conceptById, keyOf, keyOfEntity, lookup, lookupAny, isMethodKey, entityIndex, usersOf, methodIndex, proofsUsing, relationIndex, conjectureState, analogyIndex, analogyPair, analogyShown, analogyEdges, subEdges, axiomTheories, firstUse, reconstructionsOf, variantEntryOf, pendingProofArea, proofStatus, coProvedIn, hasReconstruction, proofUses, proofUsedBy, proofOnMap, proofGraphA, conditionalOfProof, conditionalKeys };
  }
  // The facts of an entity that decide the kind drawn (todo B371.7; plan reports/B371 2026-11-16 Begonnen nicht abgeschlossen/
  // plan.md, task 8): type "theorem" { claimed, conditional } from FORMAL_AI.summary (formal-ai.js, the one place of the rule;
  // conditional todo B610.4), "theory"
  // { state } of a program, "concept" { tentative }; {} for another type. Kept per object (the data do not change), in one
  // store per mode: lean true counts Lean-checked proofs as proved (FORMAL_AI.summary(e, { lean: true }); switch "Lean-checked
  // proofs count as proved", todo B610.11).
  // a theory (not a formal system) whose central statements are only claimed (todo B1342, FORMAL_AI.theoryState): the central
  // statements looked up in the data of the window by their key (an id without prefix in the folder of the theory)
  let HOME = null;
  function theoryClaimed(W, e, lean) {
    if (!e || e.kind !== "theory" || e.formal || !W.FORMAL_AI || !W.FORMAL_AI.theoryState) return false;
    if (!HOME) {
      HOME = { of: new WeakMap(), t: new Map() };
      (W.GRAPH_AREAS || []).forEach((a) => {
        const T = (a.theories && W[a.theories] && W[a.theories].theories) || [], S = (a.theorems && W[a.theorems] && W[a.theorems].theorems) || [];
        T.forEach((x) => HOME.of.set(x, a.prefix));
        S.forEach((x) => HOME.t.set(a.prefix + ":" + x.id, x));
      });
    }
    const pre = HOME.of.get(e);
    if (!pre) return false;
    const central = (e.central || []).map((id) => HOME.t.get(String(id).includes(":") ? id : pre + ":" + id));
    return W.FORMAL_AI.theoryState(central, { lean: !!lean }) === "claimed";
  }
  const FACTS = typeof WeakMap !== "undefined" ? [new WeakMap(), new WeakMap()] : null;
  function factsOf(e, type, lean) {
    if (!e || typeof e !== "object") return {};
    const store = FACTS && FACTS[lean ? 1 : 0];
    if (store && store.has(e)) return store.get(e);
    const root = typeof window !== "undefined" ? window : globalThis, FA = root.FORMAL_AI;
    const S = type === "theorem" && FA ? FA.summary(e, { lean: !!lean }) : null;
    const out = type === "theorem" ? (S ? { claimed: !!S.claimed, conditional: !!S.conditional } : {}) : type === "theory" ? { state: e.state, claimed: theoryClaimed(root, e, lean) } : type === "concept" ? { tentative: e.tentative === true } : {};
    if (store) store.set(e, out);
    return out;
  }
  // the kind drawn for an entity e with the kind of its data (NODE_SHAPES.drawKind); the type follows from the kind
  // (entity of its row in NODE_KINDS)
  // until: the year of the timeline (todo B470); a theorem that was a conjecture then (AREA_TIMELINE_RULES.openAt) gets the
  // fact openThen on a copy of its facts, a concept used before its definition then (AREA_TIMELINE_RULES.usedAt with the first
  // use of AREA_DATA.firstUse; todo B524) the fact usedThen; the kept facts stay without them
  // lean: the facts in the mode "Lean-checked proofs count as proved" (todo B610.11)
  function drawKindOf(e, kind, until, lean) {
    const root = typeof window !== "undefined" ? window : globalThis, NSH = root.NODE_SHAPES, K = NSH && NSH.KINDS[kind];
    if (!(K && K.entity && !K.of)) return kind;
    const TLR = root.AREA_TIMELINE_RULES, F = factsOf(e, K.entity, lean), at = until != null && TLR && TLR.filters(until);
    if (at && K.entity === "theorem" && TLR.openAt(e, until)) return NSH.drawKind(kind, Object.assign({}, F, { openThen: true }));
    if (at && K.entity === "concept" && root.AREA_DATA && TLR.usedAt({ year: e.year, firstUse: root.AREA_DATA.get().firstUse().byEntity.get(e) }, until)) return NSH.drawKind(kind, Object.assign({}, F, { usedThen: true }));
    return NSH.drawKind(kind, F);
  }
  // the derived kinds that occur in the data of a window W (the legend shows only their rows, todo B374)
  function drawKindsUsed(W) {
    const out = new Set(), list = (a, f, g) => ((a[f] && W[a[f]] && W[a[f]][g]) || []);
    (W.GRAPH_AREAS || []).forEach((a) => {
      [["concepts", "concepts"], ["theorems", "theorems"], ["theories", "theories"]].forEach(([f, g]) => list(a, f, g).forEach((e) => {
        const k = e && e.kind ? drawKindOf(e, e.kind) : null;
        if (k && k !== e.kind) out.add(k);
      }));
    });
    return out;
  }
  let ONE = null, USED = null;
  const DATA = { TYPES, typeOfKey, hasPrefix, create, factsOf, drawKindOf, drawKindsUsed: () => USED || (USED = drawKindsUsed(window)), get: () => ONE || (ONE = create(window)) };
  if (typeof window !== "undefined") window.AREA_DATA = DATA;
  if (typeof module !== "undefined") module.exports = DATA;
})();
