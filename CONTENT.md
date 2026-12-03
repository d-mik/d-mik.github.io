# Site content map · d-mik.github.io

Text map of the whole site from top to bottom: which block holds which information, texts, images, and what opens on click.
This file is a working draft for editing content. It is not published (excluded in `_config.yml`).

**Status markers**
- `[OK]` real content, ready
- `[PH]` placeholder, must be replaced with real content
- `[CONFIRM]` real text, but the fact must be confirmed by the owner
- `[MISSING]` nothing there yet

**Where texts live** (for later transfer of edits)
- interface texts: `js/i18n.js` (EN + DE)
- expertise list: `data/expertise.json`
- tools: `data/tools.json`
- case studies: `data/cases.json`
- legal pages: `impressum.html`, `datenschutz.html`

---

## 0. Site map

```
d-mik.github.io/                    one long page, 6 sections + header + footer
├── #top        01 Hero
├── #expertise  02 Expertise
├── #cases      03 Selected case studies
├── #portfolio  04 Portfolio archive      (folders open on the page)
├── #about      05 About & experience + Tools
├── #contact    06 Contact
│
├── impressum.html                  separate page, linked in the footer
├── datenschutz.html                separate page, linked in the footer
│
├── viewer/                         separate page, NOT linked anywhere (3D test viewer)
└── backup/                         old site, NOT linked, hidden from search (noindex)
```

### What opens and what does not

| Element | Opens? | How |
|---|---|---|
| Menu items (header) | scrolls | smooth scroll to a section on the same page, no new page |
| Menu on phone (< 861 px) | yes | "Menu" button opens the list of links over the page |
| EN / DE switch | switches | all texts change in place, choice is remembered |
| Hero 3D ship | no | rotates by itself, no click action |
| Marquee strip (hero) | no | can be dragged left and right, no click action |
| Expertise rows | no | static list |
| Case studies | no | full text is shown at once, there is no separate case page |
| Portfolio category tabs | yes | scroll to the folder and open it |
| Portfolio folder | yes | comes forward over the page, the rest is dimmed, "Back" button appears |
| Card inside an open folder | yes | picture is drawn out above the folder; closes by click outside or Escape |
| Portrait (About) | no | scan line animation only |
| Tools | no | static list |
| E-mail | yes | opens the mail program |
| LinkedIn | yes | opens in a new tab |
| Imprint / Privacy (footer) | yes | separate pages |
| Back to top (footer) | scrolls | to the hero |

---

## Header (fixed, always visible)

- **Brand (left):** `Danylo Mikhnievych` → link to top
- **Navigation:**

| EN | DE |
|---|---|
| Expertise | Expertise |
| Case Studies | Case Studies |
| Portfolio | Portfolio |
| About | Über mich |
| Contact | Kontakt |

- **Phone button:** EN `Menu` / DE `Menü`
- **Language switch:** `EN` `DE`

---

## 01 Hero `#top`

**Headline** (3 lines) `[OK]`
- EN: Creative Design. / Real Experience. / 3D Production.
- DE: Kreatives Design. / Echte Erfahrung. / 3D-Produktion.

**Facts** (3 pairs label / value) `[OK]`

| EN | DE |
|---|---|
| Based in · Germany | Standort · Deutschland |
| Experience · 15 years | Erfahrung · 15 Jahre |
| Languages · EN / DE | Sprachen · EN / DE |

**Lead text** `[OK]`
- EN: Senior creative professional with 15 years of experience in brand communication, retail environments, 3D visualization and production-ready design.
- DE: Senior Creative mit 15 Jahren Erfahrung in Markenkommunikation, Retail-Umgebungen, 3D-Visualisierung und produktionsreifem Design.

**3D object** `[PH]`
- file: `assets/scoutcraft.glb` (test spaceship, 1.2 MB)
- to replace: own 3D model

**Marquee strip** (bottom of the hero, endless, draggable) `[PH]`
- now: 16 colored placeholder tiles
- source for real images: folder `assets/marquee/` (images appear automatically)
- images: `[MISSING]`

---

## 02 Expertise `#expertise`

