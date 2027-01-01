// The site's movement. After a change, run: npm run motion
window.KMMotion = function (t) {
  "use strict";
  var e = matchMedia("(prefers-reduced-motion: reduce)"),
    n = [],
    a = 0,
    r = !1,
    o = function (e) {
      return Array.prototype.slice.call(t.querySelectorAll(e));
    },
    i = function (t, e, a, r) {
      (t.addEventListener(e, a, r),
        n.push(function () {
          t.removeEventListener(e, a, r);
        }));
    },
    s = function (t, e, n) {
      var a = parseFloat(t.getAttribute("data-" + e));
      return isNaN(a) ? n : a;
    },
    c = function (t, e, n, a, r) {
      if (t && t.animate)
        return t.animate(e, {
          duration: n,
          delay: a || 0,
          easing: r || "cubic-bezier(.2,.75,.2,1)",
          fill: "backwards",
        });
    },
    f = {
      up: function (t, e) {
        c(
          t,
          [
            { opacity: 0, transform: "translateY(30px)" },
            { opacity: 1, transform: "none" },
          ],
          700,
          e,
        );
      },
      title: function (t, e) {
        c(
          t,
          [
            { clipPath: "inset(0 0 100% 0)", transform: "translateY(.45em)" },
            { clipPath: "inset(-10% -5% -20% -5%)", transform: "none" },
          ],
          850,
          e,
        );
      },
      board: function (t, e) {
        (c(
          t,
          [
            { opacity: 0, transform: "translateY(90px) rotate(1.6deg)" },
            {
              opacity: 1,
              transform: "translateY(-6px) rotate(-.4deg)",
              offset: 0.7,
            },
            { opacity: 1, transform: "none" },
          ],
          900,
          e,
        ),
          l(t, e + 420));
      },
      wipe: function (t, e) {
        c(
          t,
          [{ clipPath: "inset(0 100% 0 0)" }, { clipPath: "inset(0 0 0 0)" }],
          900,
          e,
        );
      },
      // A picture whose lights come on.
      lights: function (t, e) {
        l(t, e);
      },
      // The crowd at the foot of a page stands up.
      crowd: function (t, e) {
        c(t, [{ transform: "translateY(38%)" }, { transform: "none" }], 1100, e);
      },
      // The signature writes itself, from left to right.
      sign: function (t, e) {
        c(t, [{ clipPath: "inset(0 100% 0 0)" }, { clipPath: "inset(0 0 0 0)" }], 1600, e + 150, "cubic-bezier(.45,.05,.35,1)");
      },
      line: function (t, e) {
        c(t, [{ transform: "scaleX(0)" }, { transform: "scaleX(1)" }], 800, e);
      },
      count: function (t, e) {
        !(function (t, e) {
          var n = t.firstChild,
            a = n && n.nodeValue,
            o = a && a.match(/[\d.]+/);
          if (!o) return;
          var i = parseFloat(o[0]),
            c = s(t, "from", 0),
            f = (o[0].split(".")[1] || "").length,
            l = performance.now() + e;
          !(function t(e) {
            if (r) n.nodeValue = a;
            else {
              var s = Math.max(0, Math.min(1, (e - l) / 1100)),
                d = c + (i - c) * (1 - Math.pow(1 - s, 3));
              ((n.nodeValue = s >= 1 ? a : a.replace(o[0], d.toFixed(f))),
                s < 1 && requestAnimationFrame(t));
            }
          })(performance.now());
        })(t, e);
      },
    };
  function l(t, e) {
    c(
      t,
      [
        { filter: "brightness(.4)" },
        { filter: "brightness(1.08)", offset: 0.28 },
        { filter: "brightness(.5)", offset: 0.4 },
        { filter: "brightness(1.1)", offset: 0.62 },
        { filter: "brightness(1)" },
      ],
      900,
      e,
      "linear",
    );
  }
  function show(t) {
    t.style.opacity = t.style.filter = "";
    t.removeAttribute("data-wt");
  }
  function d() {
    if (
      ((r = !1),
      o("[data-lit]").forEach(function (t) {
        l(t, 120);
      }),
      o("[data-drive]").forEach(function (t) {
        c(
          t,
          [
            { transform: "translateX(" + t.getAttribute("data-drive") + ")" },
            { transform: "none" },
          ],
          s(t, "ms", 2200),
          s(t, "wait", 200),
          "cubic-bezier(.12,.7,.2,1)",
        );
      }),
      o("[data-peek]").forEach(function (t) {
        c(
          t,
          [
            { transform: "translateY(62%)", clipPath: "inset(0 0 62% 0)" },
            {
              transform: "translateY(-3%)",
              clipPath: "inset(0 0 -3% 0)",
              offset: 0.8,
            },
            { transform: "none", clipPath: "inset(0 0 0 0)" },
          ],
          900,
          1150,
        );
      }),
      o("[data-beam]").forEach(function (t) {
        c(
          t,
          [
            { opacity: 0, transform: "translateX(-60%) skewX(-18deg)" },
            { opacity: 0.5, offset: 0.3 },
            { opacity: 0, transform: "translateX(160%) skewX(-18deg)" },
          ],
          1100,
          0,
          "cubic-bezier(.4,0,.3,1)",
        );
      }),
      o("[data-load]").forEach(function (t) {
        // The picture already travelled here from the card that was clicked.
        if (window.kmCame && t.hasAttribute("data-cover")) return;
        (f[t.getAttribute("data-load")] || f.up)(t, s(t, "wait", 0));
      }),
      window.IntersectionObserver)
    ) {
      var e = new IntersectionObserver(
        function (t) {
          t.forEach(function (t) {
            t.isIntersecting &&
              (e.unobserve(t.target),
              show(t.target),
              (f[t.target.getAttribute("data-in")] || f.up)(
                t.target,
                110 * s(t.target, "i", 0),
              ));
          });
        },
        // Starts once a part is properly in view, not at its first pixel.
        { threshold: 0, rootMargin: "0px 0px -14% 0px" },
      );
      (o("[data-in]").forEach(function (t) {
        // What is on screen already stays as it is. What is further down waits for its turn.
        var box = t.getBoundingClientRect();
        if (box.height && box.top < innerHeight) return;
        var kind = t.getAttribute("data-in");
        if (kind === "lights") t.style.filter = "brightness(.4)";
        else if (kind !== "count" && kind !== "crowd") t.style.opacity = "0";
        t.setAttribute("data-wt", "");
        e.observe(t);
      }),
        n.push(function () {
          e.disconnect();
        }));
    }
    var d = t.querySelector("[data-head]"),
      u = t.querySelector("[data-bar]"),
      h = t.querySelector("[data-read]"),
      p = o("[data-par]"),
      m = o("[data-spin]"),
      v = o("[data-depth]"),
      g = 0,
      y = 0,
      b = 0,
      E = 0,
      w = !1,
      x = function () {
        a = 0;
        var t = innerHeight;
        if (
          w &&
          (p.forEach(function (e) {
            var n = e.parentNode.getBoundingClientRect();
            if (!(n.bottom < -200 || n.top > t + 200)) {
              var a = (n.top + n.height / 2 - t / 2) / t;
              e.style.transform =
                "translate3d(0," +
                (a * s(e, "par", 0.1) * 100).toFixed(1) +
                "px,0)";
            }
          }),
          m.forEach(function (t) {
            t.style.transform = "rotate(" + (0.16 * E).toFixed(1) + "deg)";
          }),
          u && h)
        ) {
          var e = h.getBoundingClientRect();
          u.style.transform =
            "scaleX(" +
            Math.max(0, Math.min(1, (0.4 * t - e.top) / e.height)).toFixed(3) +
            ")";
        }
        v.forEach(function (t) {
          var e = s(t, "depth", 0);
          t.style.transform =
            "translate3d(" +
            (y * e).toFixed(1) +
            "px," +
            (b * e * 0.5 + (w ? E * e * 0.006 : 0)).toFixed(1) +
            "px,0)";
        });
      },
      F = function () {
        a || (a = requestAnimationFrame(x));
      };
    (i(
      document,
      "scroll",
      function (e) {
        var n = e.target === document ? document.scrollingElement : e.target;
        if (
          n &&
          null != n.scrollTop &&
          (n === document.scrollingElement || n.contains(t))
        ) {
          if (((E = n.scrollTop), (w = !0), d)) {
            var a = E > g && E > 240 && !d.hasAttribute("data-open");
            (Math.abs(E - g) > 6 || E < 60) &&
              ((d.style.transform = a ? "translateY(-101%)" : "none"), (g = E));
          }
          F();
        }
      },
      { capture: !0, passive: !0 },
    ),
      matchMedia("(hover: hover)").matches &&
        v.length &&
        i(
          t,
          "pointermove",
          function (t) {
            ((y = t.clientX / innerWidth - 0.5),
              (b = t.clientY / innerHeight - 0.5),
              F());
          },
          { passive: !0 },
        ));
  }
  function u() {
    ((r = !0),
      n.forEach(function (t) {
        t();
      }),
      (n = []),
      o("[data-wt]").forEach(show),
      cancelAnimationFrame(a),
      (a = 0),
      o("[data-par],[data-spin],[data-depth],[data-head],[data-bar]").forEach(
        function (t) {
          t.style.transform = "";
        },
      ));
  }
  var h = t.querySelector("[data-torch]"),
    p = function (t) {
      var e = h.getBoundingClientRect();
      (h.style.setProperty("--x", ((t.clientX - e.left) / e.width) * 100 + "%"),
        h.style.setProperty(
          "--y",
          ((t.clientY - e.top) / e.height) * 100 + "%",
        ));
    };
  h && h.addEventListener("pointermove", p, { passive: !0 });
  var m = function () {
    (u(), e.matches || d());
  };
  return (
    e.matches || d(),
    e.addEventListener && e.addEventListener("change", m),
    {
      destroy: function () {
        (u(),
          e.removeEventListener && e.removeEventListener("change", m),
          h && h.removeEventListener("pointermove", p));
      },
    }
  );
};
