/* Rubyn Bioceuticals catalogue: shared components + catalogue page logic.
   Plain JavaScript, no dependencies. Works from file:// and any static host. */
(function () {
  "use strict";
  var D = document;
  var BASE = D.body.getAttribute("data-base") || "";         // "" on index, "../" on /pages
  var ROOT = BASE;                                             // asset prefix
  var P = window.RUBYN_PRODUCTS || [], C = window.RUBYN_CATEGORIES || [], CFG = window.RUBYN_CONFIG || {};
  var catById = {}; C.forEach(function (c) { catById[c.id] = c; });

  /* ---------- helpers ---------- */
  function esc(s) { return String(s == null ? "" : s).replace(/[&<>"']/g, function (m) { return { "&": "&amp;", "<": "&lt;", ">": "&gt;", '"': "&quot;", "'": "&#39;" }[m]; }); }
  function $(s, r) { return (r || D).querySelector(s); }
  function $$(s, r) { return Array.prototype.slice.call((r || D).querySelectorAll(s)); }
  function detailUrl(id) { return (BASE ? "" : "pages/") + "product-details.html?id=" + encodeURIComponent(id); }
  function homeUrl(hash) { return BASE + "index.html" + (hash || ""); }          // company website home
  function catUrl(hash) { return BASE + "catalogue.html" + (hash || ""); }       // product catalogue
  function img(src) { return ROOT + src; }
  function norm(s) { return String(s || "").toLowerCase().normalize("NFD").replace(/[̀-ͯ]/g, ""); }
  window.RubynUI = { esc: esc, $: $, $$: $$, detailUrl: detailUrl, homeUrl: homeUrl, catUrl: catUrl, img: img, catById: catById, norm: norm, BASE: BASE };

  /* ---------- shared header / footer / enquiry dialog ---------- */
  var logo = esc(img(window.RUBYN_BRAND.logo));
  function header() {
    return '<a class="skip" href="#main">Skip to content</a>' +
    '<header class="site-header" id="top"><div class="wrap bar">' +
      '<a class="brand" href="' + homeUrl() + '" aria-label="Rubyn Bioceuticals home"><img src="' + logo + '" alt="" width="44" height="44"><span><b>Rubyn</b> Bioceuticals</span></a>' +
      '<nav class="nav" id="nav" aria-label="Primary">' +
        '<a href="' + homeUrl() + '" data-nav="home">Home</a>' +
        '<a href="' + homeUrl("#about") + '">About</a>' +
        '<a href="' + homeUrl("#areas") + '">Therapy areas</a>' +
        '<a href="' + catUrl() + '" data-nav="catalogue">Catalogue</a>' +
        '<a href="' + homeUrl("#contact") + '">Contact</a>' +
        '<a href="#" data-enquire class="btn btn-sm nav-cta">Enquire</a>' +
      '</nav>' +
      '<button class="burger" aria-label="Menu" aria-expanded="false" aria-controls="nav"><span></span><span></span><span></span></button>' +
    '</div></header>';
  }
  function footer() {
    var rows = [];
    if (CFG.email) rows.push('<li><span>Email</span><a href="mailto:' + esc(CFG.email) + '">' + esc(CFG.email) + '</a></li>');
    if (CFG.phone) rows.push('<li><span>Phone</span><a href="tel:' + esc(CFG.phone.replace(/[^+\d]/g, "")) + '">' + esc(CFG.phone) + '</a></li>');
    if (CFG.whatsapp) rows.push('<li><span>WhatsApp</span><a href="https://wa.me/' + esc(CFG.whatsapp) + '" rel="noopener" target="_blank">Chat with us</a></li>');
    if (CFG.address) rows.push('<li><span>Address</span>' + esc(CFG.address) + '</li>');
    if (CFG.website) rows.push('<li><span>Website</span><a href="' + esc(CFG.website) + '" rel="noopener">' + esc(CFG.website.replace(/^https?:\/\//, "")) + '</a></li>');
    if (!rows.length) rows.push('<li><span>Enquiries</span><a href="#" data-enquire>Send an enquiry</a></li>');
    var cats = C.map(function (c) { return '<li><a href="' + catUrl("?cat=" + c.id + "#catalogue") + '">' + esc(c.name) + '</a></li>'; }).join("");
    return '<footer class="site-footer"><div class="wrap foot-grid">' +
      '<div class="foot-brand"><a class="brand brand-light" href="' + homeUrl() + '"><img src="' + logo + '" alt="" width="52" height="52"><span><b>Rubyn</b> Bioceuticals</span></a>' +
        '<p class="cap">Rooted in Nature. Refined by Science.</p><p>Nutraceutical and herbal formulations for bone, joint, nerve, muscle and everyday wellness.</p></div>' +
      '<div><h4>Therapy areas</h4><ul>' + cats + '</ul></div>' +
      '<div><h4>Explore</h4><ul><li><a href="' + homeUrl() + '">Home</a></li><li><a href="' + homeUrl("#about") + '">About</a></li><li><a href="' + catUrl() + '">Product catalogue</a></li><li><a href="' + homeUrl("#contact") + '">Contact</a></li><li><a href="#" data-enquire>Enquire</a></li></ul></div>' +
      '<div><h4>Contact</h4><ul class="contact">' + rows.join("") + '</ul></div>' +
    '</div><div class="wrap foot-legal"><p>&copy; ' + new Date().getFullYear() + ' Rubyn Bioceuticals. ' + esc(window.RUBYN_BRAND.source) + ' Please consult a qualified healthcare professional before use.</p></div></footer>';
  }
  function dialog() {
    return '<dialog class="enq" id="enq" aria-labelledby="enqT"><form method="dialog" class="enq-form" id="enqForm" novalidate>' +
      '<button type="button" class="x" data-close aria-label="Close">&times;</button>' +
      '<h3 id="enqT">Product enquiry</h3><p class="muted" id="enqSub">Tell us what you need and we will get back to you.</p>' +
      '<label>Your name<input name="name" autocomplete="name" required></label>' +
      '<label>Phone or email<input name="contact" autocomplete="email" required></label>' +
      '<label>Product<select name="product"><option value="">General enquiry</option>' + P.map(function (p) { return '<option value="' + esc(p.name) + '">' + esc(p.name) + '</option>'; }).join("") + '</select></label>' +
      '<label>Message<textarea name="msg" rows="4" placeholder="Quantity, packing, distribution or any question"></textarea></label>' +
      '<p class="form-note" id="enqNote" role="status"></p>' +
      '<div class="enq-actions"><button type="button" class="btn btn-ghost" data-close>Cancel</button><button type="submit" class="btn">Send enquiry</button></div>' +
    '</form></dialog>';
  }
  D.body.insertAdjacentHTML("afterbegin", header());
  D.body.insertAdjacentHTML("beforeend", footer() + dialog());

  var pg = D.body.getAttribute("data-page");
  if (pg) { var cur = $('[data-nav="' + pg + '"]'); if (cur) cur.classList.add("is-current"); }

  /* mobile nav */
  var burger = $(".burger"), nav = $("#nav");
  burger.addEventListener("click", function () { var o = nav.classList.toggle("open"); burger.setAttribute("aria-expanded", o); });
  nav.addEventListener("click", function (e) { if (e.target.tagName === "A") { nav.classList.remove("open"); burger.setAttribute("aria-expanded", "false"); } });
  var hdr = $(".site-header");
  function onScroll() { hdr.classList.toggle("scrolled", window.scrollY > 8); }
  window.addEventListener("scroll", onScroll, { passive: true }); onScroll();

  /* enquiry dialog */
  var dlg = $("#enq"), form = $("#enqForm"), note = $("#enqNote");
  window.openEnquiry = function (productName) {
    form.reset(); note.textContent = ""; note.className = "form-note";
    if (productName) form.product.value = productName;
    if (typeof dlg.showModal === "function") dlg.showModal(); else dlg.setAttribute("open", "");
    setTimeout(function () { form.name.focus(); }, 30);
  };
  D.addEventListener("click", function (e) {
    var t = e.target.closest("[data-enquire]");
    if (t) { e.preventDefault(); nav.classList.remove("open"); window.openEnquiry(t.getAttribute("data-product") || ""); }
    if (e.target.closest("[data-close]")) dlg.close ? dlg.close() : dlg.removeAttribute("open");
  });
  dlg.addEventListener("click", function (e) { if (e.target === dlg) dlg.close(); });
  form.addEventListener("submit", function (e) {
    e.preventDefault();
    if (!form.name.value.trim() || !form.contact.value.trim()) { note.textContent = "Please enter your name and a phone number or email."; note.className = "form-note err"; return; }
    var prod = form.product.value || "general enquiry";
    var body = "Name: " + form.name.value.trim() + "\nContact: " + form.contact.value.trim() + "\nProduct: " + prod + "\n\n" + form.msg.value.trim();
    var subject = "Enquiry: " + prod;
    if (CFG.email) { window.location.href = "mailto:" + CFG.email + "?subject=" + encodeURIComponent(subject) + "&body=" + encodeURIComponent(body); note.textContent = "Opening your email app…"; note.className = "form-note ok"; }
    else if (CFG.whatsapp) { window.open("https://wa.me/" + CFG.whatsapp + "?text=" + encodeURIComponent(subject + "\n\n" + body), "_blank", "noopener"); note.textContent = "Opening WhatsApp…"; note.className = "form-note ok"; }
    else { note.textContent = "Enquiry email is not set up yet. Add it in assets/js/config.js."; note.className = "form-note err"; }
  });

  /* ---------- reusable product card ---------- */
  window.RubynUI.card = function (p, i) {
    var c = catById[p.category] || { name: "" };
    return '<article class="card" style="--accent:' + esc(p.accent) + ';--d:' + Math.min(i || 0, 12) * 40 + 'ms">' +
      '<a class="card-media" href="' + detailUrl(p.id) + '" tabindex="-1" aria-hidden="true"><span class="ph"></span>' +
        '<img loading="lazy" decoding="async" src="' + esc(img(p.images.card)) + '" alt="' + esc(p.name) + ' pack" style="object-position:' + esc(p.images.cardFocus || "50% 50%") + '" onload="this.classList.add(\'in\')" onerror="this.closest(\'.card-media\').classList.add(\'noimg\')">' +
        '<span class="form-chip">' + esc(p.form) + '</span></a>' +
      '<div class="card-body"><p class="eyebrow"><i></i>' + esc(c.name) + '</p>' +
        '<h3><a href="' + detailUrl(p.id) + '">' + esc(p.name) + '</a></h3>' +
        '<p class="card-desc">' + esc(p.short) + '</p>' +
        '<p class="hl"><svg viewBox="0 0 20 20" aria-hidden="true"><path d="M4 10.5l4 4 8-9" fill="none" stroke="currentColor" stroke-width="2.2" stroke-linecap="round" stroke-linejoin="round"/></svg>' + esc(p.highlight) + '</p>' +
        '<a class="btn btn-block" href="' + detailUrl(p.id) + '">View Details <span aria-hidden="true">&rarr;</span></a></div></article>';
  };

  window.RubynUI.listCard = function (p, i) {
    var c = catById[p.category] || { name: "" };
    var chips = p.composition.slice(0, 4).map(function (x) { return "<span>" + esc(x.name) + (x.amount ? " <b>" + esc(x.amount) + "</b>" : "") + "</span>"; }).join("") + (p.composition.length > 4 ? "<span>+" + (p.composition.length - 4) + " more</span>" : "");
    return '<article class="lcard" style="--accent:' + esc(p.accent) + ';--d:' + Math.min(i || 0, 12) * 40 + 'ms">' +
      '<a class="l-media" href="' + detailUrl(p.id) + '" tabindex="-1" aria-hidden="true"><img loading="lazy" decoding="async" src="' + esc(img(p.images.card)) + '" alt="' + esc(p.name) + ' pack" style="object-position:' + esc(p.images.cardFocus || "50% 50%") + '" onload="this.classList.add(\'in\')"></a>' +
      '<div class="l-body"><p class="eyebrow"><i></i>' + esc(c.name) + ' <u>' + esc(p.form) + '</u></p>' +
        '<h3><a href="' + detailUrl(p.id) + '">' + esc(p.name) + '</a></h3>' +
        '<p class="card-desc">' + esc(p.short) + '</p><div class="l-chips">' + chips + '</div></div>' +
      '<div class="l-side"><p class="hl">' + esc(p.highlight) + '</p><a class="btn" href="' + detailUrl(p.id) + '">View Details <span aria-hidden="true">&rarr;</span></a></div></article>';
  };

  /* ---------- catalogue page ---------- */
  var grid = $("#grid");
  if (!grid) return;
  var q = $("#q"), sort = $("#sort"), catList = $("#catList"), formList = $("#formList"), count = $("#count"), empty = $("#empty"), clear = $("#clear");
  var side = $("#side"), fbtn = $("#filterBtn"), fcount = $("#fcount");
  var state = { q: "", cat: "all", form: "all", sort: "featured", view: "grid" };

  var formsOrder = [], formCount = {}, catCount = { all: P.length };
  P.forEach(function (p) { if (!formCount[p.form]) { formCount[p.form] = 0; formsOrder.push(p.form); } formCount[p.form]++; catCount[p.category] = (catCount[p.category] || 0) + 1; });
  function opt(kind, id, name, n) { return '<button type="button" class="opt" data-' + kind + '="' + esc(id) + '" aria-pressed="false"><span>' + esc(name) + '</span><em>' + n + '</em></button>'; }
  catList.innerHTML = opt("cat", "all", "All products", P.length) + C.map(function (c) { return opt("cat", c.id, c.name, catCount[c.id] || 0); }).join("");
  formList.innerHTML = opt("form", "all", "All forms", P.length) + formsOrder.map(function (f) { return opt("form", f, f, formCount[f]); }).join("");

  function haystack(p) {
    var c = catById[p.category] || {};
    return norm([p.name, p.short, p.highlight, p.form, c.name, p.tagline, p.composition.map(function (x) { return x.name + " " + (x.role || ""); }).join(" "), (p.features || []).join(" ")].join(" "));
  }
  var index = P.map(function (p) { return { p: p, h: haystack(p), n: norm(p.name) }; });

  function readUrl() {
    var u = new URLSearchParams(location.search);
    state.q = u.get("q") || ""; state.cat = catById[u.get("cat")] ? u.get("cat") : "all";
    state.form = formCount[u.get("form")] ? u.get("form") : "all";
    state.sort = u.get("sort") || "featured"; state.view = u.get("view") === "list" ? "list" : "grid";
    q.value = state.q; sort.value = state.sort;
  }
  function writeUrl() {
    var u = new URLSearchParams();
    if (state.q) u.set("q", state.q); if (state.cat !== "all") u.set("cat", state.cat); if (state.form !== "all") u.set("form", state.form);
    if (state.sort !== "featured") u.set("sort", state.sort); if (state.view !== "grid") u.set("view", state.view);
    var s = u.toString(); history.replaceState(null, "", location.pathname + (s ? "?" + s : "") + location.hash);
  }
  function run() {
    var terms = norm(state.q).split(/\s+/).filter(Boolean);
    var list = index.filter(function (x) {
      return (state.cat === "all" || x.p.category === state.cat) && (state.form === "all" || x.p.form === state.form) && terms.every(function (t) { return x.h.indexOf(t) > -1; });
    });
    if (state.sort === "az") list.sort(function (a, b) { return a.n.localeCompare(b.n); });
    else if (state.sort === "za") list.sort(function (a, b) { return b.n.localeCompare(a.n); });
    else if (state.sort === "cat") list.sort(function (a, b) { return (catById[a.p.category].name).localeCompare(catById[b.p.category].name) || a.n.localeCompare(b.n); });
    var listView = state.view === "list";
    grid.classList.toggle("is-list", listView);
    grid.innerHTML = list.map(function (x, i) { return listView ? window.RubynUI.listCard(x.p, i) : window.RubynUI.card(x.p, i); }).join("");
    grid.hidden = !list.length; empty.hidden = !!list.length;
    count.textContent = "Showing " + list.length + " of " + P.length + (list.length === 1 ? " product" : " products");
    $$(".opt[data-cat]", catList).forEach(function (b) { var on = b.getAttribute("data-cat") === state.cat; b.classList.toggle("on", on); b.setAttribute("aria-pressed", on); });
    $$(".opt[data-form]", formList).forEach(function (b) { var on = b.getAttribute("data-form") === state.form; b.classList.toggle("on", on); b.setAttribute("aria-pressed", on); });
    $$(".vt").forEach(function (b) { var on = b.getAttribute("data-view") === state.view; b.classList.toggle("on", on); b.setAttribute("aria-pressed", on); });
    var active = (state.cat !== "all") + (state.form !== "all") + (state.sort !== "featured") + (state.q ? 1 : 0);
    clear.hidden = !active; fcount.hidden = !active; fcount.textContent = active;
    grid.classList.remove("loading"); writeUrl();
  }
  var t;
  q.addEventListener("input", function () { clearTimeout(t); t = setTimeout(function () { state.q = q.value.trim(); run(); }, 120); });
  q.closest("form").addEventListener("submit", function (e) { e.preventDefault(); state.q = q.value.trim(); run(); });
  sort.addEventListener("change", function () { state.sort = sort.value; run(); });
  catList.addEventListener("click", function (e) { var b = e.target.closest(".opt"); if (b) { state.cat = b.getAttribute("data-cat"); run(); } });
  formList.addEventListener("click", function (e) { var b = e.target.closest(".opt"); if (b) { state.form = b.getAttribute("data-form"); run(); } });
  $$(".vt").forEach(function (b) { b.addEventListener("click", function () { state.view = b.getAttribute("data-view"); run(); }); });
  fbtn.addEventListener("click", function () { var o = side.classList.toggle("open"); fbtn.setAttribute("aria-expanded", o); });
  clear.addEventListener("click", function () { state = { q: "", cat: "all", form: "all", sort: "featured", view: state.view }; q.value = ""; sort.value = "featured"; run(); });
  $("#emptyClear").addEventListener("click", function () { clear.click(); });

  readUrl(); run();
  window.addEventListener("popstate", function () { readUrl(); run(); });
})();
