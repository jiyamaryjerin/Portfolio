/* =========================================================
   Jiya Mary Jerin — Portfolio behaviour
   1. Scroll reveals + reading progress
   2. Infinite skill marquees (row 1 left, row 2 right, row 3 left)
   3. Projects carousel (auto-advance every 5s, arrows, dots, swipe)
   ========================================================= */
(function () {
  "use strict";

  var reduceMotion = window.matchMedia("(prefers-reduced-motion: reduce)");

  /* ---------------------------------------------------------
     1. Scroll reveals
     --------------------------------------------------------- */
  function initReveals() {
    var items = Array.prototype.slice.call(document.querySelectorAll("[data-reveal]"));
    if (!items.length) return;

    if (reduceMotion.matches || !("IntersectionObserver" in window)) {
      items.forEach(function (el) {
        el.classList.add("is-visible");
      });
      return;
    }

    // Stagger siblings so groups arrive in sequence rather than all at once.
    var seen = new Map();
    items.forEach(function (el) {
      var parent = el.parentElement;
      var n = seen.get(parent) || 0;
      seen.set(parent, n + 1);
      el.style.setProperty("--reveal-delay", Math.min(n, 5) * 90 + "ms");
    });

    var observer = new IntersectionObserver(
      function (entries) {
        entries.forEach(function (entry) {
          if (!entry.isIntersecting) return;
          entry.target.classList.add("is-visible");
          observer.unobserve(entry.target);
        });
      },
      { threshold: 0.15, rootMargin: "0px 0px -60px 0px" }
    );

    items.forEach(function (el) {
      observer.observe(el);
    });
  }

  /* ---------------------------------------------------------
     Sticky top bar + reading progress
     --------------------------------------------------------- */
  function initTopbar() {
    var topbar = document.querySelector(".topbar");
    if (!topbar) return;

    var progress = document.createElement("div");
    progress.className = "topbar__progress";
    topbar.appendChild(progress);

    var ticking = false;

    function update() {
      ticking = false;
      var scrolled = window.pageYOffset || document.documentElement.scrollTop;
      topbar.classList.toggle("is-stuck", scrolled > 8);

      var max = document.documentElement.scrollHeight - window.innerHeight;
      var ratio = max > 0 ? Math.min(scrolled / max, 1) : 0;
      progress.style.transform = "scaleX(" + ratio + ")";
    }

    window.addEventListener(
      "scroll",
      function () {
        if (ticking) return;
        ticking = true;
        window.requestAnimationFrame(update);
      },
      { passive: true }
    );

    update();
  }

  /* ---------------------------------------------------------
     2. Infinite marquees
     --------------------------------------------------------- */
  function initMarquees() {
    var PX_PER_SECOND = 58;
    var marquees = Array.prototype.slice.call(document.querySelectorAll(".marquee"));

    marquees.forEach(function (marquee) {
      var track = marquee.querySelector(".marquee__track");
      if (!track) return;

      var base = Array.prototype.slice.call(track.children);
      if (!base.length) return;

      function build() {
        marquee.classList.remove("is-looping");
        track.style.removeProperty("--duration");

        // Reset to the original set before measuring.
        track.innerHTML = "";
        base.forEach(function (node) {
          track.appendChild(node.cloneNode(true));
        });

        var setWidth = track.scrollWidth;
        if (!setWidth) return;

        // Repeat the set until it comfortably overflows the viewport,
        // then duplicate the whole thing once so -50% loops seamlessly.
        var needed = Math.max(2, Math.ceil((marquee.clientWidth + 100) / setWidth));
        for (var i = 1; i < needed; i++) {
          base.forEach(function (node) {
            track.appendChild(node.cloneNode(true));
          });
        }

        var loopWidth = Array.prototype.slice.call(track.children).reduce(function (sum, node) {
          var styles = window.getComputedStyle(node);
          return sum + node.offsetWidth + parseFloat(styles.marginRight || 0);
        }, 0);
        var full = track.innerHTML;
        track.innerHTML = full + full;

        var speed = parseFloat(marquee.getAttribute("data-speed"));
        var pxPerSecond = speed > 0 ? PX_PER_SECOND * (speed / 34) : PX_PER_SECOND;
        track.style.setProperty("--duration", loopWidth / pxPerSecond + "s");
        marquee.classList.add("is-looping");
      }

      build();

      var resizeTimer;
      window.addEventListener("resize", function () {
        window.clearTimeout(resizeTimer);
        resizeTimer = window.setTimeout(build, 250);
      });
    });
  }

  /* ---------------------------------------------------------
     3. Projects carousel
     --------------------------------------------------------- */
  function initCarousel(root) {
    var viewport = root.querySelector(".carousel__viewport");
    var track = root.querySelector("[data-carousel-track]");
    var slides = Array.prototype.slice.call(root.querySelectorAll("[data-carousel-slide]"));
    var prev = root.querySelector("[data-carousel-prev]");
    var next = root.querySelector("[data-carousel-next]");
    var dotsHost = root.querySelector("[data-carousel-dots]");
    if (!track || slides.length === 0) return;

    var interval = parseInt(root.getAttribute("data-interval"), 10) || 5000;
    var index = 0;
    var timer = null;
    var paused = false;
    var dots = [];

    /* dots ------------------------------------------------ */
    if (dotsHost) {
      slides.forEach(function (slide, i) {
        var dot = document.createElement("button");
        dot.type = "button";
        dot.className = "carousel__dot";
        dot.setAttribute("aria-label", "Show project " + (i + 1) + " of " + slides.length);
        dot.addEventListener("click", function () {
          goTo(i);
          restart();
        });
        dotsHost.appendChild(dot);
        dots.push(dot);
      });
    }

    /* positioning ---------------------------------------- */
    function layout(animate) {
      if (!animate) root.classList.add("is-dragging");

      var slide = slides[index];
      var trackLeft = track.offsetLeft;
      var slideLeft = slide.offsetLeft - trackLeft;
      var offset = viewport.clientWidth / 2 - (slideLeft + slide.offsetWidth / 2);

      track.style.transform = "translate3d(" + offset + "px, 0, 0)";

      slides.forEach(function (el, i) {
        el.classList.toggle("is-active", i === index);
      });

      dots.forEach(function (dot, i) {
        dot.classList.toggle("is-active", i === index);
        dot.setAttribute("aria-current", i === index ? "true" : "false");
      });

      if (!animate) {
        // Force reflow, then re-enable the transition.
        void track.offsetWidth;
        root.classList.remove("is-dragging");
      }
    }

    function goTo(i) {
      index = (i + slides.length) % slides.length;
      layout(true);
    }

    function step(delta) {
      goTo(index + delta);
    }

    /* auto-advance --------------------------------------- */
    function start() {
      if (reduceMotion.matches || paused || timer) return;
      timer = window.setInterval(function () {
        step(1);
      }, interval);
    }

    function stop() {
      window.clearInterval(timer);
      timer = null;
    }

    function restart() {
      stop();
      start();
    }

    /* controls ------------------------------------------- */
    if (prev) {
      prev.addEventListener("click", function () {
        step(-1);
        restart();
      });
    }

    if (next) {
      next.addEventListener("click", function () {
        step(1);
        restart();
      });
    }

    root.addEventListener("mouseenter", function () {
      paused = true;
      stop();
    });

    root.addEventListener("mouseleave", function () {
      paused = false;
      start();
    });

    root.addEventListener("focusin", function () {
      paused = true;
      stop();
    });

    root.addEventListener("focusout", function () {
      if (!root.contains(document.activeElement)) {
        paused = false;
        start();
      }
    });

    root.addEventListener("keydown", function (event) {
      if (event.key === "ArrowLeft") {
        step(-1);
        restart();
      } else if (event.key === "ArrowRight") {
        step(1);
        restart();
      }
    });

    document.addEventListener("visibilitychange", function () {
      if (document.hidden) {
        stop();
      } else if (!paused) {
        start();
      }
    });

    /* swipe ---------------------------------------------- */
    var startX = null;
    viewport.addEventListener(
      "touchstart",
      function (event) {
        startX = event.touches[0].clientX;
        stop();
      },
      { passive: true }
    );

    viewport.addEventListener(
      "touchend",
      function (event) {
        if (startX === null) return;
        var deltaX = event.changedTouches[0].clientX - startX;
        if (Math.abs(deltaX) > 45) step(deltaX < 0 ? 1 : -1);
        startX = null;
        restart();
      },
      { passive: true }
    );

    /* resize --------------------------------------------- */
    var resizeTimer;
    window.addEventListener("resize", function () {
      window.clearTimeout(resizeTimer);
      layout(false);
      resizeTimer = window.setTimeout(function () {
        layout(false);
      }, 200);
    });

    // Images change the card height; re-centre once they land.
    Array.prototype.slice.call(root.querySelectorAll("img")).forEach(function (img) {
      if (img.complete) return;
      img.addEventListener("load", function () {
        layout(false);
      });
      img.addEventListener("error", function () {
        layout(false);
      });
    });

    layout(false);
    start();
  }

  function init() {
    initReveals();
    initTopbar();
    initMarquees();
    Array.prototype.slice.call(document.querySelectorAll("[data-carousel]")).forEach(initCarousel);
  }

  if (document.readyState === "loading") {
    document.addEventListener("DOMContentLoaded", init);
  } else {
    init();
  }

  window.addEventListener("load", function () {
    // Fonts can shift widths; settle the carousel and marquees afterwards.
    window.dispatchEvent(new Event("resize"));
  });
})();
