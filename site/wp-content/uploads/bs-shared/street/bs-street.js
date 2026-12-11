/* Street Level — small behaviours for Block Share and Community's pages. v1.1
   <script src="/wp-content/uploads/bs-shared/street/bs-street.js?v=1.0" defer></script> */
(function () {
  "use strict";
  function ready(fn) { document.readyState !== "loading" ? fn() : document.addEventListener("DOMContentLoaded", fn); }

  // Show empty image slots with their ID and spec when the address has ?slots
  if (/[?&]slots\b/.test(location.search) || document.documentElement.hasAttribute("data-show-slots")) {
    document.documentElement.classList.add("bs-show-slots");
  }

  ready(function () {
    // Image slots: mark a frame empty when its file hasn't been supplied yet
    document.querySelectorAll(".bs-media img").forEach(function (img) {
      var fig = img.closest(".bs-media");
      function missing() { fig.classList.add("is-missing"); }
      if (!img.getAttribute("src")) return missing();
      if (img.complete && img.naturalWidth === 0) missing();
      img.addEventListener("error", missing);
      img.addEventListener("load", function () { fig.classList.remove("is-missing"); });
    });

    // Mobile menu toggle
    document.querySelectorAll(".bs-nav-toggle").forEach(function (btn) {
      var nav = document.getElementById(btn.getAttribute("aria-controls"));
      if (!nav) return;
      btn.addEventListener("click", function () {
        var open = nav.classList.toggle("is-open");
        btn.setAttribute("aria-expanded", open ? "true" : "false");
      });
    });

    // Dropdowns: click to open, Escape or outside click to close
    var dds = document.querySelectorAll(".bs-dd");
    function closeAll(except) {
      dds.forEach(function (dd) {
        if (dd === except) return;
        dd.classList.remove("is-open");
        var b = dd.querySelector(".bs-dd__btn");
        if (b) b.setAttribute("aria-expanded", "false");
      });
    }
    dds.forEach(function (dd) {
      var btn = dd.querySelector(".bs-dd__btn");
      if (!btn) return;
      btn.addEventListener("click", function (e) {
        e.stopPropagation();
        var open = !dd.classList.contains("is-open");
        closeAll(dd);
        dd.classList.toggle("is-open", open);
        btn.setAttribute("aria-expanded", open ? "true" : "false");
      });
    });
    document.addEventListener("click", function () { closeAll(); });
    document.addEventListener("keydown", function (e) { if (e.key === "Escape") closeAll(); });

    // Filter chips. Single-choice groups use data-single.
    document.querySelectorAll(".bs-chips").forEach(function (group) {
      var single = group.hasAttribute("data-single");
      group.querySelectorAll(".bs-chip").forEach(function (chip) {
        chip.addEventListener("click", function () {
          var on = chip.getAttribute("aria-pressed") !== "true";
          if (single) group.querySelectorAll(".bs-chip").forEach(function (c) { c.setAttribute("aria-pressed", "false"); });
          chip.setAttribute("aria-pressed", on || single ? "true" : "false");
          group.dispatchEvent(new CustomEvent("bs:filter", { bubbles: true }));
        });
      });
    });

    // Pool grid filtering: cards carry data-cat; chips carry data-filter ("all" shows everything)
    document.querySelectorAll("[data-pool-grid]").forEach(function (grid) {
      var chips = document.querySelector(grid.getAttribute("data-pool-grid"));
      var count = document.querySelector(grid.getAttribute("data-pool-count"));
      if (!chips) return;
      function apply() {
        var on = Array.prototype.map.call(chips.querySelectorAll('.bs-chip[aria-pressed="true"]'), function (c) { return c.dataset.filter; });
        var all = !on.length || on.indexOf("all") > -1, shown = 0;
        grid.querySelectorAll("[data-cat]").forEach(function (card) {
          var show = all || on.indexOf(card.dataset.cat) > -1;
          card.hidden = !show; if (show) shown++;
        });
        if (count) count.textContent = shown + (shown === 1 ? " item" : " items");
      }
      chips.addEventListener("bs:filter", apply); apply();
    });
  });
})();
