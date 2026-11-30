// Visual and interactive expositions on the web for the nodes of the database (todo B361; user, 15 November 2026: "Für jede
// Entität, i.a. Satz, ein Feld "web-expositions" ... mit Links (+ andere Meta-Informationen) zu einschlägigen Youtube-Kanälen
// etc (nicht nur Video, auch interaktive Seiten) ... Kriterien: entweder visuell, Video oder interaktiv. Auch in der
// Mathe-Community anerkannt."). On the page the section is called "Video exposition(s)" (todo B380). The data stand here, keyed by the node, not
// in graphs/*/data/. Every link was fetched when it was entered (field accessed); none comes from memory.
//   sources   the channels and sites, each { id, name, url, kind, recognition }
//               kind         video, interactive, or visual (static pictures or animations without controls)
//               recognition  one sentence why the source is recognised in mathematics; a source for which no award or
//                            institution was verified says so
//   items     key of the node as on the page ("t|<prefix>:<id>" for theorems, conjectures and axioms, "c|<prefix>:<id>" for
//             concepts, "m|<prefix>:<id>" for proof methods, "y|<prefix>:<id>" for theories and programs, todo B445)
//             → list of at most five links, the best first, each
//               source     id of a source
//               url        the page or video itself (no short link, no playlist unless a note says the series is the exposition)
//               title      as the page showed it when fetched (for YouTube the title of the oEmbed answer, whose channel is
//                          that of the source)
//               kind       video, interactive or visual
//               lang       language, two letters
//               year       year of publication (optional)
//               minutes    length of a video (optional)
//               fit        main: the exposition is about exactly this node; part: the node is a clear part of it
//               note       with fit part, which part (one sentence)
//               accessed   date on which existence and title were checked
// One link may stand at several nodes. Check: node tests/check-expositions.js (--self-test for the rules on faulty cases).
window.EXPOSITIONS = {
  sources: [
    { id: "3blue1brown", name: "3Blue1Brown", url: "https://www.youtube.com/@3blue1brown", kind: "video", recognition: "Channel of Grant Sanderson, which teaches higher mathematics from a visual perspective; he organises the Summer of Math Exposition." },
    { id: "mathologer", name: "Mathologer", url: "https://www.youtube.com/@Mathologer", kind: "video", recognition: "Channel of Burkard Polster, professor of mathematics at Monash University; recommended by 3Blue1Brown." },
    { id: "numberphile", name: "Numberphile", url: "https://www.youtube.com/@numberphile", kind: "video", recognition: "Series produced by Brady Haran in which mathematicians present their topics on camera; recommended by 3Blue1Brown." },
    { id: "numberphile2", name: "Numberphile2", url: "https://www.youtube.com/@numberphile2", kind: "video", recognition: "Second channel of Numberphile with the extra footage of its interviews." },
    { id: "quanta", name: "Quanta Magazine", url: "https://www.youtube.com/@QuantaScienceChannel", kind: "video", recognition: "Editorially independent publication of the Simons Foundation on mathematics, physics, biology and computer science." },
    { id: "peakmath", name: "PeakMath", url: "https://www.youtube.com/@PeakMathLandscape", kind: "video", recognition: "Series \"RH Saga\" on L-functions and the Riemann hypothesis; named by the user of this project. No award or institutional backing was verified when the list was compiled." },
    { id: "pbsinfiniteseries", name: "PBS Infinite Series", url: "https://www.youtube.com/@pbsinfiniteseries", kind: "video", recognition: "Series of PBS Digital Studios, hosted by the physicist Gabe Perez-Giz and the mathematician Tai-Danae Bradley; no longer continued." },
    { id: "veritasium", name: "Veritasium", url: "https://www.youtube.com/@veritasium", kind: "video", recognition: "Science channel of Derek Muller with more than 20 million subscribers; only its videos on mathematics are listed." },
    { id: "standupmaths", name: "Stand-up Maths", url: "https://www.youtube.com/@standupmaths", kind: "video", recognition: "Channel of Matt Parker, author of \"Humble Pi\", the first mathematics book to be a Sunday Times number one bestseller; recommended by 3Blue1Brown." },
    { id: "welchlabs", name: "Welch Labs", url: "https://www.youtube.com/@WelchLabs", kind: "video", recognition: "Recommended by 3Blue1Brown for its series on imaginary numbers." },
    { id: "mathemaniac", name: "Mathemaniac", url: "https://www.youtube.com/@mathemaniac", kind: "video", recognition: "Animated series on group theory, complex analysis, differential forms and Lie theory. No award or institutional backing was verified when the list was compiled." },
    { id: "aleph0", name: "Aleph 0", url: "https://www.youtube.com/@Aleph0", kind: "video", recognition: "Short animated introductions to topics of pure mathematics. No award or institutional backing was verified when the list was compiled." },
    { id: "morphocular", name: "Morphocular", url: "https://www.youtube.com/@morphocular", kind: "video", recognition: "Honourable mention of the Summer of Math Exposition 2 (2022)." },
    { id: "anotherroof", name: "Another Roof", url: "https://www.youtube.com/@AnotherRoof", kind: "video", recognition: "Long explanations with physical models, from the axioms of set theory to group theory. No award or institutional backing was verified when the list was compiled." },
    { id: "polylog", name: "Polylog", url: "https://www.youtube.com/@PolylogCS", kind: "video", recognition: "Animated explanations of algorithms and complexity theory. No award or institutional backing was verified when the list was compiled." },
    { id: "vcubingx", name: "vcubingx", url: "https://www.youtube.com/@vcubingx", kind: "video", recognition: "Animated explanations of topics of undergraduate mathematics. No award or institutional backing was verified when the list was compiled." },
    { id: "epicmathtime", name: "Epic Math Time", url: "https://www.youtube.com/@EpicMathTime", kind: "video", recognition: "Short explanations of concepts of abstract algebra and analysis. No award or institutional backing was verified when the list was compiled." },
    { id: "vsauce", name: "Vsauce", url: "https://www.youtube.com/@Vsauce", kind: "video", recognition: "Channel of the educator Michael Stevens; only its videos on mathematics are listed." },
    { id: "tomrocksmaths", name: "Tom Rocks Maths", url: "https://www.youtube.com/@TomRocksMaths", kind: "video", recognition: "Channel of Tom Crawford, mathematician at the University of Oxford, with lectures of the Oxford undergraduate course." },
    { id: "trefor", name: "Dr. Trefor Bazett", url: "https://www.youtube.com/@DrTrefor", kind: "video", recognition: "Course videos on calculus, linear algebra and discrete mathematics with animated figures. No award or institutional backing was verified when the list was compiled." },
    { id: "eddiewoo", name: "Eddie Woo", url: "https://www.youtube.com/@misterwootube", kind: "video", recognition: "Recorded lessons of the teacher Eddie Woo, Australia's Local Hero 2018; recommended by 3Blue1Brown." },
    { id: "zachstar", name: "Zach Star", url: "https://www.youtube.com/@zachstar", kind: "video", recognition: "Explanations of applied mathematics and engineering. No award or institutional backing was verified when the list was compiled." },
    { id: "comboclass", name: "Combo Class", url: "https://www.youtube.com/@ComboClass", kind: "video", recognition: "Lessons on numbers and sequences. No award or institutional backing was verified when the list was compiled." },
    { id: "michaelpenn", name: "Michael Penn", url: "https://www.youtube.com/@MichaelPennMath", kind: "video", recognition: "Blackboard lectures with complete proofs, from number theory to abstract algebra. No award or institutional backing was verified when the list was compiled." },
    { id: "some", name: "Summer of Math Exposition", url: "https://some.3b1b.co/", kind: "video", recognition: "Winners and honourable mentions of the yearly competition for mathematical explanations run by 3Blue1Brown, chosen after peer review." },
    { id: "mathigon", name: "Mathigon", url: "https://mathigon.org/", kind: "interactive", recognition: "Interactive textbook of school and early university mathematics; recommended by 3Blue1Brown." },
    { id: "seeingtheory", name: "Seeing Theory", url: "https://seeing-theory.brown.edu/", kind: "interactive", recognition: "Visual introduction to probability and statistics, made at Brown University." },
    { id: "setosa", name: "Explained Visually", url: "https://setosa.io/ev/", kind: "interactive", recognition: "Interactive explanations by Victor Powell and Lewis Lehe. No award or institutional backing was verified when the list was compiled." },
    { id: "visualinsight", name: "Visual Insight", url: "https://blogs.ams.org/visualinsight/", kind: "visual", recognition: "Blog of John Baez, hosted by the American Mathematical Society, with one picture and its explanation per post (2013 to 2016)." },
    { id: "cuttheknot", name: "Cut the Knot", url: "https://www.cut-the-knot.org/", kind: "visual", recognition: "Site \"Interactive Mathematics Miscellany and Puzzles\" of the mathematician Alexander Bogomolny (1948 to 2018); its applets no longer run in current browsers, the figures and proofs remain." },
    { id: "groupexplorer", name: "Group Explorer", url: "https://nathancarter.github.io/group-explorer/", kind: "interactive", recognition: "Software of Nathan Carter and Ray Ellis for the visualisation of finite groups. No award or institutional backing was verified when the list was compiled." },
  ],
  items: {
    "c|aa:hamilton-quaternions": [
      { source: "3blue1brown", url: "https://www.youtube.com/watch?v=d4EgbgTm0Bg", title: "Visualizing the 4d numbers Quaternions", kind: "video", lang: "en", minutes: 32, fit: "main", accessed: "2026-11-15" },
      { source: "numberphile", url: "https://www.youtube.com/watch?v=3BR8tK-LuB0", title: "Fantastic Quaternions - Numberphile", kind: "video", lang: "en", minutes: 12, fit: "main", accessed: "2026-11-15" },
      { source: "3blue1brown", url: "https://www.youtube.com/watch?v=zjMuIxRvygQ", title: "Quaternions and 3d rotation, explained interactively", kind: "video", lang: "en", minutes: 6.0, fit: "part", note: "Quaternions as rotations of space.", accessed: "2026-11-15" },
    ],
    "c|aa:ring": [
      { source: "michaelpenn", url: "https://www.youtube.com/watch?v=CxCZFjFngaM", title: "Abstract Algebra | What is a ring?", kind: "video", lang: "en", minutes: 8.9, fit: "main", accessed: "2026-11-15" },
      { source: "numberphile", url: "https://www.youtube.com/watch?v=1oqqpqaDgfI", title: "Lord of the Commutative Rings - Numberphile", kind: "video", lang: "en", minutes: 32, fit: "part", note: "The classes of commutative rings and how they contain one another.", accessed: "2026-11-15" },
    ],
    "c|ag:elliptic-curve": [
      { source: "aleph0", url: "https://www.youtube.com/watch?v=grzFM5XciAY", title: "Elliptic Curves and Modular Forms | The Proof of Fermat’s Last Theorem", kind: "video", lang: "en", minutes: 10, fit: "part", note: "Elliptic curves as one half of the modularity statement.", accessed: "2026-11-15" },
    ],
    "c|ag:euler-characteristic": [
      { source: "mathemaniac", url: "https://www.youtube.com/watch?v=H6YofGjvZIQ", title: "The \"textbook exercise\" on Euler characteristic | Euler characteristic #1", kind: "video", lang: "en", minutes: 14, fit: "main", accessed: "2026-11-15" },
    ],
    "c|ag:f1": [
      { source: "peakmath", url: "https://www.youtube.com/watch?v=YTCE2SXguwU", title: "The Dream: Riemann Hypothesis and F1 (RH Saga S1E1)", kind: "video", lang: "en", minutes: 24, fit: "part", note: "The field with one element as the dream of a proof of the Riemann hypothesis modelled on the Weil conjectures.", accessed: "2026-11-15" },
    ],
    "c|ag:grassmannian": [
      { source: "quanta", url: "https://www.youtube.com/watch?v=iAaGDYz3f9k", title: "Why Does the Positive Grassmannian Show Up Everywhere?  | PODCAST: The Joy of Why", kind: "video", lang: "en", minutes: 50, fit: "part", note: "The positive part of the Grassmannian and where it appears.", accessed: "2026-11-15" },
    ],
    "c|ag:resolution-of-singularities": [
      { source: "pbsinfiniteseries", url: "https://www.youtube.com/watch?v=0pIRibivolA", title: "Singularities Explained | Infinite Series", kind: "video", lang: "en", minutes: 10, fit: "main", accessed: "2026-11-15" },
    ],
    "c|ag:schubert-variety": [
      { source: "pbsinfiniteseries", url: "https://www.youtube.com/watch?v=U8sq3BplCfI", title: "Hilbert's 15th Problem: Schubert Calculus | Infinite Series", kind: "video", lang: "en", minutes: 16, fit: "part", note: "Schubert calculus, the counting problems that the Schubert classes answer.", accessed: "2026-11-15" },
    ],
    "c|ag:variety": [
      { source: "aleph0", url: "https://www.youtube.com/watch?v=MflpyJwhMhQ", title: "What is algebraic geometry?", kind: "video", lang: "en", minutes: 12, fit: "main", accessed: "2026-11-15" },
    ],
    "c|ana:absolute-convergence": [
      { source: "trefor", url: "https://www.youtube.com/watch?v=k6AovDCSY8A", title: "Absolute Convergence vs Conditional Convergence vs Convergence", kind: "video", lang: "en", minutes: 3.7, fit: "main", accessed: "2026-11-15" },
    ],
    "c|ana:analytic-continuation": [
      { source: "3blue1brown", url: "https://www.youtube.com/watch?v=sD0NjbwqlYw", title: "But what is the Riemann zeta function? Visualizing analytic continuation", kind: "video", lang: "en", minutes: 22, fit: "main", accessed: "2026-11-15" },
      { source: "morphocular", url: "https://www.youtube.com/watch?v=krtf-v19TJg", title: "When CAN'T Math Be Generalized? | The Limits of Analytic Continuation", kind: "video", lang: "en", minutes: 22, fit: "main", accessed: "2026-11-15" },
    ],
    "c|ana:cantor-set": [
      { source: "zachstar", url: "https://www.youtube.com/watch?v=eSgogjYj_uw", title: "What happens at infinity? - The Cantor set", kind: "video", lang: "en", minutes: 16, fit: "main", accessed: "2026-11-15" },
      { source: "michaelpenn", url: "https://www.youtube.com/watch?v=aZUMjCRIqyA", title: "journey into fractals: the Cantor set and ternary expansion.", kind: "video", lang: "en", minutes: 21, fit: "main", accessed: "2026-11-15" },
    ],
    "c|ana:contour-integral": [
      { source: "mathemaniac", url: "https://www.youtube.com/watch?v=EyBDtUtyshk", title: "Complex integration, Cauchy and residue theorems | Essence of Complex Analysis #6", kind: "video", lang: "en", minutes: 41, fit: "main", accessed: "2026-11-15" },
    ],
    "c|ana:convolution": [
      { source: "3blue1brown", url: "https://www.youtube.com/watch?v=KuXjwB4LzSA", title: "But what is a convolution?", kind: "video", lang: "en", minutes: 23, fit: "main", accessed: "2026-11-15" },
      { source: "3blue1brown", url: "https://www.youtube.com/watch?v=IaSGqQa5O-M", title: "Convolutions | Why X+Y in probability is a beautiful mess", kind: "video", lang: "en", minutes: 27, fit: "main", accessed: "2026-11-15" },
      { source: "trefor", url: "https://www.youtube.com/watch?v=AgKQQtEc9dk", title: "The Convolution of Two Functions  |  Definition & Properties", kind: "video", lang: "en", minutes: 11, fit: "main", accessed: "2026-11-15" },
    ],
    "c|ana:derivative": [
      { source: "3blue1brown", url: "https://www.youtube.com/watch?v=9vKqVkMQHKk", title: "The paradox of the derivative | Chapter 2, Essence of calculus", kind: "video", lang: "en", minutes: 17, fit: "main", accessed: "2026-11-15" },
      { source: "3blue1brown", url: "https://www.youtube.com/watch?v=CfW845LNObM", title: "The other way to visualize derivatives | Chapter 12, Essence of calculus", kind: "video", lang: "en", minutes: 14, fit: "main", accessed: "2026-11-15" },
      { source: "3blue1brown", url: "https://www.youtube.com/watch?v=WUvTyaaNkzM", title: "The essence of calculus", kind: "video", lang: "en", minutes: 17, fit: "part", note: "First chapter of the series, which introduces derivative and integral together.", accessed: "2026-11-15" },
    ],
    "c|ana:euler-number": [
      { source: "3blue1brown", url: "https://www.youtube.com/watch?v=m2MIpDrF7Es", title: "What's so special about Euler's number e? | Chapter 5, Essence of calculus", kind: "video", lang: "en", minutes: 14, fit: "main", accessed: "2026-11-15" },
      { source: "numberphile", url: "https://www.youtube.com/watch?v=AuA2EAgAegE", title: "e (Euler's Number) - Numberphile", kind: "video", lang: "en", minutes: 11, fit: "main", accessed: "2026-11-15" },
      { source: "eddiewoo", url: "https://www.youtube.com/watch?v=pg827uDPFqA", title: "What is the number \"e\" and where does it come from?", kind: "video", lang: "en", minutes: 8.0, fit: "main", accessed: "2026-11-15" },
    ],
    "c|ana:exponential-function": [
      { source: "3blue1brown", url: "https://www.youtube.com/watch?v=m2MIpDrF7Es", title: "What's so special about Euler's number e? | Chapter 5, Essence of calculus", kind: "video", lang: "en", minutes: 14, fit: "part", note: "The derivative of exponential functions and what singles out the base e.", accessed: "2026-11-15" },
    ],
    "c|ana:fourier-series": [
      { source: "3blue1brown", url: "https://www.youtube.com/watch?v=r6sGWTCMz2k", title: "But what is a Fourier series?  From heat flow to drawing with circles | DE4", kind: "video", lang: "en", minutes: 25, fit: "main", accessed: "2026-11-15" },
      { source: "mathologer", url: "https://www.youtube.com/watch?v=qS4H6PEcCCA", title: "Epicycles, complex Fourier series and Homer Simpson's orbit", kind: "video", lang: "en", minutes: 26, fit: "main", accessed: "2026-11-15" },
      { source: "trefor", url: "https://www.youtube.com/watch?v=wmCIrpLBFds", title: "Intro to FOURIER SERIES: The Big Idea", kind: "video", lang: "en", minutes: 11, fit: "main", accessed: "2026-11-15" },
    ],
    "c|ana:fourier-transform": [
      { source: "3blue1brown", url: "https://www.youtube.com/watch?v=spUNpyF58BY", title: "But what is the Fourier Transform?  A visual introduction.", kind: "video", lang: "en", minutes: 20, fit: "main", accessed: "2026-11-15" },
    ],
    "c|ana:function-limit": [
      { source: "3blue1brown", url: "https://www.youtube.com/watch?v=kfF40MiS7zA", title: "Limits, L'Hôpital's rule, and epsilon delta definitions | Chapter 7, Essence of calculus", kind: "video", lang: "en", minutes: 18, fit: "main", accessed: "2026-11-15" },
    ],
    "c|ana:gamma-function": [
      { source: "some", url: "https://www.youtube.com/watch?v=v_HeaeUUOnc", title: "How to Take the Factorial of Any Number", kind: "video", lang: "en", fit: "main", accessed: "2026-11-15" },
      { source: "tomrocksmaths", url: "https://www.youtube.com/watch?v=7y-XTrfNvCs", title: "What is the Gamma Function?", kind: "video", lang: "en", minutes: 12, fit: "main", accessed: "2026-11-15" },
    ],
    "c|ana:holomorphic-function": [
      { source: "vcubingx", url: "https://www.youtube.com/watch?v=0CHZMY02Dhk", title: "What does it mean to take a complex derivative? (visually explained)", kind: "video", lang: "en", minutes: 25, fit: "main", accessed: "2026-11-15" },
    ],
    "c|ana:jacobian-determinant": [
      { source: "mathemaniac", url: "https://www.youtube.com/watch?v=wCZ1VEmVjVo", title: "What is Jacobian? | The right way of thinking derivatives and integrals", kind: "video", lang: "en", minutes: 27, fit: "main", accessed: "2026-11-15" },
    ],
    "c|ana:lebesgue-integral": [
      { source: "vcubingx", url: "https://www.youtube.com/watch?v=LDNDTOVnKJk", title: "A horizontal integral?! Introduction to Lebesgue Integration", kind: "video", lang: "en", minutes: 9.9, fit: "main", accessed: "2026-11-15" },
    ],
    "c|ana:lebesgue-measure": [
      { source: "vcubingx", url: "https://www.youtube.com/watch?v=LDNDTOVnKJk", title: "A horizontal integral?! Introduction to Lebesgue Integration", kind: "video", lang: "en", minutes: 9.9, fit: "part", note: "Lebesgue measure as the length used in the Lebesgue integral.", accessed: "2026-11-15" },
    ],
    "c|ana:logarithm": [
      { source: "3blue1brown", url: "https://www.youtube.com/watch?v=4PDoT7jtxmw", title: "What makes the natural log \"natural\"? | Ep. 7 Lockdown live math", kind: "video", lang: "en", minutes: 75, fit: "main", accessed: "2026-11-15" },
    ],
    "c|ana:logarithmic-integral": [
      { source: "michaelpenn", url: "https://www.youtube.com/watch?v=qZ1wa2um0co", title: "on the logarithmic integral.", kind: "video", lang: "en", minutes: 15, fit: "main", accessed: "2026-11-15" },
    ],
    "c|ana:measure": [
      { source: "3blue1brown", url: "https://www.youtube.com/watch?v=cyW5z-M2yzw", title: "Music And Measure Theory", kind: "video", lang: "en", minutes: 13, fit: "part", note: "Measure zero and covers of the rationals, told through music.", accessed: "2026-11-15" },
      { source: "morphocular", url: "https://www.youtube.com/watch?v=XyfeCKfCnO8", title: "Navigating an Infinitely Dense Minefield | Why Measure Infinity?", kind: "video", lang: "en", minutes: 19, fit: "part", note: "Why countable sets such as the rationals have measure zero.", accessed: "2026-11-15" },
    ],
    "c|ana:mobius-transformation": [
      { source: "mathemaniac", url: "https://www.youtube.com/watch?v=hhI8fVxvmaw", title: "What if we define 1/0 = ∞? | Möbius transformations visualized", kind: "video", lang: "en", minutes: 25, fit: "main", accessed: "2026-11-15" },
    ],
    "c|ana:partial-derivative": [
      { source: "tomrocksmaths", url: "https://www.youtube.com/watch?v=RVwcBGzQcT8", title: "Oxford Calculus: Partial Differentiation Explained with Examples", kind: "video", lang: "en", minutes: 18, fit: "main", accessed: "2026-11-15" },
      { source: "trefor", url: "https://www.youtube.com/watch?v=EoEV5-_mLeM", title: "What are derivatives in 3D? Intro to Partial Derivatives", kind: "video", lang: "en", minutes: 8.9, fit: "main", accessed: "2026-11-15" },
    ],
    "c|ana:pi": [
      { source: "numberphile", url: "https://www.youtube.com/watch?v=yJ-HwrOpIps", title: "Pi - Numberphile", kind: "video", lang: "en", minutes: 9.7, fit: "main", accessed: "2026-11-15" },
      { source: "3blue1brown", url: "https://www.youtube.com/watch?v=8GPy_UMV-08", title: "The Wallis product for pi, proved geometrically", kind: "video", lang: "en", minutes: 25, fit: "part", note: "The Wallis product for π.", accessed: "2026-11-15" },
      { source: "mathologer", url: "https://www.youtube.com/watch?v=Lk_QF_hcM8A", title: "Pi is IRRATIONAL: animation of a gorgeous proof", kind: "video", lang: "en", minutes: 23, fit: "part", note: "A proof that π is irrational.", accessed: "2026-11-15" },
    ],
    "c|ana:power-series": [
      { source: "trefor", url: "https://www.youtube.com/watch?v=XHoRBh4hQNU", title: "Power Series & Intervals of Convergence", kind: "video", lang: "en", minutes: 9.5, fit: "main", accessed: "2026-11-15" },
    ],
    "c|ana:residue": [
      { source: "mathemaniac", url: "https://www.youtube.com/watch?v=EyBDtUtyshk", title: "Complex integration, Cauchy and residue theorems | Essence of Complex Analysis #6", kind: "video", lang: "en", minutes: 41, fit: "part", note: "Residues and the residue theorem in the last part.", accessed: "2026-11-15" },
    ],
    "c|ana:riemann-integral": [
      { source: "3blue1brown", url: "https://www.youtube.com/watch?v=rfG8ce4nNh0", title: "Integration and the fundamental theorem of calculus | Chapter 8, Essence of calculus", kind: "video", lang: "en", minutes: 21, fit: "main", accessed: "2026-11-15" },
      { source: "3blue1brown", url: "https://www.youtube.com/watch?v=WUvTyaaNkzM", title: "The essence of calculus", kind: "video", lang: "en", minutes: 17, fit: "part", note: "First chapter of the series, which introduces derivative and integral together.", accessed: "2026-11-15" },
    ],
    "c|ana:riemann-surface": [
      { source: "welchlabs", url: "https://www.youtube.com/watch?v=4MmSZrAlqKc", title: "Imaginary Numbers Are Real [Part 13: Riemann Surfaces]", kind: "video", lang: "en", minutes: 14, fit: "main", accessed: "2026-11-15" },
    ],
    "c|ana:series": [
      { source: "numberphile", url: "https://www.youtube.com/watch?v=Jwtn5_d2YCs", title: "Infinite Series - Numberphile", kind: "video", lang: "en", minutes: 9.5, fit: "main", accessed: "2026-11-15" },
    ],
    "c|ana:taylor-polynomial": [
      { source: "3blue1brown", url: "https://www.youtube.com/watch?v=3d6DsjIBzJ4", title: "Taylor series | Chapter 11, Essence of calculus", kind: "video", lang: "en", minutes: 22, fit: "main", accessed: "2026-11-15" },
    ],
    "c|ana:trigonometric-functions": [
      { source: "setosa", url: "https://setosa.io/ev/sine-and-cosine/", title: "Sine and Cosine explained visually", kind: "interactive", lang: "en", fit: "main", accessed: "2026-11-15" },
    ],
    "c|ana:uniform-continuity": [
      { source: "michaelpenn", url: "https://www.youtube.com/watch?v=gioaYgOQ3AQ", title: "Real Analysis | Intro to uniform continuity.", kind: "video", lang: "en", minutes: 14, fit: "main", accessed: "2026-11-15" },
    ],
    "c|ana:weierstrass-p-function": [
      { source: "visualinsight", url: "https://blogs.ams.org/visualinsight/2014/01/15/weierstrass-elliptic-function/", title: "Weierstrass Elliptic Function", kind: "visual", lang: "en", fit: "main", accessed: "2026-11-15" },
    ],
    "c|ana:winding-number": [
      { source: "3blue1brown", url: "https://www.youtube.com/watch?v=b7FxPsqfkOY", title: "Winding numbers and domain coloring", kind: "video", lang: "en", minutes: 23, fit: "main", accessed: "2026-11-15" },
    ],
    "c|ant:algebraic-integer": [
      { source: "aleph0", url: "https://www.youtube.com/watch?v=4m_EaWA08H0", title: "Algebraic number theory - an illustrated guide | Is 5 a prime number?", kind: "video", lang: "en", minutes: 21, fit: "part", note: "Rings of algebraic integers and how primes factor in them.", accessed: "2026-11-15" },
    ],
    "c|ant:algebraic-number": [
      { source: "visualinsight", url: "https://blogs.ams.org/visualinsight/2013/09/01/algebraic-numbers/", title: "Algebraic Numbers", kind: "visual", lang: "en", fit: "main", accessed: "2026-11-15" },
    ],
    "c|ant:p-adic-integers": [
      { source: "visualinsight", url: "https://blogs.ams.org/visualinsight/2014/10/01/2-adic-integers/", title: "2-adic Integers", kind: "visual", lang: "en", fit: "part", note: "The picture shows the 2-adic integers, the case p = 2.", accessed: "2026-11-15" },
    ],
    "c|ant:p-adic-numbers": [
      { source: "veritasium", url: "https://www.youtube.com/watch?v=tRaq4aYPzCc", title: "What happens if you just keep squaring?", kind: "video", lang: "en", minutes: 33, fit: "main", accessed: "2026-11-15" },
      { source: "some", url: "https://www.youtube.com/watch?v=3gyHKCDq1YA", title: "1 Billion is Tiny in an Alternate Universe: Introduction to p-adic Numbers", kind: "video", lang: "en", fit: "main", accessed: "2026-11-15" },
    ],
    "c|ant:root-of-unity": [
      { source: "eddiewoo", url: "https://www.youtube.com/watch?v=m45ypgAZ734", title: "Roots of Unity (1 of 2: Evaluating the cube roots)", kind: "video", lang: "en", minutes: 13, fit: "main", accessed: "2026-11-15" },
    ],
    "c|apt:bernstein-polynomial": [
      { source: "some", url: "https://www.youtube.com/watch?v=aVwxzDHniEw", title: "The Beauty of Bézier Curves", kind: "video", lang: "en", fit: "part", note: "Bézier curves, which are built from Bernstein polynomials.", accessed: "2026-11-15" },
    ],
    "c|apt:laplace-transform": [
      { source: "3blue1brown", url: "https://www.youtube.com/watch?v=j0wJBEZdwLs", title: "But what is a Laplace Transform?", kind: "video", lang: "en", minutes: 35, fit: "main", accessed: "2026-11-15" },
      { source: "3blue1brown", url: "https://www.youtube.com/watch?v=FE-hM1kRK4Y", title: "Why Laplace transforms are so useful", kind: "video", lang: "en", minutes: 23, fit: "main", accessed: "2026-11-15" },
    ],
    "c|apt:paradoxical-decomposition": [
      { source: "vsauce", url: "https://www.youtube.com/watch?v=s86-Z-CbaHA", title: "The Banach–Tarski Paradox", kind: "video", lang: "en", minutes: 24, fit: "main", accessed: "2026-11-15" },
    ],
    "c|apt:z-transform": [
      { source: "zachstar", url: "https://www.youtube.com/watch?v=hewTwm5P0Gg", title: "The Mathematics of Signal Processing | The z-transform, discrete signals, and more", kind: "video", lang: "en", minutes: 30, fit: "main", accessed: "2026-11-15" },
    ],
    "c|ar:dirichlet-character": [
      { source: "3blue1brown", url: "https://www.youtube.com/watch?v=EK32jo7i5LQ", title: "Why do prime numbers make these spirals? | Dirichlet’s theorem and pi approximations", kind: "video", lang: "en", minutes: 22, fit: "part", note: "Characters modulo n as the tool that separates the residue classes.", accessed: "2026-11-15" },
    ],
    "c|ar:euler-product": [
      { source: "mathologer", url: "https://www.youtube.com/watch?v=LFwSIdLSosI", title: "Euler’s Pi Prime Product  and Riemann’s Zeta Function", kind: "video", lang: "en", minutes: 15, fit: "main", accessed: "2026-11-15" },
      { source: "trefor", url: "https://www.youtube.com/watch?v=u7BadbVwnl4", title: "This equation blew my mind // Euler Product Formula", kind: "video", lang: "en", minutes: 17, fit: "main", accessed: "2026-11-15" },
    ],
    "c|ar:modular-form": [
      { source: "aleph0", url: "https://www.youtube.com/watch?v=grzFM5XciAY", title: "Elliptic Curves and Modular Forms | The Proof of Fermat’s Last Theorem", kind: "video", lang: "en", minutes: 10, fit: "part", note: "Modular forms as one half of the modularity statement.", accessed: "2026-11-15" },
    ],
    "c|ar:prime-gap": [
      { source: "numberphile", url: "https://www.youtube.com/watch?v=oax6t6Of2WY", title: "The Biggest Gaps Between Primes - Numberphile", kind: "video", lang: "en", minutes: 11, fit: "main", accessed: "2026-11-15" },
      { source: "standupmaths", url: "https://www.youtube.com/watch?v=SMsTXQYgbiQ", title: "Exploring the mysteries of the Prime (gaps!) Line.", kind: "video", lang: "en", minutes: 22, fit: "main", accessed: "2026-11-15" },
    ],
    "c|ar:riemann-zeta": [
      { source: "3blue1brown", url: "https://www.youtube.com/watch?v=sD0NjbwqlYw", title: "But what is the Riemann zeta function? Visualizing analytic continuation", kind: "video", lang: "en", minutes: 22, fit: "main", accessed: "2026-11-15" },
      { source: "mathologer", url: "https://www.youtube.com/watch?v=LFwSIdLSosI", title: "Euler’s Pi Prime Product  and Riemann’s Zeta Function", kind: "video", lang: "en", minutes: 15, fit: "main", accessed: "2026-11-15" },
    ],
    "c|bio:logistic-equation": [
      { source: "veritasium", url: "https://www.youtube.com/watch?v=ovJcsL7vyrk", title: "This equation will change how you see the world (the logistic map)", kind: "video", lang: "en", minutes: 19, fit: "part", note: "The discrete logistic map, the counterpart of the logistic equation.", accessed: "2026-11-15" },
    ],
    "c|ca:characteristic": [
      { source: "michaelpenn", url: "https://www.youtube.com/watch?v=FhaFewKyp-Q", title: "Abstract Algebra | The characteristic of a ring.", kind: "video", lang: "en", minutes: 10, fit: "main", accessed: "2026-11-15" },
    ],
    "c|ca:commutative-ring": [
      { source: "numberphile", url: "https://www.youtube.com/watch?v=1oqqpqaDgfI", title: "Lord of the Commutative Rings - Numberphile", kind: "video", lang: "en", minutes: 32, fit: "main", accessed: "2026-11-15" },
    ],
    "c|ca:fraction-field": [
      { source: "michaelpenn", url: "https://www.youtube.com/watch?v=KoPSC93Ts8I", title: "Abstract Algebra | The field of fractions of an integral domain.", kind: "video", lang: "en", minutes: 30, fit: "main", accessed: "2026-11-15" },
    ],
    "c|ca:ideal": [
      { source: "michaelpenn", url: "https://www.youtube.com/watch?v=rB4qn3qX-fo", title: "Abstract Algebra | The motivation for the definition of an ideal.", kind: "video", lang: "en", minutes: 15, fit: "main", accessed: "2026-11-15" },
    ],
    "c|ca:principal-ideal": [
      { source: "michaelpenn", url: "https://www.youtube.com/watch?v=7cG8bbsT7tE", title: "Abstract Algebra | Introduction to Principal Ideal Domains (PIDs)", kind: "video", lang: "en", minutes: 18, fit: "part", note: "Principal ideals are defined on the way to principal ideal domains.", accessed: "2026-11-15" },
    ],
    "c|cc:busy-beaver": [
      { source: "quanta", url: "https://www.youtube.com/watch?v=rmx3FBPzDuk", title: "Busy Beaver: The Hardest Game in Computer Science", kind: "video", lang: "en", minutes: 12, fit: "main", accessed: "2026-11-15" },
      { source: "polylog", url: "https://www.youtube.com/watch?v=kMHCl2PGloQ", title: "BB(5) = 47,176,870", kind: "video", lang: "en", minutes: 20, fit: "main", accessed: "2026-11-15" },
    ],
    "c|cc:class-np": [
      { source: "quanta", url: "https://www.youtube.com/watch?v=pQsdygaYcE4", title: "P vs NP Explained: Computer Science's Biggest Puzzle", kind: "video", lang: "en", minutes: 20, fit: "part", note: "The classes P and NP in the account of the P versus NP problem.", accessed: "2026-11-15" },
    ],
    "c|cc:class-p": [
      { source: "quanta", url: "https://www.youtube.com/watch?v=pQsdygaYcE4", title: "P vs NP Explained: Computer Science's Biggest Puzzle", kind: "video", lang: "en", minutes: 20, fit: "part", note: "The class P is explained as one side of the question P versus NP.", accessed: "2026-11-15" },
    ],
    "c|cc:kolmogorov-complexity": [
      { source: "trefor", url: "https://www.youtube.com/watch?v=baf_iPT7lqI", title: "Intro to Kolmogorov Complexity", kind: "video", lang: "en", minutes: 22, fit: "main", accessed: "2026-11-15" },
    ],
    "c|cc:np-complete": [
      { source: "quanta", url: "https://www.youtube.com/watch?v=pQsdygaYcE4", title: "P vs NP Explained: Computer Science's Biggest Puzzle", kind: "video", lang: "en", minutes: 20, fit: "part", note: "NP-completeness in the account of the P versus NP problem.", accessed: "2026-11-15" },
    ],
    "c|cc:traveling-salesman-problem": [
      { source: "mathigon", url: "https://mathigon.org/course/graph-theory/travelling-salesman", title: "The Travelling Salesman Problem – Graphs and Networks", kind: "interactive", lang: "en", fit: "main", accessed: "2026-11-15" },
    ],
    "c|cc:turing-machine": [
      { source: "quanta", url: "https://www.youtube.com/watch?v=Wcg06obKCrw", title: "What is a Turing Machine?", kind: "video", lang: "en", minutes: 3.0, fit: "main", accessed: "2026-11-15" },
    ],
    "c|co:bernoulli-number": [
      { source: "numberphile", url: "https://www.youtube.com/watch?v=83NFR7JDlww", title: "Faulhaber's Fabulous Formula (and Bernoulli Numbers) - Numberphile", kind: "video", lang: "en", minutes: 15, fit: "main", accessed: "2026-11-15" },
    ],
    "c|co:binomial-coefficient": [
      { source: "standupmaths", url: "https://www.youtube.com/watch?v=Pcgvv6T_bD8", title: "Matt Explains: Binomial Coefficients [featuring: choose function, pascal's triangle]", kind: "video", lang: "en", minutes: 12, fit: "main", accessed: "2026-11-15" },
    ],
    "c|co:catalan-number": [
      { source: "numberphile", url: "https://www.youtube.com/watch?v=fczN0BCx0xs", title: "Catalan Numbers - Numberphile", kind: "video", lang: "en", minutes: 13, fit: "main", accessed: "2026-11-15" },
      { source: "mathemaniac", url: "https://www.youtube.com/watch?v=Rz01xHKrz8k", title: "Catalan numbers are not in Catalan | DDC #2", kind: "video", lang: "en", minutes: 11, fit: "main", accessed: "2026-11-15" },
      { source: "visualinsight", url: "https://blogs.ams.org/visualinsight/2015/07/15/dyck-words/", title: "Dyck Words", kind: "visual", lang: "en", fit: "part", note: "The picture shows the 14 Dyck words of length 8, which the Catalan numbers count.", accessed: "2026-11-15" },
    ],
    "c|co:dehn-invariant": [
      { source: "numberphile", url: "https://www.youtube.com/watch?v=eYfpSAxGakI", title: "The Dehn Invariant - Numberphile", kind: "video", lang: "en", minutes: 16, fit: "main", accessed: "2026-11-15" },
    ],
    "c|co:derangement": [
      { source: "numberphile", url: "https://www.youtube.com/watch?v=pbXg5EI5t4c", title: "Derangements - Numberphile", kind: "video", lang: "en", minutes: 8.6, fit: "main", accessed: "2026-11-15" },
    ],
    "c|co:domino-tiling": [
      { source: "vcubingx", url: "https://www.youtube.com/watch?v=Y-gDWLQFE4g", title: "Domino Tiling and Graph Theory", kind: "video", lang: "en", minutes: 19, fit: "main", accessed: "2026-11-15" },
      { source: "mathologer", url: "https://www.youtube.com/watch?v=Yy7Q8IWNfHM", title: "The ARCTIC CIRCLE THEOREM or Why do physicists play dominoes?", kind: "video", lang: "en", minutes: 52, fit: "part", note: "Domino tilings of the Aztec diamond.", accessed: "2026-11-15" },
    ],
    "c|co:factorial": [
      { source: "numberphile", url: "https://www.youtube.com/watch?v=Mfk_L4Nx2ZI", title: "Zero Factorial - Numberphile", kind: "video", lang: "en", minutes: 7.6, fit: "part", note: "Why 0! is 1.", accessed: "2026-11-15" },
    ],
    "c|co:generating-function": [
      { source: "3blue1brown", url: "https://www.youtube.com/watch?v=bOXCLR3Wric", title: "Olympiad level counting  (Generating functions)", kind: "video", lang: "en", minutes: 35, fit: "main", accessed: "2026-11-15" },
    ],
    "c|co:hook-length": [
      { source: "numberphile", url: "https://www.youtube.com/watch?v=vgZhrEs4tuk", title: "Shapes and Hook Numbers - Numberphile", kind: "video", lang: "en", minutes: 9.1, fit: "main", accessed: "2026-11-15" },
    ],
    "c|co:integer-partition": [
      { source: "numberphile", url: "https://www.youtube.com/watch?v=NjCIq58rZ8I", title: "Partitions - Numberphile", kind: "video", lang: "en", minutes: 12, fit: "main", accessed: "2026-11-15" },
    ],
    "c|co:latin-square": [
      { source: "numberphile", url: "https://www.youtube.com/watch?v=qu04xLNrk94", title: "Euler Squares - Numberphile", kind: "video", lang: "en", minutes: 15, fit: "part", note: "Pairs of orthogonal Latin squares.", accessed: "2026-11-15" },
    ],
    "c|co:simplicial-complex": [
      { source: "pbsinfiniteseries", url: "https://www.youtube.com/watch?v=rlI1KOo1gp4", title: "Simplicial Complexes - Your Brain as Math Part 2 | Infinite Series", kind: "video", lang: "en", minutes: 8.5, fit: "main", accessed: "2026-11-15" },
    ],
    "c|co:sphere-packing": [
      { source: "numberphile", url: "https://www.youtube.com/watch?v=CROeIGfr3gs", title: "The Best Way to Pack Spheres - Numberphile", kind: "video", lang: "en", minutes: 12, fit: "main", accessed: "2026-11-15" },
      { source: "standupmaths", url: "https://www.youtube.com/watch?v=3inLMXcetUA", title: "Calculating the optimal sphere packing density: with oranges", kind: "video", lang: "en", minutes: 23, fit: "main", accessed: "2026-11-15" },
    ],
    "c|cs:neural-network": [
      { source: "3blue1brown", url: "https://www.youtube.com/watch?v=aircAruvnKk", title: "But what is a neural network? | Deep learning chapter 1", kind: "video", lang: "en", minutes: 19, fit: "main", accessed: "2026-11-15" },
    ],
    "c|cs:zero-knowledge-proof": [
      { source: "numberphile2", url: "https://www.youtube.com/watch?v=5ovdoxnfFVc", title: "Zero Knowledge Proof (with Avi Wigderson)  - Numberphile", kind: "video", lang: "en", minutes: 34, fit: "main", accessed: "2026-11-15" },
    ],
    "c|ct:isomorphism": [
      { source: "epicmathtime", url: "https://www.youtube.com/watch?v=ZPbYriK_gCs", title: "What does isomorphic mean? What is an isomorphism?", kind: "video", lang: "en", minutes: 13, fit: "main", accessed: "2026-11-15" },
    ],
    "c|cv:brachistochrone-problem": [
      { source: "3blue1brown", url: "https://www.youtube.com/watch?v=Cld0p3a43fU", title: "The Brachistochrone, with Steven Strogatz", kind: "video", lang: "en", minutes: 16, fit: "main", accessed: "2026-11-15" },
      { source: "vsauce", url: "https://www.youtube.com/watch?v=skvnj67YGmw", title: "The Brachistochrone", kind: "video", lang: "en", minutes: 26, fit: "main", accessed: "2026-11-15" },
    ],
    "c|de:airy-equation": [
      { source: "trefor", url: "https://www.youtube.com/watch?v=R5A1VaaIGZE", title: "How to use SERIES to solve DIFFERENTIAL EQUATIONS example: Airy's Equation y''-xy=0", kind: "video", lang: "en", minutes: 13, fit: "main", accessed: "2026-11-15" },
    ],
    "c|de:green-function": [
      { source: "mathemaniac", url: "https://www.youtube.com/watch?v=ism2SfZgFJg", title: "Green's functions: the genius way to solve DEs", kind: "video", lang: "en", minutes: 23, fit: "main", accessed: "2026-11-15" },
    ],
    "c|de:heat-equation": [
      { source: "3blue1brown", url: "https://www.youtube.com/watch?v=ToIXSwZ1pJU", title: "Solving the heat equation | DE3", kind: "video", lang: "en", minutes: 14, fit: "main", accessed: "2026-11-15" },
      { source: "3blue1brown", url: "https://www.youtube.com/watch?v=ly4S0oi3Yz8", title: "But what is a partial differential equation?  | DE2", kind: "video", lang: "en", minutes: 18, fit: "main", accessed: "2026-11-15" },
      { source: "pbsinfiniteseries", url: "https://www.youtube.com/watch?v=NHucpzbD600", title: "The Heat Equation + Special Announcement! | Infinite Series", kind: "video", lang: "en", minutes: 11, fit: "main", accessed: "2026-11-15" },
      { source: "tomrocksmaths", url: "https://www.youtube.com/watch?v=l6spigOZCOs", title: "Oxford Calculus: How to Solve the Heat Equation", kind: "video", lang: "en", minutes: 35, fit: "main", accessed: "2026-11-15" },
    ],
    "c|de:navier-stokes-equations": [
      { source: "numberphile", url: "https://www.youtube.com/watch?v=ERBVFcutl3M", title: "Navier-Stokes Equations - Numberphile", kind: "video", lang: "en", minutes: 21, fit: "main", accessed: "2026-11-15" },
      { source: "quanta", url: "https://www.youtube.com/watch?v=PsWR1rQEWYo", title: "Why Navier-Stokes Pushes Math and Physics to the Edge", kind: "video", lang: "en", minutes: 14, fit: "main", accessed: "2026-11-15" },
      { source: "aleph0", url: "https://www.youtube.com/watch?v=XoefjJdFq6k", title: "Navier Stokes Equation | A Million-Dollar Question in Fluid Mechanics", kind: "video", lang: "en", minutes: 7.1, fit: "main", accessed: "2026-11-15" },
      { source: "vcubingx", url: "https://www.youtube.com/watch?v=Ra7aQlenTb8", title: "The million dollar equation (Navier-Stokes equations)", kind: "video", lang: "en", minutes: 8.1, fit: "main", accessed: "2026-11-15" },
    ],
    "c|de:ordinary-differential-equation": [
      { source: "3blue1brown", url: "https://www.youtube.com/watch?v=p_di4Zn4wz4", title: "Differential equations, a tourist's guide | DE1", kind: "video", lang: "en", minutes: 27, fit: "main", accessed: "2026-11-15" },
    ],
    "c|de:partial-differential-equation": [
      { source: "3blue1brown", url: "https://www.youtube.com/watch?v=ly4S0oi3Yz8", title: "But what is a partial differential equation?  | DE2", kind: "video", lang: "en", minutes: 18, fit: "main", accessed: "2026-11-15" },
    ],
    "c|de:regular-singular-point": [
      { source: "michaelpenn", url: "https://www.youtube.com/watch?v=N7Mw5d3MVj8", title: "Differential Equations | Definition of a regular singular point.", kind: "video", lang: "en", minutes: 4.3, fit: "main", accessed: "2026-11-15" },
    ],
    "c|de:schrodinger-equation": [
      { source: "welchlabs", url: "https://www.youtube.com/watch?v=uVKMY-WTrVo", title: "What is the i really doing in Schrödinger's equation?", kind: "video", lang: "en", minutes: 25, fit: "main", accessed: "2026-11-15" },
    ],
    "c|de:wave-equation": [
      { source: "tomrocksmaths", url: "https://www.youtube.com/watch?v=sf52Q-vMJQc", title: "Equations Stripped: Wave Equation", kind: "video", lang: "en", minutes: 12, fit: "main", accessed: "2026-11-15" },
    ],
    "c|de:wronskian": [
      { source: "trefor", url: "https://www.youtube.com/watch?v=4z5aL3aGVQs", title: "Linear Independence of Functions & The Wronskian", kind: "video", lang: "en", minutes: 10.0, fit: "main", accessed: "2026-11-15" },
    ],
    "c|dio:abc-triple": [
      { source: "standupmaths", url: "https://www.youtube.com/watch?v=ueEOHk1UzrA", title: "Find your own ABC Conjecture Triple", kind: "video", lang: "en", minutes: 28, fit: "main", accessed: "2026-11-15" },
      { source: "numberphile", url: "https://www.youtube.com/watch?v=RkBl7WKzzRw", title: "abc Conjecture - Numberphile", kind: "video", lang: "en", minutes: 6.7, fit: "part", note: "Triples a + b = c and their quality, with the conjecture.", accessed: "2026-11-15" },
    ],
    "c|dio:egyptian-fraction": [
      { source: "numberphile", url: "https://www.youtube.com/watch?v=aVUUbNbQkbQ", title: "Egyptian Fractions and the Greedy Algorithm - Numberphile", kind: "video", lang: "en", minutes: 9.8, fit: "main", accessed: "2026-11-15" },
    ],
    "c|dio:hasse-principle": [
      { source: "numberphile2", url: "https://www.youtube.com/watch?v=d6nUVa8EtlU", title: "Hasse Principle - Numberphile", kind: "video", lang: "en", minutes: 8.7, fit: "main", accessed: "2026-11-15" },
    ],
    "c|dio:irrational-number": [
      { source: "mathologer", url: "https://www.youtube.com/watch?v=D6AFxJdJYW4", title: "Irrational Roots", kind: "video", lang: "en", minutes: 15, fit: "main", accessed: "2026-11-15" },
      { source: "numberphile", url: "https://www.youtube.com/watch?v=5TkIe60y2GI", title: "All the Numbers - Numberphile", kind: "video", lang: "en", minutes: 14, fit: "part", note: "Places the irrational numbers among the rational, algebraic and transcendental numbers.", accessed: "2026-11-15" },
    ],
    "c|dio:liouville-number": [
      { source: "mathologer", url: "https://www.youtube.com/watch?v=c9nUAXUSuII", title: "Liouville's number, the easiest transcendental and its clones (corrected reupload)", kind: "video", lang: "en", minutes: 21, fit: "main", accessed: "2026-11-15" },
    ],
    "c|dio:pythagorean-triple": [
      { source: "3blue1brown", url: "https://www.youtube.com/watch?v=QJYmyhnaaek", title: "All possible pythagorean triples, visualized", kind: "video", lang: "en", minutes: 15, fit: "main", accessed: "2026-11-15" },
    ],
    "c|dio:transcendental-number": [
      { source: "mathologer", url: "https://www.youtube.com/watch?v=3xyYs_eQTUc", title: "Transcendental numbers powered by Cantor's infinities", kind: "video", lang: "en", minutes: 17, fit: "main", accessed: "2026-11-15" },
      { source: "numberphile", url: "https://www.youtube.com/watch?v=seUU2bZtfgM", title: "Transcendental Numbers - Numberphile", kind: "video", lang: "en", minutes: 14, fit: "main", accessed: "2026-11-15" },
      { source: "mathologer", url: "https://www.youtube.com/watch?v=WyoH_vgiqXM", title: "The PROOF: e and pi are transcendental", kind: "video", lang: "en", minutes: 37, fit: "part", note: "Proofs that e and π are transcendental.", accessed: "2026-11-15" },
    ],
    "c|ds:feigenbaum-constants": [
      { source: "numberphile", url: "https://www.youtube.com/watch?v=ETrYE4MdoLQ", title: "The Feigenbaum Constant (4.669)  - Numberphile", kind: "video", lang: "en", minutes: 19, fit: "main", accessed: "2026-11-15" },
    ],
    "c|ds:fixed-point": [
      { source: "vsauce", url: "https://www.youtube.com/watch?v=csInNn6pfT4", title: "Fixed Points", kind: "video", lang: "en", minutes: 16, fit: "main", accessed: "2026-11-15" },
    ],
    "c|ds:julia-set": [
      { source: "mathigon", url: "https://mathigon.org/course/fractals/mandelbrot", title: "The Mandelbrot Set – Fractals", kind: "interactive", lang: "en", fit: "part", note: "The chapter builds Julia sets before it comes to the Mandelbrot set.", accessed: "2026-11-15" },
    ],
    "c|ds:logistic-map": [
      { source: "veritasium", url: "https://www.youtube.com/watch?v=ovJcsL7vyrk", title: "This equation will change how you see the world (the logistic map)", kind: "video", lang: "en", minutes: 19, fit: "main", accessed: "2026-11-15" },
    ],
    "c|ds:mandelbrot-set": [
      { source: "3blue1brown", url: "https://www.youtube.com/watch?v=LqbZpur38nw", title: "Beyond the Mandelbrot set, an intro to holomorphic dynamics", kind: "video", lang: "en", minutes: 28, fit: "main", accessed: "2026-11-15" },
      { source: "numberphile", url: "https://www.youtube.com/watch?v=NGMRB4O922I", title: "The Mandelbrot Set - Numberphile", kind: "video", lang: "en", minutes: 9.2, fit: "main", accessed: "2026-11-15" },
      { source: "numberphile", url: "https://www.youtube.com/watch?v=FFftmWSzgmk", title: "What's so special about the Mandelbrot Set? - Numberphile", kind: "video", lang: "en", minutes: 17, fit: "main", accessed: "2026-11-15" },
      { source: "quanta", url: "https://www.youtube.com/watch?v=u9GAnW8xFJY", title: "Decoding Math’s Famed Fractal: The Mandelbrot Set", kind: "video", lang: "en", minutes: 8.1, fit: "main", accessed: "2026-11-15" },
      { source: "mathigon", url: "https://mathigon.org/course/fractals/mandelbrot", title: "The Mandelbrot Set – Fractals", kind: "interactive", lang: "en", fit: "main", accessed: "2026-11-15" },
    ],
    "c|ds:sensitive-dependence": [
      { source: "mathigon", url: "https://mathigon.org/course/chaos/introduction", title: "Chaos Theory", kind: "interactive", lang: "en", fit: "part", note: "The chapter introduces the butterfly effect.", accessed: "2026-11-15" },
    ],
    "c|ent:amicable-numbers": [
      { source: "numberphile", url: "https://www.youtube.com/watch?v=fUSZBVYZdKY", title: "220 and 284 (Amicable Numbers) - Numberphile", kind: "video", lang: "en", minutes: 3.7, fit: "main", accessed: "2026-11-15" },
    ],
    "c|ent:congruence": [
      { source: "michaelpenn", url: "https://www.youtube.com/watch?v=QjTMbspAjsw", title: "Number Theory | Congruence Modulo n -- Definition and Examples", kind: "video", lang: "en", minutes: 6.7, fit: "main", accessed: "2026-11-15" },
    ],
    "c|ent:euler-phi": [
      { source: "michaelpenn", url: "https://www.youtube.com/watch?v=74Bb7FfGZGc", title: "Euler's Totient Function -- Number Theory 13", kind: "video", lang: "en", minutes: 35, fit: "main", accessed: "2026-11-15" },
    ],
    "c|ent:fermat-prime": [
      { source: "numberphile2", url: "https://www.youtube.com/watch?v=oYlB5lUGlbw", title: "Heptadecagon and Fermat Primes (the math bit) - Numberphile", kind: "video", lang: "en", minutes: 12, fit: "part", note: "Fermat primes and the regular polygons that can be constructed.", accessed: "2026-11-15" },
    ],
    "c|ent:fermat-pseudoprime": [
      { source: "mathologer", url: "https://www.youtube.com/watch?v=_9fbBSxhkuA", title: "Fermat’s HUGE little theorem, pseudoprimes and Futurama", kind: "video", lang: "en", minutes: 19, fit: "part", note: "Pseudoprimes are the numbers that pass the test of Fermat's little theorem without being prime.", accessed: "2026-11-15" },
    ],
    "c|ent:fibonacci-number": [
      { source: "mathigon", url: "https://mathigon.org/course/sequences/fibonacci", title: "Fibonacci Numbers – Sequences and Patterns", kind: "interactive", lang: "en", fit: "main", accessed: "2026-11-15" },
    ],
    "c|ent:gcd": [
      { source: "michaelpenn", url: "https://www.youtube.com/watch?v=VEDl5n2CGuo", title: "The Greatest Common Divisor -- Number Theory 4", kind: "video", lang: "en", minutes: 17, fit: "main", accessed: "2026-11-15" },
      { source: "mathigon", url: "https://mathigon.org/course/divisibility/gcf", title: "Greatest Common Factors – Divisibility and Primes", kind: "interactive", lang: "en", fit: "main", accessed: "2026-11-15" },
    ],
    "c|ent:golden-ratio": [
      { source: "mathologer", url: "https://www.youtube.com/watch?v=ubHVK71F01M", title: "The golden ratio spiral: visual infinite descent", kind: "video", lang: "en", minutes: 22, fit: "main", accessed: "2026-11-15" },
      { source: "numberphile", url: "https://www.youtube.com/watch?v=sj8Sg8qnjOg", title: "The Golden Ratio (why it is so irrational) - Numberphile", kind: "video", lang: "en", minutes: 15, fit: "main", accessed: "2026-11-15" },
      { source: "anotherroof", url: "https://www.youtube.com/watch?v=kFMiYPlxALg", title: "That's Not How the Golden Ratio Works", kind: "video", lang: "en", minutes: 31, fit: "main", accessed: "2026-11-15" },
      { source: "comboclass", url: "https://www.youtube.com/watch?v=cmziKiMmfl4", title: "The Amazing Mathematics of the Golden Ratio", kind: "video", lang: "en", minutes: 18, fit: "main", accessed: "2026-11-15" },
    ],
    "c|ent:legendre-symbol": [
      { source: "michaelpenn", url: "https://www.youtube.com/watch?v=eKjjAr4EvmU", title: "Number Theory | The Legendre Symbol and Euler's Criterion", kind: "video", lang: "en", minutes: 10, fit: "main", accessed: "2026-11-15" },
    ],
    "c|ent:mersenne-number": [
      { source: "numberphile", url: "https://www.youtube.com/watch?v=PLL0mo5rHhk", title: "31 and Mersenne Primes - Numberphile", kind: "video", lang: "en", minutes: 6.6, fit: "main", accessed: "2026-11-15" },
      { source: "numberphile", url: "https://www.youtube.com/watch?v=T0xKHwQH-4I", title: "Perfect Numbers and Mersenne Primes - Numberphile", kind: "video", lang: "en", minutes: 7.4, fit: "part", note: "Mersenne primes and their link to the perfect numbers.", accessed: "2026-11-15" },
    ],
    "c|ent:mersenne-prime": [
      { source: "numberphile", url: "https://www.youtube.com/watch?v=PLL0mo5rHhk", title: "31 and Mersenne Primes - Numberphile", kind: "video", lang: "en", minutes: 6.6, fit: "main", accessed: "2026-11-15" },
      { source: "numberphile", url: "https://www.youtube.com/watch?v=T0xKHwQH-4I", title: "Perfect Numbers and Mersenne Primes - Numberphile", kind: "video", lang: "en", minutes: 7.4, fit: "main", accessed: "2026-11-15" },
      { source: "standupmaths", url: "https://www.youtube.com/watch?v=zsyGRDrDfbI", title: "New largest prime number found! See all 41,024,320 digits.", kind: "video", lang: "en", minutes: 10, fit: "part", note: "The largest known prime, a Mersenne prime, and how it was found.", accessed: "2026-11-15" },
    ],
    "c|ent:natural-number": [
      { source: "pbsinfiniteseries", url: "https://www.youtube.com/watch?v=3gBoP8jZ1Is", title: "What Does It Mean to Be a Number? (The Peano Axioms) | Infinite Series", kind: "video", lang: "en", minutes: 11, fit: "main", accessed: "2026-11-15" },
      { source: "pbsinfiniteseries", url: "https://www.youtube.com/watch?v=S4zfmcTC5bM", title: "What are Numbers Made of? | Infinite Series", kind: "video", lang: "en", minutes: 15, fit: "part", note: "Builds the natural numbers from sets.", accessed: "2026-11-15" },
    ],
    "c|ent:perfect-number": [
      { source: "numberphile", url: "https://www.youtube.com/watch?v=T0xKHwQH-4I", title: "Perfect Numbers and Mersenne Primes - Numberphile", kind: "video", lang: "en", minutes: 7.4, fit: "main", accessed: "2026-11-15" },
      { source: "numberphile", url: "https://www.youtube.com/watch?v=q8n15q1v4Xo", title: "Perfect Number Proof - Numberphile", kind: "video", lang: "en", minutes: 14, fit: "main", accessed: "2026-11-15" },
    ],
    "c|ent:prime-factorization": [
      { source: "michaelpenn", url: "https://www.youtube.com/watch?v=VkhJp2Ue_r0", title: "Number Theory | Fundamental Theorem of Arithmetic", kind: "video", lang: "en", minutes: 13, fit: "part", note: "Proof that the factorization into primes exists and is unique.", accessed: "2026-11-15" },
    ],
    "c|ent:prime-number": [
      { source: "mathigon", url: "https://mathigon.org/course/divisibility/primes", title: "Prime Numbers – Divisibility and Primes", kind: "interactive", lang: "en", fit: "main", accessed: "2026-11-15" },
    ],
    "c|ent:quadratic-residue": [
      { source: "mathologer", url: "https://www.youtube.com/watch?v=X63MWZIN3gM", title: "Why did they prove this amazing theorem in 200 different ways? Quadratic Reciprocity MASTERCLASS", kind: "video", lang: "en", minutes: 57, fit: "part", note: "Quadratic residues as the subject of the reciprocity law.", accessed: "2026-11-15" },
    ],
    "c|ent:residue-class-ring": [
      { source: "tomrocksmaths", url: "https://www.youtube.com/watch?v=5OjZWSdxlU0", title: "How does Modular Arithmetic work?", kind: "video", lang: "en", minutes: 11, fit: "main", accessed: "2026-11-15" },
      { source: "zachstar", url: "https://www.youtube.com/watch?v=lJ3CD9M3nEQ", title: "This completely changed the way I see numbers | Modular Arithmetic Visually Explained", kind: "video", lang: "en", minutes: 21, fit: "main", accessed: "2026-11-15" },
    ],
    "c|ent:twin-primes": [
      { source: "numberphile", url: "https://www.youtube.com/watch?v=QKHKD8bRAro", title: "Twin Prime Conjecture - Numberphile", kind: "video", lang: "en", minutes: 18, fit: "main", accessed: "2026-11-15" },
      { source: "numberphile", url: "https://www.youtube.com/watch?v=n4gmYjyI3vo", title: "Twin Proofs for Twin Primes - Numberphile", kind: "video", lang: "en", minutes: 15, fit: "main", accessed: "2026-11-15" },
    ],
    "c|ent:unit-group-mod-n": [
      { source: "michaelpenn", url: "https://www.youtube.com/watch?v=J0I3yq-gdnQ", title: "Abstract Algebra | Group of Units modulo n", kind: "video", lang: "en", minutes: 9.0, fit: "main", accessed: "2026-11-15" },
    ],
    "c|fa:inner-product-space": [
      { source: "tomrocksmaths", url: "https://www.youtube.com/watch?v=ywjA25xFuew", title: "Oxford Linear Algebra: Inner Product Space", kind: "video", lang: "en", minutes: 34, fit: "main", accessed: "2026-11-15" },
    ],
    "c|fnt:linear-congruential-generator": [
      { source: "eddiewoo", url: "https://www.youtube.com/watch?v=PtEivGPxwAI", title: "Random Numbers (2 of 2: Linear Congruential Generator)", kind: "video", lang: "en", minutes: 13, fit: "main", accessed: "2026-11-15" },
    ],
    "c|fnt:primality-test": [
      { source: "numberphile", url: "https://www.youtube.com/watch?v=HvMSRWTE2mI", title: "Fool-Proof Test for Primes - Numberphile", kind: "video", lang: "en", minutes: 3.7, fit: "main", accessed: "2026-11-15" },
    ],
    "c|ft:finite-field": [
      { source: "numberphile", url: "https://www.youtube.com/watch?v=FCczHiXPVcA", title: "Finite Fields & Return of The Parker Square - Numberphile", kind: "video", lang: "en", minutes: 17, fit: "main", accessed: "2026-11-15" },
    ],
    "c|ga:isomorphism": [
      { source: "epicmathtime", url: "https://www.youtube.com/watch?v=ZPbYriK_gCs", title: "What does isomorphic mean? What is an isomorphism?", kind: "video", lang: "en", minutes: 13, fit: "main", accessed: "2026-11-15" },
    ],
    "c|ga:modular-lattice": [
      { source: "visualinsight", url: "https://blogs.ams.org/visualinsight/2016/01/01/free-modular-lattice-on-3-generators/", title: "Free Modular Lattice on 3 Generators", kind: "visual", lang: "en", fit: "part", note: "The picture shows the free modular lattice on three generators, which has 28 elements.", accessed: "2026-11-15" },
    ],
    "c|gal:galois-extension": [
      { source: "aleph0", url: "https://www.youtube.com/watch?v=9aUsTlBjspE", title: "The Insolvability of the Quintic", kind: "video", lang: "en", minutes: 10, fit: "part", note: "The Galois group of a polynomial, used to show that the quintic is not solvable.", accessed: "2026-11-15" },
    ],
    "c|geo:conic-section": [
      { source: "mathigon", url: "https://mathigon.org/course/circles/conic-sections", title: "Conic Sections – Circles and Pi", kind: "interactive", lang: "en", fit: "main", accessed: "2026-11-15" },
    ],
    "c|geo:constructible-number": [
      { source: "mathigon", url: "https://mathigon.org/course/euclidean-geometry/construction", title: "Ruler and Compass Construction – Euclidean Geometry", kind: "interactive", lang: "en", fit: "part", note: "The chapter carries out constructions with ruler and compass, from which the constructible numbers arise.", accessed: "2026-11-15" },
    ],
    "c|geo:cross-ratio": [
      { source: "numberphile", url: "https://www.youtube.com/watch?v=ffvojZONF_A", title: "The Cross Ratio - Numberphile", kind: "video", lang: "en", minutes: 16, fit: "main", accessed: "2026-11-15" },
    ],
    "c|geo:curve-curvature": [
      { source: "mathemaniac", url: "https://www.youtube.com/watch?v=UYiAlYlSwBo", title: "The clever way curvature is described in math", kind: "video", lang: "en", minutes: 16, fit: "main", accessed: "2026-11-15" },
    ],
    "c|geo:curve-of-constant-width": [
      { source: "numberphile", url: "https://www.youtube.com/watch?v=cUCSSJwO3GU", title: "Shapes and Solids of Constant Width - Numberphile", kind: "video", lang: "en", minutes: 9.5, fit: "main", accessed: "2026-11-15" },
    ],
    "c|geo:cyclic-quadrilateral": [
      { source: "eddiewoo", url: "https://www.youtube.com/watch?v=IIXLmg_6zKc", title: "Cyclic Quadrilateral Properties", kind: "video", lang: "en", minutes: 5.3, fit: "main", accessed: "2026-11-15" },
    ],
    "c|geo:ellipse": [
      { source: "standupmaths", url: "https://www.youtube.com/watch?v=5nW3nJhBHL0", title: "Why is there no equation for the perimeter of an ellipse‽", kind: "video", lang: "en", minutes: 21, fit: "part", note: "The perimeter of an ellipse and the formulas that approximate it.", accessed: "2026-11-15" },
    ],
    "c|geo:frenet-frame": [
      { source: "trefor", url: "https://www.youtube.com/watch?v=VIqA8U9ozIA", title: "Torsion: How curves twist in space, and the TNB or Frenet Frame", kind: "video", lang: "en", minutes: 11, fit: "main", accessed: "2026-11-15" },
    ],
    "c|geo:gaussian-curvature": [
      { source: "mathemaniac", url: "https://www.youtube.com/watch?v=UYiAlYlSwBo", title: "The clever way curvature is described in math", kind: "video", lang: "en", minutes: 16, fit: "main", accessed: "2026-11-15" },
    ],
    "c|geo:hyperbola": [
      { source: "eddiewoo", url: "https://www.youtube.com/watch?v=FIPFHS7rkU0", title: "Introduction to the Hyperbola (1 of 2: Mathematical Modelling)", kind: "video", lang: "en", minutes: 12, fit: "main", accessed: "2026-11-15" },
    ],
    "c|geo:hyperbolic-plane": [
      { source: "visualinsight", url: "https://blogs.ams.org/visualinsight/2014/07/15/73-tiling/", title: "{7,3} Tiling", kind: "visual", lang: "en", fit: "part", note: "The picture shows the tiling of the hyperbolic plane by regular heptagons, three at each vertex.", accessed: "2026-11-15" },
    ],
    "c|geo:minimal-surface": [
      { source: "visualinsight", url: "https://blogs.ams.org/visualinsight/2013/11/01/enneper-surface/", title: "Enneper Surface", kind: "visual", lang: "en", fit: "part", note: "The picture shows Enneper's surface, one example of a minimal surface.", accessed: "2026-11-15" },
    ],
    "c|geo:platonic-solid": [
      { source: "numberphile", url: "https://www.youtube.com/watch?v=gVzu1_12FUc", title: "5 Platonic Solids - Numberphile", kind: "video", lang: "en", minutes: 6.6, fit: "main", accessed: "2026-11-15" },
      { source: "mathigon", url: "https://mathigon.org/course/polyhedra/platonic", title: "Platonic Solids – Polygons and Polyhedra", kind: "interactive", lang: "en", fit: "main", accessed: "2026-11-15" },
      { source: "standupmaths", url: "https://www.youtube.com/watch?v=oTWeuyDMgwo", title: "The Five Compound Platonic Solids", kind: "video", lang: "en", minutes: 15, fit: "part", note: "The five compounds of Platonic solids.", accessed: "2026-11-15" },
    ],
    "c|geo:ricci-flow": [
      { source: "numberphile", url: "https://www.youtube.com/watch?v=hwOCqA9Xw6A", title: "Ricci Flow - Numberphile", kind: "video", lang: "en", minutes: 15, fit: "main", accessed: "2026-11-15" },
      { source: "aleph0", url: "https://www.youtube.com/watch?v=PwRl5W-whTs", title: "Poincare Conjecture and Ricci Flow | A Million Dollar Problem in Topology", kind: "video", lang: "en", minutes: 8.4, fit: "main", accessed: "2026-11-15" },
    ],
    "c|gm:evolutionarily-stable-strategy": [
      { source: "veritasium", url: "https://www.youtube.com/watch?v=mUxt--mMjwA", title: "Evolutionarily Stable Strategies ft. Richard Dawkins", kind: "video", lang: "en", minutes: 4.5, fit: "main", accessed: "2026-11-15" },
    ],
    "c|gm:nim": [
      { source: "standupmaths", url: "https://www.youtube.com/watch?v=9KABcmczPdg", title: "The Unbeatable Game from the 60s: Dr NIM", kind: "video", lang: "en", minutes: 12, fit: "main", accessed: "2026-11-15" },
    ],
    "c|gr:cayley-graph": [
      { source: "groupexplorer", url: "https://nathancarter.github.io/group-explorer/index.html", title: "Group Explorer 3.0", kind: "interactive", lang: "en", fit: "part", note: "Tool that draws the Cayley diagrams of the finite groups of its library.", accessed: "2026-11-15" },
    ],
    "c|gr:eulerian-circuit": [
      { source: "mathigon", url: "https://mathigon.org/course/graph-theory/bridges", title: "The Bridges of Königsberg – Graphs and Networks", kind: "interactive", lang: "en", fit: "main", accessed: "2026-11-15" },
    ],
    "c|gr:graph": [
      { source: "trefor", url: "https://www.youtube.com/watch?v=C7YrMRdLkqo", title: "Intro to Graph Theory | Definitions & Ex: 7 Bridges of Konigsberg", kind: "video", lang: "en", minutes: 5.9, fit: "main", accessed: "2026-11-15" },
    ],
    "c|gr:perfect-graph": [
      { source: "numberphile2", url: "https://www.youtube.com/watch?v=C4Zr4cOVm9g", title: "Perfect Graphs - Numberphile", kind: "video", lang: "en", minutes: 9.9, fit: "main", accessed: "2026-11-15" },
    ],
    "c|gr:petersen-graph": [
      { source: "visualinsight", url: "https://blogs.ams.org/visualinsight/2015/07/01/petersen-graph/", title: "Petersen Graph", kind: "visual", lang: "en", fit: "main", accessed: "2026-11-15" },
    ],
    "c|gr:planar-graph": [
      { source: "numberphile", url: "https://www.youtube.com/watch?v=xBkTIp6ajAg", title: "Planar Graphs - Numberphile", kind: "video", lang: "en", minutes: 16, fit: "main", accessed: "2026-11-15" },
      { source: "mathigon", url: "https://mathigon.org/course/graph-theory/planar-graphs", title: "Planar Graphs – Graphs and Networks", kind: "interactive", lang: "en", fit: "main", accessed: "2026-11-15" },
      { source: "3blue1brown", url: "https://www.youtube.com/watch?v=-9OUyo8NFZg", title: "Euler's Formula and Graph Duality", kind: "video", lang: "en", minutes: 7.5, fit: "part", note: "Euler's formula for planar graphs through the dual graph.", accessed: "2026-11-15" },
    ],
    "c|gt:alternating-group": [
      { source: "michaelpenn", url: "https://www.youtube.com/watch?v=pbxoRV133-k", title: "Abstract Algebra | The Alternating Group", kind: "video", lang: "en", minutes: 10, fit: "main", accessed: "2026-11-15" },
    ],
    "c|gt:conjugacy-class": [
      { source: "mathemaniac", url: "https://www.youtube.com/watch?v=0ob1m4XnVwQ", title: "Chapter 4: Conjugation, normal subgroups and simple groups | Essence of Group Theory", kind: "video", lang: "en", minutes: 12, fit: "main", accessed: "2026-11-15" },
      { source: "mathemaniac", url: "https://www.youtube.com/watch?v=B-WI8JZR140", title: "Icosahedral symmetry - conjugacy classes and simplicity", kind: "video", lang: "en", minutes: 12, fit: "part", note: "The conjugacy classes of the icosahedral group.", accessed: "2026-11-15" },
    ],
    "c|gt:coset": [
      { source: "michaelpenn", url: "https://www.youtube.com/watch?v=Jyfpf6Dl4pw", title: "Abstract Algebra | Coset equality.", kind: "video", lang: "en", minutes: 11, fit: "main", accessed: "2026-11-15" },
    ],
    "c|gt:dihedral-group": [
      { source: "michaelpenn", url: "https://www.youtube.com/watch?v=Lml-jQmOHvU", title: "Abstract Algebra | The dihedral group", kind: "video", lang: "en", minutes: 17, fit: "main", accessed: "2026-11-15" },
    ],
    "c|gt:direct-product": [
      { source: "michaelpenn", url: "https://www.youtube.com/watch?v=ako25Pghxa8", title: "Abstract Algebra | Direct product of groups.", kind: "video", lang: "en", minutes: 13, fit: "main", accessed: "2026-11-15" },
    ],
    "c|gt:group": [
      { source: "3blue1brown", url: "https://www.youtube.com/watch?v=mH0oCDa74tE", title: "Group theory, abstraction, and the 196,883-dimensional monster", kind: "video", lang: "en", minutes: 22, fit: "main", accessed: "2026-11-15" },
      { source: "some", url: "https://www.youtube.com/watch?v=KufsL2VgELo", title: "What is Group Theory? — Group Theory Ep. 1", kind: "video", lang: "en", fit: "main", accessed: "2026-11-15" },
      { source: "mathigon", url: "https://mathigon.org/course/transformations/symmetry-groups", title: "Symmetry Groups and Wallpapers – Transformations and Symmetry", kind: "interactive", lang: "en", fit: "part", note: "The chapter introduces groups as the symmetries of a figure.", accessed: "2026-11-15" },
      { source: "groupexplorer", url: "https://nathancarter.github.io/group-explorer/index.html", title: "Group Explorer 3.0", kind: "interactive", lang: "en", fit: "part", note: "Tool that shows finite groups through Cayley diagrams, multiplication tables and cycle graphs.", accessed: "2026-11-15" },
    ],
    "c|gt:group-action": [
      { source: "mathemaniac", url: "https://www.youtube.com/watch?v=sNX3txN9zc4", title: "Chapter 7: Group actions, symmetric group and Cayley’s theorem | Essence of Group Theory", kind: "video", lang: "en", minutes: 11, fit: "main", accessed: "2026-11-15" },
      { source: "mathemaniac", url: "https://www.youtube.com/watch?v=BfgMdi0OkPU", title: "Chapter 2: Orbit-Stabiliser Theorem | Essence of Group Theory", kind: "video", lang: "en", minutes: 12, fit: "part", note: "Orbits and stabilisers of an action.", accessed: "2026-11-15" },
    ],
    "c|gt:homomorphism": [
      { source: "michaelpenn", url: "https://www.youtube.com/watch?v=WOz_2NOpw9I", title: "Abstract Algebra | Group homomorphisms", kind: "video", lang: "en", minutes: 17, fit: "main", accessed: "2026-11-15" },
    ],
    "c|gt:isomorphism": [
      { source: "epicmathtime", url: "https://www.youtube.com/watch?v=ZPbYriK_gCs", title: "What does isomorphic mean? What is an isomorphism?", kind: "video", lang: "en", minutes: 13, fit: "main", accessed: "2026-11-15" },
    ],
    "c|gt:monster-group": [
      { source: "3blue1brown", url: "https://www.youtube.com/watch?v=mH0oCDa74tE", title: "Group theory, abstraction, and the 196,883-dimensional monster", kind: "video", lang: "en", minutes: 22, fit: "main", accessed: "2026-11-15" },
      { source: "numberphile", url: "https://www.youtube.com/watch?v=jsSeoGpiWsw", title: "Monster Group (John Conway) - Numberphile", kind: "video", lang: "en", minutes: 16, fit: "main", accessed: "2026-11-15" },
      { source: "numberphile", url: "https://www.youtube.com/watch?v=xOCe5HUObD4", title: "Life, Death and the Monster (John Conway) - Numberphile", kind: "video", lang: "en", minutes: 9.1, fit: "main", accessed: "2026-11-15" },
    ],
    "c|gt:normal-subgroup": [
      { source: "mathemaniac", url: "https://www.youtube.com/watch?v=0ob1m4XnVwQ", title: "Chapter 4: Conjugation, normal subgroups and simple groups | Essence of Group Theory", kind: "video", lang: "en", minutes: 12, fit: "main", accessed: "2026-11-15" },
    ],
    "c|gt:orbit": [
      { source: "mathemaniac", url: "https://www.youtube.com/watch?v=BfgMdi0OkPU", title: "Chapter 2: Orbit-Stabiliser Theorem | Essence of Group Theory", kind: "video", lang: "en", minutes: 12, fit: "main", accessed: "2026-11-15" },
    ],
    "c|gt:permutation": [
      { source: "mathologer", url: "https://www.youtube.com/watch?v=w0mxdo5ur_A", title: "The parity of permutations and the Futurama theorem", kind: "video", lang: "en", minutes: 22, fit: "part", note: "The parity of a permutation.", accessed: "2026-11-15" },
      { source: "michaelpenn", url: "https://www.youtube.com/watch?v=tT2Uhfh0doI", title: "Abstract Algebra | The symmetric group and cycle notation.", kind: "video", lang: "en", minutes: 18, fit: "part", note: "Permutations as elements of the symmetric group, in cycle notation.", accessed: "2026-11-15" },
    ],
    "c|gt:quotient-group": [
      { source: "mathemaniac", url: "https://www.youtube.com/watch?v=N11vOq3h9XQ", title: "Chapter 5: Quotient groups | Essence of Group Theory", kind: "video", lang: "en", minutes: 13, fit: "main", accessed: "2026-11-15" },
    ],
    "c|gt:sign": [
      { source: "mathologer", url: "https://www.youtube.com/watch?v=w0mxdo5ur_A", title: "The parity of permutations and the Futurama theorem", kind: "video", lang: "en", minutes: 22, fit: "main", accessed: "2026-11-15" },
      { source: "mathologer", url: "https://www.youtube.com/watch?v=rUiulWItECQ", title: "Parity of permutations, impossible puzzles and the magical determinant", kind: "video", lang: "en", minutes: 39, fit: "main", accessed: "2026-11-15" },
    ],
    "c|gt:sporadic-group": [
      { source: "anotherroof", url: "https://www.youtube.com/watch?v=dxRf3vHbuoA", title: "Why Do Sporadic Groups Exist?", kind: "video", lang: "en", minutes: 33, fit: "main", accessed: "2026-11-15" },
    ],
    "c|gt:stabilizer": [
      { source: "mathemaniac", url: "https://www.youtube.com/watch?v=BfgMdi0OkPU", title: "Chapter 2: Orbit-Stabiliser Theorem | Essence of Group Theory", kind: "video", lang: "en", minutes: 12, fit: "main", accessed: "2026-11-15" },
    ],
    "c|gt:subgroup": [
      { source: "mathemaniac", url: "https://www.youtube.com/watch?v=fkJCpOwYgxo", title: "Chapter 3: Lagrange's theorem, Subgroups and Cosets | Essence of Group Theory", kind: "video", lang: "en", minutes: 14, fit: "main", accessed: "2026-11-15" },
    ],
    "c|gt:symmetric-group": [
      { source: "michaelpenn", url: "https://www.youtube.com/watch?v=tT2Uhfh0doI", title: "Abstract Algebra | The symmetric group and cycle notation.", kind: "video", lang: "en", minutes: 18, fit: "main", accessed: "2026-11-15" },
      { source: "mathemaniac", url: "https://www.youtube.com/watch?v=sNX3txN9zc4", title: "Chapter 7: Group actions, symmetric group and Cayley’s theorem | Essence of Group Theory", kind: "video", lang: "en", minutes: 11, fit: "part", note: "The symmetric group as the group in which every action lives.", accessed: "2026-11-15" },
    ],
    "c|ha:homology": [
      { source: "aleph0", url: "https://www.youtube.com/watch?v=5xLe77iTHuQ", title: "What is algebraic topology?", kind: "video", lang: "en", minutes: 15, fit: "part", note: "Homology as the count of holes, within an overview of algebraic topology.", accessed: "2026-11-15" },
    ],
    "c|it:diffie-hellman-key-exchange": [
      { source: "pbsinfiniteseries", url: "https://www.youtube.com/watch?v=ESPT_36pUFc", title: "The Mathematics of Diffie-Hellman Key Exchange | Infinite Series", kind: "video", lang: "en", minutes: 14, fit: "main", accessed: "2026-11-15" },
    ],
    "c|it:entropy": [
      { source: "3blue1brown", url: "https://www.youtube.com/watch?v=l6DKRf-fAAM", title: "Reinventing Entropy | Compression is Intelligence Part 1", kind: "video", lang: "en", minutes: 32, fit: "main", accessed: "2026-11-15" },
      { source: "3blue1brown", url: "https://www.youtube.com/watch?v=v68zYyaEmEA", title: "Solving Wordle using information theory", kind: "video", lang: "en", minutes: 31, fit: "part", note: "Entropy as expected information, applied to a word game.", accessed: "2026-11-15" },
    ],
    "c|it:golay-code": [
      { source: "visualinsight", url: "https://blogs.ams.org/visualinsight/2015/12/01/golay-code/", title: "Golay Code", kind: "visual", lang: "en", fit: "main", accessed: "2026-11-15" },
    ],
    "c|it:hamming-code": [
      { source: "3blue1brown", url: "https://www.youtube.com/watch?v=X8jsijhllIA", title: "But what are Hamming codes? The origin of error correction", kind: "video", lang: "en", minutes: 20, fit: "main", accessed: "2026-11-15" },
    ],
    "c|it:hamming-distance": [
      { source: "3blue1brown", url: "https://www.youtube.com/watch?v=X8jsijhllIA", title: "But what are Hamming codes? The origin of error correction", kind: "video", lang: "en", minutes: 20, fit: "part", note: "Hamming codes, built on the distance between code words.", accessed: "2026-11-15" },
    ],
    "c|la:basis": [
      { source: "3blue1brown", url: "https://www.youtube.com/watch?v=k7RM-ot2NWY", title: "Linear combinations, span, and basis vectors | Chapter 2, Essence of linear algebra", kind: "video", lang: "en", minutes: 10.0, fit: "main", accessed: "2026-11-15" },
    ],
    "c|la:cross-product": [
      { source: "3blue1brown", url: "https://www.youtube.com/watch?v=eu6i7WJeinw", title: "Cross products | Chapter 10, Essence of linear algebra", kind: "video", lang: "en", minutes: 8.9, fit: "main", accessed: "2026-11-15" },
      { source: "trefor", url: "https://www.youtube.com/watch?v=xoeoGQ1Bzqc", title: "Geometrically Defining the Cross Product | Multivariable Calculus", kind: "video", lang: "en", minutes: 5.2, fit: "main", accessed: "2026-11-15" },
    ],
    "c|la:determinant": [
      { source: "3blue1brown", url: "https://www.youtube.com/watch?v=Ip3X9LOh2dk", title: "The determinant | Chapter 6, Essence of linear algebra", kind: "video", lang: "en", minutes: 10, fit: "main", accessed: "2026-11-15" },
    ],
    "c|la:eigenvalue": [
      { source: "3blue1brown", url: "https://www.youtube.com/watch?v=PFDu9oVAE-g", title: "Eigenvectors and eigenvalues | Chapter 14, Essence of linear algebra", kind: "video", lang: "en", minutes: 17, fit: "main", accessed: "2026-11-15" },
      { source: "setosa", url: "https://setosa.io/ev/eigenvectors-and-eigenvalues/", title: "Eigenvectors and Eigenvalues explained visually", kind: "interactive", lang: "en", fit: "main", accessed: "2026-11-15" },
    ],
    "c|la:eigenvector": [
      { source: "3blue1brown", url: "https://www.youtube.com/watch?v=PFDu9oVAE-g", title: "Eigenvectors and eigenvalues | Chapter 14, Essence of linear algebra", kind: "video", lang: "en", minutes: 17, fit: "main", accessed: "2026-11-15" },
      { source: "setosa", url: "https://setosa.io/ev/eigenvectors-and-eigenvalues/", title: "Eigenvectors and Eigenvalues explained visually", kind: "interactive", lang: "en", fit: "main", accessed: "2026-11-15" },
    ],
    "c|la:inner-product": [
      { source: "tomrocksmaths", url: "https://www.youtube.com/watch?v=ywjA25xFuew", title: "Oxford Linear Algebra: Inner Product Space", kind: "video", lang: "en", minutes: 34, fit: "main", accessed: "2026-11-15" },
      { source: "3blue1brown", url: "https://www.youtube.com/watch?v=LyGKycYT2v0", title: "Dot products and duality | Chapter 9, Essence of linear algebra", kind: "video", lang: "en", minutes: 14, fit: "part", note: "The dot product and its reading as a linear form.", accessed: "2026-11-15" },
    ],
    "c|la:linear-combination": [
      { source: "3blue1brown", url: "https://www.youtube.com/watch?v=k7RM-ot2NWY", title: "Linear combinations, span, and basis vectors | Chapter 2, Essence of linear algebra", kind: "video", lang: "en", minutes: 10.0, fit: "main", accessed: "2026-11-15" },
    ],
    "c|la:linear-independence": [
      { source: "3blue1brown", url: "https://www.youtube.com/watch?v=k7RM-ot2NWY", title: "Linear combinations, span, and basis vectors | Chapter 2, Essence of linear algebra", kind: "video", lang: "en", minutes: 10.0, fit: "part", note: "Linear dependence introduced with the span of vectors.", accessed: "2026-11-15" },
    ],
    "c|la:linear-kernel": [
      { source: "trefor", url: "https://www.youtube.com/watch?v=YQRioQ1XUck", title: "The Null Space & Column Space of a Matrix   | Algebraically & Geometrically", kind: "video", lang: "en", minutes: 11, fit: "main", accessed: "2026-11-15" },
      { source: "3blue1brown", url: "https://www.youtube.com/watch?v=uQhTuRlWMxw", title: "Inverse matrices, column space and null space | Chapter 7, Essence of linear algebra", kind: "video", lang: "en", minutes: 12, fit: "part", note: "The null space (kernel) comes in the last third.", accessed: "2026-11-15" },
    ],
    "c|la:linear-map": [
      { source: "3blue1brown", url: "https://www.youtube.com/watch?v=kYB8IZa5AuE", title: "Linear transformations and matrices | Chapter 3, Essence of linear algebra", kind: "video", lang: "en", minutes: 11, fit: "main", accessed: "2026-11-15" },
    ],
    "c|la:linear-system": [
      { source: "3blue1brown", url: "https://www.youtube.com/watch?v=uQhTuRlWMxw", title: "Inverse matrices, column space and null space | Chapter 7, Essence of linear algebra", kind: "video", lang: "en", minutes: 12, fit: "main", accessed: "2026-11-15" },
    ],
    "c|la:matrix": [
      { source: "3blue1brown", url: "https://www.youtube.com/watch?v=kYB8IZa5AuE", title: "Linear transformations and matrices | Chapter 3, Essence of linear algebra", kind: "video", lang: "en", minutes: 11, fit: "main", accessed: "2026-11-15" },
      { source: "3blue1brown", url: "https://www.youtube.com/watch?v=XkY2DOUCWMU", title: "Matrix multiplication as composition | Chapter 4, Essence of linear algebra", kind: "video", lang: "en", minutes: 10, fit: "part", note: "Matrix multiplication as the composition of linear maps.", accessed: "2026-11-15" },
    ],
    "c|la:matrix-eigenvalue": [
      { source: "3blue1brown", url: "https://www.youtube.com/watch?v=PFDu9oVAE-g", title: "Eigenvectors and eigenvalues | Chapter 14, Essence of linear algebra", kind: "video", lang: "en", minutes: 17, fit: "main", accessed: "2026-11-15" },
    ],
    "c|la:matrix-exponential": [
      { source: "3blue1brown", url: "https://www.youtube.com/watch?v=O85OWBJ2ayo", title: "How (and why) to raise e to the power of a matrix | DE6", kind: "video", lang: "en", minutes: 27, fit: "main", accessed: "2026-11-15" },
      { source: "numberphile", url: "https://www.youtube.com/watch?v=CHozRTwHInE", title: "A Number to the Power of a Matrix - Numberphile", kind: "video", lang: "en", minutes: 17, fit: "main", accessed: "2026-11-15" },
      { source: "michaelpenn", url: "https://www.youtube.com/watch?v=WSt9R66U6Po", title: "Differential Equations | The Matrix Exponential e^{tA}.", kind: "video", lang: "en", minutes: 14, fit: "main", accessed: "2026-11-15" },
    ],
    "c|la:matrix-trace": [
      { source: "mathemaniac", url: "https://www.youtube.com/watch?v=B2PJh2K-jdU", title: "Matrix trace isn't just summing the diagonal | Lie groups, algebras, brackets #5", kind: "video", lang: "en", minutes: 23, fit: "main", accessed: "2026-11-15" },
    ],
    "c|la:orthogonal-complement": [
      { source: "trefor", url: "https://www.youtube.com/watch?v=43b1ltFAwuc", title: "Orthogonal Decomposition Theorem Part 1: Defining the Orthogonal Complement", kind: "video", lang: "en", minutes: 4.0, fit: "main", accessed: "2026-11-15" },
    ],
    "c|la:similar-matrices": [
      { source: "trefor", url: "https://www.youtube.com/watch?v=jNtiENbAcFM", title: "Similar matrices have similar properties", kind: "video", lang: "en", minutes: 8.8, fit: "main", accessed: "2026-11-15" },
    ],
    "c|la:span": [
      { source: "3blue1brown", url: "https://www.youtube.com/watch?v=k7RM-ot2NWY", title: "Linear combinations, span, and basis vectors | Chapter 2, Essence of linear algebra", kind: "video", lang: "en", minutes: 10.0, fit: "main", accessed: "2026-11-15" },
    ],
    "c|la:tensor": [
      { source: "michaelpenn", url: "https://www.youtube.com/watch?v=K7f2pCQ3p3U", title: "What is a tensor anyway?? (from a mathematician)", kind: "video", lang: "en", minutes: 27, fit: "main", accessed: "2026-11-15" },
    ],
    "c|la:trace-of-endomorphism": [
      { source: "mathemaniac", url: "https://www.youtube.com/watch?v=B2PJh2K-jdU", title: "Matrix trace isn't just summing the diagonal | Lie groups, algebras, brackets #5", kind: "video", lang: "en", minutes: 23, fit: "main", accessed: "2026-11-15" },
    ],
    "c|la:transpose-matrix": [
      { source: "mathemaniac", url: "https://www.youtube.com/watch?v=g4ecBFmvAYU", title: "The deeper meaning of matrix transpose", kind: "video", lang: "en", minutes: 26, fit: "main", accessed: "2026-11-15" },
    ],
    "c|la:vector-space": [
      { source: "3blue1brown", url: "https://www.youtube.com/watch?v=TgKwz5Ikpc8", title: "Abstract vector spaces | Chapter 16, Essence of linear algebra", kind: "video", lang: "en", minutes: 17, fit: "main", accessed: "2026-11-15" },
      { source: "tomrocksmaths", url: "https://www.youtube.com/watch?v=draqOOUoWQM", title: "Oxford Linear Algebra: What is a Vector Space?", kind: "video", lang: "en", minutes: 30, fit: "main", accessed: "2026-11-15" },
      { source: "3blue1brown", url: "https://www.youtube.com/watch?v=fNk_zzaMoSs", title: "Vectors | Chapter 1, Essence of linear algebra", kind: "video", lang: "en", minutes: 9.9, fit: "part", note: "Vectors as arrows and as lists of numbers.", accessed: "2026-11-15" },
    ],
    "c|lie:exponential-map": [
      { source: "mathemaniac", url: "https://www.youtube.com/watch?v=9CBS5CAynBE", title: "Can we exponentiate d/dx? Vector (fields)? What is exp? | Lie groups, algebras, brackets #4", kind: "video", lang: "en", minutes: 30, fit: "main", accessed: "2026-11-15" },
    ],
    "c|lie:lie-algebra": [
      { source: "mathemaniac", url: "https://www.youtube.com/watch?v=gj4kvpy1eCE", title: "Lie algebras visualized: why are they defined like that? Why Jacobi identity?", kind: "video", lang: "en", minutes: 45, fit: "main", accessed: "2026-11-15" },
      { source: "mathemaniac", url: "https://www.youtube.com/watch?v=ZRca3Ggpy_g", title: "What is Lie theory? Here is the big picture. | Lie groups, algebras, brackets #3", kind: "video", lang: "en", minutes: 22, fit: "main", accessed: "2026-11-15" },
    ],
    "c|lie:lie-group": [
      { source: "mathemaniac", url: "https://www.youtube.com/watch?v=ZRca3Ggpy_g", title: "What is Lie theory? Here is the big picture. | Lie groups, algebras, brackets #3", kind: "video", lang: "en", minutes: 22, fit: "main", accessed: "2026-11-15" },
      { source: "mathemaniac", url: "https://www.youtube.com/watch?v=IlqVo3sJFLE", title: "Why study Lie theory? | Lie groups, algebras, brackets #1", kind: "video", lang: "en", minutes: 4.4, fit: "main", accessed: "2026-11-15" },
    ],
    "c|lie:octonions": [
      { source: "michaelpenn", url: "https://www.youtube.com/watch?v=ZC7YofZp-cw", title: "alternative algebra -- featuring the octonions!", kind: "video", lang: "en", minutes: 20, fit: "main", accessed: "2026-11-15" },
    ],
    "c|lie:universal-enveloping-algebra": [
      { source: "michaelpenn", url: "https://www.youtube.com/watch?v=T0qna3j8rsw", title: "The universal enveloping algebra", kind: "video", lang: "en", minutes: 29, fit: "main", accessed: "2026-11-15" },
    ],
    "c|lie:virasoro-algebra": [
      { source: "michaelpenn", url: "https://www.youtube.com/watch?v=u-umYsfju4w", title: "An algebra for string theory -- The Virasoro algebra.", kind: "video", lang: "en", minutes: 40, fit: "main", accessed: "2026-11-15" },
    ],
    "c|lie:witt-algebra": [
      { source: "michaelpenn", url: "https://www.youtube.com/watch?v=1MKTsHFE9aA", title: "One of the most important algebras -- The Witt Algebra", kind: "video", lang: "en", minutes: 37, fit: "main", accessed: "2026-11-15" },
    ],
    "c|lo:goedel-numbering": [
      { source: "numberphile", url: "https://www.youtube.com/watch?v=O4ndIDcDSGc", title: "Gödel's Incompleteness Theorem - Numberphile", kind: "video", lang: "en", minutes: 14, fit: "part", note: "The coding of statements by numbers in the proof of incompleteness.", accessed: "2026-11-15" },
    ],
    "c|mp:kepler-problem": [
      { source: "welchlabs", url: "https://www.youtube.com/watch?v=hBkmyJ3TE0g", title: "Kepler’s Impossible Equation", kind: "video", lang: "en", minutes: 23, fit: "part", note: "Kepler's equation for the position on the orbit.", accessed: "2026-11-15" },
    ],
    "c|mp:mass-gap": [
      { source: "tomrocksmaths", url: "https://www.youtube.com/watch?v=Ae9lTCUzJjE", title: "Yang Mills Mass Gap Hypothesis with Martin Hairer (2014 Fields Medal)", kind: "video", lang: "en", minutes: 26, fit: "main", accessed: "2026-11-15" },
    ],
    "c|mp:maxwell-equations": [
      { source: "3blue1brown", url: "https://www.youtube.com/watch?v=rB83DpBJQsE", title: "Divergence and curl:  The language of Maxwell's equations, fluid flow, and more", kind: "video", lang: "en", minutes: 16, fit: "part", note: "Divergence and curl, the two operations in which the equations are written.", accessed: "2026-11-15" },
    ],
    "c|mp:schrodinger-equation": [
      { source: "welchlabs", url: "https://www.youtube.com/watch?v=uVKMY-WTrVo", title: "What is the i really doing in Schrödinger's equation?", kind: "video", lang: "en", minutes: 25, fit: "main", accessed: "2026-11-15" },
    ],
    "c|num:fast-fourier-transform": [
      { source: "veritasium", url: "https://www.youtube.com/watch?v=nmgFG7PUHfo", title: "The Most Underrated Algorithm", kind: "video", lang: "en", minutes: 27, fit: "main", accessed: "2026-11-15" },
    ],
    "c|num:newton-method": [
      { source: "eddiewoo", url: "https://www.youtube.com/watch?v=j6ikEASjbWE", title: "Newton's Method (1 of 2: How does it work?)", kind: "video", lang: "en", minutes: 13, fit: "main", accessed: "2026-11-15" },
      { source: "3blue1brown", url: "https://www.youtube.com/watch?v=LOulCFdVOGY", title: "Newton’s Fractal is beautiful", kind: "video", lang: "en", minutes: 3.0, fit: "part", note: "Newton's method in the complex plane and the fractal of its basins.", accessed: "2026-11-15" },
    ],
    "c|num:trapezoidal-rule": [
      { source: "eddiewoo", url: "https://www.youtube.com/watch?v=v9WR7mKKLtM", title: "Trapezoidal Rule: Basic Form", kind: "video", lang: "en", minutes: 8.9, fit: "main", accessed: "2026-11-15" },
    ],
    "c|opt:condorcet-winner": [
      { source: "pbsinfiniteseries", url: "https://www.youtube.com/watch?v=HoAnYQZrNrQ", title: "Voting Systems and the Condorcet Paradox | Infinite Series", kind: "video", lang: "en", minutes: 12, fit: "part", note: "Condorcet's method of voting and the paradox that a Condorcet winner need not exist.", accessed: "2026-11-15" },
    ],
    "c|opt:gradient-descent": [
      { source: "3blue1brown", url: "https://www.youtube.com/watch?v=IHZwWFHWa-w", title: "Gradient descent, how neural networks learn | Deep Learning Chapter 2", kind: "video", lang: "en", minutes: 21, fit: "main", accessed: "2026-11-15" },
      { source: "trefor", url: "https://www.youtube.com/watch?v=fXQXE96r4AY", title: "Intro to Gradient Descent || Optimizing High-Dimensional Equations", kind: "video", lang: "en", minutes: 11, fit: "main", accessed: "2026-11-15" },
    ],
    "c|opt:linear-program": [
      { source: "trefor", url: "https://www.youtube.com/watch?v=K7TL5NMlKIk", title: "Intro to Linear Programming", kind: "video", lang: "en", minutes: 14, fit: "main", accessed: "2026-11-15" },
    ],
    "c|opt:stable-matching": [
      { source: "mathologer", url: "https://www.youtube.com/watch?v=EQXiGwC3LO8", title: "Sex and Marriage Theorems", kind: "video", lang: "en", minutes: 21, fit: "part", note: "The stable marriage problem beside Hall's marriage theorem.", accessed: "2026-11-15" },
    ],
    "c|pr:binomial-distribution": [
      { source: "3blue1brown", url: "https://www.youtube.com/watch?v=8idr1WZ1A7Q", title: "Binomial distributions | Probabilities of probabilities, part 1", kind: "video", lang: "en", minutes: 13, fit: "main", accessed: "2026-11-15" },
    ],
    "c|pr:conditional-probability": [
      { source: "trefor", url: "https://www.youtube.com/watch?v=ibINrxJLvlM", title: "Intro to Conditional Probability", kind: "video", lang: "en", minutes: 6.2, fit: "main", accessed: "2026-11-15" },
      { source: "eddiewoo", url: "https://www.youtube.com/watch?v=Kf6vht0-Boc", title: "Conditional Probability (1 of 4: Establishing foundations)", kind: "video", lang: "en", minutes: 9.9, fit: "main", accessed: "2026-11-15" },
      { source: "setosa", url: "https://setosa.io/ev/conditional-probability/", title: "Conditional probability explained visually", kind: "interactive", lang: "en", fit: "main", accessed: "2026-11-15" },
      { source: "seeingtheory", url: "https://seeing-theory.brown.edu/compound-probability/index.html", title: "Seeing Theory - Compound Probability", kind: "interactive", lang: "en", fit: "part", note: "The section \"Conditional Probability\" of the chapter.", accessed: "2026-11-15" },
    ],
    "c|pr:covariance": [
      { source: "seeingtheory", url: "https://seeing-theory.brown.edu/regression-analysis/index.html", title: "Seeing Theory - Regression Analysis", kind: "interactive", lang: "en", fit: "part", note: "The section \"Correlation\" of the chapter.", accessed: "2026-11-15" },
    ],
    "c|pr:expectation": [
      { source: "eddiewoo", url: "https://www.youtube.com/watch?v=a9vcTvaBqfs", title: "Discrete Random Variables (1 of 3: Expected value & median)", kind: "video", lang: "en", minutes: 9.6, fit: "main", accessed: "2026-11-15" },
      { source: "seeingtheory", url: "https://seeing-theory.brown.edu/basic-probability/index.html", title: "Seeing Theory - Basic Probability", kind: "interactive", lang: "en", fit: "part", note: "The section \"Expectation\" of the chapter.", accessed: "2026-11-15" },
    ],
    "c|pr:independence": [
      { source: "eddiewoo", url: "https://www.youtube.com/watch?v=uTdMans65jc", title: "Independent Events (1 of 2: Thinking symbolically)", kind: "video", lang: "en", minutes: 11, fit: "main", accessed: "2026-11-15" },
    ],
    "c|pr:markov-chain": [
      { source: "pbsinfiniteseries", url: "https://www.youtube.com/watch?v=63HHmjlh794", title: "Can a Chess Piece Explain Markov Chains? | Infinite Series", kind: "video", lang: "en", minutes: 13, fit: "main", accessed: "2026-11-15" },
      { source: "veritasium", url: "https://www.youtube.com/watch?v=KZeIEiBrT_w", title: "The Strange Math That Predicts (Almost) Anything", kind: "video", lang: "en", minutes: 33, fit: "main", accessed: "2026-11-15" },
      { source: "setosa", url: "https://setosa.io/ev/markov-chains/", title: "Markov Chains explained visually", kind: "interactive", lang: "en", fit: "main", accessed: "2026-11-15" },
      { source: "mathemaniac", url: "https://www.youtube.com/watch?v=iH2kATv49rc", title: "Random walks in 2D and 3D are fundamentally different (Markov chains approach)", kind: "video", lang: "en", minutes: 18, fit: "part", note: "Random walks on lattices as Markov chains, recurrent in the plane and transient in space.", accessed: "2026-11-15" },
    ],
    "c|pr:martingale": [
      { source: "numberphile", url: "https://www.youtube.com/watch?v=zTsRGQj6VT4", title: "Gambling with the Martingale Strategy - Numberphile", kind: "video", lang: "en", minutes: 19, fit: "part", note: "The betting strategy that gave martingales their name.", accessed: "2026-11-15" },
    ],
    "c|pr:normal-distribution": [
      { source: "3blue1brown", url: "https://www.youtube.com/watch?v=cy8r7WSuT1I", title: "Why π is in the normal distribution (beyond integral tricks)", kind: "video", lang: "en", minutes: 25, fit: "main", accessed: "2026-11-15" },
      { source: "3blue1brown", url: "https://www.youtube.com/watch?v=d_qvLDhkg00", title: "A pretty reason why Gaussian + Gaussian = Gaussian", kind: "video", lang: "en", minutes: 13, fit: "part", note: "Sums of independent normal variables are normal.", accessed: "2026-11-15" },
    ],
    "c|pr:poisson-process": [
      { source: "mathemaniac", url: "https://www.youtube.com/watch?v=rBIQmwaoZfs", title: "Queuing theory and Poisson process", kind: "video", lang: "en", minutes: 25, fit: "main", accessed: "2026-11-15" },
    ],
    "c|pr:probability-density": [
      { source: "3blue1brown", url: "https://www.youtube.com/watch?v=ZA4JkHKZM50", title: "Why “probability of 0” does not mean “impossible” | Probabilities of probabilities, part 2", kind: "video", lang: "en", minutes: 10, fit: "main", accessed: "2026-11-15" },
      { source: "eddiewoo", url: "https://www.youtube.com/watch?v=SzvmOs-JF7s", title: "Probability Density Functions (1 of 7: Meeting the conditions)", kind: "video", lang: "en", minutes: 7.3, fit: "main", accessed: "2026-11-15" },
    ],
    "c|pr:probability-space": [
      { source: "pbsinfiniteseries", url: "https://www.youtube.com/watch?v=-6HxjiW_KwA", title: "Making Probability Mathematical | Infinite Series", kind: "video", lang: "en", minutes: 14, fit: "part", note: "Kolmogorov's axioms as the definition of a probability space.", accessed: "2026-11-15" },
    ],
    "c|pr:random-variable": [
      { source: "seeingtheory", url: "https://seeing-theory.brown.edu/probability-distributions/index.html", title: "Seeing Theory - Probability Distributions", kind: "interactive", lang: "en", fit: "part", note: "The section \"Random Variables\" of the chapter.", accessed: "2026-11-15" },
    ],
    "c|pr:simple-random-walk": [
      { source: "pbsinfiniteseries", url: "https://www.youtube.com/watch?v=stgYW6M5o4k", title: "What is a Random Walk? | Infinite Series", kind: "video", lang: "en", minutes: 13, fit: "main", accessed: "2026-11-15" },
      { source: "mathemaniac", url: "https://www.youtube.com/watch?v=iH2kATv49rc", title: "Random walks in 2D and 3D are fundamentally different (Markov chains approach)", kind: "video", lang: "en", minutes: 18, fit: "main", accessed: "2026-11-15" },
    ],
    "c|pr:variance": [
      { source: "eddiewoo", url: "https://www.youtube.com/watch?v=tzKggWvbACc", title: "Variance (1 of 4: Introducing the formulas)", kind: "video", lang: "en", minutes: 11, fit: "main", accessed: "2026-11-15" },
      { source: "seeingtheory", url: "https://seeing-theory.brown.edu/basic-probability/index.html", title: "Seeing Theory - Basic Probability", kind: "interactive", lang: "en", fit: "part", note: "The section \"Variance\" of the chapter.", accessed: "2026-11-15" },
    ],
    "c|st:cardinal-number": [
      { source: "standupmaths", url: "https://www.youtube.com/watch?v=pSSsZLTMDq0", title: "Ordinals vs Cardinals (and how many algebraic numbers are there?)", kind: "video", lang: "en", minutes: 10, fit: "main", accessed: "2026-11-15" },
    ],
    "c|st:cardinality": [
      { source: "trefor", url: "https://www.youtube.com/watch?v=-P1zMabaQi8", title: "Power Sets and the Cardinality of the Continuum", kind: "video", lang: "en", minutes: 15, fit: "part", note: "Power sets and the cardinality of the continuum.", accessed: "2026-11-15" },
    ],
    "c|st:complex-number": [
      { source: "3blue1brown", url: "https://www.youtube.com/watch?v=5PcpBw5Hbwo", title: "Complex number fundamentals | Ep. 3 Lockdown live math", kind: "video", lang: "en", minutes: 82, fit: "main", accessed: "2026-11-15" },
      { source: "mathemaniac", url: "https://www.youtube.com/watch?v=Rju2g-sExng", title: "What are complex numbers? | Essence of complex analysis #2", kind: "video", lang: "en", minutes: 32, fit: "main", accessed: "2026-11-15" },
    ],
    "c|st:continuum": [
      { source: "trefor", url: "https://www.youtube.com/watch?v=-P1zMabaQi8", title: "Power Sets and the Cardinality of the Continuum", kind: "video", lang: "en", minutes: 15, fit: "main", accessed: "2026-11-15" },
    ],
    "c|st:countable-set": [
      { source: "numberphile", url: "https://www.youtube.com/watch?v=elvOZm0d4H0", title: "Infinity is bigger than you think - Numberphile", kind: "video", lang: "en", minutes: 8.0, fit: "part", note: "Countable and uncountable infinite sets.", accessed: "2026-11-15" },
      { source: "veritasium", url: "https://www.youtube.com/watch?v=OxGsU8oIWjY", title: "How An Infinite Hotel Ran Out Of Room", kind: "video", lang: "en", minutes: 6.1, fit: "part", note: "Hilbert's hotel: which infinite sets of guests can be counted and which cannot.", accessed: "2026-11-15" },
    ],
    "c|st:empty-set": [
      { source: "trefor", url: "https://www.youtube.com/watch?v=GqvX4Fi0jbM", title: "The Empty Set & Vacuous Truth", kind: "video", lang: "en", minutes: 4.1, fit: "main", accessed: "2026-11-15" },
    ],
    "c|st:ordered-pair": [
      { source: "michaelpenn", url: "https://www.youtube.com/watch?v=iPGabJ0hOFw", title: "The subtle definition of the ordered pair (x,y).", kind: "video", lang: "en", minutes: 9.9, fit: "main", accessed: "2026-11-15" },
    ],
    "c|st:ordinal": [
      { source: "numberphile", url: "https://www.youtube.com/watch?v=47qEMTMKRdA", title: "Ordinal Numbers - Numberphile", kind: "video", lang: "en", minutes: 12, fit: "main", accessed: "2026-11-15" },
      { source: "standupmaths", url: "https://www.youtube.com/watch?v=pSSsZLTMDq0", title: "Ordinals vs Cardinals (and how many algebraic numbers are there?)", kind: "video", lang: "en", minutes: 10, fit: "main", accessed: "2026-11-15" },
    ],
    "c|st:supremum": [
      { source: "michaelpenn", url: "https://www.youtube.com/watch?v=L-XLcmHwoh0", title: "Real Analysis | The Supremum and Completeness of ℝ", kind: "video", lang: "en", minutes: 16, fit: "main", accessed: "2026-11-15" },
    ],
    "c|sta:confidence-set": [
      { source: "seeingtheory", url: "https://seeing-theory.brown.edu/frequentist-inference/index.html", title: "Seeing Theory - Frequentist Inference", kind: "interactive", lang: "en", fit: "part", note: "The section \"Confidence Interval\" of the chapter.", accessed: "2026-11-15" },
    ],
    "c|sta:least-squares-estimator": [
      { source: "setosa", url: "https://setosa.io/ev/ordinary-least-squares-regression/", title: "Ordinary Least Squares Regression explained visually", kind: "interactive", lang: "en", fit: "main", accessed: "2026-11-15" },
      { source: "seeingtheory", url: "https://seeing-theory.brown.edu/regression-analysis/index.html", title: "Seeing Theory - Regression Analysis", kind: "interactive", lang: "en", fit: "part", note: "The section \"Ordinary Least Squares\" of the chapter.", accessed: "2026-11-15" },
    ],
    "c|sta:likelihood-function": [
      { source: "seeingtheory", url: "https://seeing-theory.brown.edu/bayesian-inference/index.html", title: "Seeing Theory - Bayesian Inference", kind: "interactive", lang: "en", fit: "part", note: "The section \"Likelihood Function\" of the chapter.", accessed: "2026-11-15" },
    ],
    "c|sta:posterior-distribution": [
      { source: "seeingtheory", url: "https://seeing-theory.brown.edu/bayesian-inference/index.html", title: "Seeing Theory - Bayesian Inference", kind: "interactive", lang: "en", fit: "part", note: "The section \"Prior to Posterior\" of the chapter.", accessed: "2026-11-15" },
    ],
    "c|sta:principal-components": [
      { source: "setosa", url: "https://setosa.io/ev/principal-component-analysis/", title: "Principal Component Analysis explained visually", kind: "interactive", lang: "en", fit: "main", accessed: "2026-11-15" },
    ],
    "c|top:compact-space": [
      { source: "morphocular", url: "https://www.youtube.com/watch?v=td7Nz9ATyWY", title: "The Concept So Much of Modern Math is Built On | Compactness", kind: "video", lang: "en", minutes: 21, fit: "main", accessed: "2026-11-15" },
    ],
    "c|top:differential-form": [
      { source: "mathemaniac", url: "https://www.youtube.com/watch?v=j79ihqK0-gE", title: "What are differential forms? | Differential forms #2", kind: "video", lang: "en", minutes: 33, fit: "main", accessed: "2026-11-15" },
      { source: "mathemaniac", url: "https://www.youtube.com/watch?v=dNT8OLNMsQ0", title: "Why care about differential forms? | Differential forms #1", kind: "video", lang: "en", minutes: 16, fit: "main", accessed: "2026-11-15" },
    ],
    "c|top:euler-characteristic-space": [
      { source: "mathemaniac", url: "https://www.youtube.com/watch?v=H6YofGjvZIQ", title: "The \"textbook exercise\" on Euler characteristic | Euler characteristic #1", kind: "video", lang: "en", minutes: 14, fit: "main", accessed: "2026-11-15" },
      { source: "3blue1brown", url: "https://www.youtube.com/watch?v=-9OUyo8NFZg", title: "Euler's Formula and Graph Duality", kind: "video", lang: "en", minutes: 7.5, fit: "part", note: "Euler's formula V − E + F = 2 for planar graphs.", accessed: "2026-11-15" },
    ],
    "c|top:exotic-sphere": [
      { source: "numberphile", url: "https://www.youtube.com/watch?v=mceaM2_zQd8", title: "Strange Spheres in Higher Dimensions - Numberphile", kind: "video", lang: "en", minutes: 11, fit: "main", accessed: "2026-11-15" },
      { source: "pbsinfiniteseries", url: "https://www.youtube.com/watch?v=ciM6wigZK0w", title: "A Breakthrough in Higher Dimensional Spheres | Infinite Series | PBS Digital Studios", kind: "video", lang: "en", minutes: 7.9, fit: "main", accessed: "2026-11-15" },
    ],
    "c|top:exterior-derivative": [
      { source: "michaelpenn", url: "https://www.youtube.com/watch?v=4--S4N8YDmE", title: "Differential Forms | The exterior derivative.", kind: "video", lang: "en", minutes: 16, fit: "main", accessed: "2026-11-15" },
      { source: "aleph0", url: "https://www.youtube.com/watch?v=2ptFnIj71SM", title: "The derivative isn't what you think it is.", kind: "video", lang: "en", minutes: 9.8, fit: "part", note: "The derivative as a linear map, leading to forms.", accessed: "2026-11-15" },
    ],
    "c|top:fundamental-group": [
      { source: "trefor", url: "https://www.youtube.com/watch?v=IpkzNeS8G20", title: "Intro to the Fundamental Group //  Algebraic Topology with @TomRocksMaths", kind: "video", lang: "en", minutes: 44, fit: "main", accessed: "2026-11-15" },
      { source: "aleph0", url: "https://www.youtube.com/watch?v=IDcw33YRgpY", title: "What is a hole?", kind: "video", lang: "en", minutes: 9.4, fit: "part", note: "Loops and holes, leading to the fundamental group.", accessed: "2026-11-15" },
    ],
    "c|top:homotopy": [
      { source: "trefor", url: "https://www.youtube.com/watch?v=IpkzNeS8G20", title: "Intro to the Fundamental Group //  Algebraic Topology with @TomRocksMaths", kind: "video", lang: "en", minutes: 44, fit: "part", note: "Homotopy of loops is introduced on the way to the fundamental group.", accessed: "2026-11-15" },
    ],
    "c|top:knot": [
      { source: "numberphile", url: "https://www.youtube.com/watch?v=aqyyhhnGraw", title: "What is a Knot? - Numberphile", kind: "video", lang: "en", minutes: 11, fit: "main", accessed: "2026-11-15" },
      { source: "veritasium", url: "https://www.youtube.com/watch?v=8DBhTXM_Br4", title: "The Insane Math Of Knot Theory", kind: "video", lang: "en", minutes: 35, fit: "main", accessed: "2026-11-15" },
    ],
    "c|top:metric-space": [
      { source: "trefor", url: "https://www.youtube.com/watch?v=fl5fOAYY-1s", title: "Weird notions of \"distance\" || Intro to Metric Spaces", kind: "video", lang: "en", minutes: 13, fit: "main", accessed: "2026-11-15" },
    ],
    "c|top:singular-homology": [
      { source: "aleph0", url: "https://www.youtube.com/watch?v=5xLe77iTHuQ", title: "What is algebraic topology?", kind: "video", lang: "en", minutes: 15, fit: "part", note: "Homology as the count of holes, within an overview of algebraic topology.", accessed: "2026-11-15" },
    ],
    "c|top:sphere": [
      { source: "numberphile", url: "https://www.youtube.com/watch?v=mceaM2_zQd8", title: "Strange Spheres in Higher Dimensions - Numberphile", kind: "video", lang: "en", minutes: 11, fit: "part", note: "Spheres in dimensions above three.", accessed: "2026-11-15" },
    ],
    "c|top:tangent-space": [
      { source: "michaelpenn", url: "https://www.youtube.com/watch?v=PaWj0WxUxGg", title: "Differential Forms | Introduction and the Tangent Space", kind: "video", lang: "en", minutes: 13, fit: "main", accessed: "2026-11-15" },
    ],
    "m|ana:contour-integration": [
      { source: "michaelpenn", url: "https://www.youtube.com/watch?v=SKsDQBrk5-4", title: "Evaluating a Contour Integral by Partial Fractions vs. Contour Deformation", kind: "video", lang: "en", year: 2026, minutes: 8.4, fit: "main", accessed: "2026-11-16" },
      { source: "mathemaniac", url: "https://www.youtube.com/watch?v=EyBDtUtyshk", title: "Complex integration, Cauchy and residue theorems | Essence of Complex Analysis #6", kind: "video", lang: "en", year: 2022, minutes: 41, fit: "part", note: "Complex integration up to the residue theorem, the tool that the method uses.", accessed: "2026-11-16" },
    ],
    "m|ana:fourier-method": [
      { source: "3blue1brown", url: "https://www.youtube.com/watch?v=r6sGWTCMz2k", title: "But what is a Fourier series?  From heat flow to drawing with circles | DE4", kind: "video", lang: "en", year: 2019, minutes: 25, fit: "main", accessed: "2026-11-16" },
      { source: "3blue1brown", url: "https://www.youtube.com/watch?v=spUNpyF58BY", title: "But what is the Fourier Transform?  A visual introduction.", kind: "video", lang: "en", year: 2018, minutes: 20, fit: "part", note: "The decomposition of a signal into frequencies by the Fourier transform.", accessed: "2026-11-16" },
    ],
    "m|ana:integration-by-parts-method": [
      { source: "eddiewoo", url: "https://www.youtube.com/watch?v=pUzcfFglfJQ", title: "Integration by Parts (1 of 3: Deriving the Formula)", kind: "video", lang: "en", year: 2016, minutes: 5.1, fit: "main", accessed: "2026-11-16" },
      { source: "trefor", url: "https://www.youtube.com/watch?v=1D9yctExPOE", title: "Two Tricky Integration By Parts Examples", kind: "video", lang: "en", year: 2019, minutes: 8.6, fit: "main", accessed: "2026-11-16" },
    ],
    "m|ana:taylor-approximation": [
      { source: "3blue1brown", url: "https://www.youtube.com/watch?v=3d6DsjIBzJ4", title: "Taylor series | Chapter 11, Essence of calculus", kind: "video", lang: "en", year: 2017, minutes: 22, fit: "main", accessed: "2026-11-16" },
    ],
    "m|ar:sieve-method": [
      { source: "veritasium", url: "https://www.youtube.com/watch?v=8HBDE-msUjw", title: "We're 99.9% sure this pattern is true, but no one can prove it", kind: "video", lang: "en", year: 2026, minutes: 42, fit: "part", note: "The chapters from the sieve of Eratosthenes to the sieve bounds for twin primes.", accessed: "2026-11-16" },
      { source: "eddiewoo", url: "https://www.youtube.com/watch?v=Lj_SzTGr-G4", title: "The Sieve of Eratosthenes", kind: "video", lang: "en", year: 2014, minutes: 4.9, fit: "part", note: "The sieve of Eratosthenes, the simplest sieve.", accessed: "2026-11-16" },
    ],
    "m|cc:reduction": [
      { source: "polylog", url: "https://www.youtube.com/watch?v=6OPsH8PK7xM", title: "What P vs NP is actually about", kind: "video", lang: "en", year: 2024, minutes: 18, fit: "part", note: "The chapter on general reductions of problems to satisfiability.", accessed: "2026-11-16" },
    ],
    "m|co:generating-functions": [
      { source: "3blue1brown", url: "https://www.youtube.com/watch?v=bOXCLR3Wric", title: "Olympiad level counting  (Generating functions)", kind: "video", lang: "en", year: 2022, minutes: 35, fit: "main", accessed: "2026-11-16" },
      { source: "michaelpenn", url: "https://www.youtube.com/watch?v=BCVPXxNQVIM", title: "Generating Functions and Combinatorial Identities", kind: "video", lang: "en", year: 2020, minutes: 24, fit: "main", accessed: "2026-11-16" },
      { source: "michaelpenn", url: "https://www.youtube.com/watch?v=7yxMCsEC0X4", title: "Generating Functions -- Number Theory 29", kind: "video", lang: "en", year: 2021, minutes: 25, fit: "main", accessed: "2026-11-16" },
    ],
    "m|co:pigeonhole-method": [
      { source: "mathologer", url: "https://www.youtube.com/watch?v=TCZ3YwbcDaw", title: "The Pigeon Hole Principle: 7 gorgeous proofs", kind: "video", lang: "en", year: 2021, minutes: 34, fit: "main", accessed: "2026-11-16" },
      { source: "michaelpenn", url: "https://www.youtube.com/watch?v=ZkDrkVDbb1c", title: "Problem Solving | The Pigeonhole Principle", kind: "video", lang: "en", year: 2020, minutes: 29, fit: "main", accessed: "2026-11-16" },
      { source: "eddiewoo", url: "https://www.youtube.com/watch?v=YKsHlxnWylc", title: "Pigeonhole Principle (1 of 2: Establishing a pattern)", kind: "video", lang: "en", year: 2023, minutes: 10, fit: "main", accessed: "2026-11-16" },
      { source: "numberphile", url: "https://www.youtube.com/watch?v=NdnByi_tK6Q", title: "A Hairy Problem (and a Feathery Solution) - Numberphile", kind: "video", lang: "en", year: 2022, minutes: 10, fit: "part", note: "A puzzle solved with the pigeonhole principle.", accessed: "2026-11-16" },
    ],
    "m|cv:lagrange-multipliers": [
      { source: "trefor", url: "https://www.youtube.com/watch?v=8mjcnxGMwFo", title: "Lagrange Multipliers | Geometric Meaning & Full Example", kind: "video", lang: "en", year: 2019, minutes: 12, fit: "main", accessed: "2026-11-16" },
    ],
    "m|de:separation-of-variables": [
      { source: "tomrocksmaths", url: "https://www.youtube.com/watch?v=l6spigOZCOs", title: "Oxford Calculus: How to Solve the Heat Equation", kind: "video", lang: "en", year: 2022, minutes: 35, fit: "main", accessed: "2026-11-16" },
      { source: "3blue1brown", url: "https://www.youtube.com/watch?v=ToIXSwZ1pJU", title: "Solving the heat equation | DE3", kind: "video", lang: "en", year: 2019, minutes: 14, fit: "part", note: "Boundary conditions and the set-up for solving the heat equation with Fourier series.", accessed: "2026-11-16" },
    ],
    "m|dio:infinite-descent": [
      { source: "mathologer", url: "https://www.youtube.com/watch?v=ubHVK71F01M", title: "The golden ratio spiral: visual infinite descent", kind: "video", lang: "en", year: 2018, minutes: 22, fit: "main", accessed: "2026-11-16" },
    ],
    "m|ent:euclidean-algorithm-method": [
      { source: "numberphile", url: "https://www.youtube.com/watch?v=6Y3jHHE_hbA", title: "Euclid's Algorithm - Numberphile", kind: "video", lang: "en", year: 2026, minutes: 13, fit: "main", accessed: "2026-11-16" },
      { source: "michaelpenn", url: "https://www.youtube.com/watch?v=VEnZz6-7Dmg", title: "The Euclidean Algorithm -- Number Theory 5", kind: "video", lang: "en", year: 2021, minutes: 22, fit: "main", accessed: "2026-11-16" },
    ],
    "m|geo:coordinate-method": [
      { source: "eddiewoo", url: "https://www.youtube.com/watch?v=a62dST8IPIE", title: "Introduction to Coordinate Geometry (1 of 2: The Cartesian Plane)", kind: "video", lang: "en", year: 2017, minutes: 12, fit: "main", accessed: "2026-11-16" },
    ],
    "m|gt:orbit-counting": [
      { source: "mathemaniac", url: "https://www.youtube.com/watch?v=6kfbotHL0fs", title: "Burnside's Lemma (Part 1) - combining group theory and combinatorics", kind: "video", lang: "en", year: 2020, minutes: 14, fit: "main", accessed: "2026-11-16" },
      { source: "mathemaniac", url: "https://www.youtube.com/watch?v=SLI9fiiObKs", title: "Burnside's Lemma (Part 2) - combining math, science and music", kind: "video", lang: "en", year: 2020, minutes: 10, fit: "main", accessed: "2026-11-16" },
    ],
    "m|lo:definition-by-recursion": [
      { source: "trefor", url: "https://www.youtube.com/watch?v=0OcUAjOXmFc", title: "Recursive Sequences", kind: "video", lang: "en", year: 2017, minutes: 7.6, fit: "main", accessed: "2026-11-16" },
      { source: "eddiewoo", url: "https://www.youtube.com/watch?v=S2PHu00eoDc", title: "Recursive Formulas by Induction (1 of 4: What is a recursive formula?)", kind: "video", lang: "en", year: 2022, minutes: 7.9, fit: "main", accessed: "2026-11-16" },
    ],
    "m|lo:mathematical-induction": [
      { source: "numberphile", url: "https://www.youtube.com/watch?v=DhZORrqL3xI", title: "The Magic of Induction - Numberphile", kind: "video", lang: "en", year: 2024, minutes: 18, fit: "main", accessed: "2026-11-16" },
      { source: "zachstar", url: "https://www.youtube.com/watch?v=5Hn8vUE3cBQ", title: "What does mathematical induction really look like?", kind: "video", lang: "en", year: 2020, minutes: 11, fit: "main", accessed: "2026-11-16" },
      { source: "trefor", url: "https://www.youtube.com/watch?v=GdM_iA1Zek4", title: "Intro to Mathematical Induction", kind: "video", lang: "en", year: 2017, minutes: 12, fit: "main", accessed: "2026-11-16" },
      { source: "michaelpenn", url: "https://www.youtube.com/watch?v=prRFYQcS9wg", title: "Proofs by mathematical induction.", kind: "video", lang: "en", year: 2021, minutes: 24, fit: "main", accessed: "2026-11-16" },
      { source: "trefor", url: "https://www.youtube.com/watch?v=rfA0h9udl7E", title: "Strong Induction // Intro and Full Example", kind: "video", lang: "en", year: 2017, minutes: 10, fit: "part", note: "Strong induction, a variant of the method.", accessed: "2026-11-16" },
    ],
    "m|num:newton-iteration": [
      { source: "eddiewoo", url: "https://www.youtube.com/watch?v=j6ikEASjbWE", title: "Newton's Method (1 of 2: How does it work?)", kind: "video", lang: "en", year: 2016, minutes: 13, fit: "main", accessed: "2026-11-16" },
      { source: "3blue1brown", url: "https://www.youtube.com/watch?v=-RdOwhmqP5s", title: "Newton’s fractal (which Newton knew nothing about)", kind: "video", lang: "en", year: 2021, minutes: 26, fit: "part", note: "Newton's method for finding roots and the fractal of its basins in the complex plane.", accessed: "2026-11-16" },
    ],
    "m|st:diagonal-argument": [
      { source: "trefor", url: "https://www.youtube.com/watch?v=0HF39OWyl54", title: "Cantor's Diagonal Argument: The rationals and reals have different sizes?!?!?", kind: "video", lang: "en", year: 2018, minutes: 6.5, fit: "main", accessed: "2026-11-16" },
      { source: "some", url: "https://www.youtube.com/watch?v=dwNxVpbEVcc", title: "What A General Diagonal Argument Looks Like (Category Theory)", kind: "video", lang: "en", year: 2022, minutes: 36, fit: "main", accessed: "2026-11-16" },
    ],
    "m|st:forcing-method": [
      { source: "aleph0", url: "https://www.youtube.com/watch?v=neYulXSt7Tc", title: "The unsolvable problem that launched a revolution in set theory", kind: "video", lang: "en", year: 2023, minutes: 7.2, fit: "part", note: "The chapters on models of ZFC and on Cohen's strategy for the independence of the continuum hypothesis.", accessed: "2026-11-16" },
    ],
    "m|top:compactness-argument": [
      { source: "morphocular", url: "https://www.youtube.com/watch?v=td7Nz9ATyWY", title: "The Concept So Much of Modern Math is Built On | Compactness", kind: "video", lang: "en", year: 2023, minutes: 21, fit: "part", note: "The chapters on sequential compactness and on what compactness is good for.", accessed: "2026-11-16" },
    ],
    "t|aa:quaternions-division-ring": [
      { source: "3blue1brown", url: "https://www.youtube.com/watch?v=d4EgbgTm0Bg", title: "Visualizing the 4d numbers Quaternions", kind: "video", lang: "en", minutes: 32, fit: "part", note: "The quaternions and their multiplication, the algebra behind the statement.", accessed: "2026-11-15" },
    ],
    "t|ag:conics-3264": [
      { source: "numberphile", url: "https://www.youtube.com/watch?v=NWahomDHaDs", title: "The Journey to 3264 - Numberphile", kind: "video", lang: "en", minutes: 20, fit: "main", accessed: "2026-11-15" },
    ],
    "t|ag:deligne-riemann-hypothesis": [
      { source: "peakmath", url: "https://www.youtube.com/watch?v=peZRbPvvrzg", title: "The Weil Conjectures (RH Saga S1E11)", kind: "video", lang: "en", minutes: 32, fit: "part", note: "The Riemann hypothesis for varieties over finite fields as the last of the Weil conjectures.", accessed: "2026-11-15" },
    ],
    "t|ag:twenty-seven-lines": [
      { source: "visualinsight", url: "https://blogs.ams.org/visualinsight/2016/02/15/27-lines-on-a-cubic-surface/", title: "27 Lines on a Cubic Surface", kind: "visual", lang: "en", fit: "main", accessed: "2026-11-15" },
    ],
    "t|ag:weil-conjectures": [
      { source: "peakmath", url: "https://www.youtube.com/watch?v=peZRbPvvrzg", title: "The Weil Conjectures (RH Saga S1E11)", kind: "video", lang: "en", minutes: 32, fit: "main", accessed: "2026-11-15" },
    ],
    "t|ana:basel-problem": [
      { source: "3blue1brown", url: "https://www.youtube.com/watch?v=d-o3eB9sfls", title: "Why is pi here?  And why is it squared?  A geometric answer to the Basel problem", kind: "video", lang: "en", minutes: 17, fit: "main", accessed: "2026-11-15" },
    ],
    "t|ana:bolzano-weierstrass": [
      { source: "zachstar", url: "https://www.youtube.com/watch?v=g29AFZMUXZI", title: "The Bolzano–Weierstrass theorem, a proof from real analysis", kind: "video", lang: "en", minutes: 14, fit: "main", accessed: "2026-11-15" },
    ],
    "t|ana:cauchy-integral-formula": [
      { source: "mathemaniac", url: "https://www.youtube.com/watch?v=EyBDtUtyshk", title: "Complex integration, Cauchy and residue theorems | Essence of Complex Analysis #6", kind: "video", lang: "en", minutes: 41, fit: "main", accessed: "2026-11-15" },
    ],
    "t|ana:cauchy-integral-theorem": [
      { source: "mathemaniac", url: "https://www.youtube.com/watch?v=EyBDtUtyshk", title: "Complex integration, Cauchy and residue theorems | Essence of Complex Analysis #6", kind: "video", lang: "en", minutes: 41, fit: "main", accessed: "2026-11-15" },
    ],
    "t|ana:cauchy-residue-theorem": [
      { source: "mathemaniac", url: "https://www.youtube.com/watch?v=EyBDtUtyshk", title: "Complex integration, Cauchy and residue theorems | Essence of Complex Analysis #6", kind: "video", lang: "en", minutes: 41, fit: "main", accessed: "2026-11-15" },
    ],
    "t|ana:cauchy-riemann-equations": [
      { source: "vcubingx", url: "https://www.youtube.com/watch?v=0CHZMY02Dhk", title: "What does it mean to take a complex derivative? (visually explained)", kind: "video", lang: "en", minutes: 25, fit: "main", accessed: "2026-11-15" },
    ],
    "t|ana:divergence-theorem": [
      { source: "vcubingx", url: "https://www.youtube.com/watch?v=UOG3mOhv5Xo", title: "The Divergence Theorem, a visual explanation", kind: "video", lang: "en", minutes: 13, fit: "main", accessed: "2026-11-15" },
      { source: "trefor", url: "https://www.youtube.com/watch?v=pY4t-ikhzhU", title: "The Divergence Theorem // Geometric Intuition & Statement // Vector Calculus", kind: "video", lang: "en", minutes: 7.6, fit: "main", accessed: "2026-11-15" },
      { source: "3blue1brown", url: "https://www.youtube.com/watch?v=rB83DpBJQsE", title: "Divergence and curl:  The language of Maxwell's equations, fluid flow, and more", kind: "video", lang: "en", minutes: 16, fit: "part", note: "Divergence as the density of flux, the notion behind the theorem.", accessed: "2026-11-15" },
    ],
    "t|ana:euler-identity": [
      { source: "3blue1brown", url: "https://www.youtube.com/watch?v=v0YEaeIClKY", title: "e^(iπ) in 3.14 minutes, using dynamics | DE5", kind: "video", lang: "en", minutes: 4.1, fit: "main", accessed: "2026-11-15" },
      { source: "3blue1brown", url: "https://www.youtube.com/watch?v=mvmuCPvRoWQ", title: "Euler's formula with introductory group theory", kind: "video", lang: "en", minutes: 24, fit: "main", accessed: "2026-11-15" },
      { source: "mathologer", url: "https://www.youtube.com/watch?v=-dhHrg-KbJ0", title: "e to the pi i for dummies", kind: "video", lang: "en", minutes: 16, fit: "main", accessed: "2026-11-15" },
      { source: "numberphile", url: "https://www.youtube.com/watch?v=CRj-sbi2i2I", title: "Euler's Formula - Numberphile", kind: "video", lang: "en", minutes: 21, fit: "main", accessed: "2026-11-15" },
      { source: "welchlabs", url: "https://www.youtube.com/watch?v=f8CXG7dS-D0", title: "The most beautiful equation in math, explained visually [Euler’s Formula]", kind: "video", lang: "en", minutes: 27, fit: "main", accessed: "2026-11-15" },
    ],
    "t|ana:fourier-series-l2": [
      { source: "3blue1brown", url: "https://www.youtube.com/watch?v=r6sGWTCMz2k", title: "But what is a Fourier series?  From heat flow to drawing with circles | DE4", kind: "video", lang: "en", minutes: 25, fit: "part", note: "Fourier series and their convergence for a step function; completeness itself is not proved.", accessed: "2026-11-15" },
    ],
    "t|ana:fundamental-theorem-of-algebra": [
      { source: "numberphile", url: "https://www.youtube.com/watch?v=shEk8sz1oOw", title: "Fundamental Theorem of Algebra - Numberphile", kind: "video", lang: "en", minutes: 15, fit: "main", accessed: "2026-11-15" },
    ],
    "t|ana:fundamental-theorem-of-calculus": [
      { source: "3blue1brown", url: "https://www.youtube.com/watch?v=rfG8ce4nNh0", title: "Integration and the fundamental theorem of calculus | Chapter 8, Essence of calculus", kind: "video", lang: "en", minutes: 21, fit: "main", accessed: "2026-11-15" },
      { source: "trefor", url: "https://www.youtube.com/watch?v=hAfpl8jLFOs", title: "Fundamental Theorem of Calculus 1  |  Geometric Idea + Chain Rule Example", kind: "video", lang: "en", minutes: 11, fit: "main", accessed: "2026-11-15" },
    ],
    "t|ana:gaussian-integral": [
      { source: "3blue1brown", url: "https://www.youtube.com/watch?v=cy8r7WSuT1I", title: "Why π is in the normal distribution (beyond integral tricks)", kind: "video", lang: "en", minutes: 25, fit: "main", accessed: "2026-11-15" },
      { source: "numberphile", url: "https://www.youtube.com/watch?v=WiO2Ku7V1rw", title: "The Big Daddy of Infinite Integrals - Numberphile", kind: "video", lang: "en", minutes: 21, fit: "main", accessed: "2026-11-15" },
      { source: "vcubingx", url: "https://www.youtube.com/watch?v=9CgOthUUdw4", title: "Why does pi show up here? | The Gaussian Integral, explained", kind: "video", lang: "en", minutes: 5.8, fit: "main", accessed: "2026-11-15" },
      { source: "trefor", url: "https://www.youtube.com/watch?v=mrcRODAx-Vk", title: "The Gaussian Integral  //  Solved Using Polar Coordinates", kind: "video", lang: "en", minutes: 7.9, fit: "main", accessed: "2026-11-15" },
    ],
    "t|ana:geometric-series": [
      { source: "trefor", url: "https://www.youtube.com/watch?v=Gs1Qc8XKtqM", title: "Geometric Series  | Convergence, Derivation, and Example", kind: "video", lang: "en", minutes: 6.5, fit: "main", accessed: "2026-11-15" },
    ],
    "t|ana:green-theorem": [
      { source: "vcubingx", url: "https://www.youtube.com/watch?v=8SwKD5_VL5o", title: "Green's Theorem, explained visually", kind: "video", lang: "en", minutes: 6.5, fit: "main", accessed: "2026-11-15" },
      { source: "trefor", url: "https://www.youtube.com/watch?v=JB99RbQAilI", title: "Curl, Circulation, and Green's Theorem  //  Vector Calculus", kind: "video", lang: "en", minutes: 7.9, fit: "main", accessed: "2026-11-15" },
      { source: "michaelpenn", url: "https://www.youtube.com/watch?v=dCgHWc0m8U8", title: "Multivariable Calculus | Green's Theorem", kind: "video", lang: "en", minutes: 13, fit: "main", accessed: "2026-11-15" },
    ],
    "t|ana:intermediate-value-theorem": [
      { source: "trefor", url: "https://www.youtube.com/watch?v=n3G1L3yqPI0", title: "Were you ever exactly 3 feet tall? The Intermediate Value Theorem", kind: "video", lang: "en", minutes: 4.0, fit: "main", accessed: "2026-11-15" },
    ],
    "t|ana:kakeya-conjecture": [
      { source: "quanta", url: "https://www.youtube.com/watch?v=5J3tYU_-IZI", title: "A Once-in-a-Century Proof: The Kakeya Conjecture", kind: "video", lang: "en", minutes: 15, fit: "main", accessed: "2026-11-15" },
      { source: "mathologer", url: "https://www.youtube.com/watch?v=IM-n9c-ARHU", title: "The Kakeya needle problem (the squeegee approach)", kind: "video", lang: "en", minutes: 17, fit: "part", note: "The needle problem of Kakeya, the origin of the conjecture.", accessed: "2026-11-15" },
      { source: "numberphile", url: "https://www.youtube.com/watch?v=j-dce6QmVAQ", title: "Kakeya's Needle Problem  - Numberphile", kind: "video", lang: "en", minutes: 14, fit: "part", note: "The needle problem of Kakeya, the origin of the conjecture.", accessed: "2026-11-15" },
    ],
    "t|ana:lhopital-rule": [
      { source: "3blue1brown", url: "https://www.youtube.com/watch?v=kfF40MiS7zA", title: "Limits, L'Hôpital's rule, and epsilon delta definitions | Chapter 7, Essence of calculus", kind: "video", lang: "en", minutes: 18, fit: "main", accessed: "2026-11-15" },
    ],
    "t|ana:mean-value-theorem": [
      { source: "trefor", url: "https://www.youtube.com/watch?v=a2GpXyPWx68", title: "The MEAN Value Theorem is Actually Very Nice", kind: "video", lang: "en", minutes: 7.6, fit: "main", accessed: "2026-11-15" },
      { source: "michaelpenn", url: "https://www.youtube.com/watch?v=k6Ter189B1g", title: "Real Analysis | The Mean Value Theorem", kind: "video", lang: "en", minutes: 12, fit: "main", accessed: "2026-11-15" },
    ],
    "t|ana:riemann-rearrangement-theorem": [
      { source: "mathologer", url: "https://www.youtube.com/watch?v=-EtHF5ND3_s", title: "Riemann's paradox:     pi = infinity minus infinity", kind: "video", lang: "en", minutes: 12, fit: "main", accessed: "2026-11-15" },
      { source: "morphocular", url: "https://www.youtube.com/watch?v=U0w0f0PDdPA", title: "Can you change a sum by rearranging its numbers? --- The Riemann Series Theorem", kind: "video", lang: "en", minutes: 24, fit: "main", accessed: "2026-11-15" },
    ],
    "t|ana:taylor-theorem": [
      { source: "tomrocksmaths", url: "https://www.youtube.com/watch?v=DULzJmUHN5g", title: "Oxford Calculus: Taylor's Theorem Explained with Examples and Derivation", kind: "video", lang: "en", minutes: 26, fit: "main", accessed: "2026-11-15" },
      { source: "3blue1brown", url: "https://www.youtube.com/watch?v=3d6DsjIBzJ4", title: "Taylor series | Chapter 11, Essence of calculus", kind: "video", lang: "en", minutes: 22, fit: "part", note: "Taylor polynomials and series; the remainder is only mentioned.", accessed: "2026-11-15" },
    ],
    "t|ana:vitali-nonmeasurable": [
      { source: "pbsinfiniteseries", url: "https://www.youtube.com/watch?v=hcRZadc5KpI", title: "How the Axiom of Choice Gives Sizeless Sets | Infinite Series", kind: "video", lang: "en", minutes: 13, fit: "main", accessed: "2026-11-15" },
    ],
    "t|ant:langlands-reciprocity-conjecture": [
      { source: "numberphile", url: "https://www.youtube.com/watch?v=4dyytPboqvE", title: "The Langlands Program - Numberphile", kind: "video", lang: "en", minutes: 63, fit: "main", accessed: "2026-11-15" },
      { source: "quanta", url: "https://www.youtube.com/watch?v=_bJeKUosqoY", title: "The Biggest Project in Modern Mathematics", kind: "video", lang: "en", minutes: 13, fit: "main", accessed: "2026-11-15" },
      { source: "peakmath", url: "https://www.youtube.com/watch?v=4bzSFNCiKrk", title: "L-functions and the Langlands program (RH Saga S1E2)", kind: "video", lang: "en", minutes: 50, fit: "main", accessed: "2026-11-15" },
    ],
    "t|apt:banach-tarski-paradox": [
      { source: "mathologer", url: "https://www.youtube.com/watch?v=ZUHWNfqzPJ8", title: "Infinity shapeshifter  vs. Banach-Tarski paradox", kind: "video", lang: "en", minutes: 15, fit: "main", accessed: "2026-11-15" },
      { source: "vsauce", url: "https://www.youtube.com/watch?v=s86-Z-CbaHA", title: "The Banach–Tarski Paradox", kind: "video", lang: "en", minutes: 24, fit: "main", accessed: "2026-11-15" },
      { source: "veritasium", url: "https://www.youtube.com/watch?v=_cr46G2K5Fo", title: "The Most Controversial Idea In Math", kind: "video", lang: "en", minutes: 33, fit: "part", note: "The paradox as a consequence of the axiom of choice.", accessed: "2026-11-15" },
    ],
    "t|apt:binet-formula": [
      { source: "standupmaths", url: "https://www.youtube.com/watch?v=ghxQA3vvhsk", title: "Complex Fibonacci Numbers?", kind: "video", lang: "en", minutes: 20, fit: "part", note: "Binet's formula, extended to complex indices.", accessed: "2026-11-15" },
    ],
    "t|apt:hausdorff-paradox": [
      { source: "vsauce", url: "https://www.youtube.com/watch?v=s86-Z-CbaHA", title: "The Banach–Tarski Paradox", kind: "video", lang: "en", minutes: 24, fit: "part", note: "The paradoxical decomposition of the sphere on which the Banach–Tarski paradox rests.", accessed: "2026-11-15" },
    ],
    "t|ar:bounded-prime-gaps": [
      { source: "numberphile", url: "https://www.youtube.com/watch?v=vkMXdShDdtY", title: "Gaps between Primes - Numberphile", kind: "video", lang: "en", minutes: 9.0, fit: "main", accessed: "2026-11-15" },
    ],
    "t|ar:brun-theorem": [
      { source: "veritasium", url: "https://www.youtube.com/watch?v=8HBDE-msUjw", title: "We're 99.9% sure this pattern is true, but no one can prove it", kind: "video", lang: "en", minutes: 42, fit: "part", note: "Twin primes; Brun's result appears among the partial results.", accessed: "2026-11-15" },
    ],
    "t|ar:bsd-conjecture": [
      { source: "peakmath", url: "https://www.youtube.com/watch?v=zd8xa5hs_yc", title: "The BSD Conjecture, part 1 (RH Saga S1E7)", kind: "video", lang: "en", minutes: 26, fit: "main", accessed: "2026-11-15" },
      { source: "peakmath", url: "https://www.youtube.com/watch?v=J40KohC0rCo", title: "The BSD Conjecture, part 2 (RH Saga S1E8)", kind: "video", lang: "en", minutes: 28, fit: "main", accessed: "2026-11-15" },
    ],
    "t|ar:dirichlet-primes-in-progressions": [
      { source: "3blue1brown", url: "https://www.youtube.com/watch?v=EK32jo7i5LQ", title: "Why do prime numbers make these spirals? | Dirichlet’s theorem and pi approximations", kind: "video", lang: "en", minutes: 22, fit: "main", accessed: "2026-11-15" },
    ],
    "t|ar:euler-product-zeta": [
      { source: "mathologer", url: "https://www.youtube.com/watch?v=LFwSIdLSosI", title: "Euler’s Pi Prime Product  and Riemann’s Zeta Function", kind: "video", lang: "en", minutes: 15, fit: "main", accessed: "2026-11-15" },
      { source: "trefor", url: "https://www.youtube.com/watch?v=u7BadbVwnl4", title: "This equation blew my mind // Euler Product Formula", kind: "video", lang: "en", minutes: 17, fit: "main", accessed: "2026-11-15" },
    ],
    "t|ar:faltings-theorem": [
      { source: "tomrocksmaths", url: "https://www.youtube.com/watch?v=FVULa2yjUe0", title: "Mordell Conjecture with Gerd Faltings (1986 Fields Medal)", kind: "video", lang: "en", minutes: 18, fit: "main", accessed: "2026-11-15" },
    ],
    "t|ar:functoriality-conjecture": [
      { source: "numberphile", url: "https://www.youtube.com/watch?v=4dyytPboqvE", title: "The Langlands Program - Numberphile", kind: "video", lang: "en", minutes: 63, fit: "part", note: "Functoriality within an overview of the Langlands program.", accessed: "2026-11-15" },
    ],
    "t|ar:generalized-riemann-hypothesis": [
      { source: "peakmath", url: "https://www.youtube.com/watch?v=5RjrczAOxqg", title: "The Generalized Riemann Hypothesis (RH Saga S1E3)", kind: "video", lang: "en", minutes: 25, fit: "main", accessed: "2026-11-15" },
    ],
    "t|ar:modularity-theorem": [
      { source: "numberphile", url: "https://www.youtube.com/watch?v=ua1K3Eo2PQc", title: "The Heart of Fermat's Last Theorem - Numberphile", kind: "video", lang: "en", minutes: 9.5, fit: "main", accessed: "2026-11-15" },
      { source: "aleph0", url: "https://www.youtube.com/watch?v=grzFM5XciAY", title: "Elliptic Curves and Modular Forms | The Proof of Fermat’s Last Theorem", kind: "video", lang: "en", minutes: 10, fit: "main", accessed: "2026-11-15" },
    ],
    "t|ar:prime-number-theorem": [
      { source: "numberphile", url: "https://www.youtube.com/watch?v=l8ezziaEeNE", title: "Primes are like Weeds (PNT) - Numberphile", kind: "video", lang: "en", minutes: 8.7, fit: "main", accessed: "2026-11-15" },
      { source: "eddiewoo", url: "https://www.youtube.com/watch?v=6MIufzYkfg8", title: "How often do primes occur? (Prime Number Theorem)", kind: "video", lang: "en", minutes: 14, fit: "main", accessed: "2026-11-15" },
      { source: "mathigon", url: "https://mathigon.org/course/divisibility/distribution-of-primes", title: "The Distribution of Primes – Divisibility and Primes", kind: "interactive", lang: "en", fit: "part", note: "The chapter counts the primes below a bound and states the prime number theorem.", accessed: "2026-11-15" },
    ],
    "t|ar:ribet-level-lowering": [
      { source: "numberphile", url: "https://www.youtube.com/watch?v=nUN4NDVIfVI", title: "The Bridges to Fermat's Last Theorem - Numberphile", kind: "video", lang: "en", minutes: 28, fit: "part", note: "Ribet's step from the Frey curve to Fermat's Last Theorem.", accessed: "2026-11-15" },
    ],
    "t|ar:riemann-hypothesis": [
      { source: "numberphile", url: "https://www.youtube.com/watch?v=d6c6uIyieoo", title: "Riemann Hypothesis - Numberphile", kind: "video", lang: "en", minutes: 17, fit: "main", accessed: "2026-11-15" },
      { source: "numberphile", url: "https://www.youtube.com/watch?v=VTveQ1ndH1c", title: "The Key to the Riemann Hypothesis - Numberphile", kind: "video", lang: "en", minutes: 13, fit: "main", accessed: "2026-11-15" },
      { source: "quanta", url: "https://www.youtube.com/watch?v=zlm1aajH6gY", title: "The Riemann Hypothesis, Explained", kind: "video", lang: "en", minutes: 16, fit: "main", accessed: "2026-11-15" },
      { source: "peakmath", url: "https://www.youtube.com/watch?v=YTCE2SXguwU", title: "The Dream: Riemann Hypothesis and F1 (RH Saga S1E1)", kind: "video", lang: "en", minutes: 24, fit: "main", accessed: "2026-11-15" },
      { source: "3blue1brown", url: "https://www.youtube.com/watch?v=sD0NjbwqlYw", title: "But what is the Riemann zeta function? Visualizing analytic continuation", kind: "video", lang: "en", minutes: 22, fit: "part", note: "The zeta function and its analytic continuation; the hypothesis is stated at the end.", accessed: "2026-11-15" },
    ],
    "t|ar:semistable-modularity": [
      { source: "aleph0", url: "https://www.youtube.com/watch?v=grzFM5XciAY", title: "Elliptic Curves and Modular Forms | The Proof of Fermat’s Last Theorem", kind: "video", lang: "en", minutes: 10, fit: "part", note: "Modularity of elliptic curves as the statement Wiles proved.", accessed: "2026-11-15" },
    ],
    "t|ar:twin-prime-conjecture": [
      { source: "numberphile", url: "https://www.youtube.com/watch?v=QKHKD8bRAro", title: "Twin Prime Conjecture - Numberphile", kind: "video", lang: "en", minutes: 18, fit: "main", accessed: "2026-11-15" },
    ],
    "t|ar:zeta-functional-equation": [
      { source: "3blue1brown", url: "https://www.youtube.com/watch?v=sD0NjbwqlYw", title: "But what is the Riemann zeta function? Visualizing analytic continuation", kind: "video", lang: "en", minutes: 22, fit: "main", accessed: "2026-11-15" },
    ],
    "t|cc:busy-beaver-noncomputable": [
      { source: "quanta", url: "https://www.youtube.com/watch?v=rmx3FBPzDuk", title: "Busy Beaver: The Hardest Game in Computer Science", kind: "video", lang: "en", minutes: 12, fit: "main", accessed: "2026-11-15" },
      { source: "polylog", url: "https://www.youtube.com/watch?v=kMHCl2PGloQ", title: "BB(5) = 47,176,870", kind: "video", lang: "en", minutes: 20, fit: "part", note: "The value BB(5) and why the function outgrows every computable one.", accessed: "2026-11-15" },
    ],
    "t|cc:grover-search": [
      { source: "3blue1brown", url: "https://www.youtube.com/watch?v=RQWpF2Gb-gU", title: "But what is quantum computing?  (Grover's Algorithm)", kind: "video", lang: "en", minutes: 37, fit: "main", accessed: "2026-11-15" },
    ],
    "t|cc:p-vs-np": [
      { source: "quanta", url: "https://www.youtube.com/watch?v=pQsdygaYcE4", title: "P vs NP Explained: Computer Science's Biggest Puzzle", kind: "video", lang: "en", minutes: 20, fit: "main", accessed: "2026-11-15" },
      { source: "polylog", url: "https://www.youtube.com/watch?v=6OPsH8PK7xM", title: "What P vs NP is actually about", kind: "video", lang: "en", minutes: 18, fit: "main", accessed: "2026-11-15" },
    ],
    "t|cc:shor-algorithm": [
      { source: "pbsinfiniteseries", url: "https://www.youtube.com/watch?v=wUwZZaI5u0c", title: "Hacking at Quantum Speed with Shor's Algorithm | Infinite Series", kind: "video", lang: "en", minutes: 17, fit: "main", accessed: "2026-11-15" },
    ],
    "t|cc:strassen-algorithm": [
      { source: "quanta", url: "https://www.youtube.com/watch?v=fDAPJ7rvcUw", title: "How AI Discovered a Faster Matrix Multiplication Algorithm", kind: "video", lang: "en", minutes: 13, fit: "part", note: "Strassen's algorithm as the starting point of faster matrix multiplication.", accessed: "2026-11-15" },
    ],
    "t|co:binomial-identities": [
      { source: "mathigon", url: "https://mathigon.org/course/sequences/pascals-triangle", title: "Pascal’s Triangle – Sequences and Patterns", kind: "interactive", lang: "en", fit: "part", note: "The chapter builds Pascal's triangle by Pascal's rule and studies its patterns.", accessed: "2026-11-15" },
    ],
    "t|co:collatz-conjecture": [
      { source: "numberphile", url: "https://www.youtube.com/watch?v=5mFpVDpKX70", title: "UNCRACKABLE? The Collatz Conjecture - Numberphile", kind: "video", lang: "en", minutes: 7.9, fit: "main", accessed: "2026-11-15" },
      { source: "veritasium", url: "https://www.youtube.com/watch?v=094y1Z2wpJg", title: "The Simplest Math Problem No One Can Solve - Collatz Conjecture", kind: "video", lang: "en", minutes: 22, fit: "main", accessed: "2026-11-15" },
    ],
    "t|co:dehn-theorem": [
      { source: "numberphile", url: "https://www.youtube.com/watch?v=eYfpSAxGakI", title: "The Dehn Invariant - Numberphile", kind: "video", lang: "en", minutes: 16, fit: "main", accessed: "2026-11-15" },
    ],
    "t|co:derangement-formula": [
      { source: "numberphile", url: "https://www.youtube.com/watch?v=pbXg5EI5t4c", title: "Derangements - Numberphile", kind: "video", lang: "en", minutes: 8.6, fit: "main", accessed: "2026-11-15" },
    ],
    "t|co:domino-tilings": [
      { source: "vcubingx", url: "https://www.youtube.com/watch?v=Y-gDWLQFE4g", title: "Domino Tiling and Graph Theory", kind: "video", lang: "en", minutes: 19, fit: "main", accessed: "2026-11-15" },
    ],
    "t|co:erdos-szekeres-convex-theorem": [
      { source: "numberphile", url: "https://www.youtube.com/watch?v=xPk3SZiFEvQ", title: "Happy Ending Problem - Numberphile", kind: "video", lang: "en", minutes: 5.1, fit: "main", accessed: "2026-11-15" },
    ],
    "t|co:euler-graeco-latin-conjecture": [
      { source: "numberphile", url: "https://www.youtube.com/watch?v=qu04xLNrk94", title: "Euler Squares - Numberphile", kind: "video", lang: "en", minutes: 15, fit: "main", accessed: "2026-11-15" },
    ],
    "t|co:euler-partition-theorem": [
      { source: "numberphile", url: "https://www.youtube.com/watch?v=NjCIq58rZ8I", title: "Partitions - Numberphile", kind: "video", lang: "en", minutes: 12, fit: "part", note: "Partitions of a number, with Euler's theorem on odd and distinct parts.", accessed: "2026-11-15" },
    ],
    "t|co:goldbach-conjecture": [
      { source: "numberphile", url: "https://www.youtube.com/watch?v=MxiTG96QOxw", title: "Goldbach Conjecture - Numberphile", kind: "video", lang: "en", minutes: 10.0, fit: "main", accessed: "2026-11-15" },
      { source: "mathigon", url: "https://mathigon.org/course/divisibility/distribution-of-primes", title: "The Distribution of Primes – Divisibility and Primes", kind: "interactive", lang: "en", fit: "part", note: "One section of the chapter lets the reader test Goldbach's conjecture.", accessed: "2026-11-15" },
    ],
    "t|co:hardy-ramanujan-asymptotic": [
      { source: "numberphile", url: "https://www.youtube.com/watch?v=NjCIq58rZ8I", title: "Partitions - Numberphile", kind: "video", lang: "en", minutes: 12, fit: "part", note: "Partitions of a number and the growth of their count.", accessed: "2026-11-15" },
    ],
    "t|co:kepler-conjecture": [
      { source: "standupmaths", url: "https://www.youtube.com/watch?v=3inLMXcetUA", title: "Calculating the optimal sphere packing density: with oranges", kind: "video", lang: "en", minutes: 23, fit: "part", note: "Computes the density of the packing that the theorem proves to be the densest.", accessed: "2026-11-15" },
    ],
    "t|co:pentagonal-number-theorem": [
      { source: "mathologer", url: "https://www.youtube.com/watch?v=iJ8pnCO0nTY", title: "The hardest \"What comes next?\" (Euler's pentagonal formula)", kind: "video", lang: "en", minutes: 54, fit: "main", accessed: "2026-11-15" },
    ],
    "t|co:pick-theorem": [
      { source: "pbsinfiniteseries", url: "https://www.youtube.com/watch?v=bYW1zOMCQno", title: "Proving Pick's Theorem | Infinite Series", kind: "video", lang: "en", minutes: 12, fit: "main", accessed: "2026-11-15" },
      { source: "some", url: "https://www.youtube.com/watch?v=uh-yRNqLpOg", title: "Pick's theorem: The wrong, amazing proof", kind: "video", lang: "en", fit: "main", accessed: "2026-11-15" },
      { source: "cuttheknot", url: "https://www.cut-the-knot.org/ctk/Pick.shtml", title: "Pick's Theorem: An Interactive Activity", kind: "visual", lang: "en", fit: "main", accessed: "2026-11-15" },
    ],
    "t|co:pigeonhole-principle": [
      { source: "mathologer", url: "https://www.youtube.com/watch?v=TCZ3YwbcDaw", title: "The Pigeon Hole Principle: 7 gorgeous proofs", kind: "video", lang: "en", minutes: 34, fit: "main", accessed: "2026-11-15" },
      { source: "eddiewoo", url: "https://www.youtube.com/watch?v=YKsHlxnWylc", title: "Pigeonhole Principle (1 of 2: Establishing a pattern)", kind: "video", lang: "en", minutes: 10, fit: "main", accessed: "2026-11-15" },
      { source: "michaelpenn", url: "https://www.youtube.com/watch?v=ZkDrkVDbb1c", title: "Problem Solving | The Pigeonhole Principle", kind: "video", lang: "en", minutes: 29, fit: "main", accessed: "2026-11-15" },
    ],
    "t|co:polya-enumeration-theorem": [
      { source: "mathemaniac", url: "https://www.youtube.com/watch?v=6kfbotHL0fs", title: "Burnside's Lemma (Part 1) - combining group theory and combinatorics", kind: "video", lang: "en", minutes: 14, fit: "part", note: "Burnside's lemma, the special case without weights.", accessed: "2026-11-15" },
    ],
    "t|co:ramsey-theorem": [
      { source: "mathemaniac", url: "https://www.youtube.com/watch?v=nZDaJenIH88", title: "Proof of Ramsey's theorem", kind: "video", lang: "en", minutes: 5.5, fit: "main", accessed: "2026-11-15" },
      { source: "numberphile", url: "https://www.youtube.com/watch?v=xdiL-ADRTxQ", title: "Friends and Strangers Theorem - Numberphile", kind: "video", lang: "en", minutes: 8.0, fit: "part", note: "The case R(3,3) = 6, the theorem on friends and strangers.", accessed: "2026-11-15" },
    ],
    "t|co:sperner-lemma": [
      { source: "mathologer", url: "https://www.youtube.com/watch?v=7s-YM-kcKME", title: "NYT: Sperner's lemma defeats the rental harmony problem", kind: "video", lang: "en", minutes: 16, fit: "main", accessed: "2026-11-15" },
      { source: "pbsinfiniteseries", url: "https://www.youtube.com/watch?v=48oBEvpdYSE", title: "Splitting Rent with Triangles | Infinite Series", kind: "video", lang: "en", minutes: 16, fit: "main", accessed: "2026-11-15" },
      { source: "trefor", url: "https://www.youtube.com/watch?v=oX9aPNF6_h8", title: "A beautiful combinatorical proof of the Brouwer Fixed Point Theorem   - Via Sperner's Lemma", kind: "video", lang: "en", minutes: 20, fit: "main", accessed: "2026-11-15" },
    ],
    "t|co:van-der-waerden-theorem": [
      { source: "numberphile", url: "https://www.youtube.com/watch?v=kE3OuzlkUnU", title: "Colouring Numbers - Numberphile", kind: "video", lang: "en", minutes: 11, fit: "main", accessed: "2026-11-15" },
      { source: "tomrocksmaths", url: "https://www.youtube.com/watch?v=Bb2WufLWU8g", title: "Van der Waerden's Theorem - Finding Patterns in Sets", kind: "video", lang: "en", minutes: 16, fit: "main", accessed: "2026-11-15" },
    ],
    "t|cs:byzantine-generals-theorem": [
      { source: "polylog", url: "https://www.youtube.com/watch?v=Bvj72wN0OVk", title: "The Byzantine Generals problem, and why it matters for the Internet", kind: "video", lang: "en", minutes: 18, fit: "main", accessed: "2026-11-15" },
    ],
    "t|cs:universal-approximation-theorem": [
      { source: "welchlabs", url: "https://www.youtube.com/watch?v=qx7hirqgfuU", title: "Why Deep Learning Works Unreasonably Well [How Models Learn Part 3]", kind: "video", lang: "en", minutes: 34, fit: "part", note: "Why networks of ReLU units approximate functions, with the limits of the theorem.", accessed: "2026-11-15" },
    ],
    "t|ct:lawvere-fixed-point": [
      { source: "some", url: "https://www.youtube.com/watch?v=dwNxVpbEVcc", title: "What A General Diagonal Argument Looks Like (Category Theory)", kind: "video", lang: "en", fit: "main", accessed: "2026-11-15" },
    ],
    "t|cv:brachistochrone-cycloid": [
      { source: "3blue1brown", url: "https://www.youtube.com/watch?v=Cld0p3a43fU", title: "The Brachistochrone, with Steven Strogatz", kind: "video", lang: "en", minutes: 16, fit: "main", accessed: "2026-11-15" },
      { source: "vsauce", url: "https://www.youtube.com/watch?v=skvnj67YGmw", title: "The Brachistochrone", kind: "video", lang: "en", minutes: 26, fit: "main", accessed: "2026-11-15" },
    ],
    "t|de:navier-stokes-existence-smoothness": [
      { source: "quanta", url: "https://www.youtube.com/watch?v=PsWR1rQEWYo", title: "Why Navier-Stokes Pushes Math and Physics to the Edge", kind: "video", lang: "en", minutes: 14, fit: "main", accessed: "2026-11-15" },
      { source: "vcubingx", url: "https://www.youtube.com/watch?v=Ra7aQlenTb8", title: "The million dollar equation (Navier-Stokes equations)", kind: "video", lang: "en", minutes: 8.1, fit: "main", accessed: "2026-11-15" },
    ],
    "t|de:picard-lindelof": [
      { source: "trefor", url: "https://www.youtube.com/watch?v=_WpncZ3RkTg", title: "The Big Theorem of Differential Equations: Existence & Uniqueness", kind: "video", lang: "en", minutes: 12, fit: "main", accessed: "2026-11-15" },
      { source: "michaelpenn", url: "https://www.youtube.com/watch?v=SaPjMwCV4Ag", title: "How captain Picard would solve a differential equation.", kind: "video", lang: "en", minutes: 11, fit: "part", note: "Solves an equation by Picard iteration, the method of the proof.", accessed: "2026-11-15" },
    ],
    "t|dio:abc-conjecture": [
      { source: "numberphile", url: "https://www.youtube.com/watch?v=RkBl7WKzzRw", title: "abc Conjecture - Numberphile", kind: "video", lang: "en", minutes: 6.7, fit: "main", accessed: "2026-11-15" },
      { source: "standupmaths", url: "https://www.youtube.com/watch?v=ueEOHk1UzrA", title: "Find your own ABC Conjecture Triple", kind: "video", lang: "en", minutes: 28, fit: "main", accessed: "2026-11-15" },
    ],
    "t|dio:apery-theorem": [
      { source: "numberphile", url: "https://www.youtube.com/watch?v=ur-iLy4z3QE", title: "Apéry's constant (calculated with Twitter) - Numberphile", kind: "video", lang: "en", minutes: 11, fit: "part", note: "Apéry's constant ζ(3); its irrationality is stated.", accessed: "2026-11-15" },
    ],
    "t|dio:duffin-schaeffer": [
      { source: "numberphile", url: "https://www.youtube.com/watch?v=1LoSV1sjZFI", title: "Approximating Irrational Numbers (Duffin-Schaeffer Conjecture) - Numberphile", kind: "video", lang: "en", minutes: 21, fit: "main", accessed: "2026-11-15" },
    ],
    "t|dio:e-irrational": [
      { source: "numberphile", url: "https://www.youtube.com/watch?v=xOXsDfMMTjs", title: "A proof that e is irrational - Numberphile", kind: "video", lang: "en", minutes: 16, fit: "main", accessed: "2026-11-15" },
    ],
    "t|dio:fermat-last-theorem": [
      { source: "numberphile", url: "https://www.youtube.com/watch?v=qiNcEguuFSA", title: "Fermat's Last Theorem - Numberphile", kind: "video", lang: "en", minutes: 9.5, fit: "main", accessed: "2026-11-15" },
      { source: "numberphile", url: "https://www.youtube.com/watch?v=nUN4NDVIfVI", title: "The Bridges to Fermat's Last Theorem - Numberphile", kind: "video", lang: "en", minutes: 28, fit: "main", accessed: "2026-11-15" },
      { source: "numberphile", url: "https://www.youtube.com/watch?v=ua1K3Eo2PQc", title: "The Heart of Fermat's Last Theorem - Numberphile", kind: "video", lang: "en", minutes: 9.5, fit: "main", accessed: "2026-11-15" },
      { source: "aleph0", url: "https://www.youtube.com/watch?v=grzFM5XciAY", title: "Elliptic Curves and Modular Forms | The Proof of Fermat’s Last Theorem", kind: "video", lang: "en", minutes: 10, fit: "main", accessed: "2026-11-15" },
    ],
    "t|dio:fermat-two-squares": [
      { source: "mathologer", url: "https://www.youtube.com/watch?v=DjI1NICfjOk", title: "Why was this visual proof missed for 400 years? (Fermat's two square theorem)", kind: "video", lang: "en", minutes: 34, fit: "main", accessed: "2026-11-15" },
      { source: "mathologer", url: "https://www.youtube.com/watch?v=00w8gu2aL-w", title: "Fermat's Christmas theorem: Visualising the hidden circle in pi/4 = 1-1/3+1/5-1/7+...", kind: "video", lang: "en", minutes: 25, fit: "main", accessed: "2026-11-15" },
      { source: "numberphile", url: "https://www.youtube.com/watch?v=SyJlRUBoVp0", title: "The Prime Problem with a One Sentence Proof - Numberphile", kind: "video", lang: "en", minutes: 6.7, fit: "main", accessed: "2026-11-15" },
      { source: "vcubingx", url: "https://www.youtube.com/watch?v=r2o11yHAa2U", title: "Is this the most beautiful proof? (Fermat's Two Squares)", kind: "video", lang: "en", minutes: 18, fit: "main", accessed: "2026-11-15" },
    ],
    "t|dio:flt-exponent-4": [
      { source: "mathologer", url: "https://www.youtube.com/watch?v=AO-W5aEJ3Wg", title: "Euler's and Fermat's last theorems, the Simpsons and CDC6600", kind: "video", lang: "en", minutes: 32, fit: "part", note: "Fermat's proof for the exponent 4 by infinite descent.", accessed: "2026-11-15" },
    ],
    "t|dio:hasse-minkowski": [
      { source: "numberphile2", url: "https://www.youtube.com/watch?v=d6nUVa8EtlU", title: "Hasse Principle - Numberphile", kind: "video", lang: "en", minutes: 8.7, fit: "part", note: "The local-global principle, of which the theorem is the case of quadratic forms.", accessed: "2026-11-15" },
    ],
    "t|dio:hermite-e-transcendental": [
      { source: "mathologer", url: "https://www.youtube.com/watch?v=WyoH_vgiqXM", title: "The PROOF: e and pi are transcendental", kind: "video", lang: "en", minutes: 37, fit: "main", accessed: "2026-11-15" },
    ],
    "t|dio:lindemann-pi-transcendental": [
      { source: "mathologer", url: "https://www.youtube.com/watch?v=WyoH_vgiqXM", title: "The PROOF: e and pi are transcendental", kind: "video", lang: "en", minutes: 37, fit: "main", accessed: "2026-11-15" },
      { source: "numberphile", url: "https://www.youtube.com/watch?v=seUU2bZtfgM", title: "Transcendental Numbers - Numberphile", kind: "video", lang: "en", minutes: 14, fit: "part", note: "Transcendental numbers in general, with π and e as examples.", accessed: "2026-11-15" },
    ],
    "t|dio:liouville-approximation": [
      { source: "mathologer", url: "https://www.youtube.com/watch?v=c9nUAXUSuII", title: "Liouville's number, the easiest transcendental and its clones (corrected reupload)", kind: "video", lang: "en", minutes: 21, fit: "main", accessed: "2026-11-15" },
    ],
    "t|dio:liouville-numbers-transcendental": [
      { source: "mathologer", url: "https://www.youtube.com/watch?v=c9nUAXUSuII", title: "Liouville's number, the easiest transcendental and its clones (corrected reupload)", kind: "video", lang: "en", minutes: 21, fit: "main", accessed: "2026-11-15" },
    ],
    "t|dio:mihailescu-theorem": [
      { source: "numberphile", url: "https://www.youtube.com/watch?v=Us-__MukH9I", title: "Catalan's Conjecture - Numberphile", kind: "video", lang: "en", minutes: 8.1, fit: "main", accessed: "2026-11-15" },
    ],
    "t|dio:pi-irrational": [
      { source: "mathologer", url: "https://www.youtube.com/watch?v=Lk_QF_hcM8A", title: "Pi is IRRATIONAL: animation of a gorgeous proof", kind: "video", lang: "en", minutes: 23, fit: "main", accessed: "2026-11-15" },
      { source: "mathologer", url: "https://www.youtube.com/watch?v=jGZtVl4XfGo", title: "Pi is IRRATIONAL: simplest proof on toughest test", kind: "video", lang: "en", minutes: 19, fit: "main", accessed: "2026-11-15" },
      { source: "michaelpenn", url: "https://www.youtube.com/watch?v=WT886wgm020", title: "the first proof of the irrationality of pi!", kind: "video", lang: "en", minutes: 33, fit: "main", accessed: "2026-11-15" },
    ],
    "t|dio:pythagorean-triples-parametrization": [
      { source: "3blue1brown", url: "https://www.youtube.com/watch?v=QJYmyhnaaek", title: "All possible pythagorean triples, visualized", kind: "video", lang: "en", minutes: 15, fit: "main", accessed: "2026-11-15" },
    ],
    "t|dio:sqrt-irrational": [
      { source: "mathologer", url: "https://www.youtube.com/watch?v=yk6wbvNPZW0", title: "Visualising irrationality with triangular squares", kind: "video", lang: "en", minutes: 18, fit: "main", accessed: "2026-11-15" },
      { source: "mathologer", url: "https://www.youtube.com/watch?v=D6AFxJdJYW4", title: "Irrational Roots", kind: "video", lang: "en", minutes: 15, fit: "main", accessed: "2026-11-15" },
      { source: "michaelpenn", url: "https://www.youtube.com/watch?v=6lTUKDq5v7Q", title: "A superior proof of the irrationality of square roots.", kind: "video", lang: "en", minutes: 13, fit: "main", accessed: "2026-11-15" },
    ],
    "t|dio:viazovska-e8": [
      { source: "aleph0", url: "https://www.youtube.com/watch?v=whNVIPiVl2o", title: "Something weird happens in dimension 8", kind: "video", lang: "en", minutes: 14, fit: "main", accessed: "2026-11-15" },
      { source: "numberphile", url: "https://www.youtube.com/watch?v=CROeIGfr3gs", title: "The Best Way to Pack Spheres - Numberphile", kind: "video", lang: "en", minutes: 12, fit: "part", note: "Sphere packing in several dimensions, with the result in dimension 8.", accessed: "2026-11-15" },
    ],
    "t|ds:feigenbaum-universality": [
      { source: "numberphile", url: "https://www.youtube.com/watch?v=ETrYE4MdoLQ", title: "The Feigenbaum Constant (4.669)  - Numberphile", kind: "video", lang: "en", minutes: 19, fit: "main", accessed: "2026-11-15" },
    ],
    "t|ds:mandelbrot-connected": [
      { source: "quanta", url: "https://www.youtube.com/watch?v=u9GAnW8xFJY", title: "Decoding Math’s Famed Fractal: The Mandelbrot Set", kind: "video", lang: "en", minutes: 8.1, fit: "part", note: "The Mandelbrot set and the open question whether it is locally connected.", accessed: "2026-11-15" },
    ],
    "t|ent:bertrand-postulate": [
      { source: "michaelpenn", url: "https://www.youtube.com/watch?v=X41dbvYGZzo", title: "You should know this number theory result -- Bertrand's Postulate", kind: "video", lang: "en", minutes: 20, fit: "main", accessed: "2026-11-15" },
    ],
    "t|ent:chinese-remainder-theorem": [
      { source: "numberphile", url: "https://www.youtube.com/watch?v=l9dXo5f3zDc", title: "Chinese Remainder Theorem and Cards - Numberphile", kind: "video", lang: "en", minutes: 11, fit: "main", accessed: "2026-11-15" },
      { source: "michaelpenn", url: "https://www.youtube.com/watch?v=SU3vouq7lN4", title: "Chinese Remainder Theorem -- Number Theory 11", kind: "video", lang: "en", minutes: 27, fit: "main", accessed: "2026-11-15" },
    ],
    "t|ent:euclid-euler-theorem": [
      { source: "numberphile", url: "https://www.youtube.com/watch?v=T0xKHwQH-4I", title: "Perfect Numbers and Mersenne Primes - Numberphile", kind: "video", lang: "en", minutes: 7.4, fit: "main", accessed: "2026-11-15" },
      { source: "numberphile", url: "https://www.youtube.com/watch?v=q8n15q1v4Xo", title: "Perfect Number Proof - Numberphile", kind: "video", lang: "en", minutes: 14, fit: "main", accessed: "2026-11-15" },
    ],
    "t|ent:euclidean-algorithm": [
      { source: "numberphile", url: "https://www.youtube.com/watch?v=6Y3jHHE_hbA", title: "Euclid's Algorithm - Numberphile", kind: "video", lang: "en", minutes: 13, fit: "main", accessed: "2026-11-15" },
      { source: "michaelpenn", url: "https://www.youtube.com/watch?v=VEnZz6-7Dmg", title: "The Euclidean Algorithm -- Number Theory 5", kind: "video", lang: "en", minutes: 22, fit: "main", accessed: "2026-11-15" },
    ],
    "t|ent:euler-criterion": [
      { source: "michaelpenn", url: "https://www.youtube.com/watch?v=eKjjAr4EvmU", title: "Number Theory | The Legendre Symbol and Euler's Criterion", kind: "video", lang: "en", minutes: 10, fit: "main", accessed: "2026-11-15" },
    ],
    "t|ent:euler-phi-multiplicative": [
      { source: "michaelpenn", url: "https://www.youtube.com/watch?v=HdpQk5cPB8Q", title: "Number Theory | The Multiplicativity of Euler's Totient Function", kind: "video", lang: "en", minutes: 13, fit: "main", accessed: "2026-11-15" },
    ],
    "t|ent:euler-theorem": [
      { source: "michaelpenn", url: "https://www.youtube.com/watch?v=ijT3pmmal00", title: "Number Theory | Euler's Theorem Proof", kind: "video", lang: "en", minutes: 11, fit: "main", accessed: "2026-11-15" },
    ],
    "t|ent:fermat-little-theorem": [
      { source: "mathologer", url: "https://www.youtube.com/watch?v=_9fbBSxhkuA", title: "Fermat’s HUGE little theorem, pseudoprimes and Futurama", kind: "video", lang: "en", minutes: 19, fit: "main", accessed: "2026-11-15" },
      { source: "michaelpenn", url: "https://www.youtube.com/watch?v=kC6j6dregRs", title: "a geometric proof of Fermat's little theorem.", kind: "video", lang: "en", minutes: 14, fit: "main", accessed: "2026-11-15" },
      { source: "michaelpenn", url: "https://www.youtube.com/watch?v=OkQJGql8os8", title: "Number Theory | Fermat's Little Theorem", kind: "video", lang: "en", minutes: 6.2, fit: "main", accessed: "2026-11-15" },
    ],
    "t|ent:fibonacci-gcd": [
      { source: "michaelpenn", url: "https://www.youtube.com/watch?v=8NRIvWK7eC0", title: "Greatest Common Divisor of Fibonacci Numbers", kind: "video", lang: "en", minutes: 24, fit: "main", accessed: "2026-11-15" },
    ],
    "t|ent:fundamental-theorem-of-arithmetic": [
      { source: "michaelpenn", url: "https://www.youtube.com/watch?v=VkhJp2Ue_r0", title: "Number Theory | Fundamental Theorem of Arithmetic", kind: "video", lang: "en", minutes: 13, fit: "main", accessed: "2026-11-15" },
    ],
    "t|ent:gauss-lemma": [
      { source: "michaelpenn", url: "https://www.youtube.com/watch?v=yV9gyT-qP3U", title: "Number Theory | Gauss' Lemma", kind: "video", lang: "en", minutes: 12, fit: "main", accessed: "2026-11-15" },
    ],
    "t|ent:infinitely-many-primes": [
      { source: "numberphile", url: "https://www.youtube.com/watch?v=ctC33JAV4FI", title: "Infinite Primes - Numberphile", kind: "video", lang: "en", minutes: 7.1, fit: "main", accessed: "2026-11-15" },
      { source: "michaelpenn", url: "https://www.youtube.com/watch?v=4InYqyNu6yI", title: "the nicest proof of the infinitude of primes", kind: "video", lang: "en", minutes: 16, fit: "main", accessed: "2026-11-15" },
    ],
    "t|ent:lucas-lehmer-test": [
      { source: "numberphile", url: "https://www.youtube.com/watch?v=PLL0mo5rHhk", title: "31 and Mersenne Primes - Numberphile", kind: "video", lang: "en", minutes: 6.6, fit: "part", note: "Mersenne primes and how they are tested.", accessed: "2026-11-15" },
    ],
    "t|ent:odd-perfect-conjecture": [
      { source: "numberphile", url: "https://www.youtube.com/watch?v=6Lm9EHhbJAY", title: "Euclid's Big Problem - Numberphile", kind: "video", lang: "en", minutes: 17, fit: "main", accessed: "2026-11-15" },
    ],
    "t|ent:quadratic-reciprocity": [
      { source: "mathologer", url: "https://www.youtube.com/watch?v=X63MWZIN3gM", title: "Why did they prove this amazing theorem in 200 different ways? Quadratic Reciprocity MASTERCLASS", kind: "video", lang: "en", minutes: 57, fit: "main", accessed: "2026-11-15" },
    ],
    "t|ent:wilson-theorem": [
      { source: "michaelpenn", url: "https://www.youtube.com/watch?v=KTnt0uW6qss", title: "Wilson's Theorem -- Number Theory 14", kind: "video", lang: "en", minutes: 29, fit: "main", accessed: "2026-11-15" },
      { source: "michaelpenn", url: "https://www.youtube.com/watch?v=uWoKhyKcEH4", title: "Number Theory | Wilson's Theorem", kind: "video", lang: "en", minutes: 9.2, fit: "main", accessed: "2026-11-15" },
    ],
    "t|fnt:aks-theorem": [
      { source: "numberphile", url: "https://www.youtube.com/watch?v=HvMSRWTE2mI", title: "Fool-Proof Test for Primes - Numberphile", kind: "video", lang: "en", minutes: 3.7, fit: "main", accessed: "2026-11-15" },
    ],
    "t|ft:eisenstein-criterion": [
      { source: "michaelpenn", url: "https://www.youtube.com/watch?v=WEFM0favZv0", title: "Abstract Algebra | Eisenstein's criterion", kind: "video", lang: "en", minutes: 23, fit: "main", accessed: "2026-11-15" },
    ],
    "t|ft:finite-fields": [
      { source: "numberphile", url: "https://www.youtube.com/watch?v=FCczHiXPVcA", title: "Finite Fields & Return of The Parker Square - Numberphile", kind: "video", lang: "en", minutes: 17, fit: "part", note: "Finite fields are introduced for a problem on magic squares.", accessed: "2026-11-15" },
    ],
    "t|ft:frobenius-endomorphism-homomorphism": [
      { source: "numberphile", url: "https://www.youtube.com/watch?v=vW5qLFDsZ30", title: "The Freshman's Dream (a classic mistake) - Numberphile", kind: "video", lang: "en", minutes: 20, fit: "main", accessed: "2026-11-15" },
    ],
    "t|ga:homomorphism-theorem": [
      { source: "mathemaniac", url: "https://www.youtube.com/watch?v=2kmIHyD8zTk", title: "Chapter 6: Homomorphism and (first) isomorphism theorem | Essence of Group Theory", kind: "video", lang: "en", minutes: 13, fit: "main", accessed: "2026-11-15" },
    ],
    "t|gal:abel-ruffini": [
      { source: "mathemaniac", url: "https://www.youtube.com/watch?v=zCU9tZ2VkWc", title: "Why you can't solve quintic equations (Galois theory approach) #SoME2", kind: "video", lang: "en", minutes: 45, fit: "main", accessed: "2026-11-15" },
      { source: "aleph0", url: "https://www.youtube.com/watch?v=9aUsTlBjspE", title: "The Insolvability of the Quintic", kind: "video", lang: "en", minutes: 10, fit: "main", accessed: "2026-11-15" },
    ],
    "t|gal:cardano-formula": [
      { source: "mathologer", url: "https://www.youtube.com/watch?v=N-KXStupwsc", title: "500 years of NOT teaching THE CUBIC FORMULA. What is it they think you can't handle?", kind: "video", lang: "en", minutes: 37, fit: "main", accessed: "2026-11-15" },
    ],
    "t|gal:fundamental-theorem-of-galois-theory": [
      { source: "aleph0", url: "https://www.youtube.com/watch?v=CwvuZ8aHyH4", title: "What is the square root of two? | The Fundamental Theorem of Galois Theory", kind: "video", lang: "en", minutes: 25, fit: "main", accessed: "2026-11-15" },
    ],
    "t|gal:solvability-by-radicals": [
      { source: "mathemaniac", url: "https://www.youtube.com/watch?v=zCU9tZ2VkWc", title: "Why you can't solve quintic equations (Galois theory approach) #SoME2", kind: "video", lang: "en", minutes: 45, fit: "part", note: "The criterion as the step that turns the quintic into a question about groups.", accessed: "2026-11-15" },
    ],
    "t|geo:alternate-segment-theorem": [
      { source: "eddiewoo", url: "https://www.youtube.com/watch?v=mum10EF2z1A", title: "Angle in the Alternate Segment Theorem", kind: "video", lang: "en", minutes: 11, fit: "main", accessed: "2026-11-15" },
    ],
    "t|geo:archimedes-quadrature-parabola": [
      { source: "numberphile", url: "https://www.youtube.com/watch?v=GAcUZ3my6E0", title: "Parabolas and Archimedes - Numberphile", kind: "video", lang: "en", minutes: 9.4, fit: "main", accessed: "2026-11-15" },
    ],
    "t|geo:archimedes-sphere-and-cylinder": [
      { source: "mathologer", url: "https://www.youtube.com/watch?v=5q_sfXY-va8", title: "Why are the formulas for the sphere so weird? (major upgrade of Archimedes' greatest discoveries)", kind: "video", lang: "en", minutes: 32, fit: "main", accessed: "2026-11-15" },
    ],
    "t|geo:ceva-theorem": [
      { source: "cuttheknot", url: "https://www.cut-the-knot.org/Generalization/ceva.shtml", title: "Ceva's Theorem", kind: "visual", lang: "en", fit: "main", accessed: "2026-11-15" },
    ],
    "t|geo:classical-constructions-impossible": [
      { source: "mathologer", url: "https://www.youtube.com/watch?v=O1sPvUr0YC0", title: "2000 years unsolved: Why is doubling cubes and squaring circles impossible?", kind: "video", lang: "en", minutes: 40, fit: "main", accessed: "2026-11-15" },
      { source: "anotherroof", url: "https://www.youtube.com/watch?v=Gdy1u4lsjDw", title: "Why are Most Polygons Impossible to Construct?", kind: "video", lang: "en", minutes: 54, fit: "part", note: "Constructible numbers and field degrees, applied to regular polygons.", accessed: "2026-11-15" },
    ],
    "t|geo:cross-ratio-invariant": [
      { source: "numberphile", url: "https://www.youtube.com/watch?v=ffvojZONF_A", title: "The Cross Ratio - Numberphile", kind: "video", lang: "en", minutes: 16, fit: "main", accessed: "2026-11-15" },
    ],
    "t|geo:gauss-bonnet-global": [
      { source: "mathemaniac", url: "https://www.youtube.com/watch?v=m2Ba6Mlv1LY", title: "The most important theorem in (differential) geometry | Euler characteristic #3", kind: "video", lang: "en", minutes: 22, fit: "main", accessed: "2026-11-15" },
    ],
    "t|geo:gauss-wantzel": [
      { source: "anotherroof", url: "https://www.youtube.com/watch?v=Gdy1u4lsjDw", title: "Why are Most Polygons Impossible to Construct?", kind: "video", lang: "en", minutes: 54, fit: "main", accessed: "2026-11-15" },
    ],
    "t|geo:heron-formula": [
      { source: "mathemaniac", url: "https://www.youtube.com/watch?v=LyI2BiyftvY", title: "4 DIFFERENT ways to prove Heron's formula", kind: "video", lang: "en", minutes: 15, fit: "main", accessed: "2026-11-15" },
    ],
    "t|geo:isoperimetric-inequality": [
      { source: "some", url: "https://www.youtube.com/watch?v=CFBa2ezTQJQ", title: "Why the Circle encloses the Largest Area | Explained using Hill Climbing #SoME2", kind: "video", lang: "en", fit: "main", accessed: "2026-11-15" },
    ],
    "t|geo:morley-trisector-theorem": [
      { source: "mathologer", url: "https://www.youtube.com/watch?v=gjhmh3yWiTI", title: "Math is Illuminati confirmed (PART 2): Morley's Miracle", kind: "video", lang: "en", minutes: 9.8, fit: "main", accessed: "2026-11-15" },
      { source: "cuttheknot", url: "https://www.cut-the-knot.org/triangle/Morley/index.shtml", title: "Morley's Miracle", kind: "visual", lang: "en", fit: "main", accessed: "2026-11-15" },
    ],
    "t|geo:nash-embedding-theorem": [
      { source: "numberphile2", url: "https://www.youtube.com/watch?v=5xQ4ePN79-M", title: "Nash Embedding Theorem - Numberphile", kind: "video", lang: "en", minutes: 14, fit: "main", accessed: "2026-11-15" },
      { source: "numberphile", url: "https://www.youtube.com/watch?v=5qu3WETuf6c", title: "Embedding a Torus (John Nash) - Numberphile", kind: "video", lang: "en", minutes: 13, fit: "part", note: "The isometric embedding of the flat torus.", accessed: "2026-11-15" },
    ],
    "t|geo:parallel-postulate-independent": [
      { source: "numberphile", url: "https://www.youtube.com/watch?v=H8Q0SoKT-A8", title: "A Problem with the Parallel Postulate - Numberphile", kind: "video", lang: "en", minutes: 14, fit: "main", accessed: "2026-11-15" },
      { source: "numberphile", url: "https://www.youtube.com/watch?v=PnW5IRvgvLY", title: "Ditching the Fifth Axiom - Numberphile", kind: "video", lang: "en", minutes: 7.1, fit: "main", accessed: "2026-11-15" },
    ],
    "t|geo:platonic-solids": [
      { source: "numberphile", url: "https://www.youtube.com/watch?v=gVzu1_12FUc", title: "5 Platonic Solids - Numberphile", kind: "video", lang: "en", minutes: 6.6, fit: "main", accessed: "2026-11-15" },
      { source: "mathigon", url: "https://mathigon.org/course/polyhedra/platonic", title: "Platonic Solids – Polygons and Polyhedra", kind: "interactive", lang: "en", fit: "main", accessed: "2026-11-15" },
    ],
    "t|geo:poncelet-closure-theorem": [
      { source: "numberphile", url: "https://www.youtube.com/watch?v=n5bw-Y13pdY", title: "Poncelet's Porism - Numberphile", kind: "video", lang: "en", minutes: 7.1, fit: "main", accessed: "2026-11-15" },
    ],
    "t|geo:ptolemy-theorem": [
      { source: "mathologer", url: "https://www.youtube.com/watch?v=rr1fzjvqztY", title: "Ptolemy’s Theorem and the Almagest: we just found the best visual proof in 2000 years", kind: "video", lang: "en", minutes: 33, fit: "main", accessed: "2026-11-15" },
      { source: "numberphile", url: "https://www.youtube.com/watch?v=bJOuzqu3MUQ", title: "A Miraculous Proof (Ptolemy's Theorem) - Numberphile", kind: "video", lang: "en", minutes: 38, fit: "main", accessed: "2026-11-15" },
      { source: "cuttheknot", url: "https://www.cut-the-knot.org/proofs/ptolemy.shtml", title: "Ptolemy's Theorem", kind: "visual", lang: "en", fit: "main", accessed: "2026-11-15" },
    ],
    "t|geo:pythagorean-theorem": [
      { source: "mathologer", url: "https://www.youtube.com/watch?v=p-0SOWbzUYI", title: "Visualising Pythagoras: ultimate proofs and crazy contortions", kind: "video", lang: "en", minutes: 21, fit: "main", accessed: "2026-11-15" },
      { source: "mathologer", url: "https://www.youtube.com/watch?v=Y5wiWCR9Axc", title: "Pythagoras twisted squares: Why did they not teach you any of this in school?", kind: "video", lang: "en", minutes: 39, fit: "main", accessed: "2026-11-15" },
      { source: "mathigon", url: "https://mathigon.org/course/triangles/pythagoras", title: "Pythagoras’ Theorem – Triangles and Trigonometry", kind: "interactive", lang: "en", fit: "main", accessed: "2026-11-15" },
      { source: "cuttheknot", url: "https://www.cut-the-knot.org/pythagoras/index.shtml", title: "Pythagorean Theorem and its many proofs", kind: "visual", lang: "en", fit: "main", accessed: "2026-11-15" },
    ],
    "t|geo:squaring-the-circle-impossible": [
      { source: "numberphile", url: "https://www.youtube.com/watch?v=CMP9a2J4Bqw", title: "Squaring the Circle - Numberphile", kind: "video", lang: "en", minutes: 7.6, fit: "main", accessed: "2026-11-15" },
      { source: "mathologer", url: "https://www.youtube.com/watch?v=O1sPvUr0YC0", title: "2000 years unsolved: Why is doubling cubes and squaring circles impossible?", kind: "video", lang: "en", minutes: 40, fit: "part", note: "Squaring the circle beside the other classical problems.", accessed: "2026-11-15" },
    ],
    "t|geo:theorema-egregium": [
      { source: "numberphile", url: "https://www.youtube.com/watch?v=gi-TBlh44gY", title: "The Remarkable Way We Eat Pizza - Numberphile", kind: "video", lang: "en", minutes: 7.7, fit: "main", accessed: "2026-11-15" },
      { source: "mathemaniac", url: "https://www.youtube.com/watch?v=7Ju9f9odKX4", title: "Theorema Egregium: why all maps are wrong", kind: "video", lang: "en", minutes: 40, fit: "main", accessed: "2026-11-15" },
      { source: "some", url: "https://www.youtube.com/watch?v=HeBP3MG-WHg", title: "Why there are no perfect maps (and why we eat pizza the way we do)", kind: "video", lang: "en", fit: "main", accessed: "2026-11-15" },
    ],
    "t|gr:euler-hierholzer-theorem": [
      { source: "mathigon", url: "https://mathigon.org/course/graph-theory/bridges", title: "The Bridges of Königsberg – Graphs and Networks", kind: "interactive", lang: "en", fit: "main", accessed: "2026-11-15" },
    ],
    "t|gr:euler-polyhedron-formula": [
      { source: "3blue1brown", url: "https://www.youtube.com/watch?v=-9OUyo8NFZg", title: "Euler's Formula and Graph Duality", kind: "video", lang: "en", minutes: 7.5, fit: "main", accessed: "2026-11-15" },
    ],
    "t|gr:five-color-theorem": [
      { source: "numberphile", url: "https://www.youtube.com/watch?v=NgbK43jB4rQ", title: "The Four Color Map Theorem - Numberphile", kind: "video", lang: "en", minutes: 14, fit: "part", note: "The five colour theorem as the provable step on the way to four colours.", accessed: "2026-11-15" },
    ],
    "t|gr:four-color-theorem": [
      { source: "numberphile", url: "https://www.youtube.com/watch?v=NgbK43jB4rQ", title: "The Four Color Map Theorem - Numberphile", kind: "video", lang: "en", minutes: 14, fit: "main", accessed: "2026-11-15" },
      { source: "mathigon", url: "https://mathigon.org/course/graph-theory/map-colouring", title: "Map Colouring – Graphs and Networks", kind: "interactive", lang: "en", fit: "main", accessed: "2026-11-15" },
    ],
    "t|gr:hall-marriage-theorem": [
      { source: "mathologer", url: "https://www.youtube.com/watch?v=EQXiGwC3LO8", title: "Sex and Marriage Theorems", kind: "video", lang: "en", minutes: 21, fit: "part", note: "Hall's marriage theorem beside the stable marriage problem.", accessed: "2026-11-15" },
    ],
    "t|gr:hoffman-singleton-theorem": [
      { source: "visualinsight", url: "https://blogs.ams.org/visualinsight/2016/02/01/hoffman-singleton-graph/", title: "Hoffman–Singleton Graph", kind: "visual", lang: "en", fit: "part", note: "The picture shows the Hoffman–Singleton graph, the Moore graph of degree 7 of the theorem.", accessed: "2026-11-15" },
    ],
    "t|gr:kruskal-tree-theorem": [
      { source: "numberphile", url: "https://www.youtube.com/watch?v=3P6DWAwwViU", title: "The Enormous TREE(3) - Numberphile", kind: "video", lang: "en", minutes: 9.0, fit: "part", note: "The number TREE(3), whose finiteness follows from the theorem.", accessed: "2026-11-15" },
    ],
    "t|gr:matrix-tree-theorem": [
      { source: "anotherroof", url: "https://www.youtube.com/watch?v=6_wDiBVttTM", title: "Why Do Determinants Count Trees?", kind: "video", lang: "en", minutes: 29, fit: "main", accessed: "2026-11-15" },
    ],
    "t|gr:reconstruction-conjecture": [
      { source: "numberphile", url: "https://www.youtube.com/watch?v=dWVCl4p-Zyc", title: "The Graph Reconstruction Conjecture - Numberphile", kind: "video", lang: "en", minutes: 25, fit: "main", accessed: "2026-11-15" },
    ],
    "t|gt:burnside-lemma": [
      { source: "mathemaniac", url: "https://www.youtube.com/watch?v=6kfbotHL0fs", title: "Burnside's Lemma (Part 1) - combining group theory and combinatorics", kind: "video", lang: "en", minutes: 14, fit: "main", accessed: "2026-11-15" },
      { source: "mathemaniac", url: "https://www.youtube.com/watch?v=SLI9fiiObKs", title: "Burnside's Lemma (Part 2) - combining math, science and music", kind: "video", lang: "en", minutes: 10, fit: "main", accessed: "2026-11-15" },
    ],
    "t|gt:cauchy-theorem": [
      { source: "michaelpenn", url: "https://www.youtube.com/watch?v=C3iqYHeWYVk", title: "Cauchy's Theorem in group theory", kind: "video", lang: "en", minutes: 19, fit: "main", accessed: "2026-11-15" },
    ],
    "t|gt:cayley-theorem": [
      { source: "mathemaniac", url: "https://www.youtube.com/watch?v=sNX3txN9zc4", title: "Chapter 7: Group actions, symmetric group and Cayley’s theorem | Essence of Group Theory", kind: "video", lang: "en", minutes: 11, fit: "main", accessed: "2026-11-15" },
      { source: "michaelpenn", url: "https://www.youtube.com/watch?v=K-FpUrr4Sa8", title: "Abstract Algebra | Cayley's Theorem", kind: "video", lang: "en", minutes: 13, fit: "main", accessed: "2026-11-15" },
    ],
    "t|gt:classification-of-cyclic-groups": [
      { source: "michaelpenn", url: "https://www.youtube.com/watch?v=wHaNv_rCzTs", title: "Abstract Algebra | The classification of cyclic groups.", kind: "video", lang: "en", minutes: 18, fit: "main", accessed: "2026-11-15" },
    ],
    "t|gt:classification-of-finite-simple-groups": [
      { source: "epicmathtime", url: "https://www.youtube.com/watch?v=bKi1i_49yrw", title: "10,000 page proof! The Classification of Finite Simple Groups", kind: "video", lang: "en", minutes: 8.5, fit: "main", accessed: "2026-11-15" },
      { source: "3blue1brown", url: "https://www.youtube.com/watch?v=mH0oCDa74tE", title: "Group theory, abstraction, and the 196,883-dimensional monster", kind: "video", lang: "en", minutes: 22, fit: "part", note: "The classification and the monster group in the second half.", accessed: "2026-11-15" },
      { source: "anotherroof", url: "https://www.youtube.com/watch?v=dxRf3vHbuoA", title: "Why Do Sporadic Groups Exist?", kind: "video", lang: "en", minutes: 33, fit: "part", note: "The sporadic groups within the classification.", accessed: "2026-11-15" },
    ],
    "t|gt:first-isomorphism-theorem": [
      { source: "mathemaniac", url: "https://www.youtube.com/watch?v=2kmIHyD8zTk", title: "Chapter 6: Homomorphism and (first) isomorphism theorem | Essence of Group Theory", kind: "video", lang: "en", minutes: 13, fit: "main", accessed: "2026-11-15" },
      { source: "michaelpenn", url: "https://www.youtube.com/watch?v=JiS43Twomsk", title: "Abstract Algebra | First Isomorphism Theorem for Groups", kind: "video", lang: "en", minutes: 16, fit: "main", accessed: "2026-11-15" },
    ],
    "t|gt:lagrange-theorem": [
      { source: "mathemaniac", url: "https://www.youtube.com/watch?v=fkJCpOwYgxo", title: "Chapter 3: Lagrange's theorem, Subgroups and Cosets | Essence of Group Theory", kind: "video", lang: "en", minutes: 14, fit: "main", accessed: "2026-11-15" },
      { source: "michaelpenn", url: "https://www.youtube.com/watch?v=jmlook_QhXA", title: "Abstract Algebra | Lagrange's Theorem", kind: "video", lang: "en", minutes: 14, fit: "main", accessed: "2026-11-15" },
    ],
    "t|gt:monster-existence": [
      { source: "numberphile", url: "https://www.youtube.com/watch?v=jsSeoGpiWsw", title: "Monster Group (John Conway) - Numberphile", kind: "video", lang: "en", minutes: 16, fit: "main", accessed: "2026-11-15" },
      { source: "3blue1brown", url: "https://www.youtube.com/watch?v=mH0oCDa74tE", title: "Group theory, abstraction, and the 196,883-dimensional monster", kind: "video", lang: "en", minutes: 22, fit: "part", note: "The second half is about the sporadic groups and the monster.", accessed: "2026-11-15" },
    ],
    "t|gt:second-isomorphism-theorem": [
      { source: "michaelpenn", url: "https://www.youtube.com/watch?v=2Y-nsro1bBo", title: "Abstract Algebra | The Second Isomorphism Theorem for Groups", kind: "video", lang: "en", minutes: 17, fit: "main", accessed: "2026-11-15" },
    ],
    "t|gt:third-isomorphism-theorem": [
      { source: "michaelpenn", url: "https://www.youtube.com/watch?v=vdUybvyOlqY", title: "Abstract Algebra | The third isomorphism theorem for groups.", kind: "video", lang: "en", minutes: 9.3, fit: "main", accessed: "2026-11-15" },
    ],
    "t|it:diffie-hellman-correctness": [
      { source: "pbsinfiniteseries", url: "https://www.youtube.com/watch?v=ESPT_36pUFc", title: "The Mathematics of Diffie-Hellman Key Exchange | Infinite Series", kind: "video", lang: "en", minutes: 14, fit: "main", accessed: "2026-11-15" },
    ],
    "t|it:sampling-theorem": [
      { source: "zachstar", url: "https://www.youtube.com/watch?v=Jv5FU8oUWEY", title: "The intuition behind the Nyquist-Shannon Sampling Theorem", kind: "video", lang: "en", minutes: 11, fit: "main", accessed: "2026-11-15" },
    ],
    "t|la:matrix-of-linear-map-theorem": [
      { source: "3blue1brown", url: "https://www.youtube.com/watch?v=kYB8IZa5AuE", title: "Linear transformations and matrices | Chapter 3, Essence of linear algebra", kind: "video", lang: "en", minutes: 11, fit: "main", accessed: "2026-11-15" },
    ],
    "t|la:spectral-theorem": [
      { source: "tomrocksmaths", url: "https://www.youtube.com/watch?v=ADwsk9G5s_8", title: "Oxford Linear Algebra: Spectral Theorem Proof", kind: "video", lang: "en", minutes: 35, fit: "main", accessed: "2026-11-15" },
    ],
    "t|lie:geometric-langlands-conjecture": [
      { source: "quanta", url: "https://www.youtube.com/watch?v=xuLCPv6smwo", title: "A Step Closer to a 'Grand Unified Theory of Math': Geometric Langlands", kind: "video", lang: "en", minutes: 8.8, fit: "main", accessed: "2026-11-15" },
    ],
    "t|lie:lie-correspondence": [
      { source: "mathemaniac", url: "https://www.youtube.com/watch?v=ZRca3Ggpy_g", title: "What is Lie theory? Here is the big picture. | Lie groups, algebras, brackets #3", kind: "video", lang: "en", minutes: 22, fit: "part", note: "The passage between Lie groups and Lie algebras in an overview of Lie theory.", accessed: "2026-11-15" },
    ],
    "t|lo:goedel-first-incompleteness": [
      { source: "numberphile", url: "https://www.youtube.com/watch?v=O4ndIDcDSGc", title: "Gödel's Incompleteness Theorem - Numberphile", kind: "video", lang: "en", minutes: 14, fit: "main", accessed: "2026-11-15" },
      { source: "veritasium", url: "https://www.youtube.com/watch?v=HeQX2HjkcNo", title: "Math's Fundamental Flaw", kind: "video", lang: "en", minutes: 34, fit: "main", accessed: "2026-11-15" },
    ],
    "t|lo:goodstein-theorem": [
      { source: "numberphile", url: "https://www.youtube.com/watch?v=0Le7NgS-wO0", title: "Way Bigger Than Graham's Number (Goodstein Sequence) - Numberphile", kind: "video", lang: "en", minutes: 17, fit: "main", accessed: "2026-11-15" },
    ],
    "t|mp:heisenberg-uncertainty": [
      { source: "3blue1brown", url: "https://www.youtube.com/watch?v=MBnnXbOM5S4", title: "The more general uncertainty principle, regarding Fourier transforms", kind: "video", lang: "en", minutes: 18, fit: "main", accessed: "2026-11-15" },
      { source: "veritasium", url: "https://www.youtube.com/watch?v=a8FTr2qMutA", title: "Heisenberg's Uncertainty Principle Explained", kind: "video", lang: "en", minutes: 4.2, fit: "main", accessed: "2026-11-15" },
    ],
    "t|mp:yang-mills-mass-gap": [
      { source: "tomrocksmaths", url: "https://www.youtube.com/watch?v=Ae9lTCUzJjE", title: "Yang Mills Mass Gap Hypothesis with Martin Hairer (2014 Fields Medal)", kind: "video", lang: "en", minutes: 26, fit: "main", accessed: "2026-11-15" },
    ],
    "t|num:fft-complexity": [
      { source: "veritasium", url: "https://www.youtube.com/watch?v=nmgFG7PUHfo", title: "The Most Underrated Algorithm", kind: "video", lang: "en", minutes: 27, fit: "part", note: "The algorithm of the title is the fast Fourier transform; the video tells its history and how it works.", accessed: "2026-11-15" },
    ],
    "t|num:runge-phenomenon": [
      { source: "standupmaths", url: "https://www.youtube.com/watch?v=F_43oTnTXiw", title: "Beware the Runge Spikes!", kind: "video", lang: "en", minutes: 17, fit: "main", accessed: "2026-11-15" },
    ],
    "t|opt:arrow-impossibility": [
      { source: "pbsinfiniteseries", url: "https://www.youtube.com/watch?v=AhVR7gFMKNg", title: "Arrow's Impossibility Theorem | Infinite Series", kind: "video", lang: "en", minutes: 15, fit: "main", accessed: "2026-11-15" },
      { source: "veritasium", url: "https://www.youtube.com/watch?v=qf7ws2DF-zk", title: "Why Democracy Is Mathematically Impossible", kind: "video", lang: "en", minutes: 24, fit: "main", accessed: "2026-11-15" },
    ],
    "t|opt:black-scholes-formula": [
      { source: "veritasium", url: "https://www.youtube.com/watch?v=A5w-dEgIU1M", title: "The Equation That Beat Wall Street", kind: "video", lang: "en", minutes: 30, fit: "main", accessed: "2026-11-15" },
    ],
    "t|opt:condorcet-paradox": [
      { source: "numberphile", url: "https://www.youtube.com/watch?v=B09THPzM42c", title: "Voting Paradoxes - Numberphile", kind: "video", lang: "en", minutes: 11, fit: "main", accessed: "2026-11-15" },
      { source: "pbsinfiniteseries", url: "https://www.youtube.com/watch?v=HoAnYQZrNrQ", title: "Voting Systems and the Condorcet Paradox | Infinite Series", kind: "video", lang: "en", minutes: 12, fit: "main", accessed: "2026-11-15" },
    ],
    "t|opt:lagrange-multiplier-rule": [
      { source: "trefor", url: "https://www.youtube.com/watch?v=8mjcnxGMwFo", title: "Lagrange Multipliers | Geometric Meaning & Full Example", kind: "video", lang: "en", minutes: 12, fit: "main", accessed: "2026-11-15" },
    ],
    "t|pr:bayes-formula": [
      { source: "3blue1brown", url: "https://www.youtube.com/watch?v=HZGCoVF3YvM", title: "Bayes theorem, the geometry of changing beliefs", kind: "video", lang: "en", minutes: 15, fit: "main", accessed: "2026-11-15" },
      { source: "trefor", url: "https://www.youtube.com/watch?v=XQoLVl31ZfQ", title: "Bayes' Theorem - The Simplest Case", kind: "video", lang: "en", minutes: 5.5, fit: "main", accessed: "2026-11-15" },
      { source: "seeingtheory", url: "https://seeing-theory.brown.edu/bayesian-inference/index.html", title: "Seeing Theory - Bayesian Inference", kind: "interactive", lang: "en", fit: "part", note: "The section \"Bayes' Theorem\" of the chapter.", accessed: "2026-11-15" },
    ],
    "t|pr:birthday-problem": [
      { source: "numberphile", url: "https://www.youtube.com/watch?v=OUQVhnuTMVU", title: "Closer Look at the Birthday Paradox - Numberphile", kind: "video", lang: "en", minutes: 17, fit: "main", accessed: "2026-11-15" },
    ],
    "t|pr:buffon-needle": [
      { source: "numberphile", url: "https://www.youtube.com/watch?v=sJVivjuMfWA", title: "Pi and Buffon's Matches - Numberphile", kind: "video", lang: "en", minutes: 6.5, fit: "main", accessed: "2026-11-15" },
    ],
    "t|pr:central-limit-theorem": [
      { source: "3blue1brown", url: "https://www.youtube.com/watch?v=zeJD6dqJ5lo", title: "But what is the Central Limit Theorem?", kind: "video", lang: "en", minutes: 31, fit: "main", accessed: "2026-11-15" },
      { source: "seeingtheory", url: "https://seeing-theory.brown.edu/probability-distributions/index.html", title: "Seeing Theory - Probability Distributions", kind: "interactive", lang: "en", fit: "part", note: "The section \"Central Limit Theorem\" of the chapter.", accessed: "2026-11-15" },
    ],
    "t|pr:coupon-collector": [
      { source: "standupmaths", url: "https://www.youtube.com/watch?v=BstloCx8KDk", title: "The Coupon Collector's Problem (with Geoff Marshall)", kind: "video", lang: "en", minutes: 16, fit: "main", accessed: "2026-11-15" },
      { source: "vcubingx", url: "https://www.youtube.com/watch?v=khoRV9BFdJE", title: "The Coupon Collector's Problem", kind: "video", lang: "en", minutes: 9.1, fit: "main", accessed: "2026-11-15" },
    ],
    "t|pr:percolation-phase-transition": [
      { source: "some", url: "https://www.youtube.com/watch?v=a-767WnbaCQ", title: "Percolation: a Mathematical Phase Transition", kind: "video", lang: "en", fit: "main", accessed: "2026-11-15" },
    ],
    "t|rt:monstrous-moonshine": [
      { source: "3blue1brown", url: "https://www.youtube.com/watch?v=mH0oCDa74tE", title: "Group theory, abstraction, and the 196,883-dimensional monster", kind: "video", lang: "en", minutes: 22, fit: "part", note: "The monster group and the number 196,883; moonshine is mentioned at the end.", accessed: "2026-11-15" },
    ],
    "t|st:axiom-of-choice": [
      { source: "mathologer", url: "https://www.youtube.com/watch?v=aDOP0XynAzA", title: "Death by infinity puzzles and the Axiom of Choice", kind: "video", lang: "en", minutes: 12, fit: "main", accessed: "2026-11-15" },
      { source: "pbsinfiniteseries", url: "https://www.youtube.com/watch?v=hcRZadc5KpI", title: "How the Axiom of Choice Gives Sizeless Sets | Infinite Series", kind: "video", lang: "en", minutes: 13, fit: "main", accessed: "2026-11-15" },
      { source: "veritasium", url: "https://www.youtube.com/watch?v=_cr46G2K5Fo", title: "The Most Controversial Idea In Math", kind: "video", lang: "en", minutes: 33, fit: "main", accessed: "2026-11-15" },
      { source: "epicmathtime", url: "https://www.youtube.com/watch?v=Nnt4hyJYfGA", title: "The Axiom of Choice | Epic Math Time", kind: "video", lang: "en", minutes: 6.4, fit: "main", accessed: "2026-11-15" },
    ],
    "t|st:continuum-hypothesis": [
      { source: "aleph0", url: "https://www.youtube.com/watch?v=neYulXSt7Tc", title: "The unsolvable problem that launched a revolution in set theory", kind: "video", lang: "en", minutes: 7.2, fit: "main", accessed: "2026-11-15" },
    ],
    "t|st:independence-of-ch": [
      { source: "aleph0", url: "https://www.youtube.com/watch?v=neYulXSt7Tc", title: "The unsolvable problem that launched a revolution in set theory", kind: "video", lang: "en", minutes: 7.2, fit: "main", accessed: "2026-11-15" },
    ],
    "t|st:induction-principle": [
      { source: "numberphile", url: "https://www.youtube.com/watch?v=DhZORrqL3xI", title: "The Magic of Induction - Numberphile", kind: "video", lang: "en", minutes: 18, fit: "main", accessed: "2026-11-15" },
    ],
    "t|st:reals-uncountable": [
      { source: "quanta", url: "https://www.youtube.com/watch?v=jITZ_lIlpH8", title: "The Paper That Proved Infinity Has Different Sizes", kind: "video", lang: "en", minutes: 14, fit: "main", accessed: "2026-11-15" },
      { source: "pbsinfiniteseries", url: "https://www.youtube.com/watch?v=i7c2qz7sO0I", title: "A Hierarchy of Infinities | Infinite Series | PBS Digital Studios", kind: "video", lang: "en", minutes: 8.1, fit: "main", accessed: "2026-11-15" },
    ],
    "t|st:russell-paradox": [
      { source: "michaelpenn", url: "https://www.youtube.com/watch?v=n4kBhD8-hH0", title: "The set of all sets -- Russell's Paradox.", kind: "video", lang: "en", minutes: 10, fit: "main", accessed: "2026-11-15" },
      { source: "veritasium", url: "https://www.youtube.com/watch?v=HeQX2HjkcNo", title: "Math's Fundamental Flaw", kind: "video", lang: "en", minutes: 34, fit: "part", note: "The paradox within the history of the foundations of mathematics.", accessed: "2026-11-15" },
    ],
    "t|sta:stein-inadmissibility": [
      { source: "numberphile", url: "https://www.youtube.com/watch?v=FUQwijSDzg8", title: "The Stein Paradox - Numberphile", kind: "video", lang: "en", minutes: 21, fit: "main", accessed: "2026-11-15" },
      { source: "mathemaniac", url: "https://www.youtube.com/watch?v=cUqoHQDinCM", title: "The weirdest paradox in statistics (and machine learning)", kind: "video", lang: "en", minutes: 22, fit: "main", accessed: "2026-11-15" },
    ],
    "t|top:banach-fixed-point": [
      { source: "trefor", url: "https://www.youtube.com/watch?v=qHnXE_h5c2M", title: "What is cos( cos( cos( cos( cos( cos( cos( cos( cos( cos( cos( cos(…?? // Banach Fixed Point Theorem", kind: "video", lang: "en", minutes: 9.2, fit: "main", accessed: "2026-11-15" },
    ],
    "t|top:borsuk-ulam-theorem": [
      { source: "3blue1brown", url: "https://www.youtube.com/watch?v=yuVqxCSsE7c", title: "Using topology for discrete problems | The Borsuk-Ulam theorem and stolen necklaces", kind: "video", lang: "en", minutes: 19, fit: "main", accessed: "2026-11-15" },
    ],
    "t|top:brouwer-fixed-point-theorem": [
      { source: "numberphile", url: "https://www.youtube.com/watch?v=6PmuWFWVKDE", title: "The Fixed Point Theorem - Numberphile", kind: "video", lang: "en", minutes: 18, fit: "main", accessed: "2026-11-15" },
      { source: "pbsinfiniteseries", url: "https://www.youtube.com/watch?v=djaSbHKK5yc", title: "Proving Brouwer's Fixed Point Theorem | Infinite Series", kind: "video", lang: "en", minutes: 9.0, fit: "main", accessed: "2026-11-15" },
      { source: "trefor", url: "https://www.youtube.com/watch?v=oX9aPNF6_h8", title: "A beautiful combinatorical proof of the Brouwer Fixed Point Theorem   - Via Sperner's Lemma", kind: "video", lang: "en", minutes: 20, fit: "main", accessed: "2026-11-15" },
      { source: "vsauce", url: "https://www.youtube.com/watch?v=csInNn6pfT4", title: "Fixed Points", kind: "video", lang: "en", minutes: 16, fit: "part", note: "Fixed points in general, with Brouwer's theorem as one case.", accessed: "2026-11-15" },
    ],
    "t|top:hairy-ball-theorem": [
      { source: "3blue1brown", url: "https://www.youtube.com/watch?v=BHdbsHFs2P0", title: "Why you can't comb a hairy ball, and why we care", kind: "video", lang: "en", minutes: 30, fit: "main", accessed: "2026-11-15" },
    ],
    "t|top:ham-sandwich-theorem": [
      { source: "numberphile", url: "https://www.youtube.com/watch?v=YCXmUi56rao", title: "Ham Sandwich Problem - Numberphile", kind: "video", lang: "en", minutes: 5.9, fit: "main", accessed: "2026-11-15" },
      { source: "trefor", url: "https://www.youtube.com/watch?v=Mh0rtVfLfs0", title: "Topology is weird: The Ham Sandwich Theorem", kind: "video", lang: "en", minutes: 13, fit: "main", accessed: "2026-11-15" },
    ],
    "t|top:heine-borel": [
      { source: "michaelpenn", url: "https://www.youtube.com/watch?v=7n7wV8s3jpc", title: "Real Analysis | The Heine-Borel Theorem", kind: "video", lang: "en", minutes: 18, fit: "main", accessed: "2026-11-15" },
    ],
    "t|top:poincare-conjecture": [
      { source: "numberphile", url: "https://www.youtube.com/watch?v=GItmC9lxeco", title: "Poincaré Conjecture - Numberphile", kind: "video", lang: "en", minutes: 8.9, fit: "main", accessed: "2026-11-15" },
      { source: "aleph0", url: "https://www.youtube.com/watch?v=PwRl5W-whTs", title: "Poincare Conjecture and Ricci Flow | A Million Dollar Problem in Topology", kind: "video", lang: "en", minutes: 8.4, fit: "main", accessed: "2026-11-15" },
    ],
    "t|top:smale-sphere-eversion": [
      { source: "mathologer", url: "https://www.youtube.com/watch?v=ixduANVe0gg", title: "Smale's inside out paradox", kind: "video", lang: "en", minutes: 14, fit: "main", accessed: "2026-11-15" },
    ],
    "t|top:stokes-theorem": [
      { source: "mathemaniac", url: "https://www.youtube.com/watch?v=6B9eWS1GCR0", title: "Generalised Stokes' Theorem | Differential forms #3", kind: "video", lang: "en", minutes: 20, fit: "main", accessed: "2026-11-15" },
      { source: "aleph0", url: "https://www.youtube.com/watch?v=1lGM5DEdMaw", title: "Stokes' Theorem on Manifolds", kind: "video", lang: "en", minutes: 6.3, fit: "main", accessed: "2026-11-15" },
      { source: "trefor", url: "https://www.youtube.com/watch?v=0UvNF_cfBJ4", title: "Stokes' Theorem // Geometric Intuition & Statement  //  Vector Calculus", kind: "video", lang: "en", minutes: 8.5, fit: "main", accessed: "2026-11-15" },
    ],
    "t|top:thurston-geometrization": [
      { source: "aleph0", url: "https://www.youtube.com/watch?v=PwRl5W-whTs", title: "Poincare Conjecture and Ricci Flow | A Million Dollar Problem in Topology", kind: "video", lang: "en", minutes: 8.4, fit: "part", note: "Ricci flow and the proof of the Poincaré conjecture, a case of geometrization.", accessed: "2026-11-15" },
    ],
    // theories and programs (todo B445)
    "y|ag:field-with-one-element": [
      { source: "peakmath", url: "https://www.youtube.com/watch?v=YTCE2SXguwU", title: "The Dream: Riemann Hypothesis and F1 (RH Saga S1E1)", kind: "video", lang: "en", minutes: 24, fit: "part", note: "The field with one element as the dream of a proof of the Riemann hypothesis modelled on the Weil conjectures.", accessed: "2026-11-15" },
    ],
    "y|ag:intersection-theory": [
      { source: "numberphile", url: "https://www.youtube.com/watch?v=NWahomDHaDs", title: "The Journey to 3264 - Numberphile", kind: "video", lang: "en", year: 2023, minutes: 20, fit: "part", note: "The 3264 conics tangent to five given conics, the classical problem of enumerative geometry that intersection theory solves.", accessed: "2026-11-16" },
    ],
    "y|ag:varieties-over-finite-fields": [
      { source: "peakmath", url: "https://www.youtube.com/watch?v=peZRbPvvrzg", title: "The Weil Conjectures (RH Saga S1E11)", kind: "video", lang: "en", year: 2025, minutes: 32, fit: "main", accessed: "2026-11-16" },
    ],
    "y|ana:lebesgue-integration": [
      { source: "vcubingx", url: "https://www.youtube.com/watch?v=LDNDTOVnKJk", title: "A horizontal integral?! Introduction to Lebesgue Integration", kind: "video", lang: "en", year: 2020, minutes: 9.9, fit: "main", accessed: "2026-11-16" },
      { source: "3blue1brown", url: "https://www.youtube.com/watch?v=cyW5z-M2yzw", title: "Music And Measure Theory", kind: "video", lang: "en", year: 2015, minutes: 13, fit: "part", note: "Measure: the rational numbers fit into open sets of arbitrarily small total length.", accessed: "2026-11-16" },
    ],
    "y|ar:langlands-program": [
      { source: "quanta", url: "https://www.youtube.com/watch?v=_bJeKUosqoY", title: "The Biggest Project in Modern Mathematics", kind: "video", lang: "en", year: 2022, minutes: 13, fit: "main", accessed: "2026-11-16" },
      { source: "numberphile", url: "https://www.youtube.com/watch?v=4dyytPboqvE", title: "The Langlands Program - Numberphile", kind: "video", lang: "en", year: 2023, minutes: 63, fit: "main", accessed: "2026-11-16" },
      { source: "peakmath", url: "https://www.youtube.com/watch?v=4bzSFNCiKrk", title: "L-functions and the Langlands program (RH Saga S1E2)", kind: "video", lang: "en", year: 2023, minutes: 50, fit: "part", note: "Langlands reciprocity: motivic L-functions are automorphic, shown on two examples.", accessed: "2026-11-16" },
    ],
    "y|ar:sieve-theory": [
      { source: "veritasium", url: "https://www.youtube.com/watch?v=8HBDE-msUjw", title: "We're 99.9% sure this pattern is true, but no one can prove it", kind: "video", lang: "en", year: 2026, minutes: 42, fit: "part", note: "Sieves from Eratosthenes to the ones behind bounded gaps between primes (Zhang, Maynard).", accessed: "2026-11-16" },
    ],
    "y|cc:np-completeness": [
      { source: "polylog", url: "https://www.youtube.com/watch?v=6OPsH8PK7xM", title: "What P vs NP is actually about", kind: "video", lang: "en", year: 2024, minutes: 18, fit: "main", accessed: "2026-11-16" },
      { source: "quanta", url: "https://www.youtube.com/watch?v=pQsdygaYcE4", title: "P vs NP Explained: Computer Science's Biggest Puzzle", kind: "video", lang: "en", year: 2023, minutes: 20, fit: "part", note: "NP-complete problems (satisfiability, knapsack, travelling salesman) in the account of the P versus NP problem.", accessed: "2026-11-16" },
    ],
    "y|cv:optimal-transport": [
      { source: "tomrocksmaths", url: "https://www.youtube.com/watch?v=jyL6ZECM7oM", title: "Alessio Figalli (2018 Fields Medal) explains Optimal Transport", kind: "video", lang: "en", year: 2019, minutes: 8.8, fit: "main", accessed: "2026-11-16" },
    ],
    "y|ent:continued-fraction-theory": [
      { source: "mathologer", url: "https://www.youtube.com/watch?v=CaasbfdJdJg", title: "Infinite fractions and the most irrational number", kind: "video", lang: "en", year: 2016, minutes: 13, fit: "part", note: "Continued fractions and their convergents, used to find the number worst approximated by rationals.", accessed: "2026-11-16" },
    ],
    "y|fa:distribution-theory": [
      { source: "trefor", url: "https://www.youtube.com/watch?v=SxNVcCVj-3c", title: "The Dirac Delta 'Function': How to model an impulse or infinite spike", kind: "video", lang: "en", year: 2020, minutes: 9.4, fit: "part", note: "The Dirac delta as a generalized function, defined by its integral against other functions.", accessed: "2026-11-16" },
    ],
    "y|gal:galois-theory": [
      { source: "mathemaniac", url: "https://www.youtube.com/watch?v=zCU9tZ2VkWc", title: "Why you can't solve quintic equations (Galois theory approach) #SoME2", kind: "video", lang: "en", year: 2022, minutes: 45, fit: "main", accessed: "2026-11-16" },
      { source: "aleph0", url: "https://www.youtube.com/watch?v=CwvuZ8aHyH4", title: "What is the square root of two? | The Fundamental Theorem of Galois Theory", kind: "video", lang: "en", year: 2021, minutes: 25, fit: "main", accessed: "2026-11-16" },
      { source: "aleph0", url: "https://www.youtube.com/watch?v=9aUsTlBjspE", title: "The Insolvability of the Quintic", kind: "video", lang: "en", year: 2021, minutes: 10, fit: "main", accessed: "2026-11-16" },
    ],
    "y|gm:evolutionary-game-theory": [
      { source: "veritasium", url: "https://www.youtube.com/watch?v=mUxt--mMjwA", title: "Evolutionarily Stable Strategies ft. Richard Dawkins", kind: "video", lang: "en", year: 2015, minutes: 4.5, fit: "main", accessed: "2026-11-16" },
      { source: "veritasium", url: "https://www.youtube.com/watch?v=mScpHTIi-kM", title: "Once you understand game theory, you understand the world.", kind: "video", lang: "en", year: 2023, minutes: 27, fit: "part", note: "Axelrod's tournaments and the spread of strategies in a population playing the repeated prisoner's dilemma.", accessed: "2026-11-16" },
    ],
    "y|gt:classification-program": [
      { source: "epicmathtime", url: "https://www.youtube.com/watch?v=bKi1i_49yrw", title: "10,000 page proof! The Classification of Finite Simple Groups", kind: "video", lang: "en", year: 2019, minutes: 8.5, fit: "main", accessed: "2026-11-16" },
      { source: "anotherroof", url: "https://www.youtube.com/watch?v=dxRf3vHbuoA", title: "Why Do Sporadic Groups Exist?", kind: "video", lang: "en", year: 2023, minutes: 33, fit: "part", note: "The classification and its 26 sporadic groups, with the Mathieu groups as example.", accessed: "2026-11-16" },
      { source: "3blue1brown", url: "https://www.youtube.com/watch?v=mH0oCDa74tE", title: "Group theory, abstraction, and the 196,883-dimensional monster", kind: "video", lang: "en", year: 2020, minutes: 22, fit: "part", note: "The classification of finite simple groups and the monster, after an introduction to groups.", accessed: "2026-11-16" },
    ],
    "y|lie:geometric-langlands-program": [
      { source: "quanta", url: "https://www.youtube.com/watch?v=xuLCPv6smwo", title: "A Step Closer to a 'Grand Unified Theory of Math': Geometric Langlands", kind: "video", lang: "en", year: 2025, minutes: 8.8, fit: "main", accessed: "2026-11-16" },
    ],
    "y|lo:first-order-logic": [
      { source: "anotherroof", url: "https://www.youtube.com/watch?v=JVjv0CCzHok", title: "How to Read Logic", kind: "video", lang: "en", year: 2022, minutes: 28, fit: "part", note: "Reading formulas with quantifiers and connectives, the language of first-order logic.", accessed: "2026-11-16" },
      { source: "trefor", url: "https://www.youtube.com/watch?v=GJpezCUMOxA", title: "Universal and Existential Quantifiers,  ∀ \"For All\" and ∃ \"There Exists\"", kind: "video", lang: "en", year: 2017, minutes: 9.5, fit: "part", note: "The universal and the existential quantifier.", accessed: "2026-11-16" },
    ],
    "y|lo:hilbert-program": [
      { source: "veritasium", url: "https://www.youtube.com/watch?v=HeQX2HjkcNo", title: "Math's Fundamental Flaw", kind: "video", lang: "en", year: 2021, minutes: 34, fit: "part", note: "Hilbert's questions on completeness, consistency and decidability, and the answers of Gödel and Turing.", accessed: "2026-11-16" },
    ],
    "y|lo:peano-arithmetic": [
      { source: "pbsinfiniteseries", url: "https://www.youtube.com/watch?v=3gBoP8jZ1Is", title: "What Does It Mean to Be a Number? (The Peano Axioms) | Infinite Series", kind: "video", lang: "en", year: 2018, minutes: 11, fit: "main", accessed: "2026-11-16" },
    ],
    "y|mp:general-relativity": [
      { source: "veritasium", url: "https://www.youtube.com/watch?v=XRr1kaXKBsU", title: "What Everyone Gets Wrong About Gravity", kind: "video", lang: "en", year: 2020, minutes: 18, fit: "main", accessed: "2026-11-16" },
    ],
    "y|mp:quantum-mechanics": [
      { source: "welchlabs", url: "https://www.youtube.com/watch?v=uVKMY-WTrVo", title: "What is the i really doing in Schrödinger's equation?", kind: "video", lang: "en", year: 2024, minutes: 25, fit: "part", note: "The Schrödinger equation and the role of the imaginary unit in the time evolution of the wave function.", accessed: "2026-11-16" },
      { source: "3blue1brown", url: "https://www.youtube.com/watch?v=MBnnXbOM5S4", title: "The more general uncertainty principle, regarding Fourier transforms", kind: "video", lang: "en", year: 2018, minutes: 18, fit: "part", note: "The uncertainty principle as a property of the Fourier transform, applied to wave functions.", accessed: "2026-11-16" },
    ],
    "y|st:zfc": [
      { source: "anotherroof", url: "https://www.youtube.com/watch?v=dKtsjQtigag", title: "What IS a Number? As Explained by a Mathematician", kind: "video", lang: "en", year: 2022, minutes: 43, fit: "part", note: "The axioms of set theory after Russell's paradox, and the natural numbers built from them.", accessed: "2026-11-16" },
      { source: "pbsinfiniteseries", url: "https://www.youtube.com/watch?v=VCksQ6g2yh0", title: "Defining Infinity | Infinite Series", kind: "video", lang: "en", year: 2018, minutes: 12, fit: "part", note: "How axiomatic set theory, in particular the axiom of infinity, admits infinite sets.", accessed: "2026-11-16" },
      { source: "veritasium", url: "https://www.youtube.com/watch?v=_cr46G2K5Fo", title: "The Most Controversial Idea In Math", kind: "video", lang: "en", year: 2025, minutes: 33, fit: "part", note: "Zermelo's axiom of choice and why it is controversial.", accessed: "2026-11-16" },
    ],
    "y|top:de-rham-theory": [
      { source: "aleph0", url: "https://www.youtube.com/watch?v=2ptFnIj71SM", title: "The derivative isn't what you think it is.", kind: "video", lang: "en", year: 2020, minutes: 9.7, fit: "part", note: "Differential forms, the exterior derivative and the cohomology they define.", accessed: "2026-11-16" },
    ],
    "y|top:geometrization-program": [
      { source: "aleph0", url: "https://www.youtube.com/watch?v=PwRl5W-whTs", title: "Poincare Conjecture and Ricci Flow | A Million Dollar Problem in Topology", kind: "video", lang: "en", year: 2020, minutes: 8.5, fit: "part", note: "Ricci flow with surgery, Perelman's route to the Poincaré conjecture as part of geometrization.", accessed: "2026-11-16" },
    ],
    "y|top:singular-homology-theory": [
      { source: "aleph0", url: "https://www.youtube.com/watch?v=5xLe77iTHuQ", title: "What is algebraic topology?", kind: "video", lang: "en", year: 2025, minutes: 15, fit: "part", note: "Homology groups as a count of holes, in an introduction to algebraic topology.", accessed: "2026-11-16" },
    ],
  },
};
