/* Layout and quality audit. Measures the rendered page against explicit rules and prints violations.
   Run:  NODE_PATH=$(npm root -g) node tools/audit.js [baseUrl]
   Serves nothing itself: start a static server first (python3 -m http.server 8123).
   Rules:
     overflow    no horizontal scroll
     margins     equal left and right content margins in every section
     hero        the first screen holds title, facts and strip; title lines fit the column
     axis        heading and portrait of About share one left edge
     rag         no single-word last line in paragraphs
     fonts       only the three brand families
     size        text >= 13px (mono captions >= 12px, card labels >= 11px), at most 14 distinct sizes
     contrast    text >= 4.5:1 (large >= 3:1); text on the glass folders is measured from pixels
     touch       interactive targets >= 44px (folder dots 24px) on narrow screens
     structure   one h1, no skipped heading levels, alt on images, names on controls, unique ids
     external    no request leaves the site (fonts, scripts and 3D library are self-hosted)
     reveal      after scrolling, nothing stays hidden; with reduced motion nothing is hidden at all
     menu        phone menu opens, closes on a link and on Esc */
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
  const vw = document.documentElement.clientWidth;
  if (document.documentElement.scrollWidth > innerWidth) add("overflow", `scrollWidth ${document.documentElement.scrollWidth} > ${innerWidth}`);

  /* margins */
  document.querySelectorAll(".hero-main, .sec .wrap, .site-footer .wrap, .site-header").forEach(w => {
    const r = w.getBoundingClientRect(); const cs = getComputedStyle(w);
    const pl = parseFloat(cs.paddingLeft), pr = parseFloat(cs.paddingRight);
    const left = Math.round(r.left + pl), right = Math.round(vw - r.right + pr);
    if (Math.abs(left - right) > 1) add("margins", `${w.className.split(" ")[0] || w.tagName}: left ${left}px, right ${right}px`);
  });

  /* hero: whole first screen in the window; title lines inside the column */
  const hero = document.querySelector(".hero"), strip = document.querySelector(".marquee");
  const heroMain = document.querySelector(".hero-main");
  document.querySelectorAll(".hero-title span").forEach(s => {
    const range = document.createRange(); range.selectNodeContents(s);
    const w = range.getBoundingClientRect().width + parseFloat(getComputedStyle(s).paddingLeft);
    const col = heroMain.clientWidth - parseFloat(getComputedStyle(heroMain).paddingLeft) - parseFloat(getComputedStyle(heroMain).paddingRight);
    if (w > col + 1) add("hero", `title line "${s.textContent}" is ${Math.round(w)}px, column ${Math.round(col)}px`);
  });
  if (innerWidth >= 861 && innerHeight >= 560 && strip) {
    const bottom = hero.getBoundingClientRect().bottom;
    if (bottom > innerHeight + 2) add("hero", `first screen is ${Math.round(bottom)}px tall, window ${innerHeight}px (strip pushed below the fold)`);
  }
  if (strip) {
    const sh = strip.getBoundingClientRect().height;
    if (sh > innerHeight * 0.2 + 1) add("marquee", `strip ${Math.round(sh)}px is taller than a fifth of the screen (${Math.round(innerHeight * 0.2)}px)`);
    const setW = strip.querySelector(".marquee-set").getBoundingClientRect().width;
    if (setW < innerWidth) add("marquee", `one set (${Math.round(setW)}px) is narrower than the screen (${innerWidth}px): the loop would show a gap`);
  }

  /* axis: About heading and portrait share the left edge */
  const ah = document.querySelector("#about .sec-title"), pi = document.querySelector(".portrait img");
  if (ah && pi && Math.abs(ah.getBoundingClientRect().left - pi.getBoundingClientRect().left) > 2) add("axis", `about heading ${Math.round(ah.getBoundingClientRect().left)}px, portrait ${Math.round(pi.getBoundingClientRect().left)}px`);

  /* rag: a paragraph never ends on a single word */
  const lastLineWords = el => {
    const range = document.createRange(); range.selectNodeContents(el);
    const rects = [...range.getClientRects()].filter(q => q.width > 1);
    if (!rects.length) return null;
    const tops = [...new Set(rects.map(q => Math.round(q.top / 4)))];
    if (tops.length < 2) return { lines: 1, words: 99 };
    const walker = document.createTreeWalker(el, NodeFilter.SHOW_TEXT); let words = 0, n;
    const lastTop = Math.max(...rects.map(q => q.top));
    while ((n = walker.nextNode())) {
      const re = /\S+/g; let m;
      while ((m = re.exec(n.textContent))) { const rr = document.createRange(); rr.setStart(n, m.index); rr.setEnd(n, m.index + m[0].length); const qs = rr.getClientRects(); const q = qs[qs.length - 1]; if (q && Math.abs(q.top - lastTop) < 6) words++; }
    }
    return { lines: tops.length, words };
  };
  document.querySelectorAll("p, dd, .facts li").forEach(p => {
    if (!p.getBoundingClientRect().height) return;
    const r = lastLineWords(p);
    if (r && r.lines > 1 && r.words < 2) add("rag", `single-word last line: "${p.textContent.trim().slice(0, 40)}..."`);
  });

  /* fonts, sizes, contrast */
  const kScene = parseFloat(getComputedStyle(document.getElementById("folders") || document.body).getPropertyValue("--k")) || 1;
  const fams = new Set(), sizes = new Set(); const small = [];
  const parse = c => c.match(/[\d.]+/g).map(Number);
  const lum = ([r, g, b]) => { const f = v => { v /= 255; return v <= 0.03928 ? v / 12.92 : ((v + 0.055) / 1.055) ** 2.4; }; return 0.2126 * f(r) + 0.7152 * f(g) + 0.0722 * f(b); };
  const bgOf = el => { for (let e = el; e; e = e.parentElement) { const c = parse(getComputedStyle(e).backgroundColor); if (c.length < 4 || c[3] > 0.5) return c.slice(0, 3); } return [243, 241, 235]; };
  const seen = new Set();
  document.querySelectorAll("body *").forEach(el => {
    if (![...el.childNodes].some(n => n.nodeType === 3 && n.textContent.trim())) return;
    const rect = el.getBoundingClientRect(); if (!rect.width || !rect.height) return;
    const cs = getComputedStyle(el);
    if (cs.visibility === "hidden" || cs.display === "none" || el.closest("[aria-hidden='true']")) return;
    const onGlass = !!el.closest(".folder-slot");
    const fam = cs.fontFamily.split(",")[0].replace(/["']/g, "").trim(); fams.add(fam);
    const fs = parseFloat(cs.fontSize) * (onGlass ? kScene : 1);
    if (!onGlass) sizes.add(Math.round(fs));
    const floor = el.matches(".file-chip") ? 10.95 : fam === "IBM Plex Mono" ? 11.95 : 12.95;
    if (fs < floor) small.push(`${el.textContent.trim().slice(0, 20)} ${fs.toFixed(1)}px`);
    if (onGlass) return;
    const fg = parse(cs.color), bg = bgOf(el), a = fg[3] === undefined ? 1 : fg[3];
    const mix = fg.slice(0, 3).map((v, i) => v * a + bg[i] * (1 - a));
    const L1 = lum(mix), L2 = lum(bg), ratio = (Math.max(L1, L2) + 0.05) / (Math.min(L1, L2) + 0.05);
    const large = fs >= 24 || (fs >= 18.66 && parseInt(cs.fontWeight) >= 700);
    const key = el.textContent.trim().slice(0, 30) + ratio.toFixed(1);
    if (!seen.has(key) && ratio < (large ? 3 : 4.5)) { seen.add(key); add("contrast", `${ratio.toFixed(2)}:1 "${el.textContent.trim().slice(0, 30)}" (${Math.round(fs)}px)`); }
  });
  const allowed = ["Cabinet Grotesk", "Switzer", "IBM Plex Mono"];
  [...fams].filter(f => !allowed.includes(f)).forEach(f => add("fonts", `foreign family: ${f}`));
  [...new Set(small)].slice(0, 6).forEach(s => add("size", `too small: ${s}`));
  if (sizes.size > 14) add("size", `${sizes.size} distinct sizes: ${[...sizes].sort((a, b) => a - b).join(", ")}`);

  /* touch targets on narrow screens */
  if (innerWidth < 900) {
    document.querySelectorAll("a, button").forEach(el => {
      const r = el.getBoundingClientRect(), cs = getComputedStyle(el);
      if (!r.width || cs.visibility === "hidden" || cs.pointerEvents === "none" || el.matches(".skip")) return;
      const need = el.matches(".folder-dot") ? 24 : 44;
      if (r.width < need - 0.5 || r.height < need - 0.5) add("touch", `${el.textContent.trim().slice(0, 24) || el.className}: ${Math.round(r.width)}x${Math.round(r.height)}`);
    });
  }

  /* scene: the folder pieces really got their layout (a swallowed rule leaves a piece collapsed) */
  const slot = document.querySelector(".folder-slot");
  if (slot) {
    const pocket = slot.querySelector(".folder-pocket"), glass = slot.querySelector(".folder-glass"), unit = slot.querySelector(".folder-unit");
    if (getComputedStyle(pocket).position !== "absolute" || parseFloat(getComputedStyle(pocket).height) < 100) add("scene", "the glass pocket has no layout (position/height missing)");
    if (!/blur/.test(getComputedStyle(glass).backdropFilter || getComputedStyle(glass).webkitBackdropFilter || "")) add("scene", "the glass has no backdrop blur");
    if (getComputedStyle(glass).clipPath === "none") add("scene", "the glass has no clip shape");
    if (getComputedStyle(unit).perspective === "none") add("scene", "the folder scene has no perspective");
  }
  /* css: a selector that repeats the same class twice in one chain is a sign of a broken edit */
  try {
    [...document.styleSheets].forEach(ss => [...ss.cssRules].forEach(r => { if (r.selectorText && /(\.[\w-]+)(?:\.[\w-]+)*\s+\1(?![\w-])/.test(r.selectorText)) add("css", `suspicious selector: ${r.selectorText.slice(0, 70)}`); }));
  } catch (e) { /* cross-origin sheet */ }

  /* structure */
  const h1s = document.querySelectorAll("h1").length; if (h1s !== 1) add("structure", `${h1s} h1 elements`);
  let prev = 0; document.querySelectorAll("h1, h2, h3, h4").forEach(h => { const l = +h.tagName[1]; if (l > prev + 1 && prev) add("structure", `heading jumps from h${prev} to h${l}: "${h.textContent.trim().slice(0, 24)}"`); prev = l; });
  document.querySelectorAll("img").forEach(i => { if (!i.hasAttribute("alt")) add("structure", `image without alt: ${i.getAttribute("src")}`); });
  document.querySelectorAll("a, button").forEach(e => { if (!(e.textContent.trim() || e.getAttribute("aria-label") || e.getAttribute("title"))) add("structure", `control without a name: ${e.outerHTML.slice(0, 60)}`); });
  const ids = {}; document.querySelectorAll("[id]").forEach(e => { ids[e.id] = (ids[e.id] || 0) + 1; }); Object.keys(ids).filter(k => ids[k] > 1).forEach(k => add("structure", `duplicate id "${k}"`));
  ["main", "header", "footer", "nav"].forEach(t => { if (!document.querySelector(t)) add("structure", `no <${t}> landmark`); });
  if (!document.documentElement.lang) add("structure", "html has no lang");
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
    const targets = await page.evaluate(i => [...document.querySelectorAll(".folder-slot")[i].querySelectorAll(".folder-title, .folder-count, .file-chip")].map((e, k) => { e.dataset.gc = k; const r = e.getBoundingClientRect(), cs = getComputedStyle(e), kk = parseFloat(getComputedStyle(document.getElementById("folders")).getPropertyValue("--k")) || 1; const inView = r.top >= 0 && r.bottom <= innerHeight; return { k, text: e.textContent.trim().slice(0, 28), color: cs.color, size: parseFloat(cs.fontSize) * kk, op: parseFloat(cs.opacity), inView, covered: (() => { const x = r.left + r.width / 2, y = r.top + r.height / 2; const t = document.elementFromPoint(x, y); return !(t && (t === e || e.contains(t) || t.closest(".file") === e.closest(".file"))); })(), x: r.left, y: r.top, w: r.width, h: r.height }; }), i);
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
        const eff = fl * op + bg * (1 - op);
        return (Math.max(eff, bg) + 0.05) / (Math.min(eff, bg) + 0.05);
      }, { b64: shot.toString("base64"), color: t.color, op: t.op });
      const need = t.size >= 24 ? 3 : 4.5;
      if (r < need) out.push({ rule: "contrast", msg: `on glass ${r.toFixed(2)}:1 "${t.text}" (${Math.round(t.size)}px, needs ${need})` });
    }
  }
  return out;
}

