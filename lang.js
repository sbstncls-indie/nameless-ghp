/**
 * Bilingual (DE / EN) language switcher for NAMENLOS / NAMELESS.
 * Cookie-free and storage-free: uses ?lang=de|en query parameter
 * and falls back to browser language (defaulting to German).
 */
(function () {
  var SUPPORTED = ["de", "en"];

  function getInitialLang() {
    try {
      var params = new URLSearchParams(window.location.search);
      var q = (params.get("lang") || "").toLowerCase();
      if (SUPPORTED.indexOf(q) !== -1) return q;
    } catch (_) {
      // Ignore malformed search params
    }

    var hash = (window.location.hash || "").toLowerCase();
    if (hash === "#en") return "en";
    if (hash === "#de") return "de";

    var navLang = (navigator.language || "de").toLowerCase();
    return navLang.indexOf("de") === 0 ? "de" : "en";
  }

  function updateInternalLinks(lang) {
    var links = document.querySelectorAll("a[data-keep-lang]");
    for (var i = 0; i < links.length; i++) {
      var a = links[i];
      var href = a.getAttribute("href");
      if (!href || href.indexOf("http") === 0 || href.indexOf("mailto:") === 0) {
        continue;
      }
      var parts = href.split("#");
      var base = parts[0].split("?")[0];
      var frag = parts[1] ? "#" + parts[1] : "";
      a.setAttribute("href", base + "?lang=" + lang + frag);
    }
  }

  function applyLang(lang, pushUrl) {
    if (SUPPORTED.indexOf(lang) === -1) lang = "de";
    document.documentElement.setAttribute("lang", lang);

    // Update <title> if localized data attributes are provided on <html> or <body>
    var titleAttr = document.body ? document.body.getAttribute("data-title-" + lang) : null;
    if (titleAttr) {
      document.title = titleAttr;
    }

    // Update toggle buttons
    var buttons = document.querySelectorAll(".lang-btn[data-set-lang]");
    for (var i = 0; i < buttons.length; i++) {
      var btn = buttons[i];
      var isActive = btn.getAttribute("data-set-lang") === lang;
      btn.setAttribute("aria-pressed", isActive ? "true" : "false");
    }

    updateInternalLinks(lang);

    if (pushUrl && window.history && window.history.replaceState) {
      try {
        var url = new URL(window.location.href);
        url.searchParams.set("lang", lang);
        window.history.replaceState(null, "", url.toString());
      } catch (_) {
        // Ignore on file:// origins
      }
    }
  }

  // Apply as early as possible on DOM ready
  function init() {
    var lang = getInitialLang();
    applyLang(lang, false);

    var buttons = document.querySelectorAll(".lang-btn[data-set-lang]");
    for (var i = 0; i < buttons.length; i++) {
      buttons[i].addEventListener("click", function () {
        applyLang(this.getAttribute("data-set-lang"), true);
      });
    }
  }

  if (document.readyState === "loading") {
    document.addEventListener("DOMContentLoaded", init);
  } else {
    init();
  }
})();
