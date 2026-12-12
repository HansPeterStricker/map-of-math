// On hold since todo B573 (user, 20 November 2026: "Alle Varianten ausser (convex und size by number of papers since 2020)
// werden jetzt erst mal als on-hold deklariert"); only the table of the generator for --variants, resumed with todo B574.
// The choices of the layout computed by tests/make-chrono-layout.js --variants (todo B549, todo B546.10; user,
// 19 November 2026: "Area outlines (normal, stretched, random, stretched + random) Subarea outlines (normal, stretched) size
// by number of nodes, number of papers, number of papers since 2020"). The page areas.html no longer loads this module.
// A new choice is one entry of CHOICES (and the option of the generator its args name).
//   CHOICES      [{ key, label, note, options: [{ value, label, note, args }] }]: key names the choice, the first option is
//                the default (the layout at the present paths in shared_scripts/); args are the options of
//                make-chrono-layout.js that compute this option
//   GROUPINGS    the groupings for which --variants writes files (with --fields=themes,msc8)
//   defaults()                 { key: default value }
//   isDefault(choice)          whether every choice is at its default
//   folder(choice)             "" for the default, else "layouts/<value of each choice in the order of CHOICES>/"
//   combos()                   every combination that is not the default: [{ choice, folder, args }] (for the generator)
// Node only: module.exports (tests/make-chrono-layout.js, tests/test-area-experiments.js).
(function () {
  "use strict";
  const CHOICES = [
    // todo B546.10; user, 19 November 2026: "Area outlines (normal, stretched, random, stretched + random) Subarea outlines
    // (normal, stretched) size by number of nodes, number of papers, number of papers since 2020", "normal -> convex"
    { key: "outline", label: "Area outlines", note: "The shape of the areas on the map.", options: [
      { value: "convex", label: "Convex", note: "Round, convex areas (todo B539).", args: [] },
      { value: "stretched", label: "Stretched", note: "Each area stretched across the direction of its closest neighbours, so that they share a long border; outlines stay smooth and convex.", args: ["--area-outline=stretched"] },
      { value: "random", label: "Random", note: "Bays and capes from random swaps of border cells (fixed seed).", args: ["--area-outline=random"] },
      { value: "stretchedrandom", label: "Stretched + random", note: "First stretched, then bays and capes from random swaps of border cells (fixed seed).", args: ["--area-outline=stretchedrandom"] },
    ] },
    { key: "suboutline", label: "Subarea outlines", note: "The shape of the subareas inside an area.", options: [
      { value: "convex", label: "Convex", note: "Round, convex subareas (todo B539).", args: [] },
      { value: "stretched", label: "Stretched", note: "Each subarea stretched across the direction of its closest neighbours in the same area; outlines stay smooth.", args: ["--subarea-outline=stretched"] },
    ] },
    { key: "subsize", label: "Subarea size by", note: "How the cells of an area are divided among its subareas; every area keeps its size.", options: [
      // papers2020 is the default since todo B573 (user, 20 November 2026)
      { value: "papers2020", label: "papers since 2020", note: "Square root of the number of documents of the MSC class in zbMATH Open from 2020 to 2026; at least three cells per node.", args: [] },
      { value: "nodes", label: "number of nodes", note: "The same number of cells for every node.", args: ["--subsize=nodes"] },
      { value: "papers", label: "number of papers", note: "Square root of the number of documents of the MSC class in zbMATH Open, all years; at least three cells per node.", args: ["--subsize=papers"] },
    ] },
  ];
  const GROUPINGS = ["themes", "msc8"];
  const defaults = () => Object.fromEntries(CHOICES.map((c) => [c.key, c.options[0].value]));
  const isDefault = (choice) => CHOICES.every((c) => choice[c.key] === c.options[0].value);
  const folder = (choice) => (isDefault(choice) ? "" : "layouts/" + CHOICES.map((c) => choice[c.key]).join("-") + "/");
  function combos() {
    let all = [{}];
    CHOICES.forEach((c) => { all = all.flatMap((ch) => c.options.map((o) => Object.assign({}, ch, { [c.key]: o.value }))); });
    return all.filter((ch) => !isDefault(ch)).map((ch) => ({ choice: ch, folder: folder(ch),
      args: CHOICES.flatMap((c) => c.options.find((o) => o.value === ch[c.key]).args) }));
  }
  module.exports = { CHOICES, GROUPINGS, defaults, isDefault, folder, combos };
})();