**Section head:** `02` · EN `Expertise` / DE `Expertise` · counter `11 fields` / `11 Felder`

**Lead** `[OK]`
- EN: One profile across creative design, marketing understanding, brand communication, retail experience, production knowledge and technology.
- DE: Ein Profil zwischen kreativem Design, Marketingverständnis, Markenkommunikation, Retail-Erfahrung, Produktionswissen und Technologie.

**List** (number · name · note)

| # | EN name | EN note | DE name | DE note | Status |
|---|---|---|---|---|---|
| 01 | Brand & Graphic Design | Branding, graphic design | Marken- & Grafikdesign | Branding, Grafikdesign | `[OK]` |
| 02 | Marketing & Communication | Brand communication, visual marketing | Marketing & Kommunikation | Markenkommunikation, visuelles Marketing | `[CONFIRM]` |
| 03 | Retail & POS | Retail environments, POS concepts and implementation | Retail Design & POS-Gestaltung | Retail-Umgebungen, POS-Konzepte und Umsetzung | `[OK]` |
| 04 | Spatial & Exhibition Design | Trade fair design, exhibition booths | Messe- und Ausstellungsdesign | Messedesign, Messestände | `[OK]` |
| 05 | Packaging & Print Production | Packaging, signage, print specifications, handover to fabricators | Verpackung & Druckproduktion | Verpackung, Werbetechnik, Druckvorstufe, Produktionsdaten, Übergabe an Hersteller | `[OK]` |
| 06 | Digital Design | UI kits, digital layouts | Digitales Design | UI-Kits, digitale Layouts | `[CONFIRM]` |
| 07 | 3D Visualization | Blender, renders, flythrough video | 3D-Visualisierung | Blender, Renderings, Kameraflug-Video | `[OK]` |
| 08 | Motion Design | After Effects, 3D animation | Motion Design | After Effects, 3D-Animation | `[OK]` |
| 09 | Creative Direction | From the first idea to the production file | Creative Direction | Von der ersten Idee bis zur Produktionsdatei | `[CONFIRM]` |
| 10 | AI-Assisted Creative Production | AI visuals, ComfyUI, generative workflows | KI-gestützte Kreativproduktion | KI-Visuals, ComfyUI, generative Workflows | `[OK]` |
| 11 | Workflow Automation | Automating production workflows, n8n | Workflow-Automatisierung | Automatisierung von Produktionsabläufen, n8n | `[OK]` |

Images: none.

---

## 03 Selected case studies `#cases`

**Section head:** `03` · EN `Selected case studies` / DE `Ausgewählte Case Studies` · counter `03 projects` / `03 Projekte`

**Lead** `[OK]`
- EN: From the task to the finished work: what the problem was, what I was responsible for and how it was solved.
- DE: Von der Aufgabe zur fertigen Arbeit: Was das Problem war, wofür ich verantwortlich war und wie es gelöst wurde.

**Structure of every case** (same for all three, shown fully, does not open)
1. Number + title
2. Client · Category
3. Main visual 16:9
4. Challenge / My role / Creative approach / Final execution
5. Results: 2 images (3:2 and 4:5)

Empty fields show EN `Content follows.` / DE `Inhalt folgt.`
Images folder: `assets/cases/` · images: `[MISSING]` (all 9 are gray placeholders "Visual 01-03")

### Case 01 · Trade fair booth design / Messestand-Design

| Field | EN | DE | Status |
|---|---|---|---|
| Client | | | `[MISSING]` |
| Category | Exhibitions & Events | Messen & Events | `[OK]` |
| Challenge | | | `[MISSING]` |
| My role | | | `[MISSING]` |
| Creative approach | | | `[MISSING]` |
| Final execution | 3D model, renders, flythrough video, ISO production drawings and print-ready graphics. | 3D-Modell, Renderings, Kameraflug-Video, ISO-Fertigungszeichnungen und druckfertige Grafiken. | `[OK]` |
| Main visual 16:9 | | | `[MISSING]` |
| Result image 3:2 | | | `[MISSING]` |
| Result image 4:5 | | | `[MISSING]` |

