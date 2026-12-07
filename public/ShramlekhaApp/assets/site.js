// Shramlekha website: store links, the mobile menu, gentle reveal on scroll and the overtime calculator.
(function () {
  // Paste the store links here once the app is live; until then the buttons say "Coming soon".
  var STORE = {
    ios: "",     // e.g. "https://apps.apple.com/in/app/id0000000000"
    android: ""  // e.g. "https://play.google.com/store/apps/details?id=com.sahastrastack.shramlekha"
  };
  document.querySelectorAll("[data-store]").forEach(function (a) {
    var url = STORE[a.getAttribute("data-store")];
    if (url) { a.href = url; a.removeAttribute("aria-disabled"); var s = a.querySelector("[data-soon]"); if (s) s.remove(); }
  });

  var t = document.querySelector(".navtoggle"), m = document.querySelector(".menu");
  if (t && m) t.addEventListener("click", function () {
    var open = m.classList.toggle("open"); t.setAttribute("aria-expanded", open ? "true" : "false");
  });

  if ("IntersectionObserver" in window) {
    var io = new IntersectionObserver(function (es) {
      es.forEach(function (e) { if (e.isIntersecting) { e.target.classList.add("in"); io.unobserve(e.target); } });
    }, { rootMargin: "0px 0px -8% 0px" });
    document.querySelectorAll(".reveal").forEach(function (el) { io.observe(el); });
  } else {
    document.querySelectorAll(".reveal").forEach(function (el) { el.classList.add("in"); });
  }

  // Overtime calculator (only on the overtime page).
  var f = document.getElementById("otcalc");
  if (f) {
    var inr = function (n) { return "₹" + (Math.round(n * 100) / 100).toLocaleString("en-IN", { maximumFractionDigits: 2 }); };
    var v = function (id) { var x = parseFloat(document.getElementById(id).value); return isFinite(x) && x > 0 ? x : 0; };
    var run = function () {
      var type = document.getElementById("ot-type").value;
      var wage = v("ot-wage"), days = v("ot-days") || 26, hours = v("ot-hours") || 8, ot = v("ot-ot"), mult = parseFloat(document.getElementById("ot-mult").value) || 2;
      document.getElementById("ot-days-row").style.display = type === "month" ? "" : "none";
      var daily = type === "month" ? wage / days : wage;
      var hourly = hours ? daily / hours : 0;
      document.getElementById("ot-hourly").textContent = inr(hourly);
      document.getElementById("ot-rate").textContent = inr(hourly * mult);
      document.getElementById("ot-pay").textContent = inr(hourly * mult * ot);
    };
    f.addEventListener("input", run); f.addEventListener("change", run); run();
  }
})();
