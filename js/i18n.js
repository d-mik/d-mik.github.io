/* Language switch: EN (default), DE.
   Texts live in `dict`; elements opt in with data-i18n (text) and
   data-i18n-aria (aria-label). The choice is remembered per browser. */
(function () {
  var dict = {
    en: {
      hero_h1: "From concept to production.",
      hero_lead: "Senior designer for international retail brands, from the first idea to the production file.",
      disc_1: "Graphic", disc_2: "3D", disc_3: "Branding", disc_4: "Print", disc_5: "POS", disc_6: "Trade fair", disc_7: "Video", disc_8: "Motion",
      tools_label: "Tools",
      about_who_h: "Who I work with",
      about_who: "International retail and consumer brands, among them L’Oréal, VICHY, La Roche-Posay, NIVEA and Royal Canin, as well as agencies, fabricators and in-house marketing teams.",
      about_how_h: "How I work",
      about_how: "I start from the brief and the shelf, build the concept in 2D and 3D, and finish with files a fabricator can produce without questions: materials, print specifications, handover. Blender and AI-assisted production shorten the route, not the standard.",
      svc_1: "Branding", svc_2: "Graphic design", svc_3: "3D visualization", svc_4: "Trade fair design", svc_5: "POS & retail concepts",
      svc_6: "Print production", svc_7: "Packaging", svc_8: "Signage", svc_9: "Motion design", svc_10: "AI visuals", svc_11: "Workflow automation",
      foot_imprint: "Imprint", foot_privacy: "Privacy",
      title: "Danylo Mikhnievych · Portfolio",
      meta_desc: "Danylo Mikhnievych: senior graphic and 3D designer. Branding, print, POS, trade fair design, motion and AI-assisted visuals.",
      nav_work: "Portfolio", nav_about: "About", nav_services: "Services", nav_contact: "Contact",
      work_title: "Portfolio", work_count: "04 projects",
      ph_aria: "Project cover placeholder", ph_16_9: "Cover 16:9", ph_4_5: "Cover 4:5", ph_16_10: "Cover 16:10",
      proj1_title: "Trade fair booth design",
      proj1_desc: "3D model, renders, flythrough video, ISO production drawings and print-ready graphics.",
      proj2_title: "3D product animation", proj2_desc: "Animated 3D product visualization.",
      proj3_title: "App UI kit", proj3_desc: "UI kit for an app, a self-initiated project.",
      proj4_title: "Promo video", proj4_desc: "Promo video, a self-initiated project.",
      about_title: "About", portrait_alt: "Portrait of Danylo Mikhnievych in a spacesuit", portrait_caption: "Danylo Mikhnievych 🠁",
      contact_title: "Contact", get_in_touch: "Get in touch",
      contact_line: "Have a project in mind? Get in touch.",
      inquiry_title: "Project inquiries",
      inquiry_text: "Describe the task, the deadline and your budget range.",
      location_text: "01662 Meissen, DE",
      form_label: "Leave your e-mail or phone and I’ll get back to you.",
      form_placeholder: "E-mail or phone", form_send: "Send",
      form_sending: "Sending…", form_ok: "Thanks, I’ll get back to you soon.",
      form_invalid: "Please enter an e-mail address or a phone number.",
      form_err: "Couldn’t send it right now. Please try again later."
    },
    de: {
      hero_h1: "Vom Konzept bis zur Produktion.",
      hero_lead: "Senior Designer für internationale Retail-Marken, von der ersten Idee bis zur Produktionsdatei.",
      disc_1: "Grafik", disc_2: "3D", disc_3: "Branding", disc_4: "Druck", disc_5: "POS", disc_6: "Messe", disc_7: "Video", disc_8: "Motion",
      tools_label: "Werkzeuge",
      about_who_h: "Mit wem ich arbeite",
      about_who: "Internationale Retail- und Konsumgütermarken, darunter L’Oréal, VICHY, La Roche-Posay, NIVEA und Royal Canin, sowie Agenturen, Werbetechniker und interne Marketingteams.",
      about_how_h: "Wie ich arbeite",
      about_how: "Ich beginne beim Briefing und beim Regal, entwickle das Konzept in 2D und 3D und liefere Dateien, die ein Werbetechniker ohne Rückfragen fertigen kann: Materialien, Druckspezifikationen, Übergabe. Blender und KI-gestützte Produktion verkürzen den Weg, nicht den Anspruch.",
      svc_1: "Branding", svc_2: "Grafikdesign", svc_3: "3D-Visualisierung", svc_4: "Messedesign", svc_5: "POS- & Retail-Konzepte",
      svc_6: "Druckproduktion", svc_7: "Verpackung", svc_8: "Beschilderung", svc_9: "Motion-Design", svc_10: "KI-Visuals", svc_11: "Workflow-Automatisierung",
      foot_imprint: "Impressum", foot_privacy: "Datenschutz",
      title: "Danylo Mikhnievych · Portfolio",
      meta_desc: "Danylo Mikhnievych: Senior Grafik- und 3D-Designer. Branding, Print, POS, Messedesign, Motion und KI-gestützte Visuals.",
      nav_work: "Portfolio", nav_about: "Über mich", nav_services: "Leistungen", nav_contact: "Kontakt",
      work_title: "Portfolio", work_count: "04 Projekte",
      ph_aria: "Platzhalter für Projektcover", ph_16_9: "Cover 16:9", ph_4_5: "Cover 4:5", ph_16_10: "Cover 16:10",
      proj1_title: "Messestand-Design",
      proj1_desc: "3D-Modell, Renderings, Kameraflug-Video, ISO-Fertigungszeichnungen und druckfertige Grafiken.",
      proj2_title: "3D-Produktanimation", proj2_desc: "Animierte 3D-Produktvisualisierung.",
      proj3_title: "App-UI-Kit", proj3_desc: "UI-Kit für eine App, ein eigenes Projekt.",
      proj4_title: "Promo-Video", proj4_desc: "Promo-Video, ein eigenes Projekt.",
      about_title: "Über mich", portrait_alt: "Porträt von Danylo Mikhnievych im Raumanzug", portrait_caption: "Danylo Mikhnievych 🠁",
      contact_title: "Kontakt", get_in_touch: "Kontakt aufnehmen",
      contact_line: "Sie haben ein Projekt im Kopf? Schreiben Sie mir.",
      inquiry_title: "Projektanfragen",
      inquiry_text: "Beschreiben Sie Aufgabe, Termin und Budgetrahmen.",
      location_text: "01662 Meißen, DE",
      form_label: "Hinterlassen Sie Ihre E-Mail oder Telefonnummer, ich melde mich.",
      form_placeholder: "E-Mail oder Telefon", form_send: "Senden",
      form_sending: "Wird gesendet…", form_ok: "Danke, ich melde mich bald.",
      form_invalid: "Bitte geben Sie eine E-Mail-Adresse oder Telefonnummer ein.",
      form_err: "Senden gerade nicht möglich. Bitte versuchen Sie es später erneut."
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
      if (t[key] !== undefined) el.textContent = t[key];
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