### Case 02 · 3D product animation / 3D-Produktanimation

| Field | EN | DE | Status |
|---|---|---|---|
| Client | | | `[MISSING]` |
| Category | 3D & Motion | 3D & Motion | `[OK]` |
| Challenge | | | `[MISSING]` |
| My role | | | `[MISSING]` |
| Creative approach | | | `[MISSING]` |
| Final execution | Animated 3D product visualization. | Animierte 3D-Produktvisualisierung. | `[OK]` |
| Main visual 16:9 | | | `[MISSING]` |
| Result image 3:2 | | | `[MISSING]` |
| Result image 4:5 | | | `[MISSING]` |

### Case 03 · Retail & POS project / Retail- & POS-Projekt

| Field | EN | DE | Status |
|---|---|---|---|
| Client | | | `[MISSING]` |
| Category | Print & POS | Print & POS | `[OK]` |
| Challenge | | | `[MISSING]` |
| My role | | | `[MISSING]` |
| Creative approach | | | `[MISSING]` |
| Final execution | | | `[MISSING]` |
| Main visual 16:9 | | | `[MISSING]` |
| Result image 3:2 | | | `[MISSING]` |
| Result image 4:5 | | | `[MISSING]` |

---

## 04 Portfolio archive `#portfolio`

**Section head:** `04` · EN `Portfolio archive` / DE `Portfolio-Archiv` · counter `04 categories` / `04 Kategorien`

**Lead** `[OK]`
- EN: Individual design works by category. Open a folder, draw out a picture.
- DE: Einzelne Designarbeiten nach Kategorie. Ordner öffnen, Bild herausziehen.

**Category tabs** (click → folder opens): the same 4 names as the folders below.

**Folders** (2 per row, 1 on phones). Each folder: name top-left, file counter (`N files` / `N Dateien`), 4-6 cards inside.
Open folder: "Back" button (EN `Back` / DE `Zurück`), click on a card draws the picture out.

| # | EN | DE | Image folder | Status |
|---|---|---|---|---|
| 1 | Print & POS | Print & POS | `assets/portfolio/01-print-pos/` | `[PH]` |
| 2 | 3D & Motion | 3D & Motion | `assets/portfolio/02-3d-motion/` | `[PH]` |
| 3 | Exhibitions & Events | Messen & Events | `assets/portfolio/03-exhibitions-events/` | `[PH]` |
| 4 | Other projects | Weitere Projekte | `assets/portfolio/04-other-projects/` | `[PH]` |

**What the folders show now** (demo cards with abstract pictures and invented file names; counters are invented too)
- Print & POS (5): flyer_series.jpg, pos_display.png, shelf_talker.jpg, packaging_a.png, catalogue_cover.jpg
- 3D & Motion (4): turntable_v2.jpg, lighting_study.png, material_pass.jpg, final_frame.jpg
- Exhibitions & Events (6): booth_render.jpg, floorplan_iso.jpg, flythrough_01.jpg, stand_detail.png, signage_layout.jpg, event_visual.jpg
- Other projects (5): app_ui_kit.png, promo_frame.jpg, poster_study.png, identity_sketch.jpg, motion_test.jpg

Real images: `[MISSING]`. As soon as images are put into a category folder, the demo cards of that folder disappear; the card name is taken from the file name.

---

## 05 About & experience `#about`

**Section head:** `05` · EN `About & experience` / DE `Über mich & Erfahrung` · meta `15 years` / `15 Jahre`

**Portrait** `[OK]`
- file: `assets/portrait.webp` (portrait in a spacesuit)
- alt EN: Portrait of Danylo Mikhnievych in a spacesuit
- alt DE: Porträt von Danylo Mikhnievych im Raumanzug
- caption EN: 🠁 This is me 🠁 / DE: 🠁 Das bin ich 🠁

