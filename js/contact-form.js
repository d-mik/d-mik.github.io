/* Contact form: one field (e-mail or phone) sent to the owner's inbox through
   FormSubmit (formsubmit.co), a free relay for static sites. The first message
   triggers a one-time activation e-mail that the owner has to confirm. */
(function () {
  var form = document.getElementById("lead-form");
  if (!form) return;
  var input = form.querySelector("#lead-contact");
  var status = form.querySelector(".lead-status");
  var button = form.querySelector(".lead-send");
  var honey = form.querySelector(".hp");
  var T = function (k) { return window.siteText ? window.siteText(k) : k; };
  var ENDPOINT = "https://formsubmit.co/ajax/d.mikhnievych@gmail.com";

  function valid(v) {
    return /^[^\s@]+@[^\s@]+\.[^\s@]{2,}$/.test(v) || /^\+?[\d\s()\-]{7,}$/.test(v);
  }
  function set(state, key) {
    form.setAttribute("data-state", state);
    status.textContent = key ? T(key) : "";
  }

  input.addEventListener("input", function () {
    if (form.getAttribute("data-state") === "error") set("idle", null);
  });

  form.addEventListener("submit", function (e) {
    e.preventDefault();
    if (honey.value) return;
    var value = input.value.trim();
    if (!valid(value)) { set("error", "form_invalid"); input.focus(); return; }

    set("sending", "form_sending");
    button.disabled = true;
    fetch(ENDPOINT, {
      method: "POST",
      headers: { "Content-Type": "application/json", "Accept": "application/json" },
      body: JSON.stringify({
        contact: value,
        language: document.documentElement.lang,
        _subject: "Portfolio: new contact",
        _template: "table",
        _captcha: "false"
      })
    })
      .then(function (r) {
        return r.json().catch(function () { return {}; }).then(function (j) {
          if (!r.ok || String(j.success) !== "true") throw new Error(j.message || r.status);
        });
      })
      .then(function () { input.value = ""; set("sent", "form_ok"); })
      .catch(function () { set("error", "form_err"); })
      .then(function () { button.disabled = false; });
  });
})();
