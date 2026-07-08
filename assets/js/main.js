/* ==========================================================================
   Perfecto Ave. Beauty Salon — main.js
   Lightweight, dependency-free. Mobile nav, scroll reveal, smooth anchors.
   ========================================================================== */
(function () {
  "use strict";

  /* ---------- Mobile nav toggle ---------- */
  var toggle = document.getElementById("navToggle");
  var menu = document.getElementById("primaryMenu");

  if (toggle && menu) {
    toggle.addEventListener("click", function () {
      var open = menu.classList.toggle("is-open");
      toggle.setAttribute("aria-expanded", open ? "true" : "false");
      document.body.style.overflow = open ? "hidden" : "";
    });

    // Close on link click (mobile)
    menu.querySelectorAll("a").forEach(function (link) {
      link.addEventListener("click", function () {
        if (menu.classList.contains("is-open")) {
          menu.classList.remove("is-open");
          toggle.setAttribute("aria-expanded", "false");
          document.body.style.overflow = "";
        }
      });
    });

    // Close on Escape
    document.addEventListener("keydown", function (e) {
      if (e.key === "Escape" && menu.classList.contains("is-open")) {
        menu.classList.remove("is-open");
        toggle.setAttribute("aria-expanded", "false");
        document.body.style.overflow = "";
      }
    });
  }

  /* ---------- Year in footer ---------- */
  var yearEl = document.getElementById("year");
  if (yearEl) {
    yearEl.textContent = String(new Date().getFullYear());
  }

  /* ---------- Scroll reveal ---------- */
  var revealTargets = [
    ".hero__copy > *",
    ".hero__media",
    ".section-head",
    ".story__copy p",
    ".story__media",
    ".menu-card",
    ".sig-card",
    ".look",
    ".community__media",
    ".community__copy > *",
    ".branch-group",
    ".visit__copy > *",
    ".visit__map",
    ".site-footer__inner > *",
  ];

  var selector = revealTargets.join(", ");
  var els = document.querySelectorAll(selector);

  // Only enable reveal if IntersectionObserver is supported and motion is allowed
  var reduceMotion = window.matchMedia("(prefers-reduced-motion: reduce)").matches;
  var ioSupported = "IntersectionObserver" in window;

  if (ioSupported && !reduceMotion) {
    els.forEach(function (el) { el.classList.add("reveal"); });

    var io = new IntersectionObserver(function (entries) {
      entries.forEach(function (entry) {
        if (entry.isIntersecting) {
          entry.target.classList.add("is-visible");
          io.unobserve(entry.target);
        }
      });
    }, { rootMargin: "0px 0px -8% 0px", threshold: 0.08 });

    els.forEach(function (el) { io.observe(el); });
  }

  /* ---------- Subtle parallax on hero image (desktop only) ---------- */
  var heroMedia = document.querySelector(".hero__media img");
  if (heroMedia && !reduceMotion && window.matchMedia("(pointer: fine)").matches) {
    var ticking = false;
    window.addEventListener("scroll", function () {
      if (!ticking) {
        window.requestAnimationFrame(function () {
          var offset = window.scrollY;
          if (offset < 800) {
            heroMedia.style.transform = "translateY(" + (offset * 0.04) + "px) scale(1.02)";
          }
          ticking = false;
        });
        ticking = true;
      }
    }, { passive: true });
  }

  /* ---------- Header shrink on scroll ---------- */
  var header = document.querySelector(".site-header");
  if (header) {
    var lastScroll = 0;
    window.addEventListener("scroll", function () {
      var y = window.scrollY;
      if (y > 40) {
        header.style.boxShadow = "0 4px 20px -8px rgba(34,24,19,0.12)";
      } else {
        header.style.boxShadow = "none";
      }
      lastScroll = y;
    }, { passive: true });
  }

})();
