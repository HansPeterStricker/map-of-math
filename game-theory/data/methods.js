// Proof methods with their home in game-theory/ (todo B114, 6 November 2026; skill .claude/skills/14-adding-proof-methods).
// A method is a reusable procedure that routinely makes a kind of proof step possible; not a theorem, not a theory
// (GLOSSAR.md). Its home is the area where it arose or was first used systematically, not the area of an example.
// Model and check: graphs/CLAUDE.md, section "Beweismethoden (B114)"; node graphs/tests/check-methods.js game-theory.
//
// Fields of a method:
//   id, name     identifier (unique in this file) and English name
//   size         "tool" (a large tool that carries whole proofs or theories) or "step" (a small recurring step)
//   importance   1 to 5, for the whole of mathematics (skill 20-rating-importance, section 2.4)
//   subarea, field, msc, msc5   classification as for theorems (subarea: a subarea key of this folder)
//   text         what the method does and when it applies; synonyms
//   example      a typical theorem proved with the method ("<prefix>:<id>")
//   justifiedBy  theorems that prove that the method is correct (optional)
//   uses         concepts the method needs (optional)
//   year, who    first use or first systematic use (optional)
// The proofs that apply a method name it in their field `methods` (data/theorem-graph.js; assigned in a later step).
// References from other folders: "gm:<id>". Rated from memory, not checked by a specialist.
window.GM_METHODS = {
  title: "Proof methods of game theory",
  methods: [
    { id: "backward-induction", name: "Backward induction", size: "step", importance: 3, complexity: 1, subarea: "extensive", field: [91], msc: ["91A"], msc5: "91A18",
      text: "Solves a finite game with perfect information from its end: at every last decision node the player picks the best move, and the values are passed upwards. Proves Zermelo's theorem and the existence of subgame perfect equilibria.",
      short: "Backward induction solves a finite game with perfect information from its end, choosing the best move at each node and passing values upwards.",
      example: "gm:zermelo-theorem",
      justifiedBy: ["gm:kuhn-backward-induction"],
      year: 1913,
      people: ["ernst-zermelo"] },
    { id: "strategy-stealing", name: "Strategy stealing", size: "step", importance: 2, complexity: 2, subarea: "extensive", field: [91, 5], msc: ["91A"], msc5: "91A46",
      text: "Shows that the second player has no winning strategy in a symmetric game in which an extra move never hurts: otherwise the first player could make an arbitrary move and then follow it. Proves that the first player wins Hex and Chomp, without giving a strategy.",
      short: "Strategy stealing shows the second player cannot have a winning strategy, since the first player could make any move and then copy it.",
      example: "gm:hex-first-player-wins", justifiedBy: ["gm:zermelo-theorem"],
      year: 1949,
      people: ["john-forbes-nash-jr"] },
    { id: "parity-argument", name: "Parity argument on paths", size: "step", importance: 2, complexity: 3, subarea: "strategic", field: [91, 5, 68], msc: ["91A", "05C"], msc5: "91A10",
      text: "Arranges the objects in a graph of maximum degree 2 (or a one-dimensional manifold), whose components are paths and cycles; following the path from a known end leads to another end, so the ends come in pairs and there is an odd number of solutions. Proves the Lemke–Howson theorem, Wilson's oddness theorem and Sperner-type results, and defines the class PPAD.",
      short: "The parity argument arranges objects in a graph of maximum degree 2, whose path ends come in pairs, so the number of solutions is odd.",
      example: "gm:lemke-howson-algorithm",
      justifiedBy: ["gr:handshaking-lemma"],
      year: 1964,
      people: ["carlton-e-lemke", "joseph-t-howson"] },
  ],
};
