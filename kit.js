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
/* The New Year promo runs to midnight on 31 Jan 2027, Bangkok time. After that its links go by themselves. The promo page
   stays up, with a note, because launches made in time are still checked until 14 Feb. */
(function () {
  if (Date.now() < Date.UTC(2027, 0, 31, 17)) return;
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
    var m = document.querySelector('meta[name="theme-color"]'); if (m) m.content = light ? "#e6ebec" : "#0c0d10";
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
   that answers. Shown in the header pill and under the hero. Pressing either opens the list on this site. */
(function () {
  var badge = document.getElementById("rpcBadge"), txt = document.getElementById("rpcTxt"), line = document.getElementById("netLine"), ntxt = document.getElementById("netTxt");
  var OK = "ok", BAD = "bad", feed = [], box = null;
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
  // Nodal checks every RPC before it answers, which can take a while the first time. The header doesn't wait for it longer
  // than 5 seconds: it starts with our own three and corrects itself when the list arrives.
  function load() {
    var c = new AbortController(); setTimeout(function () { c.abort(); }, 20000);
    return fetch("https://nodaldex.fyi/api/rpcs", { headers: { accept: "application/json" }, signal: c.signal })
      .then(function (r) { return r.json(); }).then(function (j) { return (feed = (j && j.rpcs) || []); }).catch(function () { return []; });
  }
  function check(list) {
    var use = list.filter(function (r) { return r && r.usable; }).map(function (r) { return r.url; }), urls = use.length ? use : FALLBACK, i = 0;
    (function next() {
      if (i >= urls.length) return show(false, use.length, list.length, 0);
      block(urls[i++]).then(function (n) { show(true, use.length, list.length, n); }, next);
    })();
  }
  var loading = load(), early = false;
  setTimeout(function () { if (loading) { early = true; check([]); } }, 5000);
  loading.then(function (list) { loading = null; if (list.length || !early) check(list); });
  // The window: every public RPC, timed from this browser when it's opened.
  var NAMES = { "rpc.community.bdag-us.org": "BDAG Community", "rpc.bdagexplorer.com": "BDAG Explorer", "rpc.capedag.com": "CapeDAG", "rpc.england.bdag-us.org": "BDAG-US England", "rpc.brazil.bdag-us.org": "BDAG-US Brazil", "rpc.east.bdag-us.org": "BDAG-US East", "rpc.west.bdag-us.org": "BDAG-US West", "rpc.escrowhubs.io": "EscrowHubs", "rpc.dagcore.net": "DagCore", "rpc.dvdmining.com": "DVD Mining", "rpc.cms-mining-pool.net": "CMS Mining Pool", "rms-bdag-rpc.de": "RMS" };
  var WHY = { offline: "offline", behind: "behind the chain", "no browser access": "closed to websites" };
  var NET = { chainId: "0x57c", chainName: "BlockDAG", nativeCurrency: { name: "BlockDAG", symbol: "BDAG", decimals: 18 }, rpcUrls: FALLBACK, blockExplorerUrls: ["https://explorer.east.bdag-us.org"] };
  function make(tag, cls, text) { var e = document.createElement(tag); if (cls) e.className = cls; if (text) e.textContent = text; return e; }
  function open(e) {
    if (e) e.preventDefault();
    if (!box) {
      box = make("dialog", "rpcbox"); box.setAttribute("aria-labelledby", "rpcHead");
      box.innerHTML = '<div class="rpctop"><h2 id="rpcHead">BlockDAG network</h2><button type="button" class="rpcx" aria-label="Close">&times;</button></div><p class="rpcsay" role="status"></p><div class="rpcadd" hidden><button type="button">Add BlockDAG to my wallet</button><a hidden>Add BlockDAG in MetaMask</a><span role="status"></span></div><ul class="rpcrows"></ul><p class="rpcfoot">The Kitchen picks a working one for you. Your wallet uses its own RPC, set in the wallet.</p>';
      document.body.appendChild(box);
      box.querySelector(".rpcx").onclick = function () { box.close(); };
      box.addEventListener("click", function (ev) { if (ev.target === box) box.close(); });
      box.querySelector(".rpcadd button").onclick = function () {
        var say = box.querySelector(".rpcadd span"); say.textContent = "Check your wallet…";
        window.ethereum.request({ method: "wallet_addEthereumChain", params: [NET] }).then(function () { say.textContent = "Done. BlockDAG is in your wallet."; },
          function (er) { say.textContent = er && er.code === 4001 ? "Cancelled in your wallet." : "Your wallet couldn't add it. You can add it by hand with chain ID 1404."; });
      };
    }
    var add = box.querySelector(".rpcadd"), go = add.querySelector("a"), app = !window.ethereum && /Android|iPhone|iPad|iPod/i.test(navigator.userAgent), u = new URL(location.href);
    u.searchParams.set("rpcs", "1"); go.href = "https://link.metamask.io/dapp/" + u.host + u.pathname + u.search; // a phone browser has no wallet inside, so open this window in MetaMask's own browser
    add.hidden = !window.ethereum && !app; go.hidden = !app; add.querySelector("button").hidden = app;
    add.querySelector("span").textContent = app ? "Opens this page in the MetaMask app. Then press Add BlockDAG to my wallet." : "";
    box.querySelector(".rpcrows").textContent = ""; box.querySelector(".rpcsay").textContent = "Checking every public RPC…";
    if (!box.open) box.showModal();
    if (feed.length) return fill();
    (loading || load()).then(fill);
  }
  function fill() {
    var rows = box.querySelector(".rpcrows"), say = box.querySelector(".rpcsay"), top = 0, left = 0, good = 0; rows.textContent = "";
    var list = (feed.length ? feed : FALLBACK.map(function (u) { return { url: u, usable: true }; })).filter(function (x) { return x && /^https:\/\/[a-z0-9.-]+(\/[\w\/-]*)?$/i.test(x.url); })
      .sort(function (a, b) { return (b.usable ? 1 : 0) - (a.usable ? 1 : 0); });
    function tell() { say.textContent = left ? "Checking…" : good ? "Live, at block " + top.toLocaleString("en-US") + ". " + (feed.length ? good + " of " + list.length + " public RPCs are answering." : "The full list didn't load, so these are the ones the Kitchen starts with.") : "No RPC is answering this browser just now. Try again in a minute."; }
    list.forEach(function (x) {
      var host = x.url.replace(/^https:\/\//, "").split("/")[0], li = make("li"), st = make("span", "rpcst", x.usable ? "…" : WHY[x.status] || "not in use");
      var who = make("span", "rpcwho"); if (NAMES[host]) who.appendChild(make("b", "", NAMES[host])); who.appendChild(make(NAMES[host] ? "span" : "b", "", host));
      li.appendChild(make("i", "rpcdot")); li.appendChild(who); li.appendChild(st); rows.appendChild(li);
      if (!x.usable) { li.className = "off"; return; }
      left++; var t0 = performance.now();
      block(x.url).then(function (n) { good++; top = Math.max(top, n); li.className = "ok"; st.textContent = Math.round(performance.now() - t0) + " ms"; }, function () { li.className = "bad"; st.textContent = "no answer"; }).then(function () { left--; tell(); });
    });
    tell();
  }
  document.querySelectorAll("[data-rpc]").forEach(function (a) { a.addEventListener("click", open); a.addEventListener("keydown", function (e) { if (e.key === " ") open(e); }); });
  if (new URLSearchParams(location.search).get("rpcs") === "1") open();
})();
