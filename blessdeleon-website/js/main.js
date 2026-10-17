/* Bless De Leon landing page interactions.
   In Elementor: paste inside <script> tags in an HTML widget placed at the
   bottom of the page, or in Elementor > Custom Code (location: Body End). */
(function () {
  "use strict";
  var doc = document.documentElement;
  var reduce = window.matchMedia("(prefers-reduced-motion: reduce)").matches;
  var finePointer = window.matchMedia("(pointer: fine)").matches;
  doc.classList.add("bd-js");

  // Nav shrink and mobile sticky CTA
  var nav = document.querySelector(".bd-nav");
  var sticky = document.querySelector(".bd-sticky");
  var hero = document.querySelector(".bd-hero");
  var final = document.querySelector("#book");
  function onScroll() {
    var y = window.scrollY;
    if (nav) nav.classList.toggle("is-scrolled", y > 20);
    if (sticky && hero) {
      var pastHero = y > hero.offsetTop + hero.offsetHeight - 120;
      var atFinal = final && final.getBoundingClientRect().top < window.innerHeight * 0.8;
      sticky.classList.toggle("is-on", pastHero && !atFinal);
    }
  }
  window.addEventListener("scroll", onScroll, { passive: true });
  onScroll();

  // Scroll reveal: only elements below the first screen start hidden
  var reveals = [].slice.call(document.querySelectorAll(".bd-reveal"));
  if (!reduce && "IntersectionObserver" in window) {
    var io = new IntersectionObserver(function (entries) {
      entries.forEach(function (e) {
        if (e.isIntersecting) {
          e.target.classList.remove("is-pending");
          io.unobserve(e.target);
        }
      });
    }, { rootMargin: "0px 0px -8% 0px", threshold: 0.05 });
    reveals.forEach(function (el) {
      if (el.getBoundingClientRect().top > window.innerHeight) {
        el.classList.add("is-pending");
        io.observe(el);
      }
    });
  }

  // Count-up numbers
  function countUp(el) {
    var end = parseFloat(el.getAttribute("data-count"));
    var prefix = el.getAttribute("data-prefix") || "";
    var suffix = el.getAttribute("data-suffix") || "";
    if (reduce) { el.textContent = prefix + end.toLocaleString("en-PH") + suffix; return; }
    var start = performance.now();
    var dur = 1400;
    (function tick(now) {
      var p = Math.min((now - start) / dur, 1);
      var eased = 1 - Math.pow(1 - p, 3);
      el.textContent = prefix + Math.round(end * eased).toLocaleString("en-PH") + suffix;
      if (p < 1) requestAnimationFrame(tick);
    })(start);
  }
  document.querySelectorAll("[data-count]").forEach(countUp);

  // Hero activity feed
  var toasts = [].slice.call(document.querySelectorAll(".bd-toast"));
  if (toasts.length) {
    var t = 0;
    toasts[0].classList.add("is-on");
    if (!reduce) {
      setInterval(function () {
        var cur = toasts[t];
        cur.classList.remove("is-on");
        cur.classList.add("is-off");
        setTimeout(function () { cur.classList.remove("is-off"); }, 500);
        t = (t + 1) % toasts.length;
        toasts[t].classList.add("is-on");
      }, 2800);
    }
  }

  // System steps: tabs that auto-advance, pause on hover or focus
  var system = document.querySelector(".bd-system");
  if (system) {
    var tabs = [].slice.call(system.querySelectorAll(".bd-step"));
    var panels = [].slice.call(system.querySelectorAll(".bd-panel"));
    var DUR = 6500;
    var idx = 0;
    var timer = null;
    var userPicked = false;
    system.style.setProperty("--bd-dur", DUR + "ms");

    function show(i, focus) {
      idx = i;
      tabs.forEach(function (tab, n) {
        var on = n === i;
        tab.setAttribute("aria-selected", on ? "true" : "false");
        tab.tabIndex = on ? 0 : -1;
        // restart the progress bar
        var bar = tab.querySelector(".bd-step__bar");
        if (bar) { bar.style.animation = "none"; void bar.offsetWidth; bar.style.animation = ""; }
      });
      panels.forEach(function (p, n) {
        p.hidden = n !== i;
        if (n === i) { p.style.animation = "none"; void p.offsetWidth; p.style.animation = ""; }
      });
      if (focus) tabs[i].focus();
    }
    function schedule() {
      clearTimeout(timer);
      if (reduce || userPicked) return;
      timer = setTimeout(function () {
        if (!system.classList.contains("is-paused")) show((idx + 1) % tabs.length);
        schedule();
      }, DUR);
    }
    tabs.forEach(function (tab, n) {
      tab.addEventListener("click", function () { userPicked = true; system.classList.add("is-paused"); show(n); });
      tab.addEventListener("keydown", function (e) {
        var dir = e.key === "ArrowDown" || e.key === "ArrowRight" ? 1 : e.key === "ArrowUp" || e.key === "ArrowLeft" ? -1 : 0;
        if (!dir) return;
        e.preventDefault();
        userPicked = true;
        show((idx + dir + tabs.length) % tabs.length, true);
      });
    });
    system.addEventListener("mouseenter", function () { system.classList.add("is-paused"); });
    system.addEventListener("mouseleave", function () { if (!userPicked) system.classList.remove("is-paused"); });

    // Only start cycling when the section is on screen
    if ("IntersectionObserver" in window) {
      new IntersectionObserver(function (entries) {
        if (entries[0].isIntersecting) { show(idx); schedule(); }
        else clearTimeout(timer);
      }, { threshold: 0.3 }).observe(system);
    } else { schedule(); }
    show(0);
  }

  // Cursor spotlight on cards
  if (finePointer) {
    document.querySelectorAll(".bd-card").forEach(function (card) {
      card.addEventListener("pointermove", function (e) {
        var r = card.getBoundingClientRect();
        card.style.setProperty("--bd-x", (e.clientX - r.left) + "px");
        card.style.setProperty("--bd-y", (e.clientY - r.top) + "px");
      });
    });
  }

  // Magnetic primary buttons
  if (finePointer && !reduce) {
    document.querySelectorAll(".bd-btn--magnetic").forEach(function (btn) {
      btn.addEventListener("pointermove", function (e) {
        var r = btn.getBoundingClientRect();
        btn.style.setProperty("--bd-mx", ((e.clientX - r.left - r.width / 2) * 0.18) + "px");
        btn.style.setProperty("--bd-my", ((e.clientY - r.top - r.height / 2) * 0.3) + "px");
      });
      btn.addEventListener("pointerleave", function () {
        btn.style.setProperty("--bd-mx", "0px");
        btn.style.setProperty("--bd-my", "0px");
      });
    });
  }

  // FAQ: keep one answer open at a time
  var faqs = [].slice.call(document.querySelectorAll(".bd-faq details"));
  faqs.forEach(function (d) {
    d.addEventListener("toggle", function () {
      if (d.open) faqs.forEach(function (o) { if (o !== d) o.open = false; });
    });
  });
})();
