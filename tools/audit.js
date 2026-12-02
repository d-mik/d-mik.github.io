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
     size         nothing under 13px (name labels on cards: 11px), at most 10 distinct sizes (fluid display levels included)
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
    const vw = document.documentElement.clientWidth;   /* without the scrollbar gutter */
    const left = Math.round(r.left), right = Math.round(vw - r.right);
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
  if (column && fig) { const q = fig.getBoundingClientRect(); const off = Math.round(q.left + q.width / 2 - document.documentElement.clientWidth / 2); if (Math.abs(off) > 2) add("axis", `portrait is ${off}px off the page centre in the single column`); }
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
  const kScene = parseFloat(getComputedStyle(document.getElementById("folders") || document.body).getPropertyValue("--k")) || 1;
  const fams = new Set(), sizes = new Set(); let minSize = 99;
  const parse = c => c.match(/[\d.]+/g).map(Number);
  const lum = ([r, g, b]) => { const f = v => { v /= 255; return v <= 0.03928 ? v / 12.92 : ((v + 0.055) / 1.055) ** 2.4; }; return 0.2126 * f(r) + 0.7152 * f(g) + 0.0722 * f(b); };
  const bgOf = el => { for (let e = el; e; e = e.parentElement) { const c = parse(getComputedStyle(e).backgroundColor); if (c.length < 4 || c[3] > 0.5) return c.slice(0, 3); } return [244, 240, 236]; };
  const seen = new Set();
  document.querySelectorAll("body *").forEach(el => {
    if (!el.childNodes.length || ![...el.childNodes].some(n => n.nodeType === 3 && n.textContent.trim())) return;
    const rect = el.getBoundingClientRect(); if (!rect.width || !rect.height) return;
    if (getComputedStyle(el).visibility === "hidden" || el.closest("[aria-hidden='true']")) return;
    const onGlass = !!el.closest(".folder-slot");   /* measured from pixels in glassContrast() */
    const cs = getComputedStyle(el);
    fams.add(cs.fontFamily.split(",")[0].replace(/["']/g, "").trim());
    const fs = parseFloat(cs.fontSize) * (el.closest(".folder-slot") ? kScene : 1); if (!el.closest(".folder-slot")) sizes.add(Math.round(fs));   /* the folder scene scales its own text */ if (fs < minSize && !el.matches(".file-chip")) { minSize = fs; }
    if (el.matches(".file-chip") && fs < 10.95) add("size", `file name label ${fs.toFixed(1)}px (floor 11px)`);
    const fg = parse(cs.color), bg = bgOf(el);
    const a = fg[3] === undefined ? 1 : fg[3];
    const mix = fg.slice(0, 3).map((v, i) => v * a + bg[i] * (1 - a));
    const L1 = lum(mix), L2 = lum(bg), ratio = (Math.max(L1, L2) + 0.05) / (Math.min(L1, L2) + 0.05);
    const large = fs >= 24 || (fs >= 18.66 && parseInt(cs.fontWeight) >= 700);
    const key = el.textContent.trim().slice(0, 30) + ratio.toFixed(1);
    if (!onGlass && !seen.has(key) && ratio < (large ? 3 : 4.5)) { seen.add(key); add("contrast", `${ratio.toFixed(2)}:1 "${el.textContent.trim().slice(0, 30)}" (${Math.round(fs)}px)`); }
  });
  const allowed = ["Dina Chaumont Display", "Instrument Sans"];
  [...fams].filter(f => !allowed.includes(f)).forEach(f => add("fonts", `foreign family: ${f}`));
  if (minSize < 12.95) add("size", `smallest text ${minSize.toFixed(1)}px`);
  if (sizes.size > 10) add("size", `${sizes.size} distinct sizes: ${[...sizes].sort((a, b) => a - b).join(", ")}`);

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
      const r = el.getBoundingClientRect(); if (!r.width || el.closest(".brand") || getComputedStyle(el).pointerEvents === "none") return;   /* inactive controls take no touches */
      const pad = el.matches(".site-nav a, .lang-switch button") ? [10, 12] : el.matches(".contact-link, .contact-plain") ? [0, 11] : [0, 0];
      const w = r.width + pad[0] * 2, h = r.height + pad[1] * 2;
      const need = el.matches(".folder-dot") ? 24 : 44;   /* WCAG 2.2 minimum for the small dot switches */
      if (w < need || h < need) add("touch", `${el.textContent.trim().slice(0, 24) || el.className}: ${Math.round(w)}x${Math.round(h)}`);
    });
  }
  return out;
}

/* Text on the glass has no fixed background: render each label with its text hidden, read the
   pixels behind it, and test the text colour against the worst of them (lightest behind dark
   text, darkest behind light text; 10th and 90th percentile so stray pixels do not decide). */