async function scrollAll(page) {
  const H = await page.evaluate(() => document.documentElement.scrollHeight);
  const step = Math.max(150, Math.round(await page.evaluate(() => innerHeight) * 0.6));
  for (let y = 0; y < H; y += step) { await page.evaluate(v => window.scrollTo(0, v), y); await page.waitForTimeout(120); }
  await page.waitForTimeout(900);
  await page.evaluate(() => window.scrollTo(0, 0));
}

(async () => {
  const browser = await chromium.launch({ args: ["--use-gl=swiftshader", "--enable-unsafe-swiftshader"] });
  let total = 0;
  const report = (name, lang, res) => { total += res.length; console.log(`${res.length ? "FAIL" : "ok  "} ${name} ${lang}`); res.forEach(r => console.log(`      [${r.rule}] ${r.msg}`)); };
  for (const [name, w, h] of VIEWPORTS) {
    for (const lang of LANGS[name] || ["en"]) {
      const touch = w < 900;   /* narrow screens are phones and tablets: emulate touch so (pointer: coarse) applies */
      const ctx = await browser.newContext({ viewport: { width: w, height: h }, hasTouch: touch, isMobile: touch });
      const page = await ctx.newPage();
      const hosts = new Set(); const base = new URL(BASE).host;
      page.on("request", r => { try { const u = new URL(r.url()); if (u.host && u.host !== base && !/^(data|blob):/.test(u.protocol)) hosts.add(u.host); } catch (e) { /* ignore */ } });
      await page.goto(BASE);
      if (lang === "de") await page.click('[data-lang="de"]');
      await page.waitForTimeout(2200);
      await scrollAll(page);
      const res = await page.evaluate(inPage);
      if (hosts.size) res.push({ rule: "external", msg: `requests to ${[...hosts].join(", ")}` });
      const hidden = await page.evaluate(() => [...document.querySelectorAll(".reveal")].filter(e => !e.classList.contains("is-in")).length);
      if (hidden) res.push({ rule: "reveal", msg: `${hidden} elements still hidden after scrolling the whole page` });
      if (w >= 390 && (name === "1440x900" || name === "390x844") && lang === "en") res.push(...await glassContrast(page));
      if (name === "390x844" && lang === "en") {   /* phone menu */
        await page.evaluate(() => window.scrollTo(0, 0));
        await page.click("#menu-btn"); await page.waitForTimeout(350);
        const open = await page.evaluate(() => ({ exp: document.getElementById("menu-btn").getAttribute("aria-expanded"), vis: getComputedStyle(document.getElementById("site-nav")).visibility }));
        if (open.exp !== "true" || open.vis !== "visible") res.push({ rule: "menu", msg: `menu did not open ${JSON.stringify(open)}` });
        await page.keyboard.press("Escape"); await page.waitForTimeout(350);
        if ((await page.getAttribute("#menu-btn", "aria-expanded")) !== "false") res.push({ rule: "menu", msg: "Esc does not close the menu" });
        await page.click("#menu-btn"); await page.click('#site-nav a[href="#about"]'); await page.waitForTimeout(900);
        if ((await page.getAttribute("#menu-btn", "aria-expanded")) !== "false") res.push({ rule: "menu", msg: "a link does not close the menu" });
        for (let k = 0, last = -1, same = 0; k < 60 && same < 3; k++) { await page.waitForTimeout(150); const cur = await page.evaluate(() => Math.round(scrollY)); same = cur === last ? same + 1 : 0; last = cur; }   /* wait for the smooth scroll to stop */
        const y = await page.evaluate(() => { const s = document.getElementById("about"); return Math.round(s.getBoundingClientRect().top + parseFloat(getComputedStyle(s).paddingTop)); });   /* the head rule, not the head (it may still be sliding in) */
        if (Math.abs(y - 56) > 8) res.push({ rule: "menu", msg: `About lands ${y}px from the top, expected about 56 (under the header)` });
      }
      report(name, lang, res);
      await ctx.close();
    }
  }
  /* reduced motion: nothing hidden, no animation needed */
  {
    const ctx = await browser.newContext({ viewport: { width: 1440, height: 900 }, reducedMotion: "reduce" });
    const page = await ctx.newPage(); await page.goto(BASE); await page.waitForTimeout(1800);
    const bad = await page.evaluate(() => [...document.querySelectorAll(".sec-head, .index-row, .case, .tool-group")].filter(e => parseFloat(getComputedStyle(e).opacity) < 1).length);
    report("reduced motion", "en", bad ? [{ rule: "reveal", msg: `${bad} elements hidden with prefers-reduced-motion` }] : []);
    await ctx.close();
  }
  await browser.close();
  console.log(total ? `\n${total} violation(s)` : "\nall rules pass");
  process.exit(total ? 1 : 0);
})();
