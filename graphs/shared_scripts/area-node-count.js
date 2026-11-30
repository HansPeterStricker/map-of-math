// The count of the nodes shown (todo B372; user, 15 November 2026: "als schwebendes Feld … Besser unten links, da kann das Feld
// einen festen Ort haben. Da sollte stehen ‚n of m concepts and n of m statements are visible' (m bedeutet die Zahl, die bei max.
// Auflösung sichtbar wäre, also nach Filterung oder Anwendung des Explore-Kriteriums …). Das Feld sollte man per x schließen
// können, und es sollte nicht nerven. Evt. erst wieder in den Display-Optionen anzeigen lassen"; 16 November 2026: "count of
// nodes shown funktioniert nicht robust. Box wird trotz checkmark nicht angezeigt. EIN FÜR ALLE MAL LÖSEN!").
//   One rule: while the check box "Count of nodes shown" (panel "Display", c-nodecount; kept in the browser, localStorage
//   "areas-node-count") is on, the box is shown, on the map and in focus; only the box of the steps of a proof tree (same place)
//   hides it. Its numbers come from the provider of area-map-nodes.js (provide(fn): fn() -> { counts: { concepts: [n, m], … },
//   all }), asked after every drawing of the nodes (refresh) and twice a second, so that no path of drawing can leave it stale.
//   Without a group of entities switched on it says so. "Show all" is the button "Show all nodes" of the toolbar; × closes the
//   box until the check box shows it again. The box shows only while a set of nodes is shown, not while a single node is
//   selected (provider: single; todo B499, user, 17 November 2026: "Infobox Shown: nicht anzeigen, wenn ein einzelner Knoten
//   ausgewählt ist, sondern nur für ‚Listen'"; "Auch wenn ich einfach alle statements anzeige z.B."); area-select.js asks
//   again after every change of the selection. The layouts Matrix and Circle draw no node; there the box hides (provider:
//   none; todo B467*).
(function () {
  "use strict";
  const KEY = "areas-node-count";
  const NAMES = [["concepts", "concept", "concepts"], ["statements", "statement", "statements"], ["conjectures", "conjecture", "conjectures"]];
  let on = (() => { try { return localStorage.getItem(KEY) !== "0"; } catch (e) { return true; } })();
  let box = null, provider = null, lastHtml = "";
  const num = (n) => n.toLocaleString("en-US");
  function ensure() {
    if (box && box.isConnected) return box;
    const host = document.querySelector(".graph");
    if (!host) return null;
    box = document.createElement("div");
    box.className = "knoten-zahl schwebe-karte";
    box.hidden = true;
    host.appendChild(box);
    lastHtml = "";
    ["pointerdown", "wheel", "dblclick"].forEach((t) => box.addEventListener(t, (ev) => ev.stopPropagation()));
    box.addEventListener("click", (ev) => {
      ev.stopPropagation();
      if (ev.target.closest(".kz-zu")) { setOn(false); return; }
      if (ev.target.closest(".kz-alle")) { const b = document.querySelector("button[data-allnodes]"); if (b) b.click(); refresh(); }
    });
    return box;
  }
  function refresh() {
    const b = ensure();
    if (!b) return;
    if (!on || !provider) { b.hidden = true; return; }
    let r = null;
    try { r = provider(); } catch (e) { r = null; }
    if (r && (r.single || r.none)) { b.hidden = true; return; }
    const C = (r && r.counts) || {};
    const parts = NAMES.filter(([k]) => C[k]).map(([k, one, many]) => { const [n, m] = C[k]; return `${num(n)} of ${num(m)} ${m === 1 ? one : many}`; });
    const text = parts.length ? `Shown: ${parts.join(", ")}` : "No concepts, statements or conjectures switched on";
    const html = `<span class="kz-text">${text}</span>` + (parts.length ? `<button class="kz-alle${r && r.all ? " an" : ""}">Show all</button>` : "") +
      `<button class="kz-zu zu-knopf">×</button>`;
    if (html !== lastHtml) { b.innerHTML = html; lastHtml = html; }
    b.hidden = false;
  }
  function setOn(v) {
    on = !!v;
    try { localStorage.setItem(KEY, on ? "1" : "0"); } catch (e) { /* storage blocked */ }
    const cb = document.getElementById("c-nodecount");
    if (cb) cb.checked = on;
    refresh();
  }
  document.addEventListener("change", (ev) => { if (ev.target && ev.target.id === "c-nodecount") setOn(ev.target.checked); });
  setInterval(refresh, 500);
  window.AREA_NODE_COUNT = { provide: (fn) => { provider = fn; refresh(); }, refresh, isOn: () => on, setOn };
})();
