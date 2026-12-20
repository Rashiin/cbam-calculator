// CBAM default-vs-actual cost calculator. All figures come from data.json (built from official texts).
(function () {
  "use strict";

  var T = {
    tr: {
      brand: "SKDM hesaplayıcı",
      h1: "Varsayılan değerler size ne kadara mal oluyor?",
      lead: "AB'deki alıcınız, sizin ürününüz için SKDM sertifikası satın alacak. Gerçek emisyon veriniz yoksa varsayılan değerler kullanılır ve fatura büyür. Ürününüzü ve miktarınızı girin, farkı görün.",
      inputs: "Bilgileriniz", product: "Ürün", tonnes: "AB'ye yıllık ihracat (ton)", year: "İthalat yılı",
      actualTitle: "Gerçek emisyonunuz (tCO₂e / ton ürün)",
      actualHint: "Doğrulanmış tesis verinizi biliyorsanız girin. Bilmiyorsanız boş bırakın veya örnek değerle deneyin.",
      route: "Üretim yolunuz",
      direct: "Doğrudan", indirect: "Dolaylı (elektrik)",
      exampleBtn: "Örnek değerle dene",
      exampleNote: "Örnek: hurda + elektrik ark ocağı kullanan bir tesis için 0,45 tCO₂e/t. Bu gerçek bir tesis verisi değil, yalnızca gösterim amaçlıdır.",
      noExample: "Bu ürün için örnek değer yok. Kendi verinizi girin.",
      price: "SKDM sertifika fiyatı (€/tCO₂e)",
      priceNote: function (q, v, d) { return "2026 çeyrek fiyatları: " + q + ". Son yayımlanan: " + v + " € (" + d + "). 2027'den itibaren haftalık fiyat; değiştirebilirsiniz."; },
      defaultNote: function (p, v, m, r, oc) { return "Bu ürün için resmi varsayılan değer " + v + " tCO₂e/t" + (oc ? " (Türkiye için değer yok; 'Diğer ülkeler' tablosu geçerli)" : "") + ", seçilen yıl için %" + m + " ek pay ile. Varsayılan değer üretim yolu: " + r + "."; },
      result: "Sonuç", withDefault: "Varsayılan değerlerle", withActual: "Gerçek verinizle",
      saving: "Gerçek veriyle yıllık fark", how: "Nasıl hesaplandı?",
      nextTitle: "Bu farkı gerçeğe dönüştürmek",
      nextBody: "Gerçek değerlerin kabul edilmesi için tesis verilerinin (yakıt, elektrik, hammadde, üretim) toplanması, hesaplanması ve akredite bir doğrulayıcı tarafından doğrulanması gerekir. İlk yıllık beyan 30 Eylül 2027'de, 2026 ithalatı için verilecek.",
      disclaimer: "Bu araç bilgilendirme amaçlıdır; resmi beyan veya danışmanlık yerine geçmez. Gerçek veri senaryosunda ücretsiz tahsis düzeltmesi, seçtiğiniz üretim yolunun kıyas değeriyle yaklaşık hesaplanır; resmi hesap tesisin doğrulanmış emisyon raporundan yapılır.",
      sources: "Kaynaklar ve varsayımlar",
      rowSeeDef: "Varsayılan gömülü emisyon, ek pay dahil (tCO₂e/t)", rowSeeAct: "Gerçek gömülü emisyon (tCO₂e/t)",
      rowFaDef: "Ücretsiz tahsis düzeltmesi, varsayılan (tCO₂e/t)", rowFaAct: "Ücretsiz tahsis düzeltmesi, sizin yolunuz (tCO₂e/t)",
      rowPayDef: "Sertifika / ton (varsayılan)", rowPayAct: "Sertifika / ton (gerçek)",
      rowCertDef: "Toplam sertifika (varsayılan)", rowCertAct: "Toplam sertifika (gerçek)",
      rowPrice: "Sertifika fiyatı (€)",
      formula: "Sertifika = ton × max(0, gömülü emisyon − SKDM faktörü × düzeltme faktörü × kıyas değeri). Maliyet = sertifika × fiyat. Türkiye'de 2026 için fiilen ödenen karbon fiyatı 0 kabul edildi.",
      warnMissing: "Bu ürün için bazı resmi değerler eksik; sonuç gösterilmiyor.",
      warnActualHigh: "Girdiğiniz gerçek değer varsayılandan yüksek. Bu durumda varsayılan değer daha ucuz olabilir.",
      warnSmall: "Not: Bir ithalatçının yıllık toplam ithalatı 50 tonun altındaysa SKDM yükümlülüğü yoktur.",
      perYear: "/ yıl", dataAsOf: "Veri tarihi: "
    },
    en: {
      brand: "CBAM calculator",
      h1: "What do default values cost you?",
      lead: "Your EU buyer will buy CBAM certificates for your product. Without your actual emissions data, default values apply and the bill grows. Enter your product and volume to see the gap.",
      inputs: "Your details", product: "Product", tonnes: "Yearly exports to the EU (tonnes)", year: "Import year",
      actualTitle: "Your actual emissions (tCO₂e per tonne of product)",
      actualHint: "Enter your verified plant data if you have it. If not, leave it empty or try the example.",
      route: "Your production route",
      direct: "Direct", indirect: "Indirect (electricity)",
      exampleBtn: "Try an example value",
      exampleNote: "Example: 0.45 tCO₂e/t for a plant using scrap in an electric arc furnace. This is not real plant data, it is for illustration only.",
      noExample: "No example value for this product. Enter your own data.",
      price: "CBAM certificate price (€/tCO₂e)",
      priceNote: function (q, v, d) { return "2026 quarterly prices: " + q + ". Latest published: €" + v + " (" + d + "). Weekly prices from 2027; you can change it."; },
      defaultNote: function (p, v, m, r, oc) { return "Official default value for this product: " + v + " tCO₂e/t" + (oc ? " (no value for Türkiye; the 'Other countries' table applies)" : "") + ", plus a " + m + "% mark-up for the chosen year. Route assumed by the default: " + r + "."; },
      result: "Result", withDefault: "With default values", withActual: "With your actual data",
      saving: "Yearly difference with actual data", how: "How is this calculated?",
      nextTitle: "Turning this gap into savings",
      nextBody: "For actual values to be accepted, plant data (fuels, electricity, raw materials, output) must be collected, calculated and checked by an accredited verifier. The first annual declaration, for 2026 imports, is due on 30 September 2027.",
      disclaimer: "This tool is for information only and does not replace an official declaration or professional advice. In the actual-data scenario the free allocation adjustment is approximated with the benchmark of the route you choose; the official figure comes from the plant's verified emissions report.",
      sources: "Sources and assumptions",
      rowSeeDef: "Default embedded emissions incl. mark-up (tCO₂e/t)", rowSeeAct: "Actual embedded emissions (tCO₂e/t)",
      rowFaDef: "Free allocation adjustment, default (tCO₂e/t)", rowFaAct: "Free allocation adjustment, your route (tCO₂e/t)",
      rowPayDef: "Certificates per tonne (default)", rowPayAct: "Certificates per tonne (actual)",
      rowCertDef: "Total certificates (default)", rowCertAct: "Total certificates (actual)",
      rowPrice: "Certificate price (€)",
      formula: "Certificates = tonnes × max(0, embedded emissions − CBAM factor × correction factor × benchmark). Cost = certificates × price. Carbon price effectively paid in Türkiye for 2026 taken as 0.",
      warnMissing: "Some official values are missing for this product, so no result is shown.",
      warnActualHigh: "Your actual value is higher than the default. In that case the default value may be cheaper.",
      warnSmall: "Note: an importer bringing in less than 50 tonnes a year in total has no CBAM obligation.",
      perYear: "/ year", dataAsOf: "Data as of: "
    }
  };

  var lang = (new URLSearchParams(location.search).get("lang") === "en") ? "en" : "tr";
  var data = null;
  var $ = function (id) { return document.getElementById(id); };
  var loc = function () { return lang === "tr" ? "tr-TR" : "en-GB"; };

  function num(v) { if (v === "" || v == null) return null; var n = parseFloat(String(v).replace(",", ".")); return isFinite(n) ? n : null; }
  function eur(v) { return new Intl.NumberFormat(loc(), { style: "currency", currency: "EUR", maximumFractionDigits: 0 }).format(v); }
  function fmt(v, d) { return new Intl.NumberFormat(loc(), { maximumFractionDigits: d, minimumFractionDigits: d }).format(v); }

  function product() { var id = $("product").value; return data.products.find(function (p) { return p.id === id; }); }
  function yearCfg() { return data.years[$("year").value]; }
  function routeOf(p, id) { return p.routes.find(function (r) { return r.id === id; }) || p.routes[0]; }

  function applyLang() {
    document.documentElement.lang = lang;
    document.querySelectorAll("[data-i18n]").forEach(function (el) {
      var v = T[lang][el.getAttribute("data-i18n")];
      if (typeof v === "string") el.textContent = v;
    });
    document.querySelectorAll(".lang button").forEach(function (b) { b.setAttribute("aria-pressed", String(b.dataset.lang === lang)); });
    document.title = lang === "tr" ? "SKDM / CBAM maliyet hesaplayıcı" : "CBAM cost calculator";
    if (data) { fillProducts(); fillRoutes(true); fillSources(); notes(); calc(); }
    var n = $("exampleNote"); if (n && !n.hidden) n.textContent = product().example ? T[lang].exampleNote : T[lang].noExample;
  }

  function fillProducts() {
    var sel = $("product"), cur = sel.value; sel.innerHTML = "";
    data.products.forEach(function (p) {
      var o = document.createElement("option"); o.value = p.id; o.textContent = p.name[lang] + " (CN " + p.cn + ")"; sel.appendChild(o);
    });
    if (cur) sel.value = cur;
  }
  function fillYears() {
    var sel = $("year");
    Object.keys(data.years).forEach(function (y) { var o = document.createElement("option"); o.value = y; o.textContent = y; sel.appendChild(o); });
    sel.value = data.defaultYear;
  }
  function fillRoutes(keep) {
    var p = product(), sel = $("route"), cur = sel.value; sel.innerHTML = "";
    p.routes.forEach(function (r) { var o = document.createElement("option"); o.value = r.id; o.textContent = r.name[lang]; sel.appendChild(o); });
    sel.value = keep && p.routes.some(function (r) { return r.id === cur; }) ? cur : p.defaultRoute;
    sel.parentElement.style.display = p.routes.length > 1 ? "" : "none";
  }
  function fillSources() {
    var ul = $("sourceList"); ul.innerHTML = "";
    data.sources.forEach(function (s) {
      var li = document.createElement("li"), a = document.createElement("a");
      a.href = s.url; a.target = "_blank"; a.rel = "noopener"; a.textContent = s.label[lang]; li.appendChild(a); ul.appendChild(li);
    });
    var li2 = document.createElement("li"); li2.textContent = T[lang].dataAsOf + data.asOf; ul.appendChild(li2);
  }
  function notes() {
    var p = product(), yc = yearCfg();
    var q = data.prices2026.filter(function (x) { return x.value != null; }).map(function (x) { return x.q + " " + (lang === "tr" ? fmt(x.value, 2) + " €" : "€" + fmt(x.value, 2)); }).join(", ");
    $("priceNote").textContent = T[lang].priceNote(q, fmt(data.latestPrice.value, 2), data.latestPrice.published);
    $("defaultNote").textContent = T[lang].defaultNote(p, fmt(p.defaultTotal, 3), Math.round(yc.markup[p.sector] * 100), routeOf(p, p.defaultRoute).name[lang], p.defaultFromOtherCountries);
  }

  function onProductChange() {
    var p = product();
    $("indirectWrap").style.display = p.countsIndirect ? "" : "none";
    $("actDirect").value = ""; $("actIndirect").value = "";
    $("exampleNote").hidden = true;
    fillRoutes(false); notes(); calc();
  }
  function onExample() {
    var p = product(), n = $("exampleNote");
    if (!p.example) { n.textContent = T[lang].noExample; n.hidden = false; return; }
    $("route").value = p.example.route;
    $("actDirect").value = p.example.direct;
    if (p.example.indirect != null) $("actIndirect").value = p.example.indirect;
    n.textContent = T[lang].exampleNote; n.hidden = false;
    calc();
  }

  function calc() {
    var p = product(), yc = yearCfg(), L = T[lang];
    var tonnes = num($("tonnes").value) || 0;
    var price = num($("price").value);
    var warn = $("warn"), msgs = [];

    var seeDef = p.defaultTotal * (1 + yc.markup[p.sector]);
    var faDef = yc.cbamFactor * yc.cscf * p.benchmarkDefault;
    var direct = num($("actDirect").value), indirect = num($("actIndirect").value);
    var seeAct = direct == null ? null : (p.countsIndirect ? (indirect == null ? null : direct + indirect) : direct);
    var faAct = yc.cbamFactor * yc.cscf * routeOf(p, $("route").value).benchmark;

    if (price == null) {
      warn.textContent = L.warnMissing; warn.hidden = false;
      ["valDef", "valAct", "valSave"].forEach(function (k) { $(k).textContent = "–"; });
      return;
    }
    var net = Math.max(0, price - (data.originCarbonPrice || 0));
    var payDef = Math.max(0, seeDef - faDef), certDef = tonnes * payDef, costDef = certDef * net;
    var payAct = seeAct == null ? null : Math.max(0, seeAct - faAct);
    var certAct = payAct == null ? null : tonnes * payAct, costAct = certAct == null ? null : certAct * net;

    var max = Math.max(costDef, costAct || 0) || 1;
    $("valDef").textContent = eur(costDef);
    $("barDef").style.width = (costDef / max * 100) + "%";
    $("valAct").textContent = costAct == null ? "–" : eur(costAct);
    $("barAct").style.width = costAct == null ? "0" : (costAct / max * 100) + "%";
    $("valSave").textContent = costAct == null ? "–" : eur(costDef - costAct) + " " + L.perYear;

    if (seeAct != null && costAct > costDef) msgs.push(L.warnActualHigh);
    if (tonnes > 0 && tonnes < 50) msgs.push(L.warnSmall);
    warn.textContent = msgs.join(" "); warn.hidden = msgs.length === 0;

    var rows = [
      [L.rowSeeDef, fmt(seeDef, 4)], [L.rowFaDef, fmt(faDef, 4)], [L.rowPayDef, fmt(payDef, 4)], [L.rowCertDef, fmt(certDef, 0)],
      [L.rowSeeAct, seeAct == null ? "–" : fmt(seeAct, 4)], [L.rowFaAct, fmt(faAct, 4)],
      [L.rowPayAct, payAct == null ? "–" : fmt(payAct, 4)], [L.rowCertAct, certAct == null ? "–" : fmt(certAct, 0)],
      [L.rowPrice, fmt(price, 2)]
    ];
    $("breakdown").innerHTML = "<p>" + L.formula + "</p><table>" +
      rows.map(function (r) { return "<tr><td>" + r[0] + "</td><td>" + r[1] + "</td></tr>"; }).join("") + "</table>";
  }

  document.querySelectorAll(".lang button").forEach(function (b) {
    b.addEventListener("click", function () {
      lang = b.dataset.lang;
      var u = new URL(location.href); u.searchParams.set("lang", lang); history.replaceState(null, "", u);
      applyLang();
    });
  });

  fetch("data.json").then(function (r) { return r.json(); }).then(function (d) {
    data = d;
    fillProducts(); $("product").value = "steel_hot_rolled_flat"; fillYears(); fillRoutes(false); fillSources();
    $("price").value = data.latestPrice.value;
    $("product").addEventListener("change", onProductChange);
    $("year").addEventListener("change", function () { notes(); calc(); });
    $("route").addEventListener("change", calc);
    $("exampleBtn").addEventListener("click", onExample);
    ["tonnes", "actDirect", "actIndirect", "price"].forEach(function (id) { $(id).addEventListener("input", calc); });
    applyLang();
    onProductChange();
  });
})();
