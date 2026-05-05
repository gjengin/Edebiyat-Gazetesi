/**
 * Dahili .html sayfalarına geçerken hafif “sayfa kapanışı” animasyonu.
 * prefers-reduced-motion: reduce ise doğrudan yönlendirir.
 */
(function () {
  "use strict";

  var reduce = window.matchMedia && window.matchMedia("(prefers-reduced-motion: reduce)").matches;
  if (reduce) return;

  var duration = 300;

  document.addEventListener(
    "click",
    function (e) {
      var a = e.target.closest && e.target.closest("a[href]");
      if (!a || e.defaultPrevented) return;
      if (a.target && a.target !== "_self" && a.target !== "") return;
      if (e.ctrlKey || e.metaKey || e.shiftKey || e.altKey || e.button !== 0) return;

      var href = a.getAttribute("href");
      if (!href || href.charAt(0) === "#") return;

      var next;
      try {
        next = new URL(href, window.location.href);
      } catch (err) {
        return;
      }

      var samePlace =
        next.origin === window.location.origin ||
        (window.location.protocol === "file:" && next.protocol === "file:");
      if (!samePlace) return;

      var path = next.pathname;
      var isHtml = /\.html$/i.test(path) || /\/index\.html$/i.test(path);
      if (!isHtml && path.indexOf(".html") === -1 && !/\.html$/i.test(next.href)) return;

      var curBase = window.location.pathname + window.location.search;
      var nextBase = next.pathname + next.search;
      if (curBase === nextBase) return;

      e.preventDefault();
      document.documentElement.classList.add("is-page-leaving");

      var target = next.pathname + next.search + next.hash;
      window.setTimeout(function () {
        window.location.href = target;
      }, duration);
    },
    false
  );
})();