async function glassContrast(page) {
  const out = [];
  const n = await page.evaluate(() => document.querySelectorAll(".folder-slot").length);
  for (let i = 0; i < n; i++) {
    await page.evaluate(i => document.querySelectorAll(".folder-slot")[i].scrollIntoView({ block: "center" }), i);
    await page.waitForTimeout(350);
    const targets = await page.evaluate(i => [...document.querySelectorAll(".folder-slot")[i].querySelectorAll(".folder-title, .folder-count, .file-chip")].map((e, k) => { e.dataset.gc = k; const r = e.getBoundingClientRect(), cs = getComputedStyle(e), kk = parseFloat(getComputedStyle(document.getElementById("folders")).getPropertyValue("--k")) || 1; const inView = r.top >= 0 && r.bottom <= innerHeight; return { k, text: e.textContent.trim().slice(0, 28), color: cs.color, size: parseFloat(cs.fontSize) * kk, op: parseFloat(cs.opacity), inView, covered: (() => { const x = r.left + r.width / 2, y = r.top + r.height / 2; const t = document.elementFromPoint(x, y); return !(t && (t === e || e.contains(t) || t.closest(".file") === e.closest(".file") )); })(), x: r.left, y: r.top, w: r.width, h: r.height }; }), i);
    for (const t of targets) {
      if (!t.inView || t.covered || t.w < 4) continue;
      await page.evaluate(k => { const e = document.querySelector(`[data-gc="${k}"]`); e.dataset.keep = e.style.color; e.style.color = "transparent"; }, t.k);
      const shot = await page.screenshot({ clip: { x: t.x, y: t.y, width: Math.max(1, t.w), height: Math.max(1, t.h) } });
      await page.evaluate(k => { const e = document.querySelector(`[data-gc="${k}"]`); e.style.color = e.dataset.keep; }, t.k);
      const r = await page.evaluate(async ({ b64, color, op }) => {
        const img = new Image(); img.src = "data:image/png;base64," + b64; await img.decode();
        const cv = document.createElement("canvas"); cv.width = img.width; cv.height = img.height; const cx = cv.getContext("2d"); cx.drawImage(img, 0, 0);
        const d = cx.getImageData(0, 0, cv.width, cv.height).data, L = [];
        const f = v => { v /= 255; return v <= 0.03928 ? v / 12.92 : ((v + 0.055) / 1.055) ** 2.4; };
        for (let p = 0; p < d.length; p += 4) L.push(0.2126 * f(d[p]) + 0.7152 * f(d[p + 1]) + 0.0722 * f(d[p + 2]));
        L.sort((a, b) => a - b);
        const c = color.match(/[\d.]+/g).map(Number), fl = 0.2126 * f(c[0]) + 0.7152 * f(c[1]) + 0.0722 * f(c[2]);
        const light = fl > 0.4, bg = light ? L[Math.floor(L.length * 0.1)] : L[Math.floor(L.length * 0.9)];
        /* the label's own opacity mixes its colour with the background */
        const eff = fl * op + bg * (1 - op);
        return (Math.max(eff, bg) + 0.05) / (Math.min(eff, bg) + 0.05);
      }, { b64: shot.toString("base64"), color: t.color, op: t.op });
      const need = t.size >= 24 ? 3 : 4.5;
      if (r < need) out.push({ rule: "contrast", msg: `on glass ${r.toFixed(2)}:1 "${t.text}" (${Math.round(t.size)}px, needs ${need})` });
    }
  }
  return out;
}

(async () => {
  const browser = await chromium.launch({ args: ["--use-gl=swiftshader", "--enable-unsafe-swiftshader"] });
  let total = 0;
  for (const [name, w, h] of VIEWPORTS) {
    for (const lang of LANGS[name] || ["en"]) {
      const touch = w < 900;   /* narrow screens are phones and tablets: emulate touch so (pointer: coarse) applies */
      const ctx = await browser.newContext({ viewport: { width: w, height: h }, hasTouch: touch, isMobile: touch });
      const page = await ctx.newPage();
      await page.goto(BASE);
      if (lang === "de") await page.click('[data-lang="de"]');
      await page.waitForTimeout(1800);
      const res = await page.evaluate(inPage);
      if (w >= 390 && (name === "1440x900" || name === "390x844") && lang === "en") res.push(...await glassContrast(page));
      total += res.length;
      console.log(`${res.length ? "FAIL" : "ok  "} ${name} ${lang}${res.length ? "" : ""}`);
      res.forEach(r => console.log(`      [${r.rule}] ${r.msg}`));
      await ctx.close();
    }
  }
  await browser.close();
  console.log(total ? `\n${total} violation(s)` : "\nall rules pass");
  process.exit(total ? 1 : 0);
})();
