// Shramlekha website: store links, the mobile menu, reveal on scroll, the voice hero, the phone install bar,
// privacy-friendly event tracking and the overtime calculator. No libraries, so pages stay fast on slow data.
(function () {
  // ---- Settings you can change ----------------------------------------------------------------------------
  // Paste the store links here once the app is live; until then the buttons say "Coming soon".
  var STORE = {
    ios: "",     // e.g. "https://apps.apple.com/in/app/id0000000000"
    android: ""  // e.g. "https://play.google.com/store/apps/details?id=com.sahastrastack.shramlekha"
  };
  // Analytics is off until one of these is filled in. Both are cookie-free, so no cookie banner is needed.
  // Plausible: the site name you add at plausible.io, e.g. "abhaykorat.com".
  // Umami: the website ID from cloud.umami.is. Update the privacy page when you switch one on.
  var ANALYTICS = { plausible: "", umami: "" };
  // ----------------------------------------------------------------------------------------------------------

  var BASE = "/ShramlekhaApp";
  var reduce = window.matchMedia && matchMedia("(prefers-reduced-motion: reduce)").matches;
  var ua = navigator.userAgent || "";
  var platform = /android/i.test(ua) ? "android"
    : (/iPhone|iPad|iPod/.test(ua) || (/Macintosh/.test(ua) && navigator.maxTouchPoints > 1)) ? "ios" : "";

  // ---- Analytics -------------------------------------------------------------------------------------------
  if (ANALYTICS.plausible) {
    window.plausible = window.plausible || function () { (window.plausible.q = window.plausible.q || []).push(arguments); };
    var p = document.createElement("script"); p.defer = true; p.src = "https://plausible.io/js/script.js";
    p.setAttribute("data-domain", ANALYTICS.plausible); document.head.appendChild(p);
  } else if (ANALYTICS.umami) {
    var u = document.createElement("script"); u.defer = true; u.src = "https://cloud.umami.is/script.js";
    u.setAttribute("data-website-id", ANALYTICS.umami); document.head.appendChild(u);
  }
  function track(name, props) {
    props = props || {};
    props.lang = document.documentElement.lang;
    try {
      if (window.plausible) window.plausible(name, { props: props });
      else if (window.umami && window.umami.track) window.umami.track(name, props);
    } catch (e) { /* tracking must never break the page */ }
  }

  // ---- /get/: send a phone straight to its store ---------------------------------------------------------
  if (document.body.hasAttribute("data-get")) {
    var dest = platform ? STORE[platform] : "";
    var saved = "";
    try { saved = localStorage.getItem("shl_lang") || ""; } catch (e) {}
    var l = (saved || navigator.language || "").slice(0, 2);
    track("QR open", { platform: platform || "other", live: dest ? "yes" : "no" });
    location.replace(dest || (BASE + (l === "gu" ? "/gu/" : l === "hi" ? "/hi/" : "/") + "#download"));
    return;
  }

  // ---- Store buttons ---------------------------------------------------------------------------------------
  document.querySelectorAll("[data-store]").forEach(function (a) {
    var url = STORE[a.getAttribute("data-store")];
    if (url) { a.href = url; a.removeAttribute("aria-disabled"); var s = a.querySelector("[data-soon]"); if (s) s.remove(); }
  });
  // Main "Get the app" buttons go straight to this phone's store once it is live.
  if (platform && STORE[platform]) {
    document.querySelectorAll("[data-install]").forEach(function (a) { a.href = STORE[platform]; });
  }

  // ---- Event tracking: calls to action, language switch, demo play, scroll depth -------------------------
  document.addEventListener("click", function (e) {
    var a = e.target.closest && e.target.closest("a");
    if (!a) return;
    // Remember the language or country the visitor picked. Nobody is redirected because of it.
    var picked = (a.closest(".langs") || a.hasAttribute("data-market")) && a.getAttribute("hreflang");
    if (picked) { try { localStorage.setItem("shl_lang", picked); } catch (err) {} }
    if (a.hasAttribute("data-cta")) {
      track("CTA click", { where: a.getAttribute("data-cta"), store: a.getAttribute("data-store") || platform || "web" });
    } else if (a.closest(".langs") && a.getAttribute("aria-current") !== "true") {
      track("Language switch", { to: a.getAttribute("hreflang") || "" });
    }
  });
  var demo = document.querySelector("video[data-demo]");
  if (demo) demo.addEventListener("play", function once() { track("Demo play"); demo.removeEventListener("play", once); });
  var marks = [25, 50, 75, 100], ticking = false;
  window.addEventListener("scroll", function () {
    if (ticking) return; ticking = true;
    requestAnimationFrame(function () {
      ticking = false;
      var h = document.documentElement.scrollHeight - innerHeight;
      var pct = h > 0 ? (scrollY / h) * 100 : 100;
      while (marks.length && pct >= marks[0] - 1) track("Scroll depth", { percent: String(marks.shift()) });
    });
  }, { passive: true });

  // ---- Which sections get read: the plans block and opened questions ---------------------------------------
  var plans = document.getElementById("plans");
  if (plans && "IntersectionObserver" in window) {
    var po = new IntersectionObserver(function (es) { if (es[0].isIntersecting) { track("Pricing view"); po.disconnect(); } }, { threshold: 0.25 });
    po.observe(plans);
  }
  document.querySelectorAll("details").forEach(function (d) {
    d.addEventListener("toggle", function () { if (d.open) track("FAQ open", { question: d.querySelector("summary").textContent.slice(0, 80) }); });
  });

  // ---- Pay calculators -----------------------------------------------------------------------------------
  document.querySelectorAll("[data-calc]").forEach(function (form) {
    var cur = form.getAttribute("data-cur");
    var locale = cur === "GBP" ? "en-GB" : cur === "USD" ? "en-US" : "en-IN";
    var money = new Intl.NumberFormat(locale, { style: "currency", currency: cur, maximumFractionDigits: 2 });
    var run = function () {
      var v = {};
      form.querySelectorAll("[data-k]").forEach(function (i) { var x = parseFloat(i.value); v[i.getAttribute("data-k")] = isFinite(x) && x > 0 ? x : 0; });
      var regular = 0, ot = 0, total, due, kind = form.getAttribute("data-calc");
      var perHour = v.shift ? v.rate / v.shift : 0;
      if (kind === "day") {
        regular = perHour * Math.min(v.hours, v.shift);
        ot = perHour * Math.max(v.hours - v.shift, 0) * v.mult;
      } else if (kind === "hourly") {
        regular = v.rate * v.reg; ot = v.rate * v.mult * v.oth;
      } else if (kind === "labor") {
        regular = v.workers * v.rate * v.days; ot = perHour * v.mult * v.oth;
      } else {
        regular = v.rate * (v.days + v.half / 2); ot = perHour * v.mult * v.oth;
      }
      total = regular + ot;
      due = total - (v.adv || 0) - (v.paid || 0);
      var out = { regular: regular, ot: ot, total: total, due: due };
      form.querySelectorAll("[data-o]").forEach(function (o) { o.textContent = money.format(out[o.getAttribute("data-o")]); });
    };
    form.addEventListener("input", function once() { track("Calculator used", { kind: form.getAttribute("data-calc") }); form.removeEventListener("input", once); });
    form.addEventListener("input", run); run();
  });

  // ---- Mobile menu -----------------------------------------------------------------------------------------
  var t = document.querySelector(".navtoggle"), m = document.querySelector(".menu");
  if (t && m) t.addEventListener("click", function () {
    var open = m.classList.toggle("open"); t.setAttribute("aria-expanded", open ? "true" : "false");
  });

  // ---- Reveal on scroll (also starts the diary and offline animations) -----------------------------------
  var hasIO = "IntersectionObserver" in window;
  if (hasIO) {
    var io = new IntersectionObserver(function (es) {
      es.forEach(function (e) { if (e.isIntersecting) { e.target.classList.add("in"); io.unobserve(e.target); } });
    }, { rootMargin: "0px 0px -8% 0px" });
    document.querySelectorAll(".reveal").forEach(function (el) { io.observe(el); });
  } else {
    document.querySelectorAll(".reveal").forEach(function (el) { el.classList.add("in"); });
  }

  // ---- Phone install bar: after the hero, hidden again near the download section and footer --------------
  var bar = document.querySelector("[data-installbar]");
  if (bar && hasIO) {
    bar.hidden = false;
    var pastTop = false, nearEnd = false;
    var paint = function () { bar.classList.toggle("show", pastTop && !nearEnd); };
    var top = document.querySelector(".hero") || document.querySelector("main h1");
    if (top) new IntersectionObserver(function (es) { pastTop = !es[0].isIntersecting && es[0].boundingClientRect.top < 0; paint(); }).observe(top);
    else { pastTop = true; }
    var ends = [document.getElementById("download"), document.querySelector("footer")].filter(Boolean);
    var seen = new Set();
    var endIO = new IntersectionObserver(function (es) {
      es.forEach(function (e) { if (e.isIntersecting) seen.add(e.target); else seen.delete(e.target); });
      nearEnd = seen.size > 0; paint();
    });
    ends.forEach(function (el) { endIO.observe(el); });
    paint();
  }

  // ---- Voice hero: mic listens, the sentence types out, then becomes a saved khata row -------------------
  var v = document.querySelector("[data-voice]");
  if (v && !reduce) {
    var said = v.querySelector(".vsaid"), text = said.getAttribute("data-said");
    var chars = Array.from ? Array.from(text) : text.split("");
    var timer = null, visible = true;
    var later = function (fn, ms) { timer = setTimeout(fn, ms); };
    var cycle = function () {
      if (!visible || document.hidden) { later(cycle, 800); return; }
      v.setAttribute("data-phase", "listen");
      said.textContent = "";
      var i = 0;
      later(function type() {
        if (i < chars.length) { said.textContent = "“" + chars.slice(0, ++i).join("") + "”"; later(type, 70); }
        else later(function () { v.setAttribute("data-phase", "saved"); later(cycle, 3600); }, 650);
      }, 1100);
    };
    if (hasIO) new IntersectionObserver(function (es) { visible = es[0].isIntersecting; }).observe(v);
    cycle();
  }

  // ---- Overtime calculator (only on the overtime page) ---------------------------------------------------
  var f = document.getElementById("otcalc");
  if (f) {
    var inr = function (n) { return "₹" + (Math.round(n * 100) / 100).toLocaleString("en-IN", { maximumFractionDigits: 2 }); };
    var val = function (id) { var x = parseFloat(document.getElementById(id).value); return isFinite(x) && x > 0 ? x : 0; };
    var run = function () {
      var type = document.getElementById("ot-type").value;
      var wage = val("ot-wage"), days = val("ot-days") || 26, hours = val("ot-hours") || 8, ot = val("ot-ot"), mult = parseFloat(document.getElementById("ot-mult").value) || 2;
      document.getElementById("ot-days-row").style.display = type === "month" ? "" : "none";
      var daily = type === "month" ? wage / days : wage;
      var hourly = hours ? daily / hours : 0;
      document.getElementById("ot-hourly").textContent = inr(hourly);
      document.getElementById("ot-rate").textContent = inr(hourly * mult);
      document.getElementById("ot-pay").textContent = inr(hourly * mult * ot);
    };
    f.addEventListener("input", function once() { track("Overtime calculated"); f.removeEventListener("input", once); });
    f.addEventListener("input", run); f.addEventListener("change", run); run();
  }
})();
