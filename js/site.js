/* Page behaviour: anchor navigation (smooth, no #hash in the address), the mobile menu, the current
   section in the menu, scroll reveals and the portrait scan. Everything degrades to a plain page:
   without script all content is visible and the links still jump to their sections. */
(function () {
  var root = document.documentElement;
  var reduce = window.matchMedia("(prefers-reduced-motion: reduce)").matches;
  if ("scrollRestoration" in history) history.scrollRestoration = "manual";

  function clearHash() { if (location.hash) history.replaceState(null, "", location.pathname + location.search); }
  clearHash();
  window.addEventListener("load", function () { clearHash(); window.scrollTo(0, 0); });

  /* ---------- anchors ---------- */
  document.addEventListener("click", function (e) {
    var a = e.target.closest('a[href^="#"]');
    if (!a) return;
    var id = a.getAttribute("href").slice(1);
    var target = id ? document.getElementById(id) : document.getElementById("top");
    if (!target) return;
    e.preventDefault();
    closeMenu();
    target.scrollIntoView({ behavior: reduce ? "auto" : "smooth", block: "start" });
    if (!target.hasAttribute("tabindex")) target.setAttribute("tabindex", "-1");
    target.focus({ preventScroll: true });
  });

  /* ---------- mobile menu ---------- */
  var btn = document.getElementById("menu-btn");
  function closeMenu() { if (!btn) return; root.classList.remove("menu-open"); btn.setAttribute("aria-expanded", "false"); }
  if (btn) {
    btn.addEventListener("click", function () {
      var open = !root.classList.contains("menu-open");
      root.classList.toggle("menu-open", open); btn.setAttribute("aria-expanded", open ? "true" : "false");
    });
    document.addEventListener("keydown", function (e) { if (e.key === "Escape" && root.classList.contains("menu-open")) { closeMenu(); btn.focus(); } });
    window.matchMedia("(min-width: 861px)").addEventListener("change", closeMenu);
  }

  if (!("IntersectionObserver" in window)) { var p0 = document.querySelector(".portrait"); if (p0) p0.classList.add("is-scanned"); return; }

  /* ---------- current section in the menu ---------- */
  var links = {};
  document.querySelectorAll('.site-nav a[href^="#"]').forEach(function (a) { links[a.getAttribute("href").slice(1)] = a; });
  function mark(id) {
    Object.keys(links).forEach(function (k) {
      if (k === id) links[k].setAttribute("aria-current", "true"); else links[k].removeAttribute("aria-current");
    });
  }
  var spy = new IntersectionObserver(function (entries) {
    entries.forEach(function (e) { if (e.isIntersecting) mark(e.target.id === "top" ? null : e.target.id); });
  }, { rootMargin: "-45% 0px -50% 0px", threshold: 0 });
  Object.keys(links).concat(["top"]).forEach(function (id) { var s = document.getElementById(id); if (s) spy.observe(s); });

  /* ---------- portrait scan runs while the portrait is in view ---------- */
  var portrait = document.querySelector(".portrait");
  if (portrait) new IntersectionObserver(function (entries) {
    entries.forEach(function (e) { portrait.classList.toggle("is-scanned", e.isIntersecting); });
  }, { threshold: 0.4 }).observe(portrait);

  /* ---------- reveals: things come in once as they enter the screen ---------- */
  if (reduce) return;
  var SELECTOR = ".sec-head, .sec-lead, .index-row, .case, .tool-group, .about-lead, .facts li, .contact-title, .contact-list li, .cat-tabs";
  var io = new IntersectionObserver(function (entries) {
    entries.forEach(function (e) { if (e.isIntersecting) { e.target.classList.add("is-in"); io.unobserve(e.target); } });
  }, { rootMargin: "0px 0px -4% 0px", threshold: 0 });
  function watch(instant) {
    document.querySelectorAll(SELECTOR).forEach(function (n) {
      if (n.classList.contains("reveal")) return;
      n.classList.add("reveal");
      if (instant) n.classList.add("is-in"); else io.observe(n);
    });
  }
  watch(false);
  /* at the very end of the page the last elements cannot rise into the observed zone: show what is left */
  window.addEventListener("scroll", function () {
    if (window.innerHeight + window.scrollY < document.documentElement.scrollHeight - 4) return;
    document.querySelectorAll(".reveal:not(.is-in)").forEach(function (n) { n.classList.add("is-in"); io.unobserve(n); });
  }, { passive: true });
  /* nodes that the data renderer or the folders script add later join in; a language switch only
     redraws text, so those nodes appear at once instead of animating again */
  document.addEventListener("contentrendered", function () { watch(false); });
  var firstLang = true;   /* the first langchange is the page applying its saved language, not a switch */
  document.addEventListener("langchange", function () { if (firstLang) { firstLang = false; return; } watch(true); });
})();
