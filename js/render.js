/* Renders the lists that live in data/*.json (expertise, tools, case studies) and draws them again
   whenever the language changes. The markup holds only the empty containers; every text comes from
   the data files ({ en, de } pairs) or from the interface dictionary in js/i18n.js. */
(function () {
  var lang = function () { return window.siteLang ? window.siteLang() : "en"; };
  var t = function (k) { return window.siteText ? window.siteText(k) : k; };
  var pick = function (v) { return v && typeof v === "object" ? (v[lang()] || v.en || "") : (v || ""); };
  var pad = function (n) { return (n < 10 ? "0" : "") + n; };

  var widow = function (s) { return window.siteWidow ? window.siteWidow(s) : s; };
  function el(tag, cls, text) {
    var n = document.createElement(tag);
    if (cls) n.className = cls;
    if (text !== undefined) n.textContent = /^(p|li|dd)$/.test(tag) ? widow(text) : text;
    return n;
  }
  function load(path) {
    return fetch(path, { cache: "no-cache" }).then(function (r) { return r.ok ? r.json() : null; }).catch(function () { return null; });
  }

  var data = { expertise: null, tools: null, cases: null };

  /* ---------- expertise: an index list, one row per field ---------- */
  function renderExpertise() {
    var host = document.getElementById("expertise-list");
    if (!host || !data.expertise) return;
    host.textContent = "";
    data.expertise.items.forEach(function (it, i) {
      var li = el("li", "index-row");
      li.appendChild(el("span", "index-no", pad(i + 1)));
      li.appendChild(el("h3", "index-name", pick(it.name)));
      li.appendChild(el("p", "index-note", pick(it.note)));
      host.appendChild(li);
    });
    var c = document.getElementById("exp-count");
    if (c) c.textContent = data.expertise.items.length;
  }

  /* ---------- tools: compact typographic groups ---------- */
  function renderTools() {
    var host = document.getElementById("tool-groups");
    if (!host || !data.tools) return;
    host.textContent = "";
    data.tools.groups.forEach(function (g) {
      var box = el("div", "tool-group");
      box.appendChild(el("h4", "tool-label", pick(g.label)));
      var ul = el("ul", "tool-list");
      g.items.forEach(function (name) { ul.appendChild(el("li", null, name)); });
      box.appendChild(ul); host.appendChild(box);
    });
  }

  /* ---------- case studies: editorial features ---------- */
  function visual(src, ratio, n, alt) {
    var fig = el("figure", "case-visual");
    fig.style.setProperty("--ar", ratio);
    if (src) {
      var img = el("img"); img.src = src; img.alt = alt || ""; img.loading = "lazy"; img.decoding = "async";
      fig.appendChild(img);
    } else {
      fig.classList.add("is-ph");
      fig.appendChild(el("span", "case-ph", t("case_visual") + " " + pad(n)));
    }
    return fig;
  }
  function fact(label, value) {
    var row = el("div", "case-fact");
    row.appendChild(el("dt", null, label));
    var dd = el("dd", value ? null : "is-tba", value || t("case_tba"));
    row.appendChild(dd);
    return row;
  }
  function renderCases() {
    var host = document.getElementById("cases-list");
    if (!host || !data.cases) return;
    host.textContent = "";
    data.cases.cases.forEach(function (c, i) {
      var title = pick(c.title);
      var art = el("article", "case"); art.id = "case-" + c.id;

      var head = el("header", "case-head");
      head.appendChild(el("span", "case-no", c.no || pad(i + 1)));
      head.appendChild(el("h3", "case-title", title));
      var meta = el("dl", "case-meta");
      [["case_client", pick(c.client)], ["case_category", pick(c.category)]].forEach(function (m) {
        var row = el("div"); row.appendChild(el("dt", null, t(m[0])));
        row.appendChild(el("dd", m[1] ? null : "is-tba", m[1] || t("case_tba"))); meta.appendChild(row);
      });
      head.appendChild(meta); art.appendChild(head);

      var imgs = c.images || [];
      art.appendChild(visual(imgs[0], "16 / 9", 1, title));

      var body = el("div", "case-body");
      var facts = el("dl", "case-facts");
      facts.appendChild(fact(t("case_challenge"), pick(c.challenge)));
      facts.appendChild(fact(t("case_role"), pick(c.role)));
      facts.appendChild(fact(t("case_approach"), pick(c.approach)));
      facts.appendChild(fact(t("case_execution"), pick(c.execution)));
      body.appendChild(facts);

      var res = el("div", "case-results");
      res.appendChild(el("h4", "case-results-title", t("case_results")));
      var shots = el("div", "case-shots");
      [imgs[1], imgs[2]].forEach(function (src, k) { shots.appendChild(visual(src, k ? "4 / 5" : "3 / 2", k + 2, title)); });
      res.appendChild(shots); body.appendChild(res);
      art.appendChild(body);
      host.appendChild(art);
    });
    var n = document.getElementById("cases-count");
    if (n) n.textContent = pad(data.cases.cases.length);
  }

  function renderAll() { renderExpertise(); renderTools(); renderCases(); }

  Promise.all([load("data/expertise.json"), load("data/tools.json"), load("data/cases.json")]).then(function (r) {
    data.expertise = r[0]; data.tools = r[1]; data.cases = r[2];
    renderAll();
    document.dispatchEvent(new CustomEvent("contentrendered"));
  });
  document.addEventListener("langchange", renderAll);
})();