**About text** `[OK]` (brands named openly, as agreed)
- EN: Senior creative professional with a background in graphic design, marketing and retail design. I work with international brands such as L’Oréal, VICHY, La Roche-Posay, NIVEA and Royal Canin, and I take responsibility for complex creative tasks from the first idea to the production file.
- DE: Senior Creative mit Hintergrund in Grafikdesign, Marketing und Retail Design. Ich arbeite für internationale Marken wie L’Oréal, VICHY, La Roche-Posay, NIVEA und Royal Canin und übernehme Verantwortung für komplexe kreative Aufgaben, von der ersten Idee bis zur Produktionsdatei.

**Facts list** `[OK]`

| # | EN | DE |
|---|---|---|
| 1 | 15 years of professional experience | 15 Jahre Berufserfahrung |
| 2 | Graphic design, marketing and retail design | Grafikdesign, Marketing und Retail Design |
| 3 | International brands | Internationale Marken |
| 4 | Brand communication and visual marketing | Markenkommunikation und visuelles Marketing |
| 5 | Retail environments and POS implementation | Retail-Umgebungen und POS-Umsetzung |
| 6 | Print production and technical preparation | Druckproduktion und Druckvorstufe |
| 7 | 3D visualization and creative production | 3D-Visualisierung und kreative Produktion |
| 8 | Emerging technologies and AI-assisted workflows | Neue Technologien und KI-gestützte Workflows |

### Tools & technologies (subsection) · DE `Tools & Technologien`

Text only, no icons. Grouping `[CONFIRM]`.

| Group EN / DE | Tools |
|---|---|
| Design & Graphics / Design & Grafik | Illustrator, Photoshop, InDesign, Affinity, Figma, Creative Cloud |
| 3D & Motion / 3D & Motion | Blender, After Effects, Media Encoder, HyperFrames |
| AI & Creative Tools / KI & Kreativtools | ComfyUI, Claude, ChatGPT, Gemini, LM Studio, Hermes |
| Automation & Development / Automatisierung & Entwicklung | n8n, VS Code, Xcode, Figxit |

---

## 06 Contact `#contact`

**Section head:** `06` · EN `Contact` / DE `Kontakt` · meta `Germany` / `Deutschland`

**Headline** `[OK]`
- EN: Let’s create something meaningful.
- DE: Lassen Sie uns etwas Bedeutungsvolles schaffen.

**Contact list** `[OK]`

| Label EN / DE | Value | Action |
|---|---|---|
| E-mail / E-Mail | d.mikhnievych@gmail.com | opens mail |
| LinkedIn | linkedin.com/in/danylo-mikhnievych | new tab |
| Location / Standort | 01662 Meißen, Germany / Deutschland | none |

---

## Footer

- `© 2026 Danylo Mikhnievych`
- links: EN `Imprint` · `Privacy` · `Back to top` / DE `Impressum` · `Datenschutz` · `Nach oben`

---

## Separate page · Imprint `impressum.html`

Header: brand + EN/DE switch. Footer: `Home`, `Imprint`, `Privacy`. Images: none. Hidden from search (noindex).

| Block | EN | DE | Status |
|---|---|---|---|
| Title | Imprint | Impressum | `[OK]` |
| Note | Information pursuant to § 5 DDG. Draft template: the highlighted fields must be completed and the text reviewed before publication. | Angaben gemäß § 5 DDG. Entwurf: Die markierten Felder müssen ergänzt und der Text vor der Veröffentlichung geprüft werden. | `[PH]` remove "Draft" |
| Provider | Danylo Mikhnievych, [street and number], 01662 Meissen, Germany | Danylo Mikhnievych, [Straße und Hausnummer], 01662 Meißen, Deutschland | `[MISSING]` street |
| Contact | E-mail: d.mikhnievych@gmail.com | E-Mail: d.mikhnievych@gmail.com | `[OK]` |
| VAT ID | [VAT ID pursuant to § 27a UStG, if available] | [USt-IdNr. gemäß § 27a UStG, falls vorhanden] | `[MISSING]` or delete the block |
| Liability for content and links | The content of this site is prepared with care. No liability is assumed for the accuracy of the content or for the content of external websites linked from here. | Die Inhalte dieser Seite werden mit Sorgfalt erstellt. Für die Richtigkeit der Inhalte sowie für die Inhalte verlinkter externer Seiten wird keine Haftung übernommen. | `[OK]` |
| Copyright | All works, images and texts on this site are protected by copyright. Reproduction requires written permission. | Alle Werke, Bilder und Texte auf dieser Seite unterliegen dem Urheberrecht. Eine Vervielfältigung bedarf der schriftlichen Zustimmung. | `[OK]` |

