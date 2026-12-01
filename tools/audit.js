/* Layout audit. Measures the rendered page against explicit rules and prints violations.
   Run:  NODE_PATH=$(npm root -g) node tools/audit.js [baseUrl]
   Serves nothing itself: start a static server first (python3 -m http.server 8123).
   Rules (from design-foundations and impeccable):
     overflow     no horizontal scroll
     margins      equal left and right content margins on every screen
     centre       every screen centres its content in the area below the header
     axis         one left edge shared by heading, figure and text of a screen
     rag          no single-word last line in paragraphs, headline always in its set lines
     fonts        only the two brand families
     size         nothing under 13px, at most 7 distinct sizes
     contrast     text >= 4.5:1 (large text >= 3:1)
     lines        no hairlines between screens, no stray underlines
     touch        interactive targets >= 44px including their hit area (coarse viewports) */
const { chromium } = require("playwright");

const BASE = process.argv[2] || "http://localhost:8123/";
const VIEWPORTS = [
  ["2560x1440", 2560, 1440], ["1440x900", 1440, 900], ["1280x720", 1280, 720],
  ["1024x768", 1024, 768], ["1621x2000 tall", 1621, 2000], ["768x1024", 768, 1024],
  ["390x844", 390, 844], ["360x740", 360, 740], ["844x390 landscape", 844, 390],
];
const LANGS = { "1440x900": ["en", "de"], "390x844": ["en", "de"] };

