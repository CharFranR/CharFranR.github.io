/**
 * Language switching and small DOM chores.
 *
 * Spanish is the source of truth and lives in the markup, so the page is fully
 * readable without JavaScript and crawlers index the Spanish text. This file
 * snapshots that Spanish text once, then swaps it for the dictionary entry of
 * the selected language. No network request, no dependency, no build step.
 */
(function () {
  "use strict";

  var STORAGE_KEY = "portfolio.lang";
  var DEFAULT_LANG = "es";
  var dictionaries = window.I18N || {};
  var snapshots = [];

  /** Remember the original Spanish value of every translatable node. */
  function snapshot() {
    var nodes = document.querySelectorAll("[data-i18n], [data-i18n-content], [data-i18n-title]");
    for (var i = 0; i < nodes.length; i += 1) {
      var node = nodes[i];
      if (node.hasAttribute("data-i18n")) {
        snapshots.push({ node: node, key: node.getAttribute("data-i18n"), kind: "text", value: node.textContent });
      }
      if (node.hasAttribute("data-i18n-content")) {
        snapshots.push({
          node: node,
          key: node.getAttribute("data-i18n-content"),
          kind: "content",
          value: node.getAttribute("content") || ""
        });
      }
      if (node.hasAttribute("data-i18n-title")) {
        snapshots.push({
          node: node,
          key: node.getAttribute("data-i18n-title"),
          kind: "title",
          value: node.getAttribute("title") || ""
        });
      }
    }
  }

  /** Walk a dotted key such as "home.hero.lead" inside a nested dictionary. */
  function lookup(dictionary, key) {
    if (!dictionary) return null;
    var parts = key.split(".");
    var cursor = dictionary;
    for (var i = 0; i < parts.length; i += 1) {
      if (cursor === null || typeof cursor !== "object") return null;
      cursor = cursor[parts[i]];
    }
    return typeof cursor === "string" ? cursor : null;
  }

  function applyTranslations(dictionary) {
    for (var i = 0; i < snapshots.length; i += 1) {
      var item = snapshots[i];
      var translated = dictionary ? lookup(dictionary, item.key) : null;
      var value = translated === null ? item.value : translated;
      if (item.kind === "text") {
        item.node.textContent = value;
      } else {
        item.node.setAttribute(item.kind, value);
      }
    }
  }

  function paintToggle(lang) {
    var states = document.querySelectorAll("[data-lang-state]");
    for (var i = 0; i < states.length; i += 1) {
      states[i].setAttribute("data-active", String(states[i].getAttribute("data-lang-state") === lang));
    }
    var toggle = document.getElementById("lang-toggle");
    if (toggle) {
      toggle.setAttribute("aria-label", lang === "es" ? "Switch to English" : "Cambiar a español");
      toggle.setAttribute("data-lang", lang);
      toggle.setAttribute("title", lang === "es" ? "Switch to English" : "Cambiar a español");
    }
  }

  function setLanguage(lang) {
    var resolved = lang === "en" ? "en" : DEFAULT_LANG;
    document.documentElement.setAttribute("lang", resolved === "en" ? "en" : "es");
    applyTranslations(resolved === "en" ? dictionaries.en : null);
    paintToggle(resolved);
    try {
      window.localStorage.setItem(STORAGE_KEY, resolved);
    } catch (error) {
      /* Private mode: the toggle still works for this page view. */
    }
  }

  function readStoredLanguage() {
    var fromQuery = null;
    try {
      fromQuery = new URLSearchParams(window.location.search).get("lang");
    } catch (error) {
      fromQuery = null;
    }
    if (fromQuery === "en" || fromQuery === "es") return fromQuery;
    try {
      return window.localStorage.getItem(STORAGE_KEY);
    } catch (error) {
      return null;
    }
  }

  function initToggle() {
    var toggle = document.getElementById("lang-toggle");
    if (!toggle) return;
    toggle.addEventListener("click", function () {
      var current = document.documentElement.getAttribute("lang");
      setLanguage(current === "en" ? "es" : "en");
    });
  }

  function stampYear() {
    var nodes = document.querySelectorAll("[data-year]");
    var year = String(new Date().getFullYear());
    for (var i = 0; i < nodes.length; i += 1) nodes[i].textContent = year;
  }

  snapshot();
  initToggle();
  stampYear();
  var stored = readStoredLanguage();
  setLanguage(stored === "en" ? "en" : DEFAULT_LANG);
})();
