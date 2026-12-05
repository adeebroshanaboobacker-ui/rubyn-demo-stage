/* Product details page: renders one product from products.js using ?id= */
(function () {
  "use strict";
  var U = window.RubynUI, esc = U.esc, $ = U.$, $$ = U.$$, img = U.img;
  var P = window.RUBYN_PRODUCTS, mount = $("#product");
  var id = new URLSearchParams(location.search).get("id");
  var idx = -1; P.forEach(function (p, i) { if (p.id === id) idx = i; });

  if (idx < 0) {
    document.title = "Product not found | Rubyn Bioceuticals";
    mount.innerHTML = '<div class="wrap notfound"><h1>We could not find that product</h1><p>The link may be out of date. Browse the full catalogue instead.</p><a class="btn" href="' + U.catUrl("#catalogue") + '">Back to catalogue</a></div>';
    return;
  }
  var p = P[idx], cat = U.catById[p.category];

  /* SEO */
  var title = p.name + " | " + cat.name + " | Rubyn Bioceuticals";
  document.title = title;
  function meta(sel, attr, val) { var m = $(sel); if (m) m.setAttribute(attr, val); }
  meta('meta[name="description"]', "content", p.name + ": " + p.short);
  meta('meta[property="og:title"]', "content", title);
  meta('meta[property="og:description"]', "content", p.short);
  var ld = { "@context": "https://schema.org", "@type": "Product", name: p.name, description: p.short, category: cat.name, brand: { "@type": "Brand", name: "Rubyn Bioceuticals" }, image: p.images.gallery.map(function (g) { return new URL(img(g.src), location.href).href; }) };
  var s = document.createElement("script"); s.type = "application/ld+json"; s.textContent = JSON.stringify(ld); document.head.appendChild(s);

  function list(items) { return '<ul class="ticks">' + items.map(function (x) { return "<li>" + esc(x) + "</li>"; }).join("") + "</ul>"; }
  function sec(idv, label, h, inner, cls) { return '<section class="psec ' + (cls || "") + '" id="' + idv + '"><div class="psec-h"><span>' + label + '</span><h2>' + h + "</h2></div><div class=\"psec-b\">" + inner + "</div></section>"; }

  var nav = [["overview", "Overview"], ["composition", "Composition"]];
  var html = "";

  /* gallery */
  var g = p.images.gallery;
  var thumbs = g.length > 1 ? '<div class="thumbs">' + g.map(function (x, i) { return '<button type="button" class="th' + (i ? "" : " on") + '" data-i="' + i + '" aria-label="Image ' + (i + 1) + '"><img loading="lazy" src="' + esc(img(x.src)) + '" alt=""></button>'; }).join("") + "</div>" : "";
  var top =
    '<div class="wrap">' +
    '<nav class="crumbs" aria-label="Breadcrumb"><ol><li><a href="' + U.homeUrl() + '">Home</a></li><li><a href="' + U.catUrl("#catalogue") + '">Products</a></li><li><a href="' + U.catUrl("?cat=" + cat.id + "#catalogue") + '">' + esc(cat.name) + '</a></li><li aria-current="page">' + esc(p.name) + "</li></ol></nav>" +
    '<div class="pd-top" style="--accent:' + esc(p.accent) + '">' +
      '<div class="gallery"><button type="button" class="stage" id="stage" aria-label="Enlarge image"><span class="ph"></span><img id="stageImg" src="' + esc(img(g[0].src)) + '" alt="' + esc(g[0].alt) + '" style="object-position:' + esc(p.images.cardFocus) + '" onload="this.classList.add(\'in\')"><span class="zoom" aria-hidden="true"><svg viewBox="0 0 24 24"><path d="M11 4a7 7 0 105.2 11.7l4 4 1.4-1.4-4-4A7 7 0 0011 4zm0 2a5 5 0 110 10 5 5 0 010-10zm-1 2v2H8v2h2v2h2v-2h2v-2h-2V8z" fill="currentColor"/></svg></span></button>' + thumbs + "</div>" +
      '<div class="pd-info">' +
        '<p class="eyebrow"><i></i><a href="' + U.catUrl("?cat=" + cat.id + "#catalogue") + '">' + esc(cat.name) + '</a></p>' +
        "<h1>" + esc(p.name) + "</h1>" +
        '<p class="tagline">' + esc(p.tagline) + "</p>" +
        '<ul class="meta"><li><span>Form</span>' + esc(p.form) + '</li><li><span>Key benefit</span>' + esc(p.highlight) + "</li></ul>" +
        '<p class="lead">' + esc(p.short) + "</p>" +
        '<div class="comp-chips">' + p.composition.slice(0, 5).map(function (c) { return "<span>" + esc(c.name) + (c.amount ? " <b>" + esc(c.amount) + "</b>" : "") + "</span>"; }).join("") + (p.composition.length > 5 ? "<span>+" + (p.composition.length - 5) + " more</span>" : "") + "</div>" +
        '<div class="actions"><a href="#" class="btn" data-enquire data-product="' + esc(p.name) + '">Enquire about ' + esc(p.name) + '</a>' +
        '<a href="#leaflet" class="btn btn-ghost">View product leaflet</a></div>' +
        '<a class="back" href="' + U.catUrl("?cat=" + cat.id + "#catalogue") + '">&larr; Back to catalogue</a>' +
      "</div></div></div>";

  /* sections */
  var body = sec("overview", "Overview", "About " + esc(p.name), p.description.map(function (d) { return "<p>" + esc(d) + "</p>"; }).join(""));
  body += sec("composition", "Composition", "Ingredients & composition",
    '<div class="comp-list">' + p.composition.map(function (c) {
      return '<div class="comp"><div class="comp-n"><b>' + esc(c.name) + "</b>" + (c.amount ? "<em>" + esc(c.amount) + "</em>" : "") + "</div>" + (c.role ? "<p>" + esc(c.role) + "</p>" : "") + "</div>";
    }).join("") + "</div>");
  nav.push(["fb", "Features & benefits"]);
  body += sec("fb", "Features & benefits", "Why " + esc(p.name),
    '<div class="two"><div><h3>Key features</h3>' + list(p.features) + '</div><div><h3>Benefits</h3>' + list(p.benefits) + "</div></div>");
  nav.push(["specs", "Specifications"]);
  body += sec("specs", "Specifications", "Product specifications",
    '<table class="spec"><tbody>' + p.specs.map(function (r) { return "<tr><th scope=\"row\">" + esc(r[0]) + "</th><td>" + esc(r[1]) + "</td></tr>"; }).join("") + "</tbody></table>");
  if (p.usage) { nav.push(["usage", "Usage"]); body += sec("usage", "Usage", "Dosage & usage", '<div class="callout"><b>Dosage</b><p>' + esc(p.usage.dosage) + "</p></div>" + (p.usage.notes && p.usage.notes.length ? list(p.usage.notes) : "")); }
  (p.sections || []).forEach(function (s, i) {
    var inner = (s.note ? '<p class="muted">' + esc(s.note) + "</p>" : "");
    if (s.items) inner += '<ul class="pills">' + s.items.map(function (x) { return "<li>" + esc(x) + "</li>"; }).join("") + "</ul>";
    if (s.rows) inner += '<div class="stats">' + s.rows.map(function (r) { return '<div><b>' + esc(r[0]) + "</b><span>" + esc(r[1]) + "</span></div>"; }).join("") + "</div>";
    if (s.table) inner += '<div class="tscroll"><table class="spec cmp"><thead><tr>' + s.table.head.map(function (h) { return "<th>" + esc(h) + "</th>"; }).join("") + "</tr></thead><tbody>" + s.table.rows.map(function (r) { return "<tr>" + r.map(function (c, j) { return j ? "<td>" + esc(c) + "</td>" : '<th scope="row">' + esc(c) + "</th>"; }).join("") + "</tr>"; }).join("") + "</tbody></table></div>";
    var sid = "extra" + i; nav.push([sid, s.title.length > 26 ? "More details" : s.title]);
    body += sec(sid, "Details", esc(s.title), inner);
  });
  nav.push(["leaflet", "Leaflet"]);
  body += sec("leaflet", "Product leaflet", "Original Rubyn leaflet",
    '<p class="muted">The full leaflet exactly as supplied by Rubyn Bioceuticals. Select a page to enlarge.</p><div class="leaflets">' +
    p.leaflets.map(function (l, i) { return '<button type="button" class="lf" data-lf="' + i + '"><img loading="lazy" src="' + esc(img(l)) + '" alt="' + esc(p.name) + ' leaflet page ' + (i + 1) + '"><span>Page ' + (i + 1) + "</span></button>"; }).join("") + "</div>", "last");

  /* related, prev/next */
  var rel = (p.related || []).map(function (rid) { return P.filter(function (x) { return x.id === rid; })[0]; }).filter(Boolean);
  var prev = P[(idx + P.length - 1) % P.length], next = P[(idx + 1) % P.length];
  var relHtml = '<section class="related"><div class="wrap"><div class="sec-head"><div><p class="kicker">Keep exploring</p><h2>Related products</h2></div><a class="btn btn-ghost" href="' + U.catUrl("#catalogue") + '">All products</a></div><div class="grid">' + rel.map(function (x, i) { return U.card(x, i); }).join("") + "</div>" +
    '<div class="pn"><a href="' + U.detailUrl(prev.id).replace(/^pages\//, "") + '"><small>&larr; Previous</small>' + esc(prev.name) + '</a><a href="' + U.detailUrl(next.id).replace(/^pages\//, "") + '"><small>Next &rarr;</small>' + esc(next.name) + "</a></div></div></section>";

  mount.innerHTML = top + '<div class="wrap pd-body"><aside class="toc" aria-label="On this page"><div class="toc-in"><p>On this page</p>' + nav.map(function (n) { return '<a href="#' + n[0] + '">' + esc(n[1]) + "</a>"; }).join("") + '</div></aside><div class="pd-main">' + body + "</div></div>" + relHtml;
  /* detail-page URLs live in the same folder as product-details.html: fix links from card helper */
  $$(".related .card a, .related .btn-block").forEach(function (a) { var h = a.getAttribute("href"); if (h && h.indexOf("pages/") === 0) a.setAttribute("href", h.slice(6)); });

  /* gallery behaviour */
  var stageImg = $("#stageImg");
  $$(".th").forEach(function (b) { b.addEventListener("click", function () {
    var i = +b.getAttribute("data-i"); $$(".th").forEach(function (x) { x.classList.toggle("on", x === b); });
    stageImg.classList.remove("in"); stageImg.src = img(g[i].src); stageImg.alt = g[i].alt; stageImg.setAttribute("data-i", i);
  }); });

  /* lightbox */
  var lb = document.createElement("div"); lb.className = "lightbox"; lb.hidden = true;
  lb.innerHTML = '<button class="lb-x" aria-label="Close">&times;</button><button class="lb-p" aria-label="Previous">&#8249;</button><button class="lb-n" aria-label="Next">&#8250;</button><div class="lb-s"><img alt=""></div><p class="lb-c"></p>';
  document.body.appendChild(lb);
  var set = [], at = 0, lbImg = $("img", lb), lbC = $(".lb-c", lb);
  function show(i) { at = (i + set.length) % set.length; lbImg.src = set[at].src; lbImg.alt = set[at].alt; lbC.textContent = set[at].alt + "  (" + (at + 1) + "/" + set.length + ")"; lb.classList.remove("zoomed"); }
  function open(items, i) { set = items; lb.hidden = false; document.body.classList.add("noscroll"); show(i); $(".lb-x", lb).focus(); }
  function close() { lb.hidden = true; document.body.classList.remove("noscroll"); }
  $(".lb-x", lb).onclick = close; $(".lb-p", lb).onclick = function () { show(at - 1); }; $(".lb-n", lb).onclick = function () { show(at + 1); };
  $(".lb-s", lb).onclick = function () { lb.classList.toggle("zoomed"); };
  lb.addEventListener("click", function (e) { if (e.target === lb) close(); });
  document.addEventListener("keydown", function (e) { if (lb.hidden) return; if (e.key === "Escape") close(); if (e.key === "ArrowLeft") show(at - 1); if (e.key === "ArrowRight") show(at + 1); });
  $("#stage").addEventListener("click", function () { open(g.map(function (x) { return { src: img(x.src), alt: x.alt }; }), +stageImg.getAttribute("data-i") || 0); });
  $$(".lf").forEach(function (b) { b.addEventListener("click", function () { open(p.leaflets.map(function (l, i) { return { src: img(l), alt: p.name + " leaflet, page " + (i + 1) }; }), +b.getAttribute("data-lf")); }); });

  /* scroll-spy */
  var links = $$(".toc a"), secs = links.map(function (a) { return $(a.getAttribute("href")); });
  if ("IntersectionObserver" in window) {
    var io = new IntersectionObserver(function (es) { es.forEach(function (e) { if (e.isIntersecting) { links.forEach(function (a) { a.classList.toggle("on", a.getAttribute("href") === "#" + e.target.id); }); } }); }, { rootMargin: "-30% 0px -60% 0px" });
    secs.forEach(function (s) { s && io.observe(s); });
  }
})();
