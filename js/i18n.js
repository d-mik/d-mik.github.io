/* Language switch: EN (default), DE.
   Texts live in `dict`; elements opt in with data-i18n (text) and
   data-i18n-aria (aria-label). The choice is remembered per browser. */
(function () {
  var dict = {
    en: {
      hero_h1: "From concept|to production.",
      hero_lead: "Designs for international and/or retail brands, from the first idea to the production files.",
      about_who_h: "Who I work with",
      about_who: "International retail and consumer brands, among them L’Oréal, VICHY, La Roche-Posay, NIVEA and Royal Canin, as well as agencies, fabricators and in-house marketing teams.",
      about_how_h: "How I work",
      about_how: "I start from the brief and the shelf, build the concept in 2D and 3D, and finish with files a fabricator can produce without questions: materials, print specifications, handover. Blender and AI-assisted production shorten the route, not the standard.",
      svc_1: "Branding", svc_2: "Graphic design", svc_3: "3D visualization", svc_4: "Trade fair design", svc_5: "POS & retail concepts",
      svc_6: "Print production", svc_7: "Packaging", svc_8: "Signage", svc_9: "Motion design", svc_10: "AI visuals", svc_11: "Workflow automation",
      links_title: "Links", foot_imprint: "Imprint", foot_privacy: "Privacy",
      title: "Danylo Mikhnievych · Portfolio",
      meta_desc: "Danylo Mikhnievych: senior graphic and 3D designer. Branding, print, POS, trade fair design, motion and AI-assisted visuals.",
      nav_work: "Portfolio", nav_about: "About", nav_services: "Services", nav_contact: "Contact",
      work_title: "Portfolio", work_unit: "projects", files_label: "files", viewer_close: "Close", viewer_prev: "Previous", viewer_next: "Next",
      ph_aria: "Project cover placeholder", ph_16_9: "Cover 16:9", ph_4_5: "Cover 4:5", ph_16_10: "Cover 16:10",
      proj1_title: "Trade fair booth design",
      proj1_desc: "3D model, renders, flythrough video, ISO production drawings and print-ready graphics.",
      proj2_title: "3D product animation", proj2_desc: "Animated 3D product visualization.",
      proj3_title: "App UI kit", proj3_desc: "UI kit for an app, a self-initiated project.",
      proj4_title: "Promo video", proj4_desc: "Promo video, a self-initiated project.",
      about_title: "About", portrait_alt: "Portrait of Danylo Mikhnievych in a spacesuit", portrait_caption: "🠁 This is me 🠁",
      contact_title: "Contact", get_in_touch: "Get in touch",
      contact_line: "Have a project in mind? Get in touch.",
      location_text: "01662 Meissen, DE",
    },
    de: {
      hero_h1: "Vom Konzept|bis zur Produktion.",
      hero_lead: "Design für internationale und/oder Retail-Marken, von der ersten Idee bis zu den Produktionsdateien.",
      about_who_h: "Mit wem ich arbeite",
      about_who: "Internationale Retail- und Konsumgütermarken, darunter L’Oréal, VICHY, La Roche-Posay, NIVEA und Royal Canin, sowie Agenturen, Werbetechniker und interne Marketingteams.",
      about_how_h: "Wie ich arbeite",
      about_how: "Ich beginne beim Briefing und beim Regal, entwickle das Konzept in 2D und 3D und liefere Dateien, die ein Werbetechniker ohne Rückfragen fertigen kann: Materialien, Druckspezifikationen, Übergabe. Blender und KI-gestützte Produktion verkürzen den Weg, nicht den Anspruch.",
      svc_1: "Branding", svc_2: "Grafikdesign", svc_3: "3D-Visualisierung", svc_4: "Messedesign", svc_5: "POS- & Retail-Konzepte",
      svc_6: "Druckproduktion", svc_7: "Verpackung", svc_8: "Beschilderung", svc_9: "Motion-Design", svc_10: "KI-Visuals", svc_11: "Workflow-Automatisierung",
      links_title: "Links", foot_imprint: "Impressum", foot_privacy: "Datenschutz",
      title: "Danylo Mikhnievych · Portfolio",
      meta_desc: "Danylo Mikhnievych: Senior Grafik- und 3D-Designer. Branding, Print, POS, Messedesign, Motion und KI-gestützte Visuals.",
      nav_work: "Portfolio", nav_about: "Über mich", nav_services: "Leistungen", nav_contact: "Kontakt",
      work_title: "Portfolio", work_unit: "Projekte", files_label: "Dateien", viewer_close: "Schließen", viewer_prev: "Zurück", viewer_next: "Weiter",
      ph_aria: "Platzhalter für Projektcover", ph_16_9: "Cover 16:9", ph_4_5: "Cover 4:5", ph_16_10: "Cover 16:10",
      proj1_title: "Messestand-Design",
      proj1_desc: "3D-Modell, Renderings, Kameraflug-Video, ISO-Fertigungszeichnungen und druckfertige Grafiken.",
      proj2_title: "3D-Produktanimation", proj2_desc: "Animierte 3D-Produktvisualisierung.",
      proj3_title: "App-UI-Kit", proj3_desc: "UI-Kit für eine App, ein eigenes Projekt.",
      proj4_title: "Promo-Video", proj4_desc: "Promo-Video, ein eigenes Projekt.",
      about_title: "Über mich", portrait_alt: "Porträt von Danylo Mikhnievych im Raumanzug", portrait_caption: "🠁 Das bin ich 🠁",
      contact_title: "Kontakt", get_in_touch: "Kontakt aufnehmen",
      contact_line: "Sie haben ein Projekt im Kopf? Schreiben Sie mir.",
      location_text: "01662 Meißen, DE",
    }
  };

  var supported = ["en", "de"];

  /* Lookup for other scripts (the contact form) in the current language */
  window.siteText = function (key) {
    var t = dict[document.documentElement.lang] || dict.en;
    return t[key] !== undefined ? t[key] : key;
  };

  function read() {
    try { return localStorage.getItem("lang"); } catch (e) { return null; }
  }
  function write(lang) {
    try { localStorage.setItem("lang", lang); } catch (e) { /* private mode: ignore */ }
  }

  function apply(lang) {
    var t = dict[lang];
    document.documentElement.lang = lang;
    document.title = t.title;

    document.querySelectorAll("[data-i18n]").forEach(function (el) {
      var key = el.getAttribute("data-i18n");
      if (t[key] === undefined) return;
      if (el.hasAttribute("data-i18n-lines")) {
        /* Headline set in meaningful lines ("|" separates them); --chars sizes it to the longest */
        var lines = t[key].split("|");
        el.textContent = "";
        lines.forEach(function (line) {
          var span = document.createElement("span");
          span.textContent = line;
          el.appendChild(span);
          el.appendChild(document.createTextNode(" "));
        });
        el.style.setProperty("--chars", Math.max.apply(null, lines.map(function (l) { return l.length; })));
      } else {
        el.textContent = t[key];
      }
    });
    /* Widow guard: the last two words of a paragraph never split across lines */
    document.querySelectorAll("p[data-i18n]").forEach(function (p) {
      p.textContent = p.textContent.replace(/\s+(\S+)\s*$/, "\u00a0$1");
    });
    document.querySelectorAll("[data-i18n-placeholder]").forEach(function (el) {
      var key = el.getAttribute("data-i18n-placeholder");
      if (t[key] !== undefined) el.setAttribute("placeholder", t[key]);
    });
    document.querySelectorAll("[data-i18n-content]").forEach(function (el) {
      var key = el.getAttribute("data-i18n-content");
      if (t[key] !== undefined) el.setAttribute("content", t[key]);
    });
    document.querySelectorAll("[data-i18n-alt]").forEach(function (el) {
      var key = el.getAttribute("data-i18n-alt");
      if (t[key] !== undefined) el.setAttribute("alt", t[key]);
    });
    document.querySelectorAll("[data-i18n-aria]").forEach(function (el) {
      var key = el.getAttribute("data-i18n-aria");
      if (t[key] !== undefined) el.setAttribute("aria-label", t[key]);
    });
    document.querySelectorAll("[data-lang]").forEach(function (btn) {
      btn.setAttribute("aria-pressed", btn.getAttribute("data-lang") === lang ? "true" : "false");
    });
  }

  function init() {
    var saved = read();
    var lang = supported.indexOf(saved) !== -1 ? saved : "en";
    apply(lang);

    document.querySelectorAll("[data-lang]").forEach(function (btn) {
      btn.addEventListener("click", function () {
        var next = btn.getAttribute("data-lang");
        write(next);
        apply(next);
      });
    });
  }

  if (document.readyState === "loading") {
    document.addEventListener("DOMContentLoaded", init);
  } else {
    init();
  }
})();
