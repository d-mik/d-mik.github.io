/* In-page navigation: links scroll to their section without writing #hash
   into the address, and a reload always starts at the top of the page. */
(function () {
  if ("scrollRestoration" in history) history.scrollRestoration = "manual";

  function clearHash() {
    if (location.hash) history.replaceState(null, "", location.pathname + location.search);
  }
  clearHash();
  window.addEventListener("load", function () { clearHash(); window.scrollTo(0, 0); });

  var reduce = window.matchMedia("(prefers-reduced-motion: reduce)").matches;

  document.addEventListener("click", function (e) {
    var a = e.target.closest('a[href^="#"]');
    if (!a) return;
    var id = a.getAttribute("href").slice(1);
    var target = id ? document.getElementById(id) : null;
    if (!target) return;
    e.preventDefault();
    target.scrollIntoView({ behavior: reduce ? "auto" : "smooth", block: "start" });
    if (!target.hasAttribute("tabindex")) target.setAttribute("tabindex", "-1");
    target.focus({ preventScroll: true });
  });
})();
