/* 翰林斉家 — runs before first paint: picks the language so Chinese readers
   never see a flash of Japanese, and starts loading the matching CJK fonts. */
(function () {
  var root = document.documentElement;
  root.classList.add("js", "rv-on");
  // scroll reveals hide content only while app.js is alive to show it again
  setTimeout(function () { if (!window.__hanlinReady) root.classList.remove("rv-on"); }, 2500);
  var ok = { "ja": 1, "zh-Hant": 1, "zh-Hans": 1 };
  var lang = null;
  try {
    var q = new URLSearchParams(location.search).get("lang");
    if (q && ok[q]) lang = q;
    if (!lang) {
      var saved = localStorage.getItem("hanlin-lang");
      if (saved && ok[saved]) lang = saved;
    }
  } catch (e) { /* storage blocked: fall through */ }
  if (!lang) {
    var nav = String((navigator.languages && navigator.languages[0]) || navigator.language || "").toLowerCase();
    lang = /^zh-(tw|hk|mo)|^zh-hant/.test(nav) ? "zh-Hant" : /^zh/.test(nav) ? "zh-Hans" : "ja";
  }
  root.setAttribute("data-lang", lang);
  if (lang !== "ja") {
    root.classList.add("i18n-wait");
    var fam = lang === "zh-Hant"
      ? "Noto+Sans+TC:wght@400..700&family=Noto+Serif+TC:wght@400..700"
      : "Noto+Sans+SC:wght@400..700&family=Noto+Serif+SC:wght@400..700";
    var link = document.createElement("link");
    link.rel = "stylesheet";
    link.id = "font-" + lang;
    link.href = "https://fonts.googleapis.com/css2?family=" + fam + "&display=swap";
    document.head.appendChild(link);
  }
})();
