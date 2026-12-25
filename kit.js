/* The Kitchen's header on every page (22 Dec 2026): logo menu, theme switch and network status. */
(function () {
  var btn = document.getElementById("brandBtn"), menu = document.getElementById("appMenu");
  if (!btn || !menu) return;
  function close() { if (!menu.hidden) { menu.hidden = true; btn.setAttribute("aria-expanded", "false"); } }
  btn.addEventListener("click", function (e) { e.stopPropagation(); menu.hidden = !menu.hidden; btn.setAttribute("aria-expanded", menu.hidden ? "false" : "true"); });
  document.addEventListener("click", function (e) { if (!menu.contains(e.target)) close(); });
  document.addEventListener("keydown", function (e) { if (e.key === "Escape") close(); });
  menu.addEventListener("click", function (e) { if (e.target.closest("a")) close(); });
})();
/* The holiday promo runs to midnight on 31 Dec 2026, Bangkok time. After that its links go by themselves. The promo page
   stays up, with a note, because launches made in time are still checked for another 14 days. */
(function () {
  if (Date.now() < Date.UTC(2026, 11, 31, 17)) return;
  var ended = document.getElementById("promoEnded");
  if (ended) { ended.hidden = false; var lead = document.getElementById("promoLead"); if (lead) lead.hidden = true; return; }
  document.querySelectorAll('a[href="/promo/"]').forEach(function (a) { a.remove(); });
})();
/* Light / dark switch */
(function () {
  var root = document.documentElement, btn = document.getElementById("themeBtn");
  if (!btn) return;
  var mq = matchMedia("(prefers-color-scheme: light)");
  var SUN = '<svg viewBox="0 0 24 24" aria-hidden="true"><circle cx="12" cy="12" r="4"/><path d="M12 2v2M12 20v2M4.9 4.9l1.4 1.4M17.7 17.7l1.4 1.4M2 12h2M20 12h2M4.9 19.1l1.4-1.4M17.7 6.3l1.4-1.4"/></svg>';
  var MOON = '<svg viewBox="0 0 24 24" aria-hidden="true"><path d="M21 12.8A9 9 0 1 1 11.2 3a7 7 0 0 0 9.8 9.8Z"/></svg>';
  function now() { return root.dataset.theme || (mq.matches ? "light" : "dark"); }
  function paint() {
    var light = now() === "light";
    btn.innerHTML = light ? MOON : SUN;
    btn.setAttribute("aria-label", light ? "Switch to dark mode" : "Switch to light mode");
    btn.title = light ? "Dark mode" : "Light mode";
    var m = document.querySelector('meta[name="theme-color"]'); if (m) m.content = light ? "#f5f0fa" : "#0d0b1f";
  }
  btn.addEventListener("click", function () {
    var next = now() === "light" ? "dark" : "light";
    root.dataset.theme = next;
    try { localStorage.setItem("theme", next); } catch (e) {}
    paint();
  });
  if (mq.addEventListener) mq.addEventListener("change", paint);
  paint();
})();
/* Network status (Dec 2026): the public RPC list (checked by Nodal) plus the latest block from the first endpoint
   that answers. Shown in the header pill and under the hero; tap through to the full RPC panel. */
(function () {
  var badge = document.getElementById("rpcBadge"), txt = document.getElementById("rpcTxt"), line = document.getElementById("netLine"), ntxt = document.getElementById("netTxt");
  var OK = "ok", BAD = "bad";
  var FALLBACK = ["https://rpc.community.bdag-us.org", "https://rpc.capedag.com", "https://rpc.bdagexplorer.com"];
  function block(url) {
    var c = new AbortController(); setTimeout(function () { c.abort(); }, 5000);
    return fetch(url, { method: "POST", headers: { "content-type": "application/json" }, signal: c.signal,
      body: JSON.stringify({ jsonrpc: "2.0", id: 1, method: "eth_blockNumber", params: [] }) })
      .then(function (r) { return r.json(); }).then(function (j) { var n = parseInt(j.result, 16); if (!(n > 0)) throw 0; return n; });
  }
  function show(ok, usable, total, n) {
    [badge, line].forEach(function (el) { if (!el) return; el.classList.toggle(OK, ok); el.classList.toggle(BAD, !ok); });
    var count = total ? usable + " of " + total + " public RPCs answering" : "";
    txt.textContent = ok ? (total ? usable + "/" + total + " RPCs" : "RPC live") : "RPC slow";
    if (ntxt) ntxt.textContent = ok ? "BlockDAG is live" + (n ? " · block " + n.toLocaleString("en-US") : "") + (count ? " · " + count : "")
      : "BlockDAG RPCs aren't answering right now, so pages may be slow to load." + (count ? " (" + count + ")" : "");
  }
  var c = new AbortController(); setTimeout(function () { c.abort(); }, 5000);
  fetch("https://nodaldex.fyi/api/rpcs", { headers: { accept: "application/json" }, signal: c.signal })
    .then(function (r) { return r.json(); })
    .then(function (j) { var list = (j && j.rpcs) || []; return { use: list.filter(function (r) { return r && r.usable; }).map(function (r) { return r.url; }), total: list.length }; })
    .catch(function () { return { use: FALLBACK, total: 0 }; })
    .then(function (f) {
      var urls = f.use.length ? f.use : FALLBACK, i = 0;
      (function next() {
        if (i >= urls.length) return show(false, f.use.length, f.total, 0);
        block(urls[i++]).then(function (n) { show(true, f.use.length, f.total, n); }, next);
      })();
    });
})();
