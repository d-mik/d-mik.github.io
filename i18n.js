/* Same data-i18n attributes and localStorage lang key as the previous site. */
(() => {
  let dict = {en:{},de:{}};
  var supported = ["en", "de"];

  /* Lookup for other scripts in the current language */
  window.siteText = function (key) {
    var t = dict[document.documentElement.lang] || dict.en;
    return t[key] !== undefined ? t[key] : key;
  };
  window.siteLang = function () { return supported.indexOf(document.documentElement.lang) !== -1 ? document.documentElement.lang : "en"; };

  /* The last two words of a line of running text never split across lines (no single-word last line) */
  function widow(s) { return s.replace(/\s+(\S+)\s*$/, "\u00a0$1"); }
  window.siteWidow = widow;

  function read() { try { return localStorage.getItem("lang"); } catch (e) { return null; } }
  function write(lang) { try { localStorage.setItem("lang", lang); } catch (e) { /* private mode: ignore */ } }

  /* Headline in its own lines. --w is the widest line in em (about 0.44em per letter plus the
     step each line is pushed in), so the CSS can size the type to the column. */
  function setLines(el, text) {
    var lines = text.split("|"), w = 0;
    el.textContent = "";
    lines.forEach(function (line, i) {
      var span = document.createElement("span");
      span.style.setProperty("--i", i);
      var dot = /\.$/.test(line);
      span.appendChild(document.createTextNode(dot ? line.slice(0, -1) : line));
      if (dot) { var d = document.createElement("i"); d.textContent = "."; span.appendChild(d); }
      el.appendChild(span); el.appendChild(document.createTextNode(" "));
      w = Math.max(w, line.length * 0.44 + i * 0.5);
    });
    el.style.setProperty("--w", w.toFixed(2));
  }

  function apply(lang) {
    var t = {...dict.en, ...dict[lang]};
    document.documentElement.lang = lang;
    var title = t[document.body.dataset.titleKey || "title"];
    if (title) document.title = title;
    document.querySelectorAll("[data-i18n]").forEach(function (el) {
      var key = el.getAttribute("data-i18n");
      if (t[key] === undefined) return;
      if (el.hasAttribute("data-i18n-lines")) setLines(el, t[key]);
      else el.textContent = t[key];
    });
    [["data-i18n-content", "content"], ["data-i18n-alt", "alt"], ["data-i18n-aria", "aria-label"], ["data-i18n-placeholder", "placeholder"]].forEach(function (pair) {
      document.querySelectorAll("[" + pair[0] + "]").forEach(function (el) {
        var key = el.getAttribute(pair[0]);
        if (t[key] !== undefined) el.setAttribute(pair[1], t[key]);
      });
    });
    document.querySelectorAll("[data-lang]").forEach(function (btn) {
      btn.setAttribute("aria-pressed", btn.getAttribute("data-lang") === lang ? "true" : "false");
    });
    document.dispatchEvent(new CustomEvent("langchange", { detail: { lang: lang } }));
  }

  async function init() {
    try { const response = await fetch("strings.json"); if (!response.ok) throw Error(response.status); dict = await response.json(); } catch { /* The HTML still contains English copy. */ }
    var saved = read();
    apply(supported.indexOf(saved) !== -1 ? saved : "en");
    document.querySelectorAll("[data-lang]").forEach(function (btn) {
      btn.addEventListener("click", function () { var next = btn.getAttribute("data-lang"); write(next); apply(next); });
    });
  }

  if (document.readyState === "loading") document.addEventListener("DOMContentLoaded", init);
  else init();
})();
