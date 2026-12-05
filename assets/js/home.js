/* Company website home page: fills stats, visual, therapy areas, featured products,
   dosage-form browser and contact cards from products.js / config.js. */
(function () {
  "use strict";
  var U = window.RubynUI, esc = U.esc, $ = U.$, img = U.img;
  var P = window.RUBYN_PRODUCTS, C = window.RUBYN_CATEGORIES, CFG = window.RUBYN_CONFIG || {};
  function byId(id) { return P.filter(function (p) { return p.id === id; })[0]; }

  /* stats */
  var forms = {}; P.forEach(function (p) { forms[p.form.split(" (")[0].replace(/ capsules$/, "")] = 1; });
  $("#homeStats").innerHTML = '<div><b>' + P.length + '</b><span>Products</span></div><div><b>' + C.length + '</b><span>Therapy areas</span></div><div><b>' + Object.keys(forms).length + '</b><span>Dosage forms</span></div>';

  /* hero visual: logo badge + three pack photos */
  var pick = ["calbyn", "genvest-500", "megavyn-5g"].map(byId).filter(Boolean);
  $("#homeVisual").innerHTML =
    '<div class="hv-logo"><img src="' + esc(img(window.RUBYN_BRAND.logo)) + '" alt="Rubyn Bioceuticals logo" width="220" height="220"></div>' +
    pick.map(function (p, i) {
      return '<a class="hm hm' + (i + 1) + '" href="' + U.detailUrl(p.id) + '" style="--accent:' + esc(p.accent) + '"><img src="' + esc(img(p.images.card)) + '" alt="' + esc(p.name) + '" style="object-position:' + esc(p.images.cardFocus) + '" fetchpriority="' + (i ? "low" : "high") + '"><span>' + esc(p.name) + '</span></a>';
    }).join("");

  /* optional company story + facts from config.js */
  if (CFG.about) $("#aboutText").textContent = CFG.about;
  if (CFG.facts && CFG.facts.length) {
    var fl = $("#aboutFacts");
    fl.innerHTML = CFG.facts.filter(function (f) { return f && f.label && f.value; }).map(function (f) { return "<div><dt>" + esc(f.label) + "</dt><dd>" + esc(f.value) + "</dd></div>"; }).join("");
    fl.hidden = !fl.children.length;
  }

  /* therapy areas -> catalogue filtered */
  $("#areaGrid").innerHTML = C.map(function (c, i) {
    var names = P.filter(function (p) { return p.category === c.id; }).map(function (p) { return esc(p.name); }).join(" · ");
    return '<a class="area" href="' + U.catUrl("?cat=" + c.id + "#catalogue") + '"><span class="n">0' + (i + 1) + '</span><h3>' + esc(c.name) + '</h3><p>' + esc(c.blurb) + '</p><small>' + names + '</small></a>';
  }).join("");

  /* featured products (ids listed in products.js) */
  var feat = (window.RUBYN_FEATURED || []).map(byId).filter(Boolean);
  $("#featGrid").innerHTML = feat.map(function (p, i) { return U.card(p, i); }).join("");

  /* dosage forms */
  var order = [], count = {};
  P.forEach(function (p) { if (!count[p.form]) { count[p.form] = []; order.push(p.form); } count[p.form].push(p.name); });
  $("#formGrid").innerHTML = order.map(function (f) {
    return '<a class="form-tile" href="' + U.catUrl("?form=" + encodeURIComponent(f) + "#catalogue") + '"><b>' + count[f].length + '</b><h3>' + esc(f) + '</h3><p>' + count[f].map(esc).join(", ") + '</p></a>';
  }).join("");

  /* contact cards: only what is configured */
  var rows = [];
  if (CFG.email) rows.push(["Email", '<a href="mailto:' + esc(CFG.email) + '">' + esc(CFG.email) + "</a>"]);
  if (CFG.phone) rows.push(["Phone", '<a href="tel:' + esc(CFG.phone.replace(/[^+\d]/g, "")) + '">' + esc(CFG.phone) + "</a>"]);
  if (CFG.whatsapp) rows.push(["WhatsApp", '<a href="https://wa.me/' + esc(CFG.whatsapp) + '" target="_blank" rel="noopener">Chat with us</a>']);
  if (CFG.address) rows.push(["Address", esc(CFG.address)]);
  if (CFG.website) rows.push(["Website", '<a href="' + esc(CFG.website) + '" rel="noopener">' + esc(CFG.website.replace(/^https?:\/\//, "")) + "</a>"]);
  if (!rows.length) rows.push(["Enquiries", '<a href="#" data-enquire>Use the enquiry form</a>'], ["Catalogue", '<a href="' + U.catUrl() + '">Browse all products</a>']);
  $("#contactCards").innerHTML = rows.map(function (r) { return "<li><span>" + r[0] + "</span>" + r[1] + "</li>"; }).join("");
})();
