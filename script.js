/* =========================================================
   김여진 — 포트폴리오
   header state · scroll spy · copy to clipboard · reveal
   ========================================================= */
(function () {
  "use strict";

  var doc = document;
  var header = doc.getElementById("siteHeader");
  var navLinks = Array.prototype.slice.call(doc.querySelectorAll(".site-nav a"));
  var sections = navLinks
    .map(function (a) { return doc.querySelector(a.getAttribute("href")); })
    .filter(Boolean);
  var toast = doc.getElementById("toast");
  var yearEl = doc.getElementById("year");
  var reduceMotion = window.matchMedia("(prefers-reduced-motion: reduce)").matches;

  /* ── footer year ───────────────────────────────────── */
  if (yearEl) yearEl.textContent = String(new Date().getFullYear());

  /* ── header border on scroll ───────────────────────── */
  var onScroll = function () {
    if (!header) return;
    header.classList.toggle("is-scrolled", window.scrollY > 8);
  };
  window.addEventListener("scroll", onScroll, { passive: true });
  onScroll();

  /* ── scroll spy ────────────────────────────────────── */
  var setActive = function (id) {
    navLinks.forEach(function (a) {
      var on = a.getAttribute("href") === "#" + id;
      a.classList.toggle("is-active", on);
      if (on) a.setAttribute("aria-current", "true");
      else a.removeAttribute("aria-current");

      // keep the active item visible in the scrollable mobile nav
      if (on && a.parentElement && a.parentElement.scrollWidth > a.parentElement.clientWidth) {
        var parent = a.parentElement;
        var target = a.offsetLeft - parent.clientWidth / 2 + a.offsetWidth / 2;
        if (!reduceMotion && typeof parent.scrollTo === "function") {
          parent.scrollTo({ left: Math.max(0, target), behavior: "smooth" });
        }
      }
    });
  };

  if ("IntersectionObserver" in window && sections.length) {
    var visible = new Map();
    var spy = new IntersectionObserver(
      function (entries) {
        entries.forEach(function (entry) {
          if (entry.isIntersecting) visible.set(entry.target.id, entry.intersectionRatio);
          else visible.delete(entry.target.id);
        });

        if (!visible.size) return;

        // pick the section closest to the top of the reading area
        var best = null;
        visible.forEach(function (_ratio, id) {
          var el = doc.getElementById(id);
          if (!el) return;
          var top = el.getBoundingClientRect().top;
          if (best === null || top < best.top) best = { id: id, top: top };
        });
        if (best) setActive(best.id);
      },
      { rootMargin: "-45% 0px -45% 0px", threshold: [0, 0.01, 0.5, 1] }
    );
    sections.forEach(function (el) { spy.observe(el); });
  }

  /* ── reveal on scroll ──────────────────────────────── */
  var revealEls = Array.prototype.slice.call(doc.querySelectorAll(".reveal"));
  if (!reduceMotion && "IntersectionObserver" in window) {
    var revealObs = new IntersectionObserver(
      function (entries) {
        entries.forEach(function (entry) {
          if (!entry.isIntersecting) return;
          var el = entry.target;
          // stagger siblings a little
          var delay = Number(el.dataset.delay || 0);
          window.setTimeout(function () { el.classList.add("is-in"); }, delay);
          revealObs.unobserve(el);
        });
      },
      { rootMargin: "0px 0px -8% 0px", threshold: 0.08 }
    );
    revealEls.forEach(function (el) { revealObs.observe(el); });
  } else {
    revealEls.forEach(function (el) { el.classList.add("is-in"); });
  }

  /* ── toast ─────────────────────────────────────────── */
  var toastTimer = null;
  var showToast = function (message) {
    if (!toast) return;
    toast.textContent = message;
    toast.classList.add("is-visible");
    window.clearTimeout(toastTimer);
    toastTimer = window.setTimeout(function () {
      toast.classList.remove("is-visible");
    }, 2200);
  };

  /* ── Korean object particle for the toast ───────────── */
  var withObjectParticle = function (word) {
    var code = word.charCodeAt(word.length - 1);
    if (code < 0xac00 || code > 0xd7a3) return word + "를";
    return word + ((code - 0xac00) % 28 === 0 ? "를" : "을");
  };

  /* ── copy to clipboard (with fallback for file://) ─── */
  var legacyCopy = function (text) {
    var area = doc.createElement("textarea");
    area.value = text;
    area.setAttribute("readonly", "");
    area.style.position = "fixed";
    area.style.top = "-1000px";
    area.style.opacity = "0";
    doc.body.appendChild(area);
    area.select();
    area.setSelectionRange(0, area.value.length);
    var ok = false;
    try { ok = doc.execCommand("copy"); } catch (e) { ok = false; }
    doc.body.removeChild(area);
    return ok;
  };

  var copyText = function (text) {
    if (navigator.clipboard && window.isSecureContext) {
      return navigator.clipboard.writeText(text).catch(function () {
        if (legacyCopy(text)) return Promise.resolve();
        return Promise.reject(new Error("copy failed"));
      });
    }
    return legacyCopy(text) ? Promise.resolve() : Promise.reject(new Error("copy failed"));
  };

  doc.addEventListener("click", function (event) {
    var btn = event.target.closest ? event.target.closest("[data-copy]") : null;
    if (!btn) return;
    event.preventDefault();

    var value = btn.getAttribute("data-copy");
    var label = btn.getAttribute("data-label") || "내용";
    var original = btn.textContent;

    copyText(value).then(
      function () {
        showToast(withObjectParticle(label) + " 복사했습니다");
        btn.classList.add("is-done");
        btn.textContent = "복사됨";
        window.setTimeout(function () {
          btn.classList.remove("is-done");
          btn.textContent = original;
        }, 1600);
      },
      function () {
        showToast("복사가 되지 않았습니다. 길게 눌러 직접 복사해 주세요.");
      }
    );
  });

  /* ── smooth anchor scroll (fallback for older engines) ─ */
  if (!("scrollBehavior" in doc.documentElement.style)) {
    doc.addEventListener("click", function (event) {
      var link = event.target.closest ? event.target.closest('a[href^="#"]') : null;
      if (!link) return;
      var id = link.getAttribute("href");
      if (id === "#" || id.length < 2) return;
      var target = doc.querySelector(id);
      if (!target) return;
      event.preventDefault();
      var top = target.getBoundingClientRect().top + window.pageYOffset - 76;
      window.scrollTo(0, top);
    });
  }
})();
