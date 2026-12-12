/*
  Home page catalog: tab switching + live search.
  All cards are rendered by Jekyll (good for SEO). Without JS every section is shown stacked.
*/
(function () {
  "use strict";
  var tabs = Array.prototype.slice.call(document.querySelectorAll(".tabs .tab"));
  var sections = Array.prototype.slice.call(document.querySelectorAll(".catalog-section"));
  var search = document.getElementById("search");
  var count = document.getElementById("result-count");
  if (!tabs.length || !sections.length) return;

  document.documentElement.classList.add("js-tabs");
  var active = sections[0].id;
  var term = "";

  function select(id, updateHash) {
    if (!sections.some(function (s) { return s.id === id; })) id = sections[0].id;
    active = id;
    tabs.forEach(function (t) {
      var on = t.getAttribute("href") === "#" + id;
      t.setAttribute("aria-selected", String(on));
      t.tabIndex = on ? 0 : -1;
    });
    sections.forEach(function (s) { s.hidden = s.id !== id; });
    if (updateHash && history.replaceState) history.replaceState(null, "", "#" + id);
    apply();
  }

  function apply() {
    var section = document.getElementById(active);
    var cards = Array.prototype.slice.call(section.querySelectorAll(".resource-card"));
    var shown = 0;
    cards.forEach(function (c) {
      var match = !term || (c.getAttribute("data-search") || "").indexOf(term) !== -1;
      c.hidden = !match;
      if (match) shown++;
    });
    var empty = section.querySelector(".empty-state");
    if (empty) empty.hidden = shown !== 0;
    if (count) count.textContent = shown + (shown === 1 ? " resource" : " resources");
  }

  tabs.forEach(function (t, i) {
    t.addEventListener("click", function (e) {
      e.preventDefault();
      if (search) { search.value = ""; term = ""; }
      select(t.getAttribute("href").slice(1), true);
    });
    t.addEventListener("keydown", function (e) {
      if (e.key !== "ArrowRight" && e.key !== "ArrowLeft") return;
      e.preventDefault();
      var n = tabs[(i + (e.key === "ArrowRight" ? 1 : -1) + tabs.length) % tabs.length];
      n.click();
      n.focus();
    });
  });

  if (search) search.addEventListener("input", function () { term = search.value.trim().toLowerCase(); apply(); });
  window.addEventListener("hashchange", function () { select(location.hash.slice(1), false); });
  select(location.hash.slice(1) || active, false);
})();
