/* Language switch: EN (default), DE.
   Texts live in `dict`; elements opt in with data-i18n (text) and
   data-i18n-aria (aria-label). The choice is remembered per browser. */
(function () {
  var dict = {
    en: {
      title: "Danylo Mikhnievych · Portfolio",
      meta_desc: "Danylo Mikhnievych: senior graphic and 3D designer. Branding, print, POS, trade fair design, motion and AI-assisted visuals.",
      cta_work: "See work", cta_mail: "Email me",
      hero_clients: "Campaigns for L’Oréal, VICHY, La Roche-Posay, NIVEA and Royal Canin",
      fact1_v: "10", fact1_l: "years in retail marketing",
      fact2_v: "100+", fact2_l: "stores under one concept standard",
      fact3_v: "50+", fact3_l: "stores opened or renewed in 3 years",
      nav_work: "Portfolio", nav_about: "About", nav_services: "Services", nav_contact: "Contact",
      hero_h1: "Design for real shelves, not just screens.",
      hero_lead: "Senior graphic & 3D designer: branding, print, POS, trade fair design and motion for international brands. Based in Meissen, Germany.",
      work_title: "Portfolio", work_count: "04 projects",
      ph_aria: "Project cover placeholder", ph_16_9: "Cover 16:9", ph_4_5: "Cover 4:5", ph_16_10: "Cover 16:10",
      proj1_title: "Trade fair booth design",
      proj1_desc: "3D model, renders, flythrough video, ISO production drawings and print-ready graphics.",
      proj2_title: "3D product animation", proj2_desc: "Animated 3D product visualization.",
      proj3_title: "App UI kit", proj3_desc: "UI kit for an app, a self-initiated project.",
      proj4_title: "Promo video", proj4_desc: "Promo video, a self-initiated project.",
      about_title: "About", portrait_alt: "Portrait of Danylo Mikhnievych in a spacesuit", portrait_caption: "Danylo Mikhnievych 🠁",
      about_text: "Senior designer with 10 years in retail marketing and design for international brands such as L’Oréal, VICHY, La Roche-Posay, NIVEA and Royal Canin. I combine classic design with 3D visualization in Blender and AI-assisted workflows that shorten production time. I know production from the inside: materials, print specifications and handover to fabricators.",
      services_title: "Services",
      svc_1: "Brand & graphic design", svc_2: "3D visualization", svc_3: "Trade fair, POS & retail concepts",
      svc_4: "Print, packaging & signage production", svc_5: "Motion design", svc_6: "AI visuals & workflow automation",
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
      title: "Danylo Mikhnievych · Portfolio",
      meta_desc: "Danylo Mikhnievych: Senior Grafik- und 3D-Designer. Branding, Print, POS, Messedesign, Motion und KI-gestützte Visuals.",
      cta_work: "Arbeiten ansehen", cta_mail: "E-Mail schreiben",
      hero_clients: "Kampagnen für L’Oréal, VICHY, La Roche-Posay, NIVEA und Royal Canin",
      fact1_v: "10", fact1_l: "Jahre im Retail-Marketing",
      fact2_v: "100+", fact2_l: "Filialen nach einem Konzeptstandard",
      fact3_v: "50+", fact3_l: "Filialen eröffnet oder modernisiert in 3 Jahren",
      nav_work: "Portfolio", nav_about: "Über mich", nav_services: "Leistungen", nav_contact: "Kontakt",
      hero_h1: "Design für echte Regale, nicht nur für Bildschirme.",
      hero_lead: "Senior Grafik- & 3D-Designer: Branding, Print, POS, Messedesign und Motion für internationale Marken. Ich lebe in Meißen.",
      work_title: "Portfolio", work_count: "04 Projekte",
      ph_aria: "Platzhalter für Projektcover", ph_16_9: "Cover 16:9", ph_4_5: "Cover 4:5", ph_16_10: "Cover 16:10",
      proj1_title: "Messestand-Design",
      proj1_desc: "3D-Modell, Renderings, Kameraflug-Video, ISO-Fertigungszeichnungen und druckfertige Grafiken.",
      proj2_title: "3D-Produktanimation", proj2_desc: "Animierte 3D-Produktvisualisierung.",
      proj3_title: "App-UI-Kit", proj3_desc: "UI-Kit für eine App, ein eigenes Projekt.",
      proj4_title: "Promo-Video", proj4_desc: "Promo-Video, ein eigenes Projekt.",
      about_title: "Über mich", portrait_alt: "Porträt von Danylo Mikhnievych im Raumanzug", portrait_caption: "Danylo Mikhnievych 🠁",
      about_text: "Senior-Designer mit 10 Jahren Erfahrung im Retail-Marketing und in der Gestaltung für internationale Marken wie L’Oréal, VICHY, La Roche-Posay, NIVEA und Royal Canin. Ich verbinde klassisches Design mit 3D-Visualisierung in Blender und KI-gestützten Workflows, die Produktionszeiten verkürzen. Ich kenne die Produktion von innen: Materialien, Druckspezifikationen und die Übergabe an Werbetechniker.",
      services_title: "Leistungen",
      svc_1: "Marken- & Grafikdesign", svc_2: "3D-Visualisierung", svc_3: "Messe-, POS- & Retail-Konzepte",
      svc_4: "Druck-, Verpackungs- & Werbetechnikproduktion", svc_5: "Motion-Design", svc_6: "KI-Visuals & Workflow-Automatisierung",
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
