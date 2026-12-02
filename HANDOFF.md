# Handoff: portfolio of Danylo Mikhnievych

Live: https://d-mik.github.io  |  Repo: d-mik/d-mik.github.io (branch `main`, GitHub Pages from root)
Old repo dangerArrow/dangerArrow only redirects here. Work only in this repo.

## Structure (one page, EN default, DE via switch)
- Top bar (fixed, `body > .site-header`): About / Portfolio / Contact, EN/DE. Vertical name `.brand` pinned right.
- Hero: red headline + grey subline on the left, interactive 3D (`#hero3d`, Three.js, `assets/scoutcraft.glb`, Draco) on the right. No buttons, no clients line, no city.
- About: astronaut cut-out (`assets/portrait.webp`, scan line + name on hover) left; text, 3 facts, 6 name-only service blobs right.
- Portfolio: 4 placeholder cards (grey covers). Real works and case studies pending from the owner.
- Contact: e-mail, LinkedIn, "01662 Meissen, DE" (DE: Meißen) + one-field form via FormSubmit (needs one-time activation e-mail confirmed by the owner).

## Marquee strip (first screen, bottom)
- Fed only by `assets/marquee/` (see its README): drop images in, commit, it follows after the next publish.
- GitHub Pages builds with Jekyll (the `.nojekyll` file was removed on purpose): `assets/marquee/list.txt` is a Liquid template that lists the folder, `js/marquee.js` reads it. `_config.yml` keeps tools/ and the docs out of the published site.
- Empty folder = coloured placeholder tiles. Drag with finger or mouse; vertical scroll still works on touch.
- Checks: `tools/audit.js` (layout rules, run with a local `python3 -m http.server 8123`).

## Portfolio folders
- `js/folders.js` + the Folders block in `css/style.css`: a 3D scene per project (328 x 276 unit scaled to the column with `--k`), frosted fluted-glass pocket, cards at different depths. Reference: the owner's own web component (white look kept as the first folder; ink, red, sand follow the site).
- Click folder = forward (page steps back, `inert` on the rest); click card = drawn out above the folder; click outside = picture back, again = folder back; Esc, arrows, dots work. No full-screen viewer.
- Projects come from `assets/projects/<folder>/` (Jekyll-generated `list.txt`); demo folders until then.

## Files
index.html, css/style.css, js/i18n.js (all EN/DE texts), js/hero3d.js, js/nav.js (menu scroll, reload to top, no #hash), js/reveal.js (scan + current menu item), js/contact-form.js, fonts/ (Dina Chaumont Display OTF), assets/.
CSS/JS links carry `?v=YYYYMMDDHHMM`: bump it in index.html on every change (cache).

## Decisions and rules from the owner
- Palette from reference: warm paper, near-black, one red (hsl 0 72% 47%). Headings Dina Chaumont Display, text Instrument Sans. Five-step fluid type scale.
- No "open to relocation", no phone number, no Russian version. Covers run edge to edge on phones. Sections fit the screen; scroll-snap.
- Services: name-only blobs, no icons. Contact icons: Solar Duotone (CC BY 4.0, credited in footer).
- Ship: tight fit with ~20% margin, no big empty space above/below, especially on phones.

## Open items
1. Real portfolio covers and 2-3 case studies.
2. Replace the test ship later with the final model (set `data-model` on `#hero3d`).
3. Activate the contact form; consider Impressum + Datenschutz (Germany).
4. Dina OTF files are served as web fonts: check the vendor EULA (WOFF2 preferred).
5. Optional: entrance animations, copy pass.
6. Delete the old repo dangerArrow/dangerArrow in GitHub settings (phone number remains in its history).

## Checks used
Playwright (Chromium at /opt/pw-browsers/chromium, NODE_PATH=$(npm root -g)); measure overflow, contrast, fit at 2560x1440 ... 360x740 and 844x390.
