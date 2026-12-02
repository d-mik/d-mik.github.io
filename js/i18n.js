/* Language switch: EN (default) and DE. All interface texts live in `dict`; elements opt in with
   data-i18n (text), data-i18n-alt, data-i18n-aria, data-i18n-content. A headline with
   data-i18n-lines is set in its own lines ("|" separates them). Texts that come from the data files
   (data/*.json) carry their own { en, de } pairs and are rendered by js/render.js, which listens for
   the "langchange" event fired here. The choice is remembered per browser. */
(function () {
  var dict = {
    en: {
      title: "Danylo Mikhnievych · Creative Design, Real Experience, 3D Production",
      meta_desc: "Danylo Mikhnievych: senior creative professional with 15 years of experience in brand communication, retail environments, 3D visualization and production-ready design. Based in Germany.",
      skip: "Skip to content",
      nav_menu: "Menu", nav_expertise: "Expertise", nav_cases: "Case Studies", nav_portfolio: "Portfolio", nav_about: "About", nav_contact: "Contact",
      hero_h1: "Creative Design.|Real Experience.|3D Production.",
      hero_loc_l: "Based in", hero_loc_v: "Germany", hero_exp_l: "Experience", hero_exp_v: "15 years", hero_lang_l: "Languages", hero_lang_v: "EN / DE",
      hero_lead: "Senior creative professional with 15 years of experience in brand communication, retail environments, 3D visualization and production-ready design.",
      exp_title: "Expertise", exp_unit: "fields",
      exp_lead: "One profile across creative design, marketing understanding, brand communication, retail experience, production knowledge and technology.",
      cases_title: "Selected case studies", cases_unit: "projects",
      cases_lead: "From the task to the finished work: what the problem was, what I was responsible for and how it was solved.",
      case_client: "Client", case_category: "Category",
      case_challenge: "Challenge", case_role: "My role", case_approach: "Creative approach", case_execution: "Final execution", case_results: "Results",
      case_visual: "Visual", case_tba: "Content follows.",
      port_title: "Portfolio archive", work_unit: "categories",
      port_lead: "Individual design works by category. Open a folder, draw out a picture.",
      cat_print_pos: "Print & POS", cat_3d_motion: "3D & Motion", cat_exhibitions_events: "Exhibitions & Events", cat_other_projects: "Other projects",
      files_label: "files", folder_back: "Back",
      about_title: "About & experience", about_meta: "15 years",
      portrait_alt: "Portrait of Danylo Mikhnievych in a spacesuit", portrait_caption: "🠁 This is me 🠁",
      about_lead: "Senior creative professional with a background in graphic design, marketing and retail design. I work with international brands such as L’Oréal, VICHY, La Roche-Posay, NIVEA and Royal Canin, and I take responsibility for complex creative tasks from the first idea to the production file.",
      fact_1: "15 years of professional experience", fact_2: "Graphic design, marketing and retail design", fact_3: "International brands",
      fact_4: "Brand communication and visual marketing", fact_5: "Retail environments and POS implementation", fact_6: "Print production and technical preparation",
      fact_7: "3D visualization and creative production", fact_8: "Emerging technologies and AI-assisted workflows",
      tools_title: "Tools & technologies",
      contact_label: "Contact", contact_meta: "Germany", contact_title: "Let’s create something meaningful.",
      contact_mail: "E-mail", contact_loc: "Location", contact_loc_v: "01662 Meißen, Germany",
      foot_imprint: "Imprint", foot_privacy: "Privacy", foot_top: "Back to top", foot_home: "Home"
    },
    de: {
      title: "Danylo Mikhnievych · Kreatives Design, echte Erfahrung, 3D-Produktion",
      meta_desc: "Danylo Mikhnievych: Senior Creative mit 15 Jahren Erfahrung in Markenkommunikation, Retail-Umgebungen, 3D-Visualisierung und produktionsreifem Design. Standort Deutschland.",
      skip: "Zum Inhalt springen",
      nav_menu: "Menü", nav_expertise: "Expertise", nav_cases: "Case Studies", nav_portfolio: "Portfolio", nav_about: "Über mich", nav_contact: "Kontakt",
      hero_h1: "Kreatives Design.|Echte Erfahrung.|3D-Produktion.",
      hero_loc_l: "Standort", hero_loc_v: "Deutschland", hero_exp_l: "Erfahrung", hero_exp_v: "15 Jahre", hero_lang_l: "Sprachen", hero_lang_v: "EN / DE",
      hero_lead: "Senior Creative mit 15 Jahren Erfahrung in Markenkommunikation, Retail-Umgebungen, 3D-Visualisierung und produktionsreifem Design.",
      exp_title: "Expertise", exp_unit: "Felder",
      exp_lead: "Ein Profil zwischen kreativem Design, Marketingverständnis, Markenkommunikation, Retail-Erfahrung, Produktionswissen und Technologie.",
      cases_title: "Ausgewählte Case Studies", cases_unit: "Projekte",
      cases_lead: "Von der Aufgabe zur fertigen Arbeit: Was das Problem war, wofür ich verantwortlich war und wie es gelöst wurde.",
      case_client: "Kunde", case_category: "Kategorie",
      case_challenge: "Ausgangslage", case_role: "Meine Rolle", case_approach: "Kreativer Ansatz", case_execution: "Umsetzung", case_results: "Ergebnisse",
      case_visual: "Visual", case_tba: "Inhalt folgt.",
      port_title: "Portfolio-Archiv", work_unit: "Kategorien",
      port_lead: "Einzelne Designarbeiten nach Kategorie. Ordner öffnen, Bild herausziehen.",
      cat_print_pos: "Print & POS", cat_3d_motion: "3D & Motion", cat_exhibitions_events: "Messen & Events", cat_other_projects: "Weitere Projekte",
      files_label: "Dateien", folder_back: "Zurück",
      about_title: "Über mich & Erfahrung", about_meta: "15 Jahre",
      portrait_alt: "Porträt von Danylo Mikhnievych im Raumanzug", portrait_caption: "🠁 Das bin ich 🠁",
      about_lead: "Senior Creative mit Hintergrund in Grafikdesign, Marketing und Retail Design. Ich arbeite für internationale Marken wie L’Oréal, VICHY, La Roche-Posay, NIVEA und Royal Canin und übernehme Verantwortung für komplexe kreative Aufgaben, von der ersten Idee bis zur Produktionsdatei.",
      fact_1: "15 Jahre Berufserfahrung", fact_2: "Grafikdesign, Marketing und Retail Design", fact_3: "Internationale Marken",
      fact_4: "Markenkommunikation und visuelles Marketing", fact_5: "Retail-Umgebungen und POS-Umsetzung", fact_6: "Druckproduktion und Druckvorstufe",
      fact_7: "3D-Visualisierung und kreative Produktion", fact_8: "Neue Technologien und KI-gestützte Workflows",
      tools_title: "Tools & Technologien",
      contact_label: "Kontakt", contact_meta: "Deutschland", contact_title: "Lassen Sie uns etwas Bedeutungsvolles schaffen.",
      contact_mail: "E-Mail", contact_loc: "Standort", contact_loc_v: "01662 Meißen, Deutschland",
      foot_imprint: "Impressum", foot_privacy: "Datenschutz", foot_top: "Nach oben", foot_home: "Start"
    }
  };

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
    var t = dict[lang];
    document.documentElement.lang = lang;
    if (!document.body.hasAttribute("data-own-title")) document.title = t.title;
    document.querySelectorAll("[data-i18n]").forEach(function (el) {
      var key = el.getAttribute("data-i18n");
      if (t[key] === undefined) return;
      if (el.hasAttribute("data-i18n-lines")) setLines(el, t[key]);
      else el.textContent = /^(P|LI|DD)$/.test(el.tagName) ? widow(t[key]) : t[key];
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

  function init() {
    var saved = read();
    apply(supported.indexOf(saved) !== -1 ? saved : "en");
    document.querySelectorAll("[data-lang]").forEach(function (btn) {
      btn.addEventListener("click", function () { var next = btn.getAttribute("data-lang"); write(next); apply(next); });
    });
  }

  if (document.readyState === "loading") document.addEventListener("DOMContentLoaded", init);
  else init();
})();
