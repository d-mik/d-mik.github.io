/* Portrait scan runs while the portrait is in view; the menu marks the section
   that crosses the middle of the viewport. */
(function () {
  if (!("IntersectionObserver" in window)) {
    var p = document.querySelector(".portrait");
    if (p) p.classList.add("is-scanned");
    return;
  }

  var portrait = document.querySelector(".portrait");
  if (portrait) {
    new IntersectionObserver(function (entries) {
      entries.forEach(function (e) { portrait.classList.toggle("is-scanned", e.isIntersecting); });
    }, { threshold: 0.4 }).observe(portrait);
  }

  var links = {};
  document.querySelectorAll('.site-nav a[href^="#"]').forEach(function (a) {
    links[a.getAttribute("href").slice(1)] = a;
  });
  function mark(id) {
    Object.keys(links).forEach(function (k) {
      if (k === id) links[k].setAttribute("aria-current", "true");
      else links[k].removeAttribute("aria-current");
    });
  }
  var spy = new IntersectionObserver(function (entries) {
    entries.forEach(function (e) { if (e.isIntersecting) mark(e.target.id); });
  }, { rootMargin: "-45% 0px -45% 0px", threshold: 0 });
  Object.keys(links).forEach(function (id) {
    var s = document.getElementById(id);
    if (s) spy.observe(s);
  });
  var hero = document.querySelector(".hero");
  if (hero) new IntersectionObserver(function (entries) {
    entries.forEach(function (e) { if (e.isIntersecting) mark(null); });
  }, { rootMargin: "-45% 0px -45% 0px", threshold: 0 }).observe(hero);
})();
