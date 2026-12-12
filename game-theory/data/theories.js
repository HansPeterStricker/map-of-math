// Theories and programs with their home in game-theory/ (todo B305; skill .claude/skills/15-adding-theories). Written once by
// graphs/tests/migrate-theories.js from reports/B305 2026-11-13 Theorien/sammlung.json and ordnung-*.json; edited by hand since.
// A theory is a body of own concepts and theorems around at least one proved central theorem that a proof can presuppose as a
// whole; a formal system (formal: true) is an axiom system, a logic or a calculus; a program is a body of guiding conjectures or
// ideas whose goal is not or only partly reached (GLOSSAR.md). Model: reports/B305 2026-11-13 Theorien/datenmodell.md; check:
// node graphs/tests/check-theories.js game-theory.
//
// Fields of an entry:
//   id, name        identifier (unique among the theories of this file) and English name
//   kind            "theory" or "program"
//   formal          true at a formal system (optional)
//   state           only programs: "open" | "partly-realized" | "realized" | "abandoned"
//   aliases         further names (optional; rules of graphs/CLAUDE.md 2.1)
//   importance      1 to 5 (skill 20); complexity 1 to 5 (skill 50: of the central statements, at a program of its goal)
//   subarea, field, msc, msc5   classification as for theorems; the first class of msc gives the home folder
//   year, who       origin (optional)
//   goal            only programs, required: the goal in one or two sentences
//   formula         only formal systems: the axioms in short form
//   text            what the theory describes and what its central statements achieve
//   concepts        concepts in which the theory is formulated without belonging to it (optional)
//   isA             concepts of which the theory is a case (optional; formal systems)
//   uses            theories this one builds on (optional)
//   partOf          theories or programs this one is a part of (optional)
//   central         the central theorems of a theory or the guiding conjectures of a program; a subset of members.theorems
//                   (with the members of the parts)
//   missingCentral  names of central theorems that are not nodes yet; step 5 of todo B305 replaces them by ids in central
//   members         { concepts, theorems, methods }: the nodes that belong to the theory
//   refs            standard works: { work, loc? }, work a key of shared_scripts/references.js (optional)
// References without prefix are nodes of this folder; "<prefix>:<id>" are nodes of other folders.
window.GM_THEORIES = {
  title: "Theories and programs of game theory",
  theories: [
    { id: "sprague-grundy-theory", name: "Sprague–Grundy theory", kind: "theory", importance: 2, complexity: 2, subarea: "extensive", field: [91], msc: ["91A"], msc5: "91A46", year: 1935, period: "1935–1939", people: ["roland-sprague", "patrick-michael-grundy"],
      text: "Theory of impartial games under the normal play convention, in which both players have the same moves and the player who cannot move loses. Every position is equivalent to a Nim heap whose size is its Grundy value, the least non-negative integer that is not the Grundy value of an option, and the Grundy value of a sum of games is the nim-sum (bitwise exclusive or) of the values. A position is lost for the player to move exactly when its Grundy value is 0.",
      short: "Sprague–Grundy theory equates every position of an impartial game with a Nim heap of its Grundy value and adds games by the nim-sum.",
      central: ["sprague-grundy-theorem"],
      members: {
        concepts: ["impartial-game", "nim", "grundy-value"],
        theorems: ["bouton-nim", "sprague-grundy-theorem"],
        methods: [],
      } },
    { id: "evolutionary-game-theory", name: "Evolutionary game theory", kind: "theory", importance: 3, complexity: 2, subarea: "dynamic", field: [91, 92], msc: ["91A", "92D"], msc5: "91A22", year: 1973, yearNote: "Taylor and Jonker, and Hofbauer and Sigmund, developed the dynamics.", period: "1973–", people: ["john-maynard-smith", "george-r-price"],
      text: "Applies game theory to populations in which strategies spread by reproductive success instead of rational choice. Its basic notions are the evolutionarily stable strategy (Maynard Smith and Price) and the replicator dynamics (Taylor and Jonker). Its central results connect them with Nash equilibria: every evolutionarily stable strategy is a symmetric Nash equilibrium and an asymptotically stable rest point of the replicator dynamics.",
      short: "Evolutionary game theory studies populations whose strategies spread by reproductive success, with stable strategies and replicator dynamics.",
      central: ["ess-is-nash", "ess-asymptotically-stable"],
      members: {
        concepts: ["replicator-dynamics", "evolutionarily-stable-strategy"],
        theorems: ["ess-is-nash", "ess-asymptotically-stable", "bishop-cannings-theorem", "bio:replicator-lotka-volterra-equivalence"],
        methods: [],
      } },
    { id: "mean-field-game-theory", name: "Mean field game theory", kind: "theory", importance: 2, complexity: 5, subarea: "dynamic", field: [91, 49, 35], msc: ["91A", "49N", "35Q"], msc5: "91A16", year: 2006, period: "2006–", people: ["jean-michel-lasry", "pierre-louis-lions", "minyi-huang", "roland-malhame", "peter-e-caines"],
      text: "Studies Nash equilibria of differential games with very many symmetric players, each of whom interacts only with the distribution of all players. In the limit an equilibrium is described by a coupled system of a backward Hamilton–Jacobi–Bellman equation for the value of a typical player and a forward Fokker–Planck equation for the distribution of players. Lasry and Lions proved existence of solutions and their uniqueness under a monotonicity condition; the master equation and the convergence of equilibria of N-player games (Cardaliaguet, Delarue, Lasry, Lions) are further central results.",
      short: "Mean field game theory describes equilibria of games with many symmetric players by coupled Hamilton–Jacobi–Bellman and Fokker–Planck equations.",
      central: ["mean-field-game-existence-uniqueness"],
      members: {
        concepts: ["mean-field-game"],
        theorems: ["mean-field-game-existence-uniqueness"],
        methods: [],
      } },
    { id: "nash-program", name: "Nash program", kind: "program", state: "partly-realized", importance: 2, complexity: 3, subarea: "cooperative", field: [91], msc: ["91A"], msc5: "91A12", year: 1953, period: "1953–", people: ["john-forbes-nash-jr"],
      goal: "Derive the solutions of cooperative games, such as the Nash bargaining solution, the core and the Shapley value, as equilibria of non-cooperative games that model the negotiation explicitly.",
      text: "Programme set out by Nash in 1953 to found cooperative game theory on non-cooperative game theory. Its best-known success is Rubinstein's alternating-offers bargaining game (1982), whose unique subgame-perfect equilibrium tends to the Nash bargaining solution as the time between offers tends to zero (Binmore, Rubinstein, Wolinsky). Non-cooperative implementations of the Shapley value (Gul; Hart and Mas-Colell) and of the core followed.",
      short: "The Nash program aims to found cooperative game theory on non-cooperative games, deriving cooperative solutions as equilibria.",
      central: [],
      members: {
        concepts: [],
        theorems: [],
        methods: [],
      } },
  ],
};
