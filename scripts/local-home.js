// Link "⌂ Overview" to the local overview page (index.html in the main folder) on every page of the project
// (user, 4 November 2026). It appears only when the page is opened over file://, so the published pages in the public
// repository "math" never show it. The path to the main folder is taken from the address of this script itself, so a
// page only needs one line, with the relative path to this file:
//   <script src="../../scripts/local-home.js"></script>
// Optional attribute on the script tag: data-position="top-right" (default), "top-left", "bottom-right" or
// "bottom-left", for pages whose own controls sit in the default corner.
// Versions (user, 6 November 2026): a page loaded from ../math-landscape-versions/<name>/ (an archived state, see
// scripts/snapshot.js) additionally shows a coloured label "Version: <name>" and a link "versions" to
// math-landscape-versions/index.html, and its tab title gets the prefix "[<name>] ". The current state shows only a
// small link "versions" to the same overview.
// Pages with their own link to an overview in a toolbar (graphs/areas.html) give an element with the id
// "local-home-slot" (user, 6 November 2026: the fixed box lay over that link): the label and "versions" then stand in
// that element, in the flow of the toolbar, and "⌂ Overview" is left out.
(function () {
  if (location.protocol !== "file:") return;
  var me = document.currentScript;
  if (!me || !me.src) return;
  var target = new URL("../index.html", me.src).href;
  var corner = (me.getAttribute("data-position") || "top-right").split("-");
  // archived state: .../math-landscape-versions/<folder>/scripts/local-home.js
  var m = /\/math-landscape-versions\/([^\/]+)\/scripts\/local-home\.js$/.exec(me.src.split(/[?#]/)[0]);
  var version = m ? decodeURIComponent(m[1]).replace(/^stand-/, "") : null;
  var versions = new URL(m ? "../../index.html" : "../../math-landscape-versions/index.html", me.src).href;
  function prefixTitle() {
    var p = "[" + version + "] ";
    if (document.title.indexOf(p) !== 0) document.title = p + document.title;
  }
  function style(el, extra) {
    var s = el.style;
    s.font = "13px/1.2 Georgia, serif"; s.color = "#3b3328"; s.background = "rgba(251, 247, 238, .93)";
    s.border = "1px solid #b9ad9a"; s.borderRadius = "6px"; s.padding = "3px 8px"; s.textDecoration = "none";
    s.boxShadow = "0 1px 3px rgba(0, 0, 0, .15)"; s.whiteSpace = "nowrap";
    for (var k in extra) s[k] = extra[k];
  }
  function add() {
    if (document.getElementById("local-home-link")) return;
    var box = document.createElement("div");
    box.id = "local-home-box";
    var b = box.style;
    b.position = "fixed"; b[corner[0]] = "8px"; b[corner[1]] = "8px"; b.zIndex = "2147483000";
    b.display = "flex"; b.gap = "6px"; b.alignItems = "center";
    if (version) {
      var tag = document.createElement("span");
      tag.id = "local-version-label";
      tag.title = "This page belongs to the archived state " + version + " (folder math-landscape-versions)";
      tag.textContent = "Version: " + version;
      style(tag, { background: "#c0392b", color: "#fff", border: "1px solid #8e2a1f", fontWeight: "bold" });
      box.appendChild(tag);
    }
    var v = document.createElement("a");
    v.id = "local-versions-link";
    v.href = versions;
    v.title = "Overview of the archived states (compare with the current state)";
    v.textContent = "versions";
    style(v, version ? {} : { fontSize: "11px", padding: "2px 6px", opacity: ".8" });
    var a = document.createElement("a");
    a.id = "local-home-link";
    a.href = target;
    a.title = "Local overview of all pages of the project";
    a.textContent = "⌂ Overview";
    style(a, {});
    var slot = document.getElementById("local-home-slot");
    box.appendChild(v);
    if (slot) { b.position = "static"; slot.appendChild(box); }
    else { box.appendChild(a); document.body.appendChild(box); }
    if (version) {
      prefixTitle();
      // pages that set their title later (scripts, language switch) keep the prefix
      var t = document.querySelector("head > title");
      if (t && window.MutationObserver) new MutationObserver(prefixTitle).observe(t, { childList: true, characterData: true, subtree: true });
      window.addEventListener("load", prefixTitle);
    }
  }
  if (document.body) add(); else document.addEventListener("DOMContentLoaded", add);
})();
