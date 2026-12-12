// Profile of the area Information theory and coding (todo B255). Texts by hand; the lists of the profile (main concepts and
// theorems, open conjectures, relations to other areas) come from the data. Fields:
// reports/B255 2026-11-13 Steckbriefe/auftrag-texte.md.
window.IT_PROFILE = {
  area: {
    about: "Quantitative limits for storing, transmitting and protecting information, and the codes that come close to them. " +
      "The folder covers MSC 94A (information theory, signals, cryptography) and 94B (error-correcting codes): entropy and " +
      "mutual information, source and channel coding, sampling and reconstruction of signals, cryptographic schemes, and " +
      "the construction and bounds of codes.",
    questions: [
      { text: "How far can the output of a given source be compressed, without loss or with a given distortion?", ref: "94A" },
      { text: "At what rate can information be sent reliably over a noisy channel, and by which codes can this be done efficiently?", ref: "94A, 94B" },
      { text: "How many codewords can a code of given length and minimum distance have?", ref: "94B" },
      { text: "From which samples or how few linear measurements can a signal be reconstructed?", ref: "94A" },
      { text: "Which secrecy is possible unconditionally, and which only under assumptions on the cost of computation?", ref: "94A" },
    ],
    thinking: [
      { tag: "typical sequences", text: "For long sequences from a source almost all probability lies on about 2<sup>nH</sup> typical sequences of nearly equal probability; coding theorems count these sequences." },
      { tag: "random coding", text: "A code with small error probability exists because a randomly chosen code has small error probability on average." },
      { tag: "converses via Fano", text: "Upper bounds on rates come from entropy inequalities such as Fano's inequality and the data processing inequality." },
      { tag: "algebraic codes", text: "Codewords are evaluations of polynomials or elements of ideals; the minimum distance follows from bounds on the number of roots." },
      { tag: "linear programming bounds", text: "The distance distribution of a code satisfies linear inequalities; optimizing over them bounds the size of every code (Delsarte)." },
    ],
    origin: "Nyquist (1924, 1928) and Hartley (1928) studied the speed of telegraph transmission and proposed a logarithmic " +
      "measure of information. Shannon's paper “A mathematical theory of communication” (1948) founded the area with " +
      "entropy, channel capacity and the coding theorems; his paper on secrecy systems (1949) did the same for " +
      "cryptography. Hamming (1950) and Golay (1949) constructed the first error-correcting codes, and Reed–Solomon and " +
      "BCH codes followed around 1960. Diffie and Hellman (1976) and Rivest, Shamir and Adleman (1977) introduced " +
      "public-key cryptography. From the 1990s turbo codes, low-density parity-check codes and polar codes came close to " +
      "or reached capacity with efficient decoding.",
    events: [
      { year: 1924, text: "Nyquist: “Certain factors affecting telegraph speed”" },
      { year: 1928, text: "Hartley: “Transmission of information”, a logarithmic measure of information" },
      { year: 1962, text: "Gallager: low-density parity-check codes" },
      { year: 1993, text: "Berrou, Glavieux, Thitimajshima: turbo codes" },
      { year: 2001, text: "Rijndael adopted as the Advanced Encryption Standard (AES)" },
    ],
    sources: [
      { who: "T. M. Cover, J. A. Thomas", title: "Elements of Information Theory", year: "2nd ed. 2006", note: "94A" },
      { who: "I. Csiszár, J. Körner", title: "Information Theory: Coding Theorems for Discrete Memoryless Systems", year: "2nd ed. 2011", note: "94A" },
      { who: "F. J. MacWilliams, N. J. A. Sloane", title: "The Theory of Error-Correcting Codes", year: "1977", note: "94B" },
      { who: "J. H. van Lint", title: "Introduction to Coding Theory", year: "3rd ed. 1999", note: "94B" },
      { who: "J. Katz, Y. Lindell", title: "Introduction to Modern Cryptography", year: "3rd ed. 2020", note: "94A60" },
      { who: "S. Foucart, H. Rauhut", title: "A Mathematical Introduction to Compressive Sensing", year: "2013", note: "sampling, sparse recovery" },
    ],
  },
};