---

## Separate page · Privacy `datenschutz.html`

Same header and footer as Imprint. Images: none. Hidden from search (noindex).

| Block | EN | DE | Status |
|---|---|---|---|
| Title | Privacy | Datenschutz | `[OK]` |
| Note | Draft template: to be reviewed before publication. | Entwurf: vor der Veröffentlichung zu prüfen. | `[PH]` remove |
| Controller | Danylo Mikhnievych, 01662 Meissen, Germany, d.mikhnievych@gmail.com | Danylo Mikhnievych, 01662 Meißen, Deutschland, d.mikhnievych@gmail.com | `[OK]` |
| Hosting | This site is hosted on GitHub Pages (GitHub Inc., USA). When the site is opened, the host processes technical data such as the IP address in server logs. | Diese Seite wird bei GitHub Pages (GitHub Inc., USA) gehostet. Beim Aufruf verarbeitet der Host technische Daten wie die IP-Adresse in Server-Logfiles. | `[OK]` |
| Fonts and scripts | Fonts, scripts and the 3D library are served from this site, not from third parties: no data is sent to external providers when the page is displayed (apart from the hosting provider named above). | Schriften, Skripte und die 3D-Bibliothek werden von dieser Seite selbst ausgeliefert, nicht von Dritten: Beim Aufruf der Seite werden keine Daten an externe Anbieter übertragen (abgesehen vom oben genannten Hosting-Anbieter). | `[OK]` |
| Local storage | Your language choice is stored in your browser. No tracking or advertising cookies are used. | Ihre Sprachauswahl wird in Ihrem Browser gespeichert. Es werden keine Tracking- oder Werbe-Cookies verwendet. | `[OK]` |
| Your rights | You have the right of access, rectification, erasure, restriction, objection and data portability, and the right to complain to a supervisory authority. | Sie haben das Recht auf Auskunft, Berichtigung, Löschung, Einschränkung, Widerspruch und Datenübertragbarkeit sowie das Recht auf Beschwerde bei einer Aufsichtsbehörde. | `[OK]` |

---

## Hidden pages (not linked from the site)

| Page | What it is | Status |
|---|---|---|
| `viewer/` | full-screen 3D viewer of the test ship; loads a library from an external CDN | decide: delete or keep |
| `backup/` | the old site before the redesign; hidden from search; loads Google Fonts and an external CDN | decide: keep or delete |

---

## Search and sharing (invisible on the page)

| Field | Text | Status |
|---|---|---|
| Browser tab EN | Danylo Mikhnievych · Creative Design, Real Experience, 3D Production | `[OK]` |
| Browser tab DE | Danylo Mikhnievych · Kreatives Design, echte Erfahrung, 3D-Produktion | `[OK]` |
| Google description EN | Danylo Mikhnievych: senior creative professional with 15 years of experience in brand communication, retail environments, 3D visualization and production-ready design. Based in Germany. | `[OK]` |
| Google description DE | Danylo Mikhnievych: Senior Creative mit 15 Jahren Erfahrung in Markenkommunikation, Retail-Umgebungen, 3D-Visualisierung und produktionsreifem Design. Standort Deutschland. | `[OK]` (Google sees only EN) |
| Share image | `assets/og-image.png` 1200×630 | `[OK]` |
| Browser icon | `favicon.svg` (old red design) | `[PH]` |

---

## Summary: what is missing

1. Images: marquee, 9 case images, 4 portfolio folders.
2. Case texts: client, challenge, role, approach (all 3 cases), execution (case 03).
3. Confirmation: expertise 02, 06, 09; tool grouping.
4. Imprint: street and number, VAT ID (or remove the block), remove "Draft" notes on both legal pages.
5. Own 3D model for the hero instead of the test ship.
6. New favicon.