function inPage() {
  const out = [];
  const add = (rule, msg) => out.push({ rule, msg });
  const hh = document.querySelector(".site-header").getBoundingClientRect().height;
  const sy = scrollY;

  if (document.documentElement.scrollWidth > innerWidth) add("overflow", `scrollWidth ${document.documentElement.scrollWidth} > ${innerWidth}`);

  /* margins + centring + axis, per screen */
  const screens = [".hero", ".about", ".contact"].map(s => document.querySelector(s)).filter(Boolean);
  for (const sec of screens) {
    const wrap = sec.querySelector(".wrap") || sec.firstElementChild;
    const r = wrap.getBoundingClientRect(), sr = sec.getBoundingClientRect();
    const left = Math.round(r.left), right = Math.round(innerWidth - r.right);
    if (Math.abs(left - right) > 1) add("margins", `${sec.className.split(" ")[0]}: left ${left}px, right ${right}px`);
    const content = [...wrap.children].filter(e => e.getBoundingClientRect().height);
    const top = Math.min(...content.map(e => e.getBoundingClientRect().top)), bottom = Math.max(...content.map(e => e.getBoundingClientRect().bottom));
    const strip = sec.querySelector(".marquee"); const areaBottom = strip ? strip.getBoundingClientRect().top : sr.bottom;
    const gapTop = Math.round(top - (sr.top + hh)), gapBottom = Math.round(areaBottom - bottom);
    const fits = sr.height <= innerHeight + 2;
    if (fits && Math.abs(gapTop - gapBottom) > 3) add("centre", `${sec.className.split(" ")[0]}: space above ${gapTop}px (below header), below ${gapBottom}px, offset ${gapTop - gapBottom}px`);
  }
  const column = innerWidth < 900 || innerHeight > innerWidth;
  const fig = document.querySelector(".portrait img");
  if (column && fig) { const q = fig.getBoundingClientRect(); const off = Math.round(q.left + q.width / 2 - innerWidth / 2); if (Math.abs(off) > 2) add("axis", `portrait is ${off}px off the page centre in the single column`); }
  const about = document.querySelector(".about");
  if (about && innerWidth >= 900 && innerWidth > innerHeight) {
    const edges = ["h2", ".portrait img"].map(s => Math.round(about.querySelector(s).getBoundingClientRect().left));
    if (Math.max(...edges) - Math.min(...edges) > 2) add("axis", `about: heading left ${edges[0]}, figure left ${edges[1]}`);
  }

  const strip = document.querySelector(".marquee");
  if (strip) {
    const sh = strip.getBoundingClientRect().height;
    if (sh > innerHeight * 0.2 + 1) add("marquee", `strip ${Math.round(sh)}px is taller than a fifth of the screen (${Math.round(innerHeight * 0.2)}px)`);
    const setW = strip.querySelector(".marquee-set").getBoundingClientRect().width;
    if (setW < innerWidth) add("marquee", `one set (${Math.round(setW)}px) is narrower than the screen (${innerWidth}px): the loop would show a gap`);
  }
  /* rag: last line of multi-line text holds one word */
  const lastLineWords = el => {
    const range = document.createRange(); range.selectNodeContents(el);
    const rects = [...range.getClientRects()].filter(q => q.width > 1);
    if (!rects.length) return null;
    const lineTops = [...new Set(rects.map(q => Math.round(q.top / 4)))];
    if (lineTops.length < 2) return { lines: 1, words: 99 };
    const walker = document.createTreeWalker(el, NodeFilter.SHOW_TEXT); let words = 0, n;
    const lastTop = Math.max(...rects.map(q => q.top));
    while ((n = walker.nextNode())) {
      const t = n.textContent; const re = /\S+/g; let m;
      while ((m = re.exec(t))) { const rr = document.createRange(); rr.setStart(n, m.index); rr.setEnd(n, m.index + m[0].length); const qs = rr.getClientRects(); const q = qs[qs.length - 1]; if (q && Math.abs(q.top - lastTop) < 6) words++; }
    }
    return { lines: lineTops.length, words };
  };
  document.querySelectorAll("p, .lead, .about-text").forEach(p => {
    if (!p.getBoundingClientRect().height) return;
    const r = lastLineWords(p);
    if (r && r.lines > 1 && r.words < 2) add("rag", `single-word last line: "${p.textContent.trim().slice(0, 40)}..."`);
  });
  const h1 = document.querySelector(".hero h1");
  const spans = [...h1.querySelectorAll("span")];
  const h1Lines = Math.round(h1.getBoundingClientRect().height / parseFloat(getComputedStyle(h1).lineHeight));
  if (h1Lines !== spans.length) add("rag", `headline has ${h1Lines} lines, expected ${spans.length} (${spans.map(s => s.textContent).join(" | ")})`);

  /* fonts, sizes, contrast */
  const fams = new Set(), sizes = new Set(); let minSize = 99;
  const parse = c => c.match(/[\d.]+/g).map(Number);
  const lum = ([r, g, b]) => { const f = v => { v /= 255; return v <= 0.03928 ? v / 12.92 : ((v + 0.055) / 1.055) ** 2.4; }; return 0.2126 * f(r) + 0.7152 * f(g) + 0.0722 * f(b); };
  const bgOf = el => { for (let e = el; e; e = e.parentElement) { const c = parse(getComputedStyle(e).backgroundColor); if (c.length < 4 || c[3] > 0.5) return c.slice(0, 3); } return [244, 240, 236]; };
  const seen = new Set();
  document.querySelectorAll("body *").forEach(el => {
    if (!el.childNodes.length || ![...el.childNodes].some(n => n.nodeType === 3 && n.textContent.trim())) return;
    const rect = el.getBoundingClientRect(); if (!rect.width || !rect.height) return;
    if (getComputedStyle(el).visibility === "hidden" || el.closest("[aria-hidden='true']")) return;
    const cs = getComputedStyle(el);
    fams.add(cs.fontFamily.split(",")[0].replace(/["']/g, "").trim());
    const fs = parseFloat(cs.fontSize); sizes.add(Math.round(fs)); if (fs < minSize) { minSize = fs; }
    const fg = parse(cs.color), bg = bgOf(el);
    const a = fg[3] === undefined ? 1 : fg[3];
    const mix = fg.slice(0, 3).map((v, i) => v * a + bg[i] * (1 - a));
    const L1 = lum(mix), L2 = lum(bg), ratio = (Math.max(L1, L2) + 0.05) / (Math.min(L1, L2) + 0.05);
    const large = fs >= 24 || (fs >= 18.66 && parseInt(cs.fontWeight) >= 700);
    const key = el.textContent.trim().slice(0, 30) + ratio.toFixed(1);
    if (!seen.has(key) && ratio < (large ? 3 : 4.5)) { seen.add(key); add("contrast", `${ratio.toFixed(2)}:1 "${el.textContent.trim().slice(0, 30)}" (${Math.round(fs)}px)`); }
  });
  const allowed = ["Dina Chaumont Display", "Instrument Sans"];
  [...fams].filter(f => !allowed.includes(f)).forEach(f => add("fonts", `foreign family: ${f}`));
  if (minSize < 13) add("size", `smallest text ${minSize.toFixed(1)}px`);
  if (sizes.size > 7) add("size", `${sizes.size} distinct sizes: ${[...sizes].sort((a, b) => a - b).join(", ")}`);

  /* lines between screens, stray underlines */
  document.querySelectorAll("section, header, footer, main").forEach(el => {
    const cs = getComputedStyle(el);
    ["Top", "Bottom"].forEach(side => { if (parseFloat(cs["border" + side + "Width"]) > 0 && cs["border" + side + "Style"] !== "none") add("lines", `${el.tagName.toLowerCase()}.${el.className.split(" ")[0]} has border-${side.toLowerCase()}`); });
  });
  document.querySelectorAll("a, button, span, li, h1, h2, h3, p").forEach(el => {
    if (getComputedStyle(el).textDecorationLine.includes("underline") && el.getBoundingClientRect().height) add("lines", `underline on ${el.tagName.toLowerCase()} "${el.textContent.trim().slice(0, 24)}"`);
  });

  /* touch targets, on coarse-ish viewports */
  if (innerWidth < 900) {
    document.querySelectorAll("a, button").forEach(el => {
      const r = el.getBoundingClientRect(); if (!r.width || el.closest(".brand")) return;
      const pad = el.matches(".site-nav a, .lang-switch button") ? [10, 12] : el.matches(".contact-link, .contact-plain") ? [0, 11] : [0, 0];
      const w = r.width + pad[0] * 2, h = r.height + pad[1] * 2;
      if (w < 44 || h < 44) add("touch", `${el.textContent.trim().slice(0, 24) || el.className}: ${Math.round(w)}x${Math.round(h)}`);
    });
  }
  return out;
}

(async () => {
  const browser = await chromium.launch({ args: ["--use-gl=swiftshader", "--enable-unsafe-swiftshader"] });
  let total = 0;
  for (const [name, w, h] of VIEWPORTS) {
    for (const lang of LANGS[name] || ["en"]) {
      const page = await browser.newPage({ viewport: { width: w, height: h } });
      await page.goto(BASE);
      if (lang === "de") await page.click('[data-lang="de"]');
      await page.waitForTimeout(1800);
      const res = await page.evaluate(inPage);
      total += res.length;
      console.log(`${res.length ? "FAIL" : "ok  "} ${name} ${lang}${res.length ? "" : ""}`);
      res.forEach(r => console.log(`      [${r.rule}] ${r.msg}`));
      await page.close();
    }
  }
  await browser.close();
  console.log(total ? `\n${total} violation(s)` : "\nall rules pass");
  process.exit(total ? 1 : 0);
})();
