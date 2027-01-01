"use strict";
/* The Kitchen's menu, the same way as Reef's (1 Jan 2027): a small picture next to every link and, on a computer, a few words on
   what it's for. One file for all pages: the links themselves stay in each page. On a phone the words are left out, so the menu
   stays short. Pages that are in the bar at the bottom of a phone have the same picture here.
   A link that isn't in the list below still works; it just has no picture. Translations: lang/strings.txt. */
(function () {
  var L = {
    "/": ["What's new in the Kitchen", "M3 11 12 4l9 7M5 10v10h14V10"],
    "#cook": ["Launch your own, no code needed", "M12 3c2 5 7 7 7 13a7 7 0 0 1-14 0c0-3.5 2-5.5 3.5-7.5.5 2.5 1.5 3.5 3 4-1-4 0-7.5.5-9.5z"],
    "#fresh": ["The newest launches", "M12 4v4M12 16v4M4 12h4M16 12h4M6.5 6.5l2 2M15.5 15.5l2 2M6.5 17.5l2-2M15.5 8.5l2-2"],
    "/promo/": ["For launches in January", "M4 11h16v9H4zM4 7h16v4H4zM12 7v13M12 7C9 7 7.5 6 7.5 4.700S10 3 12 7c2-4 4.500-3.500 4.500-2.300S15 7 12 7z"],
    "#how": ["Step by step, with the costs", "M12 3a9 9 0 1 1 0 18 9 9 0 0 1 0-18zM12 11v5M12 8v.01"],
    "#base": ["The same launcher on Base", "M12 3.500a8.500 8.500 0 1 1 0 17 8.500 8.500 0 0 1 0-17zM3.500 12H14"],
    "https://github.com/undercurrent-works/reef-dex-site/tree/main/contracts/contracts/kitchen": ["Read the code yourself", "M8 7l-5 5 5 5M16 7l5 5-5 5M13.500 5l-3 14"],
    "#install": ["Opens like an app", "M8 2h8a2 2 0 0 1 2 2v16a2 2 0 0 1-2 2H8a2 2 0 0 1-2-2V4a2 2 0 0 1 2-2zM11 18h2"],
    "/cooked/": ["The token that started the Kitchen", "M5 10h14v7a3 3 0 0 1-3 3H8a3 3 0 0 1-3-3zM2 12h3M19 12h3M9 6c0-1 1-1 1-2M14 6c0-1 1-1 1-2"],
    "/profile/": ["Add a logo and links to a token", "M12 5a3.500 3.500 0 1 1 0 7 3.500 3.500 0 0 1 0-7zM5 20c1-4 4-5.500 7-5.500s6 1.500 7 5.500"],
    "https://reefdex.fyi/token/": ["Check a token before you buy", "M10.500 4a6.500 6.500 0 1 1 0 13 6.500 6.500 0 0 1 0-13zM15.500 15.500 21 21M8 10.500l2 2 3-3.500"],
    "https://reefdex.fyi/reefguard/": ["Find a bug, earn SHARK", "M8 10a4 4 0 0 1 8 0v5a4 4 0 0 1-8 0zM12 11v8M8 12H4M20 12h-4M8 16l-3 3M16 16l3 3M9 7 7 4M15 7l2-3"],
    "https://reefdex.fyi": ["Swap and add liquidity", "M2 18c4 0 5-10 11-10 4 0 6 3 5 6-1 2-4 1-3-1M2 21h20"],
    "https://nodaldex.fyi": ["Finds the best price across DEXs", "M5 5a2 2 0 1 1 0 4 2 2 0 0 1 0-4zM19 15a2 2 0 1 1 0 4 2 2 0 0 1 0-4zM7 7h7a3.500 3.500 0 0 1 0 7h-4a3.500 3.500 0 0 0 0 3h7"],
    "https://handshakeotc.fyi": ["Trade with one person at a set price", "M4 8h13M14 5l3 3-3 3M20 16H7M10 13l-3 3 3 3"]
  };
  var NS = "http://www.w3.org/2000/svg";
  function dress(menu) {
    menu.querySelectorAll(".mgrp a:not(.mi)").forEach(function (a) {
      var k = (a.getAttribute("href") || "").replace(/^\/cook\/(?=#)/, ""), x = L[k]; if (!x) return;
      var s = document.createElementNS(NS, "svg"), p = document.createElementNS(NS, "path"), t = document.createElement("small");
      s.setAttribute("viewBox", "0 0 24 24"); s.setAttribute("aria-hidden", "true"); p.setAttribute("d", x[1]); s.appendChild(p); t.textContent = x[0];
      a.classList.add("mi"); a.insertBefore(s, a.firstChild); a.appendChild(t);
    });
  }
  function start() {
    var menu = document.getElementById("appMenu"); if (!menu) return;
    var css = document.createElement("style");
    css.textContent = "#appMenu .mgrp a.mi{display:grid;grid-template-columns:18px minmax(0,1fr);column-gap:10px;align-items:start;line-height:1.35}" +
      "#appMenu .mi svg{width:18px;height:18px;fill:none;stroke:var(--copper,#f2a05c);stroke-width:1.7;stroke-linecap:round;stroke-linejoin:round}#appMenu .mi small{display:none}" +
      "@media (max-width:959px){#appMenu .mgrp a.mi{white-space:normal}}@media (min-width:960px){#appMenu .mgrp a.mi{padding:7px 10px}#appMenu .mi small{display:block;grid-column:2;font:400 12.5px/1.35 'Instrument Sans',sans-serif;color:var(--muted)}}";
    document.head.appendChild(css); dress(menu);
    new MutationObserver(function () { dress(menu); }).observe(menu, { childList: true, subtree: true }); // "on your phone" is added by install.js
  }
  if (document.readyState === "loading") document.addEventListener("DOMContentLoaded", start); else start();
})();
