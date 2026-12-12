// Analogies with their home in information theory (todo B178, data todo B316; model in graphs/CLAUDE.md, section 2.8; checked by
// tests/check-relations.js). areas.html does not load this file yet (todo B317).
window.IT_RELATIONS = {
  title: "Relations with their home in information theory",
  relations: [
    { kind: "analogy", a: "it:entropy", b: "mp:entropy",
      text: "In statistical mechanics the thermodynamic entropy of an equilibrium state is k<sub>B</sub> times −Σ p<sub>i</sub> ln p<sub>i</sub> over the microstates (Boltzmann, Gibbs), Shannon's formula with the natural logarithm; Shannon took the name from physics, and Jaynes derived the equilibrium distributions by maximizing Shannon entropy. Thermodynamic entropy itself is defined without probabilities, by heat exchanged in reversible processes or by adiabatic accessibility.",
      refs: [{ work: "Jaynes1957" }] },
  ],
  subareaAnalogies: [],
};
