// Written proofs: freely accessible texts that carry out a proof of a statement (todo B604; glossary "geschriebener Beweis").
// Written only by tests/import-written-proofs.js; never edit by hand. The fields and rules stand in
// shared_scripts/written-proof-rules.js and graphs/DATENMODELL.md 2.11; check: node tests/check-written-proofs.js.
window.WRITTEN_PROOFS = {
  sources: [
    {"id":"proofwiki","name":"ProofWiki","url":"https://proofwiki.org/","kind":"wiki"},
    {"id":"math-ucdavis-edu","name":"math.ucdavis.edu","url":"https://math.ucdavis.edu/","kind":"notes"},
    {"id":"jirka-org","name":"jirka.org","url":"https://jirka.org/","kind":"textbook"},
    {"id":"wikipedia","name":"Wikipedia","url":"https://en.wikipedia.org/","kind":"wiki"},
    {"id":"terrytao-wordpress-com","name":"terrytao.wordpress.com","url":"https://terrytao.wordpress.com/","kind":"textbook"},
    {"id":"people-math-sc-edu","name":"people.math.sc.edu","url":"https://people.math.sc.edu/","kind":"textbook"},
    {"id":"linear-axler-net","name":"linear.axler.net","url":"https://linear.axler.net/","kind":"textbook"},
    {"id":"jmilne-org","name":"jmilne.org","url":"https://jmilne.org/","kind":"notes"},
    {"id":"dec41-user-srcf-net","name":"dec41.user.srcf.net","url":"https://dec41.user.srcf.net/","kind":"notes"},
    {"id":"sites-math-washington-edu","name":"sites.math.washington.edu","url":"https://sites.math.washington.edu/","kind":"notes"},
    {"id":"empslocal-ex-ac-uk","name":"empslocal.ex.ac.uk","url":"https://empslocal.ex.ac.uk/","kind":"survey"},
    {"id":"math-uni-duesseldorf-de","name":"math.uni-duesseldorf.de","url":"https://math.uni-duesseldorf.de/","kind":"notes"},
    {"id":"arxiv","name":"arXiv","url":"https://arxiv.org/","kind":"arxiv"},
    {"id":"pi-math-cornell-edu","name":"pi.math.cornell.edu","url":"https://pi.math.cornell.edu/","kind":"notes"},
    {"id":"wstein-org","name":"wstein.org","url":"https://wstein.org/","kind":"textbook"},
    {"id":"akash-ganguly-github-io","name":"akash-ganguly.github.io","url":"https://akash-ganguly.github.io/","kind":"survey"},
    {"id":"math-leidenuniv-nl","name":"math.leidenuniv.nl","url":"https://math.leidenuniv.nl/","kind":"survey"},
    {"id":"iuuk-mff-cuni-cz","name":"iuuk.mff.cuni.cz","url":"https://iuuk.mff.cuni.cz/","kind":"notes"},
    {"id":"math-brown-edu","name":"math.brown.edu","url":"https://math.brown.edu/","kind":"textbook"},
    {"id":"webpages-charlotte-edu","name":"webpages.charlotte.edu","url":"https://webpages.charlotte.edu/","kind":"notes"},
    {"id":"lucatrevisan-github-io","name":"lucatrevisan.github.io","url":"https://lucatrevisan.github.io/","kind":"notes"},
    {"id":"math-mit-edu","name":"math.mit.edu","url":"https://math.mit.edu/","kind":"notes"},
    {"id":"raw-githubusercontent-com","name":"raw.githubusercontent.com","url":"https://raw.githubusercontent.com/","kind":"wiki"},
    {"id":"mosullivan-sdsu-edu","name":"mosullivan.sdsu.edu","url":"https://mosullivan.sdsu.edu/","kind":"notes"},
    {"id":"math-berkeley-edu","name":"math.berkeley.edu","url":"https://math.berkeley.edu/","kind":"original"},
    {"id":"ustinovskiy-github-io","name":"ustinovskiy.github.io","url":"https://ustinovskiy.github.io/","kind":"notes"},
    {"id":"pub-math-leidenuniv-nl","name":"pub.math.leidenuniv.nl","url":"https://pub.math.leidenuniv.nl/","kind":"notes"},
    {"id":"math-chalmers-se","name":"math.chalmers.se","url":"https://math.chalmers.se/","kind":"notes"},
    {"id":"people-mpim-bonn-mpg-de","name":"people.mpim-bonn.mpg.de","url":"https://people.mpim-bonn.mpg.de/","kind":"survey"},
    {"id":"williamchen-mathematics-info","name":"williamchen-mathematics.info","url":"https://williamchen-mathematics.info/","kind":"notes"},
    {"id":"gdz-sub-uni-goettingen-de","name":"gdz.sub.uni-goettingen.de","url":"https://gdz.sub.uni-goettingen.de/","kind":"original"},
    {"id":"ocw-mit-edu","name":"ocw.mit.edu","url":"https://ocw.mit.edu/","kind":"notes"},
    {"id":"annals-math-princeton-edu","name":"annals.math.princeton.edu","url":"https://annals.math.princeton.edu/","kind":"original"},
    {"id":"math-stanford-edu","name":"math.stanford.edu","url":"https://math.stanford.edu/","kind":"original"},
    {"id":"numdam-org","name":"numdam.org","url":"https://numdam.org/","kind":"original"},
    {"id":"github-com","name":"github.com","url":"https://github.com/","kind":"original"},
    {"id":"gwern-net","name":"gwern.net","url":"https://gwern.net/","kind":"original"},
    {"id":"dpmms-cam-ac-uk","name":"dpmms.cam.ac.uk","url":"https://dpmms.cam.ac.uk/","kind":"original"},
    {"id":"ams-org","name":"ams.org","url":"https://ams.org/","kind":"survey"},
    {"id":"whitman-edu","name":"whitman.edu","url":"https://whitman.edu/","kind":"textbook"},
    {"id":"math-mcgill-ca","name":"math.mcgill.ca","url":"https://math.mcgill.ca/","kind":"notes"},
    {"id":"web-ma-utexas-edu","name":"web.ma.utexas.edu","url":"https://web.ma.utexas.edu/","kind":"notes"},
    {"id":"inference-org-uk","name":"inference.org.uk","url":"https://inference.org.uk/","kind":"textbook"},
    {"id":"people-lids-mit-edu","name":"people.lids.mit.edu","url":"https://people.lids.mit.edu/","kind":"textbook"},
    {"id":"www-users-cse-umn-edu","name":"www-users.cse.umn.edu","url":"https://www-users.cse.umn.edu/","kind":"notes"},
    {"id":"math-columbia-edu","name":"math.columbia.edu","url":"https://math.columbia.edu/","kind":"notes"},
    {"id":"kurims-kyoto-u-ac-jp","name":"kurims.kyoto-u.ac.jp","url":"https://kurims.kyoto-u.ac.jp/","kind":"original"},
    {"id":"maths-gla-ac-uk","name":"maths.gla.ac.uk","url":"https://maths.gla.ac.uk/","kind":"notes"},
    {"id":"mathweb-ucsd-edu","name":"mathweb.ucsd.edu","url":"https://mathweb.ucsd.edu/","kind":"notes"},
    {"id":"personal-science-psu-edu","name":"personal.science.psu.edu","url":"https://personal.science.psu.edu/","kind":"notes"},
    {"id":"kconrad-math-uconn-edu","name":"kconrad.math.uconn.edu","url":"https://kconrad.math.uconn.edu/","kind":"notes"},
    {"id":"plclark-github-io","name":"plclark.github.io","url":"https://plclark.github.io/","kind":"notes"},
    {"id":"kam-mff-cuni-cz","name":"kam.mff.cuni.cz","url":"https://kam.mff.cuni.cz/","kind":"notes"},
    {"id":"public-csusm-edu","name":"public.csusm.edu","url":"https://public.csusm.edu/","kind":"notes"},
    {"id":"esaga-uni-duisburg-essen-de","name":"esaga.uni-duisburg-essen.de","url":"https://esaga.uni-duisburg-essen.de/","kind":"notes"},
    {"id":"warwick-ac-uk","name":"warwick.ac.uk","url":"https://warwick.ac.uk/","kind":"notes"},
    {"id":"slc-openlogicproject-org","name":"slc.openlogicproject.org","url":"https://slc.openlogicproject.org/","kind":"textbook"},
    {"id":"ic-openlogicproject-org","name":"ic.openlogicproject.org","url":"https://ic.openlogicproject.org/","kind":"textbook"},
    {"id":"builds-openlogicproject-org","name":"builds.openlogicproject.org","url":"https://builds.openlogicproject.org/","kind":"textbook"},
    {"id":"judsonbooks-org","name":"judsonbooks.org","url":"https://judsonbooks.org/","kind":"textbook"},
    {"id":"msp-org","name":"msp.org","url":"https://msp.org/","kind":"original"},
    {"id":"timroughgarden-org","name":"timroughgarden.org","url":"https://timroughgarden.org/","kind":"notes"},
    {"id":"eml-berkeley-edu","name":"eml.berkeley.edu","url":"https://eml.berkeley.edu/","kind":"notes"},
    {"id":"maths-tcd-ie","name":"maths.tcd.ie","url":"https://maths.tcd.ie/","kind":"notes"},
    {"id":"cs-ubc-ca","name":"cs.ubc.ca","url":"https://cs.ubc.ca/","kind":"notes"},
    {"id":"math-bme-hu","name":"math.bme.hu","url":"https://math.bme.hu/","kind":"notes"},
    {"id":"webpages-ciencias-ulisboa-pt","name":"webpages.ciencias.ulisboa.pt","url":"https://webpages.ciencias.ulisboa.pt/","kind":"notes"},
    {"id":"cs-cornell-edu","name":"cs.cornell.edu","url":"https://cs.cornell.edu/","kind":"notes"},
    {"id":"web-math-ucsb-edu","name":"web.math.ucsb.edu","url":"https://web.math.ucsb.edu/","kind":"notes"},
    {"id":"math-stonybrook-edu","name":"math.stonybrook.edu","url":"https://math.stonybrook.edu/","kind":"notes"},
    {"id":"people-math-aau-dk","name":"people.math.aau.dk","url":"https://people.math.aau.dk/","kind":"notes"},
    {"id":"home-mathematik-uni-freiburg-de","name":"home.mathematik.uni-freiburg.de","url":"https://home.mathematik.uni-freiburg.de/","kind":"notes"},
    {"id":"karagila-org","name":"karagila.org","url":"https://karagila.org/","kind":"notes"},
    {"id":"theory-cs-princeton-edu","name":"theory.cs.princeton.edu","url":"https://theory.cs.princeton.edu/","kind":"textbook"},
    {"id":"eccc-weizmann-ac-il","name":"eccc.weizmann.ac.il","url":"https://eccc.weizmann.ac.il/","kind":"notes"},
    {"id":"ics-uci-edu","name":"ics.uci.edu","url":"https://ics.uci.edu/","kind":"notes"},
    {"id":"thomas-math-gatech-edu","name":"thomas.math.gatech.edu","url":"https://thomas.math.gatech.edu/","kind":"notes"},
    {"id":"web-math-princeton-edu","name":"web.math.princeton.edu","url":"https://web.math.princeton.edu/","kind":"notes"},
    {"id":"people-math-ethz-ch","name":"people.math.ethz.ch","url":"https://people.math.ethz.ch/","kind":"notes"},
    {"id":"indico-ictp-it","name":"indico.ictp.it","url":"https://indico.ictp.it/","kind":"notes"},
    {"id":"mn-uio-no","name":"mn.uio.no","url":"https://mn.uio.no/","kind":"notes"},
    {"id":"library-slmath-org","name":"library.slmath.org","url":"https://library.slmath.org/","kind":"survey"},
    {"id":"math-utah-edu","name":"math.utah.edu","url":"https://math.utah.edu/","kind":"notes"},
    {"id":"pagine-dm-unipi-it","name":"pagine.dm.unipi.it","url":"https://pagine.dm.unipi.it/","kind":"notes"},
    {"id":"math-franklin-uga-edu","name":"math.franklin.uga.edu","url":"https://math.franklin.uga.edu/","kind":"textbook"},
    {"id":"gamma-im-uj-edu-pl","name":"gamma.im.uj.edu.pl","url":"https://gamma.im.uj.edu.pl/","kind":"notes"},
    {"id":"agag-gathmann-math-rptu-de","name":"agag-gathmann.math.rptu.de","url":"https://agag-gathmann.math.rptu.de/","kind":"notes"},
    {"id":"therisingsea-org","name":"therisingsea.org","url":"https://therisingsea.org/","kind":"notes"},
    {"id":"stacks","name":"The Stacks Project","url":"https://stacks.math.columbia.edu/","kind":"wiki"},
    {"id":"dept-math-lsa-umich-edu","name":"dept.math.lsa.umich.edu","url":"https://dept.math.lsa.umich.edu/","kind":"textbook"},
    {"id":"webhomes-maths-ed-ac-uk","name":"webhomes.maths.ed.ac.uk","url":"https://webhomes.maths.ed.ac.uk/","kind":"notes"},
    {"id":"mccuan-math-gatech-edu","name":"mccuan.math.gatech.edu","url":"https://mccuan.math.gatech.edu/","kind":"notes"},
    {"id":"drorbn-net","name":"drorbn.net","url":"https://drorbn.net/","kind":"notes"},
    {"id":"css-au-dk","name":"css.au.dk","url":"https://css.au.dk/","kind":"notes"},
    {"id":"galileoandeinstein-phys-virginia-edu","name":"galileoandeinstein.phys.virginia.edu","url":"https://galileoandeinstein.phys.virginia.edu/","kind":"notes"},
    {"id":"phys-libretexts-org","name":"phys.libretexts.org","url":"https://phys.libretexts.org/","kind":"notes"},
    {"id":"math-uni-hamburg-de","name":"math.uni-hamburg.de","url":"https://math.uni-hamburg.de/","kind":"notes"},
    {"id":"webspace-science-uu-nl","name":"webspace.science.uu.nl","url":"https://webspace.science.uu.nl/","kind":"notes"},
    {"id":"sites-uwm-edu","name":"sites.uwm.edu","url":"https://sites.uwm.edu/","kind":"notes"},
    {"id":"people-clas-ufl-edu","name":"people.clas.ufl.edu","url":"https://people.clas.ufl.edu/","kind":"notes"},
    {"id":"luisto-fi","name":"luisto.fi","url":"https://luisto.fi/","kind":"notes"},
    {"id":"cis-upenn-edu","name":"cis.upenn.edu","url":"https://cis.upenn.edu/","kind":"textbook"},
    {"id":"services-math-duke-edu","name":"services.math.duke.edu","url":"https://services.math.duke.edu/","kind":"textbook"},
    {"id":"terrytao-files-wordpress-com","name":"terrytao.files.wordpress.com","url":"https://terrytao.files.wordpress.com/","kind":"textbook"},
    {"id":"math-u-szeged-hu","name":"math.u-szeged.hu","url":"https://math.u-szeged.hu/","kind":"notes"},
    {"id":"archive-org","name":"archive.org","url":"https://archive.org/","kind":"original"},
    {"id":"ime-usp-br","name":"ime.usp.br","url":"https://ime.usp.br/","kind":"notes"},
    {"id":"cs-uwaterloo-ca","name":"cs.uwaterloo.ca","url":"https://cs.uwaterloo.ca/","kind":"notes"},
    {"id":"personal-math-ubc-ca","name":"personal.math.ubc.ca","url":"https://personal.math.ubc.ca/","kind":"notes"},
    {"id":"cowles-yale-edu","name":"cowles.yale.edu","url":"https://cowles.yale.edu/","kind":"original"},
    {"id":"sites-math-northwestern-edu","name":"sites.math.northwestern.edu","url":"https://sites.math.northwestern.edu/","kind":"notes"},
    {"id":"kennthng-github-io","name":"kennthng.github.io","url":"https://kennthng.github.io/","kind":"notes"},
    {"id":"people-math-wisc-edu","name":"people.math.wisc.edu","url":"https://people.math.wisc.edu/","kind":"notes"},
    {"id":"eclass-b-uoa-gr","name":"eclass-b.uoa.gr","url":"https://eclass-b.uoa.gr/","kind":"notes"},
    {"id":"joelshapiro-org","name":"joelshapiro.org","url":"https://joelshapiro.org/","kind":"notes"},
    {"id":"people-maths-ox-ac-uk","name":"people.maths.ox.ac.uk","url":"https://people.maths.ox.ac.uk/","kind":"notes"},
    {"id":"users-renyi-hu","name":"users.renyi.hu","url":"https://users.renyi.hu/","kind":"original"},
    {"id":"mathworld","name":"Wolfram MathWorld","url":"https://mathworld.wolfram.com/","kind":"encyclopedia"},
    {"id":"planetmath","name":"PlanetMath","url":"https://planetmath.org/","kind":"encyclopedia"},
    {"id":"logicmatters-net","name":"logicmatters.net","url":"https://logicmatters.net/","kind":"notes"},
    {"id":"web-mit-edu","name":"web.mit.edu","url":"https://web.mit.edu/","kind":"notes"},
    {"id":"zenodo-org","name":"zenodo.org","url":"https://zenodo.org/","kind":"notes"},
    {"id":"stat-cmu-edu","name":"stat.cmu.edu","url":"https://stat.cmu.edu/","kind":"notes"},
    {"id":"dummit-cos-northeastern-edu","name":"dummit.cos.northeastern.edu","url":"https://dummit.cos.northeastern.edu/","kind":"notes"},
    {"id":"authors-library-caltech-edu","name":"authors.library.caltech.edu","url":"https://authors.library.caltech.edu/","kind":"notes"},
    {"id":"math-ucsd-edu","name":"math.ucsd.edu","url":"https://math.ucsd.edu/","kind":"notes"},
    {"id":"sci-brooklyn-cuny-edu","name":"sci.brooklyn.cuny.edu","url":"https://sci.brooklyn.cuny.edu/","kind":"notes"},
    {"id":"math-utoronto-ca","name":"math.utoronto.ca","url":"https://math.utoronto.ca/","kind":"notes"},
    {"id":"sites-math-rutgers-edu","name":"sites.math.rutgers.edu","url":"https://sites.math.rutgers.edu/","kind":"notes"},
    {"id":"math-ias-edu","name":"math.ias.edu","url":"https://math.ias.edu/","kind":"notes"},
    {"id":"teorth-github-io","name":"teorth.github.io","url":"https://teorth.github.io/","kind":"notes"},
    {"id":"florisvandoorn-com","name":"florisvandoorn.com","url":"https://florisvandoorn.com/","kind":"notes"},
    {"id":"pages-uoregon-edu","name":"pages.uoregon.edu","url":"https://pages.uoregon.edu/","kind":"notes"},
    {"id":"math-ucla-edu","name":"math.ucla.edu","url":"https://math.ucla.edu/","kind":"notes"},
    {"id":"nlab","name":"nLab","url":"https://ncatlab.org/","kind":"wiki"},
    {"id":"cglab-ca","name":"cglab.ca","url":"https://cglab.ca/","kind":"notes"},
    {"id":"ems-press","name":"ems.press","url":"https://ems.press/","kind":"notes"},
    {"id":"math-uni-bonn-de","name":"math.uni-bonn.de","url":"https://math.uni-bonn.de/","kind":"notes"},
    {"id":"websites-math-leidenuniv-nl","name":"websites.math.leidenuniv.nl","url":"https://websites.math.leidenuniv.nl/","kind":"notes"},
    {"id":"qjqqyy-github-io","name":"qjqqyy.github.io","url":"https://qjqqyy.github.io/","kind":"notes"},
    {"id":"ahhwuhu-github-io","name":"ahhwuhu.github.io","url":"https://ahhwuhu.github.io/","kind":"notes"},
    {"id":"pitmonticone-github-io","name":"pitmonticone.github.io","url":"https://pitmonticone.github.io/","kind":"notes"},
  ],
  items: {
    "c|cc:ackermann-function": [
      {"source":"wikipedia","url":"https://en.wikipedia.org/wiki/Ackermann_function","title":"Ackermann function","lang":"en","accessed":"2026-11-25","extent":"statement","via":"index"},
      {"source":"mathworld","url":"https://mathworld.wolfram.com/AckermannFunction.html","title":"Ackermann Function","lang":"en","accessed":"2026-11-25","extent":"statement","via":"index"},
      {"source":"planetmath","url":"https://planetmath.org/ackermannfunction","title":"Ackermann function","lang":"en","accessed":"2026-11-25","extent":"statement","via":"index"},
    ],
    "c|cc:alphabet": [
      {"source":"wikipedia","url":"https://en.wikipedia.org/wiki/Alphabet_(formal_languages)","title":"Alphabet (formal languages)","lang":"en","accessed":"2026-11-25","extent":"statement","via":"index"},
    ],
    "c|cc:ambiguous-grammar": [
      {"source":"wikipedia","url":"https://en.wikipedia.org/wiki/Ambiguous_grammar","title":"Ambiguous grammar","lang":"en","accessed":"2026-11-25","extent":"statement","via":"index"},
    ],
    "c|cc:aperiodic-monoid": [
      {"source":"wikipedia","url":"https://en.wikipedia.org/wiki/Aperiodic_semigroup","title":"Aperiodic semigroup","lang":"en","accessed":"2026-11-25","extent":"statement","via":"index"},
    ],
    "c|cc:arithmetical-hierarchy": [
      {"source":"wikipedia","url":"https://en.wikipedia.org/wiki/Arithmetical_hierarchy","title":"Arithmetical hierarchy","lang":"en","accessed":"2026-11-25","extent":"statement","via":"index"},
      {"source":"planetmath","url":"https://planetmath.org/arithmeticalhierarchy","title":"arithmetical hierarchy","lang":"en","accessed":"2026-11-25","extent":"statement","via":"index"},
    ],
    "c|cc:boolean-circuit": [
      {"source":"wikipedia","url":"https://en.wikipedia.org/wiki/Boolean_circuit","title":"Boolean circuit","lang":"en","accessed":"2026-11-25","extent":"statement","via":"index"},
      {"source":"mathworld","url":"https://mathworld.wolfram.com/BooleanCircuit.html","title":"Boolean Circuit","lang":"en","accessed":"2026-11-25","extent":"statement","via":"index"},
    ],
    "c|cc:boolean-function": [
      {"source":"wikipedia","url":"https://en.wikipedia.org/wiki/Boolean_function","title":"Boolean function","lang":"en","accessed":"2026-11-25","extent":"statement","via":"index"},
      {"source":"mathworld","url":"https://mathworld.wolfram.com/BooleanFunction.html","title":"Boolean Function","lang":"en","accessed":"2026-11-25","extent":"statement","via":"index"},
    ],
    "c|cc:bqp": [
      {"source":"wikipedia","url":"https://en.wikipedia.org/wiki/BQP","title":"BQP","lang":"en","accessed":"2026-11-25","extent":"statement","via":"index"},
    ],
    "c|cc:busy-beaver": [
      {"source":"wikipedia","url":"https://en.wikipedia.org/wiki/Busy_beaver","title":"Busy beaver","lang":"en","accessed":"2026-11-25","extent":"statement","via":"index"},
    ],
    "c|cc:chomsky-hierarchy": [
      {"source":"wikipedia","url":"https://en.wikipedia.org/wiki/Chomsky_hierarchy","title":"Chomsky hierarchy","lang":"en","accessed":"2026-11-25","extent":"statement","via":"index"},
      {"source":"planetmath","url":"https://planetmath.org/chomskyhierarchy","title":"Chomsky hierarchy","lang":"en","accessed":"2026-11-25","extent":"statement","via":"index"},
    ],
    "c|cc:chomsky-normal-form": [
      {"source":"wikipedia","url":"https://en.wikipedia.org/wiki/Chomsky_normal_form","title":"Chomsky normal form","lang":"en","accessed":"2026-11-25","extent":"statement","via":"index"},
    ],
    "c|cc:class-bpp": [
      {"source":"wikipedia","url":"https://en.wikipedia.org/wiki/BPP_(complexity)","title":"BPP (complexity)","lang":"en","accessed":"2026-11-25","extent":"statement","via":"index"},
    ],
    "c|cc:class-nc": [
      {"source":"wikipedia","url":"https://en.wikipedia.org/wiki/NC_(complexity)","title":"NC (complexity)","lang":"en","accessed":"2026-11-25","extent":"statement","via":"index"},
    ],
    "c|cc:class-np": [
      {"source":"wikipedia","url":"https://en.wikipedia.org/wiki/NP_(complexity)","title":"NP (complexity)","lang":"en","accessed":"2026-11-25","extent":"statement","via":"index"},
    ],
    "c|cc:class-p": [
      {"source":"wikipedia","url":"https://en.wikipedia.org/wiki/P_(complexity)","title":"P (complexity)","lang":"en","accessed":"2026-11-25","extent":"statement","via":"index"},
    ],
    "c|cc:class-pspace": [
      {"source":"wikipedia","url":"https://en.wikipedia.org/wiki/PSPACE","title":"PSPACE","lang":"en","accessed":"2026-11-25","extent":"statement","via":"index"},
    ],
    "c|cc:clique-problem": [
      {"source":"wikipedia","url":"https://en.wikipedia.org/wiki/Clique_problem","title":"Clique problem","lang":"en","accessed":"2026-11-25","extent":"statement","via":"index"},
    ],
    "c|cc:communication-complexity": [
      {"source":"wikipedia","url":"https://en.wikipedia.org/wiki/Communication_complexity","title":"Communication complexity","lang":"en","accessed":"2026-11-25","extent":"statement","via":"index"},
    ],
    "c|cc:computable-function": [
      {"source":"wikipedia","url":"https://en.wikipedia.org/wiki/Computable_function","title":"Computable function","lang":"en","accessed":"2026-11-25","extent":"statement","via":"index"},
      {"source":"mathworld","url":"https://mathworld.wolfram.com/ComputableFunction.html","title":"Computable Function","lang":"en","accessed":"2026-11-25","extent":"statement","via":"index"},
    ],
    "c|cc:computable-real-number": [
      {"source":"wikipedia","url":"https://en.wikipedia.org/wiki/Computable_number","title":"Computable number","lang":"en","accessed":"2026-11-25","extent":"statement","via":"index"},
    ],
    "c|cc:computably-enumerable-set": [
      {"source":"wikipedia","url":"https://en.wikipedia.org/wiki/Computably_enumerable_set","title":"Computably enumerable set","lang":"en","accessed":"2026-11-25","extent":"statement","via":"index"},
    ],
    "c|cc:context-free-grammar": [
      {"source":"wikipedia","url":"https://en.wikipedia.org/wiki/Context-free_grammar","title":"Context-free grammar","lang":"en","accessed":"2026-11-25","extent":"statement","via":"index"},
      {"source":"mathworld","url":"https://mathworld.wolfram.com/Context-FreeGrammar.html","title":"Context-Free Grammar","lang":"en","accessed":"2026-11-25","extent":"statement","via":"index"},
    ],
    "c|cc:context-free-language": [
      {"source":"wikipedia","url":"https://en.wikipedia.org/wiki/Context-free_language","title":"Context-free language","lang":"en","accessed":"2026-11-25","extent":"statement","via":"index"},
      {"source":"planetmath","url":"https://planetmath.org/contextfreelanguage","title":"context-free language","lang":"en","accessed":"2026-11-25","extent":"statement","via":"index"},
    ],
    "c|cc:context-sensitive-grammar": [
      {"source":"wikipedia","url":"https://en.wikipedia.org/wiki/Context-sensitive_grammar","title":"Context-sensitive grammar","lang":"en","accessed":"2026-11-25","extent":"statement","via":"index"},
    ],
    "c|cc:context-sensitive-language": [
      {"source":"wikipedia","url":"https://en.wikipedia.org/wiki/Context-sensitive_language","title":"Context-sensitive language","lang":"en","accessed":"2026-11-25","extent":"statement","via":"index"},
    ],
    "c|cc:decidable-set": [
      {"source":"wikipedia","url":"https://en.wikipedia.org/wiki/Computable_set","title":"Computable set","lang":"en","accessed":"2026-11-25","extent":"statement","via":"index"},
    ],
    "c|cc:dfa": [
      {"source":"wikipedia","url":"https://en.wikipedia.org/wiki/Deterministic_finite_automaton","title":"Deterministic finite automaton","lang":"en","accessed":"2026-11-25","extent":"statement","via":"index"},
      {"source":"planetmath","url":"https://planetmath.org/deterministicfiniteautomaton","title":"deterministic finite automaton","lang":"en","accessed":"2026-11-25","extent":"statement","via":"index"},
    ],
    "c|cc:diophantine-set": [
      {"source":"wikipedia","url":"https://en.wikipedia.org/wiki/Diophantine_set","title":"Diophantine set","lang":"en","accessed":"2026-11-25","extent":"statement","via":"index"},
    ],
    "c|cc:formal-grammar": [
      {"source":"wikipedia","url":"https://en.wikipedia.org/wiki/Formal_grammar","title":"Formal grammar","lang":"en","accessed":"2026-11-25","extent":"statement","via":"index"},
    ],
    "c|cc:formal-language": [
      {"source":"wikipedia","url":"https://en.wikipedia.org/wiki/Formal_language","title":"Formal language","lang":"en","accessed":"2026-11-25","extent":"statement","via":"index"},
      {"source":"mathworld","url":"https://mathworld.wolfram.com/FormalLanguage.html","title":"Formal Language","lang":"en","accessed":"2026-11-25","extent":"statement","via":"index"},
    ],
    "c|cc:halting-problem": [
      {"source":"wikipedia","url":"https://en.wikipedia.org/wiki/Halting_problem","title":"Halting problem","lang":"en","accessed":"2026-11-25","extent":"statement","via":"index"},
      {"source":"mathworld","url":"https://mathworld.wolfram.com/HaltingProblem.html","title":"Halting Problem","lang":"en","accessed":"2026-11-25","extent":"statement","via":"index"},
      {"source":"planetmath","url":"https://planetmath.org/haltingproblem","title":"halting problem","lang":"en","accessed":"2026-11-25","extent":"statement","via":"index"},
    ],
    "c|cc:hamiltonian-cycle-problem": [
      {"source":"wikipedia","url":"https://en.wikipedia.org/wiki/Hamiltonian_path_problem","title":"Hamiltonian path problem","lang":"en","accessed":"2026-11-25","extent":"statement","via":"index"},
    ],
    "c|cc:incompressible-string": [
      {"source":"wikipedia","url":"https://en.wikipedia.org/wiki/Incompressible_string","title":"Incompressible string","lang":"en","accessed":"2026-11-25","extent":"statement","via":"index"},
    ],
    "c|cc:interactive-proof-system": [
      {"source":"wikipedia","url":"https://en.wikipedia.org/wiki/Interactive_proof_system","title":"Interactive proof system","lang":"en","accessed":"2026-11-25","extent":"statement","via":"index"},
      {"source":"mathworld","url":"https://mathworld.wolfram.com/InteractiveProofSystem.html","title":"Interactive Proof System","lang":"en","accessed":"2026-11-25","extent":"statement","via":"index"},
    ],
    "c|cc:kolmogorov-complexity": [
      {"source":"wikipedia","url":"https://en.wikipedia.org/wiki/Kolmogorov_complexity","title":"Kolmogorov complexity","lang":"en","accessed":"2026-11-25","extent":"statement","via":"index"},
      {"source":"mathworld","url":"https://mathworld.wolfram.com/KolmogorovComplexity.html","title":"Kolmogorov Complexity","lang":"en","accessed":"2026-11-25","extent":"statement","via":"index"},
      {"source":"planetmath","url":"https://planetmath.org/kolmogorovcomplexity","title":"Kolmogorov complexity","lang":"en","accessed":"2026-11-25","extent":"statement","via":"index"},
    ],
    "c|cc:linear-bounded-automaton": [
      {"source":"wikipedia","url":"https://en.wikipedia.org/wiki/Linear_bounded_automaton","title":"Linear bounded automaton","lang":"en","accessed":"2026-11-25","extent":"statement","via":"index"},
    ],
    "c|cc:log-space-reduction": [
      {"source":"wikipedia","url":"https://en.wikipedia.org/wiki/Log-space_reduction","title":"Log-space reduction","lang":"en","accessed":"2026-11-25","extent":"statement","via":"index"},
    ],
    "c|cc:many-one-reduction": [
      {"source":"wikipedia","url":"https://en.wikipedia.org/wiki/Many-one_reduction","title":"Many-one reduction","lang":"en","accessed":"2026-11-25","extent":"statement","via":"index"},
    ],
    "c|cc:max-3sat": [
      {"source":"wikipedia","url":"https://en.wikipedia.org/wiki/MAX-3SAT","title":"MAX-3SAT","lang":"en","accessed":"2026-11-25","extent":"statement","via":"index"},
    ],
    "c|cc:minimal-dfa": [
      {"source":"wikipedia","url":"https://en.wikipedia.org/wiki/DFA_minimization","title":"DFA minimization","lang":"en","accessed":"2026-11-25","extent":"statement","via":"index"},
    ],
    "c|cc:mu-recursive-function": [
      {"source":"wikipedia","url":"https://en.wikipedia.org/wiki/General_recursive_function","title":"General recursive function","lang":"en","accessed":"2026-11-25","extent":"statement","via":"index"},
    ],
    "c|cc:multitape-turing-machine": [
      {"source":"wikipedia","url":"https://en.wikipedia.org/wiki/Multitape_Turing_machine","title":"Multitape Turing machine","lang":"en","accessed":"2026-11-25","extent":"statement","via":"index"},
    ],
    "c|cc:nfa": [
      {"source":"wikipedia","url":"https://en.wikipedia.org/wiki/Nondeterministic_finite_automaton","title":"Nondeterministic finite automaton","lang":"en","accessed":"2026-11-25","extent":"statement","via":"index"},
    ],
    "c|cc:nl-complete": [
      {"source":"wikipedia","url":"https://en.wikipedia.org/wiki/NL-complete","title":"NL-complete","lang":"en","accessed":"2026-11-25","extent":"statement","via":"index"},
    ],
    "c|cc:nondeterministic-turing-machine": [
      {"source":"wikipedia","url":"https://en.wikipedia.org/wiki/Nondeterministic_Turing_machine","title":"Nondeterministic Turing machine","lang":"en","accessed":"2026-11-25","extent":"statement","via":"index"},
    ],
    "c|cc:np-complete": [
      {"source":"wikipedia","url":"https://en.wikipedia.org/wiki/NP-completeness","title":"NP-completeness","lang":"en","accessed":"2026-11-25","extent":"statement","via":"index"},
      {"source":"mathworld","url":"https://mathworld.wolfram.com/NP-CompleteProblem.html","title":"NP-Complete Problem","lang":"en","accessed":"2026-11-25","extent":"statement","via":"index"},
      {"source":"planetmath","url":"https://planetmath.org/npcomplete","title":"NP-complete","lang":"en","accessed":"2026-11-25","extent":"statement","via":"index"},
    ],
    "c|cc:np-hard": [
      {"source":"wikipedia","url":"https://en.wikipedia.org/wiki/NP-hardness","title":"NP-hardness","lang":"en","accessed":"2026-11-25","extent":"statement","via":"index"},
      {"source":"mathworld","url":"https://mathworld.wolfram.com/NP-HardProblem.html","title":"NP-Hard Problem","lang":"en","accessed":"2026-11-25","extent":"statement","via":"index"},
    ],
    "c|cc:oracle-turing-machine": [
      {"source":"wikipedia","url":"https://en.wikipedia.org/wiki/Oracle_machine","title":"Oracle machine","lang":"en","accessed":"2026-11-25","extent":"statement","via":"index"},
    ],
    "c|cc:p-complete": [
      {"source":"wikipedia","url":"https://en.wikipedia.org/wiki/P-complete","title":"P-complete","lang":"en","accessed":"2026-11-25","extent":"statement","via":"index"},
    ],
    "c|cc:parity-function": [
      {"source":"wikipedia","url":"https://en.wikipedia.org/wiki/Parity_function","title":"Parity function","lang":"en","accessed":"2026-11-25","extent":"statement","via":"index"},
    ],
    "c|cc:parse-tree": [
      {"source":"wikipedia","url":"https://en.wikipedia.org/wiki/Parse_tree","title":"Parse tree","lang":"en","accessed":"2026-11-25","extent":"statement","via":"index"},
    ],
    "c|cc:pcp-verifier": [
      {"source":"wikipedia","url":"https://en.wikipedia.org/wiki/Probabilistically_checkable_proof","title":"Probabilistically checkable proof","lang":"en","accessed":"2026-11-25","extent":"statement","via":"index"},
    ],
    "c|cc:polynomial-hierarchy": [
      {"source":"wikipedia","url":"https://en.wikipedia.org/wiki/Polynomial_hierarchy","title":"Polynomial hierarchy","lang":"en","accessed":"2026-11-25","extent":"statement","via":"index"},
      {"source":"planetmath","url":"https://planetmath.org/polynomialhierarchy","title":"polynomial hierarchy","lang":"en","accessed":"2026-11-25","extent":"statement","via":"index"},
    ],
    "c|cc:polynomial-time-reduction": [
      {"source":"wikipedia","url":"https://en.wikipedia.org/wiki/Polynomial-time_reduction","title":"Polynomial-time reduction","lang":"en","accessed":"2026-11-25","extent":"statement","via":"index"},
    ],
    "c|cc:post-correspondence-problem": [
      {"source":"wikipedia","url":"https://en.wikipedia.org/wiki/Post_correspondence_problem","title":"Post correspondence problem","lang":"en","accessed":"2026-11-25","extent":"statement","via":"index"},
    ],
    "c|cc:primitive-recursive-function": [
      {"source":"wikipedia","url":"https://en.wikipedia.org/wiki/Primitive_recursive_function","title":"Primitive recursive function","lang":"en","accessed":"2026-11-25","extent":"statement","via":"index"},
      {"source":"mathworld","url":"https://mathworld.wolfram.com/PrimitiveRecursiveFunction.html","title":"Primitive Recursive Function","lang":"en","accessed":"2026-11-25","extent":"statement","via":"index"},
      {"source":"planetmath","url":"https://planetmath.org/primitiverecursivefunction","title":"primitive recursive function","lang":"en","accessed":"2026-11-25","extent":"statement","via":"index"},
    ],
    "c|cc:probabilistic-turing-machine": [
      {"source":"wikipedia","url":"https://en.wikipedia.org/wiki/Probabilistic_Turing_machine","title":"Probabilistic Turing machine","lang":"en","accessed":"2026-11-25","extent":"statement","via":"index"},
    ],
    "c|cc:pspace-complete": [
      {"source":"wikipedia","url":"https://en.wikipedia.org/wiki/PSPACE-complete","title":"PSPACE-complete","lang":"en","accessed":"2026-11-25","extent":"statement","via":"index"},
    ],
    "c|cc:pushdown-automaton": [
      {"source":"wikipedia","url":"https://en.wikipedia.org/wiki/Pushdown_automaton","title":"Pushdown automaton","lang":"en","accessed":"2026-11-25","extent":"statement","via":"index"},
    ],
    "c|cc:quantum-circuit": [
      {"source":"wikipedia","url":"https://en.wikipedia.org/wiki/Quantum_circuit","title":"Quantum circuit","lang":"en","accessed":"2026-11-25","extent":"statement","via":"index"},
    ],
    "c|cc:regular-expression": [
      {"source":"wikipedia","url":"https://en.wikipedia.org/wiki/Regular_expression","title":"Regular expression","lang":"en","accessed":"2026-11-25","extent":"statement","via":"index"},
      {"source":"mathworld","url":"https://mathworld.wolfram.com/RegularExpression.html","title":"Regular Expression","lang":"en","accessed":"2026-11-25","extent":"statement","via":"index"},
      {"source":"planetmath","url":"https://planetmath.org/regularexpression","title":"regular expression","lang":"en","accessed":"2026-11-25","extent":"statement","via":"index"},
    ],
    "c|cc:regular-language": [
      {"source":"wikipedia","url":"https://en.wikipedia.org/wiki/Regular_language","title":"Regular language","lang":"en","accessed":"2026-11-25","extent":"statement","via":"index"},
      {"source":"mathworld","url":"https://mathworld.wolfram.com/RegularLanguage.html","title":"Regular Language","lang":"en","accessed":"2026-11-25","extent":"statement","via":"index"},
      {"source":"planetmath","url":"https://planetmath.org/regularlanguage","title":"regular language","lang":"en","accessed":"2026-11-25","extent":"statement","via":"index"},
    ],
    "c|cc:running-time": [
      {"source":"wikipedia","url":"https://en.wikipedia.org/wiki/Time_complexity","title":"Time complexity","lang":"en","accessed":"2026-11-25","extent":"statement","via":"index"},
      {"source":"mathworld","url":"https://mathworld.wolfram.com/ComputationTime.html","title":"Computation Time","lang":"en","accessed":"2026-11-25","extent":"statement","via":"index"},
    ],
    "c|cc:sat-problem": [
      {"source":"wikipedia","url":"https://en.wikipedia.org/wiki/Boolean_satisfiability_problem","title":"Boolean satisfiability problem","lang":"en","accessed":"2026-11-25","extent":"statement","via":"index"},
    ],
    "c|cc:simple-set": [
      {"source":"wikipedia","url":"https://en.wikipedia.org/wiki/Simple_set","title":"Simple set","lang":"en","accessed":"2026-11-25","extent":"statement","via":"index"},
    ],
    "c|cc:star-free-language": [
      {"source":"wikipedia","url":"https://en.wikipedia.org/wiki/Star-free_language","title":"Star-free language","lang":"en","accessed":"2026-11-25","extent":"statement","via":"index"},
    ],
    "c|cc:subset-sum-problem": [
      {"source":"wikipedia","url":"https://en.wikipedia.org/wiki/Subset_sum_problem","title":"Subset sum problem","lang":"en","accessed":"2026-11-25","extent":"statement","via":"index"},
    ],
    "c|cc:synchronizing-word": [
      {"source":"wikipedia","url":"https://en.wikipedia.org/wiki/Synchronizing_word","title":"Synchronizing word","lang":"en","accessed":"2026-11-25","extent":"statement","via":"index"},
    ],
    "c|cc:syntactic-monoid": [
      {"source":"wikipedia","url":"https://en.wikipedia.org/wiki/Syntactic_monoid","title":"Syntactic monoid","lang":"en","accessed":"2026-11-25","extent":"statement","via":"index"},
    ],
    "c|cc:traveling-salesman-problem": [
      {"source":"wikipedia","url":"https://en.wikipedia.org/wiki/Travelling_salesman_problem","title":"Travelling salesman problem","lang":"en","accessed":"2026-11-25","extent":"statement","via":"index"},
    ],
    "c|cc:turing-degree": [
      {"source":"wikipedia","url":"https://en.wikipedia.org/wiki/Turing_degree","title":"Turing degree","lang":"en","accessed":"2026-11-25","extent":"statement","via":"index"},
      {"source":"mathworld","url":"https://mathworld.wolfram.com/TuringDegree.html","title":"Turing Degree","lang":"en","accessed":"2026-11-25","extent":"statement","via":"index"},
    ],
    "c|cc:turing-jump": [
      {"source":"wikipedia","url":"https://en.wikipedia.org/wiki/Turing_jump","title":"Turing jump","lang":"en","accessed":"2026-11-25","extent":"statement","via":"index"},
    ],
    "c|cc:turing-machine": [
      {"source":"wikipedia","url":"https://en.wikipedia.org/wiki/Turing_machine","title":"Turing machine","lang":"en","accessed":"2026-11-25","extent":"statement","via":"index"},
      {"source":"mathworld","url":"https://mathworld.wolfram.com/TuringMachine.html","title":"Turing Machine","lang":"en","accessed":"2026-11-25","extent":"statement","via":"index"},
      {"source":"planetmath","url":"https://planetmath.org/turingmachine","title":"Turing machine","lang":"en","accessed":"2026-11-25","extent":"statement","via":"index"},
    ],
    "c|cc:turing-reducibility": [
      {"source":"wikipedia","url":"https://en.wikipedia.org/wiki/Turing_reduction","title":"Turing reduction","lang":"en","accessed":"2026-11-25","extent":"statement","via":"index"},
    ],
    "c|cc:universal-distribution": [
      {"source":"wikipedia","url":"https://en.wikipedia.org/wiki/Algorithmic_probability","title":"Algorithmic probability","lang":"en","accessed":"2026-11-25","extent":"statement","via":"index"},
    ],
    "c|cc:universal-turing-machine": [
      {"source":"wikipedia","url":"https://en.wikipedia.org/wiki/Universal_Turing_machine","title":"Universal Turing machine","lang":"en","accessed":"2026-11-25","extent":"statement","via":"index"},
      {"source":"mathworld","url":"https://mathworld.wolfram.com/UniversalTuringMachine.html","title":"Universal Turing Machine","lang":"en","accessed":"2026-11-25","extent":"statement","via":"index"},
      {"source":"planetmath","url":"https://planetmath.org/universalturingmachine","title":"universal Turing machine","lang":"en","accessed":"2026-11-25","extent":"statement","via":"index"},
    ],
    "c|cc:vertex-cover-problem": [
      {"source":"wikipedia","url":"https://en.wikipedia.org/wiki/Vertex_cover","title":"Vertex cover","lang":"en","accessed":"2026-11-25","extent":"statement","via":"index"},
    ],
    "c|ct:abelian-category": [
      {"source":"wikipedia","url":"https://en.wikipedia.org/wiki/Abelian_category","title":"Abelian category","lang":"en","accessed":"2026-11-25","extent":"statement","via":"index"},
      {"source":"mathworld","url":"https://mathworld.wolfram.com/AbelianCategory.html","title":"Abelian Category","lang":"en","accessed":"2026-11-25","extent":"statement","via":"index"},
    ],
    "c|ct:additive-category": [
      {"source":"wikipedia","url":"https://en.wikipedia.org/wiki/Additive_category","title":"Additive category","lang":"en","accessed":"2026-11-25","extent":"statement","via":"index"},
    ],
    "c|ct:cartesian-closed": [
      {"source":"wikipedia","url":"https://en.wikipedia.org/wiki/Cartesian_closed_category","title":"Cartesian closed category","lang":"en","accessed":"2026-11-25","extent":"statement","via":"index"},
    ],
    "c|ct:category": [
      {"source":"wikipedia","url":"https://en.wikipedia.org/wiki/Category_(mathematics)","title":"Category (mathematics)","lang":"en","accessed":"2026-11-25","extent":"statement","via":"index"},
      {"source":"mathworld","url":"https://mathworld.wolfram.com/Category.html","title":"Category","lang":"en","accessed":"2026-11-25","extent":"statement","via":"index"},
    ],
    "c|ct:category-of-groups": [
      {"source":"wikipedia","url":"https://en.wikipedia.org/wiki/Category_of_groups","title":"Category of groups","lang":"en","accessed":"2026-11-25","extent":"statement","via":"index"},
    ],
    "c|ct:category-of-sets": [
      {"source":"wikipedia","url":"https://en.wikipedia.org/wiki/Category_of_sets","title":"Category of sets","lang":"en","accessed":"2026-11-25","extent":"statement","via":"index"},
    ],
    "c|ct:cocone": [
      {"source":"wikipedia","url":"https://en.wikipedia.org/wiki/Cone_(category_theory)","title":"Cone (category theory)","lang":"en","accessed":"2026-11-25","extent":"statement","via":"index"},
    ],
    "c|ct:coequalizer": [
      {"source":"wikipedia","url":"https://en.wikipedia.org/wiki/Coequalizer","title":"Coequalizer","lang":"en","accessed":"2026-11-25","extent":"statement","via":"index"},
    ],
    "c|ct:cokernel": [
      {"source":"wikipedia","url":"https://en.wikipedia.org/wiki/Cokernel","title":"Cokernel","lang":"en","accessed":"2026-11-25","extent":"statement","via":"index"},
    ],
    "c|ct:colimit": [
      {"source":"wikipedia","url":"https://en.wikipedia.org/wiki/Limit_(category_theory)","title":"Limit (category theory)","lang":"en","accessed":"2026-11-25","extent":"statement","via":"index"},
      {"source":"mathworld","url":"https://mathworld.wolfram.com/DirectLimit.html","title":"Direct Limit","lang":"en","accessed":"2026-11-25","extent":"statement","via":"index"},
    ],
    "c|ct:commutative-diagram": [
      {"source":"wikipedia","url":"https://en.wikipedia.org/wiki/Commutative_diagram","title":"Commutative diagram","lang":"en","accessed":"2026-11-25","extent":"statement","via":"index"},
      {"source":"mathworld","url":"https://mathworld.wolfram.com/CommutativeDiagram.html","title":"Commutative Diagram","lang":"en","accessed":"2026-11-25","extent":"statement","via":"index"},
    ],
    "c|ct:coproduct": [
      {"source":"wikipedia","url":"https://en.wikipedia.org/wiki/Coproduct","title":"Coproduct","lang":"en","accessed":"2026-11-25","extent":"statement","via":"index"},
    ],
    "c|ct:effective-topos": [
      {"source":"wikipedia","url":"https://en.wikipedia.org/wiki/Effective_topos","title":"Effective topos","lang":"en","accessed":"2026-11-25","extent":"statement","via":"index"},
    ],
    "c|ct:enriched-category": [
      {"source":"wikipedia","url":"https://en.wikipedia.org/wiki/Enriched_category","title":"Enriched category","lang":"en","accessed":"2026-11-25","extent":"statement","via":"index"},
    ],
    "c|ct:epimorphism": [
      {"source":"wikipedia","url":"https://en.wikipedia.org/wiki/Epimorphism","title":"Epimorphism","lang":"en","accessed":"2026-11-25","extent":"statement","via":"index"},
      {"source":"mathworld","url":"https://mathworld.wolfram.com/Epimorphism.html","title":"Epimorphism","lang":"en","accessed":"2026-11-25","extent":"statement","via":"index"},
    ],
    "c|ct:equalizer": [
      {"source":"wikipedia","url":"https://en.wikipedia.org/wiki/Equaliser_(mathematics)","title":"Equaliser (mathematics)","lang":"en","accessed":"2026-11-25","extent":"statement","via":"index"},
    ],
    "c|ct:equivalence-of-categories": [
      {"source":"wikipedia","url":"https://en.wikipedia.org/wiki/Equivalence_of_categories","title":"Equivalence of categories","lang":"en","accessed":"2026-11-25","extent":"statement","via":"index"},
    ],
    "c|ct:exact-category": [
      {"source":"wikipedia","url":"https://en.wikipedia.org/wiki/Exact_category","title":"Exact category","lang":"en","accessed":"2026-11-25","extent":"statement","via":"index"},
    ],
    "c|ct:exact-functor": [
      {"source":"wikipedia","url":"https://en.wikipedia.org/wiki/Exact_functor","title":"Exact functor","lang":"en","accessed":"2026-11-25","extent":"statement","via":"index"},
    ],
    "c|ct:exact-sequence": [
      {"source":"wikipedia","url":"https://en.wikipedia.org/wiki/Exact_sequence","title":"Exact sequence","lang":"en","accessed":"2026-11-25","extent":"statement","via":"index"},
      {"source":"mathworld","url":"https://mathworld.wolfram.com/ExactSequence.html","title":"Exact Sequence","lang":"en","accessed":"2026-11-25","extent":"statement","via":"index"},
      {"source":"planetmath","url":"https://planetmath.org/exactsequence","title":"exact sequence","lang":"en","accessed":"2026-11-25","extent":"statement","via":"index"},
    ],
    "c|ct:f-algebra": [
      {"source":"wikipedia","url":"https://en.wikipedia.org/wiki/F-algebra","title":"F-algebra","lang":"en","accessed":"2026-11-25","extent":"statement","via":"index"},
    ],
    "c|ct:fully-faithful": [
      {"source":"wikipedia","url":"https://en.wikipedia.org/wiki/Full_and_faithful_functors","title":"Full and faithful functors","lang":"en","accessed":"2026-11-25","extent":"statement","via":"index"},
    ],
    "c|ct:functor": [
      {"source":"wikipedia","url":"https://en.wikipedia.org/wiki/Functor","title":"Functor","lang":"en","accessed":"2026-11-25","extent":"statement","via":"index"},
      {"source":"mathworld","url":"https://mathworld.wolfram.com/Functor.html","title":"Functor","lang":"en","accessed":"2026-11-25","extent":"statement","via":"index"},
    ],
    "c|ct:functor-category": [
      {"source":"wikipedia","url":"https://en.wikipedia.org/wiki/Functor_category","title":"Functor category","lang":"en","accessed":"2026-11-25","extent":"statement","via":"index"},
    ],
    "c|ct:grothendieck-topology": [
      {"source":"wikipedia","url":"https://en.wikipedia.org/wiki/Grothendieck_topology","title":"Grothendieck topology","lang":"en","accessed":"2026-11-25","extent":"statement","via":"index"},
    ],
    "c|ct:grothendieck-topos": [
      {"source":"wikipedia","url":"https://en.wikipedia.org/wiki/Topos","title":"Topos","lang":"en","accessed":"2026-11-25","extent":"statement","via":"index"},
    ],
    "c|ct:groupoid": [
      {"source":"wikipedia","url":"https://en.wikipedia.org/wiki/Groupoid","title":"Groupoid","lang":"en","accessed":"2026-11-25","extent":"statement","via":"index"},
      {"source":"mathworld","url":"https://mathworld.wolfram.com/Groupoid.html","title":"Groupoid","lang":"en","accessed":"2026-11-25","extent":"statement","via":"index"},
    ],
    "c|ct:hom-functor": [
      {"source":"wikipedia","url":"https://en.wikipedia.org/wiki/Hom_functor","title":"Hom functor","lang":"en","accessed":"2026-11-25","extent":"statement","via":"index"},
    ],
    "c|ct:image": [
      {"source":"wikipedia","url":"https://en.wikipedia.org/wiki/Image_(category_theory)","title":"Image (category theory)","lang":"en","accessed":"2026-11-25","extent":"statement","via":"index"},
    ],
    "c|ct:initial-object": [
      {"source":"wikipedia","url":"https://en.wikipedia.org/wiki/Initial_and_terminal_objects","title":"Initial and terminal objects","lang":"en","accessed":"2026-11-25","extent":"statement","via":"index"},
    ],
    "c|ct:isomorphism": [
      {"source":"wikipedia","url":"https://en.wikipedia.org/wiki/Isomorphism","title":"Isomorphism","lang":"en","accessed":"2026-11-25","extent":"statement","via":"index"},
      {"source":"mathworld","url":"https://mathworld.wolfram.com/Isomorphism.html","title":"Isomorphism","lang":"en","accessed":"2026-11-25","extent":"statement","via":"index"},
      {"source":"planetmath","url":"https://planetmath.org/isomorphism","title":"isomorphism","lang":"en","accessed":"2026-11-25","extent":"statement","via":"index"},
    ],
    "c|ct:kan-complex": [
      {"source":"wikipedia","url":"https://en.wikipedia.org/wiki/Kan_fibration","title":"Kan fibration","lang":"en","accessed":"2026-11-25","extent":"statement","via":"index"},
    ],
    "c|ct:kan-extension": [
      {"source":"wikipedia","url":"https://en.wikipedia.org/wiki/Kan_extension","title":"Kan extension","lang":"en","accessed":"2026-11-25","extent":"statement","via":"index"},
    ],
    "c|ct:kleisli-category": [
      {"source":"wikipedia","url":"https://en.wikipedia.org/wiki/Kleisli_category","title":"Kleisli category","lang":"en","accessed":"2026-11-25","extent":"statement","via":"index"},
    ],
    "c|ct:lawvere-theory": [
      {"source":"wikipedia","url":"https://en.wikipedia.org/wiki/Lawvere_theory","title":"Lawvere theory","lang":"en","accessed":"2026-11-25","extent":"statement","via":"index"},
    ],
    "c|ct:local-system": [
      {"source":"wikipedia","url":"https://en.wikipedia.org/wiki/Local_system","title":"Local system","lang":"en","accessed":"2026-11-25","extent":"statement","via":"index"},
    ],
    "c|ct:model-category": [
      {"source":"wikipedia","url":"https://en.wikipedia.org/wiki/Model_category","title":"Model category","lang":"en","accessed":"2026-11-25","extent":"statement","via":"index"},
      {"source":"mathworld","url":"https://mathworld.wolfram.com/ModelCategory.html","title":"Model Category","lang":"en","accessed":"2026-11-25","extent":"statement","via":"index"},
    ],
    "c|ct:monad": [
      {"source":"mathworld","url":"https://mathworld.wolfram.com/Monad.html","title":"Monad","lang":"en","accessed":"2026-11-25","extent":"statement","via":"index"},
      {"source":"planetmath","url":"https://planetmath.org/monad","title":"monad","lang":"en","accessed":"2026-11-25","extent":"statement","via":"index"},
    ],
    "c|ct:monoidal-category": [
      {"source":"wikipedia","url":"https://en.wikipedia.org/wiki/Monoidal_category","title":"Monoidal category","lang":"en","accessed":"2026-11-25","extent":"statement","via":"index"},
      {"source":"mathworld","url":"https://mathworld.wolfram.com/MonoidalCategory.html","title":"Monoidal Category","lang":"en","accessed":"2026-11-25","extent":"statement","via":"index"},
      {"source":"planetmath","url":"https://planetmath.org/monoidalcategory","title":"monoidal category","lang":"en","accessed":"2026-11-25","extent":"statement","via":"index"},
    ],
    "c|ct:monomorphism": [
      {"source":"wikipedia","url":"https://en.wikipedia.org/wiki/Monomorphism","title":"Monomorphism","lang":"en","accessed":"2026-11-25","extent":"statement","via":"index"},
      {"source":"mathworld","url":"https://mathworld.wolfram.com/Monomorphism.html","title":"Monomorphism","lang":"en","accessed":"2026-11-25","extent":"statement","via":"index"},
    ],
    "c|ct:morphism": [
      {"source":"wikipedia","url":"https://en.wikipedia.org/wiki/Morphism","title":"Morphism","lang":"en","accessed":"2026-11-25","extent":"statement","via":"index"},
      {"source":"mathworld","url":"https://mathworld.wolfram.com/Morphism.html","title":"Morphism","lang":"en","accessed":"2026-11-25","extent":"statement","via":"index"},
    ],
    "c|ct:natural-transformation": [
      {"source":"wikipedia","url":"https://en.wikipedia.org/wiki/Natural_transformation","title":"Natural transformation","lang":"en","accessed":"2026-11-25","extent":"statement","via":"index"},
      {"source":"mathworld","url":"https://mathworld.wolfram.com/NaturalTransformation.html","title":"Natural Transformation","lang":"en","accessed":"2026-11-25","extent":"statement","via":"index"},
    ],
    "c|ct:nerve": [
      {"source":"wikipedia","url":"https://en.wikipedia.org/wiki/Nerve_(category_theory)","title":"Nerve (category theory)","lang":"en","accessed":"2026-11-25","extent":"statement","via":"index"},
    ],
    "c|ct:opposite-category": [
      {"source":"wikipedia","url":"https://en.wikipedia.org/wiki/Opposite_category","title":"Opposite category","lang":"en","accessed":"2026-11-25","extent":"statement","via":"index"},
    ],
    "c|ct:presheaf": [
      {"source":"wikipedia","url":"https://en.wikipedia.org/wiki/Presheaf_(category_theory)","title":"Presheaf (category theory)","lang":"en","accessed":"2026-11-25","extent":"statement","via":"index"},
      {"source":"mathworld","url":"https://mathworld.wolfram.com/Presheaf.html","title":"Presheaf","lang":"en","accessed":"2026-11-25","extent":"statement","via":"index"},
    ],
    "c|ct:product-category": [
      {"source":"wikipedia","url":"https://en.wikipedia.org/wiki/Product_category","title":"Product category","lang":"en","accessed":"2026-11-25","extent":"statement","via":"index"},
    ],
    "c|ct:pullback": [
      {"source":"wikipedia","url":"https://en.wikipedia.org/wiki/Pullback_(category_theory)","title":"Pullback (category theory)","lang":"en","accessed":"2026-11-25","extent":"statement","via":"index"},
      {"source":"mathworld","url":"https://mathworld.wolfram.com/Pullback.html","title":"Pullback","lang":"en","accessed":"2026-11-25","extent":"statement","via":"index"},
    ],
    "c|ct:pushout": [
      {"source":"wikipedia","url":"https://en.wikipedia.org/wiki/Pushout_(category_theory)","title":"Pushout (category theory)","lang":"en","accessed":"2026-11-25","extent":"statement","via":"index"},
    ],
    "c|ct:quasi-category": [
      {"source":"wikipedia","url":"https://en.wikipedia.org/wiki/Quasi-category","title":"Quasi-category","lang":"en","accessed":"2026-11-25","extent":"statement","via":"index"},
    ],
    "c|ct:representable-functor": [
      {"source":"wikipedia","url":"https://en.wikipedia.org/wiki/Representable_functor","title":"Representable functor","lang":"en","accessed":"2026-11-25","extent":"statement","via":"index"},
    ],
    "c|ct:sheaf": [
      {"source":"wikipedia","url":"https://en.wikipedia.org/wiki/Sheaf_(mathematics)","title":"Sheaf (mathematics)","lang":"en","accessed":"2026-11-25","extent":"statement","via":"index"},
      {"source":"mathworld","url":"https://mathworld.wolfram.com/Sheaf.html","title":"Sheaf","lang":"en","accessed":"2026-11-25","extent":"statement","via":"index"},
      {"source":"planetmath","url":"https://planetmath.org/sheaf","title":"sheaf","lang":"en","accessed":"2026-11-25","extent":"statement","via":"index"},
    ],
    "c|ct:simplex-category": [
      {"source":"wikipedia","url":"https://en.wikipedia.org/wiki/Simplex_category","title":"Simplex category","lang":"en","accessed":"2026-11-25","extent":"statement","via":"index"},
    ],
    "c|ct:simplicial-set": [
      {"source":"wikipedia","url":"https://en.wikipedia.org/wiki/Simplicial_set","title":"Simplicial set","lang":"en","accessed":"2026-11-25","extent":"statement","via":"index"},
      {"source":"mathworld","url":"https://mathworld.wolfram.com/SimplicialSet.html","title":"Simplicial Set","lang":"en","accessed":"2026-11-25","extent":"statement","via":"index"},
    ],
    "c|ct:site": [
      {"source":"wikipedia","url":"https://en.wikipedia.org/wiki/Grothendieck_topology","title":"Grothendieck topology","lang":"en","accessed":"2026-11-25","extent":"statement","via":"index"},
    ],
    "c|ct:slice-category": [
      {"source":"wikipedia","url":"https://en.wikipedia.org/wiki/Overcategory","title":"Overcategory","lang":"en","accessed":"2026-11-25","extent":"statement","via":"index"},
    ],
    "c|ct:subcategory": [
      {"source":"wikipedia","url":"https://en.wikipedia.org/wiki/Subcategory","title":"Subcategory","lang":"en","accessed":"2026-11-25","extent":"statement","via":"index"},
    ],
    "c|ct:subobject-classifier": [
      {"source":"wikipedia","url":"https://en.wikipedia.org/wiki/Subobject_classifier","title":"Subobject classifier","lang":"en","accessed":"2026-11-25","extent":"statement","via":"index"},
    ],
    "c|ct:symmetric-monoidal": [
      {"source":"wikipedia","url":"https://en.wikipedia.org/wiki/Symmetric_monoidal_category","title":"Symmetric monoidal category","lang":"en","accessed":"2026-11-25","extent":"statement","via":"index"},
    ],
    "c|ct:tannakian-category": [
      {"source":"wikipedia","url":"https://en.wikipedia.org/wiki/Tannakian_formalism","title":"Tannakian formalism","lang":"en","accessed":"2026-11-25","extent":"statement","via":"index"},
    ],
    "c|ct:terminal-object": [
      {"source":"wikipedia","url":"https://en.wikipedia.org/wiki/Initial_and_terminal_objects","title":"Initial and terminal objects","lang":"en","accessed":"2026-11-25","extent":"statement","via":"index"},
    ],
    "c|ct:topos": [
      {"source":"wikipedia","url":"https://en.wikipedia.org/wiki/Topos","title":"Topos","lang":"en","accessed":"2026-11-25","extent":"statement","via":"index"},
      {"source":"mathworld","url":"https://mathworld.wolfram.com/Topos.html","title":"Topos","lang":"en","accessed":"2026-11-25","extent":"statement","via":"index"},
    ],
    "c|ct:two-category": [
      {"source":"wikipedia","url":"https://en.wikipedia.org/wiki/2-category","title":"2-category","lang":"en","accessed":"2026-11-25","extent":"statement","via":"index"},
    ],
    "c|ct:zero-object": [
      {"source":"wikipedia","url":"https://en.wikipedia.org/wiki/Initial_and_terminal_objects","title":"Initial and terminal objects","lang":"en","accessed":"2026-11-25","extent":"statement","via":"index"},
    ],
    "c|dio:binary-quadratic-form": [
      {"source":"wikipedia","url":"https://en.wikipedia.org/wiki/Binary_quadratic_form","title":"Binary quadratic form","lang":"en","accessed":"2026-11-25","extent":"statement","via":"index"},
      {"source":"mathworld","url":"https://mathworld.wolfram.com/BinaryQuadraticForm.html","title":"Binary Quadratic Form","lang":"en","accessed":"2026-11-25","extent":"statement","via":"index"},
    ],
    "c|dio:diophantine-equation": [
      {"source":"wikipedia","url":"https://en.wikipedia.org/wiki/Diophantine_equation","title":"Diophantine equation","lang":"en","accessed":"2026-11-25","extent":"statement","via":"index"},
      {"source":"mathworld","url":"https://mathworld.wolfram.com/DiophantineEquation.html","title":"Diophantine Equation","lang":"en","accessed":"2026-11-25","extent":"statement","via":"index"},
      {"source":"planetmath","url":"https://planetmath.org/diophantineequation","title":"Diophantine equation","lang":"en","accessed":"2026-11-25","extent":"statement","via":"index"},
    ],
    "c|dio:egyptian-fraction": [
      {"source":"wikipedia","url":"https://en.wikipedia.org/wiki/Egyptian_fraction","title":"Egyptian fraction","lang":"en","accessed":"2026-11-25","extent":"statement","via":"index"},
      {"source":"mathworld","url":"https://mathworld.wolfram.com/EgyptianFraction.html","title":"Egyptian Fraction","lang":"en","accessed":"2026-11-25","extent":"statement","via":"index"},
      {"source":"planetmath","url":"https://planetmath.org/egyptianfraction","title":"Egyptian fraction","lang":"en","accessed":"2026-11-25","extent":"statement","via":"index"},
    ],
    "c|dio:fermat-equation": [
      {"source":"mathworld","url":"https://mathworld.wolfram.com/FermatEquation.html","title":"Fermat Equation","lang":"en","accessed":"2026-11-25","extent":"statement","via":"index"},
    ],
    "c|dio:hasse-principle": [
      {"source":"wikipedia","url":"https://en.wikipedia.org/wiki/Hasse_principle","title":"Hasse principle","lang":"en","accessed":"2026-11-25","extent":"statement","via":"index"},
      {"source":"mathworld","url":"https://mathworld.wolfram.com/HassePrinciple.html","title":"Hasse Principle","lang":"en","accessed":"2026-11-25","extent":"statement","via":"index"},
      {"source":"planetmath","url":"https://planetmath.org/hasseprinciple","title":"Hasse principle","lang":"en","accessed":"2026-11-25","extent":"statement","via":"index"},
    ],
    "c|dio:indefinite-form": [
      {"source":"wikipedia","url":"https://en.wikipedia.org/wiki/Definite_quadratic_form","title":"Definite quadratic form","lang":"en","accessed":"2026-11-25","extent":"statement","via":"index"},
    ],
    "c|dio:mordell-equation": [
      {"source":"wikipedia","url":"https://en.wikipedia.org/wiki/Mordell_curve","title":"Mordell curve","lang":"en","accessed":"2026-11-25","extent":"statement","via":"index"},
    ],
    "c|dio:pell-equation": [
      {"source":"wikipedia","url":"https://en.wikipedia.org/wiki/Pell's_equation","title":"Pell's equation","lang":"en","accessed":"2026-11-25","extent":"statement","via":"index"},
      {"source":"mathworld","url":"https://mathworld.wolfram.com/PellEquation.html","title":"Pell Equation","lang":"en","accessed":"2026-11-25","extent":"statement","via":"index"},
    ],
    "c|dio:primitive-pythagorean-triple": [
      {"source":"wikipedia","url":"https://en.wikipedia.org/wiki/Pythagorean_triple","title":"Pythagorean triple","lang":"en","accessed":"2026-11-25","extent":"statement","via":"index"},
    ],
    "c|dio:pythagorean-triple": [
      {"source":"wikipedia","url":"https://en.wikipedia.org/wiki/Pythagorean_triple","title":"Pythagorean triple","lang":"en","accessed":"2026-11-25","extent":"statement","via":"index"},
      {"source":"mathworld","url":"https://mathworld.wolfram.com/PythagoreanTriple.html","title":"Pythagorean Triple","lang":"en","accessed":"2026-11-25","extent":"statement","via":"index"},
    ],
    "c|dio:thue-equation": [
      {"source":"wikipedia","url":"https://en.wikipedia.org/wiki/Thue_equation","title":"Thue equation","lang":"en","accessed":"2026-11-25","extent":"statement","via":"index"},
    ],
    "c|ent:abundant-number": [
      {"source":"wikipedia","url":"https://en.wikipedia.org/wiki/Abundant_number","title":"Abundant number","lang":"en","accessed":"2026-11-25","extent":"statement","via":"index"},
    ],
    "c|ent:amicable-numbers": [
      {"source":"wikipedia","url":"https://en.wikipedia.org/wiki/Amicable_numbers","title":"Amicable numbers","lang":"en","accessed":"2026-11-25","extent":"statement","via":"index"},
    ],
    "c|ent:arithmetic-function": [
      {"source":"wikipedia","url":"https://en.wikipedia.org/wiki/Arithmetic_function","title":"Arithmetic function","lang":"en","accessed":"2026-11-25","extent":"statement","via":"index"},
      {"source":"mathworld","url":"https://mathworld.wolfram.com/ArithmeticFunction.html","title":"Arithmetic Function","lang":"en","accessed":"2026-11-25","extent":"statement","via":"index"},
      {"source":"planetmath","url":"https://planetmath.org/arithmeticfunction","title":"arithmetic function","lang":"en","accessed":"2026-11-25","extent":"statement","via":"index"},
    ],
    "c|ent:base-representation": [
      {"source":"wikipedia","url":"https://en.wikipedia.org/wiki/Positional_notation","title":"Positional notation","lang":"en","accessed":"2026-11-25","extent":"statement","via":"index"},
    ],
    "c|ent:carmichael-lambda": [
      {"source":"wikipedia","url":"https://en.wikipedia.org/wiki/Carmichael_function","title":"Carmichael function","lang":"en","accessed":"2026-11-25","extent":"statement","via":"index"},
    ],
    "c|ent:carmichael-number": [
      {"source":"wikipedia","url":"https://en.wikipedia.org/wiki/Carmichael_number","title":"Carmichael number","lang":"en","accessed":"2026-11-25","extent":"statement","via":"index"},
    ],
    "c|ent:completely-multiplicative": [
      {"source":"wikipedia","url":"https://en.wikipedia.org/wiki/Completely_multiplicative_function","title":"Completely multiplicative function","lang":"en","accessed":"2026-11-25","extent":"statement","via":"index"},
    ],
    "c|ent:composite-number": [
      {"source":"wikipedia","url":"https://en.wikipedia.org/wiki/Composite_number","title":"Composite number","lang":"en","accessed":"2026-11-25","extent":"statement","via":"index"},
    ],
    "c|ent:continued-fraction": [
      {"source":"wikipedia","url":"https://en.wikipedia.org/wiki/Simple_continued_fraction","title":"Simple continued fraction","lang":"en","accessed":"2026-11-25","extent":"statement","via":"index"},
      {"source":"mathworld","url":"https://mathworld.wolfram.com/SimpleContinuedFraction.html","title":"Simple Continued Fraction","lang":"en","accessed":"2026-11-25","extent":"statement","via":"index"},
    ],
    "c|ent:coprime": [
      {"source":"wikipedia","url":"https://en.wikipedia.org/wiki/Coprime_integers","title":"Coprime integers","lang":"en","accessed":"2026-11-25","extent":"statement","via":"index"},
      {"source":"mathworld","url":"https://mathworld.wolfram.com/RelativelyPrime.html","title":"Relatively Prime","lang":"en","accessed":"2026-11-25","extent":"statement","via":"index"},
      {"source":"planetmath","url":"https://planetmath.org/coprime","title":"coprime","lang":"en","accessed":"2026-11-25","extent":"statement","via":"index"},
    ],
    "c|ent:digit-sum": [
      {"source":"wikipedia","url":"https://en.wikipedia.org/wiki/Digit_sum","title":"Digit sum","lang":"en","accessed":"2026-11-25","extent":"statement","via":"index"},
    ],
    "c|ent:dirichlet-convolution": [
      {"source":"wikipedia","url":"https://en.wikipedia.org/wiki/Dirichlet_convolution","title":"Dirichlet convolution","lang":"en","accessed":"2026-11-25","extent":"statement","via":"index"},
    ],
    "c|ent:discrete-logarithm": [
      {"source":"wikipedia","url":"https://en.wikipedia.org/wiki/Discrete_logarithm","title":"Discrete logarithm","lang":"en","accessed":"2026-11-25","extent":"statement","via":"index"},
    ],
    "c|ent:divisibility": [
      {"source":"wikipedia","url":"https://en.wikipedia.org/wiki/Divisor","title":"Divisor","lang":"en","accessed":"2026-11-25","extent":"statement","via":"index"},
      {"source":"planetmath","url":"https://planetmath.org/divisibility","title":"divisibility","lang":"en","accessed":"2026-11-25","extent":"statement","via":"index"},
    ],
    "c|ent:division-with-remainder": [
      {"source":"wikipedia","url":"https://en.wikipedia.org/wiki/Euclidean_division","title":"Euclidean division","lang":"en","accessed":"2026-11-25","extent":"statement","via":"index"},
    ],
    "c|ent:divisor-count": [
      {"source":"wikipedia","url":"https://en.wikipedia.org/wiki/Divisor_function","title":"Divisor function","lang":"en","accessed":"2026-11-25","extent":"statement","via":"index"},
    ],
    "c|ent:divisor-function": [
      {"source":"wikipedia","url":"https://en.wikipedia.org/wiki/Divisor_function","title":"Divisor function","lang":"en","accessed":"2026-11-25","extent":"statement","via":"index"},
    ],
    "c|ent:divisor-sum": [
      {"source":"wikipedia","url":"https://en.wikipedia.org/wiki/Divisor_function","title":"Divisor function","lang":"en","accessed":"2026-11-25","extent":"statement","via":"index"},
    ],
    "c|ent:euler-phi": [
      {"source":"wikipedia","url":"https://en.wikipedia.org/wiki/Euler's_totient_function","title":"Euler's totient function","lang":"en","accessed":"2026-11-25","extent":"statement","via":"index"},
      {"source":"mathworld","url":"https://mathworld.wolfram.com/TotientFunction.html","title":"Totient Function","lang":"en","accessed":"2026-11-25","extent":"statement","via":"index"},
      {"source":"planetmath","url":"https://planetmath.org/eulerphifunction","title":"Euler phi function","lang":"en","accessed":"2026-11-25","extent":"statement","via":"index"},
    ],
    "c|ent:euler-pseudoprime": [
      {"source":"wikipedia","url":"https://en.wikipedia.org/wiki/Euler_pseudoprime","title":"Euler pseudoprime","lang":"en","accessed":"2026-11-25","extent":"statement","via":"index"},
    ],
    "c|ent:fermat-number": [
      {"source":"wikipedia","url":"https://en.wikipedia.org/wiki/Fermat_number","title":"Fermat number","lang":"en","accessed":"2026-11-25","extent":"statement","via":"index"},
    ],
    "c|ent:fermat-prime": [
      {"source":"wikipedia","url":"https://en.wikipedia.org/wiki/Fermat_number","title":"Fermat number","lang":"en","accessed":"2026-11-25","extent":"statement","via":"index"},
    ],
    "c|ent:fermat-pseudoprime": [
      {"source":"wikipedia","url":"https://en.wikipedia.org/wiki/Fermat_pseudoprime","title":"Fermat pseudoprime","lang":"en","accessed":"2026-11-25","extent":"statement","via":"index"},
    ],
    "c|ent:fibonacci-number": [
      {"source":"wikipedia","url":"https://en.wikipedia.org/wiki/Fibonacci_sequence","title":"Fibonacci sequence","lang":"en","accessed":"2026-11-25","extent":"statement","via":"index"},
      {"source":"mathworld","url":"https://mathworld.wolfram.com/FibonacciNumber.html","title":"Fibonacci Number","lang":"en","accessed":"2026-11-25","extent":"statement","via":"index"},
    ],
    "c|ent:gcd": [
      {"source":"wikipedia","url":"https://en.wikipedia.org/wiki/Greatest_common_divisor","title":"Greatest common divisor","lang":"en","accessed":"2026-11-25","extent":"statement","via":"index"},
      {"source":"mathworld","url":"https://mathworld.wolfram.com/GreatestCommonDivisor.html","title":"Greatest Common Divisor","lang":"en","accessed":"2026-11-25","extent":"statement","via":"index"},
      {"source":"planetmath","url":"https://planetmath.org/greatestcommondivisor","title":"greatest common divisor","lang":"en","accessed":"2026-11-25","extent":"statement","via":"index"},
    ],
    "c|ent:golden-ratio": [
      {"source":"wikipedia","url":"https://en.wikipedia.org/wiki/Golden_ratio","title":"Golden ratio","lang":"en","accessed":"2026-11-25","extent":"statement","via":"index"},
      {"source":"mathworld","url":"https://mathworld.wolfram.com/GoldenRatio.html","title":"Golden Ratio","lang":"en","accessed":"2026-11-25","extent":"statement","via":"index"},
      {"source":"planetmath","url":"https://planetmath.org/goldenratio","title":"golden ratio","lang":"en","accessed":"2026-11-25","extent":"statement","via":"index"},
    ],
    "c|ent:highly-composite": [
      {"source":"wikipedia","url":"https://en.wikipedia.org/wiki/Highly_composite_number","title":"Highly composite number","lang":"en","accessed":"2026-11-25","extent":"statement","via":"index"},
    ],
    "c|ent:integer": [
      {"source":"wikipedia","url":"https://en.wikipedia.org/wiki/Integer","title":"Integer","lang":"en","accessed":"2026-11-25","extent":"statement","via":"index"},
      {"source":"mathworld","url":"https://mathworld.wolfram.com/Integer.html","title":"Integer","lang":"en","accessed":"2026-11-25","extent":"statement","via":"index"},
      {"source":"planetmath","url":"https://planetmath.org/integer","title":"integer","lang":"en","accessed":"2026-11-25","extent":"statement","via":"index"},
    ],
    "c|ent:integer-part": [
      {"source":"wikipedia","url":"https://en.wikipedia.org/wiki/Floor_and_ceiling_functions","title":"Floor and ceiling functions","lang":"en","accessed":"2026-11-25","extent":"statement","via":"index"},
    ],
    "c|ent:jacobi-symbol": [
      {"source":"wikipedia","url":"https://en.wikipedia.org/wiki/Jacobi_symbol","title":"Jacobi symbol","lang":"en","accessed":"2026-11-25","extent":"statement","via":"index"},
    ],
    "c|ent:kronecker-symbol": [
      {"source":"wikipedia","url":"https://en.wikipedia.org/wiki/Kronecker_symbol","title":"Kronecker symbol","lang":"en","accessed":"2026-11-25","extent":"statement","via":"index"},
    ],
    "c|ent:lcm": [
      {"source":"wikipedia","url":"https://en.wikipedia.org/wiki/Least_common_multiple","title":"Least common multiple","lang":"en","accessed":"2026-11-25","extent":"statement","via":"index"},
      {"source":"mathworld","url":"https://mathworld.wolfram.com/LeastCommonMultiple.html","title":"Least Common Multiple","lang":"en","accessed":"2026-11-25","extent":"statement","via":"index"},
      {"source":"planetmath","url":"https://planetmath.org/leastcommonmultiple","title":"least common multiple","lang":"en","accessed":"2026-11-25","extent":"statement","via":"index"},
    ],
    "c|ent:legendre-symbol": [
      {"source":"wikipedia","url":"https://en.wikipedia.org/wiki/Legendre_symbol","title":"Legendre symbol","lang":"en","accessed":"2026-11-25","extent":"statement","via":"index"},
      {"source":"mathworld","url":"https://mathworld.wolfram.com/LegendreSymbol.html","title":"Legendre Symbol","lang":"en","accessed":"2026-11-25","extent":"statement","via":"index"},
      {"source":"planetmath","url":"https://planetmath.org/legendresymbol","title":"Legendre symbol","lang":"en","accessed":"2026-11-25","extent":"statement","via":"index"},
    ],
    "c|ent:liouville": [
      {"source":"wikipedia","url":"https://en.wikipedia.org/wiki/Liouville_function","title":"Liouville function","lang":"en","accessed":"2026-11-25","extent":"statement","via":"index"},
    ],
    "c|ent:mersenne-number": [
      {"source":"wikipedia","url":"https://en.wikipedia.org/wiki/Mersenne_prime","title":"Mersenne prime","lang":"en","accessed":"2026-11-25","extent":"statement","via":"index"},
    ],
    "c|ent:mersenne-prime": [
      {"source":"wikipedia","url":"https://en.wikipedia.org/wiki/Mersenne_prime","title":"Mersenne prime","lang":"en","accessed":"2026-11-25","extent":"statement","via":"index"},
      {"source":"mathworld","url":"https://mathworld.wolfram.com/MersennePrime.html","title":"Mersenne Prime","lang":"en","accessed":"2026-11-25","extent":"statement","via":"index"},
    ],
    "c|ent:moebius": [
      {"source":"wikipedia","url":"https://en.wikipedia.org/wiki/M%C3%B6bius_function","title":"Möbius function","lang":"en","accessed":"2026-11-25","extent":"statement","via":"index"},
      {"source":"mathworld","url":"https://mathworld.wolfram.com/MoebiusFunction.html","title":"Möbius Function","lang":"en","accessed":"2026-11-25","extent":"statement","via":"index"},
      {"source":"planetmath","url":"https://planetmath.org/mobiusfunction","title":"Möbius function","lang":"en","accessed":"2026-11-25","extent":"statement","via":"index"},
    ],
    "c|ent:multiplicative-function": [
      {"source":"wikipedia","url":"https://en.wikipedia.org/wiki/Multiplicative_function","title":"Multiplicative function","lang":"en","accessed":"2026-11-25","extent":"statement","via":"index"},
      {"source":"mathworld","url":"https://mathworld.wolfram.com/MultiplicativeFunction.html","title":"Multiplicative Function","lang":"en","accessed":"2026-11-25","extent":"statement","via":"index"},
      {"source":"planetmath","url":"https://planetmath.org/multiplicativefunction","title":"multiplicative function","lang":"en","accessed":"2026-11-25","extent":"statement","via":"index"},
    ],
    "c|ent:multiplicative-order": [
      {"source":"wikipedia","url":"https://en.wikipedia.org/wiki/Multiplicative_order","title":"Multiplicative order","lang":"en","accessed":"2026-11-25","extent":"statement","via":"index"},
    ],
    "c|ent:natural-number": [
      {"source":"wikipedia","url":"https://en.wikipedia.org/wiki/Natural_number","title":"Natural number","lang":"en","accessed":"2026-11-25","extent":"statement","via":"index"},
      {"source":"mathworld","url":"https://mathworld.wolfram.com/NaturalNumber.html","title":"Natural Number","lang":"en","accessed":"2026-11-25","extent":"statement","via":"index"},
      {"source":"planetmath","url":"https://planetmath.org/naturalnumber","title":"natural number","lang":"en","accessed":"2026-11-25","extent":"statement","via":"index"},
    ],
    "c|ent:p-adic-valuation": [
      {"source":"wikipedia","url":"https://en.wikipedia.org/wiki/P-adic_valuation","title":"P-adic valuation","lang":"en","accessed":"2026-11-25","extent":"statement","via":"index"},
      {"source":"planetmath","url":"https://planetmath.org/padicvaluation","title":"p-adic valuation","lang":"en","accessed":"2026-11-25","extent":"statement","via":"index"},
    ],
    "c|ent:perfect-number": [
      {"source":"wikipedia","url":"https://en.wikipedia.org/wiki/Perfect_number","title":"Perfect number","lang":"en","accessed":"2026-11-25","extent":"statement","via":"index"},
      {"source":"mathworld","url":"https://mathworld.wolfram.com/PerfectNumber.html","title":"Perfect Number","lang":"en","accessed":"2026-11-25","extent":"statement","via":"index"},
      {"source":"planetmath","url":"https://planetmath.org/perfectnumber","title":"perfect number","lang":"en","accessed":"2026-11-25","extent":"statement","via":"index"},
    ],
    "c|ent:periodic-continued-fraction": [
      {"source":"wikipedia","url":"https://en.wikipedia.org/wiki/Periodic_continued_fraction","title":"Periodic continued fraction","lang":"en","accessed":"2026-11-25","extent":"statement","via":"index"},
    ],
    "c|ent:prime-counting": [
      {"source":"wikipedia","url":"https://en.wikipedia.org/wiki/Prime-counting_function","title":"Prime-counting function","lang":"en","accessed":"2026-11-25","extent":"statement","via":"index"},
      {"source":"mathworld","url":"https://mathworld.wolfram.com/PrimeCountingFunction.html","title":"Prime Counting Function","lang":"en","accessed":"2026-11-25","extent":"statement","via":"index"},
      {"source":"planetmath","url":"https://planetmath.org/primecountingfunction","title":"prime counting function","lang":"en","accessed":"2026-11-25","extent":"statement","via":"index"},
    ],
    "c|ent:prime-factorization": [
      {"source":"wikipedia","url":"https://en.wikipedia.org/wiki/Integer_factorization","title":"Integer factorization","lang":"en","accessed":"2026-11-25","extent":"statement","via":"index"},
      {"source":"mathworld","url":"https://mathworld.wolfram.com/PrimeFactorization.html","title":"Prime Factorization","lang":"en","accessed":"2026-11-25","extent":"statement","via":"index"},
    ],
    "c|ent:prime-number": [
      {"source":"wikipedia","url":"https://en.wikipedia.org/wiki/Prime_number","title":"Prime number","lang":"en","accessed":"2026-11-25","extent":"statement","via":"index"},
      {"source":"mathworld","url":"https://mathworld.wolfram.com/PrimeNumber.html","title":"Prime Number","lang":"en","accessed":"2026-11-25","extent":"statement","via":"index"},
    ],
    "c|ent:prime-omega": [
      {"source":"wikipedia","url":"https://en.wikipedia.org/wiki/Prime_omega_function","title":"Prime omega function","lang":"en","accessed":"2026-11-25","extent":"statement","via":"index"},
    ],
    "c|ent:primitive-root": [
      {"source":"wikipedia","url":"https://en.wikipedia.org/wiki/Primitive_root_modulo_n","title":"Primitive root modulo n","lang":"en","accessed":"2026-11-25","extent":"statement","via":"index"},
      {"source":"mathworld","url":"https://mathworld.wolfram.com/PrimitiveRoot.html","title":"Primitive Root","lang":"en","accessed":"2026-11-25","extent":"statement","via":"index"},
      {"source":"planetmath","url":"https://planetmath.org/primitiveroot","title":"primitive root","lang":"en","accessed":"2026-11-25","extent":"statement","via":"index"},
    ],
    "c|ent:primorial": [
      {"source":"wikipedia","url":"https://en.wikipedia.org/wiki/Primorial","title":"Primorial","lang":"en","accessed":"2026-11-25","extent":"statement","via":"index"},
    ],
    "c|ent:quadratic-residue": [
      {"source":"wikipedia","url":"https://en.wikipedia.org/wiki/Quadratic_residue","title":"Quadratic residue","lang":"en","accessed":"2026-11-25","extent":"statement","via":"index"},
      {"source":"mathworld","url":"https://mathworld.wolfram.com/QuadraticResidue.html","title":"Quadratic Residue","lang":"en","accessed":"2026-11-25","extent":"statement","via":"index"},
      {"source":"planetmath","url":"https://planetmath.org/quadraticresidue","title":"quadratic residue","lang":"en","accessed":"2026-11-25","extent":"statement","via":"index"},
    ],
    "c|ent:reduced-residue-system": [
      {"source":"wikipedia","url":"https://en.wikipedia.org/wiki/Reduced_residue_system","title":"Reduced residue system","lang":"en","accessed":"2026-11-25","extent":"statement","via":"index"},
    ],
    "c|ent:residue-class": [
      {"source":"mathworld","url":"https://mathworld.wolfram.com/ResidueClass.html","title":"Residue Class","lang":"en","accessed":"2026-11-25","extent":"statement","via":"index"},
    ],
    "c|ent:sophie-germain-prime": [
      {"source":"wikipedia","url":"https://en.wikipedia.org/wiki/Safe_and_Sophie_Germain_primes","title":"Safe and Sophie Germain primes","lang":"en","accessed":"2026-11-25","extent":"statement","via":"index"},
    ],
    "c|ent:squarefree": [
      {"source":"wikipedia","url":"https://en.wikipedia.org/wiki/Square-free_integer","title":"Square-free integer","lang":"en","accessed":"2026-11-25","extent":"statement","via":"index"},
    ],
    "c|ent:strong-pseudoprime": [
      {"source":"wikipedia","url":"https://en.wikipedia.org/wiki/Strong_pseudoprime","title":"Strong pseudoprime","lang":"en","accessed":"2026-11-25","extent":"statement","via":"index"},
    ],
    "c|ent:twin-primes": [
      {"source":"wikipedia","url":"https://en.wikipedia.org/wiki/Twin_prime","title":"Twin prime","lang":"en","accessed":"2026-11-25","extent":"statement","via":"index"},
      {"source":"mathworld","url":"https://mathworld.wolfram.com/TwinPrimes.html","title":"Twin Primes","lang":"en","accessed":"2026-11-25","extent":"statement","via":"index"},
    ],
    "c|ent:unit-group-mod-n": [
      {"source":"wikipedia","url":"https://en.wikipedia.org/wiki/Multiplicative_group_of_integers_modulo_n","title":"Multiplicative group of integers modulo n","lang":"en","accessed":"2026-11-25","extent":"statement","via":"index"},
    ],
    "c|ent:von-mangoldt": [
      {"source":"wikipedia","url":"https://en.wikipedia.org/wiki/Von_Mangoldt_function","title":"Von Mangoldt function","lang":"en","accessed":"2026-11-25","extent":"statement","via":"index"},
      {"source":"mathworld","url":"https://mathworld.wolfram.com/MangoldtFunction.html","title":"Mangoldt Function","lang":"en","accessed":"2026-11-25","extent":"statement","via":"index"},
    ],
    "c|ent:wieferich-prime": [
      {"source":"wikipedia","url":"https://en.wikipedia.org/wiki/Wieferich_prime","title":"Wieferich prime","lang":"en","accessed":"2026-11-25","extent":"statement","via":"index"},
    ],
    "c|ent:zeckendorf-representation": [
      {"source":"wikipedia","url":"https://en.wikipedia.org/wiki/Zeckendorf's_theorem","title":"Zeckendorf's theorem","lang":"en","accessed":"2026-11-25","extent":"statement","via":"index"},
    ],
    "c|fnt:integer-factorization-problem": [
      {"source":"wikipedia","url":"https://en.wikipedia.org/wiki/Integer_factorization","title":"Integer factorization","lang":"en","accessed":"2026-11-25","extent":"statement","via":"index"},
    ],
    "c|ga:algebra": [
      {"source":"wikipedia","url":"https://en.wikipedia.org/wiki/Algebraic_structure","title":"Algebraic structure","lang":"en","accessed":"2026-11-25","extent":"statement","via":"index"},
    ],
    "c|ga:atom": [
      {"source":"wikipedia","url":"https://en.wikipedia.org/wiki/Atom_(order_theory)","title":"Atom (order theory)","lang":"en","accessed":"2026-11-25","extent":"statement","via":"index"},
      {"source":"planetmath","url":"https://planetmath.org/Atom","title":"atom","lang":"en","accessed":"2026-11-25","extent":"statement","via":"index"},
    ],
    "c|ga:boolean-algebra": [
      {"source":"wikipedia","url":"https://en.wikipedia.org/wiki/Boolean_algebra_(structure)","title":"Boolean algebra (structure)","lang":"en","accessed":"2026-11-25","extent":"statement","via":"index"},
      {"source":"mathworld","url":"https://mathworld.wolfram.com/BooleanAlgebra.html","title":"Boolean Algebra","lang":"en","accessed":"2026-11-25","extent":"statement","via":"index"},
    ],
    "c|ga:boolean-ring": [
      {"source":"wikipedia","url":"https://en.wikipedia.org/wiki/Boolean_ring","title":"Boolean ring","lang":"en","accessed":"2026-11-25","extent":"statement","via":"index"},
    ],
    "c|ga:clone": [
      {"source":"wikipedia","url":"https://en.wikipedia.org/wiki/Clone_(algebra)","title":"Clone (algebra)","lang":"en","accessed":"2026-11-25","extent":"statement","via":"index"},
    ],
    "c|ga:complemented-lattice": [
      {"source":"wikipedia","url":"https://en.wikipedia.org/wiki/Complemented_lattice","title":"Complemented lattice","lang":"en","accessed":"2026-11-25","extent":"statement","via":"index"},
    ],
    "c|ga:complete-boolean-algebra": [
      {"source":"wikipedia","url":"https://en.wikipedia.org/wiki/Complete_Boolean_algebra","title":"Complete Boolean algebra","lang":"en","accessed":"2026-11-25","extent":"statement","via":"index"},
    ],
    "c|ga:complete-lattice": [
      {"source":"wikipedia","url":"https://en.wikipedia.org/wiki/Complete_lattice","title":"Complete lattice","lang":"en","accessed":"2026-11-25","extent":"statement","via":"index"},
      {"source":"mathworld","url":"https://mathworld.wolfram.com/CompleteLattice.html","title":"Complete Lattice","lang":"en","accessed":"2026-11-25","extent":"statement","via":"index"},
      {"source":"planetmath","url":"https://planetmath.org/completelattice","title":"complete lattice","lang":"en","accessed":"2026-11-25","extent":"statement","via":"index"},
    ],
    "c|ga:dedekind-macneille-completion": [
      {"source":"wikipedia","url":"https://en.wikipedia.org/wiki/Dedekind%E2%80%93MacNeille_completion","title":"Dedekind–MacNeille completion","lang":"en","accessed":"2026-11-25","extent":"statement","via":"index"},
    ],
    "c|ga:directed-complete-partial-order": [
      {"source":"wikipedia","url":"https://en.wikipedia.org/wiki/Complete_partial_order","title":"Complete partial order","lang":"en","accessed":"2026-11-25","extent":"statement","via":"index"},
    ],
    "c|ga:distributive-lattice": [
      {"source":"wikipedia","url":"https://en.wikipedia.org/wiki/Distributive_lattice","title":"Distributive lattice","lang":"en","accessed":"2026-11-25","extent":"statement","via":"index"},
      {"source":"mathworld","url":"https://mathworld.wolfram.com/DistributiveLattice.html","title":"Distributive Lattice","lang":"en","accessed":"2026-11-25","extent":"statement","via":"index"},
      {"source":"planetmath","url":"https://planetmath.org/distributivelattice","title":"distributive lattice","lang":"en","accessed":"2026-11-25","extent":"statement","via":"index"},
    ],
    "c|ga:equational-class": [
      {"source":"wikipedia","url":"https://en.wikipedia.org/wiki/Variety_(universal_algebra)","title":"Variety (universal algebra)","lang":"en","accessed":"2026-11-25","extent":"statement","via":"index"},
    ],
    "c|ga:field-of-sets": [
      {"source":"wikipedia","url":"https://en.wikipedia.org/wiki/Field_of_sets","title":"Field of sets","lang":"en","accessed":"2026-11-25","extent":"statement","via":"index"},
    ],
    "c|ga:frame": [
      {"source":"wikipedia","url":"https://en.wikipedia.org/wiki/Complete_Heyting_algebra","title":"Complete Heyting algebra","lang":"en","accessed":"2026-11-25","extent":"statement","via":"index"},
    ],
    "c|ga:heyting-algebra": [
      {"source":"wikipedia","url":"https://en.wikipedia.org/wiki/Heyting_algebra","title":"Heyting algebra","lang":"en","accessed":"2026-11-25","extent":"statement","via":"index"},
      {"source":"mathworld","url":"https://mathworld.wolfram.com/HeytingAlgebra.html","title":"Heyting Algebra","lang":"en","accessed":"2026-11-25","extent":"statement","via":"index"},
      {"source":"planetmath","url":"https://planetmath.org/HeytingAlgebra","title":"Heyting algebra","lang":"en","accessed":"2026-11-25","extent":"statement","via":"index"},
    ],
    "c|ga:lattice": [
      {"source":"wikipedia","url":"https://en.wikipedia.org/wiki/Lattice_(order)","title":"Lattice (order)","lang":"en","accessed":"2026-11-25","extent":"statement","via":"index"},
      {"source":"mathworld","url":"https://mathworld.wolfram.com/Lattice.html","title":"Lattice","lang":"en","accessed":"2026-11-25","extent":"statement","via":"index"},
      {"source":"planetmath","url":"https://planetmath.org/Lattice","title":"lattice","lang":"en","accessed":"2026-11-25","extent":"statement","via":"index"},
    ],
    "c|ga:lattice-ordered-group": [
      {"source":"wikipedia","url":"https://en.wikipedia.org/wiki/Partially_ordered_group","title":"Partially ordered group","lang":"en","accessed":"2026-11-25","extent":"statement","via":"index"},
    ],
    "c|ga:modular-lattice": [
      {"source":"wikipedia","url":"https://en.wikipedia.org/wiki/Modular_lattice","title":"Modular lattice","lang":"en","accessed":"2026-11-25","extent":"statement","via":"index"},
    ],
    "c|ga:mv-algebra": [
      {"source":"wikipedia","url":"https://en.wikipedia.org/wiki/MV-algebra","title":"MV-algebra","lang":"en","accessed":"2026-11-25","extent":"statement","via":"index"},
    ],
    "c|ga:partially-ordered-group": [
      {"source":"wikipedia","url":"https://en.wikipedia.org/wiki/Partially_ordered_group","title":"Partially ordered group","lang":"en","accessed":"2026-11-25","extent":"statement","via":"index"},
    ],
    "c|ga:priestley-space": [
      {"source":"wikipedia","url":"https://en.wikipedia.org/wiki/Priestley_space","title":"Priestley space","lang":"en","accessed":"2026-11-25","extent":"statement","via":"index"},
    ],
    "c|ga:scott-domain": [
      {"source":"wikipedia","url":"https://en.wikipedia.org/wiki/Scott_domain","title":"Scott domain","lang":"en","accessed":"2026-11-25","extent":"statement","via":"index"},
    ],
    "c|ga:simple-algebra": [
      {"source":"wikipedia","url":"https://en.wikipedia.org/wiki/Simple_algebra_(universal_algebra)","title":"Simple algebra (universal algebra)","lang":"en","accessed":"2026-11-25","extent":"statement","via":"index"},
    ],
    "c|ga:subalgebra": [
      {"source":"wikipedia","url":"https://en.wikipedia.org/wiki/Subalgebra","title":"Subalgebra","lang":"en","accessed":"2026-11-25","extent":"statement","via":"index"},
    ],
    "c|ga:subdirect-product": [
      {"source":"wikipedia","url":"https://en.wikipedia.org/wiki/Subdirect_product","title":"Subdirect product","lang":"en","accessed":"2026-11-25","extent":"statement","via":"index"},
    ],
    "c|ga:subdirectly-irreducible": [
      {"source":"wikipedia","url":"https://en.wikipedia.org/wiki/Subdirectly_irreducible_algebra","title":"Subdirectly irreducible algebra","lang":"en","accessed":"2026-11-25","extent":"statement","via":"index"},
    ],
    "c|ga:term-algebra": [
      {"source":"wikipedia","url":"https://en.wikipedia.org/wiki/Term_algebra","title":"Term algebra","lang":"en","accessed":"2026-11-25","extent":"statement","via":"index"},
    ],
    "c|ga:variety": [
      {"source":"wikipedia","url":"https://en.wikipedia.org/wiki/Variety_(universal_algebra)","title":"Variety (universal algebra)","lang":"en","accessed":"2026-11-25","extent":"statement","via":"index"},
    ],
    "c|gr:vertex-cover": [
      {"source":"wikipedia","url":"https://en.wikipedia.org/wiki/Vertex_cover","title":"Vertex cover","lang":"en","accessed":"2026-11-25","extent":"statement","via":"index"},
    ],
    "c|gt:image": [
      {"source":"wikipedia","url":"https://en.wikipedia.org/wiki/Image_(mathematics)","title":"Image (mathematics)","lang":"en","accessed":"2026-11-25","extent":"statement","via":"index"},
    ],
    "c|it:discrete-logarithm-problem": [
      {"source":"wikipedia","url":"https://en.wikipedia.org/wiki/Discrete_logarithm","title":"Discrete logarithm","lang":"en","accessed":"2026-11-25","extent":"statement","via":"index"},
      {"source":"mathworld","url":"https://mathworld.wolfram.com/DiscreteLogarithmProblem.html","title":"Discrete Logarithm Problem","lang":"en","accessed":"2026-11-25","extent":"statement","via":"index"},
    ],
    "c|kt:plus-construction": [
      {"source":"wikipedia","url":"https://en.wikipedia.org/wiki/Plus_construction","title":"Plus construction","lang":"en","accessed":"2026-11-25","extent":"statement","via":"index"},
    ],
    "c|la:positive-definite": [
      {"source":"wikipedia","url":"https://en.wikipedia.org/wiki/Definite_quadratic_form","title":"Definite quadratic form","lang":"en","accessed":"2026-11-25","extent":"statement","via":"index"},
      {"source":"planetmath","url":"https://planetmath.org/positivedefiniteform","title":"positive definite form","lang":"en","accessed":"2026-11-25","extent":"statement","via":"index"},
    ],
    "c|lo:conjunctive-normal-form": [
      {"source":"wikipedia","url":"https://en.wikipedia.org/wiki/Conjunctive_normal_form","title":"Conjunctive normal form","lang":"en","accessed":"2026-11-25","extent":"statement","via":"index"},
    ],
    "c|lo:connective": [
      {"source":"wikipedia","url":"https://en.wikipedia.org/wiki/Logical_connective","title":"Logical connective","lang":"en","accessed":"2026-11-25","extent":"statement","via":"index"},
      {"source":"mathworld","url":"https://mathworld.wolfram.com/Connective.html","title":"Connective","lang":"en","accessed":"2026-11-25","extent":"statement","via":"index"},
      {"source":"planetmath","url":"https://planetmath.org/logicalconnective","title":"logical connective","lang":"en","accessed":"2026-11-25","extent":"statement","via":"index"},
    ],
    "c|lo:consistent-theory": [
      {"source":"wikipedia","url":"https://en.wikipedia.org/wiki/Consistency","title":"Consistency","lang":"en","accessed":"2026-11-25","extent":"statement","via":"index"},
    ],
    "c|lo:cut-rule": [
      {"source":"wikipedia","url":"https://en.wikipedia.org/wiki/Cut_rule","title":"Cut rule","lang":"en","accessed":"2026-11-25","extent":"statement","via":"index"},
    ],
    "c|lo:cylindric-algebra": [
      {"source":"wikipedia","url":"https://en.wikipedia.org/wiki/Cylindric_algebra","title":"Cylindric algebra","lang":"en","accessed":"2026-11-25","extent":"statement","via":"index"},
    ],
    "c|lo:decidable-theory": [
      {"source":"wikipedia","url":"https://en.wikipedia.org/wiki/Decidability_(logic)","title":"Decidability (logic)","lang":"en","accessed":"2026-11-25","extent":"statement","via":"index"},
    ],
    "c|lo:dialectica-interpretation": [
      {"source":"wikipedia","url":"https://en.wikipedia.org/wiki/Dialectica_interpretation","title":"Dialectica interpretation","lang":"en","accessed":"2026-11-25","extent":"statement","via":"index"},
    ],
    "c|lo:formal-proof": [
      {"source":"wikipedia","url":"https://en.wikipedia.org/wiki/Formal_proof","title":"Formal proof","lang":"en","accessed":"2026-11-25","extent":"statement","via":"index"},
    ],
    "c|lo:free-variable": [
      {"source":"wikipedia","url":"https://en.wikipedia.org/wiki/Free_variables_and_bound_variables","title":"Free variables and bound variables","lang":"en","accessed":"2026-11-25","extent":"statement","via":"index"},
    ],
    "c|lo:goedel-numbering": [
      {"source":"wikipedia","url":"https://en.wikipedia.org/wiki/G%C3%B6del_numbering","title":"Gödel numbering","lang":"en","accessed":"2026-11-25","extent":"statement","via":"index"},
      {"source":"planetmath","url":"https://planetmath.org/godelnumbering","title":"Gödel numbering","lang":"en","accessed":"2026-11-25","extent":"statement","via":"index"},
    ],
    "c|lo:inference-rule": [
      {"source":"wikipedia","url":"https://en.wikipedia.org/wiki/Rule_of_inference","title":"Rule of inference","lang":"en","accessed":"2026-11-25","extent":"statement","via":"index"},
    ],
    "c|lo:lindenbaum-algebra": [
      {"source":"wikipedia","url":"https://en.wikipedia.org/wiki/Lindenbaum%E2%80%93Tarski_algebra","title":"Lindenbaum–Tarski algebra","lang":"en","accessed":"2026-11-25","extent":"statement","via":"index"},
    ],
    "c|lo:logical-consequence": [
      {"source":"wikipedia","url":"https://en.wikipedia.org/wiki/Logical_consequence","title":"Logical consequence","lang":"en","accessed":"2026-11-25","extent":"statement","via":"index"},
    ],
    "c|lo:normal-modal-logic": [
      {"source":"wikipedia","url":"https://en.wikipedia.org/wiki/Normal_modal_logic","title":"Normal modal logic","lang":"en","accessed":"2026-11-25","extent":"statement","via":"index"},
    ],
    "c|lo:omega-consistent": [
      {"source":"wikipedia","url":"https://en.wikipedia.org/wiki/%CE%A9-consistent_theory","title":"Ω-consistent theory","lang":"en","accessed":"2026-11-25","extent":"statement","via":"index"},
    ],
    "c|lo:proof-theoretic-ordinal": [
      {"source":"wikipedia","url":"https://en.wikipedia.org/wiki/Ordinal_analysis","title":"Ordinal analysis","lang":"en","accessed":"2026-11-25","extent":"statement","via":"index"},
    ],
    "c|lo:propositional-formula": [
      {"source":"wikipedia","url":"https://en.wikipedia.org/wiki/Propositional_formula","title":"Propositional formula","lang":"en","accessed":"2026-11-25","extent":"statement","via":"index"},
      {"source":"mathworld","url":"https://mathworld.wolfram.com/SententialFormula.html","title":"Sentential Formula","lang":"en","accessed":"2026-11-25","extent":"statement","via":"index"},
    ],
    "c|lo:sequent": [
      {"source":"wikipedia","url":"https://en.wikipedia.org/wiki/Sequent","title":"Sequent","lang":"en","accessed":"2026-11-25","extent":"statement","via":"index"},
    ],
    "c|lo:signature": [
      {"source":"wikipedia","url":"https://en.wikipedia.org/wiki/Signature_(logic)","title":"Signature (logic)","lang":"en","accessed":"2026-11-25","extent":"statement","via":"index"},
    ],
    "c|lo:tautology": [
      {"source":"wikipedia","url":"https://en.wikipedia.org/wiki/Tautology_(logic)","title":"Tautology (logic)","lang":"en","accessed":"2026-11-25","extent":"statement","via":"index"},
      {"source":"mathworld","url":"https://mathworld.wolfram.com/Tautology.html","title":"Tautology","lang":"en","accessed":"2026-11-25","extent":"statement","via":"index"},
      {"source":"planetmath","url":"https://planetmath.org/tautology","title":"tautology","lang":"en","accessed":"2026-11-25","extent":"statement","via":"index"},
    ],
    "c|lo:theory": [
      {"source":"wikipedia","url":"https://en.wikipedia.org/wiki/Theory","title":"Theory","lang":"en","accessed":"2026-11-25","extent":"statement","via":"index"},
      {"source":"mathworld","url":"https://mathworld.wolfram.com/Theory.html","title":"Theory","lang":"en","accessed":"2026-11-25","extent":"statement","via":"index"},
      {"source":"planetmath","url":"https://planetmath.org/theory","title":"theory","lang":"en","accessed":"2026-11-25","extent":"statement","via":"index"},
    ],
    "c|lo:truth-value": [
      {"source":"wikipedia","url":"https://en.wikipedia.org/wiki/Truth_value","title":"Truth value","lang":"en","accessed":"2026-11-25","extent":"statement","via":"index"},
    ],
    "c|mt:complete-theory": [
      {"source":"wikipedia","url":"https://en.wikipedia.org/wiki/Complete_theory","title":"Complete theory","lang":"en","accessed":"2026-11-25","extent":"statement","via":"index"},
    ],
    "c|mt:definable-set": [
      {"source":"wikipedia","url":"https://en.wikipedia.org/wiki/Definable_set","title":"Definable set","lang":"en","accessed":"2026-11-25","extent":"statement","via":"index"},
    ],
    "c|mt:differentially-closed-field": [
      {"source":"wikipedia","url":"https://en.wikipedia.org/wiki/Differentially_closed_field","title":"Differentially closed field","lang":"en","accessed":"2026-11-25","extent":"statement","via":"index"},
    ],
    "c|mt:ef-game": [
      {"source":"wikipedia","url":"https://en.wikipedia.org/wiki/Ehrenfeucht%E2%80%93Fra%C3%AFss%C3%A9_game","title":"Ehrenfeucht–Fraïssé game","lang":"en","accessed":"2026-11-25","extent":"statement","via":"index"},
    ],
    "c|mt:elementary-equivalence": [
      {"source":"wikipedia","url":"https://en.wikipedia.org/wiki/Elementary_equivalence","title":"Elementary equivalence","lang":"en","accessed":"2026-11-25","extent":"statement","via":"index"},
    ],
    "c|mt:elementary-substructure": [
      {"source":"wikipedia","url":"https://en.wikipedia.org/wiki/Elementary_equivalence","title":"Elementary equivalence","lang":"en","accessed":"2026-11-25","extent":"statement","via":"index"},
    ],
    "c|mt:fraisse-limit": [
      {"source":"wikipedia","url":"https://en.wikipedia.org/wiki/Fra%C3%AFss%C3%A9_limit","title":"Fraïssé limit","lang":"en","accessed":"2026-11-25","extent":"statement","via":"index"},
    ],
    "c|mt:hyperreal-numbers": [
      {"source":"wikipedia","url":"https://en.wikipedia.org/wiki/Hyperreal_number","title":"Hyperreal number","lang":"en","accessed":"2026-11-25","extent":"statement","via":"index"},
      {"source":"mathworld","url":"https://mathworld.wolfram.com/HyperrealNumber.html","title":"Hyperreal Number","lang":"en","accessed":"2026-11-25","extent":"statement","via":"index"},
    ],
    "c|mt:kappa-categorical": [
      {"source":"wikipedia","url":"https://en.wikipedia.org/wiki/Categorical_theory","title":"Categorical theory","lang":"en","accessed":"2026-11-25","extent":"statement","via":"index"},
    ],
    "c|mt:model-complete-theory": [
      {"source":"wikipedia","url":"https://en.wikipedia.org/wiki/Model_complete_theory","title":"Model complete theory","lang":"en","accessed":"2026-11-25","extent":"statement","via":"index"},
    ],
    "c|mt:morley-rank": [
      {"source":"wikipedia","url":"https://en.wikipedia.org/wiki/Morley_rank","title":"Morley rank","lang":"en","accessed":"2026-11-25","extent":"statement","via":"index"},
    ],
    "c|mt:nonstandard-model": [
      {"source":"wikipedia","url":"https://en.wikipedia.org/wiki/Non-standard_model_of_arithmetic","title":"Non-standard model of arithmetic","lang":"en","accessed":"2026-11-25","extent":"statement","via":"index"},
    ],
    "c|mt:o-minimal-structure": [
      {"source":"wikipedia","url":"https://en.wikipedia.org/wiki/O-minimal_theory","title":"O-minimal theory","lang":"en","accessed":"2026-11-25","extent":"statement","via":"index"},
    ],
    "c|mt:prime-model": [
      {"source":"wikipedia","url":"https://en.wikipedia.org/wiki/Prime_model","title":"Prime model","lang":"en","accessed":"2026-11-25","extent":"statement","via":"index"},
    ],
    "c|mt:quantifier-elimination": [
      {"source":"wikipedia","url":"https://en.wikipedia.org/wiki/Quantifier_elimination","title":"Quantifier elimination","lang":"en","accessed":"2026-11-25","extent":"statement","via":"index"},
      {"source":"mathworld","url":"https://mathworld.wolfram.com/QuantifierElimination.html","title":"Quantifier Elimination","lang":"en","accessed":"2026-11-25","extent":"statement","via":"index"},
    ],
    "c|mt:satisfaction": [
      {"source":"wikipedia","url":"https://en.wikipedia.org/wiki/Satisfiability","title":"Satisfiability","lang":"en","accessed":"2026-11-25","extent":"statement","via":"index"},
      {"source":"mathworld","url":"https://mathworld.wolfram.com/Satisfaction.html","title":"Satisfaction","lang":"en","accessed":"2026-11-25","extent":"statement","via":"index"},
    ],
    "c|mt:saturated-model": [
      {"source":"wikipedia","url":"https://en.wikipedia.org/wiki/Saturated_model","title":"Saturated model","lang":"en","accessed":"2026-11-25","extent":"statement","via":"index"},
    ],
    "c|mt:stable-theory": [
      {"source":"wikipedia","url":"https://en.wikipedia.org/wiki/Stable_theory","title":"Stable theory","lang":"en","accessed":"2026-11-25","extent":"statement","via":"index"},
    ],
    "c|mt:structure": [
      {"source":"planetmath","url":"https://planetmath.org/structure","title":"structure","lang":"en","accessed":"2026-11-25","extent":"statement","via":"index"},
      {"source":"mathworld","url":"https://mathworld.wolfram.com/Structure.html","title":"Structure","lang":"en","accessed":"2026-11-25","extent":"statement","via":"index"},
    ],
    "c|mt:substructure": [
      {"source":"wikipedia","url":"https://en.wikipedia.org/wiki/Substructure_(mathematics)","title":"Substructure (mathematics)","lang":"en","accessed":"2026-11-25","extent":"statement","via":"index"},
    ],
    "c|mt:type": [
      {"source":"wikipedia","url":"https://en.wikipedia.org/wiki/Type_(model_theory)","title":"Type (model theory)","lang":"en","accessed":"2026-11-25","extent":"statement","via":"index"},
    ],
    "c|mt:ultraproduct": [
      {"source":"wikipedia","url":"https://en.wikipedia.org/wiki/Ultraproduct","title":"Ultraproduct","lang":"en","accessed":"2026-11-25","extent":"statement","via":"index"},
      {"source":"mathworld","url":"https://mathworld.wolfram.com/Ultraproduct.html","title":"Ultraproduct","lang":"en","accessed":"2026-11-25","extent":"statement","via":"index"},
    ],
    "c|st:aleph": [
      {"source":"wikipedia","url":"https://en.wikipedia.org/wiki/Aleph_number","title":"Aleph number","lang":"en","accessed":"2026-11-25","extent":"statement","via":"index"},
      {"source":"planetmath","url":"https://planetmath.org/alephnumbers","title":"aleph numbers","lang":"en","accessed":"2026-11-25","extent":"statement","via":"index"},
    ],
    "c|st:antichain": [
      {"source":"wikipedia","url":"https://en.wikipedia.org/wiki/Antichain","title":"Antichain","lang":"en","accessed":"2026-11-25","extent":"statement","via":"index"},
      {"source":"mathworld","url":"https://mathworld.wolfram.com/Antichain.html","title":"Antichain","lang":"en","accessed":"2026-11-25","extent":"statement","via":"index"},
    ],
    "c|st:bijection": [
      {"source":"wikipedia","url":"https://en.wikipedia.org/wiki/Bijection","title":"Bijection","lang":"en","accessed":"2026-11-25","extent":"statement","via":"index"},
      {"source":"mathworld","url":"https://mathworld.wolfram.com/Bijection.html","title":"Bijection","lang":"en","accessed":"2026-11-25","extent":"statement","via":"index"},
      {"source":"planetmath","url":"https://planetmath.org/bijection","title":"bijection","lang":"en","accessed":"2026-11-25","extent":"statement","via":"index"},
    ],
    "c|st:binary-operation": [
      {"source":"wikipedia","url":"https://en.wikipedia.org/wiki/Binary_operation","title":"Binary operation","lang":"en","accessed":"2026-11-25","extent":"statement","via":"index"},
      {"source":"mathworld","url":"https://mathworld.wolfram.com/BinaryOperation.html","title":"Binary Operation","lang":"en","accessed":"2026-11-25","extent":"statement","via":"index"},
      {"source":"planetmath","url":"https://planetmath.org/binaryoperation","title":"binary operation","lang":"en","accessed":"2026-11-25","extent":"statement","via":"index"},
    ],
    "c|st:boolean-valued-model": [
      {"source":"wikipedia","url":"https://en.wikipedia.org/wiki/Boolean-valued_model","title":"Boolean-valued model","lang":"en","accessed":"2026-11-25","extent":"statement","via":"index"},
    ],
    "c|st:cardinal-number": [
      {"source":"wikipedia","url":"https://en.wikipedia.org/wiki/Cardinal_number","title":"Cardinal number","lang":"en","accessed":"2026-11-25","extent":"statement","via":"index"},
      {"source":"mathworld","url":"https://mathworld.wolfram.com/CardinalNumber.html","title":"Cardinal Number","lang":"en","accessed":"2026-11-25","extent":"statement","via":"index"},
      {"source":"planetmath","url":"https://planetmath.org/cardinalnumber","title":"cardinal number","lang":"en","accessed":"2026-11-25","extent":"statement","via":"index"},
    ],
    "c|st:cardinality": [
      {"source":"wikipedia","url":"https://en.wikipedia.org/wiki/Cardinality","title":"Cardinality","lang":"en","accessed":"2026-11-25","extent":"statement","via":"index"},
      {"source":"planetmath","url":"https://planetmath.org/cardinality","title":"cardinality","lang":"en","accessed":"2026-11-25","extent":"statement","via":"index"},
    ],
    "c|st:cartesian-product": [
      {"source":"wikipedia","url":"https://en.wikipedia.org/wiki/Cartesian_product","title":"Cartesian product","lang":"en","accessed":"2026-11-25","extent":"statement","via":"index"},
      {"source":"mathworld","url":"https://mathworld.wolfram.com/CartesianProduct.html","title":"Cartesian Product","lang":"en","accessed":"2026-11-25","extent":"statement","via":"index"},
      {"source":"planetmath","url":"https://planetmath.org/cartesianproduct","title":"Cartesian product","lang":"en","accessed":"2026-11-25","extent":"statement","via":"index"},
    ],
    "c|st:ccc": [
      {"source":"wikipedia","url":"https://en.wikipedia.org/wiki/Countable_chain_condition","title":"Countable chain condition","lang":"en","accessed":"2026-11-25","extent":"statement","via":"index"},
    ],
    "c|st:choice-function": [
      {"source":"wikipedia","url":"https://en.wikipedia.org/wiki/Choice_function","title":"Choice function","lang":"en","accessed":"2026-11-25","extent":"statement","via":"index"},
    ],
    "c|st:class": [
      {"source":"wikipedia","url":"https://en.wikipedia.org/wiki/Class_(set_theory)","title":"Class (set theory)","lang":"en","accessed":"2026-11-25","extent":"statement","via":"index"},
    ],
    "c|st:closure-operator": [
      {"source":"wikipedia","url":"https://en.wikipedia.org/wiki/Closure_operator","title":"Closure operator","lang":"en","accessed":"2026-11-25","extent":"statement","via":"index"},
    ],
    "c|st:cofinality": [
      {"source":"wikipedia","url":"https://en.wikipedia.org/wiki/Cofinality","title":"Cofinality","lang":"en","accessed":"2026-11-25","extent":"statement","via":"index"},
      {"source":"mathworld","url":"https://mathworld.wolfram.com/Cofinality.html","title":"Cofinality","lang":"en","accessed":"2026-11-25","extent":"statement","via":"index"},
      {"source":"planetmath","url":"https://planetmath.org/cofinality","title":"cofinality","lang":"en","accessed":"2026-11-25","extent":"statement","via":"index"},
    ],
    "c|st:complex-number": [
      {"source":"wikipedia","url":"https://en.wikipedia.org/wiki/Complex_number","title":"Complex number","lang":"en","accessed":"2026-11-25","extent":"statement","via":"index"},
      {"source":"mathworld","url":"https://mathworld.wolfram.com/ComplexNumber.html","title":"Complex Number","lang":"en","accessed":"2026-11-25","extent":"statement","via":"index"},
      {"source":"planetmath","url":"https://planetmath.org/complexnumber","title":"complex number","lang":"en","accessed":"2026-11-25","extent":"statement","via":"index"},
    ],
    "c|st:composition": [
      {"source":"wikipedia","url":"https://en.wikipedia.org/wiki/Function_composition","title":"Function composition","lang":"en","accessed":"2026-11-25","extent":"statement","via":"index"},
    ],
    "c|st:constructible-universe": [
      {"source":"wikipedia","url":"https://en.wikipedia.org/wiki/Constructible_universe","title":"Constructible universe","lang":"en","accessed":"2026-11-25","extent":"statement","via":"index"},
    ],
    "c|st:continuum": [
      {"source":"wikipedia","url":"https://en.wikipedia.org/wiki/Cardinality_of_the_continuum","title":"Cardinality of the continuum","lang":"en","accessed":"2026-11-25","extent":"statement","via":"index"},
      {"source":"planetmath","url":"https://planetmath.org/cardinalityofthecontinuum","title":"cardinality of the continuum","lang":"en","accessed":"2026-11-25","extent":"statement","via":"index"},
    ],
    "c|st:countable-set": [
      {"source":"wikipedia","url":"https://en.wikipedia.org/wiki/Countable_set","title":"Countable set","lang":"en","accessed":"2026-11-25","extent":"statement","via":"index"},
      {"source":"mathworld","url":"https://mathworld.wolfram.com/CountableSet.html","title":"Countable Set","lang":"en","accessed":"2026-11-25","extent":"statement","via":"index"},
    ],
    "c|st:cumulative-hierarchy": [
      {"source":"wikipedia","url":"https://en.wikipedia.org/wiki/Von_Neumann_universe","title":"Von Neumann universe","lang":"en","accessed":"2026-11-25","extent":"statement","via":"index"},
    ],
    "c|st:empty-set": [
      {"source":"wikipedia","url":"https://en.wikipedia.org/wiki/Empty_set","title":"Empty set","lang":"en","accessed":"2026-11-25","extent":"statement","via":"index"},
      {"source":"mathworld","url":"https://mathworld.wolfram.com/EmptySet.html","title":"Empty Set","lang":"en","accessed":"2026-11-25","extent":"statement","via":"index"},
      {"source":"planetmath","url":"https://planetmath.org/emptyset","title":"empty set","lang":"en","accessed":"2026-11-25","extent":"statement","via":"index"},
    ],
    "c|st:equivalence-class": [
      {"source":"wikipedia","url":"https://en.wikipedia.org/wiki/Equivalence_class","title":"Equivalence class","lang":"en","accessed":"2026-11-25","extent":"statement","via":"index"},
      {"source":"mathworld","url":"https://mathworld.wolfram.com/EquivalenceClass.html","title":"Equivalence Class","lang":"en","accessed":"2026-11-25","extent":"statement","via":"index"},
      {"source":"planetmath","url":"https://planetmath.org/equivalenceclass","title":"equivalence class","lang":"en","accessed":"2026-11-25","extent":"statement","via":"index"},
    ],
    "c|st:equivalence-relation": [
      {"source":"wikipedia","url":"https://en.wikipedia.org/wiki/Equivalence_relation","title":"Equivalence relation","lang":"en","accessed":"2026-11-25","extent":"statement","via":"index"},
      {"source":"mathworld","url":"https://mathworld.wolfram.com/EquivalenceRelation.html","title":"Equivalence Relation","lang":"en","accessed":"2026-11-25","extent":"statement","via":"index"},
      {"source":"planetmath","url":"https://planetmath.org/equivalencerelation","title":"equivalence relation","lang":"en","accessed":"2026-11-25","extent":"statement","via":"index"},
    ],
    "c|st:filter": [
      {"source":"wikipedia","url":"https://en.wikipedia.org/wiki/Filter_(mathematics)","title":"Filter (mathematics)","lang":"en","accessed":"2026-11-25","extent":"statement","via":"index"},
      {"source":"mathworld","url":"https://mathworld.wolfram.com/Filter.html","title":"Filter","lang":"en","accessed":"2026-11-25","extent":"statement","via":"index"},
      {"source":"planetmath","url":"https://planetmath.org/Filter","title":"filter","lang":"en","accessed":"2026-11-25","extent":"statement","via":"index"},
    ],
    "c|st:finite-set": [
      {"source":"wikipedia","url":"https://en.wikipedia.org/wiki/Finite_set","title":"Finite set","lang":"en","accessed":"2026-11-25","extent":"statement","via":"index"},
      {"source":"mathworld","url":"https://mathworld.wolfram.com/FiniteSet.html","title":"Finite Set","lang":"en","accessed":"2026-11-25","extent":"statement","via":"index"},
    ],
    "c|st:galois-connection": [
      {"source":"wikipedia","url":"https://en.wikipedia.org/wiki/Galois_connection","title":"Galois connection","lang":"en","accessed":"2026-11-25","extent":"statement","via":"index"},
    ],
    "c|st:generic-filter": [
      {"source":"wikipedia","url":"https://en.wikipedia.org/wiki/Generic_filter","title":"Generic filter","lang":"en","accessed":"2026-11-25","extent":"statement","via":"index"},
    ],
    "c|st:image-preimage": [
      {"source":"wikipedia","url":"https://en.wikipedia.org/wiki/Image_(mathematics)","title":"Image (mathematics)","lang":"en","accessed":"2026-11-25","extent":"statement","via":"index"},
    ],
    "c|st:inaccessible-cardinal": [
      {"source":"wikipedia","url":"https://en.wikipedia.org/wiki/Inaccessible_cardinal","title":"Inaccessible cardinal","lang":"en","accessed":"2026-11-25","extent":"statement","via":"index"},
      {"source":"mathworld","url":"https://mathworld.wolfram.com/InaccessibleCardinal.html","title":"Inaccessible Cardinal","lang":"en","accessed":"2026-11-25","extent":"statement","via":"index"},
      {"source":"planetmath","url":"https://planetmath.org/inaccessiblecardinal","title":"inaccessible cardinal","lang":"en","accessed":"2026-11-25","extent":"statement","via":"index"},
    ],
    "c|st:incidence-algebra": [
      {"source":"wikipedia","url":"https://en.wikipedia.org/wiki/Incidence_algebra","title":"Incidence algebra","lang":"en","accessed":"2026-11-25","extent":"statement","via":"index"},
    ],
    "c|st:infimum": [
      {"source":"wikipedia","url":"https://en.wikipedia.org/wiki/Infimum_and_supremum","title":"Infimum and supremum","lang":"en","accessed":"2026-11-25","extent":"statement","via":"index"},
      {"source":"mathworld","url":"https://mathworld.wolfram.com/Infimum.html","title":"Infimum","lang":"en","accessed":"2026-11-25","extent":"statement","via":"index"},
      {"source":"planetmath","url":"https://planetmath.org/infimum","title":"infimum","lang":"en","accessed":"2026-11-25","extent":"statement","via":"index"},
    ],
    "c|st:injective": [
      {"source":"wikipedia","url":"https://en.wikipedia.org/wiki/Injective_function","title":"Injective function","lang":"en","accessed":"2026-11-25","extent":"statement","via":"index"},
      {"source":"mathworld","url":"https://mathworld.wolfram.com/Injection.html","title":"Injection","lang":"en","accessed":"2026-11-25","extent":"statement","via":"index"},
    ],
    "c|st:intersection": [
      {"source":"planetmath","url":"https://planetmath.org/intersection","title":"intersection","lang":"en","accessed":"2026-11-25","extent":"statement","via":"index"},
      {"source":"mathworld","url":"https://mathworld.wolfram.com/Intersection.html","title":"Intersection","lang":"en","accessed":"2026-11-25","extent":"statement","via":"index"},
    ],
    "c|st:inverse-map": [
      {"source":"wikipedia","url":"https://en.wikipedia.org/wiki/Inverse_function","title":"Inverse function","lang":"en","accessed":"2026-11-25","extent":"statement","via":"index"},
    ],
    "c|st:least-element": [
      {"source":"wikipedia","url":"https://en.wikipedia.org/wiki/Greatest_element_and_least_element","title":"Greatest element and least element","lang":"en","accessed":"2026-11-25","extent":"statement","via":"index"},
    ],
    "c|st:limit-ordinal": [
      {"source":"wikipedia","url":"https://en.wikipedia.org/wiki/Limit_ordinal","title":"Limit ordinal","lang":"en","accessed":"2026-11-25","extent":"statement","via":"index"},
    ],
    "c|st:locally-finite-poset": [
      {"source":"wikipedia","url":"https://en.wikipedia.org/wiki/Locally_finite_poset","title":"Locally finite poset","lang":"en","accessed":"2026-11-25","extent":"statement","via":"index"},
    ],
    "c|st:map": [
      {"source":"wikipedia","url":"https://en.wikipedia.org/wiki/Map_(mathematics)","title":"Map (mathematics)","lang":"en","accessed":"2026-11-25","extent":"statement","via":"index"},
      {"source":"mathworld","url":"https://mathworld.wolfram.com/Map.html","title":"Map","lang":"en","accessed":"2026-11-25","extent":"statement","via":"index"},
      {"source":"planetmath","url":"https://planetmath.org/function","title":"function","lang":"en","accessed":"2026-11-25","extent":"statement","via":"index"},
    ],
    "c|st:maximal-element": [
      {"source":"wikipedia","url":"https://en.wikipedia.org/wiki/Maximal_and_minimal_elements","title":"Maximal and minimal elements","lang":"en","accessed":"2026-11-25","extent":"statement","via":"index"},
      {"source":"mathworld","url":"https://mathworld.wolfram.com/MaximalElement.html","title":"Maximal Element","lang":"en","accessed":"2026-11-25","extent":"statement","via":"index"},
    ],
    "c|st:measurable-cardinal": [
      {"source":"wikipedia","url":"https://en.wikipedia.org/wiki/Measurable_cardinal","title":"Measurable cardinal","lang":"en","accessed":"2026-11-25","extent":"statement","via":"index"},
      {"source":"mathworld","url":"https://mathworld.wolfram.com/MeasurableCardinal.html","title":"Measurable Cardinal","lang":"en","accessed":"2026-11-25","extent":"statement","via":"index"},
    ],
    "c|st:ordered-pair": [
      {"source":"wikipedia","url":"https://en.wikipedia.org/wiki/Ordered_pair","title":"Ordered pair","lang":"en","accessed":"2026-11-25","extent":"statement","via":"index"},
    ],
    "c|st:ordinal": [
      {"source":"wikipedia","url":"https://en.wikipedia.org/wiki/Ordinal_number","title":"Ordinal number","lang":"en","accessed":"2026-11-25","extent":"statement","via":"index"},
      {"source":"mathworld","url":"https://mathworld.wolfram.com/OrdinalNumber.html","title":"Ordinal Number","lang":"en","accessed":"2026-11-25","extent":"statement","via":"index"},
      {"source":"planetmath","url":"https://planetmath.org/ordinalnumber","title":"ordinal number","lang":"en","accessed":"2026-11-25","extent":"statement","via":"index"},
    ],
    "c|st:partial-order": [
      {"source":"wikipedia","url":"https://en.wikipedia.org/wiki/Partially_ordered_set","title":"Partially ordered set","lang":"en","accessed":"2026-11-25","extent":"statement","via":"index"},
      {"source":"mathworld","url":"https://mathworld.wolfram.com/PartialOrder.html","title":"Partial Order","lang":"en","accessed":"2026-11-25","extent":"statement","via":"index"},
      {"source":"planetmath","url":"https://planetmath.org/PartialOrder","title":"partial order","lang":"en","accessed":"2026-11-25","extent":"statement","via":"index"},
    ],
    "c|st:partition": [
      {"source":"wikipedia","url":"https://en.wikipedia.org/wiki/Partition_of_a_set","title":"Partition of a set","lang":"en","accessed":"2026-11-25","extent":"statement","via":"index"},
      {"source":"mathworld","url":"https://mathworld.wolfram.com/SetPartition.html","title":"Set Partition","lang":"en","accessed":"2026-11-25","extent":"statement","via":"index"},
    ],
    "c|st:power-set": [
      {"source":"wikipedia","url":"https://en.wikipedia.org/wiki/Power_set","title":"Power set","lang":"en","accessed":"2026-11-25","extent":"statement","via":"index"},
      {"source":"mathworld","url":"https://mathworld.wolfram.com/PowerSet.html","title":"Power Set","lang":"en","accessed":"2026-11-25","extent":"statement","via":"index"},
      {"source":"planetmath","url":"https://planetmath.org/powerset","title":"power set","lang":"en","accessed":"2026-11-25","extent":"statement","via":"index"},
    ],
    "c|st:quotient-set": [
      {"source":"wikipedia","url":"https://en.wikipedia.org/wiki/Equivalence_class","title":"Equivalence class","lang":"en","accessed":"2026-11-25","extent":"statement","via":"index"},
      {"source":"mathworld","url":"https://mathworld.wolfram.com/QuotientSet.html","title":"Quotient Set","lang":"en","accessed":"2026-11-25","extent":"statement","via":"index"},
    ],
    "c|st:rational-number": [
      {"source":"wikipedia","url":"https://en.wikipedia.org/wiki/Rational_number","title":"Rational number","lang":"en","accessed":"2026-11-25","extent":"statement","via":"index"},
      {"source":"mathworld","url":"https://mathworld.wolfram.com/RationalNumber.html","title":"Rational Number","lang":"en","accessed":"2026-11-25","extent":"statement","via":"index"},
      {"source":"planetmath","url":"https://planetmath.org/rationalnumber","title":"rational number","lang":"en","accessed":"2026-11-25","extent":"statement","via":"index"},
    ],
    "c|st:real-number": [
      {"source":"wikipedia","url":"https://en.wikipedia.org/wiki/Real_number","title":"Real number","lang":"en","accessed":"2026-11-25","extent":"statement","via":"index"},
      {"source":"mathworld","url":"https://mathworld.wolfram.com/RealNumber.html","title":"Real Number","lang":"en","accessed":"2026-11-25","extent":"statement","via":"index"},
      {"source":"planetmath","url":"https://planetmath.org/realnumber","title":"real number","lang":"en","accessed":"2026-11-25","extent":"statement","via":"index"},
    ],
    "c|st:regular-cardinal": [
      {"source":"wikipedia","url":"https://en.wikipedia.org/wiki/Regular_cardinal","title":"Regular cardinal","lang":"en","accessed":"2026-11-25","extent":"statement","via":"index"},
    ],
    "c|st:relation": [
      {"source":"wikipedia","url":"https://en.wikipedia.org/wiki/Relation_(mathematics)","title":"Relation (mathematics)","lang":"en","accessed":"2026-11-25","extent":"statement","via":"index"},
      {"source":"mathworld","url":"https://mathworld.wolfram.com/Relation.html","title":"Relation","lang":"en","accessed":"2026-11-25","extent":"statement","via":"index"},
      {"source":"planetmath","url":"https://planetmath.org/relation","title":"relation","lang":"en","accessed":"2026-11-25","extent":"statement","via":"index"},
    ],
    "c|st:set": [
      {"source":"wikipedia","url":"https://en.wikipedia.org/wiki/Set_(mathematics)","title":"Set (mathematics)","lang":"en","accessed":"2026-11-25","extent":"statement","via":"index"},
      {"source":"mathworld","url":"https://mathworld.wolfram.com/Set.html","title":"Set","lang":"en","accessed":"2026-11-25","extent":"statement","via":"index"},
      {"source":"planetmath","url":"https://planetmath.org/Set","title":"set","lang":"en","accessed":"2026-11-25","extent":"statement","via":"index"},
    ],
    "c|st:subset": [
      {"source":"wikipedia","url":"https://en.wikipedia.org/wiki/Subset","title":"Subset","lang":"en","accessed":"2026-11-25","extent":"statement","via":"index"},
      {"source":"mathworld","url":"https://mathworld.wolfram.com/Subset.html","title":"Subset","lang":"en","accessed":"2026-11-25","extent":"statement","via":"index"},
      {"source":"planetmath","url":"https://planetmath.org/Subset","title":"subset","lang":"en","accessed":"2026-11-25","extent":"statement","via":"index"},
    ],
    "c|st:successor-ordinal": [
      {"source":"wikipedia","url":"https://en.wikipedia.org/wiki/Successor_ordinal","title":"Successor ordinal","lang":"en","accessed":"2026-11-25","extent":"statement","via":"index"},
    ],
    "c|st:supremum": [
      {"source":"wikipedia","url":"https://en.wikipedia.org/wiki/Infimum_and_supremum","title":"Infimum and supremum","lang":"en","accessed":"2026-11-25","extent":"statement","via":"index"},
      {"source":"mathworld","url":"https://mathworld.wolfram.com/Supremum.html","title":"Supremum","lang":"en","accessed":"2026-11-25","extent":"statement","via":"index"},
      {"source":"planetmath","url":"https://planetmath.org/supremum","title":"supremum","lang":"en","accessed":"2026-11-25","extent":"statement","via":"index"},
    ],
    "c|st:surjective": [
      {"source":"wikipedia","url":"https://en.wikipedia.org/wiki/Surjective_function","title":"Surjective function","lang":"en","accessed":"2026-11-25","extent":"statement","via":"index"},
      {"source":"mathworld","url":"https://mathworld.wolfram.com/Surjection.html","title":"Surjection","lang":"en","accessed":"2026-11-25","extent":"statement","via":"index"},
    ],
    "c|st:total-order": [
      {"source":"wikipedia","url":"https://en.wikipedia.org/wiki/Total_order","title":"Total order","lang":"en","accessed":"2026-11-25","extent":"statement","via":"index"},
      {"source":"mathworld","url":"https://mathworld.wolfram.com/TotalOrder.html","title":"Total Order","lang":"en","accessed":"2026-11-25","extent":"statement","via":"index"},
      {"source":"planetmath","url":"https://planetmath.org/totalorder","title":"total order","lang":"en","accessed":"2026-11-25","extent":"statement","via":"index"},
    ],
    "c|st:transitive-model": [
      {"source":"wikipedia","url":"https://en.wikipedia.org/wiki/Standard_model_(set_theory)","title":"Standard model (set theory)","lang":"en","accessed":"2026-11-25","extent":"statement","via":"index"},
    ],
    "c|st:ultrafilter": [
      {"source":"wikipedia","url":"https://en.wikipedia.org/wiki/Ultrafilter","title":"Ultrafilter","lang":"en","accessed":"2026-11-25","extent":"statement","via":"index"},
      {"source":"mathworld","url":"https://mathworld.wolfram.com/Ultrafilter.html","title":"Ultrafilter","lang":"en","accessed":"2026-11-25","extent":"statement","via":"index"},
      {"source":"planetmath","url":"https://planetmath.org/ultrafilter","title":"ultrafilter","lang":"en","accessed":"2026-11-25","extent":"statement","via":"index"},
    ],
    "c|st:union": [
      {"source":"wikipedia","url":"https://en.wikipedia.org/wiki/Union_(set_theory)","title":"Union (set theory)","lang":"en","accessed":"2026-11-25","extent":"statement","via":"index"},
      {"source":"mathworld","url":"https://mathworld.wolfram.com/Union.html","title":"Union","lang":"en","accessed":"2026-11-25","extent":"statement","via":"index"},
      {"source":"planetmath","url":"https://planetmath.org/union","title":"union","lang":"en","accessed":"2026-11-25","extent":"statement","via":"index"},
    ],
    "c|st:upper-bound": [
      {"source":"wikipedia","url":"https://en.wikipedia.org/wiki/Upper_and_lower_bounds","title":"Upper and lower bounds","lang":"en","accessed":"2026-11-25","extent":"statement","via":"index"},
    ],
    "c|st:well-order": [
      {"source":"wikipedia","url":"https://en.wikipedia.org/wiki/Well-order","title":"Well-order","lang":"en","accessed":"2026-11-25","extent":"statement","via":"index"},
      {"source":"mathworld","url":"https://mathworld.wolfram.com/WellOrderedSet.html","title":"Well Ordered Set","lang":"en","accessed":"2026-11-25","extent":"statement","via":"index"},
    ],
    "c|top:dense-subset": [
      {"source":"wikipedia","url":"https://en.wikipedia.org/wiki/Dense_set","title":"Dense set","lang":"en","accessed":"2026-11-25","extent":"statement","via":"index"},
    ],
    "m|ct:yoneda-argument": [
      {"source":"wikipedia","url":"https://en.wikipedia.org/wiki/Yoneda_lemma","title":"Yoneda lemma","lang":"en","accessed":"2026-11-25","extent":"statement","via":"index"},
    ],
    "m|dio:local-global-method": [
      {"source":"wikipedia","url":"https://en.wikipedia.org/wiki/Hasse_principle","title":"Hasse principle","lang":"en","accessed":"2026-11-25","extent":"statement","via":"index"},
    ],
    "m|ent:euclidean-algorithm-method": [
      {"source":"wikipedia","url":"https://en.wikipedia.org/wiki/Euclidean_algorithm","title":"Euclidean algorithm","lang":"en","accessed":"2026-11-25","extent":"statement","via":"index"},
    ],
    "m|ent:moebius-inversion-method": [
      {"source":"wikipedia","url":"https://en.wikipedia.org/wiki/M%C3%B6bius_inversion_formula","title":"Möbius inversion formula","lang":"en","accessed":"2026-11-25","extent":"statement","via":"index"},
    ],
    "m|ga:stone-duality-method": [
      {"source":"wikipedia","url":"https://en.wikipedia.org/wiki/Stone_duality","title":"Stone duality","lang":"en","accessed":"2026-11-25","extent":"statement","via":"index"},
    ],
    "m|gt:sylow-counting": [
      {"source":"wikipedia","url":"https://en.wikipedia.org/wiki/Sylow_theorems","title":"Sylow theorems","lang":"en","accessed":"2026-11-25","extent":"statement","via":"index"},
    ],
    "m|lo:arithmetization-of-syntax": [
      {"source":"wikipedia","url":"https://en.wikipedia.org/wiki/G%C3%B6del_numbering","title":"Gödel numbering","lang":"en","accessed":"2026-11-25","extent":"statement","via":"index"},
    ],
    "m|lo:mathematical-induction": [
      {"source":"wikipedia","url":"https://en.wikipedia.org/wiki/Mathematical_induction","title":"Mathematical induction","lang":"en","accessed":"2026-11-25","extent":"statement","via":"index"},
    ],
    "m|lo:negative-translation-method": [
      {"source":"wikipedia","url":"https://en.wikipedia.org/wiki/Double-negation_translation","title":"Double-negation translation","lang":"en","accessed":"2026-11-25","extent":"statement","via":"index"},
    ],
    "m|mt:compactness-method": [
      {"source":"wikipedia","url":"https://en.wikipedia.org/wiki/Compactness_theorem","title":"Compactness theorem","lang":"en","accessed":"2026-11-25","extent":"statement","via":"index"},
    ],
    "m|mt:quantifier-elimination-method": [
      {"source":"wikipedia","url":"https://en.wikipedia.org/wiki/Quantifier_elimination","title":"Quantifier elimination","lang":"en","accessed":"2026-11-25","extent":"statement","via":"index"},
    ],
    "m|mt:ultraproduct-method": [
      {"source":"wikipedia","url":"https://en.wikipedia.org/wiki/Ultraproduct","title":"Ultraproduct","lang":"en","accessed":"2026-11-25","extent":"statement","via":"index"},
    ],
    "m|st:transfinite-induction-method": [
      {"source":"wikipedia","url":"https://en.wikipedia.org/wiki/Transfinite_induction","title":"Transfinite induction","lang":"en","accessed":"2026-11-25","extent":"statement","via":"index"},
    ],
    "m|st:zorn-argument": [
      {"source":"wikipedia","url":"https://en.wikipedia.org/wiki/Zorn's_lemma","title":"Zorn's lemma","lang":"en","accessed":"2026-11-25","extent":"statement","via":"index"},
    ],
    "t|aa:artin-wedderburn": [
      {"source":"plclark-github-io","url":"https://plclark.github.io/PeteLClark/Expositions/noncommutativealgebra.pdf","title":"Noncommutative Algebra","authors":"Pete L. Clark","lang":"en","accessed":"2026-11-18","proof":"aa:artin-wedderburn/r-end-r-r-op-and-schur-s-lemma","extent":"complete","loc":"Section 2.3, from 'Applying Theorem 2.11, we get' (file p. 24) to the end of the proof of Theorem 2.16 (file p. 25)","quote":"Applying Theorem 2.11, we get","via":"b509","work":"ClarkNoncommutativeAlgebra"},
      {"source":"indico-ictp-it","url":"https://indico.ictp.it/event/a0357/session/4/contribution/3/material/0/0.pdf","title":"Noncommutative Algebras I: Wedderburn-Artin Theorem","authors":"Dennis S. Keeler","lang":"en","accessed":"2026-11-18","proof":"aa:artin-wedderburn/density-theorem","extent":"outline","loc":"Theorem 2.4, p. 3; Theorem 3.2, p. 4","quote":"Let D = End(MR), which is a division ring by Schur","via":"b509","note":"Not complete according to B0: The text proves only the simple (primitive) case; the reduction of a semisimple ring to its simple components and the uniqueness statements are not carried out."},
    ],
    "t|aa:endomorphisms-of-free-module": [
      {"source":"plclark-github-io","url":"https://plclark.github.io/PeteLClark/Expositions/noncommutativealgebra.pdf","title":"Noncommutative Algebra","authors":"Pete L. Clark","lang":"en","accessed":"2026-11-24","proof":"aa:endomorphisms-of-free-module/matrices-of-linear-maps","extent":"complete","loc":"p. 7","via":"b509","work":"ClarkNoncommutativeAlgebra"},
    ],
    "t|aa:matrix-ring-semisimple": [
      {"source":"plclark-github-io","url":"https://plclark.github.io/PeteLClark/Expositions/noncommutativealgebra.pdf","title":"Noncommutative Algebra","authors":"Pete L. Clark","lang":"en","accessed":"2026-11-24","proof":"aa:matrix-ring-semisimple/columns-are-simple-modules","extent":"complete","loc":"p. 20","via":"b509","work":"ClarkNoncommutativeAlgebra"},
    ],
    "t|ag:bezout-theorem": [
      {"source":"agag-gathmann-math-rptu-de","url":"https://agag-gathmann.math.rptu.de/class/alggeom-2014/alggeom-2014.pdf","title":"Algebraic Geometry, class notes","authors":"Andreas Gathmann","year":2014,"lang":"en","accessed":"2026-11-18","proof":"ag:bezout-theorem/hilbert-polynomials-hartshorne","extent":"outline","loc":"p. 100 (proof of Proposition 12.16) and p. 102 (proof of Corollary 12.26)","quote":"By Definition 12.13, the Hilbert polynomial of X is given by","via":"b509","note":"Not complete according to B0: The local version uses Exercise 12.21 (the degree of a zero-dimensional ideal equals the dimension of the affine quotient), which is left to the reader and is an essential step."},
      {"source":"math-chalmers-se","url":"https://math.chalmers.se/~stevens/bezout.pdf","title":"Introduction to Algebraic Geometry: Bézout's Theorem and Inflection Points","authors":"Jan Stevens","lang":"en","accessed":"2026-11-19","proof":"ag:bezout-theorem/resultant","extent":"outline","loc":"Sections 1-2, pp. 1-3","quote":"We will use the resultant to define intersection multiplicities in such a way, that the theorem becomes trivial","via":"b509","note":"Not complete according to B0: Intersection multiplicity is defined through the resultant after choosing a projection point, and the independence of this choice is not proved; the text refers to Fulton and Brieskorn-Knörrer."},
      {"source":"web-ma-utexas-edu","url":"https://web.ma.utexas.edu/users/abhishek/files/notes/ChowRing.pdf","title":"Enumerative Geometry via the Chow ring","authors":"Abhishek Shivkumar","lang":"en","accessed":"2026-11-18","proof":"ag:bezout-theorem/chow-ring-of-projective-space","extent":"complete","loc":"p. 5 (proof of Theorem 16) and p. 6 (deduction of Theorem 2)","quote":"be a complete flag of subspaces, and let","via":"b509"},
    ],
    "t|ag:deligne-riemann-hypothesis": [
      {"source":"numdam-org","url":"https://numdam.org/item/PMIHES_1974__43__273_0","title":"La conjecture de Weil. I","authors":"Pierre Deligne","year":1974,"lang":"en","accessed":"2026-11-18","proof":"ag:deligne-riemann-hypothesis/lefschetz-pencils-and-rankin","extent":"complete","loc":"Sections 3-7, pp. 283-301 (file pp. 12-30)","quote":"par la lecture de Rankin","via":"b509"},
    ],
    "t|ag:elliptic-curve-group-law": [
      {"source":"dept-math-lsa-umich-edu","url":"https://dept.math.lsa.umich.edu/~wfulton/CurveBook.pdf","title":"Algebraic Curves: An Introduction to Algebraic Geometry","authors":"William Fulton","year":2008,"lang":"en","accessed":"2026-11-18","proof":"ag:elliptic-curve-group-law/cayley-bacharach-associativity","extent":"complete","loc":"Section 5.6, pp. 63-64 (file pp. 71-72)","quote":"Only the associativity is difficult","via":"b509"},
    ],
    "t|ag:grothendieck-riemann-roch": [
      {"source":"numdam-org","url":"https://numdam.org/item/BSMF_1958__86__97_0","title":"Le théorème de Riemann-Roch","authors":"Armand Borel, Jean-Pierre Serre","year":1958,"lang":"fr","accessed":"2026-11-18","proof":"ag:grothendieck-riemann-roch/borel-serre-factorization-into","extent":"complete","loc":"Sections 7-16, pp. 113-135 (file pp. 18-40)","quote":"aux cas particuliers d'une projection et d'une injection","via":"b509"},
    ],
    "t|ag:hasse-weil-bound": [
      {"source":"arxiv","url":"https://arxiv.org/abs/1509.00797","title":"The Riemann Hypothesis over Finite Fields: From Weil to the Present Day","authors":"J. S. Milne","year":2015,"lang":"en","accessed":"2026-11-18","proof":"ag:hasse-weil-bound/castelnuovo-severi-inequality","extent":"outline","loc":"Section 1, The geometric proof of the Riemann hypothesis for curves, pp. 6-10","quote":"be a projective nonsingular curve over a finite field","via":"b509","note":"Not complete according to B0: That the intersection number of the graph of Frobenius with the diagonal equals the number of rational points, and that Example 1.7 applies to the inseparable Frobenius, are asserted without proof or named reference."},
      {"source":"terrytao-wordpress-com","url":"https://terrytao.wordpress.com/2014/05/02/the-bombieri-stepanov-proof-of-the-hasse-weil-bound","title":"The Bombieri-Stepanov proof of the Hasse-Weil bound","authors":"Terence Tao","year":2014,"lang":"en","accessed":"2026-11-25","proof":"ag:hasse-weil-bound/stepanov-bombieri","extent":"complete","loc":"Theorem 2 (weak bound) with Lemma 3 and Proposition 4, Theorem 5 (lower bound), deduction of Theorem 1 via (16)","quote":"The first step is to reinterpret","via":"agent","note":"Blog post that presents the full proof; the trace formula (rationality of the zeta function), the Riemann inequality, Dirichlet's approximation theorem and the tensor power trick are cited as named results; the twisted cases are left to the reader as repetitions of the case carried out."},
      {"source":"numdam-org","url":"https://numdam.org/item/PMIHES_1974__43__273_0","title":"La conjecture de Weil. I","authors":"Pierre Deligne","year":1974,"lang":"en","accessed":"2026-11-18","proof":"ag:hasse-weil-bound/special-case-of-deligne","extent":"outline","loc":"pp. 276-277 and Sections 3-7, pp. 283-301","quote":"par la lecture de Rankin","via":"b509","note":"Not complete according to B0: The general theorem is proved completely, citing SGA by name."},
    ],
    "t|ag:p-adic-comparison-theorem": [
      {"source":"arxiv","url":"https://arxiv.org/abs/1205.3463","title":"p-adic Hodge theory for rigid-analytic varieties","authors":"Peter Scholze","year":2013,"lang":"en","accessed":"2026-11-25","extent":"complete","loc":"Theorem 1.6 (stated p. 4), proof finished in Section 8 (Theorem 8.4)","quote":"We give proofs of de Rham comparison isomorphisms for rigid-analytic","via":"agent","note":"Forum of Mathematics, Pi 1 (2013), open access; for proper smooth rigid-analytic varieties over a discretely valued extension of Q_p with perfect residue field, which contains the algebraic case; proof by the pro-étale site and perfectoid spaces (almost purity), not by Faltings's computation, therefore entered for the statement."},
    ],
    "t|ag:resolution-of-singularities": [
      {"source":"arxiv","url":"https://arxiv.org/abs/math/0508332","title":"Resolution of singularities - Seattle lecture","authors":"János Kollár","year":2007,"lang":"en","accessed":"2026-11-19","proof":"ag:resolution-of-singularities/standard","extent":"complete","loc":"proof of Theorem 27, pp. 19-20, and of Theorem 36, p. 25; principalization (Theorems 26 and 35) proved in Sections 4-13, pp. 29-66","quote":"First we construct BR(X) for affine schemes","via":"b509","work":"Kollar2007Resolution"},
    ],
    "t|ag:riemann-roch-curves": [
      {"source":"stacks","url":"https://stacks.math.columbia.edu/tag/0B5B","title":"The Stacks project, Section 53.5 (Tag 0B5B): Riemann-Roch","authors":"The Stacks project authors","year":2026,"lang":"en","accessed":"2026-11-18","proof":"ag:riemann-roch-curves/sheaf-cohomology-and-serre","extent":"complete","loc":"Section 53.5, proofs of Lemmas 53.5.1 and 53.5.2","quote":"Recall that Gorenstein schemes are Cohen-Macaulay","via":"b509"},
      {"source":"ocw-mit-edu","url":"https://ocw.mit.edu/courses/18-782-introduction-to-arithmetic-geometry-fall-2013/5859c5f7d2ad1eae5339d87dce144823_MIT18_782F13_lec22.pdf","title":"18.782 Introduction to Arithmetic Geometry, Lecture #22: The Riemann-Roch theorem","authors":"Andrew V. Sutherland","year":2013,"lang":"en","accessed":"2026-11-18","proof":"ag:riemann-roch-curves/riemann-s-inequality-and-roch","extent":"complete","loc":"Lecture 22, pp. 1-7","quote":"Immediate from Definition 22.4 and Theorem 22.20","via":"b509"},
      {"source":"dept-math-lsa-umich-edu","url":"https://dept.math.lsa.umich.edu/~wfulton/CurveBook.pdf","title":"Algebraic Curves: An Introduction to Algebraic Geometry","authors":"William Fulton","year":2008,"lang":"en","accessed":"2026-11-18","proof":"ag:riemann-roch-curves/brill-noether-adjoint-curves","extent":"outline","loc":"Section 8.6, pp. 108-109 (file pp. 116-117)","quote":"We turn to the proof of the theorem. For each divisor D, consider the equation","via":"b509","note":"Not complete according to B0: The proof uses Problems 7.21(a), 8.8, 8.11 and 8.13 of the book as steps, whose solutions are not given in the text."},
      {"source":"agag-gathmann-math-rptu-de","url":"https://agag-gathmann.math.rptu.de/class/alggeom-2002/alggeom-2002.pdf","title":"Algebraic Geometry, notes for a class taught at the University of Kaiserslautern 2002/2003","authors":"Andreas Gathmann","year":2003,"lang":"en","accessed":"2026-11-18","proof":"ag:riemann-roch-curves/special-case-of-hirzebruch","extent":"complete","loc":"Section 10.4, Example 10.4.6, p. 202 (file p. 205)","quote":"be a line bundle on a smooth projective curve X of genus g","via":"b509","work":"Gathmann2003AG"},
    ],
    "t|ag:serre-duality": [
      {"source":"therisingsea-org","url":"https://therisingsea.org/notes/Section3.7-SerreDuality.pdf","title":"Section 3.7 - Serre Duality","authors":"Daniel Murfet","year":2006,"lang":"en","accessed":"2026-11-18","proof":"ag:serre-duality/dualizing-sheaf-as-an-ext","extent":"outline","loc":"pp. 1-8 (Theorem 1, Proposition 2, Lemmas 3-6, Proposition 5, Theorem 7, Corollary 8)","quote":"To generalise Theorem 1 to other schemes, we take properties (a) and (b) as our guide","via":"b509","note":"Not complete according to B0: Corollary 11, which identifies the dualizing sheaf with the canonical sheaf, is stated without proof and without a named reference."},
      {"source":"stacks","url":"https://stacks.math.columbia.edu/tag/0FVU","title":"Section 48.27 (Tag 0FVU): Duality for proper schemes over fields","authors":"The Stacks project authors","lang":"en","accessed":"2026-11-25","proof":"ag:serre-duality/special-case-of-grothendieck-duality","extent":"complete","loc":"Lemma 48.27.1 (Tag 0FVV), part (7) for the smooth case, Lemmas 48.27.4 and 48.27.5 (Tag 0FVZ), Remark 48.27.6 (Tag 0FW0)","via":"agent","note":"The dualizing complex is the right adjoint of pushforward to Spec k (upper shriek) of the chapter Duality for Schemes; for smooth X it is the top exterior power of the differentials in degree -d; the duality for finite locally free E stands in Remark 48.27.6."},
    ],
    "t|ag:weil-conjectures": [
      {"source":"numdam-org","url":"https://numdam.org/item/PMIHES_1974__43__273_0","title":"La conjecture de Weil. I","authors":"Pierre Deligne","year":1974,"lang":"en","accessed":"2026-11-18","proof":"ag:weil-conjectures/grothendieck-s-cohomology","extent":"complete","loc":"Section 1 (pp. 273-277), Section 2 (pp. 280-283), Sections 3-7 (pp. 283-301)","quote":"Regardons Z(Xo, t) comme une s","via":"b509"},
    ],
    "t|ana:basel-problem": [
      {"source":"proofwiki","url":"https://proofwiki.org/wiki/Basel_Problem","title":"Basel Problem","authors":"ProofWiki contributors","year":2025,"lang":"en","accessed":"2026-11-19","proof":"ana:basel-problem/parseval","extent":"complete","loc":"section Proof 8","quote":"Definite Integral of Even Function","via":"b509"},
      {"source":"proofwiki","url":"https://proofwiki.org/wiki/Basel_Problem","title":"Basel Problem","authors":"ProofWiki contributors","year":2025,"lang":"en","accessed":"2026-11-19","proof":"ana:basel-problem/euler-sine-product","extent":"outline","loc":"section Proof 2","quote":"By Telescoping Series we find that the coefficient of","via":"b509","note":"Not complete according to B0: The coefficient of x³ in the infinite product is taken as the limit of the coefficients of the partial products without justifying the interchange of limit and coefficient extraction."},
      {"source":"proofwiki","url":"https://proofwiki.org/wiki/Basel_Problem","title":"Basel Problem","authors":"ProofWiki contributors","year":2025,"lang":"en","accessed":"2026-11-19","proof":"ana:basel-problem/beukers-double-integral","extent":"complete","loc":"section Proof 1","quote":"Exploiting the symmetry of the square and the function over","via":"b509"},
      {"source":"empslocal-ex-ac-uk","url":"https://empslocal.ex.ac.uk/people/staff/rjchapma/etc/zeta2.pdf","title":"Evaluating ζ(2)","authors":"Robin Chapman","year":2003,"lang":"en","accessed":"2026-11-19","proof":"ana:basel-problem/calabi-substitution","extent":"complete","loc":"Proof 2, p. 3","quote":"We start in a similar fashion to Proof 1","via":"b509"},
      {"source":"proofwiki","url":"https://proofwiki.org/wiki/Basel_Problem","title":"Basel Problem","authors":"ProofWiki contributors","year":2025,"lang":"en","accessed":"2026-11-19","proof":"ana:basel-problem/cotangent-sums","extent":"complete","loc":"section Proof 3","quote":"equating imaginary parts","via":"b509"},
      {"source":"math-uni-duesseldorf-de","url":"https://math.uni-duesseldorf.de/~bogopolski/pdfs2/Proseminar_Buch_der_Beweise_WS_19_20/Valerie%20Grzandziel_Der%20Kotangens%20und%20der%20Herglotz-Trick.pdf","title":"Kapitel 26 – Der Kotangens und der Herglotz-Trick","authors":"Valerie Alves da Veiga Grzandziel","year":2020,"lang":"de","accessed":"2026-11-19","proof":"ana:basel-problem/herglotz-cotangent","extent":"complete","loc":"§2 (Herglotz trick), pp. 4–9; §3, pp. 10–12","quote":"Als erstes werden wir jetzt für diese beiden Funktionen gemeinsame Eigenschaften","via":"b509"},
      {"source":"arxiv","url":"https://arxiv.org/abs/1208.5981","title":"Another proof of ζ(2) = π²/6 using double integrals","authors":"Daniele Ritelli","year":2012,"lang":"en","accessed":"2026-11-19","proof":"ana:basel-problem/double-integral-arctangent","extent":"complete","loc":"file p. 2","quote":"Our starting point, as with most of the papers on this subject","via":"b509"},
      {"source":"proofwiki","url":"https://proofwiki.org/wiki/Basel_Problem","title":"Basel Problem","authors":"ProofWiki contributors","year":2025,"lang":"en","accessed":"2026-11-19","proof":"ana:basel-problem/special-case-of-euler-zeta-even","extent":"complete","loc":"section Proof 6","quote":"Definition of Sequence of Bernoulli Numbers","via":"b509"},
    ],
    "t|ana:bolzano-weierstrass": [
      {"source":"proofwiki","url":"https://proofwiki.org/wiki/Bolzano-Weierstrass_Theorem/Proof_1","title":"Bolzano-Weierstrass Theorem/Proof 1","authors":"ProofWiki contributors","year":2020,"lang":"en","accessed":"2026-11-19","proof":"ana:bolzano-weierstrass/monotone-subsequence","extent":"complete","loc":"section Proof (whole page)","quote":"By the Peak Point Lemma","via":"b509","work":"PWBolzanoWeierstrass1"},
      {"source":"proofwiki","url":"https://proofwiki.org/wiki/Bolzano-Weierstrass_Theorem/Proof_2","title":"Bolzano-Weierstrass Theorem/Proof 2","authors":"ProofWiki contributors","year":2025,"lang":"en","accessed":"2026-11-19","proof":"ana:bolzano-weierstrass/bisection","extent":"complete","loc":"section Proof","quote":"We will construct a subsequence","via":"b509"},
    ],
    "t|ana:carleson-theorem": [
      {"source":"florisvandoorn-com","url":"https://florisvandoorn.com/carleson/blueprint.pdf","title":"A blueprint for the formalization of Carleson's theorem on convergence of Fourier series","authors":"Lars Becker, Floris van Doorn, Asgar Jamneshan, Rajula Srivastava, Christoph Thiele and the contributors of the Carleson project","year":2024,"lang":"en","accessed":"2026-11-24","proof":"ana:carleson-theorem/doubling-metric-lean-blueprint","extent":"complete","loc":"1 Introduction, Theorem 1.0.1 (sect0001.html#classical-carleson)","via":"b509","work":"Carleson-Blueprint2024"},
    ],
    "t|ana:cauchy-integral-theorem": [
      {"source":"people-math-sc-edu","url":"https://people.math.sc.edu/girardi/m7034/book/AshComplexVariablesWithHyperlinks.pdf","title":"Complex Variables","authors":"Robert B. Ash, W. P. Novinger","year":2004,"lang":"en","accessed":"2026-11-19","proof":"ana:cauchy-integral-theorem/primitive-on-a-convex-domain","extent":"complete","loc":"discussion before 2.1.8, p. 2-4 (file p. 18); proof of 2.1.8, pp. 2-5 to 2-6 (file pp. 19–20); proof of 2.1.9, p. 2-6 (file p. 20)","quote":"Let z0 be a star center for","via":"b509"},
      {"source":"proofwiki","url":"https://proofwiki.org/wiki/Cauchy-Goursat_Theorem","title":"Cauchy-Goursat Theorem","authors":"ProofWiki contributors","year":2025,"lang":"en","accessed":"2026-11-19","extent":"complete","loc":"section Proof 2","quote":"This proof assumes that the derivative","via":"b509","note":"proof section, not checked"},
      {"source":"sites-math-rutgers-edu","url":"https://sites.math.rutgers.edu/~sussmann/papers/notes-homology-503-05.pdf","title":"The homology version of the Cauchy integral theorem (Mathematics 503 classroom notes)","authors":"H. J. Sussmann","year":2005,"lang":"en","accessed":"2026-11-22","extent":"complete","loc":"'The main theorem' and its proof, pp. 10-12, with the theorems on chains of a grid, pp. 3-6, and Theorem H, p. 7","quote":"Suppose that C1 and C2 are strongly homologous in","via":"agent","note":"Homology version via rectangular grids and winding numbers; applies Cauchy's theorem for rectangles and the homotopy invariance of integrals as named results from the course."},
      {"source":"wikipedia","url":"https://en.wikipedia.org/wiki/Cauchy's_integral_theorem#Proof","title":"Cauchy's integral theorem","lang":"en","accessed":"2026-11-22","extent":"outline","loc":"section Proof","via":"index","note":"proof section, not checked"},
      {"source":"mathworld","url":"https://mathworld.wolfram.com/CauchyIntegralTheorem.html","title":"Cauchy Integral Theorem","lang":"en","accessed":"2026-11-22","extent":"statement","via":"index"},
      {"source":"planetmath","url":"https://planetmath.org/cauchyintegraltheorem","title":"Cauchy integral theorem","lang":"en","accessed":"2026-11-22","extent":"statement","via":"index"},
    ],
    "t|ana:cauchy-residue-theorem": [
      {"source":"dec41-user-srcf-net","url":"https://dec41.user.srcf.net/notes/IB_L/complex_analysis.pdf","title":"Part IB — Complex Analysis","authors":"Dexter Chua (notes of lectures by Ivan Smith)","year":2016,"lang":"en","accessed":"2026-11-19","proof":"ana:cauchy-residue-theorem/subtracting-the-principal","extent":"complete","loc":"proof in §3.3, pp. 53–54","quote":"valid in some neighbourhood of","via":"b509"},
    ],
    "t|ana:cauchy-schwarz-inequality": [
      {"source":"wikipedia","url":"https://en.wikipedia.org/wiki/Cauchy%E2%80%93Schwarz_inequality","title":"Cauchy–Schwarz inequality","authors":"Wikipedia contributors","year":2026,"lang":"en","accessed":"2026-11-19","proof":"ana:cauchy-schwarz-inequality/discriminant-of-a-quadratic","extent":"complete","loc":"section 'Proofs': proof of the trivial parts and subsection 'Proof by analyzing a quadratic'","quote":"Consider an arbitrary pair of vectors","via":"b509","work":"WPCauchySchwarz2026"},
    ],
    "t|ana:de-branges-theorem": [
      {"source":"arxiv","url":"https://arxiv.org/abs/2411.07761","title":"An introduction to univalent function theory and the Bieberbach conjecture","authors":"Jiakai Qu","year":2024,"lang":"en","accessed":"2026-11-25","extent":"complete","loc":"Chapter 4, Section 4.3 'Weinstein's Proof of the conjecture', pp. 53-71, with Loewner's theory in Chapter 3 and the Legendre addition theorem in Section 4.1","quote":"In this Chapter, we will proof Bieberbach's conjecture following Weinstein's","via":"agent","note":"Weinstein's proof: Loewner chains as in de Branges's proof, but the positivity comes from the addition theorem for Legendre polynomials instead of the Askey-Gasper inequality; therefore entered for the statement, not for our proof. The equality case is treated separately in the same section."},
    ],
    "t|ana:divergence-theorem": [
      {"source":"wikipedia","url":"https://en.wikipedia.org/wiki/Divergence_theorem","title":"Divergence theorem","authors":"Wikipedia contributors","year":2026,"lang":"en","accessed":"2026-11-19","proof":"ana:divergence-theorem/fubini-on-normal-domains","extent":"complete","loc":"subsection 'For bounded open subsets of Euclidean space', 'Proof of Theorem', steps 1–3","quote":"The first step is to reduce to the case where","via":"b509"},
      {"source":"pi-math-cornell-edu","url":"https://pi.math.cornell.edu/~sjamaar/manifolds/manifold.pdf","title":"Manifolds and Differential Forms","authors":"Reyer Sjamaar","year":2017,"lang":"en","accessed":"2026-11-19","proof":"ana:divergence-theorem/stokes","extent":"complete","loc":"§9.3, pp. 120–121 (file pp. 126–127)","quote":"the boundary of a compact domain M in Rn. Applying","via":"b509"},
    ],
    "t|ana:dominated-convergence": [
      {"source":"wikipedia","url":"https://en.wikipedia.org/wiki/Dominated_convergence_theorem","title":"Dominated convergence theorem","authors":"Wikipedia contributors","year":2026,"lang":"en","accessed":"2026-11-19","proof":"ana:dominated-convergence/fatou-s-lemma-for-g-fn","extent":"complete","loc":"section 'Proof'","quote":"Below, however, is a direct proof that uses","via":"b509"},
    ],
    "t|ana:fejer-theorem": [
      {"source":"pi-math-cornell-edu","url":"https://pi.math.cornell.edu/~hatcher/VBKT/VB.pdf","title":"Vector Bundles and K-Theory","authors":"Allen Hatcher","year":2017,"lang":"en","accessed":"2026-11-24","proof":"ana:fejer-theorem/the-fejer-kernel","extent":"complete","loc":"p. 45 (file p. 49), proof of Proposition 2.4, second paragraph","via":"b509","work":"Hatcher2017VBKT"},
    ],
    "t|ana:fubini-tonelli": [
      {"source":"terrytao-wordpress-com","url":"https://terrytao.wordpress.com/wp-content/uploads/2012/12/gsm-126-tao5-measure-book.pdf","title":"An Introduction to Measure Theory","authors":"Terence Tao","year":2011,"lang":"en","accessed":"2026-11-19","proof":"ana:fubini-tonelli/monotone-class-argument","extent":"complete","loc":"pp. 197–199, 200–201, 202–203, 205 (file pp. 213–215, 216–217, 218–219, 221)","quote":"Inspired by the fact that Lebesgue","via":"b509","work":"Tao2011"},
    ],
    "t|ana:fundamental-theorem-of-algebra": [
      {"source":"proofwiki","url":"https://proofwiki.org/wiki/Fundamental_Theorem_of_Algebra","title":"Fundamental Theorem of Algebra","authors":"ProofWiki contributors","year":2026,"lang":"en","accessed":"2026-11-19","proof":"ana:fundamental-theorem-of-algebra/liouville-s-theorem-for-1-p","extent":"complete","loc":"section 'Proof using Liouville's Theorem'","quote":"is continuous on that closed disk, and thus it is bounded there as well","via":"b509"},
      {"source":"linear-axler-net","url":"https://linear.axler.net/LADR4e.pdf","title":"Linear Algebra Done Right","authors":"Sheldon Axler","year":2024,"lang":"en","accessed":"2026-11-19","proof":"ana:fundamental-theorem-of-algebra/minimum-of-p-argand","extent":"complete","loc":"proof of 4.12, p. 125 (file p. 139)","quote":"Thus every complex number has a","via":"b509"},
      {"source":"jmilne-org","url":"https://jmilne.org/math/CourseNotes/FT.pdf","title":"Fields and Galois Theory","authors":"J. S. Milne","year":2022,"lang":"en","accessed":"2026-11-19","proof":"ana:fundamental-theorem-of-algebra/galois-theory-and-odd-degree","extent":"complete","loc":"proof of Theorem 5.6, pp. 63–64","quote":"positive real numbers have square roots","via":"b509","work":"Milne2022FT"},
    ],
    "t|ana:fundamental-theorem-of-calculus": [
      {"source":"jirka-org","url":"https://jirka.org/ra/realanal.pdf","title":"Basic Analysis I: Introduction to Real Analysis, Volume I","authors":"Jiří Lebl","year":2026,"lang":"en","accessed":"2026-11-19","proof":"ana:fundamental-theorem-of-calculus/uniform-continuity","extent":"complete","loc":"proof of Lemma 5.2.7, p. 195; proof of Theorem 5.3.1, pp. 200–201; proof of Theorem 5.3.3, p. 202","quote":"it is bounded and uniformly continuous","via":"b509"},
    ],
    "t|ana:intermediate-value-theorem": [
      {"source":"math-ucdavis-edu","url":"https://math.ucdavis.edu/~hunter/intro_analysis_pdf/intro_analysis.pdf","title":"An Introduction to Real Analysis","authors":"John K. Hunter","year":2014,"lang":"en","accessed":"2026-11-19","proof":"ana:intermediate-value-theorem/supremum-of-the-points","extent":"complete","loc":"proof of Theorem 7.44, p. 136 (file p. 142); proof of Theorem 7.48, p. 137 (file p. 143)","quote":"which exists by the completeness of R. We claim that","via":"b509","work":"Hunter2014"},
      {"source":"jirka-org","url":"https://jirka.org/ra/realanal.pdf","title":"Basic Analysis I: Introduction to Real Analysis, Volume I","authors":"Jiří Lebl","year":2026,"lang":"en","accessed":"2026-11-19","proof":"ana:intermediate-value-theorem/bisection","extent":"complete","loc":"proof of Lemma 3.3.7, pp. 132–133; proof of Theorem 3.3.8, p. 133","quote":"We define two sequences","via":"b509"},
    ],
    "t|ana:mean-value-theorem": [
      {"source":"proofwiki","url":"https://proofwiki.org/wiki/Mean_Value_Theorem","title":"Mean Value Theorem","authors":"ProofWiki contributors","year":2024,"lang":"en","accessed":"2026-11-19","proof":"ana:mean-value-theorem/rolle-s-theorem-for-f-minus","extent":"complete","loc":"section Proof 1","quote":"we may construct the real function defined on","via":"b509"},
    ],
    "t|ana:riemann-mapping-theorem": [
      {"source":"terrytao-wordpress-com","url":"https://terrytao.wordpress.com/2016/10/18/246a-notes-5-conformal-mapping","title":"246A, Notes 5: conformal mapping","authors":"Terence Tao","year":2016,"lang":"en","accessed":"2026-11-19","proof":"ana:riemann-mapping-theorem/extremal-problem-fejer-riesz","extent":"complete","loc":"Lemma 39 to the proof of Proposition 41","quote":"with its image under one of the elements of","via":"b509"},
    ],
    "t|ana:taylor-theorem": [
      {"source":"proofwiki","url":"https://proofwiki.org/wiki/Taylor's_Theorem/One_Variable","title":"Taylor's Theorem/One Variable","authors":"ProofWiki contributors","year":2024,"lang":"en","accessed":"2026-11-19","proof":"ana:taylor-theorem/rolle-s-theorem","extent":"complete","loc":"section 'Proof using Rolle's Theorem directly'","quote":"can be constructed applying Rolle's theorem directly","via":"b509"},
    ],
    "t|ana:uniformization-theorem": [
      {"source":"sites-math-washington-edu","url":"https://sites.math.washington.edu/~marshall/preprints/uniformizationII.pdf","title":"The Uniformization Theorem","authors":"Donald E. Marshall","year":2011,"lang":"en","accessed":"2026-11-19","proof":"ana:uniformization-theorem/green-s-functions-by-perron","extent":"complete","loc":"pp. 3–14 (Lemmas 1–3, Theorem 4, proof of Case 2, Lemma 5, Corollary 6)","quote":"First we will prove some facts about Green","via":"b509"},
    ],
    "t|ant:adele-self-duality": [
      {"source":"math-mit-edu","url":"https://math.mit.edu/research/undergraduate/urop-plus/documents/2018/Zeff.pdf","title":"Tate's thesis and arithmetic zeta functions (UROP+ Final Paper, mentor Chun Hong Lo)","authors":"Avi Zeff","year":2018,"lang":"en","accessed":"2026-11-24","proof":"ant:adele-self-duality/product-of-local-characters","extent":"complete","loc":"p. 12","via":"b509","work":"Zeff2018"},
    ],
    "t|ant:adelic-riemann-roch": [
      {"source":"math-mit-edu","url":"https://math.mit.edu/research/undergraduate/urop-plus/documents/2018/Zeff.pdf","title":"Tate's thesis and arithmetic zeta functions (UROP+ Final Paper, mentor Chun Hong Lo)","authors":"Avi Zeff","year":2018,"lang":"en","accessed":"2026-11-24","proof":"ant:adelic-riemann-roch/poisson-summation-for-k-in-the-adeles","extent":"complete","loc":"p. 17","via":"b509","work":"Zeff2018"},
    ],
    "t|ant:artin-reciprocity": [
      {"source":"jmilne-org","url":"https://jmilne.org/math/CourseNotes/CFT.pdf","title":"Class Field Theory","authors":"J. S. Milne","year":2020,"lang":"en","accessed":"2026-11-19","proof":"ant:artin-reciprocity/product-of-the-local-norm","extent":"complete","loc":"Chapter VII, §8, pp. 221–223 (file pp. 230–232)","quote":"Before proving this theorem, we explain why","via":"b509","work":"Milne2020CFT"},
    ],
    "t|ant:chebotarev-density": [
      {"source":"jmilne-org","url":"https://jmilne.org/math/CourseNotes/CFT.pdf","title":"Class Field Theory","authors":"J. S. Milne","year":2020,"lang":"en","accessed":"2026-11-19","proof":"ant:chebotarev-density/deuring-s-reduction-to-cyclic","extent":"complete","loc":"proof of Theorem 7.4, pp. 259–260 (file pp. 268–269)","quote":"is the conjugacy class of a single element","via":"b509","work":"Milne2020CFT"},
      {"source":"math-leidenuniv-nl","url":"https://math.leidenuniv.nl/~hwl/papers/cheb.pdf","title":"Chebotarëv and his density theorem","authors":"P. Stevenhagen, H. W. Lenstra Jr.","year":1996,"lang":"en","accessed":"2026-11-19","proof":"ant:chebotarev-density/chebotarev-s-crossing","extent":"outline","loc":"Appendix, p. 18","quote":"The proof begins with a reduction to the abelian case","via":"b509","note":"Not complete according to B0: The appendix is a paraphrase: the reduction to the abelian case and the cyclotomic case are referred to Lang, Algebraic Number Theory, VIII.4, and finished 'with a traditional argument'."},
    ],
    "t|ant:dedekind-zeta-abelian-factorization": [
      {"source":"ocw-mit-edu","url":"https://ocw.mit.edu/courses/18-785-number-theory-i-fall-2021/mit18_785f21_full_lec.pdf","title":"18.785 Number Theory I, Lecture Notes (Fall 2021), Lectures 18 and 19","authors":"Andrew V. Sutherland","year":2021,"lang":"en","accessed":"2026-11-24","proof":"ant:dedekind-zeta-abelian-factorization/euler-factors","extent":"complete","loc":"Lecture #19, p. 11 (file p. 200)","via":"b509","work":"Sutherland2021"},
    ],
    "t|ant:dedekind-zeta-continuation": [
      {"source":"math-mit-edu","url":"https://math.mit.edu/research/undergraduate/urop-plus/documents/2018/Zeff.pdf","title":"Tate's thesis and arithmetic zeta functions (UROP+ Final Paper, mentor Chun Hong Lo)","authors":"Avi Zeff","year":2018,"lang":"en","accessed":"2026-11-24","proof":"ant:dedekind-zeta-continuation/tate-s-thesis","extent":"complete","loc":"p. 19","via":"b509","work":"Zeff2018"},
    ],
    "t|ant:dirichlet-unit-theorem": [
      {"source":"jmilne-org","url":"https://jmilne.org/math/CourseNotes/ANT.pdf","title":"Algebraic Number Theory","authors":"J. S. Milne","year":2020,"lang":"en","accessed":"2026-11-19","proof":"ant:dirichlet-unit-theorem/logarithmic-embedding","extent":"complete","loc":"Lemma 5.2 to Theorem 5.9, pp. 86–89 (file pp. 88–91)","quote":"We now prove the unit theorem","via":"b509","work":"Milne2020ANT"},
      {"source":"math-mit-edu","url":"https://math.mit.edu/classes/18.785/2018fa/LectureNotes15.pdf","title":"18.785 Number theory I, Lecture #15: Dirichlet's unit theorem","authors":"Andrew V. Sutherland","year":2018,"lang":"en","accessed":"2026-11-22","proof":"ant:dirichlet-unit-theorem/logarithmic-embedding","extent":"complete","loc":"Section 15.2, Proposition 15.11 and Theorem 15.12, pp. 6–7 (with Lemma 15.7 and Proposition 15.9, pp. 3–4)","quote":"(1) We first show exactness. Let Z be the kernel","via":"agent","note":"Lecture notes of a one-semester MIT course; Log map onto the trace-zero hyperplane, kernel finite via the finite set L(c), spanning via Minkowski's lattice point theorem (Proposition 15.9) and finitely many principal ideals of bounded norm; every step carried out or citing a numbered result."},
      {"source":"kconrad-math-uconn-edu","url":"https://kconrad.math.uconn.edu/blurbs/gradnumthy/unittheorem.pdf","title":"Dirichlet's unit theorem","authors":"Keith Conrad","lang":"en","accessed":"2026-11-22","proof":"ant:dirichlet-unit-theorem/logarithmic-embedding","extent":"complete","loc":"Section 3, Lemmas 3.2–3.3, Theorem 3.4 and the proof that follows, pp. 3–7","quote":"Our proof of the unit theorem is based on","via":"agent","note":"Expository note on the author's page, undated; Minkowski's convex body theorem gives compactness of G/U, from which the logarithmic image is a full lattice in the trace-zero hyperplane; kernel finite by compactness and discreteness; treats orders in general and includes the case of O_K; all steps carried out."},
      {"source":"wstein-org","url":"https://wstein.org/edu/2010/581b/stein-algebraic_number_theory.pdf","title":"Algebraic Number Theory, a Computational Approach","authors":"William Stein","year":2010,"lang":"en","accessed":"2026-11-22","proof":"ant:dirichlet-unit-theorem/logarithmic-embedding","extent":"complete","loc":"Chapter 8, Section 8.1, Theorem 8.1.2 with Lemmas 8.1.5–8.1.9 and the proof of Theorem 8.1.2, pp. 85–90","quote":"By Lemma 8.1.8, the image","via":"agent","note":"Free textbook (CC BY-SA 3.0) in the version of 8 November 2010 on the author's course page; log embedding, finite kernel via the lattice O_K, discreteness, and spanning of the hyperplane via Blichfeldt's (Minkowski's) lemma, Lemma 7.1.5, with finitely many principal ideals of bounded norm; complete."},
      {"source":"wikipedia","url":"https://en.wikipedia.org/wiki/Dirichlet's_unit_theorem","title":"Dirichlet's unit theorem","lang":"en","accessed":"2026-11-22","extent":"statement","via":"index"},
    ],
    "t|ant:gaussian-integers-euclidean": [
      {"source":"kconrad-math-uconn-edu","url":"https://kconrad.math.uconn.edu/blurbs/ugradnumthy/Zinotes.pdf","title":"The Gaussian integers","authors":"Keith Conrad","lang":"en","accessed":"2026-11-23","proof":"ant:gaussian-integers-euclidean/rounding-the-quotient","extent":"complete","loc":"p. 13","via":"b509","work":"ConradGaussianIntegers"},
    ],
    "t|ant:greenberg-wiles-formula": [
      {"source":"math-mcgill-ca","url":"https://math.mcgill.ca/darmon/pub/Articles/Expository/05.DDT/paper.pdf","title":"Fermat's Last Theorem","authors":"Henri Darmon, Fred Diamond, Richard Taylor","year":1995,"lang":"en","accessed":"2026-11-25","proof":"ant:greenberg-wiles-formula/poitou-tate-and-local-euler","extent":"complete","loc":"p. 61","via":"b509","work":"DDT"},
    ],
    "t|ant:kronecker-weber": [
      {"source":"jmilne-org","url":"https://jmilne.org/math/CourseNotes/CFT.pdf","title":"Class Field Theory","authors":"J. S. Milne","year":2020,"lang":"en","accessed":"2026-11-19","proof":"ant:kronecker-weber/ray-class-fields-of","extent":"complete","loc":"Example 3.10 with footnote 4, p. 159 (file p. 168)","quote":"Thus the Reciprocity Law implies the Kronecker","via":"b509","work":"Milne2020CFT"},
      {"source":"akash-ganguly-github-io","url":"https://akash-ganguly.github.io/notes/kw.pdf","title":"The Kronecker-Weber Theorem","authors":"Akash Ganguly","year":2024,"lang":"en","accessed":"2026-11-19","proof":"ant:kronecker-weber/hilbert-s-proof","extent":"complete","loc":"§3, pp. 3–12","quote":"We prove the Kronecker-Weber Theorem in a few steps","via":"b509"},
    ],
    "t|ant:ring-of-integers-dedekind": [
      {"source":"jmilne-org","url":"https://jmilne.org/math/CourseNotes/ANT.pdf","title":"Algebraic Number Theory","authors":"J. S. Milne","year":2020,"lang":"en","accessed":"2026-11-19","proof":"ant:ring-of-integers-dedekind/three-properties-of-k","extent":"complete","loc":"proof of Theorem 3.29 and Lemma 3.30, p. 57 (file p. 59)","quote":"We have to check the three conditions in the","via":"b509","work":"Milne2020ANT"},
      {"source":"wstein-org","url":"https://wstein.org/books/ant/ant.pdf","title":"Algebraic Number Theory, a Computational Approach","authors":"William Stein","year":2012,"lang":"en","accessed":"2026-11-19","proof":"ant:ring-of-integers-dedekind/finite-residue-rings","extent":"complete","loc":"proof of Proposition 3.1.5, p. 43","quote":"Suppose that p is a nonzero prime ideal of OK. Let","via":"b509"},
    ],
    "t|ant:tate-local-functional-equation": [
      {"source":"math-mit-edu","url":"https://math.mit.edu/research/undergraduate/urop-plus/documents/2018/Zeff.pdf","title":"Tate's thesis and arithmetic zeta functions (UROP+ Final Paper, mentor Chun Hong Lo)","authors":"Avi Zeff","year":2018,"lang":"en","accessed":"2026-11-24","proof":"ant:tate-local-functional-equation/fubini-and-fourier-inversion","extent":"complete","loc":"p. 8","via":"b509","work":"Zeff2018"},
    ],
    "t|apt:banach-tarski-paradox": [
      {"source":"joelshapiro-org","url":"https://joelshapiro.org/Pubvit/Downloads/Banach_Tarski/banach_tarski.pdf","title":"Paradoxical Decompositions: Galileo to Banach & Tarski","authors":"Joel H. Shapiro","year":2015,"lang":"en","accessed":"2026-11-18","proof":"apt:banach-tarski-paradox/from-the-hausdorff-paradox","extent":"complete","loc":"Sections 3–8, pp. 4–16: Theorem 3.4, Theorems 4.1 and 4.2 (Hausdorff paradox), Section 5, Theorem 6.2, Corollary 6.3, Theorem 6.4, Section 7 and Section 8","quote":"We know from our strong version of the Hausdorff Paradox","via":"b509"},
    ],
    "t|apt:bernstein-moments": [
      {"source":"proofwiki","url":"https://proofwiki.org/wiki/Weierstrass_Approximation_Theorem","title":"Weierstrass Approximation Theorem","authors":"ProofWiki contributors","year":2026,"lang":"en","accessed":"2026-11-23","proof":"apt:bernstein-moments/differentiating-the-binomial","extent":"complete","loc":"section Proof 1, subsection Lemma 2","via":"b509","work":"PWWeierstrassApproximation"},
    ],
    "t|apt:discrete-fourier-analysis": [
      {"source":"ocw-mit-edu","url":"https://ocw.mit.edu/courses/18-785-number-theory-i-fall-2021/mit18_785f21_full_lec.pdf","title":"18.785 Number Theory I, Lecture Notes (Fall 2021), Lectures 18 and 19","authors":"Andrew V. Sutherland","year":2021,"lang":"en","accessed":"2026-11-24","proof":"apt:discrete-fourier-analysis/orthogonality-of-characters","extent":"complete","loc":"Lecture #18, p. 12 (file p. 188)","via":"b509","work":"Sutherland2021"},
    ],
    "t|apt:poisson-summation-lca": [
      {"source":"math-mit-edu","url":"https://math.mit.edu/research/undergraduate/urop-plus/documents/2018/Zeff.pdf","title":"Tate's thesis and arithmetic zeta functions (UROP+ Final Paper, mentor Chun Hong Lo)","authors":"Avi Zeff","year":2018,"lang":"en","accessed":"2026-11-24","proof":"apt:poisson-summation-lca/fourier-inversion","extent":"complete","loc":"p. 16","via":"b509","work":"Zeff2018"},
    ],
    "t|apt:weierstrass-approximation-theorem": [
      {"source":"proofwiki","url":"https://proofwiki.org/wiki/Weierstrass_Approximation_Theorem","title":"Weierstrass Approximation Theorem","authors":"ProofWiki contributors","year":2026,"lang":"en","accessed":"2026-11-18","proof":"apt:weierstrass-approximation-theorem/bernstein-polynomials","extent":"complete","loc":"section Proof 1 (with Lemmas 1 and 2), and section Proof 2","quote":"From now on we will work with","via":"b509","work":"PWWeierstrassApproximation"},
      {"source":"people-math-wisc-edu","url":"https://people.math.wisc.edu/~aseeger/522/appr13.pdf","title":"Some approximation theorems in Math 522","authors":"Andreas Seeger","year":2013,"lang":"en","accessed":"2026-11-18","proof":"apt:weierstrass-approximation-theorem/convolution-with-polynomial","extent":"complete","loc":"Part II, pp. 3–5: Landau polynomials, Theorem and proof, paragraph 'Arbitrary compact intervals'","quote":"We first need some information about the size of the polynomials","via":"b509"},
      {"source":"eclass-b-uoa-gr","url":"https://eclass-b.uoa.gr/modules/document/file.php/MATH121/04-%CE%95%CF%81%CE%B3%CE%B1%CF%83%CE%AF%CE%B5%CF%82/04-1.%20%CE%A4%CE%B1%20%CE%B8%CE%AD%CE%BC%CE%B1%CF%84%CE%B1/chebyshev.pdf","title":"Lectures on Approximation by Polynomials","authors":"J. C. Burkill","year":1959,"lang":"en","accessed":"2026-11-19","proof":"apt:weierstrass-approximation-theorem/approximation-of-x","extent":"complete","loc":"Chapter 1, § 1, pp. 2–4 (file pp. 6–8): Lemma, Corollary and 'Proof of theorem 1'","quote":"We can prove that this series, which certainly converges for","via":"b509"},
    ],
    "t|ar:bounded-prime-gaps": [
      {"source":"arxiv","url":"https://arxiv.org/abs/1407.4897","title":"Variants of the Selberg sieve, and bounded intervals containing many primes","authors":"D. H. J. Polymath","year":2014,"lang":"en","accessed":"2026-11-19","proof":"ar:bounded-prime-gaps/maynard-tao-multidimensional","extent":"complete","loc":"§3, p. 8–9 (deduction of Theorem 1.4 (i) from Theorem 3.2 (i) and Theorem 3.3 (i)); Theorem 3.2 (i) from Theorems 2.3, 3.12, 3.13 (Table 1, p. 9) with proofs in the later sections; Theorem 3.3 in §10","quote":"In this section we describe the key subtheorems used in the proof of Theorem 1.4","via":"b509"},
      {"source":"annals-math-princeton-edu","url":"https://annals.math.princeton.edu/wp-content/uploads/annals-v179-n3-p07-p.pdf","title":"Bounded gaps between primes","authors":"Yitang Zhang","year":2014,"lang":"en","accessed":"2026-11-19","proof":"ar:bounded-prime-gaps/zhang-s-proof","extent":"complete","loc":"§§2–14, p. 1123–1174 (file p. 3–54)","quote":"In the proof of Theorem 1, the main terms are not difficult to handle","via":"b509"},
    ],
    "t|ar:dirichlet-nonvanishing": [
      {"source":"ocw-mit-edu","url":"https://ocw.mit.edu/courses/18-785-number-theory-i-fall-2021/mit18_785f21_full_lec.pdf","title":"18.785 Number Theory I, Lecture Notes (Fall 2021), Lectures 18 and 19","authors":"Andrew V. Sutherland","year":2021,"lang":"en","accessed":"2026-11-24","proof":"ar:dirichlet-nonvanishing/cyclotomic-zeta-function","extent":"complete","loc":"Lecture #19, p. 12 (file p. 201)","via":"b509","work":"Sutherland2021"},
    ],
    "t|ar:dirichlet-primes-in-progressions": [
      {"source":"ocw-mit-edu","url":"https://ocw.mit.edu/courses/18-785-number-theory-i-fall-2021/mit18_785f21_full_lec.pdf","title":"18.785 Number Theory I, Lecture Notes (Fall 2021), Lectures 18 and 19","authors":"Andrew V. Sutherland","year":2021,"lang":"en","accessed":"2026-11-19","proof":"ar:dirichlet-primes-in-progressions/dirichlet-l-functions","extent":"complete","loc":"Lecture #18, §18.4, p. 7–8 (file p. 183–184); non-vanishing L(1, χ) ≠ 0 in Lecture #19, Theorem 19.16, p. 12 (file p. 201)","quote":"We now return to our goal of proving Dirichlet's theorem on primes in arithmetic","via":"b509","work":"Sutherland2021"},
      {"source":"williamchen-mathematics-info","url":"https://williamchen-mathematics.info/lndpnfolder/dpn04.pdf","title":"Distribution of Prime Numbers, Chapter 4: Primes in Arithmetic Progressions","authors":"William W. L. Chen","year":2013,"lang":"en","accessed":"2026-11-19","proof":"ar:dirichlet-primes-in-progressions/logarithmic-derivatives","extent":"complete","loc":"Chapter 4, §4.6, p. 31–33 (Theorem 4.13, the reduction to (4.12), Theorems 4.14 and 4.15 with proofs)","quote":"We now attempt to prove Theorem 4.1.","via":"b509"},
    ],
    "t|ar:euler-product-zeta": [
      {"source":"wikipedia","url":"https://en.wikipedia.org/wiki/Proof_of_the_Euler_product_formula_for_the_Riemann_zeta_function","title":"Proof of the Euler product formula for the Riemann zeta function","authors":"Wikipedia contributors","year":2025,"lang":"en","accessed":"2026-11-19","proof":"ar:euler-product-zeta/expansion-into-geometric","extent":"complete","loc":"section 'Another proof' (whole section)","quote":"Hence we may take a finite number of factors, multiply them together, and rearrange terms.","via":"b509","work":"WPEulerProductProof"},
      {"source":"wikipedia","url":"https://en.wikipedia.org/wiki/Proof_of_the_Euler_product_formula_for_the_Riemann_zeta_function","title":"Proof of the Euler product formula for the Riemann zeta function","authors":"Wikipedia contributors","year":2025,"lang":"en","accessed":"2026-11-19","proof":"ar:euler-product-zeta/euler-s-sieve","extent":"complete","loc":"section 'Proof of the Euler product formula' (whole section)","quote":"The method of Eratosthenes used to sieve out prime numbers is employed in this proof.","via":"b509","work":"WPEulerProductProof"},
    ],
    "t|ar:faltings-theorem": [
      {"source":"jmilne-org","url":"https://jmilne.org/math/CourseNotes/AV.pdf","title":"Abelian Varieties (v2.00), Chapter IV: Finiteness Theorems","authors":"J. S. Milne","year":2008,"lang":"en","accessed":"2026-11-19","proof":"ar:faltings-theorem/parshin-s-construction","extent":"outline","loc":"Chapter IV, §1 (outline and reduction, p. 129–135), §§2–5 (p. 135–149; Parshin's construction in §5, p. 145–149), §§6–7 (Faltings and modular heights, p. 149–)","quote":"The proof that Shafarevich's conjecture implies Mordell's conjecture is based on the","via":"b509","note":"Not complete according to B0: The notes say of the central finiteness statement 'Here I briefly sketch the proof of Finiteness I', and several steps in §§6–7 are marked as sketches."},
      {"source":"numdam-org","url":"https://numdam.org/item/ASNSP_1990_4_17_4_615_0.pdf","title":"The Mordell conjecture revisited","authors":"Enrico Bombieri","year":1990,"lang":"en","accessed":"2026-11-19","proof":"ar:faltings-theorem/diophantine-approximation","extent":"complete","loc":"§§2–10, p. 616–639 (file p. 2–25)","quote":"The proof of Mordell's conjecture is now easy","via":"b509"},
      {"source":"arxiv","url":"https://arxiv.org/abs/1807.02721","title":"Diophantine problems and p-adic period mappings","authors":"Brian Lawrence, Akshay Venkatesh","year":2020,"lang":"en","accessed":"2026-11-19","proof":"ar:faltings-theorem/p-adic-period-maps-lawrence","extent":"complete","loc":"§§5–8, p. 25–51 (outline in §5, rational points on the base of an abelian-by-finite family in §6, the Kodaira–Parshin family in §7, its monodromy in §8)","quote":"The proof of the Mordell conjecture is substantially harder than the S-unit equation.","via":"b509"},
    ],
    "t|ar:flat-deformations": [
      {"source":"math-mcgill-ca","url":"https://math.mcgill.ca/darmon/pub/Articles/Expository/05.DDT/paper.pdf","title":"Fermat's Last Theorem","authors":"Henri Darmon, Fred Diamond, Richard Taylor","year":1995,"lang":"en","accessed":"2026-11-25","proof":"ar:flat-deformations/raynaud-s-theorem-on-finite","extent":"complete","loc":"pp. 77-78","via":"b509","work":"DDT"},
    ],
    "t|ar:galois-representations-modular-forms": [
      {"source":"math-mcgill-ca","url":"https://math.mcgill.ca/darmon/pub/Articles/Expository/05.DDT/paper.pdf","title":"Fermat's Last Theorem","authors":"Henri Darmon, Fred Diamond, Richard Taylor","year":1995,"lang":"en","accessed":"2026-11-25","proof":"ar:galois-representations-modular-forms/jacobians-of-modular-curves-k","extent":"complete","loc":"pp. 85-86","via":"b509","work":"DDT"},
    ],
    "t|ar:green-tao-theorem": [
      {"source":"arxiv","url":"https://arxiv.org/abs/math/0404188","title":"The primes contain arbitrarily long arithmetic progressions","authors":"Ben Green, Terence Tao","year":2008,"lang":"en","accessed":"2026-11-19","proof":"ar:green-tao-theorem/relative-szemeredi","extent":"complete","loc":"§§3–10, p. 9–48; proof of Theorem 1.1 assuming Proposition 9.1 on p. 36","quote":"We now begin the proof of Theorem 3.5.","via":"b509"},
    ],
    "t|ar:mazur-multiplicity-one": [
      {"source":"math-mcgill-ca","url":"https://math.mcgill.ca/darmon/pub/Articles/Expository/05.DDT/paper.pdf","title":"Fermat's Last Theorem","authors":"Henri Darmon, Fred Diamond, Richard Taylor","year":1995,"lang":"en","accessed":"2026-11-25","proof":"ar:mazur-multiplicity-one/dieudonne-modules-and-q-expansion","extent":"complete","loc":"p. 134","via":"b509","work":"DDT"},
    ],
    "t|ar:mod3-modularity": [
      {"source":"math-mcgill-ca","url":"https://math.mcgill.ca/darmon/pub/Articles/Expository/05.DDT/paper.pdf","title":"Fermat's Last Theorem","authors":"Henri Darmon, Fred Diamond, Richard Taylor","year":1995,"lang":"en","accessed":"2026-11-25","proof":"ar:mod3-modularity/langlands-tunnell-and-a-weight","extent":"complete","loc":"p. 90","via":"b509","work":"DDT"},
    ],
    "t|ar:modularity-lifting": [
      {"source":"math-mcgill-ca","url":"https://math.mcgill.ca/darmon/pub/Articles/Expository/05.DDT/paper.pdf","title":"Fermat's Last Theorem","authors":"Henri Darmon, Fred Diamond, Richard Taylor","year":1995,"lang":"en","accessed":"2026-11-25","proof":"ar:modularity-lifting/taylor-wiles-patching","extent":"complete","loc":"p. 102","via":"b509","work":"DDT"},
    ],
    "t|ar:modularity-theorem": [
      {"source":"math-stanford-edu","url":"https://math.stanford.edu/~conrad/papers/tswfinal.pdf","title":"On the modularity of elliptic curves over Q: wild 3-adic exercises","authors":"Christophe Breuil, Brian Conrad, Fred Diamond, Richard Taylor","year":2001,"lang":"en","accessed":"2026-11-19","proof":"ar:modularity-theorem/langlands-tunnell-modularity","extent":"outline","loc":"Introduction, p. 3–5 (outline and the three cases); §2.2, p. 17–19 (proofs of Theorems 2.2.1 and 2.2.2), resting on §§1–2.1 and the local computations of the later sections","quote":"Conditional on the results stated in","via":"b509","note":"Not complete according to B0: Theorem 2.2.2 is obtained by combining Theorem 2.2.1 with Theorem 7.2.4 of [CDT], and the case of ordinary or tamely ramified reduction uses Theorem 7.2.1 and Proposition B.4.2 of [CDT]; these are cited by number and carry essential steps of the 3–5 switch and modularity lifting."},
    ],
    "t|ar:mordell-lang": [
      {"source":"websites-math-leidenuniv-nl","url":"https://websites.math.leidenuniv.nl/edixhoven/publications/1993/Edixhoven-Evertse_Soesterberg_1992.pdf","title":"Diophantine Approximation and Abelian Varieties (Lecture Notes in Mathematics 1566)","authors":"Bas Edixhoven, Jan-Hendrik Evertse (eds.)","year":1993,"lang":"en","accessed":"2026-11-25","proof":"ar:mordell-lang/vojta-method","extent":"complete","loc":"Chapters VII-XI (Faltings's Theorem I: ample line bundles, product theorem, geometric part, Siegel's lemma, arithmetic part with the proof of the main theorem in XI.5, pp. 77-110) and Chapter XIII, Theorem 3.2 (general case, pp. 117-121)","quote":"Let A be an abelian variety defined over a number field","via":"agent","note":"Book of the Soesterberg instructional conference 1992 on the editor's own page. The general case uses Faltings's Theorem 4.1 of his 1994 paper, cited with exact reference, and is deduced by induction on the dimension in XIII, Theorem 3.2."},
    ],
    "t|ar:mordell-weil": [
      {"source":"jmilne-org","url":"https://jmilne.org/math/Books/ectext6.pdf","title":"Elliptic Curves","authors":"J. S. Milne","year":2006,"lang":"en","accessed":"2026-11-19","proof":"ar:mordell-weil/descent-with-heights","extent":"complete","loc":"Chapter IV, §§1–4, p. 101–126 (file p. 109–134); descent step in the proof of Proposition 4.13, p. 125–126","quote":"Suppose that there exists a Q","via":"b509"},
    ],
    "t|ar:no-landau-siegel-zeros": [
      {"source":"github-com","url":"https://github.com/openai/math/blob/main/preprints/Uniform-exclusion-of-Landau-Siegel-zeros-October-1-2026/paper.pdf","title":"Uniform exclusion of Landau–Siegel zeros","authors":"OpenAI","year":2026,"lang":"en","accessed":"2026-11-19","proof":"ar:no-landau-siegel-zeros/ai-interpolation-determinants","extent":"complete","loc":"§§2–6, p. 2–8","quote":"We first record the prime-sum estimate that will be compared with the determinant bound.","via":"b509"},
    ],
    "t|ar:numerical-criterion": [
      {"source":"math-mcgill-ca","url":"https://math.mcgill.ca/darmon/pub/Articles/Expository/05.DDT/paper.pdf","title":"Fermat's Last Theorem","authors":"Henri Darmon, Fred Diamond, Richard Taylor","year":1995,"lang":"en","accessed":"2026-11-25","proof":"ar:numerical-criterion/complete-intersections-and-the","extent":"complete","loc":"p. 153","via":"b509","work":"DDT"},
    ],
    "t|ar:perron-formula": [
      {"source":"math-chalmers-se","url":"https://math.chalmers.se/~brjulia/ANT/notes.pdf","title":"Analytic Number Theory (lecture notes)","authors":"Julia Brandes","year":2016,"lang":"en","accessed":"2026-11-24","proof":"ar:perron-formula/standard","extent":"complete","loc":"p. 7","via":"b509","work":"Brandes2016"},
    ],
    "t|ar:prime-number-theorem": [
      {"source":"pub-math-leidenuniv-nl","url":"https://pub.math.leidenuniv.nl/~evertsejh/ant20-6.pdf","title":"Analytic Number Theory, Chapter 5 (Tauberian theorems) and Chapter 6 (The Prime number theorem for arithmetic progressions)","authors":"Jan-Hendrik Evertse","year":2020,"lang":"en","accessed":"2026-11-19","proof":"ar:prime-number-theorem/wiener-ikehara-tauberian","extent":"complete","loc":"Chapter 6, §6.1, p. 165–168 (Lemmas 6.1.2, 6.1.3 and 'Proof of Theorem 6.1.1'); Tauberian theorem Chapter 5, §5.2–5.3, p. 153–162","quote":"As a consequence of Lemma 6.1.3","via":"b509"},
      {"source":"math-chalmers-se","url":"https://math.chalmers.se/~brjulia/ANT/notes.pdf","title":"Analytic Number Theory (lecture notes)","authors":"Julia Brandes","year":2016,"lang":"en","accessed":"2026-11-19","proof":"ar:prime-number-theorem/contour-integration-hadamard","extent":"complete","loc":"Part I, §I.3 (p. 10–12, from the truncated Perron formula for −ζ′/ζ) to §I.5 (p. 14–16)","quote":"Thus, in order to prove the prime number theorem it suffices to","via":"b509","work":"Brandes2016"},
      {"source":"people-mpim-bonn-mpg-de","url":"https://people.mpim-bonn.mpg.de/zagier/files/doi/10.2307/2975232/fulltext.pdf","title":"Newman's Short Proof of the Prime Number Theorem","authors":"Don Zagier","year":1997,"lang":"en","accessed":"2026-11-19","proof":"ar:prime-number-theorem/newman-s-short-proof","extent":"complete","loc":"p. 705–708, steps (I) to (VI), the deduction of π(x) ∼ x/log x and the proof of the Analytic Theorem","quote":"We present the argument in a series of steps.","via":"b509"},
      {"source":"math-mit-edu","url":"https://math.mit.edu/classes/18.785/2025/LectureNotes16.pdf","title":"18.785 Number theory I, Lecture #16: Riemann's zeta function and the prime number theorem","authors":"Andrew V. Sutherland","year":2025,"lang":"en","accessed":"2026-11-22","proof":"ar:prime-number-theorem/newman-s-short-proof","extent":"complete","loc":"§16.2, Theorem 16.6 to the proof of Theorem 16.15 (Prime Number Theorem), p. 3–8; continuation of ζ and non-vanishing on Re(s) = 1 in §16.1, Theorem 16.3 and Corollary 16.5, p. 2–3","quote":"The proof we will give is more recent and due","via":"agent","note":"Lecture notes of a one-semester MIT course that follow Zagier's outline of Newman's proof in more detail: Chebyshev's bound (Lemma 16.7), the Laplace transform of θ(e^t) (Lemma 16.10), holomorphy of Φ(s) − 1/(s − 1) on Re(s) ≥ 1 (Lemma 16.11), Newman's analytic theorem with full proof (Theorem 16.13) and the deduction (Theorem 16.15). Standard facts of complex analysis are cited from textbooks with exact references (§16.3)."},
      {"source":"arxiv","url":"https://arxiv.org/abs/2005.12694","title":"The Prime Number Theorem as a Capstone in a Complex Analysis Course","authors":"Stephan Ramon Garcia","year":2020,"lang":"en","accessed":"2026-11-22","proof":"ar:prime-number-theorem/newman-s-short-proof","extent":"complete","loc":"arXiv v2, §3–§13 (file p. 5–24): zeta function, non-vanishing on Re s = 1 (Theorem 6.1), Chebyshev's lemma (Theorem 7.2), Newman's Tauberian theorem with proof (Theorem 10.1), θ(x) ∼ x (Theorem 12.1), Prime Number Theorem (Theorem 13.1)","quote":"At long last we are ready to complete the proof","via":"agent","note":"Expository paper (J. Humanistic Math. 11 (2021) 166–203) following Zagier's presentation of Newman's proof in short steps; every step carried out, including the proof of Newman's Tauberian theorem."},
      {"source":"williamchen-mathematics-info","url":"https://williamchen-mathematics.info/lndpnfolder/dpn07.pdf","title":"Distribution of Prime Numbers, Chapter 7: Elementary Proof of the Prime Number Theorem","authors":"William W. L. Chen","year":2013,"lang":"en","accessed":"2026-11-19","proof":"ar:prime-number-theorem/elementary-proof-selberg-erdos","extent":"complete","loc":"Chapter 7, §7.1–7.4, p. 67–76","quote":"The intermediate result that underpins Selberg's proof is sometimes known as the Selberg identity","via":"b509"},
      {"source":"users-renyi-hu","url":"https://users.renyi.hu/~p_erdos/1949-02.pdf","title":"On a new method in elementary number theory which leads to an elementary proof of the prime number theorem","authors":"Paul Erdős","year":1949,"lang":"en","accessed":"2026-11-18","proof":"ar:prime-number-theorem/elementary-proof-selberg-erdos","extent":"complete","loc":"statement p. 375 (file p. 2); proof pp. 376-381 (file pp. 3-8)","via":"b509","work":"Erdos1949"},
      {"source":"gdz-sub-uni-goettingen-de","url":"https://gdz.sub.uni-goettingen.de/download/pdf/PPN235181684_0056/LOG_0045.pdf","title":"Neuer Beweis des Primzahlsatzes und Beweis des Primidealsatzes","authors":"Edmund Landau","year":1903,"lang":"de","accessed":"2026-11-19","proof":"ar:prime-number-theorem/landau-prime-ideal-theorem","extent":"complete","loc":"Zweiter Teil, p. 665–670 (file p. 22–27), with references back to the Erster Teil, p. 645–664","quote":"Aus (50) folgt (analog wie auf S. 653)","via":"b509"},
      {"source":"wikipedia","url":"https://en.wikipedia.org/wiki/Prime_number_theorem#Proof_sketch","title":"Prime number theorem","lang":"en","accessed":"2026-11-22","extent":"outline","loc":"section Proof sketch","via":"index","note":"proof section, not checked"},
      {"source":"proofwiki","url":"https://proofwiki.org/wiki/Prime_Number_Theorem#Proof","title":"Prime Number Theorem","lang":"en","accessed":"2026-11-22","extent":"outline","loc":"section Proof","flag":"questionable","via":"index","note":"proof section, not checked"},
      {"source":"mathworld","url":"https://mathworld.wolfram.com/PrimeNumberTheorem.html","title":"Prime Number Theorem","lang":"en","accessed":"2026-11-22","extent":"statement","via":"index"},
      {"source":"planetmath","url":"https://planetmath.org/primenumbertheorem","title":"prime number theorem","lang":"en","accessed":"2026-11-22","extent":"statement","via":"index"},
    ],
    "t|ar:quasi-riemann-theorem": [
      {"source":"github-com","url":"https://github.com/openai/math/blob/main/preprints/The-Quasi-Riemann-Hypothesis-September-30-2026/paper.pdf","title":"The Quasi-Riemann Hypothesis: A Zero-Free Half-Plane Re s > 7/8","authors":"OpenAI","year":2026,"lang":"en","accessed":"2026-11-19","proof":"ar:quasi-riemann-theorem/ai-hecke-l-functions","extent":"complete","loc":"§2 (file p. 7) to the end of §20, p. 197","quote":"Both parts of the proof use the same analytic principle.","via":"b509"},
    ],
    "t|ar:riemann-hypothesis": [
      {"source":"wikipedia","url":"https://en.wikipedia.org/wiki/Riemann_hypothesis","title":"Riemann hypothesis","lang":"en","accessed":"2026-11-22","extent":"statement","via":"index"},
      {"source":"proofwiki","url":"https://proofwiki.org/wiki/Riemann_Hypothesis","title":"Riemann Hypothesis","lang":"en","accessed":"2026-11-22","extent":"statement","via":"index"},
      {"source":"mathworld","url":"https://mathworld.wolfram.com/RiemannHypothesis.html","title":"Riemann Hypothesis","lang":"en","accessed":"2026-11-22","extent":"statement","via":"index"},
    ],
    "t|ar:semistable-modularity": [
      {"source":"math-mcgill-ca","url":"https://math.mcgill.ca/darmon/pub/Articles/Expository/05.DDT/paper.pdf","title":"Fermat's Last Theorem","authors":"Henri Darmon, Fred Diamond, Richard Taylor","year":1995,"lang":"en","accessed":"2026-11-25","proof":"ar:semistable-modularity/3-adic-lifting-and-the-3-5","extent":"complete","loc":"p. 102","via":"b509","work":"DDT"},
    ],
    "t|ar:semistable-modularity-irreducible-3": [
      {"source":"math-mcgill-ca","url":"https://math.mcgill.ca/darmon/pub/Articles/Expository/05.DDT/paper.pdf","title":"Fermat's Last Theorem","authors":"Henri Darmon, Fred Diamond, Richard Taylor","year":1995,"lang":"en","accessed":"2026-11-25","proof":"ar:semistable-modularity-irreducible-3/residual-modularity-and-lifting","extent":"complete","loc":"p. 102","via":"b509","work":"DDT"},
    ],
    "t|ar:serre-level-weight-two": [
      {"source":"math-mcgill-ca","url":"https://math.mcgill.ca/darmon/pub/Articles/Expository/05.DDT/paper.pdf","title":"Fermat's Last Theorem","authors":"Henri Darmon, Fred Diamond, Richard Taylor","year":1995,"lang":"en","accessed":"2026-11-25","proof":"ar:serre-level-weight-two/diamond-s-refinement","extent":"complete","loc":"p. 91","via":"b509","work":"DDT"},
    ],
    "t|ar:taylor-wiles-minimal": [
      {"source":"math-mcgill-ca","url":"https://math.mcgill.ca/darmon/pub/Articles/Expository/05.DDT/paper.pdf","title":"Fermat's Last Theorem","authors":"Henri Darmon, Fred Diamond, Richard Taylor","year":1995,"lang":"en","accessed":"2026-11-25","proof":"ar:taylor-wiles-minimal/patching-with-taylor-wiles","extent":"complete","loc":"p. 100, proof of Theorem 3.42 ('We first prove that')","via":"b509","work":"DDT"},
    ],
    "t|ar:wiles-three-five-switch": [
      {"source":"math-mcgill-ca","url":"https://math.mcgill.ca/darmon/pub/Articles/Expository/05.DDT/paper.pdf","title":"Fermat's Last Theorem","authors":"Henri Darmon, Fred Diamond, Richard Taylor","year":1995,"lang":"en","accessed":"2026-11-25","proof":"ar:wiles-three-five-switch/rubin-s-variant-with-faltings","extent":"complete","loc":"p. 102, proof of Theorem 3.48, first sentence","via":"b509","work":"DDT"},
    ],
    "t|ar:zeta-functional-equation": [
      {"source":"math-mit-edu","url":"https://math.mit.edu/~poonen/786/notes.pdf","title":"Tate's thesis (lecture notes, 18.786 Number theory II)","authors":"Bjorn Poonen","year":2015,"lang":"en","accessed":"2026-11-19","proof":"ar:zeta-functional-equation/theta-function-and-mellin","extent":"complete","loc":"§1.3–1.4, p. 3–5 (Theorem 1.7 with proof; 'Riemann's proof' up to the paragraph before Remark 1.10)","quote":"Riemann's proof. Look at the contribution to","via":"b509"},
      {"source":"ustinovskiy-github-io","url":"https://ustinovskiy.github.io/files/teaching/complex/lecture19.pdf","title":"Complex Variables, Lecture 19: Zeta function","authors":"Yury Ustinovskiy","year":2019,"lang":"en","accessed":"2026-11-19","proof":"ar:zeta-functional-equation/contour-integral-riemann","extent":"outline","loc":"p. 2–4: proof of Lemma 5, proof of Theorem 8 (p. 2–3), proof of Corollary 9 (p. 3), proof of Theorem 11 (p. 3–4)","quote":"To prove this identity we introduce a contour","via":"b509","note":"Not complete according to B0: Proposition 7 (the integral representation of Γ(s)ζ(s)) is left as a homework exercise, and the decay of the integral over the contours C_n is only asserted ('Using an elementary estimate')."},
      {"source":"math-mit-edu","url":"https://math.mit.edu/research/undergraduate/urop-plus/documents/2018/Zeff.pdf","title":"Tate's thesis and arithmetic zeta functions (UROP+ Final Paper, mentor Chun Hong Lo)","authors":"Avi Zeff","year":2018,"lang":"en","accessed":"2026-11-19","proof":"ar:zeta-functional-equation/tate-s-thesis","extent":"complete","loc":"§2.5, p. 18–20 (proof of Theorem 2.5.10, proof of Corollary 2.5.11, Example 2.5.12), resting on §2.3 and §2.5, p. 7–18","quote":"This is manifestly symmetric under","via":"b509","work":"Zeff2018"},
    ],
    "t|ar:zeta-no-zeros-on-re1": [
      {"source":"math-chalmers-se","url":"https://math.chalmers.se/~brjulia/ANT/notes.pdf","title":"Analytic Number Theory (lecture notes)","authors":"Julia Brandes","year":2016,"lang":"en","accessed":"2026-11-24","proof":"ar:zeta-no-zeros-on-re1/mertens-3-4-1-inequality","extent":"complete","loc":"p. 13","via":"b509","work":"Brandes2016"},
    ],
    "t|ca:hilbert-basis-theorem": [
      {"source":"raw-githubusercontent-com","url":"https://raw.githubusercontent.com/stacks/stacks-project/master/algebra.tex","title":"The Stacks Project, Chapter Commutative Algebra (algebra.tex)","authors":"The Stacks project authors","year":2026,"lang":"en","accessed":"2026-11-19","proof":"ca:hilbert-basis-theorem/ideals-of-leading-coefficients","extent":"complete","loc":"proof of Lemma lemma-Noetherian-permanence","quote":"which occur as leading","via":"b509","work":"StacksAlgebra"},
      {"source":"mosullivan-sdsu-edu","url":"https://mosullivan.sdsu.edu/Teaching/Algebra13s/groebner.pdf","title":"Lecture Notes for Math 627B Modern Algebra: Groebner Bases","authors":"Michael E. O'Sullivan","year":2013,"lang":"en","accessed":"2026-11-19","proof":"ca:hilbert-basis-theorem/dickson-s-lemma-and-grobner","extent":"complete","loc":"proof of Theorem 2.2, p. 3","quote":"terms are only placed in the remainder when","via":"b509"},
    ],
    "t|ca:hilbert-nullstellensatz": [
      {"source":"jmilne-org","url":"https://jmilne.org/math/CourseNotes/AG.pdf","title":"Algebraic Geometry","authors":"J. S. Milne","year":2024,"lang":"en","accessed":"2026-11-19","proof":"ca:hilbert-nullstellensatz/rabinowitsch-s-trick","extent":"complete","loc":"proof of Theorem 2.16, p. 42","quote":"We have already noted that","via":"b509","work":"Milne2024AG"},
      {"source":"raw-githubusercontent-com","url":"https://raw.githubusercontent.com/stacks/stacks-project/master/algebra.tex","title":"The Stacks Project, Chapter Commutative Algebra (algebra.tex)","authors":"The Stacks project authors","year":2026,"lang":"en","accessed":"2026-11-19","proof":"ca:hilbert-nullstellensatz/jacobson-rings","extent":"outline","loc":"proof of Proposition proposition-Jacobson-permanence, Section 'Jacobson rings'","quote":"To arrive at a contradiction we show that","via":"b509","note":"Not complete according to B0: The permanence of the Jacobson property under finite type maps is carried out with lemmas proved in the same section."},
    ],
    "t|ca:koszul-complex-exact": [
      {"source":"math-mcgill-ca","url":"https://math.mcgill.ca/darmon/pub/Articles/Expository/05.DDT/paper.pdf","title":"Fermat's Last Theorem","authors":"Henri Darmon, Fred Diamond, Richard Taylor","year":1995,"lang":"en","accessed":"2026-11-25","proof":"ca:koszul-complex-exact/induction-on-length","extent":"complete","loc":"pp. 144-145","via":"b509","work":"DDT"},
    ],
    "t|cc:ackermann-not-primitive-recursive": [
      {"source":"planetmath","url":"https://planetmath.org/ackermannfunctionisnotprimitiverecursive","title":"Ackermann function is not primitive recursive","lang":"en","accessed":"2026-11-25","extent":"statement","via":"index"},
    ],
    "t|cc:blum-speedup-theorem": [
      {"source":"wikipedia","url":"https://en.wikipedia.org/wiki/Speedup_theorem","title":"Speedup theorem","lang":"en","accessed":"2026-11-25","extent":"statement","via":"index"},
    ],
    "t|cc:borodin-gap-theorem": [
      {"source":"wikipedia","url":"https://en.wikipedia.org/wiki/Gap_theorem","title":"Gap theorem","lang":"en","accessed":"2026-11-25","extent":"statement","via":"index"},
    ],
    "t|cc:buchi-elgot-trakhtenbrot": [
      {"source":"wikipedia","url":"https://en.wikipedia.org/wiki/B%C3%BCchi%E2%80%93Elgot%E2%80%93Trakhtenbrot_theorem#Proof_overview","title":"Büchi–Elgot–Trakhtenbrot theorem","lang":"en","accessed":"2026-11-25","extent":"outline","loc":"section Proof overview","via":"index","note":"proof section, not checked"},
    ],
    "t|cc:cerny-conjecture": [
      {"source":"wikipedia","url":"https://en.wikipedia.org/wiki/Synchronizing_word","title":"Synchronizing word","lang":"en","accessed":"2026-11-25","extent":"statement","via":"index"},
    ],
    "t|cc:chomsky-schutzenberger-enumeration": [
      {"source":"wikipedia","url":"https://en.wikipedia.org/wiki/Chomsky%E2%80%93Sch%C3%BCtzenberger_enumeration_theorem","title":"Chomsky–Schützenberger enumeration theorem","lang":"en","accessed":"2026-11-25","extent":"statement","via":"index"},
    ],
    "t|cc:chomsky-schutzenberger-representation": [
      {"source":"wikipedia","url":"https://en.wikipedia.org/wiki/Chomsky%E2%80%93Sch%C3%BCtzenberger_representation_theorem","title":"Chomsky–Schützenberger representation theorem","lang":"en","accessed":"2026-11-25","extent":"statement","via":"index"},
      {"source":"planetmath","url":"https://planetmath.org/ChomskySchutzenbergerTheorem","title":"Chomsky-Schützenberger theorem","lang":"en","accessed":"2026-11-25","extent":"statement","via":"index"},
    ],
    "t|cc:compression-theorem": [
      {"source":"wikipedia","url":"https://en.wikipedia.org/wiki/Compression_theorem","title":"Compression theorem","lang":"en","accessed":"2026-11-25","extent":"statement","via":"index"},
    ],
    "t|cc:cook-levin-theorem": [
      {"source":"cglab-ca","url":"https://cglab.ca/~michiel/TheoryOfComputation/TheoryOfComputation.pdf","title":"Introduction to Theory of Computation","authors":"Anil Maheshwari, Michiel Smid","year":2024,"lang":"en","accessed":"2026-11-25","proof":"cc:cook-levin-theorem/encoding-the-computation","extent":"complete","loc":"Section 6.5.3, Theorem 6.5.12 (Domino is NP-complete), and Section 6.5.4, Theorem 6.5.13 (SAT is NP-complete)","quote":"Let A be an arbitrary language in NP. Then there exist a polynomial p and","via":"agent","note":"Free textbook (Carleton University). The computation tableau of a one-tape nondeterministic machine is encoded first as a domino tiling of a frame and then as a CNF formula."},
      {"source":"wikipedia","url":"https://en.wikipedia.org/wiki/Cook%E2%80%93Levin_theorem#Proof","title":"Cook–Levin theorem","lang":"en","accessed":"2026-11-25","extent":"outline","loc":"section Proof","via":"index","note":"proof section, not checked"},
    ],
    "t|cc:craig-theorem": [
      {"source":"wikipedia","url":"https://en.wikipedia.org/wiki/Craig's_theorem","title":"Craig's theorem","lang":"en","accessed":"2026-11-25","extent":"statement","via":"index"},
    ],
    "t|cc:csp-approximation-classification": [
      {"source":"wikipedia","url":"https://en.wikipedia.org/wiki/Max/min_CSP/Ones_classification_theorems","title":"Max/min CSP/Ones classification theorems","lang":"en","accessed":"2026-11-25","extent":"statement","via":"index"},
    ],
    "t|cc:cyk-algorithm": [
      {"source":"wikipedia","url":"https://en.wikipedia.org/wiki/CYK_algorithm","title":"CYK algorithm","lang":"en","accessed":"2026-11-25","extent":"statement","via":"index"},
    ],
    "t|cc:exponential-time-hypothesis": [
      {"source":"wikipedia","url":"https://en.wikipedia.org/wiki/Exponential_time_hypothesis","title":"Exponential time hypothesis","lang":"en","accessed":"2026-11-25","extent":"statement","via":"index"},
    ],
    "t|cc:fagin-theorem": [
      {"source":"wikipedia","url":"https://en.wikipedia.org/wiki/Fagin's_theorem#Proof","title":"Fagin's theorem","lang":"en","accessed":"2026-11-25","extent":"outline","loc":"section Proof","via":"index","note":"proof section, not checked"},
    ],
    "t|cc:friedberg-muchnik": [
      {"source":"wikipedia","url":"https://en.wikipedia.org/wiki/Friedberg%E2%80%93Muchnik_theorem#Proof","title":"Friedberg–Muchnik theorem","lang":"en","accessed":"2026-11-25","extent":"outline","loc":"section Proof","via":"index","note":"proof section, not checked"},
    ],
    "t|cc:full-employment-theorem": [
      {"source":"wikipedia","url":"https://en.wikipedia.org/wiki/Full-employment_theorem","title":"Full-employment theorem","lang":"en","accessed":"2026-11-25","extent":"statement","via":"index"},
    ],
    "t|cc:generalized-star-height-problem": [
      {"source":"wikipedia","url":"https://en.wikipedia.org/wiki/Generalized_star-height_problem","title":"Generalized star-height problem","lang":"en","accessed":"2026-11-25","extent":"statement","via":"index"},
    ],
    "t|cc:gottesman-knill": [
      {"source":"wikipedia","url":"https://en.wikipedia.org/wiki/Gottesman%E2%80%93Knill_theorem","title":"Gottesman–Knill theorem","lang":"en","accessed":"2026-11-25","extent":"statement","via":"index"},
    ],
    "t|cc:grover-search": [
      {"source":"wikipedia","url":"https://en.wikipedia.org/wiki/Grover's_algorithm#Geometric_proof","title":"Grover's algorithm","lang":"en","accessed":"2026-11-25","extent":"outline","loc":"section Geometric proof","via":"index","note":"proof section, not checked"},
    ],
    "t|cc:halting-problem-undecidable": [
      {"source":"ic-openlogicproject-org","url":"https://ic.openlogicproject.org/ic-screen.pdf","title":"Incompleteness and Computability: An Open Introduction to Gödel's Theorems","authors":"Richard Zach (instigator) and the Open Logic Project","year":2026,"lang":"en","accessed":"2026-11-19","proof":"cc:halting-problem-undecidable/diagonalization","extent":"complete","loc":"Section 6.11, p. 143, file p. 160 (proof of Theorem 6.12)","quote":"Suppose K is decidable, i.e., its characteristic function","via":"b509","work":"ZachIC2026"},
      {"source":"wikipedia","url":"https://en.wikipedia.org/wiki/Halting_problem#Proof_concept","title":"Halting problem","lang":"en","accessed":"2026-11-25","extent":"outline","loc":"section Proof concept","via":"index","note":"proof section, not checked"},
    ],
    "t|cc:hilbert-tenth-unsolvable": [
      {"source":"wikipedia","url":"https://en.wikipedia.org/wiki/Hilbert's_tenth_problem","title":"Hilbert's tenth problem","lang":"en","accessed":"2026-11-25","extent":"statement","via":"index"},
    ],
    "t|cc:immerman-szelepcsenyi": [
      {"source":"wikipedia","url":"https://en.wikipedia.org/wiki/Immerman%E2%80%93Szelepcs%C3%A9nyi_theorem#Proof","title":"Immerman–Szelepcsényi theorem","lang":"en","accessed":"2026-11-25","extent":"outline","loc":"section Proof","via":"index","note":"proof section, not checked"},
    ],
    "t|cc:karp-lipton": [
      {"source":"wikipedia","url":"https://en.wikipedia.org/wiki/Karp%E2%80%93Lipton_theorem#Proof_of_Karp–Lipton_theorem","title":"Karp–Lipton theorem","lang":"en","accessed":"2026-11-25","extent":"outline","loc":"section Proof of Karp–Lipton theorem","via":"index","note":"proof section, not checked"},
    ],
    "t|cc:kleene-normal-form": [
      {"source":"wikipedia","url":"https://en.wikipedia.org/wiki/Kleene's_T_predicate","title":"Kleene's T predicate","lang":"en","accessed":"2026-11-25","extent":"statement","via":"index"},
    ],
    "t|cc:kleene-recursion-theorem": [
      {"source":"wikipedia","url":"https://en.wikipedia.org/wiki/Kleene's_recursion_theorem#Proof_of_the_fixed-point_theorem","title":"Kleene's recursion theorem","lang":"en","accessed":"2026-11-25","extent":"outline","loc":"section Proof of the fixed-point theorem","via":"index","note":"proof section, not checked"},
      {"source":"mathworld","url":"https://mathworld.wolfram.com/KleenesRecursionTheorem.html","title":"Kleene's Recursion Theorem","lang":"en","accessed":"2026-11-25","extent":"statement","via":"index"},
    ],
    "t|cc:ladner-theorem": [
      {"source":"wikipedia","url":"https://en.wikipedia.org/wiki/NP-intermediate","title":"NP-intermediate","lang":"en","accessed":"2026-11-25","extent":"statement","via":"index"},
    ],
    "t|cc:linear-speedup": [
      {"source":"wikipedia","url":"https://en.wikipedia.org/wiki/Linear_speedup_theorem#Proof","title":"Linear speedup theorem","lang":"en","accessed":"2026-11-25","extent":"outline","loc":"section Proof","via":"index","note":"proof section, not checked"},
    ],
    "t|cc:log-rank-conjecture": [
      {"source":"wikipedia","url":"https://en.wikipedia.org/wiki/Log-rank_conjecture","title":"Log-rank conjecture","lang":"en","accessed":"2026-11-25","extent":"statement","via":"index"},
    ],
    "t|cc:mrdp-theorem": [
      {"source":"arxiv","url":"https://arxiv.org/abs/1802.01795","title":"A Lean formalization of Matiyasevič's Theorem","authors":"Mario Carneiro","year":2018,"lang":"en","accessed":"2026-11-25","proof":"cc:mrdp-theorem/exponentiation-is-diophantine","extent":"outline","loc":"Sections 1-3, Theorem 1 (exponentiation is Diophantine) with Theorems 2 and 3 on the Pell equation","via":"agent","note":"Describes the Lean formalization of the proof that exponentiation is Diophantine, following Davis's exposition; the proofs themselves are in mathlib. The Davis-Putnam-Robinson part is not treated."},
      {"source":"wikipedia","url":"https://en.wikipedia.org/wiki/Diophantine_set","title":"Diophantine set","lang":"en","accessed":"2026-11-25","extent":"statement","via":"index"},
    ],
    "t|cc:myhill-isomorphism-theorem": [
      {"source":"wikipedia","url":"https://en.wikipedia.org/wiki/Myhill_isomorphism_theorem#Proof_outline","title":"Myhill isomorphism theorem","lang":"en","accessed":"2026-11-25","extent":"outline","loc":"section Proof outline","via":"index","note":"proof section, not checked"},
    ],
    "t|cc:myhill-nerode-theorem": [
      {"source":"wikipedia","url":"https://en.wikipedia.org/wiki/Myhill%E2%80%93Nerode_theorem","title":"Myhill–Nerode theorem","lang":"en","accessed":"2026-11-25","extent":"statement","via":"index"},
      {"source":"planetmath","url":"https://planetmath.org/MyhillNerodeTheorem","title":"Myhill-Nerode theorem","lang":"en","accessed":"2026-11-25","extent":"statement","via":"index"},
    ],
    "t|cc:nondeterministic-time-hierarchy": [
      {"source":"wikipedia","url":"https://en.wikipedia.org/wiki/Time_hierarchy_theorem#Proof_overview","title":"Time hierarchy theorem","lang":"en","accessed":"2026-11-25","extent":"outline","loc":"section Proof overview","via":"index","note":"proof section, not checked"},
    ],
    "t|cc:p-vs-np": [
      {"source":"wikipedia","url":"https://en.wikipedia.org/wiki/P_versus_NP_problem","title":"P versus NP problem","lang":"en","accessed":"2026-11-25","extent":"statement","via":"index"},
      {"source":"mathworld","url":"https://mathworld.wolfram.com/PVersusNPProblem.html","title":"P Versus NP Problem","lang":"en","accessed":"2026-11-25","extent":"statement","via":"index"},
    ],
    "t|cc:parikh-theorem": [
      {"source":"wikipedia","url":"https://en.wikipedia.org/wiki/Parikh's_theorem#Proof","title":"Parikh's theorem","lang":"en","accessed":"2026-11-25","extent":"outline","loc":"section Proof","via":"index","note":"proof section, not checked"},
    ],
    "t|cc:pcp-theorem": [
      {"source":"theory-cs-princeton-edu","url":"https://theory.cs.princeton.edu/complexity/book.pdf","title":"Computational Complexity: A Modern Approach (draft of the book)","authors":"Sanjeev Arora and Boaz Barak","year":2007,"lang":"en","accessed":"2026-11-18","proof":"cc:pcp-theorem/gap-amplification-dinur","extent":"complete","loc":"Section 18.5 with 18.5.1 and 18.5.2, p18.19-p18.29 (369-379), file p. 385-395","quote":"The idea behind the proof is to start with this observation","via":"b509","work":"AroraBarak2007"},
      {"source":"eccc-weizmann-ac-il","url":"https://eccc.weizmann.ac.il/static/books/Probabilistic_Checking_of_Proofs_and_Hardness_of_Approximation_Problems","title":"Probabilistic Checking of Proofs and Hardness of Approximation Problems","authors":"Sanjeev Arora","year":1994,"lang":"en","accessed":"2026-11-19","proof":"cc:pcp-theorem/algebraic-proof-arora-safra","extent":"complete","loc":"Chapters 3-5, p. 17-75, file p. 27-85 (outline in Section 3.2, summary in Section 4.5)","quote":"We know of no simple, direct proof of the PCP Theorem","via":"b509"},
      {"source":"wikipedia","url":"https://en.wikipedia.org/wiki/PCP_theorem#Proof","title":"PCP theorem","lang":"en","accessed":"2026-11-25","extent":"outline","loc":"section Proof","via":"index","note":"proof section, not checked"},
      {"source":"mathworld","url":"https://mathworld.wolfram.com/PCPTheorem.html","title":"PCP Theorem","lang":"en","accessed":"2026-11-25","extent":"statement","via":"index"},
    ],
    "t|cc:pcp-undecidable": [
      {"source":"wikipedia","url":"https://en.wikipedia.org/wiki/Post_correspondence_problem#Proof_sketch_of_undecidability","title":"Post correspondence problem","lang":"en","accessed":"2026-11-25","extent":"outline","loc":"section Proof sketch of undecidability","via":"index","note":"proof section, not checked"},
    ],
    "t|cc:post-hierarchy-theorem": [
      {"source":"wikipedia","url":"https://en.wikipedia.org/wiki/Post's_theorem#Proof_of_Post's_theorem","title":"Post's theorem","lang":"en","accessed":"2026-11-25","extent":"outline","loc":"section Proof of Post's theorem","via":"index","note":"proof section, not checked"},
    ],
    "t|cc:pumping-lemma-context-free": [
      {"source":"wikipedia","url":"https://en.wikipedia.org/wiki/Pumping_lemma_for_context-free_languages","title":"Pumping lemma for context-free languages","lang":"en","accessed":"2026-11-25","extent":"statement","via":"index"},
    ],
    "t|cc:pumping-lemma-regular": [
      {"source":"wikipedia","url":"https://en.wikipedia.org/wiki/Pumping_lemma_for_regular_languages#Proof_of_the_pumping_lemma","title":"Pumping lemma for regular languages","lang":"en","accessed":"2026-11-25","extent":"outline","loc":"section Proof of the pumping lemma","via":"index","note":"proof section, not checked"},
    ],
    "t|cc:quantum-threshold-theorem": [
      {"source":"wikipedia","url":"https://en.wikipedia.org/wiki/Threshold_theorem","title":"Threshold theorem","lang":"en","accessed":"2026-11-25","extent":"statement","via":"index"},
    ],
    "t|cc:recursively-inseparable": [
      {"source":"wikipedia","url":"https://en.wikipedia.org/wiki/Computably_inseparable","title":"Computably inseparable","lang":"en","accessed":"2026-11-25","extent":"statement","via":"index"},
    ],
    "t|cc:rice-shapiro-theorem": [
      {"source":"wikipedia","url":"https://en.wikipedia.org/wiki/Rice%E2%80%93Shapiro_theorem#Proof_of_the_Rice-Shapiro_theorem","title":"Rice–Shapiro theorem","lang":"en","accessed":"2026-11-25","extent":"outline","loc":"section Proof of the Rice-Shapiro theorem","via":"index","note":"proof section, not checked"},
    ],
    "t|cc:rice-theorem": [
      {"source":"wikipedia","url":"https://en.wikipedia.org/wiki/Rice's_theorem#Proof_by_Kleene's_recursion_theorem","title":"Rice's theorem","lang":"en","accessed":"2026-11-25","extent":"outline","loc":"section Proof by Kleene's recursion theorem","via":"index","note":"proof section, not checked"},
      {"source":"mathworld","url":"https://mathworld.wolfram.com/RicesTheorem.html","title":"Rice's Theorem","lang":"en","accessed":"2026-11-25","extent":"statement","via":"index"},
    ],
    "t|cc:richardson-theorem": [
      {"source":"wikipedia","url":"https://en.wikipedia.org/wiki/Richardson's_theorem","title":"Richardson's theorem","lang":"en","accessed":"2026-11-25","extent":"statement","via":"index"},
      {"source":"mathworld","url":"https://mathworld.wolfram.com/RichardsonsTheorem.html","title":"Richardson's Theorem","lang":"en","accessed":"2026-11-25","extent":"statement","via":"index"},
    ],
    "t|cc:rogers-fixed-point-theorem": [
      {"source":"wikipedia","url":"https://en.wikipedia.org/wiki/Kleene's_recursion_theorem#Proof_of_the_fixed-point_theorem","title":"Kleene's recursion theorem","lang":"en","accessed":"2026-11-25","extent":"outline","loc":"section Proof of the fixed-point theorem","via":"index","note":"proof section, not checked"},
    ],
    "t|cc:savitch-theorem": [
      {"source":"wikipedia","url":"https://en.wikipedia.org/wiki/Savitch's_theorem#Proof","title":"Savitch's theorem","lang":"en","accessed":"2026-11-25","extent":"outline","loc":"section Proof","via":"index","note":"proof section, not checked"},
    ],
    "t|cc:schaefer-dichotomy": [
      {"source":"wikipedia","url":"https://en.wikipedia.org/wiki/Schaefer's_dichotomy_theorem","title":"Schaefer's dichotomy theorem","lang":"en","accessed":"2026-11-25","extent":"statement","via":"index"},
    ],
    "t|cc:shor-algorithm": [
      {"source":"arxiv","url":"https://arxiv.org/abs/quant-ph/9508027","title":"Polynomial-Time Algorithms for Prime Factorization and Discrete Logarithms on a Quantum Computer","authors":"Peter W. Shor","year":1995,"lang":"en","accessed":"2026-11-19","proof":"cc:shor-algorithm/order-finding-with-the-quantum","extent":"complete","loc":"Section 5, p. 15-19 (factoring); Section 6, p. 19-24 (discrete logarithms)","quote":"Instead of giving a quantum computer algorithm for factoring n directly","via":"b509"},
      {"source":"wikipedia","url":"https://en.wikipedia.org/wiki/Shor's_algorithm","title":"Shor's algorithm","lang":"en","accessed":"2026-11-25","extent":"statement","via":"index"},
    ],
    "t|cc:simon-algorithm": [
      {"source":"wikipedia","url":"https://en.wikipedia.org/wiki/Simon's_problem","title":"Simon's problem","lang":"en","accessed":"2026-11-25","extent":"statement","via":"index"},
    ],
    "t|cc:smn-theorem": [
      {"source":"wikipedia","url":"https://en.wikipedia.org/wiki/Smn_theorem","title":"Smn theorem","lang":"en","accessed":"2026-11-25","extent":"statement","via":"index"},
      {"source":"mathworld","url":"https://mathworld.wolfram.com/Kleeness-m-nTheorem.html","title":"Kleene's s-m-n Theorem","lang":"en","accessed":"2026-11-25","extent":"statement","via":"index"},
    ],
    "t|cc:solovay-kitaev": [
      {"source":"wikipedia","url":"https://en.wikipedia.org/wiki/Solovay%E2%80%93Kitaev_theorem#Proof_idea","title":"Solovay–Kitaev theorem","lang":"en","accessed":"2026-11-25","extent":"outline","loc":"section Proof idea","via":"index","note":"proof section, not checked"},
    ],
    "t|cc:space-hierarchy-theorem": [
      {"source":"wikipedia","url":"https://en.wikipedia.org/wiki/Space_hierarchy_theorem#Proof","title":"Space hierarchy theorem","lang":"en","accessed":"2026-11-25","extent":"outline","loc":"section Proof","via":"index","note":"proof section, not checked"},
    ],
    "t|cc:specker-sequence": [
      {"source":"wikipedia","url":"https://en.wikipedia.org/wiki/Specker_sequence","title":"Specker sequence","lang":"en","accessed":"2026-11-25","extent":"statement","via":"index"},
    ],
    "t|cc:strassen-algorithm": [
      {"source":"wikipedia","url":"https://en.wikipedia.org/wiki/Strassen_algorithm","title":"Strassen algorithm","lang":"en","accessed":"2026-11-25","extent":"statement","via":"index"},
    ],
    "t|cc:subset-construction": [
      {"source":"wikipedia","url":"https://en.wikipedia.org/wiki/Powerset_construction","title":"Powerset construction","lang":"en","accessed":"2026-11-25","extent":"statement","via":"index"},
    ],
    "t|cc:time-hierarchy-theorem": [
      {"source":"wikipedia","url":"https://en.wikipedia.org/wiki/Time_hierarchy_theorem#Proof_overview","title":"Time hierarchy theorem","lang":"en","accessed":"2026-11-25","extent":"outline","loc":"section Proof overview","via":"index","note":"proof section, not checked"},
    ],
    "t|cc:toda-theorem": [
      {"source":"wikipedia","url":"https://en.wikipedia.org/wiki/Toda's_theorem#Proof","title":"Toda's theorem","lang":"en","accessed":"2026-11-25","extent":"outline","loc":"section Proof","via":"index","note":"proof section, not checked"},
    ],
    "t|cc:unique-games-conjecture": [
      {"source":"wikipedia","url":"https://en.wikipedia.org/wiki/Unique_games_conjecture#Two-prover_proof_systems","title":"Unique games conjecture","lang":"en","accessed":"2026-11-25","extent":"outline","loc":"section Two-prover proof systems","via":"index","note":"proof section, not checked"},
      {"source":"mathworld","url":"https://mathworld.wolfram.com/UniqueGamesConjecture.html","title":"Unique Games Conjecture","lang":"en","accessed":"2026-11-25","extent":"statement","via":"index"},
    ],
    "t|cc:universal-machine": [
      {"source":"ic-openlogicproject-org","url":"https://ic.openlogicproject.org/ic-screen.pdf","title":"Incompleteness and Computability: An Open Introduction to Gödel's Theorems","authors":"Richard Zach (instigator) and the Open Logic Project","year":2026,"lang":"en","accessed":"2026-11-19","proof":"cc:universal-machine/normal-form-with-the-index","extent":"complete","loc":"Section 6.5, p. 135, file p. 152 (one paragraph)","quote":"This is just a precise way of saying that we have an effective enumeration","via":"b509","work":"ZachIC2026"},
      {"source":"theory-cs-princeton-edu","url":"https://theory.cs.princeton.edu/complexity/book.pdf","title":"Computational Complexity: A Modern Approach (draft of the book)","authors":"Sanjeev Arora and Boaz Barak","year":2007,"lang":"en","accessed":"2026-11-18","proof":"cc:universal-machine/interpreting-the-transition","extent":"complete","loc":"Section 1.3.1, p1.14-p1.15 (24-25), file p. 40-41 (proof of the relaxed T^2 version); full time bound in Section 1.A, p1.25 (35)","quote":"Our universal TM U is given an input","via":"b509","work":"AroraBarak2007"},
    ],
    "t|cc:valiant-vazirani": [
      {"source":"wikipedia","url":"https://en.wikipedia.org/wiki/Valiant%E2%80%93Vazirani_theorem#Proof_outline","title":"Valiant–Vazirani theorem","lang":"en","accessed":"2026-11-25","extent":"outline","loc":"section Proof outline","via":"index","note":"proof section, not checked"},
    ],
    "t|co:binomial-identities": [
      {"source":"proofwiki","url":"https://proofwiki.org/wiki/Pascal%27s_Rule","title":"Pascal's Rule","authors":"ProofWiki contributors","year":2025,"lang":"en","accessed":"2026-11-19","proof":"co:binomial-identities/counting-subsets","extent":"complete","loc":"section 'Combinatorial Proof'","quote":"Suppose you were a member of a club with","via":"b509"},
    ],
    "t|co:conditional-ruzsa-distance-formula": [
      {"source":"teorth-github-io","url":"https://teorth.github.io/pfr/blueprint.pdf","title":"PFR Blueprint","authors":"Terence Tao","year":2023,"lang":"en","accessed":"2026-11-23","proof":"co:conditional-ruzsa-distance-formula/expanding-the-definitions","extent":"complete","loc":"3 Entropic Ruzsa calculus, Lemma 3.20 (sect0003.html#cond-dist-alt)","via":"b509","work":"PFR-Blueprint2023"},
    ],
    "t|co:entropic-100-percent-inverse-theorem": [
      {"source":"teorth-github-io","url":"https://teorth.github.io/pfr/blueprint.pdf","title":"PFR Blueprint","authors":"Terence Tao","year":2023,"lang":"en","accessed":"2026-11-23","proof":"co:entropic-100-percent-inverse-theorem/independence-of-the-difference","extent":"complete","loc":"4 The 100% version of PFR, Lemma 4.5 (sect0004.html#lem:100pc-self)","via":"b509","work":"PFR-Blueprint2023"},
    ],
    "t|co:entropic-polynomial-freiman-ruzsa": [
      {"source":"teorth-github-io","url":"https://teorth.github.io/pfr/blueprint.pdf","title":"PFR Blueprint","authors":"Terence Tao","year":2023,"lang":"en","accessed":"2026-11-23","proof":"co:entropic-polynomial-freiman-ruzsa/tau-minimizer-gowers","extent":"complete","loc":"6 Entropy version of PFR, Theorem 6.24 (sect0006.html#entropy-pfr)","via":"b509","work":"PFR-Blueprint2023"},
    ],
    "t|co:entropic-ruzsa-triangle-inequality": [
      {"source":"teorth-github-io","url":"https://teorth.github.io/pfr/blueprint.pdf","title":"PFR Blueprint","authors":"Terence Tao","year":2023,"lang":"en","accessed":"2026-11-23","proof":"co:entropic-ruzsa-triangle-inequality/submodularity-given-the-difference","extent":"complete","loc":"3 Entropic Ruzsa calculus, Lemma 3.18 (sect0003.html#ruzsa-triangle)","via":"b509","work":"PFR-Blueprint2023"},
    ],
    "t|co:inclusion-exclusion": [
      {"source":"whitman-edu","url":"https://whitman.edu/mathematics/cgt_online/cgt.pdf","title":"An Introduction to Combinatorics and Graph Theory","authors":"David Guichard","year":2025,"lang":"en","accessed":"2026-11-19","proof":"co:inclusion-exclusion/counting-each-element","extent":"complete","loc":"§2.1, p. 46–47 (proof of Theorem 2.1.2)","quote":"We need to show that each element of","via":"b509","work":"Guichard2025"},
      {"source":"math-mit-edu","url":"https://math.mit.edu/~rstan/ec/ec1.pdf","title":"Enumerative Combinatorics, Volume 1, second edition","authors":"Richard P. Stanley","year":2011,"lang":"en","accessed":"2026-11-19","proof":"co:inclusion-exclusion/moebius-inversion-boolean","extent":"complete","loc":"§3.7, Proposition 3.7.1 with proof, p. 303; §3.8, Proposition 3.8.2 and Example 3.8.3, p. 305–306; §2.1, p. 223–224","quote":"Let P = Bn, the boolean algebra of rank n.","via":"b509"},
    ],
    "t|co:kepler-conjecture": [
      {"source":"arxiv","url":"https://arxiv.org/abs/math/9811078","title":"The Kepler Conjecture","authors":"Thomas C. Hales","year":2002,"lang":"en","accessed":"2026-11-25","proof":"co:kepler-conjecture/hales-ferguson","extent":"complete","loc":"Section 1 (Theorem 1.1 and the structure of the proof), Sections 2-15 (tame plane graphs, linear programs, branch and bound), final deduction p. 32","quote":"We present the final part of the proof of the Kepler","via":"agent","note":"Final paper of the series math/9811071 to math/9811078 (Sphere Packings I-VI and Ferguson); cites the earlier parts with exact references and relies on computer calculations (very long proof)."},
    ],
    "t|co:pigeonhole-principle": [
      {"source":"proofwiki","url":"https://proofwiki.org/wiki/Dirichlet%27s_Box_Principle#Proof","title":"Dirichlet's Box Principle","lang":"en","accessed":"2026-11-25","proof":"co:pigeonhole-principle/induction-on-the-number","extent":"complete","loc":"section Proof","quote":"Aiming for a contradiction, suppose no subset","via":"agent","note":"Stated for a partition of a finite set into k parts (the fibres of a map); the proof assumes every part is small and sums the sizes of the parts, the argument of our proof."},
    ],
    "t|co:polynomial-freiman-ruzsa": [
      {"source":"arxiv","url":"https://arxiv.org/abs/2311.05762","title":"On a conjecture of Marton","authors":"W. T. Gowers, Ben Green, Freddie Manners, Terence Tao","year":2023,"lang":"en","accessed":"2026-11-23","proof":"co:polynomial-freiman-ruzsa/entropic-ruzsa-distance-gowers","extent":"complete","loc":"p. 2","via":"b509","work":"GowersGreenMannersTao2023"},
      {"source":"teorth-github-io","url":"https://teorth.github.io/pfr/blueprint","title":"PFR Blueprint","authors":"Terence Tao","year":2023,"lang":"en","accessed":"2026-11-23","proof":"co:polynomial-freiman-ruzsa/entropic-lean-blueprint","extent":"complete","loc":"7 Proof of PFR, Theorem 7.3 (sect0007.html#pfr)","via":"b509","work":"PFR-Blueprint2023"},
    ],
    "t|co:ramsey-theorem": [
      {"source":"proofwiki","url":"https://proofwiki.org/wiki/Ramsey%27s_Theorem","title":"Ramsey's Theorem","authors":"ProofWiki contributors","year":2024,"lang":"en","accessed":"2026-11-19","proof":"co:ramsey-theorem/induction-with-binomial-bound","extent":"complete","loc":"section 'Proof' with subsections 'Proof for Two Colors' and 'Proof for More than Two Colors'","quote":"First we prove Ramsey's Theorem for the 2-color case, by induction on","via":"b509"},
      {"source":"math-uni-hamburg-de","url":"https://math.uni-hamburg.de/home/schacht/lnotes/Ramsey.pdf","title":"Ramsey Theory. Lecture Notes","authors":"Mathias Schacht","year":2011,"lang":"en","accessed":"2026-11-22","proof":"co:ramsey-theorem/induction-with-binomial-bound","extent":"complete","loc":"§2.2.2.1, proof of Theorem 2.2 for k = 2 (r colours), p. 10–11 (file p. 16–17); Theorem 2.3 (i), binomial bound, p. 15–16 (file p. 21–22)","quote":"We proceed by induction on","via":"agent","note":"Complete: induction on the sum of the parameters for any number of colours via the monochromatic neighbourhoods of a vertex, and the binomial bound by Pascal's rule. Lecture notes on the author's university page; the preface says much of the material is taken from Graham, Rothschild and Spencer. §2.5 also treats the infinite version."},
      {"source":"math-ias-edu","url":"https://math.ias.edu/~lurie/155notes/lecture25.pdf","title":"Math 155 (Lecture 25)","authors":"Jacob Lurie","year":2011,"lang":"en","accessed":"2026-11-22","proof":"co:ramsey-theorem/induction-with-binomial-bound","extent":"complete","loc":"proof of Theorem 3, Remark 9 and Proposition 11 (p. 1–2); Theorem 15 (several colours) with proof (p. 3)","quote":"We proceed by induction on m and n. If m or","via":"agent","note":"Complete: two-colour recursion R(m,n) ≤ R(m−1,n) + R(m,n−1), the binomial bound by induction, and the several-colour case by the same neighbourhood argument."},
      {"source":"wikipedia","url":"https://en.wikipedia.org/wiki/Ramsey%27s_theorem#Proof","title":"Ramsey's theorem","authors":"Wikipedia contributors","year":2026,"lang":"en","accessed":"2026-11-22","proof":"co:ramsey-theorem/induction-with-binomial-bound","extent":"complete","loc":"section 'Proof': '2-colour case' (Lemma 1) and 'Case of more colours' (Lemma 2); binomial bound stated in 'Asymptotics'","quote":"Consider a complete graph on R(r − 1, s) + R(r, s − 1) vertices","via":"agent","note":"Complete: Lemma 1 carries out the recursion (second case analogous), Lemma 2 reduces r colours to two by merging colours; the binomial bound is a direct induction from the recursion, stated in the section Asymptotics. The sections Infinite graphs and Infinite version implies the finite also deduce the finite theorem from the infinite one."},
      {"source":"gwern-net","url":"https://gwern.net/doc/math/1930-ramsey.pdf","title":"On a problem of formal logic","authors":"F. P. Ramsey","year":1930,"lang":"en","accessed":"2026-11-19","proof":"co:ramsey-theorem/ramsey-1930","extent":"complete","loc":"p. 267–270 (file p. 4–7): proof of Theorem C by induction on r and the extension to μ classes","quote":"The proof of Theorem C must be performed by mathematical in","via":"b509"},
      {"source":"math-ias-edu","url":"https://math.ias.edu/~lurie/155notes/lecture26.pdf","title":"Math 155 (Lecture 26)","authors":"Jacob Lurie","year":2011,"lang":"en","accessed":"2026-11-22","proof":"co:ramsey-theorem/ramsey-1930","extent":"complete","loc":"Theorem 1 (infinite version, graphs) with proof and Theorem 5 (n-element subsets) with proof, p. 1–2; Theorem 7 (finite version) with proof by a compactness argument, p. 2–3","quote":"Choose a vertex v0 ∈ G. There are infinitely many vertices","via":"agent","note":"Complete: successive choice of vertices with the infinite pigeonhole principle for the infinite version, then the finite version by contradiction from surjective maps of bad colourings (König-type argument), also rephrased with Tychonoff's theorem."},
      {"source":"wikipedia","url":"https://en.wikipedia.org/wiki/Ramsey's_theorem#Proof","title":"Ramsey's theorem","lang":"en","accessed":"2026-11-22","extent":"outline","loc":"section Proof","via":"index","note":"proof section, not checked"},
      {"source":"proofwiki","url":"https://proofwiki.org/wiki/Ramsey's_Theorem#Proof","title":"Ramsey's Theorem","lang":"en","accessed":"2026-11-22","extent":"outline","loc":"section Proof","via":"index","note":"proof section, not checked"},
      {"source":"mathworld","url":"https://mathworld.wolfram.com/RamseysTheorem.html","title":"Ramsey's Theorem","lang":"en","accessed":"2026-11-22","extent":"statement","via":"index"},
      {"source":"planetmath","url":"https://planetmath.org/RamseysTheorem","title":"Ramsey’s theorem","lang":"en","accessed":"2026-11-22","extent":"statement","via":"index"},
    ],
    "t|co:ruzsa-covering-lemma": [
      {"source":"teorth-github-io","url":"https://teorth.github.io/pfr/blueprint.pdf","title":"PFR Blueprint","authors":"Terence Tao","year":2023,"lang":"en","accessed":"2026-11-23","proof":"co:ruzsa-covering-lemma/maximal-disjoint-translates","extent":"complete","loc":"7 Proof of PFR, Lemma 7.1 (sect0007.html#ruz-cov)","via":"b509","work":"PFR-Blueprint2023"},
    ],
    "t|co:szemeredi-theorem": [
      {"source":"dpmms-cam-ac-uk","url":"https://dpmms.cam.ac.uk/~wtg10/sz898.dvi","title":"A new proof of Szemerédi's theorem","authors":"W. T. Gowers","year":2001,"lang":"en","accessed":"2026-11-19","proof":"co:szemeredi-theorem/gowers-norms-gowers","extent":"complete","loc":"§§2–18, p. 4–126; final argument in the proof of Theorem 18.6, p. 125–126","quote":"Therefore, Corollary 3.6 implies the","via":"b509"},
      {"source":"ams-org","url":"https://ams.org/journals/bull/1982-07-03/S0273-0979-1982-15052-2/S0273-0979-1982-15052-2.pdf","title":"The ergodic theoretical proof of Szemerédi's theorem","authors":"H. Furstenberg, Y. Katznelson, D. Ornstein","year":1982,"lang":"en","accessed":"2026-11-19","proof":"co:szemeredi-theorem/ergodic-proof-furstenberg","extent":"complete","loc":"§§1–10, p. 528–552","quote":"We inherit the translation from Z as the","via":"b509","work":"FurstenbergKatznelsonOrnstein1982"},
    ],
    "t|ct:beck-monadicity": [
      {"source":"wikipedia","url":"https://en.wikipedia.org/wiki/Beck's_monadicity_theorem","title":"Beck's monadicity theorem","lang":"en","accessed":"2026-11-25","extent":"statement","via":"index"},
    ],
    "t|ct:bruguieres-modularity": [
      {"source":"wikipedia","url":"https://en.wikipedia.org/wiki/Brugui%C3%A8res_modularity_theorem","title":"Bruguières modularity theorem","lang":"en","accessed":"2026-11-25","extent":"statement","via":"index"},
    ],
    "t|ct:diaconescu-theorem": [
      {"source":"wikipedia","url":"https://en.wikipedia.org/wiki/Diaconescu's_theorem#Proof_of_the_lemma","title":"Diaconescu's theorem","lang":"en","accessed":"2026-11-25","extent":"outline","loc":"section Proof of the lemma","via":"index","note":"proof section, not checked"},
    ],
    "t|ct:five-lemma": [
      {"source":"wikipedia","url":"https://en.wikipedia.org/wiki/Five_lemma#Proof","title":"Five lemma","lang":"en","accessed":"2026-11-25","extent":"outline","loc":"section Proof","via":"index","note":"proof section, not checked"},
    ],
    "t|ct:four-lemma": [
      {"source":"wikipedia","url":"https://en.wikipedia.org/wiki/Five_lemma#Proof","title":"Five lemma","lang":"en","accessed":"2026-11-25","extent":"outline","loc":"section Proof","via":"index","note":"proof section, not checked"},
    ],
    "t|ct:freyd-adjoint-functor-theorem": [
      {"source":"wikipedia","url":"https://en.wikipedia.org/wiki/Adjoint_functors","title":"Adjoint functors","lang":"en","accessed":"2026-11-25","extent":"statement","via":"index"},
    ],
    "t|ct:freyd-mitchell-embedding": [
      {"source":"wikipedia","url":"https://en.wikipedia.org/wiki/Mitchell's_embedding_theorem#Sketch_of_the_proof","title":"Mitchell's embedding theorem","lang":"en","accessed":"2026-11-25","extent":"outline","loc":"section Sketch of the proof","via":"index","note":"proof section, not checked"},
    ],
    "t|ct:fundamental-theorem-topos-theory": [
      {"source":"wikipedia","url":"https://en.wikipedia.org/wiki/Fundamental_theorem_of_topos_theory","title":"Fundamental theorem of topos theory","lang":"en","accessed":"2026-11-25","extent":"statement","via":"index"},
    ],
    "t|ct:gabriel-popescu": [
      {"source":"wikipedia","url":"https://en.wikipedia.org/wiki/Gabriel%E2%80%93Popescu_theorem","title":"Gabriel–Popescu theorem","lang":"en","accessed":"2026-11-25","extent":"statement","via":"index"},
    ],
    "t|ct:joyal-model-structure": [
      {"source":"wikipedia","url":"https://en.wikipedia.org/wiki/Joyal_model_structure","title":"Joyal model structure","lang":"en","accessed":"2026-11-25","extent":"statement","via":"index"},
    ],
    "t|ct:lawvere-fixed-point": [
      {"source":"wikipedia","url":"https://en.wikipedia.org/wiki/Lawvere's_fixed-point_theorem","title":"Lawvere's fixed-point theorem","lang":"en","accessed":"2026-11-25","extent":"statement","via":"index"},
    ],
    "t|ct:mac-lane-strictification": [
      {"source":"wikipedia","url":"https://en.wikipedia.org/wiki/Mac_Lane's_coherence_theorem#Proof_sketch","title":"Mac Lane's coherence theorem","lang":"en","accessed":"2026-11-25","extent":"outline","loc":"section Proof sketch","via":"index","note":"proof section, not checked"},
    ],
    "t|ct:small-object-argument": [
      {"source":"wikipedia","url":"https://en.wikipedia.org/wiki/Small_object_argument#Proof","title":"Small object argument","lang":"en","accessed":"2026-11-25","extent":"outline","loc":"section Proof","via":"index","note":"proof section, not checked"},
    ],
    "t|ct:snake-lemma": [
      {"source":"wikipedia","url":"https://en.wikipedia.org/wiki/Snake_lemma","title":"Snake lemma","lang":"en","accessed":"2026-11-25","extent":"statement","via":"index"},
      {"source":"mathworld","url":"https://mathworld.wolfram.com/SnakeLemma.html","title":"Snake Lemma","lang":"en","accessed":"2026-11-25","extent":"statement","via":"index"},
    ],
    "t|ct:splitting-lemma": [
      {"source":"wikipedia","url":"https://en.wikipedia.org/wiki/Splitting_lemma#Proof_for_the_category_of_abelian_groups","title":"Splitting lemma","lang":"en","accessed":"2026-11-25","extent":"outline","loc":"section Proof for the category of abelian groups","via":"index","note":"proof section, not checked"},
    ],
    "t|ct:tannaka-duality": [
      {"source":"wikipedia","url":"https://en.wikipedia.org/wiki/Tannaka%E2%80%93Krein_duality","title":"Tannaka–Krein duality","lang":"en","accessed":"2026-11-25","extent":"statement","via":"index"},
    ],
    "t|ct:yoneda-lemma": [
      {"source":"stacks","url":"https://stacks.math.columbia.edu/tag/001P","title":"Lemma 4.3.5 (Tag 001P): Yoneda lemma","authors":"The Stacks project authors","year":2026,"lang":"en","accessed":"2026-11-18","proof":"ct:yoneda-lemma/standard","extent":"complete","loc":"Tag 001P, Proof","quote":"For the first statement, just take","via":"b509","work":"Stacks001P"},
      {"source":"arxiv","url":"https://arxiv.org/abs/1912.10642","title":"Notes on Category Theory with examples from basic mathematics","authors":"Paolo Perrone","year":2021,"lang":"en","accessed":"2026-11-22","proof":"ct:yoneda-lemma/standard","extent":"complete","loc":"Lemma 2.2.1, Section 2.2.1 Proof of the Yoneda lemma, pp. 73-74","quote":"Proof of bijectivity. First of all, let","via":"agent","note":"Proves the presheaf version: bijectivity by injectivity and surjectivity of evaluation at the identity, then naturality in the object and in the presheaf; complete because every step is carried out, the naturality in the presheaf by the definition of vertical composition. arXiv v7, unrevised version of February 2021; extended into the book Starting Category Theory (World Scientific 2024)."},
      {"source":"arxiv","url":"https://arxiv.org/abs/1612.09375","title":"Basic Category Theory","authors":"Tom Leinster","year":2014,"lang":"en","accessed":"2026-11-22","proof":"ct:yoneda-lemma/standard","extent":"complete","loc":"Section 4.2, Theorem 4.2.1 and 'Proof of the Yoneda lemma', pp. 95-98 (file pp. 104-107)","quote":"We have to define, for each A and X, a","via":"agent","note":"Presheaf version exactly as in our statement; bijection and naturality in A and X carried out in full. For naturality it cites Lemma 1.3.11 (a natural transformation with invertible components is an isomorphism) and Exercise 1.3.29 (naturality in a pair of variables is equivalent to naturality in each variable separately), a standard fact. arXiv version under CC BY-NC-SA 4.0 by agreement with Cambridge University Press."},
      {"source":"webhomes-maths-ed-ac-uk","url":"https://webhomes.maths.ed.ac.uk/~tl/bct/bct_4_2.pdf","title":"Basic Category Theory, Section 4.2 'The Yoneda lemma'","authors":"Tom Leinster","year":2014,"lang":"en","accessed":"2026-11-22","proof":"ct:yoneda-lemma/standard","extent":"complete","loc":"Theorem 4.2.1, proof pp. 95–98 (file pp. 3–6)","quote":"We have to define, for each A and X, a","via":"agent","note":"Carries out the bijection and its naturality in A and in X separately; Lemma 1.3.11 and Exercise 1.3.29 are used only to reduce to one direction of the bijection and to joint naturality in the pair, which our statement does not need. Chapter of the book offered on the author's page."},
      {"source":"wikipedia","url":"https://en.wikipedia.org/wiki/Yoneda_lemma#Proof","title":"Yoneda lemma","lang":"en","accessed":"2026-11-22","extent":"outline","loc":"section Proof","via":"index","note":"proof section, not checked"},
      {"source":"proofwiki","url":"https://proofwiki.org/wiki/Yoneda_Lemma","title":"Yoneda Lemma","lang":"en","accessed":"2026-11-22","extent":"statement","via":"index"},
    ],
    "t|cv:brachistochrone-cycloid": [
      {"source":"proofwiki","url":"https://proofwiki.org/wiki/Brachistochrone_is_Cycloid","title":"Brachistochrone is Cycloid","authors":"ProofWiki contributors","year":2025,"lang":"en","accessed":"2026-11-18","proof":"cv:brachistochrone-cycloid/beltrami-identity","extent":"outline","loc":"section Proof 2","quote":"Throughout this proof, we use the standard alignment of coordinate axes","via":"b509","note":"Not complete according to B0: The proof derives the first integral F - y'F_y' = c and solves it for a cycloid, but it does not show that the cycloid is a minimum; no field of extremals is constructed."},
      {"source":"proofwiki","url":"https://proofwiki.org/wiki/Brachistochrone_is_Cycloid","title":"Brachistochrone is Cycloid","authors":"ProofWiki contributors","year":2025,"lang":"en","accessed":"2026-11-18","proof":"cv:brachistochrone-cycloid/snell-s-law-johann-bernoulli","extent":"outline","loc":"section Proof 1","quote":"Here, we invoke a generalization of the Snell-Descartes Law","via":"b509","note":"Not complete according to B0: The proof assumes without proof that a continuous generalization of the Snell-Descartes law sin(alpha)/v = const holds along the fastest curve."},
      {"source":"arxiv","url":"https://arxiv.org/abs/1001.2181","title":"A Detailed Analysis of the Brachistochrone Problem","authors":"R. Coleman","year":2010,"lang":"en","accessed":"2026-11-25","extent":"complete","loc":"Sections 1-7: Euler-Lagrange equation for the improper integral (Section 3), Beltrami equation (Section 4), the cycloid (Sections 5-6), Theorem 7.1 (unique minimum), pp. 1-12","quote":"The aim of this article is to give a thorough and detailed approach to the brachistochrone problem","via":"agent","note":"Uses the Beltrami equation, but shows minimality by convexity (Proposition 3.1) after a change of variables, not by a field of cycloids; therefore entered for the statement."},
    ],
    "t|cv:de-giorgi-nash": [
      {"source":"arxiv","url":"https://arxiv.org/abs/2301.01564","title":"Regularity Theory for Elliptic PDE","authors":"Xavier Fernández-Real, Xavier Ros-Oton","year":2022,"lang":"en","accessed":"2026-11-18","proof":"cv:de-giorgi-nash/holder-continuity-of-weak","extent":"complete","loc":"Sections 3.2-3.4, pp. 75-95 (file pp. 81-101)","quote":"This is the weak formulation of","via":"b509","work":"FernandezRealRosOton2022"},
    ],
    "t|cv:euler-lagrange-equation-theorem": [
      {"source":"webhomes-maths-ed-ac-uk","url":"https://webhomes.maths.ed.ac.uk/~jmf/Teaching/Lectures/CoV.pdf","title":"Brief notes on the calculus of variations","authors":"José Figueroa-O'Farrill","lang":"en","accessed":"2026-11-18","proof":"cv:euler-lagrange-equation-theorem/integration-by-parts-lagrange","extent":"complete","loc":"Section 5, p. 6, with Theorem 1 in Section 4, pp. 4-5","quote":"Differentiating under the integral sign, we find","via":"b509","work":"FigueroaOFarrillCoV"},
      {"source":"mccuan-math-gatech-edu","url":"https://mccuan.math.gatech.edu/courses/7581/notes/lecture3.pdf","title":"Math 7581 Calculus of Variations, lecture notes, Sections 1.3-1.4","authors":"John McCuan","year":2018,"lang":"en","accessed":"2026-11-18","proof":"cv:euler-lagrange-equation-theorem/integrated-form-du-bois","extent":"complete","loc":"Section 1.4, pp. 32-33 (lecture3.pdf, file pp. 5-6)","quote":"This result follows, essentially, from integrating by parts in the condition for weak extremals","via":"b509"},
    ],
    "t|cv:noether-theorem-lagrangian": [
      {"source":"webhomes-maths-ed-ac-uk","url":"https://webhomes.maths.ed.ac.uk/~jmf/Teaching/Lectures/CoV.pdf","title":"Brief notes on the calculus of variations","authors":"José Figueroa-O'Farrill","lang":"en","accessed":"2026-11-18","proof":"cv:noether-theorem-lagrangian/differentiating-the-invariance","extent":"complete","loc":"Section 9, pp. 11-12 (Lemma 1 and proof of Theorem 2)","quote":"Taking the derivative with respect to s, we obtain","via":"b509","work":"FigueroaOFarrillCoV"},
      {"source":"people-math-ethz-ch","url":"https://people.math.ethz.ch/~acannas/Papers/lsg.pdf","title":"Lectures on Symplectic Geometry","authors":"Ana Cannas da Silva","year":2006,"lang":"en","accessed":"2026-11-18","proof":"cv:noether-theorem-lagrangian/hamiltonian-form","extent":"outline","loc":"Section 24.1, p. 147 (file p. 155)","quote":"be the hamiltonian vector field of","via":"b509","note":"Not complete according to B0: The proof of Theorem 24.1 is a one-line computation with the moment map that is carried out."},
    ],
    "t|de:atiyah-singer-index-theorem": [
      {"source":"arxiv","url":"https://arxiv.org/abs/math/0504555","title":"K-Theory and Elliptic Operators","authors":"Gregory D. Landweber","year":2005,"lang":"en","accessed":"2026-11-19","proof":"de:atiyah-singer-index-theorem/k-theoretic-proof-by-embedding","extent":"outline","loc":"§3, p. 23–31 (§3.1 axioms for the topological index, §3.2 pseudo-differential operators, §3.3 analytical index, §3.4 verification of the axioms)","quote":"It follows immediately from our construction of the topological index that it satisfies the following","via":"b509","note":"Not complete according to B0: Key analytic facts are cited from Atiyah–Singer [10] without proof (a footnote in §3.3 says a step 'is not at all an immediate conclusion. See [10, §5]'), and the Thom isomorphism is only sketched."},
      {"source":"web-ma-utexas-edu","url":"https://web.ma.utexas.edu/users/dafr/DiracNotes.pdf","title":"Geometry of Dirac Operators (preliminary version)","authors":"Daniel S. Freed","year":1987,"lang":"en","accessed":"2026-11-19","proof":"de:atiyah-singer-index-theorem/heat-equation-proof","extent":"outline","loc":"§§3–5 (file p. 45–90): §4 heat equation and asymptotic expansion, §5.1–5.4 chirality, Atiyah–Bott formula, Mehler's formula, scaling argument; §5.5 generalized Dirac operators","quote":"On an even dimensional spin manifold the spinor fields decompose into two types","via":"b509","note":"Not complete according to B0: The notes call themselves 'still fairly rough in a few places'; key algebraic facts are left as exercises (Exercises 2.1.58, 2.1.59, 4.4.22 are relied on), and §5.5 on generalized Dirac operators is 'a guided set of exercises'."},
      {"source":"arxiv","url":"https://arxiv.org/abs/2107.03557","title":"The Atiyah–Singer index theorem","authors":"Daniel S. Freed","year":2021,"lang":"en","accessed":"2026-11-19","proof":"de:atiyah-singer-index-theorem/cobordism-proof","extent":"outline","loc":"§4.2, p. 16–17 (sketch of the cobordism proof)","quote":"In the remainder of this section we sketch the main ideas which enter the proof of Theorem 4.9.","via":"b509","note":"Not complete according to B0: The survey says 'In the remainder of this section we sketch the main ideas which enter the proof of Theorem 4.9'."},
    ],
    "t|de:de-giorgi-nash-moser": [
      {"source":"arxiv","url":"https://arxiv.org/abs/2301.01564","title":"Regularity Theory for Elliptic PDE","authors":"Xavier Fernández-Real, Xavier Ros-Oton","year":2022,"lang":"en","accessed":"2026-11-19","proof":"de:de-giorgi-nash-moser/de-giorgi-s-iteration-on-level","extent":"complete","loc":"§3.3, p. 81–93 (file p. 87–99)","quote":"General ideas of the proof. We will follow the approach of De Giorgi.","via":"b509","work":"FernandezRealRosOton2022"},
      {"source":"math-mcgill-ca","url":"https://math.mcgill.ca/gantumur/math581w12/downloads/regularity.pdf","title":"The Moser-Harnack inequality and its applications to regularity results of de Giorgi, Nash, and Moser","authors":"Spencer Frei","year":2012,"lang":"en","accessed":"2026-11-19","proof":"de:de-giorgi-nash-moser/moser-iteration-and-harnack","extent":"complete","loc":"§3, p. 3–12 (Theorems 1 and 2 with Lemmas 1–5) and §4, proof of Theorem 5, p. 12–14","quote":"We can now begin with the proofs of Theorems 1 and 2.","via":"b509"},
      {"source":"arxiv","url":"https://arxiv.org/abs/1606.02551","title":"The masterpieces of John Forbes Nash Jr., Chapter 4 (Parabolic regularity)","authors":"Camillo De Lellis","year":2017,"lang":"en","accessed":"2026-11-19","proof":"de:de-giorgi-nash-moser/nash-s-moment-and-entropy","extent":"complete","loc":"§§4.2–4.9, p. 68–95 (a priori estimate Theorem 4.2.1 in §§4.3–4.7, Theorem 4.1.3 in §4.8, Theorem 4.1.5 in §4.9)","quote":"Most of the chapter will be dedicated to Nash's proof of Theorem 4.1.3","via":"b509"},
    ],
    "t|de:hilbert-16th-problem": [
      {"source":"github-com","url":"https://github.com/openai/math/blob/main/preprints/uniform-bounds-for-planar-polynomial-limit-cycles-September-24-2026/uniform-bounds-for-planar-polynomial-limit-cycles-September-24-2026.pdf","title":"Uniform bounds for planar polynomial limit cycles","authors":"OpenAI","year":2026,"lang":"en","accessed":"2026-11-19","proof":"de:hilbert-16th-problem/ai-uniform-bounds","extent":"complete","loc":"§§2–11, p. 7–158; 'Proof of Theorem 1.1' on p. 158","quote":"Fix d. For every word w of Theorem 11.4","via":"b509"},
    ],
    "t|de:picard-lindelof": [
      {"source":"proofwiki","url":"https://proofwiki.org/wiki/Picard%27s_Existence_Theorem","title":"Picard's Existence Theorem","authors":"ProofWiki contributors","year":2026,"lang":"en","accessed":"2026-11-19","proof":"de:picard-lindelof/picard-iteration","extent":"complete","loc":"section 'Proof 2' (subsections 'The curve lies in the rectangle', 'Existence', 'Uniqueness')","quote":"The theorem contains more variables","via":"b509"},
      {"source":"proofwiki","url":"https://proofwiki.org/wiki/Picard%27s_Existence_Theorem","title":"Picard's Existence Theorem","authors":"ProofWiki contributors","year":2026,"lang":"en","accessed":"2026-11-19","proof":"de:picard-lindelof/successive-approximations","extent":"complete","loc":"section 'Proof 1' (five subsections up to 'Uniqueness of Solution')","quote":"There are five main steps, as follows:","via":"b509"},
    ],
    "t|de:poisson-integral-formula": [
      {"source":"pi-math-cornell-edu","url":"https://pi.math.cornell.edu/~hatcher/VBKT/VB.pdf","title":"Vector Bundles and K-Theory","authors":"Allen Hatcher","year":2017,"lang":"en","accessed":"2026-11-24","proof":"de:poisson-integral-formula/green-s-function-by-reflection","extent":"complete","loc":"p. 44 (file p. 48)","via":"b509","work":"Hatcher2017VBKT"},
    ],
    "t|dio:abc-conjecture": [
      {"source":"kurims-kyoto-u-ac-jp","url":"https://kurims.kyoto-u.ac.jp/~motizuki/Inter-universal%20Teichmuller%20Theory%20IV.pdf","title":"Inter-universal Teichmüller Theory IV: Log-volume Computations and Set-theoretic Foundations","authors":"Shinichi Mochizuki","year":2021,"lang":"en","accessed":"2026-11-19","proof":"dio:abc-conjecture/inter-universal-teichmuller","extent":"outline","loc":"Proof of Corollary 2.3, pp. 54-55 (file pp. 54-55)","quote":"One verifies immediately that the content of the statement of Corollary 2.3","via":"b509","note":"Not complete according to B0: The proof of Corollary 2.3 is carried out by reduction to [GenEll], Theorem 2.1, and Corollary 2.2, which rests on the cited main results of IUT I-III; the text admits no gap, although Scholze and Stix dispute the cited argument."},
      {"source":"wikipedia","url":"https://en.wikipedia.org/wiki/Abc_conjecture","title":"Abc conjecture","lang":"en","accessed":"2026-11-25","extent":"statement","via":"index"},
      {"source":"mathworld","url":"https://mathworld.wolfram.com/abcConjecture.html","title":"abc Conjecture","lang":"en","accessed":"2026-11-25","extent":"statement","via":"index"},
      {"source":"planetmath","url":"https://planetmath.org/abcconjecture","title":"ABC conjecture","lang":"en","accessed":"2026-11-25","extent":"statement","via":"index"},
    ],
    "t|dio:apery-theorem": [
      {"source":"ahhwuhu-github-io","url":"https://ahhwuhu.github.io/zeta_3_irrational/blueprint.pdf","title":"Irrationality of ζ(3)","authors":"Junqi Liu and Jujian Zhang","year":2024,"lang":"en","accessed":"2026-12-15","proof":"dio:apery-theorem/beukers-integrals-lean-blueprint","extent":"complete","loc":"2 Proof, Theorem 2.30 (sect0002.html#zeta_3_irrational)","via":"b509","work":"Zeta3-Blueprint2024"},
      {"source":"wikipedia","url":"https://en.wikipedia.org/wiki/Ap%C3%A9ry's_theorem#Apéry's_proof","title":"Apéry's theorem","lang":"en","accessed":"2026-11-25","extent":"outline","loc":"section Apéry's proof","via":"index","note":"proof section, not checked"},
    ],
    "t|dio:baker-theorem": [
      {"source":"warwick-ac-uk","url":"https://warwick.ac.uk/fac/sci/maths/people/staff/harper/bakernotes.pdf","title":"A version of Baker's theorem on linear forms in logarithms","authors":"Adam J. Harper","year":2010,"lang":"en","accessed":"2026-11-19","proof":"dio:baker-theorem/auxiliary-function-in-several","extent":"complete","loc":"Sections 2-5, pp. 3-7 (file pp. 3-7)","quote":"We now launch into the construction of the auxiliary function","via":"b509"},
      {"source":"wikipedia","url":"https://en.wikipedia.org/wiki/Baker's_theorem#Completion_of_the_proof","title":"Baker's theorem","lang":"en","accessed":"2026-11-25","extent":"outline","loc":"section Completion of the proof","via":"index","note":"proof section, not checked"},
    ],
    "t|dio:beal-conjecture": [
      {"source":"wikipedia","url":"https://en.wikipedia.org/wiki/Beal_conjecture","title":"Beal conjecture","lang":"en","accessed":"2026-11-25","extent":"statement","via":"index"},
      {"source":"mathworld","url":"https://mathworld.wolfram.com/BealsConjecture.html","title":"Beal's Conjecture","lang":"en","accessed":"2026-11-25","extent":"statement","via":"index"},
      {"source":"planetmath","url":"https://planetmath.org/bealconjecture","title":"Beal conjecture","lang":"en","accessed":"2026-11-25","extent":"statement","via":"index"},
    ],
    "t|dio:birch-odd-forms": [
      {"source":"wikipedia","url":"https://en.wikipedia.org/wiki/Birch's_theorem","title":"Birch's theorem","lang":"en","accessed":"2026-11-25","extent":"statement","via":"index"},
    ],
    "t|dio:blichfeldt-lemma": [
      {"source":"wikipedia","url":"https://en.wikipedia.org/wiki/Blichfeldt's_theorem#Statement_and_proof","title":"Blichfeldt's theorem","lang":"en","accessed":"2026-11-25","extent":"outline","loc":"section Statement and proof","via":"index","note":"proof section, not checked"},
    ],
    "t|dio:bombieri-schneider-lang": [
      {"source":"wikipedia","url":"https://en.wikipedia.org/wiki/Schneider%E2%80%93Lang_theorem#Proof","title":"Schneider–Lang theorem","lang":"en","accessed":"2026-11-25","extent":"outline","loc":"section Proof","via":"index","note":"proof section, not checked"},
    ],
    "t|dio:brahmagupta-identity": [
      {"source":"wikipedia","url":"https://en.wikipedia.org/wiki/Brahmagupta's_identity","title":"Brahmagupta's identity","lang":"en","accessed":"2026-11-25","extent":"statement","via":"index"},
    ],
    "t|dio:davenport-schmidt": [
      {"source":"wikipedia","url":"https://en.wikipedia.org/wiki/Davenport%E2%80%93Schmidt_theorem","title":"Davenport–Schmidt theorem","lang":"en","accessed":"2026-11-25","extent":"statement","via":"index"},
    ],
    "t|dio:dirichlet-simultaneous": [
      {"source":"wikipedia","url":"https://en.wikipedia.org/wiki/Dirichlet's_approximation_theorem#Method_of_proof","title":"Dirichlet's approximation theorem","lang":"en","accessed":"2026-11-25","extent":"outline","loc":"section Method of proof","via":"index","note":"proof section, not checked"},
    ],
    "t|dio:duffin-schaeffer": [
      {"source":"wikipedia","url":"https://en.wikipedia.org/wiki/Duffin%E2%80%93Schaeffer_theorem","title":"Duffin–Schaeffer theorem","lang":"en","accessed":"2026-11-25","extent":"statement","via":"index"},
    ],
    "t|dio:erdos-straus-conjecture": [
      {"source":"wikipedia","url":"https://en.wikipedia.org/wiki/Erd%C5%91s%E2%80%93Straus_conjecture","title":"Erdős–Straus conjecture","lang":"en","accessed":"2026-11-25","extent":"statement","via":"index"},
    ],
    "t|dio:euler-four-square-identity": [
      {"source":"wikipedia","url":"https://en.wikipedia.org/wiki/Euler's_four-square_identity#Proof_of_the_identity_using_quaternions","title":"Euler's four-square identity","lang":"en","accessed":"2026-11-25","extent":"outline","loc":"section Proof of the identity using quaternions","via":"index","note":"proof section, not checked"},
    ],
    "t|dio:faltings-product-theorem": [
      {"source":"wikipedia","url":"https://en.wikipedia.org/wiki/Faltings'_product_theorem","title":"Faltings' product theorem","lang":"en","accessed":"2026-11-25","extent":"statement","via":"index"},
    ],
    "t|dio:fermat-catalan-conjecture": [
      {"source":"wikipedia","url":"https://en.wikipedia.org/wiki/Fermat%E2%80%93Catalan_conjecture","title":"Fermat–Catalan conjecture","lang":"en","accessed":"2026-11-25","extent":"statement","via":"index"},
    ],
    "t|dio:fermat-last-theorem": [
      {"source":"math-mcgill-ca","url":"https://math.mcgill.ca/darmon/pub/Articles/Expository/05.DDT/paper.pdf","title":"Fermat's Last Theorem","authors":"Henri Darmon, Fred Diamond, Richard Taylor","year":1995,"lang":"en","accessed":"2026-11-19","proof":"dio:fermat-last-theorem/frey-curve-level-lowering","extent":"complete","loc":"Section 3.6 'Applications', paragraph 'Fermat's Last Theorem', p. 104 (file p. 104)","quote":"More precisely, suppose that there is a non-trivial solution to the Fermat","via":"b509","work":"DDT"},
      {"source":"arxiv","url":"https://arxiv.org/abs/math/9503219","title":"Galois representations and modular forms","authors":"Kenneth A. Ribet","year":1995,"lang":"en","accessed":"2026-11-22","proof":"dio:fermat-last-theorem/serre-s-modularity-conjecture","extent":"outline","loc":"Section 8 'Frey's construction', paragraph beginning 'To illustrate the force of Frey's construction', p. 17 (file p. 17)","quote":"To illustrate the force of Frey's construction, we now sketch","via":"agent","note":"Calls itself a sketch of the deduction of FLT from Serre's conjectures (Mazur irreducibility, unramified outside 2 and p, finite at p, Serre's recipe gives S_2(Γ0(2)) = 0); written in 1995 when Serre's conjecture was still open, so Khare–Wintenberger is not cited. Published in Bull. Amer. Math. Soc. 32 (1995), 375–402."},
      {"source":"arxiv","url":"https://arxiv.org/abs/2508.10362","title":"Understanding Fermat's Last Theorem's Proofs","authors":"Alex Qiu, Tanish Sarathy, Spencer Nicklin, Michael Sun","year":2025,"lang":"en","accessed":"2026-11-22","proof":"dio:fermat-last-theorem/serre-s-modularity-conjecture","extent":"outline","loc":"Section 4 'Outline of a modern Proof of FLT' and Section 4.1 'Serre's modularity Conjecture', p. 17 (file p. 17)","quote":"Everything up to the Frey curve and its mod P","via":"agent","note":"Calls itself an outline: three short points (the Frey curve as before; Serre shows that his conjecture implies the theorem through a cusp form of level 2 and weight 2; Khare and Wintenberger prove the conjecture). Expository paper by students (arXiv math.GM)."},
      {"source":"wikipedia","url":"https://en.wikipedia.org/wiki/Fermat's_Last_Theorem#Proofs_for_specific_exponents","title":"Fermat's Last Theorem","lang":"en","accessed":"2026-11-22","extent":"outline","loc":"section Proofs for specific exponents","via":"index","note":"proof section, not checked"},
      {"source":"wikipedia","url":"https://en.wikipedia.org/wiki/Wiles's_proof_of_Fermat's_Last_Theorem","title":"Wiles's proof of Fermat's Last Theorem","lang":"en","accessed":"2026-11-22","extent":"outline","loc":"section Wiles's proof of Fermat's Last Theorem","via":"index","note":"proof section, not checked"},
      {"source":"wikipedia","url":"https://en.wikipedia.org/wiki/Proof_of_Fermat's_Last_Theorem","title":"Proof of Fermat's Last Theorem","lang":"en","accessed":"2026-11-22","extent":"outline","loc":"section Proof of Fermat's Last Theorem","via":"index","note":"proof section, not checked"},
      {"source":"wikipedia","url":"https://en.wikipedia.org/wiki/Proof_of_Fermat's_Last_Theorem_for_specific_exponents","title":"Proof of Fermat's Last Theorem for specific exponents","lang":"en","accessed":"2026-11-22","extent":"outline","loc":"section Proof of Fermat's Last Theorem for specific exponents","via":"index","note":"proof section, not checked"},
      {"source":"proofwiki","url":"https://proofwiki.org/wiki/Fermat's_Last_Theorem","title":"Fermat's Last Theorem","lang":"en","accessed":"2026-11-22","extent":"statement","flag":"requires-proof","via":"index"},
      {"source":"mathworld","url":"https://mathworld.wolfram.com/FermatsLastTheorem.html","title":"Fermat's Last Theorem","lang":"en","accessed":"2026-11-22","extent":"statement","via":"index"},
    ],
    "t|dio:fermat-polygonal-number-theorem": [
      {"source":"wikipedia","url":"https://en.wikipedia.org/wiki/Fermat_polygonal_number_theorem","title":"Fermat polygonal number theorem","lang":"en","accessed":"2026-11-25","extent":"statement","via":"index"},
      {"source":"mathworld","url":"https://mathworld.wolfram.com/FermatsPolygonalNumberTheorem.html","title":"Fermat's Polygonal Number Theorem","lang":"en","accessed":"2026-11-25","extent":"statement","via":"index"},
    ],
    "t|dio:fermat-right-triangle-theorem": [
      {"source":"wikipedia","url":"https://en.wikipedia.org/wiki/Fermat's_right_triangle_theorem#Fermat's_proof","title":"Fermat's right triangle theorem","lang":"en","accessed":"2026-11-25","extent":"outline","loc":"section Fermat's proof","via":"index","note":"proof section, not checked"},
    ],
    "t|dio:fermat-two-squares": [
      {"source":"maths-gla-ac-uk","url":"https://maths.gla.ac.uk/~abartel/docs/binquad.pdf","title":"Binary quadratic forms (LMS Undergraduate Summer School)","authors":"Alex Bartel","year":2022,"lang":"en","accessed":"2026-11-19","proof":"dio:fermat-two-squares/reduction-theory-h-4-1","extent":"complete","loc":"Example 2.12, p. 6, completed by Example 3.6, p. 8 (file pp. 6-8)","quote":"We will soon show that all forms of discriminant -4 are equivalent to each other","via":"b509"},
      {"source":"mathweb-ucsd-edu","url":"https://mathweb.ucsd.edu/~jmckerna/Teaching/17-18/Spring/104C/l_3.pdf","title":"Math 104C, Lecture 3: Infinite Descent","authors":"James McKernan","year":2018,"lang":"en","accessed":"2026-11-19","proof":"dio:fermat-two-squares/zagier-s-one-sentence-proof","extent":"complete","loc":"Second proof of (3.1), 'Here is Zagier's proof', pp. 2-4 (file pp. 2-4)","quote":"Note that S is clearly finite","via":"b509"},
      {"source":"personal-science-psu-edu","url":"https://personal.science.psu.edu/rcv4/465s25/Class465-06.pdf","title":"Introduction to Number Theory, Chapter 6: Sums of squares (MATH 465 slides, class 06)","authors":"Robert C. Vaughan","year":2025,"lang":"en","accessed":"2026-11-19","proof":"dio:fermat-two-squares/thue-s-lemma","extent":"complete","loc":"slides 9-16 (file pp. 9-16); the half p = 1 mod 4 => sum of two squares builds up over slides 11-16 and is complete on slide 16","quote":"We give a proof due to Thue","via":"b509"},
      {"source":"kconrad-math-uconn-edu","url":"https://kconrad.math.uconn.edu/blurbs/ugradnumthy/Zinotes.pdf","title":"The Gaussian integers","authors":"Keith Conrad","lang":"en","accessed":"2026-11-19","proof":"dio:fermat-two-squares/gaussian-integers","extent":"complete","loc":"Proof of Theorem 9.6, p. 32 (file p. 32); proof of Theorem 8.1, pp. 24-25","quote":"To show (2) implies (3), we are going to show (2) implies p is composite","via":"b509","work":"ConradGaussianIntegers"},
      {"source":"plclark-github-io","url":"https://plclark.github.io/PeteLClark/Expositions/geometryofnumbers.pdf","title":"Geometry of numbers with applications to number theory","authors":"Pete L. Clark","year":2012,"lang":"en","accessed":"2026-11-19","proof":"dio:fermat-two-squares/minkowski-s-convex-body","extent":"complete","loc":"Proof of Theorem 15.5, p. 81 (file p. 81)","quote":"It remains to show: a prime p","via":"b509"},
      {"source":"wikipedia","url":"https://en.wikipedia.org/wiki/Fermat's_theorem_on_sums_of_two_squares#Proofs","title":"Fermat's theorem on sums of two squares","lang":"en","accessed":"2026-11-25","extent":"outline","loc":"section Proofs","via":"index","note":"proof section, not checked"},
      {"source":"mathworld","url":"https://mathworld.wolfram.com/Fermats4nPlus1Theorem.html","title":"Fermat's 4n+1 Theorem","lang":"en","accessed":"2026-11-25","extent":"statement","via":"index"},
      {"source":"planetmath","url":"https://planetmath.org/TheoremOnSumsOfTwoSquaresByFermat","title":"theorem on sums of two squares by Fermat","lang":"en","accessed":"2026-11-25","extent":"statement","via":"index"},
    ],
    "t|dio:flt-exponent-3": [
      {"source":"pitmonticone-github-io","url":"https://pitmonticone.github.io/FLT3/blueprint.pdf","title":"Fermat's Last Theorem for Exponent 3","authors":"Pietro Monticone","year":2024,"lang":"en","accessed":"2026-12-15","proof":"dio:flt-exponent-3/descent-in-the-eisenstein","extent":"complete","loc":"3 Fermat’s Last Theorem for Exponent 3, Theorem 3.66 (sect0004.html#thm:fermatLastTheoremThree)","via":"b509","work":"FLT3-Blueprint2024"},
    ],
    "t|dio:four-exponentials-conjecture": [
      {"source":"wikipedia","url":"https://en.wikipedia.org/wiki/Four_exponentials_conjecture","title":"Four exponentials conjecture","lang":"en","accessed":"2026-11-25","extent":"statement","via":"index"},
    ],
    "t|dio:gelfond-schneider": [
      {"source":"esaga-uni-duisburg-essen-de","url":"https://esaga.uni-duisburg-essen.de/f/lukas.pottmeyer/DioApp.pdf","title":"Diophantine Approximation","authors":"Lukas Pottmeyer","year":2022,"lang":"en","accessed":"2026-11-19","proof":"dio:gelfond-schneider/auxiliary-function-and-siegel","extent":"complete","loc":"Proof of Theorem 4.1.3, Section 4.1, pp. 119-123 (file pp. 125-129)","quote":"If all these elements are algebraic, there","via":"b509","work":"Pottmeyer2022"},
      {"source":"arxiv","url":"https://arxiv.org/abs/2105.05809","title":"The Exponential World","authors":"Garth Warner","year":2021,"lang":"en","accessed":"2026-11-19","proof":"dio:gelfond-schneider/special-case-of-schneider-lang","extent":"complete","loc":"§29, #3, p. 29-2 (file p. 230)","quote":"is closed under differentiation, thus in view of","via":"b509"},
      {"source":"wikipedia","url":"https://en.wikipedia.org/wiki/Gelfond%E2%80%93Schneider_theorem","title":"Gelfond–Schneider theorem","lang":"en","accessed":"2026-11-25","extent":"statement","via":"index"},
      {"source":"mathworld","url":"https://mathworld.wolfram.com/GelfondsTheorem.html","title":"Gelfond's Theorem","lang":"en","accessed":"2026-11-25","extent":"statement","via":"index"},
    ],
    "t|dio:hasse-minkowski": [
      {"source":"ocw-mit-edu","url":"https://ocw.mit.edu/courses/18-782-introduction-to-arithmetic-geometry-fall-2013/07649a23c61675ef75f12a8b77367e93_MIT18_782F13_lec11.pdf","title":"18.782 Introduction to Arithmetic Geometry, Lecture #11","authors":"Andrew V. Sutherland","year":2013,"lang":"en","accessed":"2026-11-19","proof":"dio:hasse-minkowski/serre-s-induction","extent":"complete","loc":"Proof of Theorem 11.12, pp. 4-5 (file pp. 4-5)","quote":"we only need to prove the reverse implication","via":"b509"},
      {"source":"jmilne-org","url":"https://jmilne.org/math/CourseNotes/CFT.pdf","title":"Class Field Theory (v4.03)","authors":"J. S. Milne","year":2020,"lang":"en","accessed":"2026-11-19","proof":"dio:hasse-minkowski/over-number-fields-with-hasse","extent":"complete","loc":"Proof of Theorem 3.5b, Chapter VIII, Section 3, p. 237 (file p. 246)","quote":"We prove this by induction on the number n of variables","via":"b509","work":"Milne2020CFT"},
      {"source":"plclark-github-io","url":"https://plclark.github.io/PeteLClark/Expositions/4400FULL.pdf","title":"Number Theory: A Contemporary Introduction","authors":"Pete L. Clark","lang":"en","accessed":"2026-11-19","proof":"dio:hasse-minkowski/three-variables-by-legendre","extent":"outline","loc":"Chapter 18, Section 2, pp. 226-228 (necessity of Legendre's conditions and descent proof of Theorem 18.5); Section 3, p. 228 (local-global restatement); Theorem 18.7 itself is not proved","quote":"Now we prove the sufficiency of the conditions of Theorem 18","via":"b509","note":"Not complete according to B0: Only forms in three variables are treated; Theorem 18.7 is stated without proof, the equivalence of Theorems 18.4 and 18.5 is left as an exercise, and the passage from local solvability to Legendre's conditions is only asserted."},
      {"source":"wikipedia","url":"https://en.wikipedia.org/wiki/Hasse%E2%80%93Minkowski_theorem","title":"Hasse–Minkowski theorem","lang":"en","accessed":"2026-11-25","extent":"statement","via":"index"},
      {"source":"mathworld","url":"https://mathworld.wolfram.com/Hasse-MinkowskiTheorem.html","title":"Hasse-Minkowski Theorem","lang":"en","accessed":"2026-11-25","extent":"statement","via":"index"},
      {"source":"planetmath","url":"https://planetmath.org/hasseminkowskitheorem","title":"Hasse-Minkowski theorem","lang":"en","accessed":"2026-11-25","extent":"statement","via":"index"},
    ],
    "t|dio:hurwitz-approximation": [
      {"source":"wikipedia","url":"https://en.wikipedia.org/wiki/Hurwitz's_theorem_(number_theory)","title":"Hurwitz's theorem (number theory)","lang":"en","accessed":"2026-11-25","extent":"statement","via":"index"},
    ],
    "t|dio:jacobi-four-squares": [
      {"source":"wikipedia","url":"https://en.wikipedia.org/wiki/Jacobi's_four-square_theorem#Proof","title":"Jacobi's four-square theorem","lang":"en","accessed":"2026-11-25","extent":"outline","loc":"section Proof","via":"index","note":"proof section, not checked"},
    ],
    "t|dio:kaplansky-quadratic-forms": [
      {"source":"wikipedia","url":"https://en.wikipedia.org/wiki/Kaplansky's_theorem_on_quadratic_forms#Proof","title":"Kaplansky's theorem on quadratic forms","lang":"en","accessed":"2026-11-25","extent":"outline","loc":"section Proof","via":"index","note":"proof section, not checked"},
    ],
    "t|dio:khintchine-theorem": [
      {"source":"wikipedia","url":"https://en.wikipedia.org/wiki/Diophantine_approximation","title":"Diophantine approximation","lang":"en","accessed":"2026-11-25","extent":"statement","via":"index"},
    ],
    "t|dio:lagrange-four-squares": [
      {"source":"proofwiki","url":"https://proofwiki.org/wiki/Lagrange%27s_Four_Square_Theorem","title":"Lagrange's Four Square Theorem","authors":"ProofWiki contributors","year":2026,"lang":"en","accessed":"2026-11-19","proof":"dio:lagrange-four-squares/euler-s-descent","extent":"complete","loc":"section 'Proof 1', from '1 can trivially be expressed' to the end mark before 'Proof 2'","quote":"Next we need to show that there really is a multiple of","via":"b509"},
      {"source":"wikipedia","url":"https://en.wikipedia.org/wiki/Lagrange%27s_four-square_theorem#The_classical_proof","title":"Lagrange's four-square theorem","authors":"Wikipedia contributors","year":2026,"lang":"en","accessed":"2026-11-22","proof":"dio:lagrange-four-squares/euler-s-descent","extent":"complete","loc":"section 'The classical proof'","quote":"By Euler's four-square identity, a product of two sums","via":"agent","note":"Descent in the form of a smallest m with mp a sum of four squares; the two extreme cases r = 0 and r = m are settled by a stated computation that can be checked directly."},
      {"source":"personal-science-psu-edu","url":"https://personal.science.psu.edu/rcv4/Foursq.pdf","title":"Lagrange's Four Square Theorem","authors":"not named in the file (personal page 'rcv4' at Penn State)","year":2010,"lang":"en","accessed":"2026-11-22","proof":"dio:lagrange-four-squares/euler-s-descent","extent":"complete","loc":"proof of Lagrange's Theorem with Lemmas 1 and 2, p. 1","quote":"In view of Euler's identity and","via":"agent","note":"One-page lecture handout; Lemma 1 halves even representations so that the minimal m can be taken odd. Year from the PDF metadata."},
      {"source":"plclark-github-io","url":"https://plclark.github.io/PeteLClark/Expositions/geometryofnumbers.pdf","title":"Geometry of numbers with applications to number theory","authors":"Pete L. Clark","year":2012,"lang":"en","accessed":"2026-11-19","proof":"dio:lagrange-four-squares/minkowski-s-convex-body","extent":"complete","loc":"Section 15.5, paragraph before Lemma 15.17 and proof of Theorem 15.18, p. 87 (file p. 87)","quote":"By Lemma 15.17, there are r, s","via":"b509"},
      {"source":"math-ucsd-edu","url":"https://math.ucsd.edu/~ssam/notes/lagrange-4sq.pdf","title":"Lagrange's four square theorem via convex geometry","authors":"Steven V Sam","year":2023,"lang":"en","accessed":"2026-11-22","proof":"dio:lagrange-four-squares/minkowski-s-convex-body","extent":"complete","loc":"Lemmas 2 to 5 and 'Proof of Lagrange's theorem', pp. 1-3","quote":"First thing out of the way, it suffices to prove","via":"agent","note":"Self-contained: proves Blichfeldt's lemma and Minkowski's convex body theorem before the main proof."},
      {"source":"kam-mff-cuni-cz","url":"https://kam.mff.cuni.cz/~klazar/ostrava1.pdf","title":"Jacobi's four squares identity (lecture on the 7th PhD conference)","authors":"Martin Klazar","year":2013,"lang":"en","accessed":"2026-11-19","proof":"dio:lagrange-four-squares/jacobi-s-formula-for-r4-n","extent":"complete","loc":"pp. 1-5 (file pp. 1-5), from the reduction to identity (1) to the proof of the triple product identity","quote":"We give a complete and purely formal proof of Jacobi","via":"b509"},
      {"source":"wikipedia","url":"https://en.wikipedia.org/wiki/Lagrange%27s_four-square_theorem#Proof_using_the_Hurwitz_integers","title":"Lagrange's four-square theorem","authors":"Wikipedia contributors","year":2026,"lang":"en","accessed":"2026-11-22","extent":"complete","loc":"section 'Proof using the Hurwitz integers'","quote":"Another way to prove the theorem relies on Hurwitz quaternions","via":"agent","note":"Proof via the Hurwitz quaternions (p is not irreducible because right ideals are principal); none of our proofs takes this approach."},
      {"source":"wikipedia","url":"https://en.wikipedia.org/wiki/Lagrange's_four-square_theorem#Proofs","title":"Lagrange's four-square theorem","lang":"en","accessed":"2026-11-22","extent":"outline","loc":"section Proofs","via":"index","note":"proof section, not checked"},
      {"source":"proofwiki","url":"https://proofwiki.org/wiki/Lagrange's_Four_Square_Theorem#Proof_1","title":"Lagrange's Four Square Theorem","lang":"en","accessed":"2026-11-22","extent":"outline","loc":"section Proof 1","flag":"questionable","via":"index","note":"proof section, not checked"},
      {"source":"mathworld","url":"https://mathworld.wolfram.com/LagrangesFour-SquareTheorem.html","title":"Lagrange's Four-Square Theorem","lang":"en","accessed":"2026-11-22","extent":"statement","via":"index"},
    ],
    "t|dio:legendre-three-squares": [
      {"source":"wikipedia","url":"https://en.wikipedia.org/wiki/Legendre's_three-square_theorem#Proofs","title":"Legendre's three-square theorem","lang":"en","accessed":"2026-11-25","extent":"outline","loc":"section Proofs","via":"index","note":"proof section, not checked"},
    ],
    "t|dio:lindemann-pi-transcendental": [
      {"source":"proofwiki","url":"https://proofwiki.org/wiki/Pi_is_Transcendental","title":"Pi is Transcendental","authors":"ProofWiki contributors","year":2025,"lang":"en","accessed":"2026-11-19","proof":"dio:lindemann-pi-transcendental/ei-pi-1","extent":"complete","loc":"section 'Proof'","quote":"Aiming for a contradiction, suppose","via":"b509"},
    ],
    "t|dio:lindemann-weierstrass": [
      {"source":"wikipedia","url":"https://en.wikipedia.org/wiki/Lindemann%E2%80%93Weierstrass_theorem#Proof","title":"Lindemann–Weierstrass theorem","lang":"en","accessed":"2026-11-25","extent":"outline","loc":"section Proof","via":"index","note":"proof section, not checked"},
      {"source":"mathworld","url":"https://mathworld.wolfram.com/Lindemann-WeierstrassTheorem.html","title":"Lindemann-Weierstrass Theorem","lang":"en","accessed":"2026-11-25","extent":"statement","via":"index"},
      {"source":"planetmath","url":"https://planetmath.org/lindemannweierstrasstheorem","title":"Lindemann-Weierstrass theorem","lang":"en","accessed":"2026-11-25","extent":"statement","via":"index"},
    ],
    "t|dio:liouville-approximation": [
      {"source":"mathworld","url":"https://mathworld.wolfram.com/LiouvillesApproximationTheorem.html","title":"Liouville's Approximation Theorem","lang":"en","accessed":"2026-11-25","extent":"statement","via":"index"},
      {"source":"planetmath","url":"https://planetmath.org/liouvilleapproximationtheorem","title":"Liouville approximation theorem","lang":"en","accessed":"2026-11-25","extent":"statement","via":"index"},
    ],
    "t|dio:littlewood-conjecture": [
      {"source":"wikipedia","url":"https://en.wikipedia.org/wiki/Littlewood_conjecture","title":"Littlewood conjecture","lang":"en","accessed":"2026-11-25","extent":"statement","via":"index"},
      {"source":"mathworld","url":"https://mathworld.wolfram.com/LittlewoodConjecture.html","title":"Littlewood Conjecture","lang":"en","accessed":"2026-11-25","extent":"statement","via":"index"},
    ],
    "t|dio:lll-theorem": [
      {"source":"wikipedia","url":"https://en.wikipedia.org/wiki/Lenstra%E2%80%93Lenstra%E2%80%93Lov%C3%A1sz_lattice_basis_reduction_algorithm","title":"Lenstra–Lenstra–Lovász lattice basis reduction algorithm","lang":"en","accessed":"2026-11-25","extent":"statement","via":"index"},
    ],
    "t|dio:mahler-compactness": [
      {"source":"wikipedia","url":"https://en.wikipedia.org/wiki/Mahler's_compactness_theorem","title":"Mahler's compactness theorem","lang":"en","accessed":"2026-11-25","extent":"statement","via":"index"},
    ],
    "t|dio:meyer-theorem": [
      {"source":"wikipedia","url":"https://en.wikipedia.org/wiki/Meyer's_theorem","title":"Meyer's theorem","lang":"en","accessed":"2026-11-25","extent":"statement","via":"index"},
    ],
    "t|dio:mihailescu-theorem": [
      {"source":"wikipedia","url":"https://en.wikipedia.org/wiki/Catalan's_conjecture","title":"Catalan's conjecture","lang":"en","accessed":"2026-11-25","extent":"statement","via":"index"},
      {"source":"mathworld","url":"https://mathworld.wolfram.com/CatalansConjecture.html","title":"Catalan's Conjecture","lang":"en","accessed":"2026-11-25","extent":"statement","via":"index"},
    ],
    "t|dio:minkowski-convex-body": [
      {"source":"plclark-github-io","url":"https://plclark.github.io/PeteLClark/Expositions/geometryofnumbers.pdf","title":"Geometry of numbers with applications to number theory","authors":"Pete L. Clark","year":2012,"lang":"en","accessed":"2026-11-19","proof":"dio:minkowski-convex-body/blichfeldt-s-lemma-applied","extent":"complete","loc":"Proposition 5.4 and its proof, Section 5.4, p. 28; deduction of Theorem 5.8, Section 5.7, pp. 29-30; Corollary 5.2 and its proof, pp. 26-27","quote":"there exist distinct x, y","via":"b509"},
      {"source":"wikipedia","url":"https://en.wikipedia.org/wiki/Minkowski's_theorem#Proof","title":"Minkowski's theorem","lang":"en","accessed":"2026-11-25","extent":"outline","loc":"section Proof","via":"index","note":"proof section, not checked"},
      {"source":"mathworld","url":"https://mathworld.wolfram.com/MinkowskiConvexBodyTheorem.html","title":"Minkowski Convex Body Theorem","lang":"en","accessed":"2026-11-25","extent":"statement","via":"index"},
    ],
    "t|dio:minkowski-hlawka": [
      {"source":"wikipedia","url":"https://en.wikipedia.org/wiki/Minkowski%E2%80%93Hlawka_theorem","title":"Minkowski–Hlawka theorem","lang":"en","accessed":"2026-11-25","extent":"statement","via":"index"},
      {"source":"mathworld","url":"https://mathworld.wolfram.com/Minkowski-HlawkaTheorem.html","title":"Minkowski-Hlawka Theorem","lang":"en","accessed":"2026-11-25","extent":"statement","via":"index"},
    ],
    "t|dio:minkowski-second-theorem": [
      {"source":"wikipedia","url":"https://en.wikipedia.org/wiki/Minkowski's_second_theorem#Proof","title":"Minkowski's second theorem","lang":"en","accessed":"2026-11-25","extent":"outline","loc":"section Proof","via":"index","note":"proof section, not checked"},
    ],
    "t|dio:niven-theorem": [
      {"source":"wikipedia","url":"https://en.wikipedia.org/wiki/Niven's_theorem","title":"Niven's theorem","lang":"en","accessed":"2026-11-25","extent":"statement","via":"index"},
      {"source":"mathworld","url":"https://mathworld.wolfram.com/NivensTheorem.html","title":"Niven's Theorem","lang":"en","accessed":"2026-11-25","extent":"statement","via":"index"},
    ],
    "t|dio:oppenheim-conjecture-theorem": [
      {"source":"wikipedia","url":"https://en.wikipedia.org/wiki/Oppenheim_conjecture","title":"Oppenheim conjecture","lang":"en","accessed":"2026-11-25","extent":"statement","via":"index"},
    ],
    "t|dio:pell-solvability": [
      {"source":"wikipedia","url":"https://en.wikipedia.org/wiki/Pell's_equation","title":"Pell's equation","lang":"en","accessed":"2026-11-25","extent":"statement","via":"index"},
    ],
    "t|dio:pi-irrational": [
      {"source":"wikipedia","url":"https://en.wikipedia.org/wiki/Proof_that_pi_is_irrational#Lambert's_proof","title":"Proof that pi is irrational","lang":"en","accessed":"2026-11-25","extent":"outline","loc":"section Lambert's proof","via":"index","note":"proof section, not checked"},
    ],
    "t|dio:ramanujan-nagell": [
      {"source":"wikipedia","url":"https://en.wikipedia.org/wiki/Ramanujan%E2%80%93Nagell_equation","title":"Ramanujan–Nagell equation","lang":"en","accessed":"2026-11-25","extent":"statement","via":"index"},
      {"source":"mathworld","url":"https://mathworld.wolfram.com/RamanujansSquareEquation.html","title":"Ramanujan's Square Equation","lang":"en","accessed":"2026-11-25","extent":"statement","via":"index"},
    ],
    "t|dio:roth-theorem": [
      {"source":"esaga-uni-duisburg-essen-de","url":"https://esaga.uni-duisburg-essen.de/f/lukas.pottmeyer/DioApp.pdf","title":"Diophantine Approximation","authors":"Lukas Pottmeyer","year":2022,"lang":"en","accessed":"2026-11-19","proof":"dio:roth-theorem/auxiliary-polynomials-in-many","extent":"outline","loc":"Section 3.5 'The Proof', pp. 95-104 (file pp. 101-110)","quote":"Now, we will finally prove Roth's Theorem","via":"b509","note":"Not complete according to B0: In Section 3.5 the final upper bound for the approximation term is left to the reader ('As an exercise you can conclude', p. 103), and the estimates of Section 3.2 that the proof uses rest on Lemma 3.2.9 (left as Exercise 3.4) and Remark 3.2.11 (computation avoided in the lecture); Roth's lemma (Theorem 3.4.1) is a named result."},
      {"source":"pub-math-leidenuniv-nl","url":"https://pub.math.leidenuniv.nl/~evertsejh/dio2011-subspace.pdf","title":"The Subspace Theorem (Master course Diophantine equations, Spring 2011)","authors":"Jan-Hendrik Evertse","year":2011,"lang":"en","accessed":"2026-11-19","proof":"dio:roth-theorem/case-n-2-of-the-subspace","extent":"complete","loc":"Paragraph 'Subspace Theorem => Roth's Theorem', p. 3 (file p. 3)","quote":"pair of integers satisfying","via":"b509"},
      {"source":"wikipedia","url":"https://en.wikipedia.org/wiki/Roth's_theorem#Proof_technique","title":"Roth's theorem","lang":"en","accessed":"2026-11-25","extent":"outline","loc":"section Proof technique","via":"index","note":"proof section, not checked"},
      {"source":"mathworld","url":"https://mathworld.wolfram.com/RothsTheorem.html","title":"Roth's Theorem","lang":"en","accessed":"2026-11-25","extent":"statement","via":"index"},
    ],
    "t|dio:schanuel-conjecture": [
      {"source":"wikipedia","url":"https://en.wikipedia.org/wiki/Schanuel's_conjecture","title":"Schanuel's conjecture","lang":"en","accessed":"2026-11-25","extent":"statement","via":"index"},
      {"source":"mathworld","url":"https://mathworld.wolfram.com/SchanuelsConjecture.html","title":"Schanuel's Conjecture","lang":"en","accessed":"2026-11-25","extent":"statement","via":"index"},
    ],
    "t|dio:schmidt-subspace-theorem": [
      {"source":"wikipedia","url":"https://en.wikipedia.org/wiki/Subspace_theorem","title":"Subspace theorem","lang":"en","accessed":"2026-11-25","extent":"statement","via":"index"},
    ],
    "t|dio:schneider-lang": [
      {"source":"wikipedia","url":"https://en.wikipedia.org/wiki/Schneider%E2%80%93Lang_theorem#Proof","title":"Schneider–Lang theorem","lang":"en","accessed":"2026-11-25","extent":"outline","loc":"section Proof","via":"index","note":"proof section, not checked"},
    ],
    "t|dio:siegel-integral-points": [
      {"source":"wikipedia","url":"https://en.wikipedia.org/wiki/Siegel's_theorem_on_integral_points#Proof_outline","title":"Siegel's theorem on integral points","lang":"en","accessed":"2026-11-25","extent":"outline","loc":"section Proof outline","via":"index","note":"proof section, not checked"},
    ],
    "t|dio:siegel-lemma": [
      {"source":"wikipedia","url":"https://en.wikipedia.org/wiki/Siegel's_lemma","title":"Siegel's lemma","lang":"en","accessed":"2026-11-25","extent":"statement","via":"index"},
    ],
    "t|dio:siegel-mass-formula": [
      {"source":"wikipedia","url":"https://en.wikipedia.org/wiki/Smith%E2%80%93Minkowski%E2%80%93Siegel_mass_formula","title":"Smith–Minkowski–Siegel mass formula","lang":"en","accessed":"2026-11-25","extent":"statement","via":"index"},
    ],
    "t|dio:six-exponentials": [
      {"source":"wikipedia","url":"https://en.wikipedia.org/wiki/Six_exponentials_theorem","title":"Six exponentials theorem","lang":"en","accessed":"2026-11-25","extent":"statement","via":"index"},
      {"source":"mathworld","url":"https://mathworld.wolfram.com/SixExponentialsTheorem.html","title":"Six Exponentials Theorem","lang":"en","accessed":"2026-11-25","extent":"statement","via":"index"},
    ],
    "t|dio:sophie-germain-theorem": [
      {"source":"wikipedia","url":"https://en.wikipedia.org/wiki/Sophie_Germain's_theorem#General_proof_of_the_theorem","title":"Sophie Germain's theorem","lang":"en","accessed":"2026-11-25","extent":"outline","loc":"section General proof of the theorem","via":"index","note":"proof section, not checked"},
    ],
    "t|dio:sqrt-irrational": [
      {"source":"public-csusm-edu","url":"https://public.csusm.edu/aitken_html/m372/irrational.pdf","title":"Square roots are usually irrational (Math 372 handout)","authors":"Wayne Aitken","year":2005,"lang":"en","accessed":"2026-11-19","proof":"dio:sqrt-irrational/exponents-in-the-prime","extent":"complete","loc":"p. 1 (file p. 1): first proof, followed by a concise version","quote":"there must be a prime q that occurs","via":"b509"},
      {"source":"proofwiki","url":"https://proofwiki.org/wiki/Square_Root_of_2_is_Irrational","title":"Square Root of 2 is Irrational","authors":"ProofWiki contributors","year":2025,"lang":"en","accessed":"2026-11-19","proof":"dio:sqrt-irrational/parity-2","extent":"complete","loc":"section 'Classic Proof'","quote":"First we note that, from Parity of Integer equals Parity of its Square","via":"b509"},
    ],
    "t|dio:sum-of-two-squares-theorem": [
      {"source":"wikipedia","url":"https://en.wikipedia.org/wiki/Sum_of_two_squares_theorem","title":"Sum of two squares theorem","lang":"en","accessed":"2026-11-25","extent":"statement","via":"index"},
    ],
    "t|dio:three-cubes-conjecture": [
      {"source":"wikipedia","url":"https://en.wikipedia.org/wiki/Sums_of_three_cubes","title":"Sums of three cubes","lang":"en","accessed":"2026-11-25","extent":"statement","via":"index"},
    ],
    "t|dio:thue-theorem": [
      {"source":"wikipedia","url":"https://en.wikipedia.org/wiki/Thue_equation","title":"Thue equation","lang":"en","accessed":"2026-11-25","extent":"statement","via":"index"},
    ],
    "t|dio:tijdeman-catalan": [
      {"source":"wikipedia","url":"https://en.wikipedia.org/wiki/Tijdeman's_theorem","title":"Tijdeman's theorem","lang":"en","accessed":"2026-11-25","extent":"statement","via":"index"},
    ],
    "t|dio:two-ninety-theorem": [
      {"source":"wikipedia","url":"https://en.wikipedia.org/wiki/15_and_290_theorems","title":"15 and 290 theorems","lang":"en","accessed":"2026-11-25","extent":"statement","via":"index"},
    ],
    "t|dio:viazovska-e8": [
      {"source":"arxiv","url":"https://arxiv.org/abs/1603.04246","title":"The sphere packing problem in dimension 8","authors":"Maryna S. Viazovska","year":2017,"lang":"en","accessed":"2026-11-19","proof":"dio:viazovska-e8/magic-function-from-modular","extent":"complete","loc":"Section 2, p. 4 (deduction of Theorem 1 from Theorems 2 and 3), and Sections 3-5, pp. 5-22 (construction of the function and proof of Theorem 3 via Theorem 4)","quote":"The main step in our proof of Theorem 1 is the explicit construction of an optimal","via":"b509","work":"Viazovska2017"},
    ],
    "t|dio:vojta-conjecture": [
      {"source":"wikipedia","url":"https://en.wikipedia.org/wiki/Vojta's_conjecture","title":"Vojta's conjecture","lang":"en","accessed":"2026-11-25","extent":"statement","via":"index"},
    ],
    "t|dio:witt-cancellation": [
      {"source":"wikipedia","url":"https://en.wikipedia.org/wiki/Witt's_theorem","title":"Witt's theorem","lang":"en","accessed":"2026-11-25","extent":"statement","via":"index"},
    ],
    "t|ds:birkhoff-ergodic-theorem": [
      {"source":"math-bme-hu","url":"https://math.bme.hu/~gabor/oktatas/ergod.pdf","title":"Stat 205B Lecture Notes of May 14, 2002: The main ergodic theorems","authors":"Gábor Pete (notes of a lecture by Yuval Peres)","year":2002,"lang":"en","accessed":"2026-11-19","proof":"ds:birkhoff-ergodic-theorem/maximal-inequality","extent":"complete","loc":"'Proof of Birkhoff's theorem', pp. 1-2, and 'Garsia's proof of the Maximal Ergodic Theorem', pp. 2-3 (file pp. 1-3)","quote":"Now we deduce Birkhoff","via":"b509"},
      {"source":"webpages-ciencias-ulisboa-pt","url":"https://webpages.ciencias.ulisboa.pt/~pmduarte/teoria_ergodica/Birkhoff-Kingman.pdf","title":"Birkhoff and Kingman's Theorems","authors":"Pedro Duarte","lang":"en","accessed":"2026-11-19","proof":"ds:birkhoff-ergodic-theorem/katznelson-weiss-stopping-time","extent":"outline","loc":"'Proof of the BET', pp. 2-4 (file pp. 2-4)","quote":"and Weiss idea is to split the orbit","via":"b509","note":"Not complete according to B0: The measurability and invariance of lim inf and lim sup (Exercise 2) and the reductions to non-negative and to bounded f (Exercises 1, 3, 4) are left to the reader; claim (b) is left as Exercise 5, which follows the pattern of the proof of (a)."},
    ],
    "t|ds:kam-theorem": [
      {"source":"arxiv","url":"https://arxiv.org/abs/0908.2234","title":"A Lecture on the Classical KAM Theorem","authors":"Jürgen Pöschel","year":2001,"lang":"en","accessed":"2026-11-19","proof":"ds:kam-theorem/newton-iteration-with-small","extent":"complete","loc":"Section 2d, pp. 12-13 (deduction from Theorems A and B), and Sections 3-5, pp. 14-28 (proof of Theorem A: outline, KAM step, iteration), with Appendix A (file pp. 12-30)","quote":"We now prove the classical Kam theorem","via":"b509","work":"Poeschel2001"},
    ],
    "t|ent:artin-conjecture": [
      {"source":"wikipedia","url":"https://en.wikipedia.org/wiki/Artin's_conjecture_on_primitive_roots","title":"Artin's conjecture on primitive roots","lang":"en","accessed":"2026-11-25","extent":"statement","via":"index"},
    ],
    "t|ent:bertrand-postulate": [
      {"source":"wikipedia","url":"https://en.wikipedia.org/wiki/Proof_of_Bertrand's_postulate","title":"Proof of Bertrand's postulate","lang":"en","accessed":"2026-11-25","extent":"outline","loc":"section Proof of Bertrand's postulate","via":"index","note":"proof section, not checked"},
      {"source":"wikipedia","url":"https://en.wikipedia.org/wiki/Bertrand's_postulate","title":"Bertrand's postulate","lang":"en","accessed":"2026-11-25","extent":"statement","via":"index"},
      {"source":"mathworld","url":"https://mathworld.wolfram.com/BertrandsPostulate.html","title":"Bertrand's Postulate","lang":"en","accessed":"2026-11-25","extent":"statement","via":"index"},
    ],
    "t|ent:bezout-identity": [
      {"source":"wikipedia","url":"https://en.wikipedia.org/wiki/B%C3%A9zout's_identity#Existence_proof","title":"Bézout's identity","lang":"en","accessed":"2026-11-25","extent":"outline","loc":"section Existence proof","via":"index","note":"proof section, not checked"},
      {"source":"mathworld","url":"https://mathworld.wolfram.com/BezoutsIdentity.html","title":"Bézout's Identity","lang":"en","accessed":"2026-11-25","extent":"statement","via":"index"},
    ],
    "t|ent:carmichael-totient-conjecture": [
      {"source":"wikipedia","url":"https://en.wikipedia.org/wiki/Carmichael's_totient_function_conjecture","title":"Carmichael's totient function conjecture","lang":"en","accessed":"2026-11-25","extent":"statement","via":"index"},
    ],
    "t|ent:cassini-identity": [
      {"source":"wikipedia","url":"https://en.wikipedia.org/wiki/Cassini_and_Catalan_identities#Proof_of_Cassini_identity","title":"Cassini and Catalan identities","lang":"en","accessed":"2026-11-25","extent":"outline","loc":"section Proof of Cassini identity","via":"index","note":"proof section, not checked"},
    ],
    "t|ent:casting-out-nines": [
      {"source":"wikipedia","url":"https://en.wikipedia.org/wiki/Casting_out_nines","title":"Casting out nines","lang":"en","accessed":"2026-11-25","extent":"statement","via":"index"},
    ],
    "t|ent:chinese-remainder-theorem": [
      {"source":"proofwiki","url":"https://proofwiki.org/wiki/Chinese_Remainder_Theorem","title":"Chinese Remainder Theorem","authors":"ProofWiki contributors","year":2025,"lang":"en","accessed":"2026-11-18","proof":"ent:chinese-remainder-theorem/explicit-solution","extent":"complete","loc":"section \"Proof\", subsections \"Existence\" and \"Uniqueness\"","quote":"Let this solution be","via":"b509"},
      {"source":"wikipedia","url":"https://en.wikipedia.org/wiki/Chinese_remainder_theorem","title":"Chinese remainder theorem","authors":"Wikipedia contributors","year":2026,"lang":"en","accessed":"2026-11-19","proof":"ent:chinese-remainder-theorem/injectivity-and-counting","extent":"complete","loc":"section \"Proof\", subsections \"Uniqueness\" and \"Existence (first proof)\"","quote":"Suppose that x and y are both solutions to all the congruences","via":"b509"},
      {"source":"wikipedia","url":"https://en.wikipedia.org/wiki/Chinese_remainder_theorem#Proof","title":"Chinese remainder theorem","lang":"en","accessed":"2026-11-25","extent":"outline","loc":"section Proof","via":"index","note":"proof section, not checked"},
      {"source":"mathworld","url":"https://mathworld.wolfram.com/ChineseRemainderTheorem.html","title":"Chinese Remainder Theorem","lang":"en","accessed":"2026-11-25","extent":"statement","via":"index"},
      {"source":"planetmath","url":"https://planetmath.org/chineseremaindertheorem","title":"Chinese remainder theorem","lang":"en","accessed":"2026-11-25","extent":"statement","via":"index"},
    ],
    "t|ent:dirichlet-approximation": [
      {"source":"wikipedia","url":"https://en.wikipedia.org/wiki/Dirichlet's_approximation_theorem#Method_of_proof","title":"Dirichlet's approximation theorem","lang":"en","accessed":"2026-11-25","extent":"outline","loc":"section Method of proof","via":"index","note":"proof section, not checked"},
      {"source":"mathworld","url":"https://mathworld.wolfram.com/DirichletsApproximationTheorem.html","title":"Dirichlet's Approximation Theorem","lang":"en","accessed":"2026-11-25","extent":"statement","via":"index"},
    ],
    "t|ent:division-with-remainder": [
      {"source":"wikipedia","url":"https://en.wikipedia.org/wiki/Euclidean_division#Proof","title":"Euclidean division","lang":"en","accessed":"2026-11-25","extent":"outline","loc":"section Proof","via":"index","note":"proof section, not checked"},
    ],
    "t|ent:euclid-euler-theorem": [
      {"source":"wikipedia","url":"https://en.wikipedia.org/wiki/Euclid%E2%80%93Euler_theorem#Proof","title":"Euclid–Euler theorem","lang":"en","accessed":"2026-11-25","extent":"outline","loc":"section Proof","via":"index","note":"proof section, not checked"},
      {"source":"mathworld","url":"https://mathworld.wolfram.com/Euclid-EulerTheorem.html","title":"Euclid-Euler Theorem","lang":"en","accessed":"2026-11-25","extent":"statement","via":"index"},
    ],
    "t|ent:euclid-lemma": [
      {"source":"wikipedia","url":"https://en.wikipedia.org/wiki/Euclid's_lemma#Proofs","title":"Euclid's lemma","lang":"en","accessed":"2026-11-25","extent":"outline","loc":"section Proofs","via":"index","note":"proof section, not checked"},
      {"source":"mathworld","url":"https://mathworld.wolfram.com/EuclidsLemma.html","title":"Euclid's Lemma","lang":"en","accessed":"2026-11-25","extent":"statement","via":"index"},
    ],
    "t|ent:euclidean-algorithm": [
      {"source":"proofwiki","url":"https://proofwiki.org/wiki/Euclidean_Algorithm","title":"Euclidean Algorithm","authors":"ProofWiki contributors","year":2025,"lang":"en","accessed":"2026-11-18","proof":"ent:euclidean-algorithm/invariance-of-the-gcd-under","extent":"complete","loc":"section \"Proof 1\" (whole section)","quote":"Therefore, we may search instead for","via":"b509"},
      {"source":"wikipedia","url":"https://en.wikipedia.org/wiki/Euclidean_algorithm#Proof_of_validity","title":"Euclidean algorithm","lang":"en","accessed":"2026-11-25","extent":"outline","loc":"section Proof of validity","via":"index","note":"proof section, not checked"},
      {"source":"mathworld","url":"https://mathworld.wolfram.com/EuclideanAlgorithm.html","title":"Euclidean Algorithm","lang":"en","accessed":"2026-11-25","extent":"statement","via":"index"},
    ],
    "t|ent:euler-criterion": [
      {"source":"wikipedia","url":"https://en.wikipedia.org/wiki/Euler's_criterion#Proof","title":"Euler's criterion","lang":"en","accessed":"2026-11-25","extent":"outline","loc":"section Proof","via":"index","note":"proof section, not checked"},
      {"source":"mathworld","url":"https://mathworld.wolfram.com/EulersCriterion.html","title":"Euler's Criterion","lang":"en","accessed":"2026-11-25","extent":"statement","via":"index"},
    ],
    "t|ent:euler-theorem": [
      {"source":"wikipedia","url":"https://en.wikipedia.org/wiki/Euler's_theorem#Proofs","title":"Euler's theorem","lang":"en","accessed":"2026-11-25","extent":"outline","loc":"section Proofs","via":"index","note":"proof section, not checked"},
      {"source":"mathworld","url":"https://mathworld.wolfram.com/EulersTotientTheorem.html","title":"Euler's Totient Theorem","lang":"en","accessed":"2026-11-25","extent":"statement","via":"index"},
    ],
    "t|ent:fermat-little-theorem": [
      {"source":"proofwiki","url":"https://proofwiki.org/wiki/Fermat%27s_Little_Theorem","title":"Fermat's Little Theorem","authors":"ProofWiki contributors","year":2026,"lang":"en","accessed":"2026-11-18","proof":"ent:fermat-little-theorem/case-n-p-of-euler-s-theorem","extent":"complete","loc":"section \"Proof 2\" (whole section)","quote":"and Euler's Theorem (Number Theory) can be applied","via":"b509"},
      {"source":"proofwiki","url":"https://proofwiki.org/wiki/Fermat%27s_Little_Theorem","title":"Fermat's Little Theorem","authors":"ProofWiki contributors","year":2026,"lang":"en","accessed":"2026-11-18","proof":"ent:fermat-little-theorem/binomial-theorem-and-induction","extent":"complete","loc":"section \"Proof 4\" (whole section)","quote":"Proof by induction over","via":"b509"},
      {"source":"proofwiki","url":"https://proofwiki.org/wiki/Fermat%27s_Little_Theorem","title":"Fermat's Little Theorem","authors":"ProofWiki contributors","year":2026,"lang":"en","accessed":"2026-11-18","proof":"ent:fermat-little-theorem/lagrange-s-theorem","extent":"complete","loc":"section \"Proof 3\" (whole section)","quote":"forms a group of order","via":"b509"},
      {"source":"cs-cornell-edu","url":"https://cs.cornell.edu/courses/cs2800/2014fa/lnotes/31_fermat_little.pdf","title":"Fermat's Little Theorem (CS 2800: Discrete Structures, Fall 2014, lecture slides)","authors":"Sid Chaudhuri","year":2014,"lang":"en","accessed":"2026-11-19","proof":"ent:fermat-little-theorem/counting-necklaces","extent":"complete","loc":"slides \"Counting necklaces\" to \"QED!\", file p. 8-42","quote":"Due to Solomon W. Golomb, 1956","via":"b509"},
      {"source":"wikipedia","url":"https://en.wikipedia.org/wiki/Fermat's_little_theorem#Proofs","title":"Fermat's little theorem","lang":"en","accessed":"2026-11-25","extent":"outline","loc":"section Proofs","via":"index","note":"proof section, not checked"},
      {"source":"wikipedia","url":"https://en.wikipedia.org/wiki/Proofs_of_Fermat's_little_theorem","title":"Proofs of Fermat's little theorem","lang":"en","accessed":"2026-11-25","extent":"outline","loc":"section Proofs of Fermat's little theorem","via":"index","note":"proof section, not checked"},
      {"source":"mathworld","url":"https://mathworld.wolfram.com/FermatsLittleTheorem.html","title":"Fermat's Little Theorem","lang":"en","accessed":"2026-11-25","extent":"statement","via":"index"},
    ],
    "t|ent:first-supplementary-law": [
      {"source":"kconrad-math-uconn-edu","url":"https://kconrad.math.uconn.edu/blurbs/ugradnumthy/Zinotes.pdf","title":"The Gaussian integers","authors":"Keith Conrad","lang":"en","accessed":"2026-11-23","proof":"ent:first-supplementary-law/euler-s-criterion-for-a-1","extent":"complete","loc":"p. 32, proof of Theorem 9.6, second paragraph","via":"b509","work":"ConradGaussianIntegers"},
    ],
    "t|ent:fundamental-theorem-of-arithmetic": [
      {"source":"wstein-org","url":"https://wstein.org/ent/ent.pdf","title":"Elementary Number Theory: Primes, Congruences, and Secrets","authors":"William Stein","year":2017,"lang":"en","accessed":"2026-11-19","proof":"ent:fundamental-theorem-of-arithmetic/euclid-s-lemma","extent":"complete","loc":"Section 1.1.4, p. 10, file p. 17 (the proof begins after the idea paragraph and ends in the same section)","quote":"If n = 1, then the only factorization is the empty product of primes, so suppose n > 1","via":"b509"},
      {"source":"wikipedia","url":"https://en.wikipedia.org/wiki/Fundamental_theorem_of_arithmetic","title":"Fundamental theorem of arithmetic","authors":"Wikipedia contributors","year":2026,"lang":"en","accessed":"2026-11-19","proof":"ent:fundamental-theorem-of-arithmetic/least-counterexample","extent":"complete","loc":"section \"Proof\": subsection \"Existence\" and subsection \"Uniqueness without Euclid's lemma\" (whole subsections)","quote":"Assume that s is the smallest positive integer which is the product of prime numbers in two different ways","via":"b509"},
      {"source":"wikipedia","url":"https://en.wikipedia.org/wiki/Fundamental_theorem_of_arithmetic#Proof","title":"Fundamental theorem of arithmetic","lang":"en","accessed":"2026-11-25","extent":"outline","loc":"section Proof","via":"index","note":"proof section, not checked"},
      {"source":"mathworld","url":"https://mathworld.wolfram.com/FundamentalTheoremofArithmetic.html","title":"Fundamental Theorem of Arithmetic","lang":"en","accessed":"2026-11-25","extent":"statement","via":"index"},
      {"source":"planetmath","url":"https://planetmath.org/FundamentalTheoremOfArithmetic","title":"fundamental theorem of arithmetic","lang":"en","accessed":"2026-11-25","extent":"statement","via":"index"},
    ],
    "t|ent:gauss-lemma": [
      {"source":"wikipedia","url":"https://en.wikipedia.org/wiki/Gauss's_lemma_(Riemannian_geometry)#Proof","title":"Gauss's lemma (Riemannian geometry)","lang":"en","accessed":"2026-11-25","extent":"outline","loc":"section Proof","via":"index","note":"proof section, not checked"},
    ],
    "t|ent:infinitely-many-primes": [
      {"source":"wikipedia","url":"https://en.wikipedia.org/wiki/Euclid%27s_theorem","title":"Euclid's theorem","authors":"Wikipedia contributors","year":2026,"lang":"en","accessed":"2026-11-19","proof":"ent:infinitely-many-primes/euclid-s-proof","extent":"complete","loc":"section \"Variations\", first paragraph","quote":"Several variations on Euclid's proof exist, including the following","via":"b509"},
      {"source":"kconrad-math-uconn-edu","url":"https://kconrad.math.uconn.edu/blurbs/ugradnumthy/infinitudeofprimes.pdf","title":"The infinitude of the primes","authors":"Keith Conrad","lang":"en","accessed":"2026-11-18","proof":"ent:infinitely-many-primes/euler-s-product","extent":"complete","loc":"Section 4, p. 4-5 (proof of Theorem 4.1, up to Corollary 4.2)","quote":"For a prime p, the ratio","via":"b509"},
      {"source":"maths-tcd-ie","url":"https://maths.tcd.ie/~vdots/teaching/files/MA2316-1314/Primes1.pdf","title":"A few proofs of the infinitude of primes (MA2316, the introductory lecture)","authors":"Vladimir Dotsenko","lang":"en","accessed":"2026-11-19","proof":"ent:infinitely-many-primes/fermat-numbers-are-pairwise","extent":"complete","loc":"Proof 2, p. 1","quote":"Let us show that the Fermat numbers","via":"b509"},
      {"source":"proofwiki","url":"https://proofwiki.org/wiki/Furstenberg%27s_Proof_of_Infinitude_of_Primes","title":"Furstenberg's Proof of Infinitude of Primes (page Set of Prime Numbers is Infinite/Proof 2)","authors":"ProofWiki contributors","year":2026,"lang":"en","accessed":"2026-11-18","proof":"ent:infinitely-many-primes/topology-of-arithmetic","extent":"complete","loc":"section \"Proof\" (whole section)","quote":"Define a topology on the integers","via":"b509"},
      {"source":"wikipedia","url":"https://en.wikipedia.org/wiki/Euclid%27s_theorem","title":"Euclid's theorem","authors":"Wikipedia contributors","year":2026,"lang":"en","accessed":"2026-11-19","proof":"ent:infinitely-many-primes/products-of-consecutive","extent":"complete","loc":"section \"Recent proofs\", subsection \"Proof by construction\" (one paragraph)","quote":"Filip Saidak gave the following proof by construction","via":"b509"},
      {"source":"maths-tcd-ie","url":"https://maths.tcd.ie/~vdots/teaching/files/MA2316-1314/Primes1.pdf","title":"A few proofs of the infinitude of primes (MA2316, the introductory lecture)","authors":"Vladimir Dotsenko","lang":"en","accessed":"2026-11-19","proof":"ent:infinitely-many-primes/mersenne-numbers-and-lagrange","extent":"complete","loc":"Proof 3, p. 1","quote":"Let p be a prime number, and let q be a prime divisor of","via":"b509"},
      {"source":"proofwiki","url":"https://proofwiki.org/wiki/Sum_of_Reciprocals_of_Primes_is_Divergent","title":"Sum of Reciprocals of Primes is Divergent","authors":"ProofWiki contributors","year":2026,"lang":"en","accessed":"2026-11-18","proof":"ent:infinitely-many-primes/divergence-of-prime-reciprocals","extent":"complete","loc":"section \"Proof 4\" (whole section)","quote":"inclusive, that are divisible only by the primes in the","via":"b509"},
      {"source":"wikipedia","url":"https://en.wikipedia.org/wiki/Euclid's_theorem#Euclid's_proof","title":"Euclid's theorem","lang":"en","accessed":"2026-11-25","extent":"outline","loc":"section Euclid's proof","via":"index","note":"proof section, not checked"},
      {"source":"mathworld","url":"https://mathworld.wolfram.com/EuclidsTheorems.html","title":"Euclid's Theorems","lang":"en","accessed":"2026-11-25","extent":"statement","via":"index"},
    ],
    "t|ent:kummer-theorem": [
      {"source":"wikipedia","url":"https://en.wikipedia.org/wiki/Kummer's_theorem","title":"Kummer's theorem","lang":"en","accessed":"2026-11-25","extent":"statement","via":"index"},
    ],
    "t|ent:lagrange-polynomial-congruence": [
      {"source":"wikipedia","url":"https://en.wikipedia.org/wiki/Lagrange's_theorem_(number_theory)#Proof","title":"Lagrange's theorem (number theory)","lang":"en","accessed":"2026-11-25","extent":"outline","loc":"section Proof","via":"index","note":"proof section, not checked"},
    ],
    "t|ent:lame-theorem": [
      {"source":"wikipedia","url":"https://en.wikipedia.org/wiki/Lam%C3%A9's_theorem#Proof","title":"Lamé's theorem","lang":"en","accessed":"2026-11-25","extent":"outline","loc":"section Proof","via":"index","note":"proof section, not checked"},
    ],
    "t|ent:legendre-formula": [
      {"source":"wikipedia","url":"https://en.wikipedia.org/wiki/Legendre's_formula#Proof","title":"Legendre's formula","lang":"en","accessed":"2026-11-25","extent":"outline","loc":"section Proof","via":"index","note":"proof section, not checked"},
    ],
    "t|ent:lehmer-totient-problem": [
      {"source":"wikipedia","url":"https://en.wikipedia.org/wiki/Lehmer's_totient_problem","title":"Lehmer's totient problem","lang":"en","accessed":"2026-11-25","extent":"statement","via":"index"},
    ],
    "t|ent:lifting-the-exponent": [
      {"source":"wikipedia","url":"https://en.wikipedia.org/wiki/Lifting-the-exponent_lemma#Proof_outline","title":"Lifting-the-exponent lemma","lang":"en","accessed":"2026-11-25","extent":"outline","loc":"section Proof outline","via":"index","note":"proof section, not checked"},
    ],
    "t|ent:linear-congruence-solvability": [
      {"source":"wikipedia","url":"https://en.wikipedia.org/wiki/Chinese_remainder_theorem#Proof","title":"Chinese remainder theorem","lang":"en","accessed":"2026-11-25","extent":"outline","loc":"section Proof","via":"index","note":"proof section, not checked"},
    ],
    "t|ent:lucas-binomial-theorem": [
      {"source":"wikipedia","url":"https://en.wikipedia.org/wiki/Lucas's_theorem#Proofs","title":"Lucas's theorem","lang":"en","accessed":"2026-11-25","extent":"outline","loc":"section Proofs","via":"index","note":"proof section, not checked"},
    ],
    "t|ent:lucas-lehmer-test": [
      {"source":"wikipedia","url":"https://en.wikipedia.org/wiki/Lucas%E2%80%93Lehmer_primality_test#Proof_of_correctness","title":"Lucas–Lehmer primality test","lang":"en","accessed":"2026-11-25","extent":"outline","loc":"section Proof of correctness","via":"index","note":"proof section, not checked"},
      {"source":"mathworld","url":"https://mathworld.wolfram.com/Lucas-LehmerTest.html","title":"Lucas-Lehmer Test","lang":"en","accessed":"2026-11-25","extent":"statement","via":"index"},
    ],
    "t|ent:midy-theorem": [
      {"source":"wikipedia","url":"https://en.wikipedia.org/wiki/Midy's_theorem#Proof_of_Midy's_theorem","title":"Midy's theorem","lang":"en","accessed":"2026-11-25","extent":"outline","loc":"section Proof of Midy's theorem","via":"index","note":"proof section, not checked"},
      {"source":"mathworld","url":"https://mathworld.wolfram.com/MidysTheorem.html","title":"Midy's Theorem","lang":"en","accessed":"2026-11-25","extent":"statement","via":"index"},
    ],
    "t|ent:moebius-inversion": [
      {"source":"wikipedia","url":"https://en.wikipedia.org/wiki/M%C3%B6bius_inversion_formula#Proofs_of_generalizations","title":"Möbius inversion formula","lang":"en","accessed":"2026-11-25","extent":"outline","loc":"section Proofs of generalizations","via":"index","note":"proof section, not checked"},
      {"source":"mathworld","url":"https://mathworld.wolfram.com/MoebiusInversionFormula.html","title":"Möbius Inversion Formula","lang":"en","accessed":"2026-11-25","extent":"statement","via":"index"},
    ],
    "t|ent:pepin-test": [
      {"source":"wikipedia","url":"https://en.wikipedia.org/wiki/P%C3%A9pin's_test#Proof_of_correctness","title":"Pépin's test","lang":"en","accessed":"2026-11-25","extent":"outline","loc":"section Proof of correctness","via":"index","note":"proof section, not checked"},
    ],
    "t|ent:quadratic-reciprocity": [
      {"source":"proofwiki","url":"https://proofwiki.org/wiki/Law_of_Quadratic_Reciprocity","title":"Law of Quadratic Reciprocity","authors":"ProofWiki contributors","year":2026,"lang":"en","accessed":"2026-11-18","proof":"ent:quadratic-reciprocity/eisenstein-s-lattice-point","extent":"complete","loc":"section \"Proof\" (whole section)","quote":"Consider the rectangle in the Cartesian","via":"b509","work":"PWLawOfQuadraticReciprocity"},
      {"source":"wikipedia","url":"https://en.wikipedia.org/wiki/Proofs_of_quadratic_reciprocity#Eisenstein's_proof","title":"Proofs of quadratic reciprocity","authors":"Wikipedia contributors","year":2026,"lang":"en","accessed":"2026-11-22","proof":"ent:quadratic-reciprocity/eisenstein-s-lattice-point","extent":"complete","loc":"section \"Eisenstein's proof\" with its subsection \"Proof of Eisenstein's lemma\"","quote":"Eisenstein's proof of quadratic reciprocity is a simplification of Gauss's","via":"agent","note":"Complete: the lattice-point count is carried out with the diagrams and the identity q − 1 − ⌊2kq/p⌋ = ⌊(p − 2k)q/p⌋, and Eisenstein's lemma is proved in the subsection. The section 'Proof using quadratic Gauss sums' of the same page stops at (q/p) = (p*/q) without the final step to the reciprocity law, so the page is not entered for the Gauss sum proof."},
      {"source":"arxiv","url":"https://arxiv.org/abs/1408.0235","title":"Quadratic Residues and Non-Residues: Selected Topics","authors":"Steve Wright","year":2016,"lang":"en","accessed":"2026-11-22","proofs":["ent:quadratic-reciprocity/eisenstein-s-lattice-point","ent:quadratic-reciprocity/gauss-sums","ent:quadratic-reciprocity/frobenius-in-the-cyclotomic"],"extent":"complete","loc":"Chapter 3, Section 5 'A Proof of Quadratic Reciprocity via Gauss' Lemma' (lattice-point count and proof of Lemma 3.6), p. 31-34, file p. 43-46; Sections 8-9 (Gauss sums, Lemma 3.15, Theorem 3.14), p. 44-49, file p. 56-61; Section 13 'A Proof of Quadratic Reciprocity via Galois Theory' (Proposition 3.26, Lemma 3.27, proof of Theorem 3.3), p. 65-70, file p. 77-82","quote":"The way is now clear to the proof of Theorem 3.3.","via":"agent","note":"Quote is from Section 13 (Frobenius proof). Section 5 begins 'The first proof that we will give of Theorem 3.3 is a simplification, due to Eisenstein' and uses Gauss' lemma (Theorem 2.7) for the lattice count; Section 9 proves g^2 = p* (Theorem 3.14) and finishes with the first supplementary law (Theorem 2.4). In Section 13 the square root of p* in Q(zeta) comes from the product of the (1 - zeta^i), not from the Gauss sum, and the Frobenius property is Lemma 3.27 (sigma_q(w) = w^q mod qR); the approach is the same as in our idea. Galois theory and the ring of integers Z[zeta] are cited with exact references (Hungerford, Marcus). arXiv version of the book by the author."},
      {"source":"wstein-org","url":"https://wstein.org/ent/ent.pdf","title":"Elementary Number Theory: Primes, Congruences, and Secrets","authors":"William Stein","year":2017,"lang":"en","accessed":"2026-11-19","proof":"ent:quadratic-reciprocity/gauss-sums","extent":"complete","loc":"Section 4.4.1, p. 85-86, file p. 92-93","quote":"We are now ready to prove Theorem 4.1.7 using Gauss sums","via":"b509"},
      {"source":"maths-tcd-ie","url":"https://maths.tcd.ie/pub/Maths/Courseware/NumberTheory/Zolotarev.pdf","title":"Zolotareff's Proof of Quadratic Reciprocity","authors":"Trinity College Dublin, School of Mathematics (course material, author not named in the file)","lang":"en","accessed":"2026-11-18","proof":"ent:quadratic-reciprocity/zolotarev-s-lemma","extent":"complete","loc":"from 'The Multiplication Permutation' (p. 5) to the end of the section 'The proof of Quadratic Reciprocity' (p. 9)","quote":"We now begin the proof of Quadratic Reciprocity","via":"b509"},
      {"source":"maths-tcd-ie","url":"https://maths.tcd.ie/pub/Maths/Courseware/NumberTheory/QuadraticReciprocity.pdf","title":"Chapter 11: Quadratic Reciprocity","authors":"Trinity College Dublin, School of Mathematics (course material, author not named in the file)","lang":"en","accessed":"2026-11-19","proof":"ent:quadratic-reciprocity/products-in-the-group-of-units","extent":"complete","loc":"Section 11.3 'Rousseau's proof', p. 66-68, file p. 2-4","quote":"Recall that the Chinese Remainder Theorem establishes a","via":"b509"},
      {"source":"people-clas-ufl-edu","url":"https://people.clas.ufl.edu/jeremybooher/files/reciprocity.pdf","title":"Reciprocity Laws","authors":"Jeremy Booher","year":2013,"lang":"en","accessed":"2026-11-22","proofs":["ent:quadratic-reciprocity/frobenius-in-the-cyclotomic","ent:quadratic-reciprocity/gauss-sums"],"extent":"complete","loc":"Section 2.1 'Proof Using Galois Theory and Algebraic Number Theory', Propositions 5-7, p. 2-3 (Frobenius proof); Section 2.2 'Proof Using Gauss Sums', Propositions 10-13, p. 3-5 (Gauss sum proof)","quote":"To prove the main case of quadratic reciprocity, Theorem 3,","via":"agent","note":"Complete: Section 2.1 identifies the unique quadratic subfield of Q(ζ_p) as Q(√p*) by ramification (discriminant of Q(ζ_p) a power of p; the only quadratic field ramified only at p), shows that q splits in it iff (p*/q) = 1 through its ring of integers Z[(1+√p*)/2], and that Frob_q = σ_q fixes it iff (q/p) = 1; section 2.2 proves g² = p* and carries out the Gauss sum argument. Both prove the form (p*/q) = (q/p) (Theorem 3); its equivalence with the reciprocity law via the supplementary laws is cited with an exact reference (Ireland and Rosen, Chapter 5). The Frobenius proof identifies the quadratic subfield by ramification instead of the Gauss sum, which is the same approach. Notes on the author's university page."},
      {"source":"people-clas-ufl-edu","url":"https://people.clas.ufl.edu/jeremybooher/files/reciprocity.pdf","title":"Reciprocity Laws","authors":"Jeremy Booher","year":2013,"lang":"en","accessed":"2026-11-22","proof":"ent:quadratic-reciprocity/frobenius-in-the-cyclotomic","extent":"complete","loc":"Section 2.1 'Proof Using Galois Theory and Algebraic Number Theory', Propositions 5 to 7 and the concluding paragraph, pp. 2-3","quote":"To prove the main case of quadratic reciprocity, Theorem 3,","via":"agent","note":"Complete: the quadratic subfield is identified as Q(sqrt(p*)) through the discriminant of Q(zeta_p) and the fact that Q(sqrt(p*)) is the only quadratic field ramified only at p; the splitting of q in K is read off from the ring of integers Z[(1+sqrt(p*))/2] (Dedekind-Kummer); Frobenius is identified with sigma_q; the equivalence of the two forms of the law and the supplementary laws are cited with exact reference to Ireland and Rosen, Chapter 5. The text compares Frobenius fixing K with the splitting of q in K, not with Euler's criterion applied to sqrt(p*); the approach is the same. Section 2.2 (pp. 3-5) also carries out the Gauss sum proof completely."},
      {"source":"arxiv","url":"https://arxiv.org/abs/2106.08121","title":"A Minimalist Proof of the Law of Quadratic Reciprocity","authors":"Bogdan Veklych","year":2019,"lang":"en","accessed":"2026-11-22","extent":"complete","loc":"whole note (one page), arXiv:2106.08121v1","quote":"This proof is similar to one of the proofs of Eisenstein","via":"agent","note":"Published in Amer. Math. Monthly 126 (2019), 928, doi:10.1080/00029890.2019.1655331; the arXiv version is from 2021. Complete one-page proof by counting the weighted solutions S_n(t) of x_1 + … + x_n = t over Z/pZ, a recursion S_{n+2}(1) = (−1/p) p S_n(1), and the cyclic shifts of q-tuples modulo q; none of our proofs takes this approach."},
      {"source":"wikipedia","url":"https://en.wikipedia.org/wiki/Quadratic_reciprocity#Proof","title":"Quadratic reciprocity","lang":"en","accessed":"2026-11-22","extent":"outline","loc":"section Proof","via":"index","note":"proof section, not checked"},
      {"source":"wikipedia","url":"https://en.wikipedia.org/wiki/Proofs_of_quadratic_reciprocity","title":"Proofs of quadratic reciprocity","lang":"en","accessed":"2026-11-22","extent":"outline","loc":"section Proofs of quadratic reciprocity","via":"index","note":"proof section, not checked"},
      {"source":"proofwiki","url":"https://proofwiki.org/wiki/Law_of_Quadratic_Reciprocity#Proof","title":"Law of Quadratic Reciprocity","lang":"en","accessed":"2026-11-22","extent":"outline","loc":"section Proof","via":"index","note":"proof section, not checked"},
      {"source":"mathworld","url":"https://mathworld.wolfram.com/QuadraticReciprocityTheorem.html","title":"Quadratic Reciprocity Theorem","lang":"en","accessed":"2026-11-22","extent":"statement","via":"index"},
    ],
    "t|ent:robin-theorem": [
      {"source":"wikipedia","url":"https://en.wikipedia.org/wiki/Divisor_function","title":"Divisor function","lang":"en","accessed":"2026-11-25","extent":"statement","via":"index"},
    ],
    "t|ent:thabit-amicable-rule": [
      {"source":"wikipedia","url":"https://en.wikipedia.org/wiki/Thabit_number","title":"Thabit number","lang":"en","accessed":"2026-11-25","extent":"statement","via":"index"},
    ],
    "t|ent:thue-lemma": [
      {"source":"wikipedia","url":"https://en.wikipedia.org/wiki/Thue's_lemma","title":"Thue's lemma","lang":"en","accessed":"2026-11-25","extent":"statement","via":"index"},
    ],
    "t|ent:wilson-theorem": [
      {"source":"wikipedia","url":"https://en.wikipedia.org/wiki/Wilson's_theorem#Proofs","title":"Wilson's theorem","lang":"en","accessed":"2026-11-25","extent":"outline","loc":"section Proofs","via":"index","note":"proof section, not checked"},
      {"source":"mathworld","url":"https://mathworld.wolfram.com/WilsonsTheorem.html","title":"Wilson's Theorem","lang":"en","accessed":"2026-11-25","extent":"statement","via":"index"},
    ],
    "t|ent:wolstenholme-theorem": [
      {"source":"wikipedia","url":"https://en.wikipedia.org/wiki/Wolstenholme's_theorem#A_proof_of_the_theorem","title":"Wolstenholme's theorem","lang":"en","accessed":"2026-11-25","extent":"outline","loc":"section A proof of the theorem","via":"index","note":"proof section, not checked"},
      {"source":"mathworld","url":"https://mathworld.wolfram.com/WolstenholmesTheorem.html","title":"Wolstenholme's Theorem","lang":"en","accessed":"2026-11-25","extent":"statement","via":"index"},
    ],
    "t|ent:zeckendorf-theorem": [
      {"source":"wikipedia","url":"https://en.wikipedia.org/wiki/Zeckendorf's_theorem#Proof","title":"Zeckendorf's theorem","lang":"en","accessed":"2026-11-25","extent":"outline","loc":"section Proof","via":"index","note":"proof section, not checked"},
      {"source":"mathworld","url":"https://mathworld.wolfram.com/ZeckendorfsTheorem.html","title":"Zeckendorf's Theorem","lang":"en","accessed":"2026-11-25","extent":"statement","via":"index"},
    ],
    "t|ent:zolotarev-lemma": [
      {"source":"wikipedia","url":"https://en.wikipedia.org/wiki/Zolotarev's_lemma#Proof","title":"Zolotarev's lemma","lang":"en","accessed":"2026-11-25","extent":"outline","loc":"section Proof","via":"index","note":"proof section, not checked"},
    ],
    "t|ent:zsigmondy-theorem": [
      {"source":"wikipedia","url":"https://en.wikipedia.org/wiki/Zsigmondy's_theorem","title":"Zsigmondy's theorem","lang":"en","accessed":"2026-11-25","extent":"statement","via":"index"},
      {"source":"mathworld","url":"https://mathworld.wolfram.com/ZsigmondyTheorem.html","title":"Zsigmondy Theorem","lang":"en","accessed":"2026-11-25","extent":"statement","via":"index"},
    ],
    "t|fa:hahn-banach-theorem": [
      {"source":"web-math-princeton-edu","url":"https://web.math.princeton.edu/~js129/PDFs/teaching/MAT520_fall_2025/MAT520_Lecture_Notes.pdf","title":"Functional Analysis: Princeton University MAT520 Lecture Notes","authors":"J. Shapiro","year":2025,"lang":"en","accessed":"2026-11-19","proof":"fa:hahn-banach-theorem/one-dimensional-extension","extent":"complete","loc":"proof of Theorem 4.4, p. 36; proof of Theorem 4.5, p. 37","quote":"Now we show we may choose","via":"b509","work":"Shapiro2025"},
    ],
    "t|fa:open-mapping-theorem": [
      {"source":"web-math-princeton-edu","url":"https://web.math.princeton.edu/~js129/PDFs/teaching/MAT520_fall_2025/MAT520_Lecture_Notes.pdf","title":"Functional Analysis: Princeton University MAT520 Lecture Notes","authors":"J. Shapiro","year":2025,"lang":"en","accessed":"2026-11-19","proof":"fa:open-mapping-theorem/baire-category-and-successive","extent":"complete","loc":"p. 31-32 (proof of Theorem 3.37, Steps 1 and 2)","quote":"Using the preceding Claim 3.36, it will suffice to only show that","via":"b509","work":"Shapiro2025"},
    ],
    "t|fa:spectral-theorem-self-adjoint": [
      {"source":"people-math-ethz-ch","url":"https://people.math.ethz.ch/~kowalski/spectral-theory.pdf","title":"Spectral theory in Hilbert spaces (ETH Zürich, FS 09)","authors":"E. Kowalski","year":2009,"lang":"en","accessed":"2026-11-18","proof":"fa:spectral-theorem-self-adjoint/continuous-functional-calculus","extent":"complete","loc":"Chapter 3, Sections 3.1-3.4, file p. 40-57","quote":"possibly with finitely many elements only","via":"b509","work":"Kowalski2009"},
    ],
    "t|fa:uniform-boundedness-principle": [
      {"source":"proofwiki","url":"https://proofwiki.org/wiki/Banach-Steinhaus_Theorem/Normed_Vector_Space","title":"Banach-Steinhaus Theorem/Normed Vector Space","authors":"ProofWiki contributors","year":2023,"lang":"en","accessed":"2026-11-18","proof":"fa:uniform-boundedness-principle/baire-category","extent":"complete","loc":"section \"Proof 1\" (whole section)","quote":"Recall that by hypothesis, for every","via":"b509"},
    ],
    "t|fnt:aks-theorem": [
      {"source":"annals-math-princeton-edu","url":"https://annals.math.princeton.edu/wp-content/uploads/annals-v160-n2-p12.pdf","title":"PRIMES is in P","authors":"Manindra Agrawal, Neeraj Kayal, Nitin Saxena","year":2004,"lang":"en","accessed":"2026-11-18","proof":"fnt:aks-theorem/introspective-exponents","extent":"complete","loc":"Section 4, pp. 785-789 (file pp. 5-9)","quote":"In the remainder of the section, we establish this theorem through a sequence of lemmas","via":"b509"},
    ],
    "t|fnt:northcott-polynomials": [
      {"source":"jmilne-org","url":"https://jmilne.org/math/CourseNotes/ANT.pdf","title":"Algebraic Number Theory","authors":"J. S. Milne","year":2020,"lang":"en","accessed":"2026-11-23","proof":"fnt:northcott-polynomials/bounded-integer-coefficients","extent":"complete","loc":"p. 87 (file p. 89)","via":"b509","work":"Milne2020ANT"},
    ],
    "t|ft:finite-fields": [
      {"source":"jmilne-org","url":"https://jmilne.org/math/CourseNotes/FT.pdf","title":"Fields and Galois Theory (v5.10)","authors":"J. S. Milne","year":2022,"lang":"en","accessed":"2026-11-19","proof":"ft:finite-fields/splitting-field-of-x-q-x","extent":"complete","loc":"Chapter 4, section 'Finite fields', p. 53 (paragraph before Proposition 4.19, the construction after it, proof of Proposition 4.20)","quote":"No harm results if we identify","via":"b509","work":"Milne2022FT"},
    ],
    "t|ft:hilbert-17th-artin": [
      {"source":"arxiv","url":"https://arxiv.org/abs/2205.04211","title":"Real Algebraic Geometry, Positivity and Convexity (lecture notes)","authors":"Markus Schweighofer","year":2022,"lang":"en","accessed":"2026-11-19","proof":"ft:hilbert-17th-artin/ordering-in-which-f","extent":"complete","loc":"§2.5, p. 54 (Lemma 2.5.1 and proof of Theorem 2.5.2)","quote":"follows from Lemma 2.5.1. We show","via":"b509","work":"Schweighofer2022"},
    ],
    "t|ga:birkhoff-representation-finite": [
      {"source":"wikipedia","url":"https://en.wikipedia.org/wiki/Birkhoff's_representation_theorem","title":"Birkhoff's representation theorem","lang":"en","accessed":"2026-11-25","extent":"statement","via":"index"},
    ],
    "t|ga:boolean-prime-ideal-theorem": [
      {"source":"wikipedia","url":"https://en.wikipedia.org/wiki/Boolean_prime_ideal_theorem","title":"Boolean prime ideal theorem","lang":"en","accessed":"2026-11-25","extent":"statement","via":"index"},
      {"source":"planetmath","url":"https://planetmath.org/booleanprimeidealtheorem","title":"Boolean prime ideal theorem","lang":"en","accessed":"2026-11-25","extent":"statement","via":"index"},
    ],
    "t|ga:dedekind-macneille-theorem": [
      {"source":"wikipedia","url":"https://en.wikipedia.org/wiki/Dedekind%E2%80%93MacNeille_completion#Proof_of_the_Dedekind–MacNeille_theorem","title":"Dedekind–MacNeille completion","lang":"en","accessed":"2026-11-25","extent":"outline","loc":"section Proof of the Dedekind–MacNeille theorem","via":"index","note":"proof section, not checked"},
    ],
    "t|ga:esakia-duality": [
      {"source":"wikipedia","url":"https://en.wikipedia.org/wiki/Esakia_duality","title":"Esakia duality","lang":"en","accessed":"2026-11-25","extent":"statement","via":"index"},
    ],
    "t|ga:finite-lattice-representation-problem": [
      {"source":"wikipedia","url":"https://en.wikipedia.org/wiki/Finite_lattice_representation_problem","title":"Finite lattice representation problem","lang":"en","accessed":"2026-11-25","extent":"statement","via":"index"},
    ],
    "t|ga:hahn-embedding": [
      {"source":"wikipedia","url":"https://en.wikipedia.org/wiki/Hahn_embedding_theorem","title":"Hahn embedding theorem","lang":"en","accessed":"2026-11-25","extent":"statement","via":"index"},
    ],
    "t|ga:holder-theorem": [
      {"source":"wikipedia","url":"https://en.wikipedia.org/wiki/H%C3%B6lder's_theorem#Proof","title":"Hölder's theorem","lang":"en","accessed":"2026-11-25","extent":"outline","loc":"section Proof","via":"index","note":"proof section, not checked"},
    ],
    "t|ga:homomorphism-theorem": [
      {"source":"wikipedia","url":"https://en.wikipedia.org/wiki/Fundamental_theorem_on_homomorphisms#Proof","title":"Fundamental theorem on homomorphisms","lang":"en","accessed":"2026-11-25","extent":"outline","loc":"section Proof","via":"index","note":"proof section, not checked"},
    ],
    "t|ga:kleene-fixed-point-theorem": [
      {"source":"wikipedia","url":"https://en.wikipedia.org/wiki/Kleene_fixed-point_theorem#Proof","title":"Kleene fixed-point theorem","lang":"en","accessed":"2026-11-25","extent":"outline","loc":"section Proof","via":"index","note":"proof section, not checked"},
    ],
    "t|ga:knaster-tarski": [
      {"source":"wikipedia","url":"https://en.wikipedia.org/wiki/Knaster%E2%80%93Tarski_theorem#Proof","title":"Knaster–Tarski theorem","lang":"en","accessed":"2026-11-25","extent":"outline","loc":"section Proof","via":"index","note":"proof section, not checked"},
    ],
    "t|ga:priestley-duality": [
      {"source":"wikipedia","url":"https://en.wikipedia.org/wiki/Priestley_space","title":"Priestley space","lang":"en","accessed":"2026-11-25","extent":"statement","via":"index"},
    ],
    "t|ga:robbins-theorem": [
      {"source":"wikipedia","url":"https://en.wikipedia.org/wiki/Robbins_algebra#McCune's_proof","title":"Robbins algebra","lang":"en","accessed":"2026-11-25","extent":"outline","loc":"section McCune's proof","via":"index","note":"proof section, not checked"},
      {"source":"mathworld","url":"https://mathworld.wolfram.com/RobbinsConjecture.html","title":"Robbins Conjecture","lang":"en","accessed":"2026-11-25","extent":"statement","via":"index"},
    ],
    "t|ga:shannon-expansion": [
      {"source":"wikipedia","url":"https://en.wikipedia.org/wiki/Boole's_expansion_theorem","title":"Boole's expansion theorem","lang":"en","accessed":"2026-11-25","extent":"statement","via":"index"},
    ],
    "t|ga:stone-duality": [
      {"source":"wikipedia","url":"https://en.wikipedia.org/wiki/Stone_duality","title":"Stone duality","lang":"en","accessed":"2026-11-25","extent":"statement","via":"index"},
    ],
    "t|ga:stone-representation-theorem": [
      {"source":"wikipedia","url":"https://en.wikipedia.org/wiki/Stone's_representation_theorem_for_Boolean_algebras","title":"Stone's representation theorem for Boolean algebras","lang":"en","accessed":"2026-11-25","extent":"statement","via":"index"},
    ],
    "t|ga:tarski-high-school-problem": [
      {"source":"wikipedia","url":"https://en.wikipedia.org/wiki/Tarski's_high_school_algebra_problem","title":"Tarski's high school algebra problem","lang":"en","accessed":"2026-11-25","extent":"statement","via":"index"},
    ],
    "t|gal:abel-ruffini": [
      {"source":"jmilne-org","url":"https://jmilne.org/math/CourseNotes/FT.pdf","title":"Fields and Galois Theory","authors":"James S. Milne","year":2022,"lang":"en","accessed":"2026-11-18","proof":"gal:abel-ruffini/galois-criterion","extent":"complete","loc":"pp. 80-81 (Theorem 5.40 with proof) together with Theorem 5.34, pp. 77-78","quote":"If we can show that the homomorphism","via":"b509","work":"Milne2022FT"},
      {"source":"css-au-dk","url":"https://css.au.dk/fileadmin/reposs/reposs-011.pdf","title":"The Mathematics of Niels Henrik Abel: Continuation and New Approaches in Mathematics During the 1820s","authors":"Henrik Kragh Sørensen","year":2010,"lang":"en","accessed":"2026-11-18","proof":"gal:abel-ruffini/abel-s-proof","extent":"outline","loc":"Chapter 6, Sections 6.2-6.6, pp. 99-122 (file pp. 129-152)","quote":"these preliminary sections were combined to provide","via":"b509","note":"Not complete according to B0: The text is a historical analysis that reports Abel's steps ('Abel claimed', 'tacitly applied') and points out tacit uses of Lagrange's theorem on resolvents and Waring's formulae without carrying them out itself."},
    ],
    "t|gal:artin-fixed-field": [
      {"source":"jmilne-org","url":"https://jmilne.org/math/CourseNotes/FT.pdf","title":"Fields and Galois Theory","authors":"James S. Milne","year":2022,"lang":"en","accessed":"2026-11-20","proof":"gal:artin-fixed-field/linear-algebra-with-dedekind","extent":"complete","loc":"p. 38","via":"b509","work":"Milne2022FT"},
    ],
    "t|gal:fundamental-theorem-of-galois-theory": [
      {"source":"jmilne-org","url":"https://jmilne.org/math","title":"Fields and Galois Theory","authors":"James S. Milne","year":2022,"lang":"en","accessed":"2026-11-20","proof":"gal:fundamental-theorem-of-galois-theory/artin-s-fixed-field-theorem","extent":"complete","loc":"Proof of Theorem 3.17, pp. 39-40","quote":"For the first statement, we have to show that","via":"b509","work":"Milne2022FT"},
      {"source":"dummit-cos-northeastern-edu","url":"https://dummit.cos.northeastern.edu/teaching_fa20_5111/5111_lecture_20_the_fundamental_theorem_of_galois_theory.pdf","title":"Math 5111 (Algebra 1), Lecture #20: The Fundamental Theorem of Galois Theory","authors":"Dummit (course slides, Northeastern University)","year":2020,"lang":"en","accessed":"2026-11-22","proof":"gal:fundamental-theorem-of-galois-theory/artin-s-fixed-field-theorem","extent":"complete","loc":"Theorem 'Degree of Fixed Fields' ([K : E] = |H|) with proof, slides 10-15; proof of the Fundamental Theorem, slides 'Putting The Fun in Fundamental Theorem, I-XII' (slides 26-37)","quote":"We have now developed all of the preliminaries, so we now","via":"agent","note":"Second text of the Artin approach, lecture slides of a one-semester course; proves the fixed-field degree theorem via independence of automorphisms in the same lecture and then all parts, including Gal(E/F) = G/H."},
      {"source":"drorbn-net","url":"https://drorbn.net/index.php?title=08-401/The_Fundamental_Theorem","title":"08-401/The Fundamental Theorem","authors":"Dror Bar-Natan","year":2008,"lang":"en","accessed":"2026-11-18","proof":"gal:fundamental-theorem-of-galois-theory/primitive-element-dedekind","extent":"complete","loc":"section Proof of The Fundamental Theorem (The Bijection, The Properties)","quote":"By the Primitive Element Theorem (Lemma 3) we know that there is some element","via":"b509"},
      {"source":"proofwiki","url":"https://proofwiki.org/wiki/Fundamental_Theorem_of_Galois_Theory#Proof","title":"Fundamental Theorem of Galois Theory","lang":"en","accessed":"2026-11-22","extent":"outline","loc":"section Proof","via":"index","note":"proof section, not checked"},
      {"source":"wikipedia","url":"https://en.wikipedia.org/wiki/Fundamental_theorem_of_Galois_theory","title":"Fundamental theorem of Galois theory","lang":"en","accessed":"2026-11-22","extent":"statement","via":"index"},
      {"source":"mathworld","url":"https://mathworld.wolfram.com/FundamentalTheoremofGaloisTheory.html","title":"Fundamental Theorem of Galois Theory","lang":"en","accessed":"2026-11-22","extent":"statement","via":"index"},
      {"source":"planetmath","url":"https://planetmath.org/fundamentaltheoremofgaloistheory","title":"fundamental theorem of Galois theory","lang":"en","accessed":"2026-11-22","extent":"statement","via":"index"},
    ],
    "t|gal:galois-characterizations": [
      {"source":"jmilne-org","url":"https://jmilne.org/math/CourseNotes/FT.pdf","title":"Fields and Galois Theory","authors":"James S. Milne","year":2022,"lang":"en","accessed":"2026-11-20","proof":"gal:galois-characterizations/counting-embeddings-and-fixed","extent":"complete","loc":"pp. 37-38","via":"b509","work":"Milne2022FT"},
    ],
    "t|gal:solvability-by-radicals": [
      {"source":"jmilne-org","url":"https://jmilne.org/math/CourseNotes/FT.pdf","title":"Fields and Galois Theory","authors":"James S. Milne","year":2022,"lang":"en","accessed":"2026-11-18","proof":"gal:solvability-by-radicals/radical-towers-as-kummer","extent":"complete","loc":"pp. 77-78, proof of Theorem 5.34","quote":"The lemma shows that the Galois group of","via":"b509","work":"Milne2022FT"},
    ],
    "t|geo:calabi-yau-theorem": [
      {"source":"gamma-im-uj-edu-pl","url":"https://gamma.im.uj.edu.pl/~blocki/publ/ln/tln.pdf","title":"The Calabi-Yau Theorem","authors":"Zbigniew Błocki","year":2012,"lang":"en","accessed":"2026-11-18","proof":"geo:calabi-yau-theorem/continuity-method","extent":"complete","loc":"Sections 5.3-5.6, pp. 207-223 (file pp. 7-23)","quote":"The aim of this section is to reduce the proof of Theorem 5.3 to showing the estimate","via":"b509"},
    ],
    "t|geo:classical-constructions-impossible": [
      {"source":"jmilne-org","url":"https://jmilne.org/math/CourseNotes/FT.pdf","title":"Fields and Galois Theory","authors":"James S. Milne","year":2022,"lang":"en","accessed":"2026-11-18","proof":"geo:classical-constructions-impossible/irreducible-cubics","extent":"complete","loc":"p. 23, proofs of Corollaries 1.39 and 1.40","quote":"The problem is to construct a cube with volume 2","via":"b509","work":"Milne2022FT"},
    ],
    "t|geo:gauss-bonnet-global": [
      {"source":"math-franklin-uga-edu","url":"https://math.franklin.uga.edu/sites/default/files/inline-files/ShifrinDiffGeo.pdf","title":"Differential Geometry: A First Course in Curves and Surfaces","authors":"Theodore Shifrin","year":2021,"lang":"en","accessed":"2026-11-19","proof":"geo:gauss-bonnet-global/summing-over-a-triangulation","extent":"complete","loc":"proof of Theorem 1.8, pp. 86-87 (file pp. 88-89), and Corollary 1.11, p. 88","quote":"we will distinguish vertices on the boundary and in the interior","via":"b509"},
    ],
    "t|geo:isoperimetric-inequality": [
      {"source":"library-slmath-org","url":"https://library.slmath.org/books/Book31/files/ball.pdf","title":"An Elementary Introduction to Modern Convex Geometry","authors":"Keith Ball","year":1997,"lang":"en","accessed":"2026-11-19","proof":"geo:isoperimetric-inequality/brunn-minkowski-for-k-epsilon","extent":"complete","loc":"Lecture 5, pp. 28-29, proof of Theorem 5.3","quote":"whose volume is equal to that of","via":"b509"},
      {"source":"math-utah-edu","url":"https://math.utah.edu/~treiberg/isoperim/isop.pdf","title":"Inequalities that Imply the Isoperimetric Inequality","authors":"Andrejs Treibergs","year":2002,"lang":"en","accessed":"2026-11-18","proof":"geo:isoperimetric-inequality/fourier-series-in-the-plane","extent":"complete","loc":"Section 6, pp. 11-14 (Wirtinger's inequality and Hurwitz's proof)","quote":"We suppose that the boundary curve has length L is parameterized by arclength","via":"b509"},
      {"source":"pagine-dm-unipi-it","url":"https://pagine.dm.unipi.it/pratelli/Corsi/202122AnSup/Isoperimetric%20inequality.pdf","title":"Proof of the isoperimetric inequality","authors":"Aldo Pratelli","year":2021,"lang":"en","accessed":"2026-11-18","proof":"geo:isoperimetric-inequality/steiner-symmetrization","extent":"complete","loc":"pp. 1-10 (Lemmas 2-9, Propositions 10-11, proof of Theorem 1 on pp. 9-10)","quote":"be an isoperimetric set of volume m, which exists by","via":"b509"},
      {"source":"arxiv","url":"https://arxiv.org/abs/1011.2911","title":"Five lectures on optimal transportation: geometry, regularity and applications","authors":"Robert J. McCann, Nestor Guillen","year":2010,"lang":"en","accessed":"2026-11-18","proof":"geo:isoperimetric-inequality/optimal-transport","extent":"outline","loc":"Section 1.6, pp. 5-6","quote":"to be uniformly distributed","via":"b509","note":"Not complete according to B0: The divergence theorem is applied to the Brenier map Du on the boundary of M+ without discussing its regularity up to the boundary."},
    ],
    "t|geo:mostow-rigidity": [
      {"source":"numdam-org","url":"https://numdam.org/item/PMIHES_1968__34__53_0.pdf","title":"Quasi-conformal mappings in n-space and the rigidity of hyperbolic space forms","authors":"G. D. Mostow","year":1968,"lang":"en","accessed":"2026-11-18","proof":"geo:mostow-rigidity/boundary-map","extent":"complete","loc":"Sections 1-12, pp. 53-104 (file pp. 2-53)","quote":"denote the simply connected covering manifolds","via":"b509"},
    ],
    "t|geo:nash-embedding-theorem": [
      {"source":"arxiv","url":"https://arxiv.org/abs/2606.13564","title":"Nash's theorem via Günther's trick","authors":"Anton Petrunin","year":2026,"lang":"en","accessed":"2026-11-19","proof":"geo:nash-embedding-theorem/guenther-fixed-point","extent":"outline","loc":"Sections 2-6, pp. 3-17","quote":"Now we will reduce the main theorem to this restricted version","via":"b509","note":"Not complete according to B0: The proof is complete for compact manifolds, but the reduction of the non-compact case (Step 4 of Section 3) is only indicated."},
      {"source":"arxiv","url":"https://arxiv.org/abs/1606.02551","title":"The masterpieces of John Forbes Nash Jr.","authors":"Camillo De Lellis","year":2017,"lang":"en","accessed":"2026-11-18","proof":"geo:nash-embedding-theorem/nash-implicit-function","extent":"complete","loc":"Sections 3.2-3.9, pp. 39-64 (file pp. 40-65)","quote":"In order to exploit Theorem 3.2.3, Nash constructs an embedding","via":"b509"},
    ],
    "t|geo:parallel-postulate-independent": [
      {"source":"mn-uio-no","url":"https://mn.uio.no/math/personer/vit/rognes/kurs/mat4510h15/notes.271115.pdf","title":"MAT4510 Geometric structures, lecture notes","authors":"John Rognes","year":2015,"lang":"en","accessed":"2026-11-18","proof":"geo:parallel-postulate-independent/poincare-s-half-plane-model","extent":"outline","loc":"Sections 5-9, pp. 15-30, in particular Proposition 9.8 with proof, pp. 29-30","quote":"Then there is a unique FLT m","via":"b509","note":"Not complete according to B0: The incidence and betweenness axioms are delegated to Chapter 1 of Jahren's book ('[[Start with Chapter 1.]]', Section 4.1, p. 14), and Lemma 9.7 is omitted with a reference to Lemma 2.4.5 in Jahren's book."},
    ],
    "t|geo:platonic-solids": [
      {"source":"sites-math-washington-edu","url":"https://sites.math.washington.edu/~julia/teaching/445_Spring2013/Paper_Euler.pdf","title":"Euler's formula and Platonic solids","authors":"David Clark, Kelsey Kyllo, Kurt Maugerle, Yue Yuan Zhang","year":2013,"lang":"en","accessed":"2026-11-19","proof":"geo:platonic-solids/euler-s-formula","extent":"outline","loc":"Section VII, pp. 10-12, with Theorem 1 (Euler's formula), Section IV, p. 5","quote":"Let's denote the following for a polyhedron","via":"b509","note":"Not complete according to B0: The counting argument stops at the five possible pairs, and the passage from a pair to a unique solid up to similarity is only asserted in the final chart."},
    ],
    "t|geo:pythagorean-theorem": [
      {"source":"proofwiki","url":"https://proofwiki.org/wiki/Pythagoras%27s_Theorem/Proof_2","title":"Pythagoras's Theorem/Proof 2","authors":"ProofWiki contributors","year":2025,"lang":"en","accessed":"2026-11-18","proof":"geo:pythagorean-theorem/similar-triangles","extent":"complete","loc":"section Proof","quote":"using the fact that all the triangles involved are similar","via":"b509"},
      {"source":"proofwiki","url":"https://proofwiki.org/wiki/Pythagoras%27s_Theorem/Classic_Proof","title":"Pythagoras's Theorem/Classic Proof","authors":"ProofWiki contributors","year":2025,"lang":"en","accessed":"2026-11-18","proof":"geo:pythagorean-theorem/euclid-s-windmill-proof","extent":"complete","loc":"section Proof","quote":"are both right angles, from Two Angles making Two Right Angles make Straight Line it follows that","via":"b509"},
      {"source":"proofwiki","url":"https://proofwiki.org/wiki/Pythagoras%27s_Theorem/Proof_5","title":"Pythagoras's Theorem/Proof 5","authors":"ProofWiki contributors","year":2025,"lang":"en","accessed":"2026-11-18","proof":"geo:pythagorean-theorem/rearrangement","extent":"complete","loc":"section Proof","quote":"The two squares both have the same area, that is","via":"b509"},
    ],
    "t|geo:squaring-the-circle-impossible": [
      {"source":"jmilne-org","url":"https://jmilne.org/math/CourseNotes/FT.pdf","title":"Fields and Galois Theory","authors":"James S. Milne","year":2022,"lang":"en","accessed":"2026-11-18","proof":"geo:squaring-the-circle-impossible/constructible-numbers","extent":"complete","loc":"p. 23, proof of Corollary 1.41","quote":"A square with thesame area as a circle of radius","via":"b509","work":"Milne2022FT"},
    ],
    "t|geo:theorema-egregium": [
      {"source":"math-franklin-uga-edu","url":"https://math.franklin.uga.edu/sites/default/files/inline-files/ShifrinDiffGeo.pdf","title":"Differential Geometry: A First Course in Curves and Surfaces","authors":"Theodore Shifrin","year":2021,"lang":"en","accessed":"2026-11-19","proof":"geo:theorema-egregium/gauss-equation","extent":"complete","loc":"Chapter 2, Section 3, p. 60 (file p. 62)","quote":"From any of the Gauss equations, we see that","via":"b509"},
    ],
    "t|gm:minimax-theorem": [
      {"source":"timroughgarden-org","url":"https://timroughgarden.org/w16/l/l10.pdf","title":"CS261: A Second Course in Algorithms, Lecture #10: The Minimax Theorem and Algorithms for Linear Programming","authors":"Tim Roughgarden","year":2016,"lang":"en","accessed":"2026-11-19","proof":"gm:minimax-theorem/the-two-players-programs","extent":"complete","loc":"Section 1.4 'From LP Duality to Minimax', pp. 3-5 (file pp. 3-5)","quote":"We now proceed to derive Theorem 1.1 from LP duality","via":"b509"},
      {"source":"eml-berkeley-edu","url":"https://eml.berkeley.edu/~fechenique/lecture_notes/minimax.pdf","title":"The Minimax Theorem (Econ 201B lecture note)","authors":"Federico Echenique","lang":"en","accessed":"2026-11-19","proof":"gm:minimax-theorem/separation","extent":"complete","loc":"'Proof of the theorem', pp. 1-3 (file pp. 1-3)","quote":"The main point of the Minimax Theorem is that inequality","via":"b509"},
      {"source":"maths-tcd-ie","url":"https://maths.tcd.ie/~dwilkins/Courses/MA3486/MA3486_Hil2018_Lectures/MA3486_Hil2018_Lecture22.pdf","title":"MA3486 Fixed Point Theorems and Economic Equilibria, Lecture 22","authors":"David R. Wilkins","year":2018,"lang":"en","accessed":"2026-11-19","proof":"gm:minimax-theorem/fixed-point","extent":"complete","loc":"Proof of Theorem 7.1, slides 17-18 (file pp. 17-18)","quote":"An application of Berge","via":"b509","work":"Wilkins2018"},
      {"source":"msp-org","url":"https://msp.org/pjm/1958/8-1/pjm-v8-n1-p14-s.pdf","title":"On general minimax theorems","authors":"Maurice Sion","year":1958,"lang":"en","accessed":"2026-11-19","proof":"gm:minimax-theorem/special-case-of-sion","extent":"complete","loc":"Proof of Theorem 3.4, p. 174 (file p. 5)","quote":"compact, a finite number of the","via":"b509"},
    ],
    "t|gm:nash-existence": [
      {"source":"cs-ubc-ca","url":"https://cs.ubc.ca/~jiang/papers/NashReport.pdf","title":"A Tutorial on the Proof of the Existence of Nash Equilibria","authors":"Albert Xin Jiang, Kevin Leyton-Brown","year":2009,"lang":"en","accessed":"2026-11-19","proof":"gm:nash-existence/nash-s-improvement-map","extent":"complete","loc":"Proof of Theorem 23, pp. 9-10 (file pp. 9-10)","quote":"We must now show that the fixed points of f are the Nash equilibria","via":"b509"},
      {"source":"ocw-mit-edu","url":"https://ocw.mit.edu/courses/6-254-game-theory-with-engineering-applications-spring-2010/bf82ebe9ffcd2401d5c59df93ee9a200_MIT6_254S10_lec05.pdf","title":"6.254 Game Theory with Engineering Applications, Lecture 5: Existence of a Nash Equilibrium","authors":"Asu Ozdaglar","year":2010,"lang":"en","accessed":"2026-11-19","proof":"gm:nash-existence/best-responses-and-kakutani","extent":"complete","loc":"slides 'Proof of Nash's Theorem' and 'Proof (continued)', slides 16-19 (file pp. 16-19)","quote":"The idea is to apply Kakutani","via":"b509"},
    ],
    "t|gr:euler-hierholzer-theorem": [
      {"source":"proofwiki","url":"https://proofwiki.org/wiki/Characteristics_of_Eulerian_Graph","title":"Characteristics of Eulerian Graph","authors":"ProofWiki contributors","year":2025,"lang":"en","accessed":"2026-11-18","proof":"gr:euler-hierholzer-theorem/joining-cycles-hierholzer","extent":"complete","loc":"sections \"Proof of Necessary Condition\" and \"Proof of Sufficient Condition\", \"Proof 1\"","quote":"If there is more than one vertex in","via":"b509"},
    ],
    "t|gr:euler-polyhedron-formula": [
      {"source":"proofwiki","url":"https://proofwiki.org/wiki/Euler%27s_Theorem_for_Planar_Graphs","title":"Euler's Theorem for Planar Graphs","authors":"ProofWiki contributors","year":2025,"lang":"en","accessed":"2026-11-18","proof":"gr:euler-polyhedron-formula/induction-on-the-edges-outside","extent":"outline","loc":"section \"Proof 2\" (whole section)","quote":"This proof will proceed by removing elements of graph","via":"b509","note":"Not complete according to B0: The argument that removing an edge between two distinct faces keeps the graph connected carries an Explain notice ('Not sure about the reasoning for this'), so the page itself marks this step as not justified."},
      {"source":"ics-uci-edu","url":"https://ics.uci.edu/~eppstein/junkyard/euler/interdig.html","title":"Euler's Formula, Proof 1: Interdigitating Trees (The Geometry Junkyard)","authors":"David Eppstein","lang":"en","accessed":"2026-11-19","proof":"gr:euler-polyhedron-formula/dual-spanning-trees","extent":"complete","loc":"whole page, first two paragraphs","quote":"Choose any spanning tree","via":"b509","work":"EppsteinInterdigitatingTrees"},
    ],
    "t|gr:four-color-theorem": [
      {"source":"thomas-math-gatech-edu","url":"https://thomas.math.gatech.edu/PAP/fc.pdf","title":"The four-colour theorem","authors":"Neil Robertson, Daniel Sanders, Paul Seymour, Robin Thomas","year":1997,"lang":"en","accessed":"2026-11-22","proof":"gr:four-color-theorem/robertson-sanders-seymour","extent":"complete","loc":"Sections 2-4, pp. 3-20 (derivation of the 4CT from (2.1), (2.2), (2.3) on p. 4; reducibility in section 3, unavoidability in section 4; machine-checkable proofs in section 7)","quote":"From (2.1), (2.2) and (2.3) it follows that","via":"agent","note":"Author version (February 1994, revised 16 January 1997) of J. Combin. Theory Ser. B 70 (1997) 2-44 on the page of Robin Thomas. Complete under the rule on computations: the paper carries out every step itself and states the two computer-checked statements (3.2) (reducibility of the 633 configurations) and (4.9) (the five cartwheel cases); it says that it gives no proofs of (3.2) and (4.9) in the text and makes the programs and data public for checking. The coordinator should confirm that this counts as complete."},
      {"source":"wikipedia","url":"https://en.wikipedia.org/wiki/Four_color_theorem#Proof_by_computer","title":"Four color theorem","lang":"en","accessed":"2026-11-22","extent":"outline","loc":"section Proof by computer","via":"index","note":"proof section, not checked"},
      {"source":"proofwiki","url":"https://proofwiki.org/wiki/Four_Color_Theorem","title":"Four Color Theorem","lang":"en","accessed":"2026-11-22","extent":"statement","flag":"requires-proof","via":"index"},
      {"source":"mathworld","url":"https://mathworld.wolfram.com/Four-ColorTheorem.html","title":"Four-Color Theorem","lang":"en","accessed":"2026-11-22","extent":"statement","via":"index"},
    ],
    "t|gr:graph-minor-theorem": [
      {"source":"web-math-princeton-edu","url":"https://web.math.princeton.edu/~pds/papers/GM20/GM20.pdf","title":"Graph minors. XX. Wagner's conjecture","authors":"Neil Robertson, P. D. Seymour","year":2004,"lang":"en","accessed":"2026-11-25","proof":"gr:graph-minor-theorem/graph-minors-i-xx-robertson","extent":"complete","loc":"Section 1 (reduction of Wagner's conjecture to 1.1 via 1.2 and 1.3) and Sections 2-10 (proof of 1.1)","quote":"We prove Wagner's conjecture, that for every infinite set of finite graphs, one of its members is","via":"agent","note":"Final paper of the series, on Seymour's own page (J. Combin. Theory Ser. B 92, 2004); cites the structure theorems of Graph Minors I-XIX with exact references (very long proof)."},
    ],
    "t|gt:classification-of-finite-simple-groups": [
      {"source":"authors-library-caltech-edu","url":"https://authors.library.caltech.edu/records/5b4mm-frv50/files/ASCnams04.pdf?download=1","title":"The Status of the Classification of the Finite Simple Groups","authors":"Michael Aschbacher","year":2004,"lang":"en","accessed":"2026-11-22","proof":"gt:classification-of-finite-simple-groups/first-generation-proof-up","extent":"outline","loc":"Notices of the AMS 51 (2004), pp. 738-739 (file pp. 3-4), from 'It is time for some specifics'","quote":"It is time for some specifics: The proof of the","via":"agent","note":"Survey that describes the structure of the original proof (Step 1 local structure, Step 2 identification; Case I characteristic 2-type, Case II not; quasithin case closed by Aschbacher and Smith) without carrying it out. Offered freely in the Caltech authors repository (access 'Open'); the record states 'No commercial reproduction, distribution, display or performance rights in this work are provided', (c) AMS."},
      {"source":"wikipedia","url":"https://en.wikipedia.org/wiki/Classification_of_finite_simple_groups#Overview_of_the_proof_of_the_classification_theorem","title":"Classification of finite simple groups","lang":"en","accessed":"2026-11-22","extent":"outline","loc":"section Overview of the proof of the classification theorem","via":"index","note":"proof section, not checked"},
      {"source":"proofwiki","url":"https://proofwiki.org/wiki/Classification_of_Finite_Simple_Groups","title":"Classification of Finite Simple Groups","lang":"en","accessed":"2026-11-22","extent":"statement","via":"index"},
      {"source":"mathworld","url":"https://mathworld.wolfram.com/ClassificationTheoremofFiniteGroups.html","title":"Classification Theorem of Finite Groups","lang":"en","accessed":"2026-11-22","extent":"statement","via":"index"},
    ],
    "t|gt:feit-thompson": [
      {"source":"msp-org","url":"https://msp.org/pjm/1963/13-3/pjm-v13-n3-s.pdf","title":"Solvability of groups of odd order","authors":"Walter Feit, John G. Thompson","year":1963,"lang":"en","accessed":"2026-11-19","proof":"gt:feit-thompson/local-analysis-and-character","extent":"complete","loc":"Chapters IV-VI, pp. 845-1027 (file pp. 73-255), using the general results of Chapters I-III; end of proof at the close of Section 39, p. 1027 (file p. 255)","quote":"In this chapter, we begin the proof of the main theorem of this","via":"b509"},
    ],
    "t|gt:lagrange-theorem": [
      {"source":"proofwiki","url":"https://proofwiki.org/wiki/Lagrange%27s_Theorem_(Group_Theory)","title":"Lagrange's Theorem (Group Theory)","authors":"ProofWiki contributors","year":2025,"lang":"en","accessed":"2026-11-19","proof":"gt:lagrange-theorem/counting-cosets","extent":"complete","loc":"section 'Proof 1'","quote":"Consider the mapping","via":"b509"},
    ],
    "t|gt:monster-existence": [
      {"source":"arxiv","url":"https://arxiv.org/abs/2508.01037","title":"The Order of the Monster Finite Simple Group","authors":"Gerald Höhn, Martin Seysen","year":2025,"lang":"en","accessed":"2026-11-25","extent":"complete","loc":"Section 2 (the Monster as the group generated by 2^{1+24}.Co1 and a triality element on the Griess algebra), Theorem 5.1 (order) and Theorem 5.6 (simplicity), pp. 23-25","quote":"Our proof is self-contained, requiring only established properties of the Conway group","via":"agent","note":"Preprint 2025; construction after Conway (1985), order by computer calculation with the package mmgroup, simplicity proved in Section 5; a different proof of finiteness and order than Griess's, therefore entered for the statement."},
    ],
    "t|gt:sylow-theorems": [
      {"source":"wikipedia","url":"https://en.wikipedia.org/wiki/Sylow_theorems","title":"Sylow theorems","authors":"Wikipedia contributors","year":2026,"lang":"en","accessed":"2026-11-19","proof":"gt:sylow-theorems/wielandt-s-proof","extent":"complete","loc":"section 'Proof of the Sylow theorems': Theorem 1 (Wielandt), Lemma, Theorems 2 and 3 with proofs","quote":"The following proofs are based on combinatorial arguments of Wielandt","via":"b509","work":"WPSylowTheorems"},
      {"source":"jmilne-org","url":"https://jmilne.org/math/CourseNotes/GT.pdf","title":"Group Theory (v4.01), Chapter 5 'The Sylow Theorems; Applications'","authors":"J. S. Milne","year":2025,"lang":"en","accessed":"2026-11-22","proofs":["gt:sylow-theorems/wielandt-s-proof","gt:sylow-theorems/embedding-into-gln-p"],"extent":"complete","loc":"Chapter 5, section 'The Sylow theorems', pp. 77-80: Lemma 5.1, proof of Theorem 5.2 (Sylow I, action on the subsets with p^a elements), Example 5.3 (Sylow subgroup of GL_n(F_p)), Lemma 5.7 and proof of Theorem 5.6 (Sylow II (a) conjugacy, (b) n_p ≡ 1 mod p and n_p | m, (c)); section 'Alternative approach to the Sylow theorems', pp. 81-82: Theorem 5.12 and second proofs of Sylow I and II(a,c) via Cayley's theorem and the embedding into GL_n(F_p)","quote":"According to (4.17), it suffices to prove this with","via":"agent","note":"Wielandt's proof: existence by the action of G on the subsets with p^a elements, the binomial coefficient shown prime to p by comparing powers of p factor by factor; conjugacy and counting by conjugation actions of a Sylow subgroup and a p-subgroup on the set of Sylow subgroups. Embedding proof: G embeds into S_n and into GL_n(F_p), whose unitriangular matrices are a Sylow subgroup (Example 5.3); Theorem 5.12 lets the subgroup act through the double coset counting formula (Exercise 4-18 (c), named 'Double coset counting formula' in the text), which is the decomposition of the action of G on the cosets of S; the alternative section begins 'We briefly forget that we have proved the Sylow theorems'. The counting n_p ≡ 1 mod p and n_p | m is proved in Theorem 5.6 (b). Complete because every step is carried out or cites a numbered result of the text. File pages equal printed pages. Offered by the author under CC BY-NC-SA 4.0."},
      {"source":"jmilne-org","url":"https://jmilne.org/math/CourseNotes/GT.pdf","title":"Group Theory (course notes, v4.01), Chapter 5 'The Sylow Theorems; Applications'","authors":"J. S. Milne","year":2025,"lang":"en","accessed":"2026-11-22","proof":"gt:sylow-theorems/wielandt-s-proof","extent":"complete","loc":"Chapter 5, section 'The Sylow theorems', pp. 77-80: Lemma 5.1, proof of Theorem 5.2 (Sylow I), Lemma 5.7, proof of Theorem 5.6 (Sylow II (a)-(c))","quote":"According to (4.17), it suffices to prove this with","via":"agent","note":"Existence by the action of G on the subsets of size p^r, with the p-adic valuation of the binomial coefficient computed directly; conjugacy, count and containment by the action on the set of Sylow subgroups with the fixed point lemma 5.1 and Lemma 5.7, all proved in the text. Offered by the author under CC BY-NC-SA 4.0. The section 'Alternative approach to the Sylow theorems' (pp. 81-82, Theorem 5.12) carries out the embedding into GL_n(F_p) for existence and for parts (a), (c) of Sylow II, but not the count."},
      {"source":"ocw-mit-edu","url":"https://ocw.mit.edu/courses/res-18-011-algebra-i-student-notes-fall-2021/mit18_701f21_lec23.pdf","title":"Algebra I Student Notes, Lecture 23: Proofs and Applications of the Sylow Theorems","authors":"Jakin Ng, Sanjana Das, Ethan Yang (notes of lectures by Davesh Maulik)","year":2021,"lang":"en","accessed":"2026-11-22","proof":"gt:sylow-theorems/wielandt-s-proof","extent":"complete","loc":"Section 23.3, pp. 115-118 (file pp. 2-5): proofs of Theorem 23.4 (Sylow I) with Lemmas 23.5 and 23.6, Theorem 23.7 (Sylow II), Theorem 23.8 (Sylow III) with Fact 23.9","quote":"Take G such that","via":"agent","note":"Student notes of MIT course 18.701 on MIT OpenCourseWare. Lemma 23.5 (the binomial coefficient is m modulo p) is only sketched; it is a numbered computational lemma whose result can be checked directly. The display of Lemma 23.5 misprints the first congruence as '= 0 (mod p)'; the proof uses correctly that p does not divide |S|."},
      {"source":"judsonbooks-org","url":"https://judsonbooks.org/aata-files/aata-html/sylow-section-sylow-theorems.html","title":"Abstract Algebra: Theory and Applications, Section 15.1 'The Sylow Theorems'","authors":"Thomas W. Judson","lang":"en","accessed":"2026-11-19","proof":"gt:sylow-theorems/induction-with-the-class","extent":"complete","loc":"Section 15.1, proof of Theorem 15.1.4","quote":"We induct on the order of","via":"b509"},
      {"source":"kconrad-math-uconn-edu","url":"https://kconrad.math.uconn.edu/blurbs/grouptheory/sylowpf.pdf","title":"The Sylow theorems","authors":"Keith Conrad","lang":"en","accessed":"2026-11-19","proof":"gt:sylow-theorems/enlarging-p-subgroups-in-their","extent":"complete","loc":"Section 2, pp. 4-5 (file pp. 4-5): proofs of Sylow I, II and III","quote":"Our strategy for proving Sylow I is to prove a stronger result","via":"b509"},
      {"source":"zenodo-org","url":"https://zenodo.org/records/2329278/files/article.pdf","title":"Théorèmes sur les groupes de substitutions","authors":"Ludwig Sylow","year":1872,"lang":"fr","accessed":"2026-11-22","proof":"gt:sylow-theorems/enlarging-p-subgroups-in-their","extent":"complete","loc":"Mathematische Annalen 5 (1872), §§ 1-2, pp. 584-587 (file pp. 1-4): Théorème I and Théorème II with their proofs","quote":"Si G est un groupe de substitutions dont l'ordre N","via":"agent","note":"Original paper, scan of the journal pages (public domain), with a noisy text layer; the page images are readable. Sylow takes a p-subgroup g of maximal order, shows with Cauchy's theorem in the quotient of its normalizer that [N(g) : g] is prime to p, and by letting g act on its conjugates that their number is ≡ 1 mod p; conjugacy (Théorème II) by the same fixed point count. Groups are permutation groups, which by Cayley's theorem covers every finite group. That every p-subgroup lies in a conjugate of g is stated 'par un raisonnement analogue'."},
      {"source":"arxiv","url":"https://arxiv.org/abs/math/0503154","title":"Groupes finis","authors":"Jean-Pierre Serre","year":2005,"lang":"fr","accessed":"2026-11-19","proof":"gt:sylow-theorems/embedding-into-gln-p","extent":"complete","loc":"Section 2.2.1 'Première démonstration', p. 11 (Proposition 2.2, Corollaire 2.3, Application), with the example of GL_n(K) in Section 2.1, p. 10; Section 2.3, pp. 12-13 (proof of Théorème 2.6 and Corollaire 2.9)","quote":"Elle repose sur la proposition suivante","via":"b509"},
      {"source":"wikipedia","url":"https://en.wikipedia.org/wiki/Sylow_theorems#Proof_of_the_Sylow_theorems","title":"Sylow theorems","lang":"en","accessed":"2026-11-22","extent":"outline","loc":"section Proof of the Sylow theorems","via":"index","note":"proof section, not checked"},
      {"source":"proofwiki","url":"https://proofwiki.org/wiki/Sylow_Theorems","title":"Sylow Theorems","lang":"en","accessed":"2026-11-22","extent":"statement","via":"index"},
      {"source":"mathworld","url":"https://mathworld.wolfram.com/SylowTheorems.html","title":"Sylow Theorems","lang":"en","accessed":"2026-11-22","extent":"statement","via":"index"},
      {"source":"planetmath","url":"https://planetmath.org/SylowTheorems","title":"Sylow theorems","lang":"en","accessed":"2026-11-22","extent":"statement","via":"index"},
    ],
    "t|it:channel-coding-theorem": [
      {"source":"inference-org-uk","url":"https://inference.org.uk/itprnn/book.pdf","title":"Information Theory, Inference, and Learning Algorithms","authors":"David J. C. MacKay","year":2003,"lang":"en","accessed":"2026-11-19","proof":"it:channel-coding-theorem/random-coding-and-joint","extent":"complete","loc":"§10.3, p. 164–167 (file p. 176–179)","quote":"Imagine that we wish to prove that there is a baby in a class of one hundred","via":"b509","work":"MacKay2003"},
      {"source":"people-lids-mit-edu","url":"https://people.lids.mit.edu/yp/homepage/data/itbook-export.pdf","title":"Information Theory: From Coding to Learning","authors":"Yury Polyanskiy, Yihong Wu","year":2024,"lang":"en","accessed":"2026-11-19","proof":"it:channel-coding-theorem/gallager-s-random-coding","extent":"outline","loc":"Theorem 18.9 (Gallager's bound) with proof, §18.5, p. 360–361 (file p. 385–386); random coding exponent, §22.4*, p. 430–434 (file p. 455–459)","quote":"We first notice that by Proposition 18.3 applied with","via":"b509","work":"PolyanskiyWu2024","note":"Not complete according to B0: The book proves Gallager's bound, but that E_r(R) is positive for all R < C, the step that turns the bound into the coding theorem, is only referred to ('An analysis, e.g. [177, Section 5.6], shows ...') in the starred §22.4; the coding theorem itself is derived from Shannon's bound (Theorem 18.5)."},
      {"source":"people-lids-mit-edu","url":"https://people.lids.mit.edu/yp/homepage/data/itbook-export.pdf","title":"Information Theory: From Coding to Learning","authors":"Yury Polyanskiy, Yihong Wu","year":2024,"lang":"en","accessed":"2026-11-19","extent":"complete","loc":"Theorem 18.7 (Feinstein's lemma) with proof, §18.4, p. 357–359 (file p. 382–384); proof of Theorem 19.8, §19.2, p. 376 (file p. 401)","quote":"Feinstein's idea is to construct a codebook of size M in a sequential greedy manner.","via":"b509"},
      {"source":"wikipedia","url":"https://en.wikipedia.org/wiki/Noisy-channel_coding_theorem#Outline_of_proof","title":"Noisy-channel coding theorem","lang":"en","accessed":"2026-11-22","extent":"outline","loc":"section Outline of proof","via":"index","note":"proof section, not checked"},
    ],
    "t|it:conditioning-reduces-entropy": [
      {"source":"teorth-github-io","url":"https://teorth.github.io/pfr/blueprint.pdf","title":"PFR Blueprint","authors":"Terence Tao","year":2023,"lang":"en","accessed":"2026-11-23","proof":"it:conditioning-reduces-entropy/h-y-h-y-x-i-x-y","extent":"complete","loc":"2 Shannon entropy inequalities, Corollary 2.19 (sect0002.html#cond-reduce)","via":"b509","work":"PFR-Blueprint2023"},
      {"source":"arxiv","url":"https://arxiv.org/abs/2311.05762","title":"On a conjecture of Marton","authors":"W. T. Gowers, Ben Green, Freddie Manners, Terence Tao","year":2023,"lang":"en","accessed":"2026-11-23","proof":"it:conditioning-reduces-entropy/h-y-h-y-x-i-x-y","extent":"complete","loc":"p. 26","via":"b509","work":"GowersGreenMannersTao2023"},
    ],
    "t|it:entropy-bounds": [
      {"source":"teorth-github-io","url":"https://teorth.github.io/pfr/blueprint.pdf","title":"PFR Blueprint","authors":"Terence Tao","year":2023,"lang":"en","accessed":"2026-11-23","proof":"it:entropy-bounds/divergence-from-the-uniform","extent":"complete","loc":"2 Shannon entropy inequalities, Lemma 2.3 (sect0002.html#jensen-bound)","via":"b509","work":"PFR-Blueprint2023"},
      {"source":"arxiv","url":"https://arxiv.org/abs/2311.05762","title":"On a conjecture of Marton","authors":"W. T. Gowers, Ben Green, Freddie Manners, Terence Tao","year":2023,"lang":"en","accessed":"2026-11-23","proof":"it:entropy-bounds/divergence-from-the-uniform","extent":"complete","loc":"p. 25","via":"b509","work":"GowersGreenMannersTao2023"},
    ],
    "t|it:entropy-chain-rule": [
      {"source":"teorth-github-io","url":"https://teorth.github.io/pfr/blueprint.pdf","title":"PFR Blueprint","authors":"Terence Tao","year":2023,"lang":"en","accessed":"2026-11-23","proof":"it:entropy-chain-rule/logarithm-of-p-x-y-p-x-p-y-x","extent":"complete","loc":"2 Shannon entropy inequalities, Lemma 2.13 (sect0002.html#chain-rule)","via":"b509","work":"PFR-Blueprint2023"},
    ],
    "t|it:entropy-subadditivity": [
      {"source":"arxiv","url":"https://arxiv.org/abs/2311.05762","title":"On a conjecture of Marton","authors":"W. T. Gowers, Ben Green, Freddie Manners, Terence Tao","year":2023,"lang":"en","accessed":"2026-11-23","proof":"it:entropy-subadditivity/non-negativity-of-mutual-information","extent":"complete","loc":"p. 26","via":"b509","work":"GowersGreenMannersTao2023"},
      {"source":"teorth-github-io","url":"https://teorth.github.io/pfr/blueprint.pdf","title":"PFR Blueprint","authors":"Terence Tao","year":2023,"lang":"en","accessed":"2026-11-23","proof":"it:entropy-subadditivity/non-negativity-of-mutual-information","extent":"complete","loc":"2 Shannon entropy inequalities, Corollary 2.18 (sect0002.html#subadditive)","via":"b509","work":"PFR-Blueprint2023"},
    ],
    "t|it:entropy-submodularity": [
      {"source":"teorth-github-io","url":"https://teorth.github.io/pfr/blueprint.pdf","title":"PFR Blueprint","authors":"Terence Tao","year":2023,"lang":"en","accessed":"2026-11-23","proof":"it:entropy-submodularity/averaging-over-the-condition","extent":"complete","loc":"2 Shannon entropy inequalities, Corollary 2.20 (sect0002.html#submodularity)","via":"b509","work":"PFR-Blueprint2023"},
    ],
    "t|it:kaimanovich-vershik-madiman-inequality": [
      {"source":"teorth-github-io","url":"https://teorth.github.io/pfr/blueprint.pdf","title":"PFR Blueprint","authors":"Terence Tao","year":2023,"lang":"en","accessed":"2026-11-23","proof":"it:kaimanovich-vershik-madiman-inequality/submodularity-given-the-sum","extent":"complete","loc":"3 Entropic Ruzsa calculus, Lemma 3.21 (sect0003.html#kv)","via":"b509","work":"PFR-Blueprint2023"},
    ],
    "t|it:mutual-information-nonnegative": [
      {"source":"teorth-github-io","url":"https://teorth.github.io/pfr/blueprint.pdf","title":"PFR Blueprint","authors":"Terence Tao","year":2023,"lang":"en","accessed":"2026-11-23","proof":"it:mutual-information-nonnegative/mutual-information","extent":"complete","loc":"2 Shannon entropy inequalities, Lemma 2.17 (sect0002.html#mutual-nonneg)","via":"b509","work":"PFR-Blueprint2023"},
      {"source":"arxiv","url":"https://arxiv.org/abs/2311.05762","title":"On a conjecture of Marton","authors":"W. T. Gowers, Ben Green, Freddie Manners, Terence Tao","year":2023,"lang":"en","accessed":"2026-11-23","proof":"it:mutual-information-nonnegative/mutual-information","extent":"complete","loc":"p. 26","via":"b509","work":"GowersGreenMannersTao2023"},
    ],
    "t|it:sampling-theorem": [
      {"source":"www-users-cse-umn-edu","url":"https://www-users.cse.umn.edu/~lerman/math5467/shannon_aliasing.pdf","title":"The Shannon Sampling Theorem and Its Implications (Notes for Math 5467)","authors":"Gilad Lerman","year":2010,"lang":"en","accessed":"2026-11-19","proof":"it:sampling-theorem/fourier-series-of-the-spectrum","extent":"complete","loc":"§1.2 First Proof of the Sampling Theorem, p. 2–3","quote":"is a bounded function supported on","via":"b509"},
      {"source":"www-users-cse-umn-edu","url":"https://www-users.cse.umn.edu/~lerman/math5467/shannon_aliasing.pdf","title":"The Shannon Sampling Theorem and Its Implications (Notes for Math 5467)","authors":"Gilad Lerman","year":2010,"lang":"en","accessed":"2026-11-19","proof":"it:sampling-theorem/aliasing-formula","extent":"complete","loc":"§2 Poisson's Summation Formula (Theorems 2.1, 2.2 with proofs), p. 4–5; §3 A Second Proof of the Sampling Theorem, p. 5–6","quote":"This observation is the essence of our second proof of the sampling theorem.","via":"b509"},
    ],
    "t|it:source-coding-theorem": [
      {"source":"inference-org-uk","url":"https://inference.org.uk/itprnn/book.pdf","title":"Information Theory, Inference, and Learning Algorithms","authors":"David J. C. MacKay","year":2003,"lang":"en","accessed":"2026-11-19","proof":"it:source-coding-theorem/indexing-the-typical-set","extent":"complete","loc":"§4.5 'Proofs', p. 81–83 (file p. 93–95), 'Proof of theorem 4.1 (p. 78)'","quote":"Our proof of the source coding theorem uses the law of large numbers.","via":"b509","work":"MacKay2003"},
    ],
    "t|kt:bott-periodicity": [
      {"source":"pi-math-cornell-edu","url":"https://pi.math.cornell.edu/~hatcher/VBKT/VB.pdf","title":"Vector Bundles and K-Theory","authors":"Allen Hatcher","year":2017,"lang":"en","accessed":"2026-11-19","proof":"kt:bott-periodicity/clutching-functions-as-laurent","extent":"complete","loc":"§2.1, p. 42–52 (proof of Theorem 2.2, up to 'This completes the proof of Theorem 2.2'); §2.2, p. 55 (proof of Theorem 2.11)","quote":"The present section will be devoted entirely to the proof of the preceding theorem.","via":"b509","work":"Hatcher2017VBKT"},
      {"source":"math-columbia-edu","url":"https://math.columbia.edu/~jmorgan/Bott_Periodicity.pdf","title":"Lecture VI: Bott Periodicity","authors":"John W. Morgan","year":2020,"lang":"en","accessed":"2026-11-19","proof":"kt:bott-periodicity/morse-theory-on-loop-spaces","extent":"complete","loc":"§§2–6, p. 3–15 (conclusion of the periodicity in §5, p. 9)","quote":"Our goal here is to give a proof of Bott periodicity for the unitary group.","via":"b509"},
    ],
    "t|kt:clutching-construction": [
      {"source":"pi-math-cornell-edu","url":"https://pi.math.cornell.edu/~hatcher/VBKT/VB.pdf","title":"Vector Bundles and K-Theory","authors":"Allen Hatcher","year":2017,"lang":"en","accessed":"2026-11-24","proof":"kt:clutching-construction/trivializing-over-the-two","extent":"complete","loc":"p. 43 (file p. 47)","via":"b509","work":"Hatcher2017VBKT"},
    ],
    "t|kt:fundamental-product-theorem": [
      {"source":"pi-math-cornell-edu","url":"https://pi.math.cornell.edu/~hatcher/VBKT/VB.pdf","title":"Vector Bundles and K-Theory","authors":"Allen Hatcher","year":2017,"lang":"en","accessed":"2026-11-24","proof":"kt:fundamental-product-theorem/laurent-and-linear-clutching","extent":"complete","loc":"p. 41 (file p. 45)","via":"b509","work":"Hatcher2017VBKT"},
    ],
    "t|kt:milnor-conjecture-k-theory": [
      {"source":"numdam-org","url":"https://numdam.org/item/PMIHES_2003__98__59_0.pdf","title":"Motivic cohomology with Z/2-coefficients","authors":"Vladimir Voevodsky","year":2003,"lang":"en","accessed":"2026-11-19","proof":"kt:milnor-conjecture-k-theory/motivic-steenrod-operations","extent":"complete","loc":"§§2–7, p. 63–97 (file p. 5–39); Theorem 7.4 and Corollary 7.5 at the end of §7","quote":"In this section we prove Theorem 7.4 which shows that","via":"b509"},
    ],
    "t|la:cayley-hamilton-theorem": [
      {"source":"iuuk-mff-cuni-cz","url":"https://iuuk.mff.cuni.cz/~ipenev/LA2S2023Lecture19.pdf","title":"Linear Algebra 2: Lecture 19","authors":"Irena Penev","year":2023,"lang":"en","accessed":"2026-11-19","proof":"la:cayley-hamilton-theorem/adjugate-of-ti-a","extent":"complete","loc":"proof of the Cayley-Hamilton theorem, pp. 3–4","quote":"If n = 1, then the result is immediate","via":"b509"},
      {"source":"wikipedia","url":"https://en.wikipedia.org/wiki/Cayley%E2%80%93Hamilton_theorem#A_direct_algebraic_proof","title":"Cayley–Hamilton theorem","authors":"Wikipedia contributors","year":2026,"lang":"en","accessed":"2026-11-22","proof":"la:cayley-hamilton-theorem/adjugate-of-ti-a","extent":"complete","loc":"section 'A direct algebraic proof', with the adjugate relations of subsection 'Adjugate matrices'","quote":"This proof uses just the kind of objects needed to formulate","via":"agent","note":"Over any commutative ring; multiplies the coefficient equations by A^i from the left instead of the right. The following sections give variants of the same adjugate approach (polynomials with matrix coefficients, a synthesis, matrices of endomorphisms)."},
      {"source":"sci-brooklyn-cuny-edu","url":"https://sci.brooklyn.cuny.edu/~mate/misc/cayley_hamilton.pdf","title":"The Cayley–Hamilton Theorem","authors":"Attila Máté","year":2016,"lang":"en","accessed":"2026-11-22","proof":"la:cayley-hamilton-theorem/adjugate-of-ti-a","extent":"complete","loc":"Section 4, informal proof, p. 8; Section 5.3, formal proof, pp. 9-10; with Lemma 1 (Evaluation Lemma), pp. 4-5","quote":"Under the isomorphism described above, equation (6) becomes","via":"agent","note":"Course notes (Brooklyn College, Mathematics 4101); the adjugate identity is evaluated at A in the ring of polynomials with matrix coefficients, using that A commutes with the coefficients of tI − A."},
      {"source":"math-brown-edu","url":"https://math.brown.edu/streil/papers/LADW/LADW_2017-09-04.pdf","title":"Linear Algebra Done Wrong","authors":"Sergei Treil","year":2017,"lang":"en","accessed":"2026-11-19","proof":"la:cayley-hamilton-theorem/triangularization","extent":"complete","loc":"'A standard proof', pp. 255–256 (file pp. 265–266)","quote":"Since for any polynomial p we have","via":"b509","work":"Treil2017"},
      {"source":"wikipedia","url":"https://en.wikipedia.org/wiki/Cayley%E2%80%93Hamilton_theorem#Proofs","title":"Cayley–Hamilton theorem","lang":"en","accessed":"2026-11-22","extent":"outline","loc":"section Proofs","via":"index","note":"proof section, not checked"},
      {"source":"proofwiki","url":"https://proofwiki.org/wiki/Cayley-Hamilton_Theorem/Finitely_Generated_Module#Proof","title":"Cayley-Hamilton Theorem/Finitely Generated Module","lang":"en","accessed":"2026-11-22","extent":"outline","loc":"section Proof","via":"index","note":"proof section, not checked"},
      {"source":"proofwiki","url":"https://proofwiki.org/wiki/Cayley-Hamilton_Theorem/Matrix#Proof","title":"Cayley-Hamilton Theorem/Matrix","lang":"en","accessed":"2026-11-22","extent":"outline","loc":"section Proof","flag":"explain","via":"index","note":"proof section, not checked"},
      {"source":"proofwiki","url":"https://proofwiki.org/wiki/Cayley-Hamilton_Theorem","title":"Cayley-Hamilton Theorem","lang":"en","accessed":"2026-11-22","extent":"statement","via":"index"},
      {"source":"mathworld","url":"https://mathworld.wolfram.com/Cayley-HamiltonTheorem.html","title":"Cayley-Hamilton Theorem","lang":"en","accessed":"2026-11-22","extent":"statement","via":"index"},
      {"source":"planetmath","url":"https://planetmath.org/CayleyHamiltonTheorem","title":"Cayley-Hamilton theorem","lang":"en","accessed":"2026-11-22","extent":"statement","via":"index"},
    ],
    "t|la:jordan-normal-form": [
      {"source":"math-brown-edu","url":"https://math.brown.edu/streil/papers/LADW/LADW_2017-09-04.pdf","title":"Linear Algebra Done Wrong","authors":"Sergei Treil","year":2017,"lang":"en","accessed":"2026-11-19","proof":"la:jordan-normal-form/generalized-eigenspaces","extent":"complete","loc":"§§3–4, pp. 259–272 (file pp. 269–282); Theorem 5.1 summarizes them","quote":"be the multiplicity of the eigenvalue","via":"b509","work":"Treil2017"},
      {"source":"webpages-charlotte-edu","url":"https://webpages.charlotte.edu/ghetyei/courses/old/S08.4164/jordan.pdf","title":"Jordan normal form","authors":"Gábor Hetyei","year":2008,"lang":"en","accessed":"2026-11-19","proof":"la:jordan-normal-form/modules-over-k-t","extent":"complete","loc":"application of Theorem 2, pp. 2–3; proof of Theorem 2, pp. 3–7","quote":"Since F[x] is a PID, Theorem 2 is applicable","via":"b509"},
    ],
    "t|la:primary-decomposition-theorem": [
      {"source":"pi-math-cornell-edu","url":"https://pi.math.cornell.edu/~hatcher/VBKT/VB.pdf","title":"Vector Bundles and K-Theory","authors":"Allen Hatcher","year":2017,"lang":"en","accessed":"2026-11-24","proof":"la:primary-decomposition-theorem/bezout-identity-in-k-t","extent":"complete","loc":"p. 47 (file p. 51), proof of Lemma 2.8, first paragraph","via":"b509","work":"Hatcher2017VBKT"},
    ],
    "t|la:spectral-theorem": [
      {"source":"lucatrevisan-github-io","url":"https://lucatrevisan.github.io/41000-22/lecture00.pdf","title":"Lecture 0: Linear Algebra Background (Handout 0, 41000 Graph Theory)","authors":"Luca Trevisan","year":2022,"lang":"en","accessed":"2026-11-19","proof":"la:spectral-theorem/an-eigenvector-and-its","extent":"complete","loc":"Lemma 3 to the proof of the Spectral Theorem, pp. 2–4","quote":"We proceed by induction on n. The case n = 1 is","via":"b509"},
      {"source":"math-mit-edu","url":"https://math.mit.edu/~dav/spectral.pdf","title":"Proof of the spectral theorem","authors":"David A. Vogan Jr.","year":2013,"lang":"en","accessed":"2026-11-19","proof":"la:spectral-theorem/maximizing-the-rayleigh","extent":"complete","loc":"pp. 2–4 (proof of the theorem, Lemmas 1.6 and 1.7)","quote":"We proceed by induction on dim V","via":"b509"},
    ],
    "t|lie:fundamental-lemma": [
      {"source":"arxiv","url":"https://arxiv.org/abs/0801.0446","title":"Le lemme fondamental pour les algèbres de Lie","authors":"Ngô Bao Châu","year":2008,"lang":"fr","accessed":"2026-11-25","proof":"lie:fundamental-lemma/hitchin-fibration","extent":"complete","loc":"Section 8.6 'Le lemme fondamental de Langlands-Shelstad' (p. 182), with the support theorem (Section 7) and the counting of points (Sections 8.1-8.5); Waldspurger's conjecture in Section 8.8","quote":"Dans cet article, nous proposons une démonstration pour des conjectures de Langlands, Shelstad et Waldspurger","via":"agent","note":"Original paper (Publ. Math. IHES 111, 2010); the reduction from groups to Lie algebras over F_q((t)) by Waldspurger and others is cited with exact references. No English text with the complete proof was found."},
    ],
    "t|lie:geometric-langlands-conjecture": [
      {"source":"arxiv","url":"https://arxiv.org/abs/2409.09856","title":"Proof of the geometric Langlands conjecture V: the multiplicity one theorem","authors":"Dennis Gaitsgory, Sam Raskin","year":2024,"lang":"en","accessed":"2026-11-18","proof":"lie:geometric-langlands-conjecture/gaitsgory-raskin-series","extent":"complete","loc":"Section 5.5 'Proof of GLC', p. 28, with the reductions of Sections 2-3 and the summary of GLC I-IV in Section 1","quote":"Note that it is sufficient to prove GLC under these assumptions","via":"b509","note":"Not complete according to B0: The paper carries out the last step; the construction of the functor, its left adjoint, its conservativity and the statement on the reducible locus are cited as numbered theorems of GLC I–IV and other papers, not as named results."},
    ],
    "t|lie:hilbert-fifth-problem": [
      {"source":"ems-press","url":"https://ems.press/content/serial-article-files/44285","title":"Hilbert's 5th Problem","authors":"Lou van den Dries, Isaac Goldbring","year":2015,"lang":"en","accessed":"2026-11-25","proof":"lie:hilbert-fifth-problem/groups-without-small-subgroups","extent":"complete","loc":"Main Theorem (p. 4); proof that NSS implies Lie concluded on p. 32; Yamabe's theorem pp. 32-34; appendix on nonstandard methods","quote":"Assuming a modest amount of background we give full proofs of the results by","via":"agent","note":"L'Enseignement Mathématique 61 (2015), 3-43, freely available from EMS Press; proves Gleason-Yamabe via groups without small subgroups with nonstandard analysis; the Peter-Weyl theorem and the Kuranishi theorem are cited."},
    ],
    "t|lie:margulis-superrigidity": [
      {"source":"arxiv","url":"https://arxiv.org/abs/math/0106063","title":"Introduction to Arithmetic Groups","authors":"Dave Witte Morris","year":2015,"lang":"en","accessed":"2026-11-18","proof":"lie:margulis-superrigidity/boundary-maps-margulis","extent":"outline","loc":"Section 16.5, pp. 332–339 (file pp. 348–355), with Sections 16.6 and 16.7","quote":"In order to establish Corollary 16.1.6, it suffices to prove the following special case","via":"b509","note":"Not complete according to B0: Only the special case Theorem 16.5.1 under Assumption 16.5.2 is proved, the reduction to it is Exercise 16.5#1, and several steps are left as exercises."},
    ],
    "t|lie:monster-lie-algebra": [
      {"source":"math-berkeley-edu","url":"https://math.berkeley.edu/~reb/papers/monster/monster.pdf","title":"Monstrous moonshine and monstrous Lie superalgebras","authors":"Richard E. Borcherds","year":1992,"lang":"en","accessed":"2026-11-18","proof":"lie:monster-lie-algebra/no-ghost-theorem","extent":"complete","loc":"pp. 21–24: proofs of Theorems 6.1, 6.2, Lemma 7.1 and Theorem 7.2","quote":"We define the monster Lie algebra M to be the quotient of the Lie algebra","via":"b509"},
    ],
    "t|lie:peter-weyl-theorem": [
      {"source":"terrytao-files-wordpress-com","url":"https://terrytao.files.wordpress.com/2012/03/hilbert-book.pdf","title":"Hilbert's fifth problem and related topics","authors":"Terence Tao","year":2014,"lang":"en","accessed":"2026-11-18","proof":"lie:peter-weyl-theorem/compact-convolution-operators","extent":"complete","loc":"Section 2.8.1, pp. 269–273 (file pp. 279–283)","quote":"Suppose this is not the case. Taking orthogonal complements","via":"b509"},
    ],
    "t|lie:root-system-classification": [
      {"source":"arxiv","url":"https://arxiv.org/abs/2201.09397","title":"Lie groups and Lie algebras","authors":"Pavel Etingof","year":2022,"lang":"en","accessed":"2026-11-24","proof":"lie:root-system-classification/admissible-configurations","extent":"complete","loc":"p. 115","via":"b509","work":"Etingof2022"},
    ],
    "t|lie:serre-theorem": [
      {"source":"arxiv","url":"https://arxiv.org/abs/2201.09397","title":"Lie groups and Lie algebras","authors":"Pavel Etingof","year":2022,"lang":"en","accessed":"2026-11-24","proof":"lie:serre-theorem/locally-nilpotent-generators","extent":"complete","loc":"p. 122","via":"b509","work":"Etingof2022"},
    ],
    "t|lie:simple-lie-algebra-classification": [
      {"source":"arxiv","url":"https://arxiv.org/abs/2201.09397","title":"Lie groups and Lie algebras","authors":"Pavel Etingof","year":2022,"lang":"en","accessed":"2026-11-18","proof":"lie:simple-lie-algebra-classification/root-systems-and-serre","extent":"complete","loc":"Sections 23–24, pp. 115–124: Theorem 23.7 with its proof in 23.8, Theorems 24.1 and 24.2 with proofs","quote":"Now that we have shown that there exist root systems attached to all Cartan matrices","via":"b509","work":"Etingof2022"},
      {"source":"archive-org","url":"https://archive.org/details/IA41539921_0003","title":"Sur la structure des groupes de transformations finis et continus (thèse)","authors":"Élie Cartan","year":1894,"lang":"fr","accessed":"2026-11-18","proof":"lie:simple-lie-algebra-classification/case-by-case-killing-cartan","extent":"complete","loc":"Deuxième partie, Chapitre IV (pp. 51–67) and Chapitre V 'Systèmes d'entiers simples d'ordre l. Groupes simples de rang l' (pp. 68–96)","quote":"Ce chapitre est consacré aux calculs que j'ai indiqués dans le chapitre précédent","via":"b509"},
    ],
    "t|lie:weyl-character-formula": [
      {"source":"arxiv","url":"https://arxiv.org/abs/2201.09397","title":"Lie groups and Lie algebras","authors":"Pavel Etingof","year":2022,"lang":"en","accessed":"2026-11-18","proof":"lie:weyl-character-formula/verma-modules-and-linkage","extent":"complete","loc":"Section 26.4, pp. 131–133","quote":"Thus to prove the Weyl character formula, we need to show that","via":"b509","work":"Etingof2022"},
      {"source":"ime-usp-br","url":"https://ime.usp.br/~gorodski/teaching/mat6001-2025/master04-22-2025.pdf","title":"Lecture notes on compact Lie groups (MAT6001)","authors":"Claudio Gorodski","year":2025,"lang":"en","accessed":"2026-11-18","proof":"lie:weyl-character-formula/weyl-s-integration-formula","extent":"complete","loc":"Section 6.5, pp. 116–120 (file pp. 120–124)","quote":"Apply the Weyl Integration Formula to","via":"b509"},
    ],
    "t|lo:church-rosser": [
      {"source":"wikipedia","url":"https://en.wikipedia.org/wiki/Church%E2%80%93Rosser_theorem#Proof","title":"Church–Rosser theorem","lang":"en","accessed":"2026-11-25","extent":"outline","loc":"section Proof","via":"index","note":"proof section, not checked"},
      {"source":"mathworld","url":"https://mathworld.wolfram.com/Church-RosserTheorem.html","title":"Church-Rosser Theorem","lang":"en","accessed":"2026-11-25","extent":"statement","via":"index"},
    ],
    "t|lo:church-undecidability": [
      {"source":"ic-openlogicproject-org","url":"https://ic.openlogicproject.org/ic-screen.pdf","title":"Incompleteness and Computability: An Open Introduction to Gödel's Theorems","authors":"Richard Zach (Open Logic Project)","year":2025,"lang":"en","accessed":"2026-11-19","proof":"lo:church-undecidability/reduction-to-robinson","extent":"complete","loc":"Proof of Theorem 4.30 and of Corollary 4.31, Section 4.10, p. 99 (file p. 116)","quote":"If first-order logic were decidable","via":"b509"},
      {"source":"slc-openlogicproject-org","url":"https://slc.openlogicproject.org/slc-screen.pdf","title":"Sets, Logic, Computation: An Open Introduction to Metalogic","authors":"Richard Zach (Open Logic Project)","year":2025,"lang":"en","accessed":"2026-11-19","proof":"lo:church-undecidability/turing-coding-machine-runs","extent":"complete","loc":"Proof of Theorem 15.16, p. 329 (file p. 350)","quote":"Suppose the decision problem were solvable","via":"b509","work":"Zach2025SLC"},
      {"source":"wikipedia","url":"https://en.wikipedia.org/wiki/Entscheidungsproblem","title":"Entscheidungsproblem","lang":"en","accessed":"2026-11-25","extent":"statement","via":"index"},
      {"source":"mathworld","url":"https://mathworld.wolfram.com/ChurchsTheorem.html","title":"Church's Theorem","lang":"en","accessed":"2026-11-25","extent":"statement","via":"index"},
    ],
    "t|lo:conservativity-theorem": [
      {"source":"wikipedia","url":"https://en.wikipedia.org/wiki/Extension_by_new_constant_and_function_names","title":"Extension by new constant and function names","lang":"en","accessed":"2026-11-25","extent":"statement","via":"index"},
    ],
    "t|lo:curry-howard": [
      {"source":"wikipedia","url":"https://en.wikipedia.org/wiki/Curry%E2%80%93Howard_correspondence#Related_proofs-as-programs_correspondences","title":"Curry–Howard correspondence","lang":"en","accessed":"2026-11-25","extent":"outline","loc":"section Related proofs-as-programs correspondences","via":"index","note":"proof section, not checked"},
    ],
    "t|lo:cut-elimination": [
      {"source":"wikipedia","url":"https://en.wikipedia.org/wiki/Cut-elimination_theorem#Proof_sketch","title":"Cut-elimination theorem","lang":"en","accessed":"2026-11-25","extent":"outline","loc":"section Proof sketch","via":"index","note":"proof section, not checked"},
      {"source":"mathworld","url":"https://mathworld.wolfram.com/CutEliminationTheorem.html","title":"Cut Elimination Theorem","lang":"en","accessed":"2026-11-25","extent":"statement","via":"index"},
    ],
    "t|lo:de-morgan-laws": [
      {"source":"wikipedia","url":"https://en.wikipedia.org/wiki/De_Morgan's_laws#Proof_for_Boolean_algebra","title":"De Morgan's laws","lang":"en","accessed":"2026-11-25","extent":"outline","loc":"section Proof for Boolean algebra","via":"index","note":"proof section, not checked"},
      {"source":"mathworld","url":"https://mathworld.wolfram.com/deMorgansLaws.html","title":"de Morgan's Laws","lang":"en","accessed":"2026-11-25","extent":"statement","via":"index"},
    ],
    "t|lo:deduction-theorem": [
      {"source":"wikipedia","url":"https://en.wikipedia.org/wiki/Deduction_theorem#Conversion_from_proof_using_the_deduction_meta-theorem_to_axiomatic_proof","title":"Deduction theorem","lang":"en","accessed":"2026-11-25","extent":"outline","loc":"section Conversion from proof using the deduction meta-theorem to axiomatic proof","via":"index","note":"proof section, not checked"},
      {"source":"mathworld","url":"https://mathworld.wolfram.com/DeductionTheorem.html","title":"Deduction Theorem","lang":"en","accessed":"2026-11-25","extent":"statement","via":"index"},
    ],
    "t|lo:diagonal-lemma": [
      {"source":"wikipedia","url":"https://en.wikipedia.org/wiki/Diagonal_lemma#The_diagonal_lemma_and_its_proof","title":"Diagonal lemma","lang":"en","accessed":"2026-11-25","extent":"outline","loc":"section The diagonal lemma and its proof","via":"index","note":"proof section, not checked"},
    ],
    "t|lo:functional-completeness": [
      {"source":"wikipedia","url":"https://en.wikipedia.org/wiki/Functional_completeness","title":"Functional completeness","lang":"en","accessed":"2026-11-25","extent":"statement","via":"index"},
    ],
    "t|lo:gentzen-consistency": [
      {"source":"wikipedia","url":"https://en.wikipedia.org/wiki/Gentzen's_consistency_proof#Other_consistency_proofs_of_arithmetic","title":"Gentzen's consistency proof","lang":"en","accessed":"2026-11-25","extent":"outline","loc":"section Other consistency proofs of arithmetic","via":"index","note":"proof section, not checked"},
    ],
    "t|lo:glivenko-theorem": [
      {"source":"wikipedia","url":"https://en.wikipedia.org/wiki/Glivenko's_theorem_(probability_theory)","title":"Glivenko's theorem (probability theory)","lang":"en","accessed":"2026-11-25","extent":"statement","via":"index"},
    ],
    "t|lo:goedel-completeness": [
      {"source":"slc-openlogicproject-org","url":"https://slc.openlogicproject.org/slc-screen.pdf","title":"Sets, Logic, Computation: An Open Introduction to Metalogic","authors":"Richard Zach (Open Logic Project)","year":2025,"lang":"en","accessed":"2026-11-19","proof":"lo:goedel-completeness/henkin-s-term-model","extent":"complete","loc":"Proof of Theorem 12.20, p. 246 (file p. 267)","quote":"By Lemma 12.6, there is a","via":"b509","work":"Zach2025SLC"},
      {"source":"wikipedia","url":"https://en.wikipedia.org/wiki/G%C3%B6del's_completeness_theorem#Proofs","title":"Gödel's completeness theorem","lang":"en","accessed":"2026-11-22","extent":"outline","loc":"section Proofs","via":"index","note":"proof section, not checked"},
      {"source":"wikipedia","url":"https://en.wikipedia.org/wiki/Original_proof_of_G%C3%B6del's_completeness_theorem","title":"Original proof of Gödel's completeness theorem","lang":"en","accessed":"2026-11-22","extent":"outline","loc":"section Original proof of Gödel's completeness theorem","via":"index","note":"proof section, not checked"},
      {"source":"mathworld","url":"https://mathworld.wolfram.com/GoedelsCompletenessTheorem.html","title":"Gödel's Completeness Theorem","lang":"en","accessed":"2026-11-22","extent":"statement","via":"index"},
    ],
    "t|lo:goedel-first-incompleteness": [
      {"source":"ic-openlogicproject-org","url":"https://ic.openlogicproject.org/ic-screen.pdf","title":"Incompleteness and Computability: An Open Introduction to Gödel's Theorems","authors":"Richard Zach (Open Logic Project)","year":2025,"lang":"en","accessed":"2026-11-19","proof":"lo:goedel-first-incompleteness/the-sentence-that-says-it","extent":"complete","loc":"Section 5.3, pp. 112-114 (file pp. 129-131): construction of G_T, Lemmas 5.3 and 5.5, proof of Theorem 5.6","quote":"Let T be an axiomatizable theory containing Q","via":"b509"},
      {"source":"logicmatters-net","url":"https://logicmatters.net/igt/pdfs/GodelBookLM.pdf","title":"An Introduction to Gödel's Theorems, 2nd edition (reprinted with corrections)","authors":"Peter Smith","year":2020,"lang":"en","accessed":"2026-11-22","proof":"lo:goedel-first-incompleteness/the-sentence-that-says-it","extent":"complete","loc":"Sections 21.5-21.7, pp. 155-158 (file pp. 169-172), and Section 22.3, Theorem 22.2, pp. 164-165 (file pp. 178-179); recursively axiomatized theories: Section 40.4, p. 304 (file p. 318)","quote":"Suppose G is provable in PA. If G has a proof","via":"agent","note":"Textbook offered freely by the author on his site; the copyright page permits distribution of the PDF only as a complete whole for educational purposes. Proves the result for PA (Sections 21.5-21.7: consistency excludes T ⊢ G, ω-consistency excludes T ⊢ ¬G) and generalizes it in Section 22.3 to every consistent p.r. axiomatized theory extending Q; effectively axiomatized theories via Craig's theorem (Section 26.1) or Theorem 40.5. Complete: every step is carried out or cites a numbered theorem of the book (Theorem 17.2, capture of p.r. functions in Q). The Gödel sentence is built directly from the relation Gdl, the diagonal lemma follows in Chapter 24."},
      {"source":"web-mit-edu","url":"https://web.mit.edu/24.242/www/1stincompleteness.pdf","title":"Gödel's First Incompleteness Theorem (handout, Logic II, MIT 24.242)","authors":"Vann McGee","year":2002,"lang":"en","accessed":"2026-11-22","proof":"lo:goedel-first-incompleteness/the-sentence-that-says-it","extent":"complete","loc":"Self-referential Lemma, p. 1; First Incompleteness Theorem, p. 2; Corollary (ω-consistent case), p. 3","quote":"By Craig's Theorem, we may assume Γ is Δ.","via":"agent","note":"Lecture handout on the author's course page (MIT, spring 2002). Complete: the self-referential (diagonal) lemma is proved on pp. 1-2; the theorem and the corollary use named results of the course (Craig's theorem, Σ-completeness of Q, strong representability of Δ sets). Rosser's strengthening is only stated."},
      {"source":"web-mit-edu","url":"https://web.mit.edu/24.242/www/1stincompleteness.pdf","title":"Gödel's First Incompleteness Theorem","authors":"MIT course 24.242 notes (author not named in the file)","lang":"en","accessed":"2026-11-22","proofs":["lo:goedel-first-incompleteness/the-sentence-that-says-it","lo:goedel-first-incompleteness/via-essential-undecidability"],"extent":"complete","loc":"Self-referential Lemma pp. 1-2, First Incompleteness Theorem p. 2 and Corollary (omega-consistent case) pp. 2-3; Still Stronger Corollary (Tarski, Mostowski, Robinson) with the note deriving Rosser's form for consistent complete theories, p. 4","quote":"By Craig's Theorem, we may assume","via":"agent","note":"Course notes on an MIT server, freely accessible. They prove the self-referential lemma and both halves of Gödel's form, citing representability in Q and Craig's Theorem as named results from earlier notes; on p. 4 they show that no recursive set separates the Q-provable from the Q-refutable sentences and conclude that a consistent complete theory containing Q would be decidable. Formula symbols use a symbol font that text extraction garbles; the PDF itself should be checked visually."},
      {"source":"builds-openlogicproject-org","url":"https://builds.openlogicproject.org/open-logic-complete.pdf","title":"The Open Logic Text, Complete Build","authors":"Open Logic Project (Richard Zach et al.)","year":2026,"lang":"en","accessed":"2026-11-19","proof":"lo:goedel-first-incompleteness/via-essential-undecidability","extent":"complete","loc":"Proof of Theorem 36.9, p. 577 (file p. 578)","quote":"We already know that there is no consistent, decidable extension of Q","via":"b509"},
      {"source":"proofwiki","url":"https://proofwiki.org/wiki/G%C3%B6del's_Incompleteness_Theorems/First#Proof","title":"Gödel's Incompleteness Theorems/First","authors":"ProofWiki","lang":"en","accessed":"2026-11-22","proof":"lo:goedel-first-incompleteness/via-essential-undecidability","extent":"complete","loc":"Section Proof","quote":"Aiming for a contradiction, suppose that such a T is","via":"agent","note":"Complete because both steps cite named results: the Undecidability Theorem (linked page) for the undecidability of consistent theories containing minimal arithmetic, and 'Complete Recursively Axiomatized Theories are Recursive' (a red link on ProofWiki, but a standard numbered theorem, e.g. Theorem 40.7 in Smith's book). No incompleteness or tidy templates on the page."},
      {"source":"wikipedia","url":"https://en.wikipedia.org/wiki/G%C3%B6del's_incompleteness_theorems#Proof_sketch_for_the_first_theorem","title":"Gödel's incompleteness theorems","lang":"en","accessed":"2026-11-22","extent":"outline","loc":"section Proof sketch for the first theorem","via":"index","note":"proof section, not checked"},
      {"source":"wikipedia","url":"https://en.wikipedia.org/wiki/Proof_sketch_for_G%C3%B6del's_first_incompleteness_theorem","title":"Proof sketch for Gödel's first incompleteness theorem","lang":"en","accessed":"2026-11-22","extent":"outline","loc":"section Proof sketch for Gödel's first incompleteness theorem","via":"index","note":"proof section, not checked"},
      {"source":"proofwiki","url":"https://proofwiki.org/wiki/G%C3%B6del's_Incompleteness_Theorems/First#Proof","title":"Gödel's Incompleteness Theorems/First","lang":"en","accessed":"2026-11-22","extent":"outline","loc":"section Proof","via":"index","note":"proof section, not checked"},
      {"source":"mathworld","url":"https://mathworld.wolfram.com/GoedelsFirstIncompletenessTheorem.html","title":"Gödel's First Incompleteness Theorem","lang":"en","accessed":"2026-11-22","extent":"statement","via":"index"},
    ],
    "t|lo:goedel-second-incompleteness": [
      {"source":"ic-openlogicproject-org","url":"https://ic.openlogicproject.org/ic-screen.pdf","title":"Incompleteness and Computability: An Open Introduction to Gödel's Theorems","authors":"Richard Zach (Open Logic Project)","year":2025,"lang":"en","accessed":"2026-11-19","proof":"lo:goedel-second-incompleteness/formalizing-the-first-theorem","extent":"outline","loc":"Section 5.7, pp. 119-120 (file pp. 136-137)","quote":"It is informative to read G","via":"b509","note":"Not complete according to B0: The text asks the reader to 'take it on faith' that PA satisfies the derivability conditions, the essential part of formalizing the first theorem, and calls the derivation from them a sketch."},
      {"source":"arxiv","url":"https://arxiv.org/abs/2104.14260","title":"A Machine-Assisted Proof of Gödel's Incompleteness Theorems for the Theory of Hereditarily Finite Sets","authors":"Lawrence C. Paulson","year":2014,"lang":"en","accessed":"2026-11-25","proof":"lo:goedel-second-incompleteness/formalizing-the-first-theorem","extent":"outline","loc":"Sections on the second incompleteness theorem and the derivability conditions","via":"agent","note":"Review of Symbolic Logic 7 (2014); describes the Isabelle formalization following Świerczkowski (theory HF instead of PA); the proofs themselves are in the Archive of Formal Proofs."},
      {"source":"wikipedia","url":"https://en.wikipedia.org/wiki/G%C3%B6del's_incompleteness_theorems#Proof_sketch_for_the_second_theorem","title":"Gödel's incompleteness theorems","lang":"en","accessed":"2026-11-25","extent":"outline","loc":"section Proof sketch for the second theorem","via":"index","note":"proof section, not checked"},
      {"source":"mathworld","url":"https://mathworld.wolfram.com/GoedelsSecondIncompletenessTheorem.html","title":"Gödel's Second Incompleteness Theorem","lang":"en","accessed":"2026-11-25","extent":"statement","via":"index"},
    ],
    "t|lo:goedel-speed-up": [
      {"source":"wikipedia","url":"https://en.wikipedia.org/wiki/G%C3%B6del's_speed-up_theorem","title":"Gödel's speed-up theorem","lang":"en","accessed":"2026-11-25","extent":"statement","via":"index"},
    ],
    "t|lo:goodstein-theorem": [
      {"source":"wikipedia","url":"https://en.wikipedia.org/wiki/Goodstein's_theorem#Proof_of_Goodstein's_theorem","title":"Goodstein's theorem","lang":"en","accessed":"2026-11-25","extent":"outline","loc":"section Proof of Goodstein's theorem","via":"index","note":"proof section, not checked"},
      {"source":"mathworld","url":"https://mathworld.wolfram.com/GoodsteinsTheorem.html","title":"Goodstein's Theorem","lang":"en","accessed":"2026-11-25","extent":"statement","via":"index"},
    ],
    "t|lo:herbrand-theorem": [
      {"source":"wikipedia","url":"https://en.wikipedia.org/wiki/Herbrand's_theorem#Proof_sketch","title":"Herbrand's theorem","lang":"en","accessed":"2026-11-25","extent":"outline","loc":"section Proof sketch","via":"index","note":"proof section, not checked"},
      {"source":"mathworld","url":"https://mathworld.wolfram.com/HerbrandsTheorem.html","title":"Herbrand's Theorem","lang":"en","accessed":"2026-11-25","extent":"statement","via":"index"},
    ],
    "t|lo:kanamori-mcaloon": [
      {"source":"wikipedia","url":"https://en.wikipedia.org/wiki/Kanamori%E2%80%93McAloon_theorem","title":"Kanamori–McAloon theorem","lang":"en","accessed":"2026-11-25","extent":"statement","via":"index"},
    ],
    "t|lo:kirby-paris": [
      {"source":"wikipedia","url":"https://en.wikipedia.org/wiki/Goodstein's_theorem#Proof_of_Goodstein's_theorem","title":"Goodstein's theorem","lang":"en","accessed":"2026-11-25","extent":"outline","loc":"section Proof of Goodstein's theorem","via":"index","note":"proof section, not checked"},
    ],
    "t|lo:lindenbaum-lemma": [
      {"source":"slc-openlogicproject-org","url":"https://slc.openlogicproject.org/slc-screen.pdf","title":"Sets, Logic, Computation: An Open Introduction to Metalogic","authors":"Richard Zach (Open Logic Project)","year":2025,"lang":"en","accessed":"2026-11-24","proof":"lo:lindenbaum-lemma/zorn-s-lemma-on-consistent","extent":"complete","loc":"p. 237 (file p. 258)","via":"b509","work":"Zach2025SLC"},
      {"source":"wikipedia","url":"https://en.wikipedia.org/wiki/Lindenbaum's_lemma","title":"Lindenbaum's lemma","lang":"en","accessed":"2026-11-25","extent":"statement","via":"index"},
    ],
    "t|lo:loeb-theorem": [
      {"source":"wikipedia","url":"https://en.wikipedia.org/wiki/L%C3%B6b's_theorem#Modal_proof_of_Löb's_theorem","title":"Löb's theorem","lang":"en","accessed":"2026-11-25","extent":"outline","loc":"section Modal proof of Löb's theorem","via":"index","note":"proof section, not checked"},
    ],
    "t|lo:negative-translation": [
      {"source":"wikipedia","url":"https://en.wikipedia.org/wiki/Double-negation_translation","title":"Double-negation translation","lang":"en","accessed":"2026-11-25","extent":"statement","via":"index"},
    ],
    "t|lo:paris-harrington": [
      {"source":"wikipedia","url":"https://en.wikipedia.org/wiki/Paris%E2%80%93Harrington_theorem","title":"Paris–Harrington theorem","lang":"en","accessed":"2026-11-25","extent":"statement","via":"index"},
      {"source":"mathworld","url":"https://mathworld.wolfram.com/Paris-HarringtonTheorem.html","title":"Paris-Harrington Theorem","lang":"en","accessed":"2026-11-25","extent":"statement","via":"index"},
    ],
    "t|lo:sahlqvist-theorem": [
      {"source":"wikipedia","url":"https://en.wikipedia.org/wiki/Sahlqvist_formula","title":"Sahlqvist formula","lang":"en","accessed":"2026-11-25","extent":"statement","via":"index"},
    ],
    "t|lo:skolem-normal-form": [
      {"source":"wikipedia","url":"https://en.wikipedia.org/wiki/Skolem_normal_form","title":"Skolem normal form","lang":"en","accessed":"2026-11-25","extent":"statement","via":"index"},
    ],
    "t|lo:soundness-theorem": [
      {"source":"wikipedia","url":"https://en.wikipedia.org/wiki/Soundness","title":"Soundness","lang":"en","accessed":"2026-11-25","extent":"statement","via":"index"},
    ],
    "t|lo:tarski-undefinability": [
      {"source":"ic-openlogicproject-org","url":"https://ic.openlogicproject.org/ic-screen.pdf","title":"Incompleteness and Computability: An Open Introduction to Gödel's Theorems","authors":"Richard Zach (Open Logic Project)","year":2025,"lang":"en","accessed":"2026-11-19","proof":"lo:tarski-undefinability/liar-sentence","extent":"complete","loc":"Proof of Theorem 5.14, p. 125 (file p. 142)","quote":"Suppose D (x) defined it","via":"b509"},
      {"source":"wikipedia","url":"https://en.wikipedia.org/wiki/Tarski's_undefinability_theorem","title":"Tarski's undefinability theorem","lang":"en","accessed":"2026-11-25","extent":"statement","via":"index"},
    ],
    "t|lo:unique-homomorphic-extension": [
      {"source":"wikipedia","url":"https://en.wikipedia.org/wiki/Unique_homomorphic_extension_theorem#Proof_of_the_theorem","title":"Unique homomorphic extension theorem","lang":"en","accessed":"2026-11-25","extent":"outline","loc":"section Proof of the theorem","via":"index","note":"proof section, not checked"},
    ],
    "t|mp:heisenberg-uncertainty": [
      {"source":"phys-libretexts-org","url":"https://phys.libretexts.org/Bookshelves/Quantum_Mechanics/Quantum_Mechanics_(Fowler)/03%3A_Mostly_1-D_Quantum_Mechanics/3.02%3A_General_Uncertainty_Principal","title":"3.2: General Uncertainty Principle","authors":"Michael Fowler","lang":"en","accessed":"2026-11-18","proof":"mp:heisenberg-uncertainty/robertson-s-relation","extent":"complete","loc":"sections Proof of Theorem and Minimizing the Uncertainty","quote":"is neither Hermitian nor antiHermitian. To evaluate the mod squared of its expectation value","via":"b509","work":"FowlerLibreTextsUncertainty"},
      {"source":"www-users-cse-umn-edu","url":"https://www-users.cse.umn.edu/~garrett/m/complex/notes_2014-15/09f_heisenberg_uncertainty.pdf","title":"Uncertainty principles in Fourier analysis","authors":"Paul Garrett","year":2015,"lang":"en","accessed":"2026-11-18","proof":"mp:heisenberg-uncertainty/integration-by-parts-weyl","extent":"complete","loc":"p. 1","quote":"Since Fourier transform is an isometry, and since Fourier transform converts derivatives to multiplications","via":"b509"},
    ],
    "t|mp:kepler-first-law": [
      {"source":"galileoandeinstein-phys-virginia-edu","url":"https://galileoandeinstein.phys.virginia.edu/7010/CM_15_Keplerian_Orbits.pdf","title":"15. Keplerian Orbits (Graduate Classical Mechanics lecture notes)","authors":"Michael Fowler","lang":"en","accessed":"2026-11-18","proof":"mp:kepler-first-law/scalar-product-with-the-runge","extent":"complete","loc":"pp. 6-7 (Hamilton's equation, conservation of A, dot products with L and r)","quote":"First, taking the dot product of","via":"b509"},
    ],
    "t|mp:penrose-singularity-theorem": [
      {"source":"math-uni-hamburg-de","url":"https://math.uni-hamburg.de/home/kroencke/lehre/ss2016/seminar/talk_10.pdf","title":"Penrose Singularity Theorem","authors":"Vasil Rokaj","year":2016,"lang":"en","accessed":"2026-11-18","proof":"mp:penrose-singularity-theorem/compact-boundary-of-the-future","extent":"outline","loc":"Section 4, pp. 5-6 (file pp. 6-7)","quote":"be a global time function such that","via":"b509","note":"Not complete according to B0: Corollary 3.6 is used without proof ('proven in the talk about Causality'), and the fact that the boundary of the future of the trapped surface is generated by null geodesics orthogonal to it is assumed without proof."},
    ],
    "t|mt:ax-grothendieck": [
      {"source":"wikipedia","url":"https://en.wikipedia.org/wiki/Ax%E2%80%93Grothendieck_theorem#Proof_via_finite_fields","title":"Ax–Grothendieck theorem","lang":"en","accessed":"2026-11-25","extent":"outline","loc":"section Proof via finite fields","via":"index","note":"proof section, not checked"},
    ],
    "t|mt:barwise-compactness": [
      {"source":"wikipedia","url":"https://en.wikipedia.org/wiki/Barwise_compactness_theorem","title":"Barwise compactness theorem","lang":"en","accessed":"2026-11-25","extent":"statement","via":"index"},
    ],
    "t|mt:cantor-dlo-categorical": [
      {"source":"wikipedia","url":"https://en.wikipedia.org/wiki/Cantor's_isomorphism_theorem#Proofs","title":"Cantor's isomorphism theorem","lang":"en","accessed":"2026-11-25","extent":"outline","loc":"section Proofs","via":"index","note":"proof section, not checked"},
    ],
    "t|mt:compactness-theorem": [
      {"source":"proofwiki","url":"https://proofwiki.org/wiki/Compactness_Theorem","title":"Compactness Theorem","authors":"ProofWiki contributors","year":2023,"lang":"en","accessed":"2026-11-19","proof":"mt:compactness-theorem/finiteness-of-proofs","extent":"complete","loc":"section 'Proof using Gödel's Completeness Theorem'","quote":"This proof is by contraposition","via":"b509","work":"PWCompactnessTheorem"},
      {"source":"proofwiki","url":"https://proofwiki.org/wiki/Compactness_Theorem","title":"Compactness Theorem","authors":"ProofWiki contributors","year":2023,"lang":"en","accessed":"2026-11-19","proof":"mt:compactness-theorem/ultraproducts","extent":"complete","loc":"section 'Proof using Ultraproducts'","quote":"The idea is to construct an ultraproduct using a purposefully selected ultrafilter","via":"b509","work":"PWCompactnessTheorem"},
      {"source":"wikipedia","url":"https://en.wikipedia.org/wiki/Compactness_theorem#Proofs","title":"Compactness theorem","lang":"en","accessed":"2026-11-25","extent":"outline","loc":"section Proofs","via":"index","note":"proof section, not checked"},
    ],
    "t|mt:craig-interpolation": [
      {"source":"wikipedia","url":"https://en.wikipedia.org/wiki/Craig_interpolation#Proof_of_Craig's_interpolation_theorem","title":"Craig interpolation","lang":"en","accessed":"2026-11-25","extent":"outline","loc":"section Proof of Craig's interpolation theorem","via":"index","note":"proof section, not checked"},
    ],
    "t|mt:ehrenfeucht-mostowski": [
      {"source":"wikipedia","url":"https://en.wikipedia.org/wiki/Ehrenfeucht%E2%80%93Mostowski_theorem","title":"Ehrenfeucht–Mostowski theorem","lang":"en","accessed":"2026-11-25","extent":"statement","via":"index"},
    ],
    "t|mt:feferman-vaught": [
      {"source":"wikipedia","url":"https://en.wikipedia.org/wiki/Feferman%E2%80%93Vaught_theorem#Proof_idea","title":"Feferman–Vaught theorem","lang":"en","accessed":"2026-11-25","extent":"outline","loc":"section Proof idea","via":"index","note":"proof section, not checked"},
    ],
    "t|mt:fraisse-theorem": [
      {"source":"wikipedia","url":"https://en.wikipedia.org/wiki/Fra%C3%AFss%C3%A9_limit","title":"Fraïssé limit","lang":"en","accessed":"2026-11-25","extent":"statement","via":"index"},
    ],
    "t|mt:lindstrom-theorem": [
      {"source":"wikipedia","url":"https://en.wikipedia.org/wiki/Lindstr%C3%B6m's_theorem","title":"Lindström's theorem","lang":"en","accessed":"2026-11-25","extent":"statement","via":"index"},
    ],
    "t|mt:los-theorem": [
      {"source":"wikipedia","url":"https://en.wikipedia.org/wiki/Ultraproduct","title":"Ultraproduct","lang":"en","accessed":"2026-11-25","extent":"statement","via":"index"},
    ],
    "t|mt:los-vaught-test": [
      {"source":"wikipedia","url":"https://en.wikipedia.org/wiki/%C5%81o%C5%9B%E2%80%93Vaught_test","title":"Łoś–Vaught test","lang":"en","accessed":"2026-11-25","extent":"statement","via":"index"},
    ],
    "t|mt:lowenheim-skolem": [
      {"source":"math-berkeley-edu","url":"https://math.berkeley.edu/~scanlon/225af13lectures/20132609Lec9.pdf","title":"Math 225A Model Theory, Lecture 9: Skolemisation","authors":"Martin Speirs (notes of a course by Thomas Scanlon)","year":2013,"lang":"en","accessed":"2026-11-19","proof":"mt:lowenheim-skolem/skolem-functions","extent":"complete","loc":"Proof of Theorem 2, p. 3 (file p. 4)","quote":"We skolemise the empty","via":"b509"},
      {"source":"wikipedia","url":"https://en.wikipedia.org/wiki/L%C3%B6wenheim%E2%80%93Skolem_theorem#Proof_sketch","title":"Löwenheim–Skolem theorem","lang":"en","accessed":"2026-11-25","extent":"outline","loc":"section Proof sketch","via":"index","note":"proof section, not checked"},
      {"source":"mathworld","url":"https://mathworld.wolfram.com/Loewenheim-SkolemTheorem.html","title":"Löwenheim-Skolem Theorem","lang":"en","accessed":"2026-11-25","extent":"statement","via":"index"},
    ],
    "t|mt:morley-categoricity": [
      {"source":"wikipedia","url":"https://en.wikipedia.org/wiki/Categorical_theory","title":"Categorical theory","lang":"en","accessed":"2026-11-25","extent":"statement","via":"index"},
    ],
    "t|mt:robinson-joint-consistency": [
      {"source":"wikipedia","url":"https://en.wikipedia.org/wiki/Robinson's_joint_consistency_theorem#Proof","title":"Robinson's joint consistency theorem","lang":"en","accessed":"2026-11-25","extent":"outline","loc":"section Proof","via":"index","note":"proof section, not checked"},
    ],
    "t|mt:tarski-exponential-problem": [
      {"source":"wikipedia","url":"https://en.wikipedia.org/wiki/Tarski's_exponential_function_problem","title":"Tarski's exponential function problem","lang":"en","accessed":"2026-11-25","extent":"statement","via":"index"},
    ],
    "t|mt:tarski-seidenberg": [
      {"source":"wikipedia","url":"https://en.wikipedia.org/wiki/Tarski%E2%80%93Seidenberg_theorem#Method_of_proof","title":"Tarski–Seidenberg theorem","lang":"en","accessed":"2026-11-25","extent":"outline","loc":"section Method of proof","via":"index","note":"proof section, not checked"},
      {"source":"planetmath","url":"https://planetmath.org/tarskiseidenbergtheorem","title":"Tarski-Seidenberg theorem","lang":"en","accessed":"2026-11-25","extent":"statement","via":"index"},
    ],
    "t|mt:tennenbaum-theorem": [
      {"source":"wikipedia","url":"https://en.wikipedia.org/wiki/Tennenbaum's_theorem#Proof_sketch","title":"Tennenbaum's theorem","lang":"en","accessed":"2026-11-25","extent":"outline","loc":"section Proof sketch","via":"index","note":"proof section, not checked"},
    ],
    "t|mt:trakhtenbrot-theorem": [
      {"source":"wikipedia","url":"https://en.wikipedia.org/wiki/Trakhtenbrot's_theorem#Proof","title":"Trakhtenbrot's theorem","lang":"en","accessed":"2026-11-25","extent":"outline","loc":"section Proof","via":"index","note":"proof section, not checked"},
    ],
    "t|mt:transfer-principle": [
      {"source":"wikipedia","url":"https://en.wikipedia.org/wiki/Transfer_principle","title":"Transfer principle","lang":"en","accessed":"2026-11-25","extent":"statement","via":"index"},
    ],
    "t|mt:upward-lowenheim-skolem": [
      {"source":"wikipedia","url":"https://en.wikipedia.org/wiki/L%C3%B6wenheim%E2%80%93Skolem_theorem#Proof_sketch","title":"Löwenheim–Skolem theorem","lang":"en","accessed":"2026-11-25","extent":"outline","loc":"section Proof sketch","via":"index","note":"proof section, not checked"},
    ],
    "t|mt:vaught-conjecture": [
      {"source":"wikipedia","url":"https://en.wikipedia.org/wiki/Vaught_conjecture","title":"Vaught conjecture","lang":"en","accessed":"2026-11-25","extent":"statement","via":"index"},
    ],
    "t|mt:wilkie-theorem": [
      {"source":"wikipedia","url":"https://en.wikipedia.org/wiki/Wilkie's_theorem","title":"Wilkie's theorem","lang":"en","accessed":"2026-11-25","extent":"statement","via":"index"},
      {"source":"mathworld","url":"https://mathworld.wolfram.com/WilkiesTheorem.html","title":"Wilkie's Theorem","lang":"en","accessed":"2026-11-25","extent":"statement","via":"index"},
    ],
    "t|mt:zero-one-law-graphs": [
      {"source":"wikipedia","url":"https://en.wikipedia.org/wiki/Zero%E2%80%93one_law_(logic)","title":"Zero–one law (logic)","lang":"en","accessed":"2026-11-25","extent":"statement","via":"index"},
    ],
    "t|num:fft-complexity": [
      {"source":"webspace-science-uu-nl","url":"https://webspace.science.uu.nl/~bisse101/Book2/psc2_3.1.pdf","title":"Sequential Fast Fourier Transform (slides for Sections 3.1-3.2 of Parallel Scientific Computation, 2nd edition)","authors":"Rob H. Bisseling","lang":"en","accessed":"2026-11-18","proof":"num:fft-complexity/recursion-of-the-operation","extent":"complete","loc":"slides 16-21","quote":"For an FFT(n), we perform an FFT(n/2) twice and","via":"b509"},
    ],
    "t|opt:arrow-impossibility": [
      {"source":"cowles-yale-edu","url":"https://cowles.yale.edu/sites/default/files/2022-08/d1123-r3.pdf","title":"Three Brief Proofs of Arrow's Impossibility Theorem","authors":"John Geanakoplos","year":2001,"lang":"en","accessed":"2026-11-18","proof":"opt:arrow-impossibility/pivotal-voter","extent":"complete","loc":"pp. 2–3 (file pp. 4–5), First Proof","quote":"Let alternative b be chosen arbitrarily","via":"b509"},
    ],
    "t|opt:black-scholes-formula": [
      {"source":"kennthng-github-io","url":"https://kennthng.github.io/assets/notes/5635/Ch7%20Delta%20Hedging%20and%20Risk%20Neutral%20Pricing.pdf","title":"MATH5635 Stochastic Calculus for Finance I, Chapter 7: Delta-Hedging and Risk-Neutral Pricing","authors":"Kenneth Ng","year":2025,"lang":"en","accessed":"2026-11-18","proof":"opt:black-scholes-formula/hedging-and-heat-equation","extent":"outline","loc":"Section 1.1, pp. 2–4 (delta hedging, Theorem 1.1) and Section 1.2, pp. 4–6 (reduction to the heat equation)","quote":"We construct a self-financing replicating portfolio","via":"b509","note":"Not complete according to B0: The heat-kernel integral is not evaluated ('Upon solving the equation, we obtain the formula'), and the existence of a smooth price function V is assumed."},
      {"source":"kennthng-github-io","url":"https://kennthng.github.io/assets/notes/5635/Ch7%20Delta%20Hedging%20and%20Risk%20Neutral%20Pricing.pdf","title":"MATH5635 Stochastic Calculus for Finance I, Chapter 7: Delta-Hedging and Risk-Neutral Pricing","authors":"Kenneth Ng","year":2025,"lang":"en","accessed":"2026-11-18","proof":"opt:black-scholes-formula/risk-neutral-expectation","extent":"complete","loc":"pp. 17–18, proof of Theorem 4.1, with Section 4.1 (risk-neutral pricing formula, p. 16) and Section 4.3 (existence of the hedge, pp. 18–19)","quote":"Recall from (11) that, under the risk-neutral measure","via":"b509","work":"Ng2025Math5635Ch7"},
    ],
    "t|opt:lagrange-multiplier-rule": [
      {"source":"sites-math-northwestern-edu","url":"https://sites.math.northwestern.edu/clark/368/handouts/chap3-class.pdf","title":"Math 368, Chapter 3: Constrained Extrema (slides)","authors":"R. Clark Robinson","year":2013,"lang":"en","accessed":"2026-11-19","proof":"opt:lagrange-multiplier-rule/implicit-function","extent":"complete","loc":"slides 20–23: Proposition 3.8 with proof and 'Proof of Lagrange Theorem'","quote":"Proof of Lagrange Theorem. Assume x is a local extremizer of f on","via":"b509"},
    ],
    "t|opt:strong-duality-lp": [
      {"source":"cs-uwaterloo-ca","url":"https://cs.uwaterloo.ca/~r5olivei/courses/2025-spring-cs466/lecture-notes/lecture11","title":"CS 466 Lecture 11: Linear Programming & Duality Theorems","authors":"Rafael Oliveira","year":2025,"lang":"en","accessed":"2026-11-19","proof":"opt:strong-duality-lp/farkas-applied-to-the-combined","extent":"complete","loc":"section Duality Theory, Proof of Strong Duality Theorem","quote":"Since we have proved weak duality, to prove that","via":"b509"},
      {"source":"personal-math-ubc-ca","url":"https://personal.math.ubc.ca/~anstee/math340/340strongduality.pdf","title":"Proof of Strong Duality (Math 340)","authors":"Richard Anstee","lang":"en","accessed":"2026-11-18","proof":"opt:strong-duality-lp/final-simplex-tableau","extent":"complete","loc":"p. 1, proof of the Theorem and proof of the full version","quote":"Assume that the Simplex Method has pivoted to an optimal solution","via":"b509"},
    ],
    "t|pr:bayes-formula": [
      {"source":"proofwiki","url":"https://proofwiki.org/wiki/Total_Probability_Theorem","title":"Total Probability Theorem; Bayes' Theorem","authors":"ProofWiki contributors","year":2026,"lang":"en","accessed":"2026-11-18","proof":"pr:bayes-formula/splitting-along-a-partition","extent":"complete","loc":"Total Probability Theorem, section Proof; Bayes' Theorem, section Proof","quote":"Intersection Distributes over Union","via":"b509"},
    ],
    "t|pr:central-limit-theorem": [
      {"source":"services-math-duke-edu","url":"https://services.math.duke.edu/~rtd/PTE/PTE5_011119.pdf","title":"Probability: Theory and Examples","authors":"Rick Durrett","year":2019,"lang":"en","accessed":"2026-11-19","proof":"pr:central-limit-theorem/characteristic-functions-levy","extent":"complete","loc":"pp. 144–145 (file pp. 152–153), proof of Theorem 3.4.1 with Theorem 3.4.2","quote":"From Lemma 3.1.1 it should be clear that the last quantity","via":"b509","work":"Durrett2019"},
      {"source":"stat-cmu-edu","url":"https://stat.cmu.edu/~arinaldo/Teaching/36752/S18/Notes/lec_notes_11.pdf","title":"11. Characteristic Functions and CLT (36-752 Advanced Probability Overview)","authors":"Alessandro Rinaldo","year":2018,"lang":"en","accessed":"2026-11-22","proof":"pr:central-limit-theorem/characteristic-functions-levy","extent":"complete","loc":"Theorem 18 (Lindeberg–Feller CLT) and Example 19 (i.i.d. case), p. 7; section 'Proof of Lindeberg-Feller CLT' with Lemma 26 and Propositions 27–28, pp. 9–11; continuity theorem Theorem 14, p. 6","quote":"Without loss of generality, we assume that σn = 1 for all n.","via":"agent","note":"Lecture notes of a one-semester course; proves the Lindeberg–Feller CLT by characteristic functions and the continuity theorem, Example 19 derives the i.i.d. case by dominated convergence; Lemma 26 (the standard estimate for exp(ix) − 1 − ix + x²/2) is stated without proof, as in Durrett."},
      {"source":"terrytao-wordpress-com","url":"https://terrytao.wordpress.com/2015/11/02/275a-notes-4-the-central-limit-theorem","title":"275A, Notes 4: The central limit theorem","authors":"Terence Tao","year":2015,"lang":"en","accessed":"2026-11-19","proof":"pr:central-limit-theorem/lindeberg-s-replacement-trick","extent":"complete","loc":"Section 1 'The Lindeberg approach to the central limit theorem', from Lemma 12 to the end of the truncation argument before Exercise 14","quote":"We now give the Lindeberg argument establishing the central limit theorem","via":"b509"},
      {"source":"arxiv","url":"https://arxiv.org/abs/2106.00871","title":"A short and elementary proof of the central limit theorem by individual swapping","authors":"Calvin Wooyoung Chin","year":2021,"lang":"en","accessed":"2026-11-22","proof":"pr:central-limit-theorem/lindeberg-s-replacement-trick","extent":"complete","loc":"Section 2 'Proof of Theorem 1', Lemma 2 and the proof of Theorem 1, pp. 2–4","quote":"Let Y1, Y2, . . . be independent and identically distributed","via":"agent","note":"Complete because it swaps the summands one at a time for standard normal variables, bounds each Taylor remainder by truncation under finite variance only, and derives convergence of distribution functions from smooth test functions in Lemma 2; Theorem 1 is stated for mean 0 and variance 1, the general case is the usual standardisation. Section 3 extends the argument to the Lindeberg–Feller theorem."},
      {"source":"gdz-sub-uni-goettingen-de","url":"https://gdz.sub.uni-goettingen.de/download/pdf/PPN266833020_0015/LOG_0021.pdf","title":"Eine neue Herleitung des Exponentialgesetzes in der Wahrscheinlichkeitsrechnung","authors":"J. W. Lindeberg","year":1922,"lang":"de","accessed":"2026-11-22","proof":"pr:central-limit-theorem/lindeberg-s-replacement-trick","extent":"complete","loc":"Mathematische Zeitschrift 15, §§ 2–9, Satz I to Satz V, pp. 212–224 (file pp. 3–15)","quote":"Es seien U1(x), U2(x), …, Un(x) die Verteilungsfunktionen","via":"agent","note":"Original paper of the replacement method, proving the theorem under the Lindeberg condition (Satz III to V); the i.i.d. case follows because the condition then holds by dominated convergence. Scan without text layer, with handwritten marginal notes, readable as images. Offered by the Göttingen State and University Library (GDZ, digitised Mathematische Zeitschrift), whose terms allow noncommercial research use and forbid redistribution without permission; the author died in 1932."},
      {"source":"terrytao-files-wordpress-com","url":"https://terrytao.files.wordpress.com/2011/08/matrix-book.pdf","title":"Topics in Random Matrix Theory","authors":"Terence Tao","year":2012,"lang":"en","accessed":"2026-11-18","proof":"pr:central-limit-theorem/method-of-moments","extent":"complete","loc":"Section 2.2.1 'Reductions', pp. 80–81 (file pp. 88–89), and Section 2.2.3 'The moment method', pp. 89–93 (file pp. 97–101)","quote":"To prove the central limit theorem, we know from the truncation method","via":"b509"},
      {"source":"wikipedia","url":"https://en.wikipedia.org/wiki/Central_limit_theorem#Proof_of_classical_CLT","title":"Central limit theorem","lang":"en","accessed":"2026-11-22","extent":"outline","loc":"section Proof of classical CLT","via":"index","note":"proof section, not checked"},
      {"source":"proofwiki","url":"https://proofwiki.org/wiki/Central_Limit_Theorem#Proof","title":"Central Limit Theorem","lang":"en","accessed":"2026-11-22","extent":"outline","loc":"section Proof","via":"index","note":"proof section, not checked"},
      {"source":"mathworld","url":"https://mathworld.wolfram.com/CentralLimitTheorem.html","title":"Central Limit Theorem","lang":"en","accessed":"2026-11-22","extent":"statement","via":"index"},
    ],
    "t|pr:ito-formula": [
      {"source":"math-ucla-edu","url":"https://math.ucla.edu/~biskup/275d.1.25f/PDFs/ch7.pdf","title":"MATH 275D notes, 7. Itô integral from Itô formula","authors":"Marek Biskup","year":2025,"lang":"en","accessed":"2026-11-25","proof":"pr:ito-formula/second-order-taylor-expansion","extent":"complete","loc":"Sections 7.1-7.2, equations (7.1)-(7.19), Corollaries 7.2 and 7.4, Lemmas 7.3 and 7.5, Theorem 7.7, pp. 32-35","quote":"Taylor's Theorem along with a simple substitution give","via":"agent","note":"Course notes (preliminary version, UCLA Math 275D, fall 2025); Itô's formula for f(B_t) by second-order Taylor expansion along partitions; the quadratic variation of Brownian motion is taken from an earlier chapter of the notes."},
    ],
    "t|pr:jensen-inequality": [
      {"source":"services-math-duke-edu","url":"https://services.math.duke.edu/~rtd/PTE/PTE5_011119.pdf","title":"Probability: Theory and Examples","authors":"Rick Durrett","year":2019,"lang":"en","accessed":"2026-11-19","proof":"pr:jensen-inequality/supporting-line-at-the-mean","extent":"complete","loc":"p. 25 (file p. 33), proof of Theorem 1.5.1","quote":"To see that such a function exists, recall that convexity implies","via":"b509","work":"Durrett2019"},
    ],
    "t|pr:markov-chain-convergence-theorem": [
      {"source":"pages-uoregon-edu","url":"https://pages.uoregon.edu/dlevin/MARKOV/mcmt2e.pdf","title":"Markov Chains and Mixing Times","authors":"David A. Levin, Yuval Peres, with contributions by Elizabeth L. Wilmer","year":2017,"lang":"en","accessed":"2026-11-24","proof":"pr:markov-chain-convergence-theorem/doeblin-s-coupling","extent":"complete","loc":"p. 298 (file p. 314)","via":"b509","work":"LevinPeres2017"},
    ],
    "t|pr:stationary-distribution-positive-recurrent": [
      {"source":"pages-uoregon-edu","url":"https://pages.uoregon.edu/dlevin/MARKOV/mcmt2e.pdf","title":"Markov Chains and Mixing Times","authors":"David A. Levin, Yuval Peres, with contributions by Elizabeth L. Wilmer","year":2017,"lang":"en","accessed":"2026-11-24","proof":"pr:stationary-distribution-positive-recurrent/expected-visits-during","extent":"complete","loc":"p. 297 (file p. 313)","via":"b509","work":"LevinPeres2017"},
    ],
    "t|pr:strong-law-of-large-numbers": [
      {"source":"services-math-duke-edu","url":"https://services.math.duke.edu/~rtd/PTE/PTE5_011119.pdf","title":"Probability: Theory and Examples","authors":"Rick Durrett","year":2019,"lang":"en","accessed":"2026-11-19","proof":"pr:strong-law-of-large-numbers/etemadi-s-truncation-argument","extent":"complete","loc":"pp. 76–78 (file pp. 84–86), proof of Theorem 2.4.1","quote":"As in the proof of the weak law of large numbers, we begin by truncating","via":"b509","work":"Durrett2019"},
      {"source":"services-math-duke-edu","url":"https://services.math.duke.edu/~rtd/PTE/PTE5_011119.pdf","title":"Probability: Theory and Examples","authors":"Rick Durrett","year":2019,"lang":"en","accessed":"2026-11-19","proof":"pr:strong-law-of-large-numbers/kolmogorov-s-three-series","extent":"complete","loc":"pp. 86–87 (file pp. 94–95), proof of Theorem 2.5.10","quote":"By (a) in the proof of Theorem 2.4.1 it suffices to show that","via":"b509","work":"Durrett2019"},
      {"source":"services-math-duke-edu","url":"https://services.math.duke.edu/~rtd/PTE/PTE5_011119.pdf","title":"Probability: Theory and Examples","authors":"Rick Durrett","year":2019,"lang":"en","accessed":"2026-11-19","proof":"pr:strong-law-of-large-numbers/backward-martingale","extent":"complete","loc":"p. 251 (file p. 259), Example 4.7.4","quote":"The last computation shows X-n is a backwards martingale","via":"b509","work":"Durrett2019"},
      {"source":"services-math-duke-edu","url":"https://services.math.duke.edu/~rtd/PTE/PTE5_011119.pdf","title":"Probability: Theory and Examples","authors":"Rick Durrett","year":2019,"lang":"en","accessed":"2026-11-19","proof":"pr:strong-law-of-large-numbers/birkhoff-s-ergodic-theorem","extent":"complete","loc":"p. 337 (file p. 345), Example 6.2.3, with Example 6.1.5, p. 333 (file p. 341)","quote":"Since I is trivial, the ergodic theorem implies that","via":"b509","work":"Durrett2019"},
    ],
    "t|pr:weak-law-of-large-numbers": [
      {"source":"proofwiki","url":"https://proofwiki.org/wiki/Weak_Law_of_Large_Numbers","title":"Khinchin's Law (redirected from Weak Law of Large Numbers)","authors":"ProofWiki contributors","year":2026,"lang":"en","accessed":"2026-11-18","proof":"pr:weak-law-of-large-numbers/chebyshev-s-inequality","extent":"complete","loc":"section Proof","quote":"By the definition of convergence in probability, we aim to show that","via":"b509"},
      {"source":"ocw-mit-edu","url":"https://ocw.mit.edu/courses/18-440-probability-and-random-variables-spring-2014/9adbf88f8a8b456963d6299ea683e954_MIT18_440S14_Lecture30.pdf","title":"18.440 Lecture 30: Weak law of large numbers","authors":"Scott Sheffield","year":2014,"lang":"en","accessed":"2026-11-18","proof":"pr:weak-law-of-large-numbers/characteristic-functions","extent":"complete","loc":"slide 'Proof of weak law of large numbers in finite mean case' (file p. 13)","quote":"Thus it suffices to prove the weak law in the mean zero case","via":"b509","work":"Sheffield2014Lecture30"},
    ],
    "t|rt:monstrous-moonshine": [
      {"source":"math-berkeley-edu","url":"https://math.berkeley.edu/~reb/papers/monster/monster.pdf","title":"Monstrous moonshine and monstrous Lie superalgebras","authors":"Richard E. Borcherds","year":1992,"lang":"en","accessed":"2026-11-19","proof":"rt:monstrous-moonshine/twisted-denominator-identities","extent":"complete","loc":"sections 5–9, file pp. 20–29","quote":"In this section we complete the proof of theorem 1.1","via":"b509"},
    ],
    "t|rt:schur-lemma": [
      {"source":"proofwiki","url":"https://proofwiki.org/wiki/Schur's_Lemma_(Representation_Theory)","title":"Schur's Lemma (Representation Theory)","authors":"ProofWiki contributors","year":2021,"lang":"en","accessed":"2026-11-19","proof":"rt:schur-lemma/kernel-and-image","extent":"complete","loc":"section Proof","quote":"From Kernel is G-Module","via":"b509"},
      {"source":"arxiv","url":"https://arxiv.org/abs/0901.0827","title":"Introduction to representation theory","authors":"Pavel Etingof, Oleg Golberg, Sebastian Hensel, Tiankai Liu, Alex Schwendner, Dmitry Vaintrob, Elena Yudovina","year":2011,"lang":"en","accessed":"2026-11-19","proof":"rt:schur-lemma/special-case-of-schur-s-lemma","extent":"complete","loc":"proof of Proposition 1.16, p. 9","quote":"So by irreducibility of V1 we have","via":"b509","work":"Etingof2011"},
    ],
    "t|scv:hodge-decomposition": [
      {"source":"people-maths-ox-ac-uk","url":"https://people.maths.ox.ac.uk/joyce/Nairobi2019/CattaniKahlerManifolds.pdf","title":"Introduction to Kähler manifolds","authors":"Eduardo Cattani","year":2010,"lang":"en","accessed":"2026-11-19","proof":"scv:hodge-decomposition/harmonic-forms-split-by-type","extent":"complete","loc":"p. 33 (file p. 34), deduction from Theorem 5.1; proof of Theorem 5.1 from the Kähler identities in Section 5.1, p. 36","quote":"This theorem has a remarkable consequence","via":"b509","work":"Cattani2010"},
    ],
    "t|scv:kaehler-identities": [
      {"source":"people-maths-ox-ac-uk","url":"https://people.maths.ox.ac.uk/joyce/Nairobi2019/CattaniKahlerManifolds.pdf","title":"Introduction to Kähler manifolds","authors":"Eduardo Cattani","year":2010,"lang":"en","accessed":"2026-11-24","proof":"scv:kaehler-identities/verification-on-and-osculation","extent":"complete","loc":"p. 33 (file p. 34)","via":"b509","work":"Cattani2010"},
    ],
    "t|st:algebraic-numbers-countable": [
      {"source":"planetmath","url":"https://planetmath.org/algebraicnumbersarecountable","title":"algebraic numbers are countable","lang":"en","accessed":"2026-11-25","extent":"statement","via":"index"},
    ],
    "t|st:ax-extensionality": [
      {"source":"wikipedia","url":"https://en.wikipedia.org/wiki/Axiom_of_extensionality","title":"Axiom of extensionality","lang":"en","accessed":"2026-11-25","extent":"statement","via":"index"},
    ],
    "t|st:ax-foundation": [
      {"source":"wikipedia","url":"https://en.wikipedia.org/wiki/Axiom_of_regularity","title":"Axiom of regularity","lang":"en","accessed":"2026-11-25","extent":"statement","via":"index"},
    ],
    "t|st:ax-infinity": [
      {"source":"wikipedia","url":"https://en.wikipedia.org/wiki/Axiom_of_infinity","title":"Axiom of infinity","lang":"en","accessed":"2026-11-25","extent":"statement","via":"index"},
    ],
    "t|st:ax-pairing": [
      {"source":"wikipedia","url":"https://en.wikipedia.org/wiki/Axiom_of_pairing","title":"Axiom of pairing","lang":"en","accessed":"2026-11-25","extent":"statement","via":"index"},
    ],
    "t|st:ax-power-set": [
      {"source":"wikipedia","url":"https://en.wikipedia.org/wiki/Axiom_of_power_set","title":"Axiom of power set","lang":"en","accessed":"2026-11-25","extent":"statement","via":"index"},
    ],
    "t|st:ax-replacement": [
      {"source":"wikipedia","url":"https://en.wikipedia.org/wiki/Axiom_schema_of_replacement","title":"Axiom schema of replacement","lang":"en","accessed":"2026-11-25","extent":"statement","via":"index"},
    ],
    "t|st:ax-separation": [
      {"source":"wikipedia","url":"https://en.wikipedia.org/wiki/Axiom_schema_of_specification","title":"Axiom schema of specification","lang":"en","accessed":"2026-11-25","extent":"statement","via":"index"},
    ],
    "t|st:ax-union": [
      {"source":"wikipedia","url":"https://en.wikipedia.org/wiki/Axiom_of_union","title":"Axiom of union","lang":"en","accessed":"2026-11-25","extent":"statement","via":"index"},
    ],
    "t|st:axiom-of-choice": [
      {"source":"wikipedia","url":"https://en.wikipedia.org/wiki/Axiom_of_choice","title":"Axiom of choice","lang":"en","accessed":"2026-11-25","extent":"statement","via":"index"},
      {"source":"mathworld","url":"https://mathworld.wolfram.com/AxiomofChoice.html","title":"Axiom of Choice","lang":"en","accessed":"2026-11-25","extent":"statement","via":"index"},
      {"source":"planetmath","url":"https://planetmath.org/axiomofchoice","title":"axiom of choice","lang":"en","accessed":"2026-11-25","extent":"statement","via":"index"},
    ],
    "t|st:axiom-of-determinacy": [
      {"source":"wikipedia","url":"https://en.wikipedia.org/wiki/Axiom_of_determinacy","title":"Axiom of determinacy","lang":"en","accessed":"2026-11-25","extent":"statement","via":"index"},
      {"source":"planetmath","url":"https://planetmath.org/axiomofdeterminacy","title":"axiom of determinacy","lang":"en","accessed":"2026-11-25","extent":"statement","via":"index"},
    ],
    "t|st:borel-determinacy": [
      {"source":"wikipedia","url":"https://en.wikipedia.org/wiki/Borel_determinacy_theorem","title":"Borel determinacy theorem","lang":"en","accessed":"2026-11-25","extent":"statement","via":"index"},
      {"source":"mathworld","url":"https://mathworld.wolfram.com/BorelDeterminacyTheorem.html","title":"Borel Determinacy Theorem","lang":"en","accessed":"2026-11-25","extent":"statement","via":"index"},
    ],
    "t|st:bourbaki-witt": [
      {"source":"wikipedia","url":"https://en.wikipedia.org/wiki/Bourbaki%E2%80%93Witt_theorem#Proofs","title":"Bourbaki–Witt theorem","lang":"en","accessed":"2026-11-25","extent":"outline","loc":"section Proofs","via":"index","note":"proof section, not checked"},
    ],
    "t|st:burali-forti-paradox": [
      {"source":"wikipedia","url":"https://en.wikipedia.org/wiki/Burali-Forti_paradox","title":"Burali-Forti paradox","lang":"en","accessed":"2026-11-25","extent":"statement","via":"index"},
      {"source":"mathworld","url":"https://mathworld.wolfram.com/Burali-FortiParadox.html","title":"Burali-Forti Paradox","lang":"en","accessed":"2026-11-25","extent":"statement","via":"index"},
      {"source":"planetmath","url":"https://planetmath.org/buralifortiparadox","title":"Burali-Forti paradox","lang":"en","accessed":"2026-11-25","extent":"statement","via":"index"},
    ],
    "t|st:cantor-theorem": [
      {"source":"proofwiki","url":"https://proofwiki.org/wiki/Cantor%27s_Theorem","title":"Cantor's Theorem","authors":"ProofWiki contributors","year":2025,"lang":"en","accessed":"2026-11-18","proof":"st:cantor-theorem/diagonal-argument","extent":"complete","loc":"section \"Proof 2\" (whole section)","quote":"Suppose instead that","via":"b509"},
      {"source":"arxiv","url":"https://arxiv.org/abs/math/0305282","title":"A Universal Approach to Self-Referential Paradoxes, Incompleteness and Fixed Points","authors":"Noson S. Yanofsky","year":2003,"lang":"en","accessed":"2026-11-19","proof":"st:cantor-theorem/lawvere-fixed-point","extent":"complete","loc":"Theorem 1: proof on p. 5; instance for P(N): Section 3, p. 7-8","quote":"Let Y be a set and assume","via":"b509"},
      {"source":"wikipedia","url":"https://en.wikipedia.org/wiki/Cantor's_theorem#Proof","title":"Cantor's theorem","lang":"en","accessed":"2026-11-25","extent":"outline","loc":"section Proof","via":"index","note":"proof section, not checked"},
      {"source":"mathworld","url":"https://mathworld.wolfram.com/CantorsTheorem.html","title":"Cantor's Theorem","lang":"en","accessed":"2026-11-25","extent":"statement","via":"index"},
    ],
    "t|st:condensation-lemma": [
      {"source":"wikipedia","url":"https://en.wikipedia.org/wiki/Condensation_lemma","title":"Condensation lemma","lang":"en","accessed":"2026-11-25","extent":"statement","via":"index"},
    ],
    "t|st:continuum-hypothesis": [
      {"source":"wikipedia","url":"https://en.wikipedia.org/wiki/Continuum_hypothesis","title":"Continuum hypothesis","lang":"en","accessed":"2026-11-25","extent":"statement","via":"index"},
      {"source":"mathworld","url":"https://mathworld.wolfram.com/ContinuumHypothesis.html","title":"Continuum Hypothesis","lang":"en","accessed":"2026-11-25","extent":"statement","via":"index"},
      {"source":"planetmath","url":"https://planetmath.org/continuumhypothesis","title":"continuum hypothesis","lang":"en","accessed":"2026-11-25","extent":"statement","via":"index"},
    ],
    "t|st:dilworth-theorem": [
      {"source":"wikipedia","url":"https://en.wikipedia.org/wiki/Dilworth's_theorem#Inductive_proof","title":"Dilworth's theorem","lang":"en","accessed":"2026-11-25","extent":"outline","loc":"section Inductive proof","via":"index","note":"proof section, not checked"},
      {"source":"mathworld","url":"https://mathworld.wolfram.com/DilworthsLemma.html","title":"Dilworth's Lemma","lang":"en","accessed":"2026-11-25","extent":"statement","via":"index"},
    ],
    "t|st:easton-theorem": [
      {"source":"wikipedia","url":"https://en.wikipedia.org/wiki/Easton's_theorem","title":"Easton's theorem","lang":"en","accessed":"2026-11-25","extent":"statement","via":"index"},
    ],
    "t|st:equivalence-classes-partition": [
      {"source":"wikipedia","url":"https://en.wikipedia.org/wiki/Equivalence_relation","title":"Equivalence relation","lang":"en","accessed":"2026-11-25","extent":"statement","via":"index"},
    ],
    "t|st:erdos-dushnik-miller": [
      {"source":"wikipedia","url":"https://en.wikipedia.org/wiki/Erd%C5%91s%E2%80%93Dushnik%E2%80%93Miller_theorem","title":"Erdős–Dushnik–Miller theorem","lang":"en","accessed":"2026-11-25","extent":"statement","via":"index"},
    ],
    "t|st:erdos-rado": [
      {"source":"wikipedia","url":"https://en.wikipedia.org/wiki/Erd%C5%91s%E2%80%93Rado_theorem","title":"Erdős–Rado theorem","lang":"en","accessed":"2026-11-25","extent":"statement","via":"index"},
      {"source":"planetmath","url":"https://planetmath.org/ErdHosRadoTheorem","title":"Erdős-Rado theorem","lang":"en","accessed":"2026-11-25","extent":"statement","via":"index"},
    ],
    "t|st:generalized-continuum-hypothesis": [
      {"source":"mathworld","url":"https://mathworld.wolfram.com/GeneralizedContinuumHypothesis.html","title":"Generalized Continuum Hypothesis","lang":"en","accessed":"2026-11-25","extent":"statement","via":"index"},
      {"source":"planetmath","url":"https://planetmath.org/generalizedcontinuumhypothesis","title":"generalized continuum hypothesis","lang":"en","accessed":"2026-11-25","extent":"statement","via":"index"},
    ],
    "t|st:independence-of-ac": [
      {"source":"qjqqyy-github-io","url":"https://qjqqyy.github.io/thesis/thesis.pdf","title":"Models of Set Theory without Choice (Honours thesis, National University of Singapore)","authors":"Qi Ji","year":2021,"lang":"en","accessed":"2026-11-25","proof":"st:independence-of-ac/l-and-a-symmetric-model","extent":"complete","loc":"Section 1.3.3 with Theorem 1.8 (L), Section 3 (symmetric extensions, Theorem 3.11) and Section 3.3 'Basic Cohen Model', Lemmas 3.13-3.14 and Theorem 3.15, pp. 5-16","quote":"The Basic Cohen Model was the first model produced in which choice fails","via":"agent","note":"Textbook results on forcing and automorphisms are cited with exact references to Kunen and Jech (Lemma 3.3, Lemma 3.6, Theorem 3.7); the construction of L is cited."},
      {"source":"wikipedia","url":"https://en.wikipedia.org/wiki/Axiom_of_choice","title":"Axiom of choice","lang":"en","accessed":"2026-11-25","extent":"statement","via":"index"},
    ],
    "t|st:independence-of-ch": [
      {"source":"math-uni-bonn-de","url":"https://math.uni-bonn.de/people/logic/teaching/2009SS/Models-Skript.pdf","title":"Models of Set Theory I","authors":"Peter Koepke","year":2009,"lang":"en","accessed":"2026-11-25","proof":"st:independence-of-ch/godel-s-l-and-cohen-s-forcing","extent":"complete","loc":"Theorem 64 (Con(ZFC + GCH) via L, p. 39), forcing theorem and generic extensions (Theorems 75-89), Theorem 107 (independence of CH, p. 61)","quote":"Assume that ZFC is consistent. Then so is ZFC + ¬CH","via":"agent","note":"Preliminary lecture notes, Bonn, summer 2009. The notes break off after the statement of Theorem 141 (Cohen's independence of AC), so they are not a text for the independence of the axiom of choice."},
    ],
    "t|st:induction-principle": [
      {"source":"wikipedia","url":"https://en.wikipedia.org/wiki/Mathematical_induction","title":"Mathematical induction","lang":"en","accessed":"2026-11-25","extent":"statement","via":"index"},
      {"source":"mathworld","url":"https://mathworld.wolfram.com/PrincipleofMathematicalInduction.html","title":"Principle of Mathematical Induction","lang":"en","accessed":"2026-11-25","extent":"statement","via":"index"},
    ],
    "t|st:jensen-covering-lemma": [
      {"source":"wikipedia","url":"https://en.wikipedia.org/wiki/Jensen's_covering_theorem","title":"Jensen's covering theorem","lang":"en","accessed":"2026-11-25","extent":"statement","via":"index"},
    ],
    "t|st:konig-theorem": [
      {"source":"wikipedia","url":"https://en.wikipedia.org/wiki/K%C5%91nig's_theorem_(set_theory)#A_proof_of_Kőnig's_theorem","title":"Kőnig's theorem (set theory)","lang":"en","accessed":"2026-11-25","extent":"outline","loc":"section A proof of Kőnig's theorem","via":"index","note":"proof section, not checked"},
    ],
    "t|st:martin-axiom": [
      {"source":"wikipedia","url":"https://en.wikipedia.org/wiki/Martin's_axiom","title":"Martin's axiom","lang":"en","accessed":"2026-11-25","extent":"statement","via":"index"},
    ],
    "t|st:mostowski-collapse": [
      {"source":"wikipedia","url":"https://en.wikipedia.org/wiki/Mostowski_collapse_lemma","title":"Mostowski collapse lemma","lang":"en","accessed":"2026-11-25","extent":"statement","via":"index"},
    ],
    "t|st:reals-uncountable": [
      {"source":"math-stonybrook-edu","url":"https://math.stonybrook.edu/~bishop/classes/math320.F21/lecSept9.pdf","title":"MAT 319 & 320 Fall 2021, Lecture 5, Thursday, Sept. 9, 2021","authors":"Bishop (instructor named in the course address ~bishop; no name in the file)","year":2021,"lang":"en","accessed":"2026-11-19","proof":"st:reals-uncountable/cantor-s-nested-intervals","extent":"complete","loc":"item 24 'Proof 1' (file p. 3) with item 25 'Proof of claim' (file p. 4)","quote":"Choose a closed bounded interval I1 so that","via":"b509"},
      {"source":"proofwiki","url":"https://proofwiki.org/wiki/Real_Numbers_are_Uncountable","title":"Real Numbers are Uncountable","authors":"ProofWiki contributors","year":2026,"lang":"en","accessed":"2026-11-18","proof":"st:reals-uncountable/diagonal-argument-on-decimal","extent":"complete","loc":"section \"Set-Theoretical Approach: Proof 1\" (whole section)","quote":"be the integer before the decimal point of","via":"b509"},
      {"source":"proofwiki","url":"https://proofwiki.org/wiki/Real_Numbers_are_Uncountable","title":"Real Numbers are Uncountable","authors":"ProofWiki contributors","year":2026,"lang":"en","accessed":"2026-11-19","proof":"st:reals-uncountable/cantor-s-theorem-and-ternary","extent":"complete","loc":"section \"Proof 2 using Ternary Notation\" (whole section)","quote":"interpreted as a ternary expansion where","via":"b509"},
    ],
    "t|st:reflection-principle": [
      {"source":"wikipedia","url":"https://en.wikipedia.org/wiki/Reflection_principle","title":"Reflection principle","lang":"en","accessed":"2026-11-25","extent":"statement","via":"index"},
    ],
    "t|st:russell-paradox": [
      {"source":"proofwiki","url":"https://proofwiki.org/wiki/Russell%27s_Paradox","title":"Russell's Paradox","authors":"ProofWiki contributors","year":2024,"lang":"en","accessed":"2026-11-18","proof":"st:russell-paradox/self-membership","extent":"complete","loc":"section \"Proof 1\" (whole section)","quote":"Some of those elements may themselves be sets","via":"b509"},
      {"source":"wikipedia","url":"https://en.wikipedia.org/wiki/Russell's_paradox","title":"Russell's paradox","lang":"en","accessed":"2026-11-25","extent":"statement","via":"index"},
      {"source":"mathworld","url":"https://mathworld.wolfram.com/RussellsAntinomy.html","title":"Russell's Antinomy","lang":"en","accessed":"2026-11-25","extent":"statement","via":"index"},
    ],
    "t|st:schroeder-bernstein": [
      {"source":"wikipedia","url":"https://en.wikipedia.org/wiki/Schr%C3%B6der%E2%80%93Bernstein_theorem#Proof","title":"Schröder–Bernstein theorem","lang":"en","accessed":"2026-11-25","extent":"outline","loc":"section Proof","via":"index","note":"proof section, not checked"},
      {"source":"mathworld","url":"https://mathworld.wolfram.com/Schroeder-BernsteinTheorem.html","title":"Schröder-Bernstein Theorem","lang":"en","accessed":"2026-11-25","extent":"statement","via":"index"},
      {"source":"planetmath","url":"https://planetmath.org/schroderbernsteintheorem","title":"Schröder-Bernstein theorem","lang":"en","accessed":"2026-11-25","extent":"statement","via":"index"},
    ],
    "t|st:schroeder-bernstein-measurable": [
      {"source":"wikipedia","url":"https://en.wikipedia.org/wiki/Schr%C3%B6der%E2%80%93Bernstein_theorem_for_measurable_spaces#Proof","title":"Schröder–Bernstein theorem for measurable spaces","lang":"en","accessed":"2026-11-25","extent":"outline","loc":"section Proof","via":"index","note":"proof section, not checked"},
    ],
    "t|st:suslin-hypothesis": [
      {"source":"wikipedia","url":"https://en.wikipedia.org/wiki/Suslin's_problem","title":"Suslin's problem","lang":"en","accessed":"2026-11-25","extent":"statement","via":"index"},
    ],
    "t|st:szpilrajn-extension": [
      {"source":"wikipedia","url":"https://en.wikipedia.org/wiki/Szpilrajn_extension_theorem#Proof_via_compactness","title":"Szpilrajn extension theorem","lang":"en","accessed":"2026-11-25","extent":"outline","loc":"section Proof via compactness","via":"index","note":"proof section, not checked"},
    ],
    "t|st:transfinite-induction": [
      {"source":"wikipedia","url":"https://en.wikipedia.org/wiki/Transfinite_induction","title":"Transfinite induction","lang":"en","accessed":"2026-11-25","extent":"statement","via":"index"},
      {"source":"mathworld","url":"https://mathworld.wolfram.com/TransfiniteInduction.html","title":"Transfinite Induction","lang":"en","accessed":"2026-11-25","extent":"statement","via":"index"},
      {"source":"planetmath","url":"https://planetmath.org/transfiniteinduction","title":"transfinite induction","lang":"en","accessed":"2026-11-25","extent":"statement","via":"index"},
    ],
    "t|st:transfinite-recursion": [
      {"source":"wikipedia","url":"https://en.wikipedia.org/wiki/Transfinite_recursion_theorem#Proof","title":"Transfinite recursion theorem","lang":"en","accessed":"2026-11-25","extent":"outline","loc":"section Proof","via":"index","note":"proof section, not checked"},
    ],
    "t|st:von-neumann-hierarchy": [
      {"source":"wikipedia","url":"https://en.wikipedia.org/wiki/Cumulative_hierarchy","title":"Cumulative hierarchy","lang":"en","accessed":"2026-11-25","extent":"statement","via":"index"},
      {"source":"planetmath","url":"https://planetmath.org/cumulativehierarchy","title":"cumulative hierarchy","lang":"en","accessed":"2026-11-25","extent":"statement","via":"index"},
    ],
    "t|st:well-ordering-theorem": [
      {"source":"wikipedia","url":"https://en.wikipedia.org/wiki/Well-ordering_theorem#Proof_from_axiom_of_choice","title":"Well-ordering theorem","lang":"en","accessed":"2026-11-25","extent":"outline","loc":"section Proof from axiom of choice","via":"index","note":"proof section, not checked"},
      {"source":"mathworld","url":"https://mathworld.wolfram.com/WellOrderingTheorem.html","title":"Well Ordering Theorem","lang":"en","accessed":"2026-11-25","extent":"statement","via":"index"},
    ],
    "t|st:zorn-lemma": [
      {"source":"wikipedia","url":"https://en.wikipedia.org/wiki/Zorn%27s_lemma","title":"Zorn's lemma","authors":"Wikipedia contributors","year":2026,"lang":"en","accessed":"2026-11-19","proof":"st:zorn-lemma/transfinite-recursion","extent":"complete","loc":"section \"Proof\", subsection \"Proof by transfinite recursion\", up to the Burali-Forti remark","quote":"Let P be a partially ordered set in which each chain, including the empty chain, has an upper bound","via":"b509","work":"WPZornsLemma"},
      {"source":"people-math-aau-dk","url":"https://people.math.aau.dk/~cornean/index.html/zornlemma.pdf","title":"Zorn's Lemma","authors":"Cornean (name from the file header and the address ~cornean, Aalborg University)","year":2010,"lang":"en","accessed":"2026-11-19","proof":"st:zorn-lemma/towers-bourbaki-witt","extent":"complete","loc":"p. 1-3, from 'We first prove a weaker version' to 'The proof of the theorem is over'","quote":"We first prove a weaker version, in which we assume that every chain has a least upper bound","via":"b509"},
      {"source":"wikipedia","url":"https://en.wikipedia.org/wiki/Zorn's_lemma#A_proof_of_Tychonoff's_theorem","title":"Zorn's lemma","lang":"en","accessed":"2026-11-25","extent":"outline","loc":"section A proof of Tychonoff's theorem","via":"index","note":"proof section, not checked"},
      {"source":"mathworld","url":"https://mathworld.wolfram.com/ZornsLemma.html","title":"Zorn's Lemma","lang":"en","accessed":"2026-11-25","extent":"statement","via":"index"},
    ],
    "t|top:baire-category-theorem": [
      {"source":"proofwiki","url":"https://proofwiki.org/wiki/Baire_Category_Theorem/Complete_Metric_Space","title":"Baire Category Theorem/Complete Metric Space","authors":"ProofWiki contributors","year":2026,"lang":"en","accessed":"2026-11-18","proof":"top:baire-category-theorem/nested-closed-balls","extent":"complete","loc":"section Proof","quote":"The strategy of this proof is to show that the intersection","via":"b509"},
      {"source":"sites-uwm-edu","url":"https://sites.uwm.edu/ancel/files/2016/10/752.S11.VIB-1k02wxc.pdf","title":"The Baire Property (Math 752, Spring 2011, Section VI.B)","authors":"Math 752 course notes, University of Wisconsin–Milwaukee (author not named in the file)","year":2011,"lang":"en","accessed":"2026-11-19","proof":"top:baire-category-theorem/cantor-s-intersection-theorem","extent":"complete","loc":"p. 187 (file p. 1), proof of Theorem VI.14","quote":"We will inductively construct a sequence","via":"b509"},
    ],
    "t|top:banach-fixed-point": [
      {"source":"proofwiki","url":"https://proofwiki.org/wiki/Banach_Fixed-Point_Theorem","title":"Banach Fixed-Point Theorem","authors":"ProofWiki contributors","year":2026,"lang":"en","accessed":"2026-11-18","proof":"top:banach-fixed-point/iteration-and-geometric-series","extent":"complete","loc":"section Proof (subsections Uniqueness and Existence)","quote":"will be found from an arbitrary member","via":"b509"},
      {"source":"arxiv","url":"https://arxiv.org/abs/1506.05062","title":"Some applications of Caristi's fixed point theorem in metric spaces","authors":"Farshid Khojasteh, Erdal Karapinar, Hassan Khandani","year":2015,"lang":"en","accessed":"2026-11-18","proof":"top:banach-fixed-point/special-case-of-caristi","extent":"complete","loc":"pp. 3–4, proof of Corollary 2.2","quote":"Thus, applying Theorem 1.1 conclude desired result","via":"b509"},
    ],
    "t|top:brouwer-fixed-point-theorem": [
      {"source":"pi-math-cornell-edu","url":"https://pi.math.cornell.edu/~hatcher/AT/AT.pdf","title":"Algebraic Topology","authors":"Allen Hatcher","year":2002,"lang":"en","accessed":"2026-11-19","proof":"top:brouwer-fixed-point-theorem/ray-from-f-x-through-x","extent":"complete","loc":"pp. 114–115 (file pp. 123–124), proof of Corollary 2.15, with the proof of Theorem 1.9, p. 32 (file p. 41)","quote":"The statement about fixed points follows as in Theorem 1.9","via":"b509","work":"Hatcher2002"},
      {"source":"math-utoronto-ca","url":"https://math.utoronto.ca/mgualt/courses/17-1300/docs/17-1300-notes-9.pdf","title":"Brouwer's fixed point theorem (course notes MAT 1300, notes 9, Section 3.3)","authors":"University of Toronto, course MAT 1300 (page of M. Gualtieri; author not named in the file)","year":2017,"lang":"en","accessed":"2026-11-22","proof":"top:brouwer-fixed-point-theorem/ray-from-f-x-through-x","extent":"complete","loc":"Section 3.3, Corollary 3.23, Lemma 3.24 and Theorem 3.25, p. 35 (file p. 1)","quote":"Such a map f must have a regular value by Sard's","via":"agent","note":"No smooth retraction by Sard's theorem and the classification of compact 1-manifolds; ray construction for smooth maps; Stone–Weierstrass approximation for continuous maps. The regular value theorem for manifolds with boundary is used from earlier sections of the notes as a named result. Year from the course address."},
      {"source":"maths-tcd-ie","url":"https://maths.tcd.ie/~stalker/34804/lecture_12.pdf","title":"MAU34804 Lecture 12, 2026-02-17: The Brouwer fixed point theorem","authors":"Trinity College Dublin, course MAU34804 (author not named in the file; hosted on the page of J. Stalker)","year":2026,"lang":"en","accessed":"2026-11-19","proof":"top:brouwer-fixed-point-theorem/sperner-s-lemma","extent":"complete","loc":"slides 'From special to general', 'Constructing a Sperner labelling' and 'Conclusion of proof' (file pp. 6–9)","quote":"we construct a Sperner labelling of K from f","via":"b509"},
      {"source":"arxiv","url":"https://arxiv.org/abs/1109.4604","title":"An easily verifiable proof of the Brouwer fixed point theorem","authors":"Yukio Takeuchi, Tomonari Suzuki","year":2011,"lang":"en","accessed":"2026-11-22","proof":"top:brouwer-fixed-point-theorem/sperner-s-lemma","extent":"complete","loc":"Lemma 2, Section 3 (Theorem 3 with Lemmas 4 to 8) and Section 4, proof of Theorem 1, pp. 1-4","quote":"Define n functions","via":"agent","note":"For all n, on the cube [0, 1]^n (homeomorphic to the disk); a Sperner-type labelling theorem proved by parity counting replaces Sperner's lemma, and the limit is taken by the Bolzano–Weierstrass theorem."},
      {"source":"pi-math-cornell-edu","url":"https://pi.math.cornell.edu/~hatcher/AT/AT.pdf","title":"Algebraic Topology","authors":"Allen Hatcher","year":2002,"lang":"en","accessed":"2026-11-19","proof":"top:brouwer-fixed-point-theorem/fundamental-group","extent":"complete","loc":"p. 32 (file p. 41), proof of Theorem 1.9","quote":"where the ray in R2 starting at","via":"b509","work":"Hatcher2002"},
      {"source":"wikipedia","url":"https://en.wikipedia.org/wiki/Brouwer_fixed-point_theorem#First_proofs","title":"Brouwer fixed-point theorem","lang":"en","accessed":"2026-11-22","extent":"outline","loc":"section First proofs","via":"index","note":"proof section, not checked"},
      {"source":"mathworld","url":"https://mathworld.wolfram.com/BrouwerFixedPointTheorem.html","title":"Brouwer Fixed Point Theorem","lang":"en","accessed":"2026-11-22","extent":"statement","via":"index"},
      {"source":"planetmath","url":"https://planetmath.org/BrouwerFixedPointTheorem","title":"Brouwer fixed point theorem","lang":"en","accessed":"2026-11-22","extent":"statement","via":"index"},
    ],
    "t|top:classification-of-surfaces": [
      {"source":"nlab","url":"https://ncatlab.org/nlab/files/Rodrigues-ClassificationOfSurfaces.pdf","title":"Classification of Surfaces (Bachelor thesis, ETH Zürich)","authors":"Ana da Silva Rodrigues","year":2023,"lang":"en","accessed":"2026-11-25","proof":"top:classification-of-surfaces/normal-form-of-the-gluing-word","extent":"complete","loc":"Chapter 4, Theorem 4.1: Section 4.1 (Part I, polygonal presentation brought to normal form in five steps) and Section 4.2 (Part II, Euler characteristic and orientability as invariants)","quote":"Let S be a given compact surface. Our goal is to show that S is the quotient","via":"agent","note":"Radó's triangulation theorem and the topological invariance of the Euler characteristic are cited as named results; the normal forms are distinguished by Euler characteristic and orientability instead of H_1."},
      {"source":"cis-upenn-edu","url":"https://cis.upenn.edu/~jean/surfclassif-root.pdf","title":"A Guide to the Classification Theorem for Compact Surfaces","authors":"Jean Gallier, Dianna Xu","year":2025,"lang":"en","accessed":"2026-11-23","proof":"top:classification-of-surfaces/normal-form-of-the-gluing-word","extent":"complete","loc":"p. 97 (file p. 107)","via":"b509","work":"GallierXu2025"},
    ],
    "t|top:heine-borel": [
      {"source":"proofwiki","url":"https://proofwiki.org/wiki/Heine-Borel_Theorem/Euclidean_Space","title":"Heine-Borel Theorem/Euclidean Space; Heine-Borel Theorem/Euclidean Space/Necessary Condition","authors":"ProofWiki contributors","year":2026,"lang":"en","accessed":"2026-11-18","proof":"top:heine-borel/closed-subsets-of-a-cube","extent":"complete","loc":"page Euclidean Space, section Proof (subsections Necessary Condition and Sufficient Condition); subpage Necessary Condition, section Proof 1","quote":"By the Heine-Borel Theorem: Real Line and by Topological Product of Compact Spaces, it follows that","via":"b509"},
    ],
    "t|top:jordan-curve-theorem": [
      {"source":"pi-math-cornell-edu","url":"https://pi.math.cornell.edu/~hatcher/AT/AT.pdf","title":"Algebraic Topology","authors":"Allen Hatcher","year":2002,"lang":"en","accessed":"2026-11-19","proof":"top:jordan-curve-theorem/the-case-n-2-of-jordan-brouwer","extent":"complete","loc":"pp. 169–170 (file pp. 178–179), proof of Proposition 2B.1","quote":"We prove (a) by induction on k","via":"b509","work":"Hatcher2002"},
      {"source":"luisto-fi","url":"https://luisto.fi/media/documents/JordanCurveTheorem.pdf","title":"Proof of the Jordan curve theorem","authors":"Rami Luisto","year":2011,"lang":"en","accessed":"2026-11-19","proof":"top:jordan-curve-theorem/brouwer-s-fixed-point-theorem","extent":"complete","loc":"Section 2.2, pp. 19–26","quote":"We begin the proof by fixing some points on our curve","via":"b509","work":"Luisto2011"},
    ],
    "t|top:poincare-conjecture": [
      {"source":"math-stonybrook-edu","url":"https://math.stonybrook.edu/~anderson/noticesfinal.pdf","title":"Geometrization of 3-Manifolds via the Ricci Flow","authors":"Michael T. Anderson","year":2004,"lang":"en","accessed":"2026-11-19","proof":"top:poincare-conjecture/corollary-of-geometrization","extent":"complete","loc":"p. 186 (file p. 3), paragraph 'let us see how it implies the Poincaré Conjecture'","quote":"If M is a simply connected 3-manifold, then the sphere decomposition","via":"b509"},
      {"source":"arxiv","url":"https://arxiv.org/abs/math/0607607","title":"Ricci Flow and the Poincaré Conjecture","authors":"John W. Morgan, Gang Tian","year":2007,"lang":"en","accessed":"2026-11-19","proof":"top:poincare-conjecture/finite-extinction-time","extent":"complete","loc":"Introduction, p. 8 (file p. 11): deduction of Theorem 0.1 from Theorems 0.3 and 0.4; Chapter 18, pp. 399–470 (file pp. 402–473): proof of Theorem 0.4","quote":"We immediately deduce Theorem 0.1 from Theorems 0.3 and 0.4 as follows","via":"b509"},
    ],
    "t|top:poincare-duality": [
      {"source":"pi-math-cornell-edu","url":"https://pi.math.cornell.edu/~hatcher/AT/AT.pdf","title":"Algebraic Topology","authors":"Allen Hatcher","year":2002,"lang":"en","accessed":"2026-11-19","proof":"top:poincare-duality/cap-product-with-m-and-mayer","extent":"complete","loc":"pp. 245–248 (file pp. 254–257): Theorem 3.35, Lemma 3.36 and 'Proof of Poincaré Duality'","quote":"There are two inductive steps, finite and infinite","via":"b509","work":"Hatcher2002"},
      {"source":"arxiv","url":"https://arxiv.org/abs/0807.4165","title":"Combinatorial cell complexes and Poincaré duality","authors":"Tathagata Basak","year":2008,"lang":"en","accessed":"2026-11-18","proof":"top:poincare-duality/dual-cell-decomposition","extent":"complete","loc":"pp. 21–22, proof of Lemma 9.1 and proof of Theorem 9.2","quote":"By proposition 8.5 the homology of S and S are invariant under barycentric subdivision","via":"b509"},
    ],
    "t|top:stokes-theorem": [
      {"source":"pi-math-cornell-edu","url":"https://pi.math.cornell.edu/~sjamaar/manifolds/manifold.pdf","title":"Manifolds and Differential Forms","authors":"Reyer Sjamaar","year":2017,"lang":"en","accessed":"2026-11-19","proof":"top:stokes-theorem/partition-of-unity","extent":"complete","loc":"pp. 119–120 (file pp. 125–126), proof of Theorem 9.9, Steps 1 and 2","quote":"is a compact subset of Hn and so is enclosed in a box of the shape","via":"b509"},
    ],
    "t|top:thurston-geometrization": [
      {"source":"arxiv","url":"https://arxiv.org/abs/math/0605667","title":"Notes on Perelman's papers","authors":"Bruce Kleiner, John Lott","year":2008,"lang":"en","accessed":"2026-11-19","proof":"top:thurston-geometrization/ricci-flow-with-surgery","extent":"complete","loc":"Sections 57–92, pp. 103–192 (treatment of Perelman's second paper); the conclusion is Section 92, p. 188","quote":"Section II.1 continues the analysis of three-dimensional","via":"b509"},
    ],
    "t|top:tychonoff-theorem": [
      {"source":"people-clas-ufl-edu","url":"https://people.clas.ufl.edu/kees/files/AlexanderTychonoff.pdf","title":"The Alexander Subbase Theorem and the Tychonoff Theorem","authors":"James Keesling","lang":"en","accessed":"2026-11-18","proof":"top:tychonoff-theorem/alexander-s-subbase-lemma","extent":"complete","loc":"pp. 1–2, proof of the Tychonoff Theorem","quote":"Let U be a covering of X by elements of B","via":"b509"},
      {"source":"proofwiki","url":"https://proofwiki.org/wiki/Tychonoff%27s_Theorem","title":"Tychonoff's Theorem","authors":"ProofWiki contributors","year":2026,"lang":"en","accessed":"2026-11-18","proof":"top:tychonoff-theorem/ultrafilters-cartan-bourbaki","extent":"complete","loc":"section Proof 1","quote":"it is enough to show that every ultrafilter on","via":"b509"},
    ],
    "y|cc:np-completeness": [
      {"source":"wikipedia","url":"https://en.wikipedia.org/wiki/NP-completeness","title":"NP-completeness","lang":"en","accessed":"2026-11-25","extent":"statement","via":"index"},
    ],
    "y|ct:model-category-theory": [
      {"source":"wikipedia","url":"https://en.wikipedia.org/wiki/Model_category","title":"Model category","lang":"en","accessed":"2026-11-25","extent":"statement","via":"index"},
    ],
    "y|ct:tannakian-formalism": [
      {"source":"wikipedia","url":"https://en.wikipedia.org/wiki/Tannakian_formalism","title":"Tannakian formalism","lang":"en","accessed":"2026-11-25","extent":"statement","via":"index"},
    ],
    "y|ct:topos-theory": [
      {"source":"wikipedia","url":"https://en.wikipedia.org/wiki/Topos","title":"Topos","lang":"en","accessed":"2026-11-25","extent":"statement","via":"index"},
    ],
    "y|dio:binary-quadratic-form-theory": [
      {"source":"wikipedia","url":"https://en.wikipedia.org/wiki/Binary_quadratic_form","title":"Binary quadratic form","lang":"en","accessed":"2026-11-25","extent":"statement","via":"index"},
    ],
    "y|gt:classification-program": [
      {"source":"wikipedia","url":"https://en.wikipedia.org/wiki/Classification_of_finite_simple_groups","title":"Classification of finite simple groups","lang":"en","accessed":"2026-11-25","extent":"statement","via":"index"},
    ],
    "y|gt:sylow-theory": [
      {"source":"wikipedia","url":"https://en.wikipedia.org/wiki/Sylow_theorems","title":"Sylow theorems","lang":"en","accessed":"2026-11-25","extent":"statement","via":"index"},
      {"source":"proofwiki","url":"https://proofwiki.org/wiki/Sylow_Theorems","title":"Sylow Theorems","lang":"en","accessed":"2026-11-25","extent":"statement","via":"index"},
    ],
    "y|mt:o-minimality": [
      {"source":"wikipedia","url":"https://en.wikipedia.org/wiki/O-minimal_theory","title":"O-minimal theory","lang":"en","accessed":"2026-11-25","extent":"statement","via":"index"},
    ],
    "y|mt:stability-theory": [
      {"source":"wikipedia","url":"https://en.wikipedia.org/wiki/Stable_theory","title":"Stable theory","lang":"en","accessed":"2026-11-25","extent":"statement","via":"index"},
    ],
    "y|mt:theory-dcf0": [
      {"source":"wikipedia","url":"https://en.wikipedia.org/wiki/Differentially_closed_field","title":"Differentially closed field","lang":"en","accessed":"2026-11-25","extent":"statement","via":"index"},
    ],
    "y|st:zf-ad": [
      {"source":"wikipedia","url":"https://en.wikipedia.org/wiki/Axiom_of_determinacy","title":"Axiom of determinacy","lang":"en","accessed":"2026-11-25","extent":"statement","via":"index"},
    ],
    "y|st:zfc-ma": [
      {"source":"wikipedia","url":"https://en.wikipedia.org/wiki/Martin's_axiom","title":"Martin's axiom","lang":"en","accessed":"2026-11-25","extent":"statement","via":"index"},
    ],
    "y|top:sheaf-theory": [
      {"source":"wikipedia","url":"https://en.wikipedia.org/wiki/Sheaf_(mathematics)","title":"Sheaf (mathematics)","lang":"en","accessed":"2026-11-25","extent":"statement","via":"index"},
    ],
  },
};
